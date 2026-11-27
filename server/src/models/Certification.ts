import mongoose, { Document, Schema } from 'mongoose';

export interface ICertification extends Document {
  title: string;
  issuingOrganization: string;
  issueDate: string;
  credentialId?: string;
  verificationUrl?: string;
  imageUrl?: string;
  imagePublicId?: string;
  fileUrl?: string;
  filePublicId?: string;
  order: number;
  isPublished: boolean;
}

const CertificationSchema = new Schema<ICertification>(
  {
    title: { type: String, required: true, trim: true },
    issuingOrganization: { type: String, required: true, trim: true },
    issueDate: { type: String, required: true },
    credentialId: { type: String, default: '' },
    verificationUrl: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    imagePublicId: { type: String, default: '' },
    fileUrl: { type: String, default: '' },
    filePublicId: { type: String, default: '' },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

CertificationSchema.index({ isPublished: 1, order: 1 });

export const Certification = mongoose.model<ICertification>('Certification', CertificationSchema);
