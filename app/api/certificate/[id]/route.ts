// @/app/api/certificate/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { mongoConnect } from "@/lib/mongoConnect";
import Certificate from "@/models/Certificate";
import mongoose from "mongoose";

/**
 * GET /api/certificate/[id]
 * Retrieve a single certificate by ID
 */
export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await mongoConnect();

        const { id } = await params;

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { error: "Invalid ID format" },
                { status: 400 }
            );
        }

        const certificate = await Certificate.findById(id);

        if (!certificate) {
            return NextResponse.json(
                { error: "Certificate not found" },
                { status: 404 }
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