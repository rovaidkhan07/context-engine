// Content Modification Controller
// Handles basic content modifications (shorten, expand, rewrite)

import { BaseController } from '../../shared/baseController.js';
import { GeminiService } from '../../../services/ai/gemini/geminiService.js';
import { ContentModel } from '../../../models/contentModel.js';

export class ContentModificationController extends BaseController {
  constructor(env) {
    super(env);
    this.geminiService = new GeminiService(env.GEMINI_API_KEY);
    this.contentModel = new ContentModel(env.DB);
  }

  // POST /api/content/shorten - Shorten/summarize content
  async shortenContent(request) {
    try {
      const body = await request.json();
      const { content, targetLength = '50%' } = body;

      const validation = this.validateRequiredFields(body, ['content']);
      if (!validation.isValid) {
        return this.createErrorResponse(validation.error, validation.message, 400);
      }

      const shortenedContent = await this.geminiService.generateContent(
        `Summarize the following content to approximately ${targetLength} of its original length while keeping all key information and main points:\n\n${content}`
      );
      
      const contentData = {
        title: 'Shortened Content',
        content: shortenedContent,
        content_type: 'summary',
        original_prompt: content,
        generation_method: 'shorten',
        word_count: this.countWords(shortenedContent),
        metadata: { targetLength, originalLength: this.countWords(content) }
      };

      const savedContent = await this.contentModel.createContent(contentData);
      return this.createSuccessResponse(savedContent, 'Content shortened successfully');
    } catch (error) {
      console.error('Error shortening content:', error);
      return this.createErrorResponse('Content shortening failed', error.message);
    }
  }

  // POST /api/content/expand - Expand content
  async expandContent(request) {
    try {
      const body = await request.json();
      const { content, targetLength = 'double' } = body;

      const validation = this.validateRequiredFields(body, ['content']);
      if (!validation.isValid) {
        return this.createErrorResponse(validation.error, validation.message, 400);
      }

      const expandedContent = await this.geminiService.generateContent(
        `Expand the following content to approximately ${targetLength} its current length. Add more detail, examples, explanations, and supporting information while maintaining the original message and tone:\n\n${content}`
      );
      
      const contentData = {
        title: 'Expanded Content',
        content: expandedContent,
        content_type: 'expanded',
        original_prompt: content,
        generation_method: 'expand',
        word_count: this.countWords(expandedContent),
        metadata: { targetLength, originalLength: this.countWords(content) }
      };

      const savedContent = await this.contentModel.createContent(contentData);
      return this.createSuccessResponse(savedContent, 'Content expanded successfully');
    } catch (error) {
      console.error('Error expanding content:', error);
      return this.createErrorResponse('Content expansion failed', error.message);
    }
  }

}
