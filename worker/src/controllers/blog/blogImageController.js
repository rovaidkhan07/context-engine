// Blog Image Controller
// Handles image generation for blog sections

import { BaseController } from '../shared/baseController.js';
import { DeepInfraService } from '../../services/ai/deepinfra/deepinfraService.js';
import { R2Service } from '../../services/storage/r2Service.js';
import { MediaModel } from '../../models/mediaModel.js';

export class BlogImageController extends BaseController {
  constructor(env) {
    super(env);
    this.deepinfraService = new DeepInfraService(env.DEEPINFRA_API_KEY);
    this.r2Service = new R2Service(env.MEDIA_BUCKET);
    this.mediaModel = new MediaModel(env.DB);
  }

  // Generate images for blog sections
  async generateImagesForSections(sections, brandKit = null, userId = null) {
    const sectionsWithImages = [];
    
    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      const sectionWithImage = { ...section };
      
      try {
        if (section.image_prompt) {
          let enhancedPrompt = section.image_prompt;
          if (brandKit?.brand_colors) {
            const colors = Object.values(brandKit.brand_colors).join(', ');
            enhancedPrompt = `${section.image_prompt}, ${brandKit.brand_voice || 'professional'} style, brand colors: ${colors}`;
          }
          
          const imageResult = await Promise.race([
            this.deepinfraService.generateImage(enhancedPrompt, { width: 1024, height: 576, num_inference_steps: 20, guidance_scale: 7.5 }),
            new Promise((_, reject) => setTimeout(() => reject(new Error('AI image generation timeout')), 15000))
          ]);
          
          if (imageResult?.data?.[0]) {
            const fileName = `ai-blog-${Date.now()}-${i}.png`;
            const uploadResult = await this.r2Service.uploadBase64Image(imageResult.data[0].url, fileName, 'image/png');
            
            const mediaData = {
              title: `AI Image for ${section.heading}`,
              media_type: 'image',
              generation_type: 'blog_section',
              prompt: enhancedPrompt,
              model_used: 'black-forest-labs/FLUX-1-schnell',
              status: 'completed',
              file_url: uploadResult.publicUrl,
              width: 1024,
              height: 576,
              user_id: userId,
              metadata: { section_heading: section.heading, r2_file_name: uploadResult.fileName, file_size: uploadResult.size, is_ai_generated: true, is_converted_to_png: true }
            };
            
            const savedMedia = await this.mediaModel.createMedia(mediaData);
            sectionWithImage.image = {
              id: savedMedia.id,
              url: uploadResult.publicUrl,
              r2_url: uploadResult.r2Url,
              alt_text: `AI-generated image for ${section.heading}`,
              caption: section.image_prompt,
              media_id: savedMedia.id,
              is_ai_generated: true,
              is_converted_to_png: true,
              is_saved_to_r2: uploadResult.isSavedToR2,
              is_direct_data_url: uploadResult.isDirectDataUrl
            };
          }
        }
      } catch (error) {
        console.error(`AI image generation failed for section "${section.heading}":`, error.message);
      }
      
      sectionsWithImages.push(sectionWithImage);
    }
    
    return sectionsWithImages;
  }

  // Add fallback images to sections
  addFallbackImagesToSections(sections) {
    return sections.map((section) => {
      if (!section.image) {
        return {
          ...section,
          image: {
            url: `data:image/svg+xml;base64,${Buffer.from(`<svg width="800" height="400" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#f3f4f6"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" font-family="Arial" font-size="24" fill="#6b7280">${section.heading}</text></svg>`).toString('base64')}`,
            alt_text: `Placeholder for ${section.heading}`,
            caption: section.image_prompt || `Professional image for ${section.heading.toLowerCase()}`
          }
        };
      }
      return section;
    });
  }
}
