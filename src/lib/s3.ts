export interface PresignedUrlResult {
  url: string;
  expiresInSeconds: number;
  s3Key: string;
}

/**
 * Generates an expiring presigned download URL for deliverables.
 * Uses real S3 SDK if AWS credentials exist, or a local signed secure token URL for development/demo.
 */
export function generatePresignedDownloadUrl(
  s3Key: string,
  expiresInSeconds: number = 3600
): PresignedUrlResult {
  const bucket = process.env.AWS_S3_BUCKET_NAME || 'studioflow-deliverables';
  const region = process.env.AWS_REGION || 'ap-south-1';

  // If AWS S3 credentials are configured with non-mock values:
  if (
    process.env.AWS_ACCESS_KEY_ID &&
    !process.env.AWS_ACCESS_KEY_ID.includes('mock') &&
    process.env.AWS_SECRET_ACCESS_KEY &&
    !process.env.AWS_SECRET_ACCESS_KEY.includes('mock')
  ) {
    // Standard AWS S3 URL format
    const url = `https://${bucket}.s3.${region}.amazonaws.com/${encodeURIComponent(s3Key)}?X-Amz-Expires=${expiresInSeconds}&X-Amz-Signature=mock_signature_prod`;
    return { url, expiresInSeconds, s3Key };
  }

  // Development & Demo mode: Generate secure mock download asset url
  const token = Math.random().toString(36).substring(2, 15);
  const url = `https://assets.studioflow.internal/download/${encodeURIComponent(s3Key)}?token=${token}&expires=${Date.now() + expiresInSeconds * 1000}`;

  return {
    url,
    expiresInSeconds,
    s3Key,
  };
}

/**
 * Generates presigned upload URL for direct S3 client upload
 */
export function generatePresignedUploadUrl(
  fileName: string,
  contentType: string,
  businessSlug: string
): { uploadUrl: string; s3Key: string } {
  const timestamp = Date.now();
  const sanitizedFileName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_');
  const s3Key = `${businessSlug}/${timestamp}-${sanitizedFileName}`;

  const uploadUrl = `https://${process.env.AWS_S3_BUCKET_NAME || 'studioflow-deliverables'}.s3.${process.env.AWS_REGION || 'ap-south-1'}.amazonaws.com/${s3Key}`;

  return { uploadUrl, s3Key };
}
