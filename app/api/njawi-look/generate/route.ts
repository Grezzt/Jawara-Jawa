import { NextRequest, NextResponse } from 'next/server';
import { mongoConnect } from "@/lib/mongoConnect";
import NjawiLook from "@/models/NjawiLook";
import { getVertexModel, generateImage } from "@/lib/vertex";
import { uploadBase64ToCloudinary } from "@/lib/cloudinary";

const saveToDb = async (uploadOutput: { url: string; publicId: string }) => {
  const slug = `njawi-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  return await NjawiLook.create({
    slug,
    image: {
      url: uploadOutput.url,
      publicId: uploadOutput.publicId,
    },
  });
};

export const POST = async (req: NextRequest) => {
  try {
    await mongoConnect();
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: 'Image is required' }, { status: 400 });
    }

    const model = getVertexModel();
    const generatedBase64 = await generateImage(model, imageBase64);
    const uploadOutput = await uploadBase64ToCloudinary(generatedBase64);
    const newEntry = await saveToDb(uploadOutput);

    return NextResponse.json({
      success: true,
      data: newEntry,
      outputUrl: uploadOutput.url
    });

  } catch (error: any) {
    console.error('Error Processing:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};
