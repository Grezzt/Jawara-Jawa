// @/lib/cloudinary.ts
import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface CloudinaryUploadResult {
    url: string;
    publicId: string;
}

/**
 * Upload image to Cloudinary
 * @param fileBuffer - Image file buffer
 * @param folder - Cloudinary folder path (default: "njawi-look")
 * @returns Object containing URL and publicId
 */
export async function uploadToCloudinary(
    fileBuffer: Buffer,
    folder: string = "njawi-look"
): Promise<CloudinaryUploadResult> {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type: "image",
                type: "upload", // Public upload type
                access_mode: "public", // Ensure public access
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else if (result) {
                    resolve({
                        url: result.secure_url,
                        publicId: result.public_id,
                    });
                } else {
                    reject(new Error("Upload failed: No result returned"));
                }
            }
        );

        uploadStream.end(fileBuffer);
    });
}

/**
 * Delete image from Cloudinary
 * @param publicId - Cloudinary public ID of the image
 * @returns Deletion result
 */
export async function deleteFromCloudinary(
    publicId: string
): Promise<{ result: string }> {
    try {
        const result = await cloudinary.uploader.destroy(publicId);
        return result;
    } catch (error) {
        throw new Error(
            `Failed to delete image from Cloudinary: ${error instanceof Error ? error.message : "Unknown error"}`
        );
    }
}

/**
 * Upload Base64 image to Cloudinary
 * @param base64Data - Base64 string
 * @param folder - Cloudinary folder path
 * @returns Object containing URL and publicId
 */
export const uploadBase64ToCloudinary = async (
    base64Data: string, 
    folder: string = 'isojowo/njawi-look'
): Promise<CloudinaryUploadResult> => {
    const outputDataURI = `data:image/png;base64,${base64Data}`;
    // Check if it already has the prefix
    const dataToUpload = base64Data.startsWith('data:') ? base64Data : outputDataURI;
    
    const uploadOutput = await cloudinary.uploader.upload(dataToUpload, {
      folder: folder,
    });
    
    return {
        url: uploadOutput.secure_url,
        publicId: uploadOutput.public_id
    };
}

export default cloudinary;
