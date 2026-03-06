import { Schema, model, models, Document } from 'mongoose';

export interface ICertificate extends Document {
    nama: string;
    gambarSertifikasi: {
        url: string;
        public_id: string;
    };
    createdAt: Date;
    updatedAt: Date;
}

const CertificateSchema = new Schema<ICertificate>(
    {
        nama: {
            type: String,
            required: true,
            trim: true,
        },
        gambarSertifikasi: {
            url: {
                type: String,
                required: true,
            },
            public_id: {
                type: String,
                required: true,
            },
        },
    },
    {
        timestamps: true,
    }
);

const Certificate = models.Certificate || model<ICertificate>('Certificate', CertificateSchema);

export default Certificate;
