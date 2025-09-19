// Media Image Controller
// Handles basic image generation operations

import { DeepInfraService } from '../../services/ai/deepinfra/deepinfraService.js';
import { MediaModel } from '../../models/mediaModel.js';
import { BaseController } from '../shared/baseController.js';
import { R2Service } from '../../services/storage/r2Service.js';

export class MediaImageController extends BaseController {
  constructor(env) {
    super(env);
    this.deepinfraService = new DeepInfraService(env.DEEPINFRA_API_KEY);
    this.r2Service = new R2Service(env.MEDIA_BUCKET);
    this.mediaModel = new MediaModel(env.DB);
  }

  // POST /api/media/generate-image - Generate image from prompt
  async generateImage(request) {
    try {
      const body = await request.json();
      const { prompt, options = {} } = body;

      const validation = this.validateRequiredFields(body, ['prompt']);
      if (!validation.isValid) {
        return this.createErrorResponse(validation.error, validation.message, 400);
      }

      const mediaData = {
        title: this.extractTitle(prompt),
        media_type: 'image',
        generation_type: 'custom',
        prompt: prompt,
        model_used: options.model || 'black-forest-labs/FLUX-1-schnell',
        status: 'processing',
        metadata: { options }
      };

      try {
        const generatedImage = await this.deepinfraService.generateImage(prompt, options);
        
        // Upload base64 image to R2
        const fileName = `image-${Date.now()}.png`;
        const uploadResult = await this.r2Service.uploadBase64Image(
          generatedImage.data[0].url,
          fileName,
          'image/png'
        );
        
        // Update media data with R2 URL
        const updateData = {
          file_url: uploadResult.publicUrl,
          width: options.width || 1024,
          height: options.height || 1024,
          status: 'completed',
          metadata: {
            ...mediaData.metadata,
            r2_file_name: uploadResult.fileName,
            file_size: uploadResult.size,
            generation_result: generatedImage
          }
        };
        
        const savedMedia = await this.mediaModel.createMedia({
          ...mediaData,
          ...updateData
        });
        
        return this.createSuccessResponse({
          prompt: prompt,
          image_url: uploadResult.publicUrl,
          r2_file_name: uploadResult.fileName,
          width: options.width || 1024,
          height: options.height || 1024,
          model_used: options.model || 'black-forest-labs/FLUX-1-schnell',
          media_id: savedMedia.id,
          generation_result: generatedImage
        }, 'Image generated and uploaded to R2 successfully');
        
      } catch (generationError) {
        console.error('Image generation failed:', generationError);
        throw generationError;
      }
    } catch (error) {
      console.error('Error generating image:', error);
      return this.createErrorResponse('Image generation failed', error.message);
    }
  }
}
