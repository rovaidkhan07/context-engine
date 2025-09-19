// Content Generation Controller
// Handles content generation operations

import { BaseController } from '../../shared/baseController.js';
import { BlogGenerationController } from '../../blog/blogGenerationController.js';
import { BrandKitDataService } from '../../../services/data/brandKitDataService.js';
import { GeminiService } from '../../../services/ai/gemini/geminiService.js';

export class ContentGenerationController extends BaseController {
  constructor(env) {
    super(env);
    this.blogGeneration = new BlogGenerationController(env);
    this.brandKitData = new BrandKitDataService(env.DB);
    this.geminiService = new GeminiService(env.GEMINI_API_KEY);
  }

  // Generate content
  async generateContent(request) {
    return await this.blogGeneration.generateContent(request);
  }

  // Generate outline
  async generateOutline(request) {
    return await this.blogGeneration.generateOutline(request);
  }

  // Generate topic suggestions based on brandkit
  async generateTopicSuggestions(request) {
    try {
      // Use validated data from the request context
      const { brandKitId, count = 4 } = request.validatedData || {};
      
      if (!brandKitId) return this.createErrorResponse('Missing brandKitId', 'BrandKit ID is required', 400);

      // Get brand kit data
      const brandKit = await this.brandKitData.getBrandKitById(brandKitId);
      if (!brandKit) return this.createErrorResponse('Brand kit not found', `Brand kit with ID ${brandKitId} does not exist`, 404);

      // Generate topic suggestions using Gemini
      const suggestions = await this.geminiService.generateTopicSuggestions(brandKit, count);
      
      return this.createSuccessResponse(suggestions, 'Topic suggestions generated successfully');
    } catch (error) {
      console.error('Error generating topic suggestions:', error);
      return this.createErrorResponse('Topic suggestions generation failed', error.message);
    }
  }

  // Test brand kit data fetching
  async testBrandKitData(request) {
    try {
      const url = new URL(request.url);
      const brandKitId = url.searchParams.get('id');
      
      if (!brandKitId) {
        // Get all brand kits
        const brandKits = await this.brandKitData.getAllBrandKits(5);
        return new Response(JSON.stringify({
          success: true,
          data: brandKits,
          message: 'Available brand kits'
        }), {
          headers: { 'Content-Type': 'application/json' }
        });
      }

      // Get specific brand kit
      const brandKit = await this.brandKitData.getBrandKitById(brandKitId);
      
      if (!brandKit) {
        return new Response(JSON.stringify({
          success: false,
          message: 'Brand kit not found'
        }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      return new Response(JSON.stringify({
        success: true,
        data: brandKit,
        message: 'Brand kit data retrieved successfully'
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    } catch (error) {
      console.error('Error testing brand kit data:', error);
      return new Response(JSON.stringify({
        success: false,
        message: 'Error fetching brand kit data',
        error: error.message
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }
}
