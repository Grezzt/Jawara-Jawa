// @/app/api/njawi-look/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { mongoConnect } from "@/lib/mongoConnect";
import NjawiLook from "@/models/NjawiLook";
import {
    uploadToCloudinary,
    deleteFromCloudinary,
} from "@/lib/cloudinary";
import mongoose from "mongoose";

/**
 * GET /api/njawi-look/[id]
 * Retrieve a single NjawiLook entry by ID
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

        const entry = await NjawiLook.findById(id);

        if (!entry) {
            return NextResponse.json(
                { error: "Entry not found" },
                { status: 404 }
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
        await mongoConnect();

        const { id } = await params;

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { error: "Invalid ID format" },
                { status: 400 }
            );
        }

        const formData = await req.formData();
        const slug = formData.get("slug") as string | null;
        const imageFile = formData.get("image") as File | null;

        // Find existing entry
        const existingEntry = await NjawiLook.findById(id);
        if (!existingEntry) {
            return NextResponse.json(
                { error: "Entry not found" },
                { status: 404 }
            );
        }

        // Check if new slug conflicts with another entry
        if (slug && slug !== existingEntry.slug) {
            const duplicateSlug = await NjawiLook.findOne({ slug });
            if (duplicateSlug) {
                return NextResponse.json(
                    { error: "Slug already exists" },
                    { status: 409 }
                );
            }
        }

        const updateData: any = {};

        // Update slug if provided
        if (slug) {
            updateData.slug = slug;
        }

        // Update image if provided
        if (imageFile) {
            // Delete old image from Cloudinary
            await deleteFromCloudinary(existingEntry.image.publicId);

            // Upload new image
            const bytes = await imageFile.arrayBuffer();
            const buffer = Buffer.from(bytes);
            const cloudinaryResult = await uploadToCloudinary(buffer);

            updateData.image = {
                url: cloudinaryResult.url,
                publicId: cloudinaryResult.publicId,
            };
        }

        // Update entry
        const updatedEntry = await NjawiLook.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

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
        await mongoConnect();

        const { id } = await params;

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { error: "Invalid ID format" },
                { status: 400 }
            );
        }

        // Find entry to get Cloudinary publicId
        const entry = await NjawiLook.findById(id);
        if (!entry) {
            return NextResponse.json(
                { error: "Entry not found" },
                { status: 404 }
            );
        }

        // Delete image from Cloudinary
        await deleteFromCloudinary(entry.image.publicId);

        // Delete entry from database
        await NjawiLook.findByIdAndDelete(id);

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