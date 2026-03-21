// store/authStore.ts
// Zustand store untuk auth state global
// Guest mode menggunakan localStorage (tidak perlu Supabase anonymous auth)

import { create } from "zustand";
import type { User } from "@supabase/supabase-js";

export interface UserProfile {
  id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  email: string | null;
  bio: string | null;
  total_xp: number;
  is_guest: boolean;
  provider: string;
  created_at: string;
  updated_at: string;
}

// Guest session disimpan di localStorage
export interface GuestSession {
  guestId: string;       // random UUID
  displayName: string;   // nama tampil guest
}

interface AuthState {
  // Supabase user (null untuk guest)
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;

  // Guest session (hanya di-set saat guest login, user tetap null)
  guestSession: GuestSession | null;

  // Modal flags
  showAuthModal: boolean;
  authModalContext: "multiplayer" | "general" | null;
  showUsernameSetup: boolean;

  // Actions
  setUser: (user: User | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  setLoading: (loading: boolean) => void;
  setGuestSession: (session: GuestSession | null) => void;
  setShowAuthModal: (show: boolean, context?: "multiplayer" | "general") => void;
  setShowUsernameSetup: (show: boolean) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  profile: null,
  loading: true,
  guestSession: null,
  showAuthModal: false,
  authModalContext: null,
  showUsernameSetup: false,

  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  setLoading: (loading) => set({ loading }),
  setGuestSession: (guestSession) => set({ guestSession }),
  setShowAuthModal: (show, context = "general") =>
    set({ showAuthModal: show, authModalContext: context }),
  setShowUsernameSetup: (show) => set({ showUsernameSetup: show }),
  reset: () =>
    set({
      user: null,
      profile: null,
      loading: false,
      guestSession: null,
      showAuthModal: false,
      authModalContext: null,
      showUsernameSetup: false,
    }),
}));
