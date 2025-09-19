// Content Translation Controller
// Handles content translation and tone adjustment

import { BaseController } from '../../shared/baseController.js';
import { GeminiService } from '../../../services/ai/gemini/geminiService.js';
import { ContentModel } from '../../../models/contentModel.js';

export class ContentTranslationController extends BaseController {
  constructor(env) {
    super(env);
    this.geminiService = new GeminiService(env.GEMINI_API_KEY);
    this.contentModel = new ContentModel(env.DB);
  }

  // POST /api/content/translate - Translate content
  async translateContent(request) {
    try {
      const body = await request.json();
      const { content, targetLanguage, sourceLanguage = 'auto' } = body;

      const validation = this.validateRequiredFields(body, ['content', 'targetLanguage']);
      if (!validation.isValid) {
        return this.createErrorResponse(validation.error, validation.message, 400);
      }

      const translatedContent = await this.geminiService.generateContent(
        `Translate the following content from ${sourceLanguage} to ${targetLanguage}. Maintain the original tone, style, and meaning:\n\n${content}`
      );
      
      const contentData = {
        title: 'Translated Content',
        content: translatedContent,
        content_type: 'translation',
        original_prompt: content,
        generation_method: 'translate',
        language: targetLanguage,
        word_count: this.countWords(translatedContent),
        metadata: { targetLanguage, sourceLanguage, originalLength: this.countWords(content) }
      };

      const savedContent = await this.contentModel.createContent(contentData);
      return this.createSuccessResponse(savedContent, 'Content translated successfully');
    } catch (error) {
      console.error('Error translating content:', error);
      return this.createErrorResponse('Content translation failed', error.message);
    }
  }

  // POST /api/content/tone - Adjust tone of content
  async adjustTone(request) {
    try {
      const body = await request.json();
      const { content, targetTone, currentTone = 'neutral' } = body;

      const validation = this.validateRequiredFields(body, ['content', 'targetTone']);
      if (!validation.isValid) {
        return this.createErrorResponse(validation.error, validation.message, 400);
      }

      const tonePrompts = {
        professional: 'Convert this content to a professional, business-appropriate tone:',
        friendly: 'Convert this content to a friendly, approachable tone:',
        authoritative: 'Convert this content to an authoritative, expert tone:',
        conversational: 'Convert this content to a conversational, casual tone:',
        urgent: 'Convert this content to an urgent, action-oriented tone:',
        empathetic: 'Convert this content to an empathetic, understanding tone:',
        enthusiastic: 'Convert this content to an enthusiastic, energetic tone:'
      };
      
      const prompt = `${tonePrompts[targetTone] || tonePrompts.professional}\n\n${content}`;
      const adjustedContent = await this.geminiService.generateContent(prompt);
      
      const contentData = {
        title: 'Tone Adjusted Content',
        content: adjustedContent,
        content_type: 'tone_adjusted',
        original_prompt: content,
        generation_method: 'tone',
        tone: targetTone,
        word_count: this.countWords(adjustedContent),
        metadata: { targetTone, currentTone, originalLength: this.countWords(content) }
      };

      const savedContent = await this.contentModel.createContent(contentData);
      return this.createSuccessResponse(savedContent, 'Content tone adjusted successfully');
    } catch (error) {
      console.error('Error adjusting tone:', error);
      return this.createErrorResponse('Tone adjustment failed', error.message);
    }
  }
}
