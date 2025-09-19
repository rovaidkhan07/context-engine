// Media Social Controller
// Handles social media image generation operations

import { DeepInfraService } from '../../services/ai/deepinfra/deepinfraService.js';
import { MediaModel } from '../../models/mediaModel.js';
import { BaseController } from '../shared/baseController.js';

export class MediaSocialController extends BaseController {
  constructor(env) {
    super(env);
    this.deepinfraService = new DeepInfraService(env.DEEPINFRA_API_KEY);
    this.mediaModel = new MediaModel(env.DB);
  }

  // POST /api/media/generate-social - Generate social media image
  async generateSocialMediaImage(request) {
    try {
      const body = await request.json();
      const { prompt, platform = 'instagram', options = {} } = body;

      const validation = this.validateRequiredFields(body, ['prompt']);
      if (!validation.isValid) {
        return this.createErrorResponse(validation.error, validation.message, 400);
      }

      const mediaData = {
        title: `${platform} Post: ${this.extractTitle(prompt)}`,
        media_type: 'image',
        generation_type: 'social_media',
        prompt: prompt,
        model_used: options.model || 'black-forest-labs/FLUX-1-schnell',
        status: 'processing',
        metadata: { options, platform }
      };

      const savedMedia = await this.mediaModel.createMedia(mediaData);

      try {
        const generatedImage = await this.deepinfraService.generateSocialMediaImage(prompt, platform, options);
        
        const dimensions = {
          instagram: { width: 1080, height: 1080 },
          facebook: { width: 1200, height: 630 },
          twitter: { width: 1200, height: 675 },
          linkedin: { width: 1200, height: 627 }
        };

        const platformDimensions = dimensions[platform] || dimensions.instagram;

        const updateData = {
          file_url: generatedImage.data[0].url,
          width: platformDimensions.width,
          height: platformDimensions.height,
          status: 'completed',
          metadata: { 
            ...savedMedia.metadata, 
            generation_result: generatedImage 
          }
        };

        const updatedMedia = await this.mediaModel.updateMedia(savedMedia.id, updateData);

        return this.createSuccessResponse(updatedMedia, 'Social media image generated successfully');
      } catch (generationError) {
        await this.mediaModel.updateMediaStatus(savedMedia.id, 'failed', {
          metadata: { 
            ...savedMedia.metadata, 
            error: generationError.message 
          }
        });
        throw generationError;
      }
    } catch (error) {
      console.error('Error generating social media image:', error);
      return this.createErrorResponse('Social media image generation failed', error.message);
    }
  }
}
