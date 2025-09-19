// Main Content Controller
// Orchestrates all content and media operations

import { ContentGenerationController } from './content/generation/contentGenerationController.js';
import { ContentProcessingController } from './content/processing/contentProcessingController.js';
import { ContentImageController } from './content/contentImageController.js';
import { ContentCrudController } from './content/contentCrudController.js';
import { ContentMediaController } from './content/contentMediaController.js';
import { validateRequest } from '../utils/validation.js';
import { contentGenerationSchema, topicSuggestionsSchema } from '../utils/validation.js';

export class ContentController {
  constructor(env) {
    this.env = env;
    this.contentGeneration = new ContentGenerationController(env);
    this.contentProcessing = new ContentProcessingController(env);
    this.contentImage = new ContentImageController(env);
    this.contentCrud = new ContentCrudController(env);
    this.contentMedia = new ContentMediaController(env);
  }

  // ===== CONTENT GENERATION OPERATIONS =====

  async generateContent(request) {
    try {
      // Read the request body once
      const body = await request.json();
      
      // Validate input
      const validation = contentGenerationSchema.safeParse(body);
      if (!validation.success) {
        return new Response(JSON.stringify({
          success: false,
          error: 'Validation Error',
          message: 'Invalid input data',
          details: validation.error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message,
            code: err.code
          })),
          timestamp: new Date().toISOString()
        }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      
      // Add validated data to request context
      request.validatedData = validation.data;
      return await this.contentGeneration.generateContent(request);
    } catch (error) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Invalid JSON',
        message: 'Request body must be valid JSON',
        timestamp: new Date().toISOString()
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }

  async generateOutline(request) {
    return await this.contentGeneration.generateOutline(request);
  }

  async generateTopicSuggestions(request) {
    try {
      // Read the request body once
      const body = await request.json();
      
      // Validate input
      const validation = topicSuggestionsSchema.safeParse(body);
      if (!validation.success) {
        return new Response(JSON.stringify({
          success: false,
          error: 'Validation Error',
          message: 'Invalid input data',
          details: validation.error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message,
            code: err.code
          })),
          timestamp: new Date().toISOString()
        }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      
      // Add validated data to request context
      request.validatedData = validation.data;
      return await this.contentGeneration.generateTopicSuggestions(request);
    } catch (error) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Invalid JSON',
        message: 'Request body must be valid JSON',
        timestamp: new Date().toISOString()
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }

  // ===== CONTENT PROCESSING OPERATIONS =====

  async shortenContent(request) {
    return await this.contentProcessing.shortenContent(request);
  }

  async expandContent(request) {
    return await this.contentProcessing.expandContent(request);
  }

  async rewriteContent(request) {
    return await this.contentProcessing.rewriteContent(request);
  }

  async translateContent(request) {
    return await this.contentProcessing.translateContent(request);
  }

  async adjustTone(request) {
    return await this.contentProcessing.adjustTone(request);
  }

  async seoOptimizeContent(request) {
    return await this.contentProcessing.seoOptimizeContent(request);
  }

  // ===== IMAGE GENERATION OPERATIONS =====

  async generateSectionImages(request) {
    return await this.contentImage.generateSectionImages(request);
  }

  async generateActualSectionImages(request) {
    return await this.contentImage.generateActualSectionImages(request);
  }

  // ===== CONTENT CRUD OPERATIONS =====

  async getAllContent(request) {
    return await this.contentCrud.getAllContent(request);
  }

  async getContentById(request, id) {
    return await this.contentCrud.getContentById(request, id);
  }

  async updateContent(request, id) {
    return await this.contentCrud.updateContent(request, id);
  }

  async deleteContent(request, id) {
    return await this.contentCrud.deleteContent(request, id);
  }

  // ===== MEDIA OPERATIONS =====

  async generateImage(request) {
    return await this.contentMedia.generateImage(request);
  }

  async generateBanner(request) {
    return await this.contentMedia.generateBanner(request);
  }

  async generateSocialMediaImage(request) {
    return await this.contentMedia.generateSocialMediaImage(request);
  }

  async generateLogo(request) {
    return await this.contentMedia.generateLogo(request);
  }

  async getAllMedia(request) {
    return await this.contentMedia.getAllMedia(request);
  }

  async getMediaById(request, id) {
    return await this.contentMedia.getMediaById(request, id);
  }

  async deleteMedia(request, id) {
    return await this.contentMedia.deleteMedia(request, id);
  }
}