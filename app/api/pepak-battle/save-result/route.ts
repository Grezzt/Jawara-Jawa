// app/api/pepak-battle/save-result/route.ts
// API untuk menyimpan hasil Pepak Battle game
// Hanya menyimpan jika user sudah login (bukan guest)

import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { user_id, score, total_questions, difficulty } = body;

    // Guest players: don't save to DB
    if (!user_id) {
      return NextResponse.json({ 
        success: true, 
        saved: false, 
        reason: "guest",
        message: "Game result tidak disimpan untuk guest players"
      });
    }

    // Validate input
    if (!score || !total_questions) {
      return NextResponse.json(
        { success: false, error: "Score dan total_questions harus diisi" },
        { status: 400 }
      );
    }

    // Calculate if passed (70% or more)
    const passed = (score / total_questions) >= 0.7;
    
    // Calculate XP earned
    const xp_earned = calculateXP(score, total_questions, passed);

    // Insert game result to database
    const { data, error } = await supabaseAdmin
      .from("pepak_battle_history")
      .insert({
        user_id,
        score,
        total_questions: total_questions ?? 5,
        difficulty: difficulty ?? "normal",
        passed,
        xp_earned,
      })
      .select()
      .single();

    if (error) {
      if (error.code === "42P01") {
        return NextResponse.json(
          { success: true, saved: false, reason: "table_not_ready", message: "Tabel belum siap" }
        );
      }
      throw error;
    }

    // Update user's total_xp in profiles
    const { error: updateError } = await supabaseAdmin
      .from("profiles")
      .update({ total_xp: supabaseAdmin.rpc("increment_column", { amount: xp_earned }) })
      .eq("id", user_id);

    // Actually, let's use a simpler approach - just increment
    await supabaseAdmin.rpc("increment_user_xp", { 
      uid: user_id, 
      amount: xp_earned 
    }).maybeSingle();

    // Check if user should get the "Jawara Jawa" title
    // This will be handled by the update-jawara endpoint (scheduled or manually triggered)

    return NextResponse.json({ 
      success: true, 
      saved: true, 
      xp_earned,
      game_id: data?.id,
      message: `Game result disimpan! ${xp_earned} XP diperoleh.`
    });

  } catch (err) {
    console.error("[Pepak Battle Save Result API]", err);
    return NextResponse.json(
      { 
        success: false, 
        error: "Gagal menyimpan hasil game",
        details: err instanceof Error ? err.message : "Unknown error"
      }, 
      { status: 500 }
    );
  }
}

/**
 * Hitung XP berdasarkan score
 * - Base XP: score * 10
 * - Bonus jika passed (70%+): +50 XP
 * - Extra bonus untuk perfect score: +100 XP
 */
function calculateXP(score: number, total: number, passed: boolean): number {
  let xp = score * 10; // Base: 10 XP per soal yang benar
  
  if (passed) {
    xp += 50; // Bonus untuk lulus
  }
  
  // Perfect score bonus
  if (score === total) {
    xp += 100; // Extra bonus untuk sempurna
  }
  
  return xp;
}
