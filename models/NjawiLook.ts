// @/models/NjawiLook.ts
import { Schema, model, models, Document } from "mongoose";

interface ICloudinaryImage {
    url: string;
    publicId: string;
}

export interface INjawiLook extends Document {
    image: ICloudinaryImage;
    slug: string;
    createdAt: Date;
    updatedAt: Date;
}

const CloudinaryImageSchema = new Schema<ICloudinaryImage>(
    {
        url: {
            type: String,
            required: true,
            trim: true,
        },
        publicId: {
            type: String,
            required: true,
        },
    },
    { _id: false }
);

const NjawiLookSchema = new Schema<INjawiLook>(
    {
        image: {
            type: CloudinaryImageSchema,
            required: true,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

NjawiLookSchema.virtual("id").get(function () {
    return this._id.toString();
});

const NjawiLook =
    models.NjawiLook || model<INjawiLook>("NjawiLook", NjawiLookSchema);

export default NjawiLook;
