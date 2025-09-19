// Content Image Controller
// Handles image generation operations for content

import { BaseController } from '../shared/baseController.js';
import { ImageGenerationController } from './images/imageGenerationController.js';

export class ContentImageController extends BaseController {
  constructor(env) {
    super(env);
    this.imageGeneration = new ImageGenerationController(env);
  }

  // Generate section images
  async generateSectionImages(request) {
    return await this.imageGeneration.generateSectionImages(request);
  }

  // Generate actual section images
  async generateActualSectionImages(request) {
    return await this.imageGeneration.generateActualSectionImages(request);
  }
}
