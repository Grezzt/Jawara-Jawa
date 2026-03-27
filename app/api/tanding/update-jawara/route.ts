// app/api/tanding/update-jawara/route.ts
// API untuk update gelar "Jawara Jawa" ke user dengan most wins di Tanding Jowo
// Mirip dengan pepak-battle tapi untuk mode pertandingan

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    // Validasi api key untuk endpoint ini (basic security)
    const authHeader = request.headers.get("authorization");
    const expectedKey = process.env.NEXT_PUBLIC_API_SECRET || "default-secret";
    
    if (authHeader !== `Bearer ${expectedKey}` && expectedKey !== "default-secret") {
      if (authHeader !== "Bearer default-secret") {
        return NextResponse.json(
          { success: false, error: "Unauthorized" },
          { status: 401 }
        );
      }
    }

    // Step 1: Ambil user dengan total wins terbanyak di Tanding Jowo
    const { data: leaderboard, error: leaderboardError } = await supabaseAdmin
      .from("tanding_leaderboard")
      .select("user_id, username, display_name, total_wins, rank")
      .order("rank", { ascending: true })
      .limit(1);

    if (leaderboardError || !leaderboard || leaderboard.length === 0) {
      return NextResponse.json({
        success: false,
        error: "Tidak ada pemain di leaderboard Tanding Jowo",
        details: leaderboardError?.message
      });
    }

    const topPlayer = leaderboard[0];

    // Step 2: Remove gelar dari semua user yang saat ini mempunyainya
    const { error: removeError } = await supabaseAdmin
      .from("profiles")
      .update({
        title: null,
        is_jawara: false,
        jawara_awarded_at: null
      })
      .eq("is_jawara", true);

    if (removeError) {
      console.error("[Update Jawara Tanding] Error removing old titles:", removeError);
    }

    // Step 3: Berikan gelar "Jawara Jawa" ke top player Tanding Jowo
    const { data: updated, error: updateError } = await supabaseAdmin
      .from("profiles")
      .update({
        title: "Jawara Jawa",
        is_jawara: true,
        jawara_awarded_at: new Date().toISOString()
      })
      .eq("id", topPlayer.user_id)
      .select()
      .single();

    if (updateError) {
      throw updateError;
    }

    return NextResponse.json({
      success: true,
      message: `Gelar "Jawara Jawa" diberikan kepada ${topPlayer.display_name || topPlayer.username} dari Tanding Jowo`,
      awardedTo: {
        user_id: topPlayer.user_id,
        username: topPlayer.username,
        display_name: topPlayer.display_name,
        total_wins: topPlayer.total_wins,
        rank: topPlayer.rank,
        game_mode: "tanding-jowo"
      },
      timestamp: new Date().toISOString()
    });

  } catch (err) {
    console.error("[Update Jawara Tanding API]", err);
    return NextResponse.json(
      {
        success: false,
        error: "Gagal mengupdate gelar Jawara Jawa",
        details: err instanceof Error ? err.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}

/**
 * GET endpoint untuk check siapa yang sekarang memiliki gelar dari Tanding Jowo
 */
export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("profiles")
      .select("id, username, display_name, avatar_url, title, is_jawara, jawara_awarded_at")
      .eq("is_jawara", true)
      .single();

    if (error && error.code !== "PGRST116") { // PGRST116 = no rows returned
      throw error;
    }

    if (!data) {
      return NextResponse.json({
        success: true,
        jawara_holder: null,
        message: "Belum ada yang memiliki gelar Jawara Jawa dari Tanding Jowo"
      });
    }

    return NextResponse.json({
      success: true,
      jawara_holder: data,
      game_mode: "tanding-jowo"
    });

  } catch (err) {
    console.error("[Get Jawara Tanding API]", err);
    return NextResponse.json(
      {
        success: false,
        error: "Gagal mengambil data Jawara Jawa",
        details: err instanceof Error ? err.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}
