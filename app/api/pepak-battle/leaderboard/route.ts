// app/api/pepak-battle/leaderboard/route.ts
// API untuk mengambil leaderboard Pepak Battle
// Menampilkan top players berdasarkan total wins, avg score, dan XP

import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("pepak_battle_leaderboard")
      .select("*")
      .order("rank", { ascending: true })
      .limit(50);

    if (error) {
      // If view doesn't exist yet, return empty array
      if (error.code === "42P01") {
        return NextResponse.json({ 
          leaderboard: [],
          message: "Leaderboard view belum tersedia"
        });
      }
      throw error;
    }

    return NextResponse.json({ 
      leaderboard: data || [],
      total: data?.length || 0
    });
  } catch (err) {
    console.error("[Pepak Battle Leaderboard API]", err);
    return NextResponse.json(
      { 
        leaderboard: [], 
        error: "Gagal memuat leaderboard",
        details: err instanceof Error ? err.message : "Unknown error"
      }, 
      { status: 500 }
    );
  }
}
