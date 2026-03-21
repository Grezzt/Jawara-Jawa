// app/api/tanding/history/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("user_id");

  if (!userId) {
    return NextResponse.json({ history: [] });
  }

  try {
    const { data, error } = await supabaseAdmin
      .from("tanding_match_history")
      .select("*")
      .eq("user_id", userId)
      .order("played_at", { ascending: false })
      .limit(20);

    if (error) {
      if (error.code === "42P01") {
        return NextResponse.json({ history: [] });
      }
      throw error;
    }

    return NextResponse.json({ history: data || [] });
  } catch (err) {
    console.error("[History API]", err);
    return NextResponse.json({ history: [], error: "Gagal memuat histori" }, { status: 200 });
  }
}
