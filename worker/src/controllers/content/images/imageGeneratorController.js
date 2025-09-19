// Image Generator Controller
// Handles the actual image generation logic

import { BaseController } from '../../shared/baseController.js';

export class ImageGeneratorController extends BaseController {
  constructor(env) {
    super(env);
  }

  // Generate images for sections
  async generateImagesForSections(sections, brandKit, blogId, brandKitId) {
    try {
      // Import DeepInfra service
      const { DeepInfraService } = await import('../../../services/ai/deepinfra/deepinfraService.js');
      const deepInfraService = new DeepInfraService(this.env.DEEPINFRA_API_KEY);

      const imageResults = [];

      // Generate images for each section
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        
        try {
          // Enhance the image prompt with brand context
          let enhancedPrompt = section.image_prompt;
          if (brandKit) {
            const brandContext = `Brand colors: ${JSON.stringify(brandKit.brand_colors)}, Brand voice: ${brandKit.brand_voice}`;
            enhancedPrompt = `${section.image_prompt}. Style: ${brandContext}`;
          }

          // Generate the actual image
          const imageResult = await deepInfraService.generateImage(enhancedPrompt, {
            width: 1024,
            height: 768,
            steps: 20,
            guidance_scale: 7.5
          });

          imageResults.push({
            section_index: i,
            section_title: section.title || `Section ${i + 1}`,
            image_result: imageResult,
            prompt: enhancedPrompt,
            status: 'generated'
          });

        } catch (error) {
          console.error(`Error generating image for section ${i}:`, error);
          imageResults.push({
            section_index: i,
            section_title: section.title || `Section ${i + 1}`,
            image_result: null,
            prompt: section.image_prompt,
            status: 'failed',
            error: error.message
          });
        }
      }

      return imageResults;
    } catch (error) {
      console.error('Error in image generation process:', error);
      throw error;
    }
  }
}
