// Media Generation Controller
// Orchestrates all media generation operations

import { MediaImageController } from './mediaImageController.js';
import { MediaBannerController } from './mediaBannerController.js';
import { MediaSocialController } from './mediaSocialController.js';
import { MediaLogoController } from './mediaLogoController.js';

export class MediaGenerationController {
  constructor(env) {
    this.env = env;
    this.mediaImage = new MediaImageController(env);
    this.mediaBanner = new MediaBannerController(env);
    this.mediaSocial = new MediaSocialController(env);
    this.mediaLogo = new MediaLogoController(env);
  }

  // POST /api/media/generate-image - Generate image from prompt
  async generateImage(request) {
    return await this.mediaImage.generateImage(request);
  }

  // POST /api/media/generate-banner - Generate marketing banner
  async generateBanner(request) {
    return await this.mediaBanner.generateBanner(request);
  }

  // POST /api/media/generate-social - Generate social media image
  async generateSocialMediaImage(request) {
    return await this.mediaSocial.generateSocialMediaImage(request);
  }

  // POST /api/media/generate-logo - Generate logo
  async generateLogo(request) {
    return await this.mediaLogo.generateLogo(request);
  }
}