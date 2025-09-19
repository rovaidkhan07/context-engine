// Image Actual Controller
// Handles actual image generation for blog sections

import { BaseController } from '../../shared/baseController.js';
import { BrandKitDataService } from '../../../services/data/brandKitDataService.js';
import { ImageGeneratorController } from './imageGeneratorController.js';
import { ImageStorageController } from './imageStorageController.js';

export class ImageActualController extends BaseController {
  constructor(env) {
    super(env);
    this.brandKitData = new BrandKitDataService(env.DB);
    this.imageGenerator = new ImageGeneratorController(env);
    this.imageStorage = new ImageStorageController(env);
  }

  // POST /api/content/generate-actual-images - Generate actual images for blog sections
  async generateActualSectionImages(request) {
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

      // Generate images for sections
      const imageResults = await this.imageGenerator.generateImagesForSections(
        sections, 
        brandKit, 
        blogId, 
        brandKitId
      );

      // Store results in database
      const storedResults = await this.imageStorage.storeImageResults(
        imageResults, 
        blogId, 
        brandKitId
      );

      return this.createSuccessResponse({
        blog_id: blogId,
        images: storedResults,
        brand_kit: brandKit ? {
          id: brandKit.id,
          name: brandKit.name,
          brand_voice: brandKit.brand_voice,
          brand_colors: brandKit.brand_colors
        } : null
      }, 'Images generated successfully for blog sections');

    } catch (error) {
      console.error('Error generating actual section images:', error);
      return this.createErrorResponse('Image generation failed', error.message);
    }
  }
}