// R2 Image Service
// Handles image-specific R2 operations

import { R2CoreService } from './r2CoreService.js';

export class R2ImageService {
  constructor(r2Bucket) {
    this.core = new R2CoreService(r2Bucket);
    this.disableR2Upload = false; // R2 is now properly configured
  }

  // Upload base64 image to R2 AND return data URL for immediate display
  async uploadBase64Image(base64Data, fileName, contentType = 'image/png') {
    try {
      console.log('R2Service: Converting base64 for data URL...');
      
      // Remove data URL prefix if present
      const base64String = base64Data.replace(/^data:image\/[a-z]+;base64,/, '');
      
      // Convert base64 to Uint8Array
      const binaryString = atob(base64String);
      const buffer = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        buffer[i] = binaryString.charCodeAt(i);
      }
      
      // Generate unique filename
      const timestamp = Date.now();
      const baseFileName = fileName.replace(/\.[^/.]+$/, ""); // Remove existing extension
      const uniqueFileName = `${timestamp}-${baseFileName}.png`;
      
      // Create data URL for immediate display
      const dataUrl = `data:image/png;base64,${base64String}`;
      
      // Skip R2 upload if disabled
      let r2Url = null;
      if (this.disableR2Upload) {
        console.log('R2Service: R2 upload disabled, using data URL only');
      } else if (this.core.bucket) {
        try {
          console.log('R2Service: Saving to R2 bucket...');
          const uploadResult = await this.core.uploadBuffer(buffer, uniqueFileName, 'image/png', {
            originalFileName: fileName,
            convertedToPng: true,
            isAIGenerated: true
          });
          
          r2Url = uploadResult.publicUrl;
          console.log('✅ Image saved to R2:', r2Url);
        } catch (r2Error) {
          console.log('⚠️ R2 upload failed, using data URL only:', r2Error.message);
        }
      } else {
        console.log('⚠️ No R2 bucket available, using data URL only');
      }
      
      console.log('✅ Using direct base64 data URL for immediate display');
      
      return {
        success: true,
        fileName: uniqueFileName,
        publicUrl: dataUrl, // Direct base64 data URL for immediate display
        r2Url: r2Url, // R2 URL if saved successfully
        size: buffer.byteLength,
        contentType: 'image/png',
        isDirectDataUrl: true,
        isSavedToR2: !!r2Url,
        isConverted: true,
        // Always return data URL as the main URL for now
        displayUrl: dataUrl
      };
    } catch (error) {
      console.error('R2Service: Error processing base64:', error);
      throw new Error(`Failed to process base64: ${error.message}`);
    }
  }

  // Upload image from URL to R2
  async uploadImageFromUrl(imageUrl, fileName) {
    try {
      // Check if we're in local development (no R2 bucket available)
      if (!this.core.bucket) {
        console.log('R2Service: No R2 bucket available, using fallback for local development');
        
        // For local development, return a placeholder URL
        const timestamp = Date.now();
        const uniqueFileName = `${timestamp}-${fileName}`;
        
        return {
          success: true,
          fileName: uniqueFileName,
          publicUrl: `https://via.placeholder.com/1024x576/667eea/ffffff?text=Generated+Image+${timestamp}`,
          size: 0,
          contentType: 'image/png',
          isPlaceholder: true
        };
      }
      
      // Fetch the image
      const response = await fetch(imageUrl);
      if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.statusText}`);
      }

      const buffer = await response.arrayBuffer();
      const contentType = response.headers.get('content-type') || 'image/jpeg';
      
      // Generate unique filename
      const timestamp = Date.now();
      const uniqueFileName = `${timestamp}-${fileName}`;
      
      // Skip R2 upload for now, return data URL
      const dataUrl = `data:${contentType};base64,${Buffer.from(buffer).toString('base64')}`;
      
      return {
        success: true,
        fileName: uniqueFileName,
        publicUrl: dataUrl,
        size: buffer.byteLength,
        contentType: contentType,
        isDirectDataUrl: true,
        isSavedToR2: false
      };
    } catch (error) {
      console.error('Error uploading image from URL to R2:', error);
      throw new Error(`Failed to upload image from URL to R2: ${error.message}`);
    }
  }
}
