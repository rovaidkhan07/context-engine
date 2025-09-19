// Gemini Service
// Orchestrates all Gemini AI operations

import { GeminiCoreService } from './geminiCoreService.js';
import { GeminiBlogService } from './geminiBlogService.js';
import { GeminiImageService } from './geminiImageService.js';
import { GeminiOutlineService } from './geminiOutlineService.js';

export class GeminiService {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.core = new GeminiCoreService(apiKey);
    this.blog = new GeminiBlogService(apiKey);
    this.image = new GeminiImageService(apiKey);
    this.outline = new GeminiOutlineService(apiKey);
  }

  // Generate content using Gemini API
  async generateContent(prompt, options = {}) {
    return await this.core.generateContent(prompt, options);
  }

  // Generate comprehensive blog post with all elements
  async generateComprehensiveBlog(prompt, brandKit = null, options = {}) {
    return await this.blog.generateComprehensiveBlog(prompt, brandKit, options);
  }

  // Generate image prompts for sections
  async generateImagePromptsForSections(sections, brandKit = null) {
    return await this.image.generateImagePromptsForSections(sections, brandKit);
  }

  // Generate blog outline
  async generateOutline(topic, contentType = 'blog') {
    return await this.outline.generateOutline(topic, contentType);
  }

  // Generate topic suggestions based on brandkit
  async generateTopicSuggestions(brandKit, count = 4) {
    return await this.blog.generateTopicSuggestions(brandKit, count);
  }
}