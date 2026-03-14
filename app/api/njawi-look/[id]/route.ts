// @/app/api/njawi-look/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import {
    uploadToCloudinary,
    deleteFromCloudinary,
} from "@/lib/cloudinary";

/**
 * GET /api/njawi-look/[id]
 * Retrieve a single NjawiLook entry by ID
 */
export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        if (!id || id.trim() === '') {
            return NextResponse.json(
                { error: "Invalid ID" },
                { status: 400 }
            );
        }

        const { data: entry, error } = await supabaseAdmin
            .from('njawi_look')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                return NextResponse.json(
                    { error: "Entry not found" },
                    { status: 404 }
                );
            }
            console.error("Supabase fetch error:", error);
            return NextResponse.json(
                { error: error.message || "Failed to fetch entry" },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            data: entry,
        });
    } catch (error: any) {
        console.error("Error fetching NjawiLook entry:", error);
        return NextResponse.json(
            { error: error.message || "Failed to fetch entry" },
            { status: 500 }
        );
    }
}

/**
 * PUT /api/njawi-look/[id]
 * Update a NjawiLook entry with optional image replacement
 */
export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        if (!id || id.trim() === '') {
            return NextResponse.json(
                { error: "Invalid ID" },
                { status: 400 }
            );
        }

        const formData = await req.formData();
        const slug = formData.get("slug") as string | null;
        const imageFile = formData.get("image") as File | null;

        // Find existing entry
        const { data: existingEntry, error: findError } = await supabaseAdmin
            .from('njawi_look')
            .select('*')
            .eq('id', id)
            .single();

        if (findError || !existingEntry) {
            return NextResponse.json(
                { error: "Entry not found" },
                { status: 404 }
            );
        }

        // Check if new slug conflicts with another entry
        if (slug && slug !== existingEntry.slug) {
            const { data: duplicateSlug } = await supabaseAdmin
                .from('njawi_look')
                .select('id')
                .eq('slug', slug.toLowerCase().trim())
                .single();

            if (duplicateSlug) {
                return NextResponse.json(
                    { error: "Slug already exists" },
                    { status: 409 }
                );
            }
        }

        const updateData: Record<string, string> = {};

        // Update slug if provided
        if (slug) {
            updateData.slug = slug.toLowerCase().trim();
        }

        // Update image if provided
        if (imageFile) {
            // Delete old image from Cloudinary
            await deleteFromCloudinary(existingEntry.image_public_id);

            // Upload new image
            const bytes = await imageFile.arrayBuffer();
            const buffer = Buffer.from(bytes);
            const cloudinaryResult = await uploadToCloudinary(buffer);

            updateData.image_url = cloudinaryResult.url;
            updateData.image_public_id = cloudinaryResult.publicId;
        }

        // Update entry in Supabase
        const { data: updatedEntry, error: updateError } = await supabaseAdmin
            .from('njawi_look')
            .update(updateData)
            .eq('id', id)
            .select()
            .single();

        if (updateError) {
            console.error("Supabase update error:", updateError);
            return NextResponse.json(
                { error: updateError.message || "Failed to update entry" },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            data: updatedEntry,
        });
    } catch (error: any) {
        console.error("Error updating NjawiLook entry:", error);
        return NextResponse.json(
            { error: error.message || "Failed to update entry" },
            { status: 500 }
        );
    }
}

/**
 * DELETE /api/njawi-look/[id]
 * Delete a NjawiLook entry and its associated Cloudinary image
 */
export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        if (!id || id.trim() === '') {
            return NextResponse.json(
                { error: "Invalid ID" },
                { status: 400 }
            );
        }

        // Find entry to get Cloudinary publicId
        const { data: entry, error: findError } = await supabaseAdmin
            .from('njawi_look')
            .select('*')
            .eq('id', id)
            .single();

        if (findError || !entry) {
            return NextResponse.json(
                { error: "Entry not found" },
                { status: 404 }
            );
        }

        // Delete image from Cloudinary
        await deleteFromCloudinary(entry.image_public_id);

        // Delete entry from Supabase
        const { error: deleteError } = await supabaseAdmin
            .from('njawi_look')
            .delete()
            .eq('id', id);

        if (deleteError) {
            console.error("Supabase delete error:", deleteError);
            return NextResponse.json(
                { error: deleteError.message || "Failed to delete entry" },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Entry deleted successfully",
        });
    } catch (error: any) {
        console.error("Error deleting NjawiLook entry:", error);
        return NextResponse.json(
            { error: error.message || "Failed to delete entry" },
            { status: 500 }
        );
    }
}