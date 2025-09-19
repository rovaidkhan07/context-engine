// Image Storage Controller
// Handles image storage and database operations

import { BaseController } from '../../shared/baseController.js';
import { MediaModel } from '../../../models/mediaModel.js';

export class ImageStorageController extends BaseController {
  constructor(env) {
    super(env);
    this.mediaModel = new MediaModel(env.DB);
  }

  // Store image results in database
  async storeImageResults(imageResults, blogId, brandKitId) {
    const storedResults = [];

    for (const result of imageResults) {
      if (result.status === 'generated' && result.image_result) {
        try {
          // Store image metadata in database
          const mediaData = {
            file_name: `blog_${blogId}_section_${result.section_index + 1}.png`,
            file_type: 'image',
            file_url: result.image_result.image_url,
            file_size: result.image_result.file_size || 0,
            content_id: blogId,
            generation_method: 'deepinfra_section_image',
            metadata: {
              section_index: result.section_index,
              section_title: result.section_title,
              original_prompt: result.prompt,
              enhanced_prompt: result.prompt,
              brand_kit_id: brandKitId,
              generation_params: {
                width: 1024,
                height: 768,
                steps: 20,
                guidance_scale: 7.5
              }
            }
          };

          const savedMedia = await this.mediaModel.createMedia(mediaData);

          storedResults.push({
            section_index: result.section_index,
            section_title: result.section_title,
            image_id: savedMedia.id,
            image_url: result.image_result.image_url,
            prompt: result.prompt,
            status: 'generated'
          });

        } catch (error) {
          console.error(`Error storing image for section ${result.section_index}:`, error);
          storedResults.push({
            section_index: result.section_index,
            section_title: result.section_title,
            image_id: null,
            image_url: null,
            prompt: result.prompt,
            status: 'failed',
            error: error.message
          });
        }
      } else {
        // Pass through failed results
        storedResults.push({
          section_index: result.section_index,
          section_title: result.section_title,
          image_id: null,
          image_url: null,
          prompt: result.prompt,
          status: 'failed',
          error: result.error
        });
      }
    }

    return storedResults;
  }
}
