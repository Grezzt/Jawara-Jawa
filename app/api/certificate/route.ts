// @/app/api/certificate/route.ts
import { NextRequest, NextResponse } from "next/server";
import { mongoConnect } from "@/lib/mongoConnect";
import Certificate from "@/models/Certificate";
import { uploadBase64ToCloudinary } from "@/lib/cloudinary";
import { generateCertificate } from "@/lib/generateCertificate";

/**
 * POST /api/certificate
 * Create a new certificate with automatic generation and Cloudinary upload
 */
export async function POST(req: NextRequest) {
    try {
        await mongoConnect();

        const body = await req.json();
        const { nama } = body;

        // Validate required fields
        if (!nama || typeof nama !== 'string' || nama.trim() === '') {
            return NextResponse.json(
                { error: "Nama is required and must be a non-empty string" },
                { status: 400 }
            );
        }

        // Generate certificate image
        const base64Image = await generateCertificate({ nama: nama.trim() });

        // Upload to Cloudinary
        const cloudinaryResult = await uploadBase64ToCloudinary(
            base64Image,
            'isojowo/certificates'
        );

        // Create database entry
        const newCertificate = await Certificate.create({
            nama: nama.trim(),
            gambarSertifikasi: {
                url: cloudinaryResult.url,
                public_id: cloudinaryResult.publicId,
            },
        });

        return NextResponse.json({
            success: true,
            message: "Certificate created successfully",
            data: newCertificate,
        }, { status: 201 });
    } catch (error: any) {
        console.error("Error creating certificate:", error);
        return NextResponse.json(
            {
                error: error.message || "Failed to create certificate",
                details: process.env.NODE_ENV === 'development' ? error.stack : undefined
            },
            { status: 500 }
        );
    }
}

/**
 * GET /api/certificate
 * Retrieve all certificates
 */
export async function GET() {
    try {
        await mongoConnect();

        const certificates = await Certificate.find({}).sort({ createdAt: -1 });

        return NextResponse.json({
            success: true,
            count: certificates.length,
            data: certificates,
        });
    } catch (error: any) {
        console.error("Error fetching certificates:", error);
        return NextResponse.json(
            { error: error.message || "Failed to fetch certificates" },
            { status: 500 }
        );
    }
}