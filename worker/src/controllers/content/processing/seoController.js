// SEO Controller
// Handles SEO optimization operations

import { BaseController } from '../../shared/baseController.js';
import { GeminiService } from '../../../services/ai/gemini/geminiService.js';
import { ContentModel } from '../../../models/contentModel.js';

export class SeoController extends BaseController {
  constructor(env) {
    super(env);
    this.geminiService = new GeminiService(env.GEMINI_API_KEY);
    this.contentModel = new ContentModel(env.DB);
  }

  // POST /api/content/seo-optimize - SEO optimize content
  async seoOptimizeContent(request) {
    try {
      const body = await request.json();
      const { content, keywords = [], targetKeyword = '' } = body;

      const validation = this.validateRequiredFields(body, ['content']);
      if (!validation.isValid) {
        return this.createErrorResponse(validation.error, validation.message, 400);
      }

      const optimizedContent = await this.geminiService.generateContent(`Optimize the following content for SEO while maintaining readability and natural flow:\n\n${content}\n\n${targetKeyword ? `Focus on the target keyword: "${targetKeyword}"` : ''}\n\n${keywords.length > 0 ? `Include these related keywords naturally: ${keywords.join(', ')}` : ''}\n\nEnsure proper keyword density, add relevant headings, and maintain user engagement.`);
      
      const contentData = {
        title: 'SEO Optimized Content',
        content: optimizedContent,
        content_type: 'seo_optimized',
        original_prompt: content,
        generation_method: 'seo-optimize',
        seo_keywords: keywords,
        word_count: this.countWords(optimizedContent),
        metadata: { targetKeyword, keywords, originalLength: this.countWords(content) }
      };

      const savedContent = await this.contentModel.createContent(contentData);

      return this.createSuccessResponse(savedContent, 'Content SEO optimized successfully');
    } catch (error) {
      console.error('Error SEO optimizing content:', error);
      return this.createErrorResponse('SEO optimization failed', error.message);
    }
  }
}
