// hooks/useAuth.ts
// Custom hook untuk auth state + listener
// Guest mode menggunakan localStorage (tidak perlu Supabase anonymous auth)
// Fix: gunakan getUser() bukan getSession() untuk hindari "Lock broken" issue

"use client";

import { useEffect } from "react";
import { supabaseClient } from "@/lib/supabaseClient";
import { useAuthStore, type UserProfile, type GuestSession } from "@/store/authStore";

const GUEST_STORAGE_KEY = "jawara_guest_session";

// Helper: generate auto-name jika tidak diisi
function generateGuestName(): string {
  const num = Math.floor(Math.random() * 99) + 1;
  return `JawaraJawa-${String(num).padStart(2, "0")}`;
}

// Helper: generate UUID v4 ringan
function makeGuestId(): string {
  return "guest_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function useAuth() {
  const {
    user, profile, loading, guestSession,
    showAuthModal, authModalContext, showUsernameSetup,
    setUser, setProfile, setLoading, setGuestSession,
    setShowAuthModal, setShowUsernameSetup, reset,
  } = useAuthStore();

  useEffect(() => {
    // Cek guest session dari localStorage dulu
    try {
      const raw = localStorage.getItem(GUEST_STORAGE_KEY);
      if (raw) {
        const parsed: GuestSession = JSON.parse(raw);
        if (parsed?.guestId && parsed?.displayName) {
          setGuestSession(parsed);
          setLoading(false);
          return; // Guest mode, skip Supabase listener
        }
      }
    } catch {}

    // Subscribe ke Supabase auth state
    const { data: { subscription } } = supabaseClient.auth.onAuthStateChange(
      async (_event, session) => {
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        if (currentUser) {
          await fetchProfile(currentUser.id);
        } else {
          // Check localStorage again (edge case: tab reload saat guest)
          try {
            const raw = localStorage.getItem(GUEST_STORAGE_KEY);
            if (raw) {
              const parsed: GuestSession = JSON.parse(raw);
              if (parsed?.guestId) {
                setGuestSession(parsed);
                setLoading(false);
                return;
              }
            }
          } catch {}
          setProfile(null);
          setLoading(false);
        }
      }
    );

    // Initial check — pakai getUser() bukan getSession() untuk hindari lock error
    supabaseClient.auth.getUser().then(({ data, error }) => {
      if (error || !data?.user) {
        setUser(null);
        setLoading(false);
        return;
      }
      setUser(data.user);
      fetchProfile(data.user.id);
    });

    return () => subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchProfile(userId: string) {
    setLoading(true);
    try {
      const { data, error } = await supabaseClient
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (error || !data) {
        setProfile(null);
      } else {
        setProfile(data as UserProfile);
        if (!data.username && data.provider === "google") {
          setShowUsernameSetup(true);
        }
      }
    } finally {
      setLoading(false);
    }
  }

  // ── Guest Login ─────────────────────────────────────────────────────────────
  async function loginAsGuest(name?: string) {
    const displayName = name?.trim() || generateGuestName();
    const guestId = makeGuestId();
    const session: GuestSession = { guestId, displayName };
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(session));
    setGuestSession(session);
    setLoading(false);
  }

  // ── Sign Out ─────────────────────────────────────────────────────────────────
  async function signOut() {
    // Clear guest session
    localStorage.removeItem(GUEST_STORAGE_KEY);
    // Sign out from Supabase (safe even if not logged in)
    try {
      await supabaseClient.auth.signOut();
    } catch {}
    // Reset Zustand store
    reset();
  }

  // ── Computed ─────────────────────────────────────────────────────────────────
  const isGuest = !!guestSession && !user;
  const isAuthenticated = !!user && !isGuest;

  // Display name fallback chain
  const displayName = isGuest
    ? guestSession!.displayName
    : profile?.display_name || profile?.username || user?.email?.split("@")[0] || "Tamu";

  // Unified userId (Supabase uid or guest id)
  const userId = isGuest ? guestSession!.guestId : (user?.id ?? null);

  return {
    user,
    profile,
    loading,
    guestSession,
    displayName,
    userId,
    isGuest,
    isAuthenticated,
    showAuthModal,
    authModalContext,
    showUsernameSetup,
    setShowAuthModal,
    setShowUsernameSetup,
    loginAsGuest,
    signOut,
    refetchProfile: () => user ? fetchProfile(user.id) : Promise.resolve(),
  };
}
