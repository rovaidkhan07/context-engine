// Content Rewrite Controller
// Handles content rewriting and paraphrasing

import { BaseController } from '../../shared/baseController.js';
import { GeminiService } from '../../../services/ai/gemini/geminiService.js';
import { ContentModel } from '../../../models/contentModel.js';

export class ContentRewriteController extends BaseController {
  constructor(env) {
    super(env);
    this.geminiService = new GeminiService(env.GEMINI_API_KEY);
    this.contentModel = new ContentModel(env.DB);
  }

  // POST /api/content/rewrite - Rewrite/paraphrase content
  async rewriteContent(request) {
    try {
      const body = await request.json();
      const { content, style = 'professional' } = body;

      const validation = this.validateRequiredFields(body, ['content']);
      if (!validation.isValid) {
        return this.createErrorResponse(validation.error, validation.message, 400);
      }

      const stylePrompts = {
        professional: 'Rewrite the following content in a professional, business-appropriate tone:',
        casual: 'Rewrite the following content in a casual, friendly tone:',
        formal: 'Rewrite the following content in a formal, academic tone:',
        creative: 'Rewrite the following content in a creative, engaging tone:',
        persuasive: 'Rewrite the following content to be more persuasive and compelling:'
      };
      
      const prompt = `${stylePrompts[style] || stylePrompts.professional}\n\n${content}`;
      const rewrittenContent = await this.geminiService.generateContent(prompt);
      
      const contentData = {
        title: 'Rewritten Content',
        content: rewrittenContent,
        content_type: 'rewritten',
        original_prompt: content,
        generation_method: 'rewrite',
        word_count: this.countWords(rewrittenContent),
        metadata: { style, originalLength: this.countWords(content) }
      };

      const savedContent = await this.contentModel.createContent(contentData);
      return this.createSuccessResponse(savedContent, 'Content rewritten successfully');
    } catch (error) {
      console.error('Error rewriting content:', error);
      return this.createErrorResponse('Content rewriting failed', error.message);
    }
  }
}
