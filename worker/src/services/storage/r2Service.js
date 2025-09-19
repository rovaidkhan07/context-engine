// R2 Service
// Orchestrates all R2 storage operations

import { R2CoreService } from './r2CoreService.js';
import { R2ImageService } from './r2ImageService.js';

export class R2Service {
  constructor(r2Bucket) {
    this.core = new R2CoreService(r2Bucket);
    this.image = new R2ImageService(r2Bucket);
  }

  // Upload base64 image to R2 AND return data URL for immediate display
  async uploadBase64Image(base64Data, fileName, contentType = 'image/png') {
    return await this.image.uploadBase64Image(base64Data, fileName, contentType);
  }

  // Upload image from URL to R2
  async uploadImageFromUrl(imageUrl, fileName) {
    return await this.image.uploadImageFromUrl(imageUrl, fileName);
  }

  // Delete image from R2
  async deleteImage(fileName) {
    return await this.core.deleteFile(fileName);
  }

  // Get image metadata
  async getImageMetadata(fileName) {
    return await this.core.getFileMetadata(fileName);
  }
}