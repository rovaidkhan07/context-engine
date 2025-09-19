import { ContentController } from '../../../src/controllers/contentController.js';
import { jest } from '@jest/globals';

describe('ContentController', () => {
  let controller;
  let mockEnv;

  beforeEach(() => {
    mockEnv = {
      DB: {
        prepare: jest.fn(),
        exec: jest.fn(),
        batch: jest.fn()
      },
      GEMINI_API_KEY: 'test-key'
    };
    
    controller = new ContentController(mockEnv);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('generateContent', () => {
    it('should generate content successfully', async () => {
      const mockRequest = {
        json: jest.fn().mockResolvedValue({
          prompt: 'Test blog post about AI',
          contentType: 'blog',
          brandKitId: 'test-brandkit-id',
          userId: 'test-user-id'
        })
      };

      // Mock the content generation service
      controller.contentGeneration = {
        generateContent: jest.fn().mockResolvedValue({
          success: true,
          data: {
            id: 'test-content-id',
            title: 'Test Blog Post',
            content: 'This is a test blog post about AI.',
            sections: [
              {
                heading: 'Introduction',
                content: 'AI is transforming the world.',
                image_prompt: 'Generate an image of AI technology'
              }
            ]
          }
        })
      };

      const result = await controller.generateContent(mockRequest);
      const responseData = await result.json();

      expect(result.status).toBe(200);
      expect(responseData.success).toBe(true);
      expect(responseData.data.title).toBe('Test Blog Post');
    });

    it('should handle missing prompt error', async () => {
      const mockRequest = {
        json: jest.fn().mockResolvedValue({
          contentType: 'blog',
          brandKitId: 'test-brandkit-id',
          userId: 'test-user-id'
        })
      };

      const result = await controller.generateContent(mockRequest);
      const responseData = await result.json();

      expect(result.status).toBe(400);
      expect(responseData.success).toBe(false);
      expect(responseData.error).toBe('Missing prompt');
    });

    it('should handle brandkit not found error', async () => {
      const mockRequest = {
        json: jest.fn().mockResolvedValue({
          prompt: 'Test blog post',
          contentType: 'blog',
          brandKitId: 'non-existent-brandkit',
          userId: 'test-user-id'
        })
      };

      // Mock brandkit service to return null
      controller.brandKitData = {
        getBrandKitById: jest.fn().mockResolvedValue(null)
      };

      const result = await controller.generateContent(mockRequest);
      const responseData = await result.json();

      expect(result.status).toBe(404);
      expect(responseData.success).toBe(false);
      expect(responseData.error).toBe('Brand kit not found');
    });
  });

  describe('getContent', () => {
    it('should retrieve content successfully', async () => {
      const mockRequest = {
        url: 'https://example.com/api/content/123'
      };

      controller.contentModel = {
        getContentById: jest.fn().mockResolvedValue({
          id: '123',
          title: 'Test Content',
          content: 'Test content body',
          status: 'published'
        })
      };

      const result = await controller.getContent(mockRequest, { params: { id: '123' } });
      const responseData = await result.json();

      expect(result.status).toBe(200);
      expect(responseData.success).toBe(true);
      expect(responseData.data.title).toBe('Test Content');
    });

    it('should handle content not found', async () => {
      const mockRequest = {
        url: 'https://example.com/api/content/999'
      };

      controller.contentModel = {
        getContentById: jest.fn().mockResolvedValue(null)
      };

      const result = await controller.getContent(mockRequest, { params: { id: '999' } });
      const responseData = await result.json();

      expect(result.status).toBe(404);
      expect(responseData.success).toBe(false);
      expect(responseData.error).toBe('Content not found');
    });
  });
});
