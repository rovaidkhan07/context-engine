// Content Media Controller
// Handles media operations for content

import { BaseController } from '../shared/baseController.js';
import { MediaGenerationController } from '../media/mediaGenerationController.js';
import { MediaCrudController } from '../media/mediaCrudController.js';

export class ContentMediaController extends BaseController {
  constructor(env) {
    super(env);
    this.mediaGeneration = new MediaGenerationController(env);
    this.mediaCrud = new MediaCrudController(env);
  }

  // Generate image
  async generateImage(request) {
    return await this.mediaGeneration.generateImage(request);
  }

  // Generate banner
  async generateBanner(request) {
    return await this.mediaGeneration.generateBanner(request);
  }

  // Generate social media image
  async generateSocialMediaImage(request) {
    return await this.mediaGeneration.generateSocialMediaImage(request);
  }

  // Generate logo
  async generateLogo(request) {
    return await this.mediaGeneration.generateLogo(request);
  }

  // Get all media
  async getAllMedia(request) {
    return await this.mediaCrud.getAllMedia(request);
  }

  // Get media by ID
  async getMediaById(request, id) {
    return await this.mediaCrud.getMediaById(request, id);
  }

  // Delete media
  async deleteMedia(request, id) {
    return await this.mediaCrud.deleteMedia(request, id);
  }
}
