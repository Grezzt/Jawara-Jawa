// app/api/profile/update/route.ts
// Update profile data: username, display_name, bio, avatar_url

import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();

    // Create server client to verify user session
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() { return cookieStore.getAll(); },
          setAll(cookiesToSet) {
            try {
              for (const { name, value, options } of cookiesToSet) {
                cookieStore.set(name, value, options);
              }
            } catch {}
          },
        },
      }
    );

    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { username, display_name, bio, avatar_url } = body;

    // Build update object
    const updates: Record<string, string | null> = {};

    if (username !== undefined) {
      const clean = username?.trim().toLowerCase().replace(/[^a-z0-9_]/g, "") || null;
      if (clean && clean.length < 3) {
        return NextResponse.json({ error: "Username minimal 3 karakter." }, { status: 400 });
      }
      // Check uniqueness (if changed)
      if (clean) {
        const { data: existing } = await supabaseAdmin
          .from("profiles")
          .select("id")
          .eq("username", clean)
          .neq("id", user.id)
          .single();
        if (existing) {
          return NextResponse.json({ error: "Username sudah dipakai." }, { status: 409 });
        }
      }
      updates.username = clean;
    }

    if (display_name !== undefined) updates.display_name = display_name?.trim() || null;
    if (bio !== undefined) updates.bio = bio?.trim() || null;
    if (avatar_url !== undefined) updates.avatar_url = avatar_url;

    const { data, error: updateError } = await supabaseAdmin
      .from("profiles")
      .update(updates)
      .eq("id", user.id)
      .select()
      .single();

    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 500 });
    }

    return NextResponse.json({ profile: data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Server error" }, { status: 500 });
  }
}
