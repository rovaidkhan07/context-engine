// Media Banner Controller
// Handles banner generation operations

import { DeepInfraService } from '../../services/ai/deepinfra/deepinfraService.js';
import { MediaModel } from '../../models/mediaModel.js';
import { BaseController } from '../shared/baseController.js';

export class MediaBannerController extends BaseController {
  constructor(env) {
    super(env);
    this.deepinfraService = new DeepInfraService(env.DEEPINFRA_API_KEY);
    this.mediaModel = new MediaModel(env.DB);
  }

  // POST /api/media/generate-banner - Generate marketing banner
  async generateBanner(request) {
    try {
      const body = await request.json();
      const { prompt, brandColors = [], options = {} } = body;

      const validation = this.validateRequiredFields(body, ['prompt']);
      if (!validation.isValid) {
        return this.createErrorResponse(validation.error, validation.message, 400);
      }

      const mediaData = {
        title: `Banner: ${this.extractTitle(prompt)}`,
        media_type: 'image',
        generation_type: 'banner',
        prompt: prompt,
        model_used: options.model || 'black-forest-labs/FLUX-1-schnell',
        status: 'processing',
        metadata: { options, brandColors }
      };

      const savedMedia = await this.mediaModel.createMedia(mediaData);

      try {
        const generatedBanner = await this.deepinfraService.generateMarketingBanner(prompt, brandColors, options);
        
        const updateData = {
          file_url: generatedBanner.data[0].url,
          width: 1200,
          height: 630,
          status: 'completed',
          metadata: { 
            ...savedMedia.metadata, 
            generation_result: generatedBanner 
          }
        };

        const updatedMedia = await this.mediaModel.updateMedia(savedMedia.id, updateData);

        return this.createSuccessResponse(updatedMedia, 'Banner generated successfully');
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
      console.error('Error generating banner:', error);
      return this.createErrorResponse('Banner generation failed', error.message);
    }
  }
}
