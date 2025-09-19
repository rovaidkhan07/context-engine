import { BaseController } from '../shared/baseController.js';
import { GeminiService } from '../../services/ai/gemini/geminiService.js';
import { ContentModel } from '../../models/contentModel.js';
import { BrandKitDataService } from '../../services/data/brandKitDataService.js';
import { BlogImageController } from './blogImageController.js';
import { BlogFallbackController } from './blogFallbackController.js';
import { BlogParsingController } from './blogParsingController.js';

export class BlogGenerationController extends BaseController {
  constructor(env) {
    super(env);
    this.geminiService = new GeminiService(env.GEMINI_API_KEY);
    this.contentModel = new ContentModel(env.DB);
    this.brandKitData = new BrandKitDataService(env.DB);
    this.blogImage = new BlogImageController(env);
    this.blogFallback = new BlogFallbackController(env);
    this.blogParsing = new BlogParsingController(env);
  }

  // Generate comprehensive blog content
  async generateContent(request) {
    try {
      // Use validated data from the request context
      const { prompt, contentType = 'blog', brandKitId, userId, options = {} } = request.validatedData || {};
      
      if (!prompt) return this.createErrorResponse('Missing prompt', 'Prompt is required', 400);

      // Get brand kit if provided
      let brandKit = null;
      if (brandKitId) {
        brandKit = await this.brandKitData.getBrandKitById(brandKitId);
        if (!brandKit) return this.createErrorResponse('Brand kit not found', `Brand kit with ID ${brandKitId} does not exist`, 404);
      }

      // Generate blog content
      let blogData;
      try {
        blogData = await this.geminiService.generateComprehensiveBlog(prompt, brandKit, options);
      } catch (error) {
        console.error('Gemini API failed, using fallback:', error.message);
        blogData = this.blogFallback.generateFallbackBlog(prompt);
      }

      // Parse blog data
      let parsedBlogData = typeof blogData === 'string' ? this.blogParsing.parseBlogData(blogData) : blogData;
      if (!parsedBlogData.sections) return this.createErrorResponse('Failed to parse blog content', 'Invalid response from AI service');

      // Enhance sections with image prompts
      const enhancedSections = await this.geminiService.generateImagePromptsForSections(parsedBlogData.sections, brandKit);

      // Generate images if requested
      let sectionsWithImages = enhancedSections;
      if (options.generateImages !== false) {
        try {
          sectionsWithImages = await this.blogImage.generateImagesForSections(enhancedSections, brandKit, userId);
        } catch (error) {
          console.error('Error in image generation:', error);
          sectionsWithImages = this.blogImage.addFallbackImagesToSections(enhancedSections);
        }
      }

      // Save content
      const contentData = {
        title: parsedBlogData.title,
        subtitle: parsedBlogData.subtitle,
        author: parsedBlogData.author,
        content: parsedBlogData.body,
        meta_description: parsedBlogData.meta_description,
        content_type: contentType,
        original_prompt: prompt,
        generation_method: 'comprehensive_blog',
        word_count: parsedBlogData.word_count || this.countWords(parsedBlogData.body),
        subheadings: JSON.stringify(parsedBlogData.subheadings || []),
        cta: parsedBlogData.cta,
        hashtags: JSON.stringify(parsedBlogData.hashtags || []),
        keywords: JSON.stringify(parsedBlogData.keywords || []),
        sections: JSON.stringify(sectionsWithImages),
        brand_kit_id: brandKitId,
        user_id: userId,
        metadata: { options, reading_time: parsedBlogData.reading_time, brand_context: brandKit }
      };

      const savedContent = await this.contentModel.createContent(contentData);

      return this.createSuccessResponse({
        blog_id: savedContent.id,
        title: parsedBlogData.title,
        subtitle: parsedBlogData.subtitle,
        author: parsedBlogData.author,
        body: parsedBlogData.body,
        subheadings: parsedBlogData.subheadings || [],
        cta: parsedBlogData.cta,
        hashtags: parsedBlogData.hashtags || [],
        keywords: parsedBlogData.keywords || [],
        meta_description: parsedBlogData.meta_description,
        sections: sectionsWithImages,
        word_count: parsedBlogData.word_count,
        reading_time: parsedBlogData.reading_time,
        additional_topics: parsedBlogData.additional_topics || [],
        images: sectionsWithImages.filter(s => s.image).map(s => s.image),
        brand_kit: brandKit ? { id: brandKit.id, name: brandKit.name, brand_voice: brandKit.brand_voice, brand_colors: brandKit.brand_colors } : null,
        created_at: savedContent.created_at
      }, 'Comprehensive blog generated successfully');

    } catch (error) {
      console.error('Error generating comprehensive blog:', error);
      return this.createErrorResponse('Blog generation failed', error.message);
    }
  }

  // Generate content outline
  async generateOutline(request) {
    try {
      const { topic, contentType = 'blog' } = await request.json();
      if (!topic) return this.createErrorResponse('Missing topic', 'Topic is required', 400);

      const outline = await this.geminiService.generateOutline(topic, contentType);
      const contentData = {
        title: `Outline: ${topic}`,
        content: outline,
        content_type: 'outline',
        original_prompt: topic,
        generation_method: 'outline',
        word_count: this.countWords(outline)
      };

      const savedContent = await this.contentModel.createContent(contentData);
      return this.createSuccessResponse(savedContent, 'Outline generated successfully');
    } catch (error) {
      console.error('Error generating outline:', error);
      return this.createErrorResponse('Outline generation failed', error.message);
    }
  }

}