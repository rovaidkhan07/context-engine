// R2 Core Service
// Handles core R2 storage operations

export class R2CoreService {
  constructor(r2Bucket) {
    this.bucket = r2Bucket;
  }

  // Upload buffer to R2
  async uploadBuffer(buffer, fileName, contentType = 'image/png', metadata = {}) {
    try {
      if (!this.bucket) {
        throw new Error('R2 bucket not available');
      }

      const uploadResult = await this.bucket.put(fileName, buffer, {
        httpMetadata: {
          contentType: contentType,
          cacheControl: 'public, max-age=31536000'
        },
        customMetadata: {
          uploadedAt: new Date().toISOString(),
          ...metadata
        }
      });

      // Use the proper R2 public URL format
      // The bucket name is 'context-engine-media' as seen in wrangler.toml
      const publicUrl = `https://pub-4501c3c1941b4e14a1d9d1de971154ae.r2.dev/${fileName}`;
      
      return {
        success: true,
        fileName: fileName,
        publicUrl: publicUrl,
        size: buffer.byteLength,
        contentType: contentType
      };
    } catch (error) {
      console.error('Error uploading to R2:', error);
      throw new Error(`Failed to upload to R2: ${error.message}`);
    }
  }

  // Delete file from R2
  async deleteFile(fileName) {
    try {
      if (!this.bucket) {
        throw new Error('R2 bucket not available');
      }

      await this.bucket.delete(fileName);
      return { success: true };
    } catch (error) {
      console.error('Error deleting file from R2:', error);
      throw new Error(`Failed to delete file from R2: ${error.message}`);
    }
  }

  // Get file metadata
  async getFileMetadata(fileName) {
    try {
      if (!this.bucket) {
        throw new Error('R2 bucket not available');
      }

      const object = await this.bucket.head(fileName);
      return {
        success: true,
        metadata: object.customMetadata,
        size: object.size,
        contentType: object.httpMetadata?.contentType,
        lastModified: object.uploaded
      };
    } catch (error) {
      console.error('Error getting file metadata from R2:', error);
      throw new Error(`Failed to get file metadata from R2: ${error.message}`);
    }
  }
}
