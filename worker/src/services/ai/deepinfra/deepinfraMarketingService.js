// DeepInfra Marketing Service
// Handles marketing-specific image generation

import { DeepInfraCoreService } from './deepinfraCoreService.js';

export class DeepInfraMarketingService {
  constructor(apiKey) {
    this.core = new DeepInfraCoreService(apiKey);
  }

  // Generate marketing banner image
  async generateMarketingBanner(prompt, brandColors = [], options = {}) {
    const enhancedPrompt = `${prompt}, professional marketing banner, high quality, commercial use, ${brandColors.length > 0 ? `brand colors: ${brandColors.join(', ')}` : ''}`;
    
    return await this.core.generateImage(enhancedPrompt, {
      width: 1200,
      height: 630,
      ...options
    });
  }

  // Generate social media post image
  async generateSocialMediaImage(prompt, platform = 'instagram', options = {}) {
    const dimensions = {
      instagram: { width: 1080, height: 1080 },
      facebook: { width: 1200, height: 630 },
      twitter: { width: 1200, height: 675 },
      linkedin: { width: 1200, height: 627 }
    };

    const platformDimensions = dimensions[platform] || dimensions.instagram;
    const enhancedPrompt = `${prompt}, ${platform} post, social media, engaging, high quality`;

    return await this.core.generateImage(enhancedPrompt, {
      ...platformDimensions,
      ...options
    });
  }
}
