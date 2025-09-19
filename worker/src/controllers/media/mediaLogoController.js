// Media Logo Controller
// Handles logo generation operations

import { DeepInfraService } from '../../services/ai/deepinfra/deepinfraService.js';
import { MediaModel } from '../../models/mediaModel.js';
import { BaseController } from '../shared/baseController.js';

export class MediaLogoController extends BaseController {
  constructor(env) {
    super(env);
    this.deepinfraService = new DeepInfraService(env.DEEPINFRA_API_KEY);
    this.mediaModel = new MediaModel(env.DB);
  }

  // POST /api/media/generate-logo - Generate logo
  async generateLogo(request) {
    try {
      const body = await request.json();
      const { companyName, industry, style = 'modern', options = {} } = body;

      const validation = this.validateRequiredFields(body, ['companyName', 'industry']);
      if (!validation.isValid) {
        return this.createErrorResponse(validation.error, validation.message, 400);
      }

      const mediaData = {
        title: `Logo: ${companyName}`,
        media_type: 'image',
        generation_type: 'logo',
        prompt: `${companyName} logo, ${industry} industry`,
        model_used: options.model || 'black-forest-labs/FLUX-1-schnell',
        status: 'processing',
        metadata: { options, companyName, industry, style }
      };

      const savedMedia = await this.mediaModel.createMedia(mediaData);

      try {
        const generatedLogo = await this.deepinfraService.generateLogo(companyName, industry, style, options);
        
        const updateData = {
          file_url: generatedLogo.data[0].url,
          width: 1024,
          height: 1024,
          status: 'completed',
          metadata: { 
            ...savedMedia.metadata, 
            generation_result: generatedLogo 
          }
        };

        const updatedMedia = await this.mediaModel.updateMedia(savedMedia.id, updateData);

        return this.createSuccessResponse(updatedMedia, 'Logo generated successfully');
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
      console.error('Error generating logo:', error);
      return this.createErrorResponse('Logo generation failed', error.message);
    }
  }
}
