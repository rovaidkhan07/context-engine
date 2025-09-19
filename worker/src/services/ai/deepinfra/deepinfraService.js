// DeepInfra Service
// Orchestrates all DeepInfra image generation operations

import { DeepInfraCoreService } from './deepinfraCoreService.js';
import { DeepInfraMarketingService } from './deepinfraMarketingService.js';
import { DeepInfraLogoService } from './deepinfraLogoService.js';

export class DeepInfraService {
  constructor(apiKey) {
    this.core = new DeepInfraCoreService(apiKey);
    this.marketing = new DeepInfraMarketingService(apiKey);
    this.logo = new DeepInfraLogoService(apiKey);
  }

  // Generate image from text prompt
  async generateImage(prompt, options = {}) {
    return await this.core.generateImage(prompt, options);
  }

  // Generate marketing banner image
  async generateMarketingBanner(prompt, brandColors = [], options = {}) {
    return await this.marketing.generateMarketingBanner(prompt, brandColors, options);
  }

  // Generate social media post image
  async generateSocialMediaImage(prompt, platform = 'instagram', options = {}) {
    return await this.marketing.generateSocialMediaImage(prompt, platform, options);
  }

  // Generate logo design
  async generateLogo(companyName, industry, style = 'modern', options = {}) {
    return await this.logo.generateLogo(companyName, industry, style, options);
  }
}