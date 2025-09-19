// DeepInfra Logo Service
// Handles logo generation functionality

import { DeepInfraCoreService } from './deepinfraCoreService.js';

export class DeepInfraLogoService {
  constructor(apiKey) {
    this.core = new DeepInfraCoreService(apiKey);
  }

  // Generate logo design
  async generateLogo(companyName, industry, style = 'modern', options = {}) {
    const stylePrompts = {
      modern: 'modern logo design, clean lines, minimalist',
      classic: 'classic logo design, timeless, professional',
      creative: 'creative logo design, unique, artistic',
      corporate: 'corporate logo design, professional, trustworthy'
    };

    const enhancedPrompt = `${companyName} logo, ${industry} industry, ${stylePrompts[style] || stylePrompts.modern}, vector style, professional branding`;

    return await this.core.generateImage(enhancedPrompt, {
      width: 1024,
      height: 1024,
      ...options
    });
  }
}
