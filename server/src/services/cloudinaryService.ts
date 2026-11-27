import { Readable } from 'stream';
import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary.js';
import { AppError } from '../utils/AppError.js';

export interface UploadResult {
  secure_url: string;
  public_id: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
  original_filename?: string;
}

export const uploadBufferToCloudinary = async (
  buffer: Buffer,
  folder: string,
  resourceType: 'image' | 'raw' | 'auto' = 'auto',
  originalFilename?: string
): Promise<UploadResult> => {
  // If Cloudinary is configured with real credentials, stream upload directly
  if (isCloudinaryConfigured) {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: `kunal-portfolio/${folder}`,
          resource_type: resourceType,
          use_filename: true,
          unique_filename: true,
        },
        (error, result) => {
          if (error || !result) {
            return reject(new AppError(`Cloudinary upload failed: ${error?.message || 'Unknown error'}`, 502));
          }
          resolve({
            secure_url: result.secure_url,
            public_id: result.public_id,
            width: result.width,
            height: result.height,
            format: result.format,
            bytes: result.bytes,
            original_filename: result.original_filename || originalFilename,
          });
        }
      );

      const readableStream = new Readable();
      readableStream.push(buffer);
      readableStream.push(null);
      readableStream.pipe(uploadStream);
    });
  }

  // Graceful local development fallback when Cloudinary credentials are not set
  console.log(`[Cloudinary Mock] Cloudinary not configured. Generating simulated asset URL for "${folder}/${originalFilename || 'asset'}"`);
  const simulatedPublicId = `dev_mock_${Date.now()}_${Math.random().toString(36).substring(7)}`;
  const base64Data = buffer.toString('base64');
  const isPdf = resourceType === 'raw' || originalFilename?.toLowerCase().endsWith('.pdf');
  const mimePrefix = isPdf ? 'application/pdf' : 'image/png';
  const dataUrl = `data:${mimePrefix};base64,${base64Data}`;

  return {
    secure_url: dataUrl,
    public_id: simulatedPublicId,
    width: 1200,
    height: 800,
    format: isPdf ? 'pdf' : 'png',
    bytes: buffer.length,
    original_filename: originalFilename || 'asset',
  };
};

export const deleteFromCloudinary = async (publicId: string, resourceType: 'image' | 'raw' = 'image'): Promise<void> => {
  if (!publicId || publicId.startsWith('dev_mock_') || !isCloudinaryConfigured) {
    return;
  }

  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
    console.log(`[Cloudinary] Deleted asset: ${publicId}`);
  } catch (error: any) {
    console.warn(`[Cloudinary Warning] Could not delete asset ${publicId}:`, error.message);
  }
};
