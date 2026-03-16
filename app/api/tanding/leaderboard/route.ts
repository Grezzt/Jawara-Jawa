// app/api/tanding/leaderboard/route.ts
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("tanding_leaderboard")
      .select("*")
      .order("rank", { ascending: true })
      .limit(20);

    if (error) {
      // If view doesn't exist yet, return empty array
      if (error.code === "42P01") {
        return NextResponse.json({ leaderboard: [] });
      }
      throw error;
    }

    return NextResponse.json({ leaderboard: data || [] });
  } catch (err) {
    console.error("[Leaderboard API]", err);
    return NextResponse.json({ leaderboard: [], error: "Gagal memuat leaderboard" }, { status: 200 });
  }
}
