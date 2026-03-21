// @/app/api/certificate/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

/**
 * GET /api/certificate/[id]
 * Retrieve a single certificate by ID
 */
export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        // Basic UUID format check
        if (!id || id.trim() === '') {
            return NextResponse.json(
                { error: "Invalid ID" },
                { status: 400 }
            );
        }

        const { data: certificate, error } = await supabaseAdmin
            .from('certificates')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                return NextResponse.json(
                    { error: "Certificate not found" },
                    { status: 404 }
                );
            }
            console.error("Supabase fetch error:", error);
            return NextResponse.json(
                { error: error.message || "Failed to fetch certificate" },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            data: certificate,
        });
    } catch (error: any) {
        console.error("Error fetching certificate:", error);
        return NextResponse.json(
            { error: error.message || "Failed to fetch certificate" },
            { status: 500 }
        );
    }
}