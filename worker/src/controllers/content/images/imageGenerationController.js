// Image Generation Controller
// Orchestrates image generation operations for blog sections

import { ImagePromptController } from './imagePromptController.js';
import { ImageActualController } from './imageActualController.js';

export class ImageGenerationController {
  constructor(env) {
    this.env = env;
    this.imagePrompt = new ImagePromptController(env);
    this.imageActual = new ImageActualController(env);
  }

  // POST /api/content/generate-images - Generate images for blog sections
  async generateSectionImages(request) {
    return await this.imagePrompt.generateSectionImages(request);
  }

  // POST /api/content/generate-actual-images - Generate actual images for blog sections
  async generateActualSectionImages(request) {
    return await this.imageActual.generateActualSectionImages(request);
  }
}