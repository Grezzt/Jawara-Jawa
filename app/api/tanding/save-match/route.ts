// app/api/tanding/save-match/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { user_id, mode, score, opponent_score, total_questions, result } = body;

    // Guest players: don't save to DB
    if (!user_id) {
      return NextResponse.json({ success: true, saved: false, reason: "guest" });
    }

    const xp_earned = calculateXP(mode, score, total_questions, result);

    const { error } = await supabaseAdmin.from("tanding_match_history").insert({
      user_id,
      mode,
      score,
      opponent_score: opponent_score ?? 0,
      total_questions: total_questions ?? 5,
      result,
      xp_earned,
    });

    if (error) {
      if (error.code === "42P01") {
        return NextResponse.json({ success: true, saved: false, reason: "table_not_ready" });
      }
      throw error;
    }

    // Also update profile total_xp if table is ready
    await supabaseAdmin.rpc("increment_user_xp", { uid: user_id, amount: xp_earned }).maybeSingle();

    return NextResponse.json({ success: true, saved: true, xp_earned });
  } catch (err) {
    console.error("[Save Match API]", err);
    return NextResponse.json({ success: false, error: "Gagal menyimpan match" }, { status: 200 });
  }
}

function calculateXP(mode: string, score: number, total: number, result: string): number {
  const base = score * 10;
  if (mode === "solo") return base;
  if (result === "win") return base + 30;
  if (result === "draw") return base + 10;
  return base; // loss
}
