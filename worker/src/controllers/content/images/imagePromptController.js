// Image Prompt Controller
// Handles image prompt generation for blog sections

import { BaseController } from '../../shared/baseController.js';
import { GeminiService } from '../../../services/ai/gemini/geminiService.js';
import { BrandKitDataService } from '../../../services/data/brandKitDataService.js';

export class ImagePromptController extends BaseController {
  constructor(env) {
    super(env);
    this.geminiService = new GeminiService(env.GEMINI_API_KEY);
    this.brandKitData = new BrandKitDataService(env.DB);
  }

  // POST /api/content/generate-images - Generate images for blog sections
  async generateSectionImages(request) {
    try {
      const body = await request.json();
      const { blogId, sections, brandKitId } = body;

      const validation = this.validateRequiredFields(body, ['blogId', 'sections']);
      if (!validation.isValid) {
        return this.createErrorResponse(validation.error, validation.message, 400);
      }

      // Fetch brand kit if provided
      let brandKit = null;
      if (brandKitId) {
        try {
          brandKit = await this.brandKitData.getBrandKitById(brandKitId);
        } catch (error) {
          console.error('Error fetching brand kit for image generation:', error);
        }
      }

      // Generate enhanced image prompts for each section
      const enhancedSections = await this.geminiService.generateImagePromptsForSections(sections, brandKit);

      // Return the enhanced sections with image prompts
      return this.createSuccessResponse({
        blog_id: blogId,
        sections: enhancedSections,
        brand_kit: brandKit ? {
          id: brandKit.id,
          name: brandKit.name,
          brand_voice: brandKit.brand_voice,
          brand_colors: brandKit.brand_colors
        } : null
      }, 'Image prompts generated successfully for blog sections');

    } catch (error) {
      console.error('Error generating section image prompts:', error);
      return this.createErrorResponse('Image prompt generation failed', error.message);
    }
  }
}
