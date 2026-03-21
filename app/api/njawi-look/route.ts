// @/app/api/njawi-look/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { uploadToCloudinary } from "@/lib/cloudinary";

/**
 * POST /api/njawi-look
 * Create a new NjawiLook entry with image upload
 */
export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const slug = formData.get("slug") as string;
        const imageFile = formData.get("image") as File;

        // Validate required fields
        if (!slug || !imageFile) {
            return NextResponse.json(
                { error: "Slug and image are required" },
                { status: 400 }
            );
        }

        // Check if slug already exists
        const { data: existingEntry } = await supabaseAdmin
            .from('njawi_look')
            .select('id')
            .eq('slug', slug.toLowerCase().trim())
            .single();

        if (existingEntry) {
            return NextResponse.json(
                { error: "Slug already exists" },
                { status: 409 }
            );
        }

        // Convert file to buffer and upload to Cloudinary
        const bytes = await imageFile.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const cloudinaryResult = await uploadToCloudinary(buffer);

        // Create database entry via Supabase
        const { data: newEntry, error } = await supabaseAdmin
            .from('njawi_look')
            .insert({
                slug: slug.toLowerCase().trim(),
                image_url: cloudinaryResult.url,
                image_public_id: cloudinaryResult.publicId,
            })
            .select()
            .single();

        if (error) {
            console.error("Supabase insert error:", error);
            return NextResponse.json(
                { error: error.message || "Failed to create entry" },
                { status: 500 }
            );
        }

        return NextResponse.json(newEntry, { status: 201 });
    } catch (error: any) {
        console.error("Error creating NjawiLook:", error);
        return NextResponse.json(
            { error: error.message || "Failed to create entry" },
            { status: 500 }
        );
    }
}

/**
 * GET /api/njawi-look
 * Retrieve all NjawiLook entries
 */
export async function GET() {
    try {
        const { data: entries, error } = await supabaseAdmin
            .from('njawi_look')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error("Supabase fetch error:", error);
            return NextResponse.json(
                { error: error.message || "Failed to fetch entries" },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            count: entries?.length ?? 0,
            data: entries ?? [],
        });
    } catch (error: any) {
        console.error("Error fetching NjawiLook entries:", error);
        return NextResponse.json(
            { error: error.message || "Failed to fetch entries" },
            { status: 500 }
        );
    }
}