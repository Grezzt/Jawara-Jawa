// @/app/api/njawi-look/route.ts
import { NextRequest, NextResponse } from "next/server";
import { mongoConnect } from "@/lib/mongoConnect";
import NjawiLook from "@/models/NjawiLook";
import { uploadToCloudinary } from "@/lib/cloudinary";

/**
 * POST /api/njawi-look
 * Create a new NjawiLook entry with image upload
 */
export async function POST(req: NextRequest) {
    try {
        await mongoConnect();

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
        const existingEntry = await NjawiLook.findOne({ slug });
        if (existingEntry) {
            return NextResponse.json(
                { error: "Slug already exists" },
                { status: 409 }
            );
        }

        // Convert file to buffer
        const bytes = await imageFile.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Upload to Cloudinary
        const cloudinaryResult = await uploadToCloudinary(buffer);

        // Create database entry
        const newEntry = await NjawiLook.create({
            slug,
            image: {
                url: cloudinaryResult.url,
                publicId: cloudinaryResult.publicId,
            },
        });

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
        await mongoConnect();

        const entries = await NjawiLook.find({}).sort({ createdAt: -1 });

        return NextResponse.json({
            success: true,
            count: entries.length,
            data: entries,
        });
    } catch (error: any) {
        console.error("Error fetching NjawiLook entries:", error);
        return NextResponse.json(
            { error: error.message || "Failed to fetch entries" },
            { status: 500 }
        );
    }
}