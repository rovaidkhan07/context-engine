import { jest } from '@jest/globals';

// Mock the entire worker environment
const mockEnv = {
  DB: {
    prepare: jest.fn(),
    exec: jest.fn(),
    batch: jest.fn()
  },
  GEMINI_API_KEY: 'test-gemini-key',
  RATE_LIMIT_KV: {
    get: jest.fn(),
    put: jest.fn()
  },
  CACHE_KV: {
    get: jest.fn(),
    put: jest.fn()
  }
};

// Mock fetch for external API calls
global.fetch = jest.fn();

describe('Content API Integration Tests', () => {
  let router;
  let contentController;

  beforeEach(async () => {
    // Clear all mocks
    jest.clearAllMocks();
    
    // Mock successful responses
    global.fetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({
        candidates: [{
          content: {
            parts: [{
              text: JSON.stringify({
                title: 'Test Blog Post',
                subtitle: 'A test subtitle',
                author: 'Test Author',
                meta_description: 'Test meta description',
                body: 'Test blog content with ## Introduction section.',
                subheadings: ['Introduction'],
                cta: 'Contact us today!',
                hashtags: ['#test', '#blog'],
                keywords: ['test', 'blog', 'ai'],
                sections: [{
                  heading: 'Introduction',
                  content: 'This is the introduction content.',
                  image_prompt: 'Generate an image of AI technology'
                }],
                word_count: 150,
                reading_time: 1,
                additional_topics: ['Topic 1', 'Topic 2']
              })
            }]
          }
        }]
      })
    });

    // Import modules after mocking
    const { Router } = await import('../../src/router.js');
    const { ContentController } = await import('../../src/controllers/contentController.js');
    const { setupContentRoutes } = await import('../../src/routes/contentRoutes.js');

    router = new Router();
    contentController = new ContentController(mockEnv);
    setupContentRoutes(router, mockEnv);
  });

  describe('POST /api/content/generate', () => {
    it('should generate content with valid request', async () => {
      const request = new Request('http://localhost:8787/api/content/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt: 'Write a blog post about AI trends',
          contentType: 'blog',
          brandKitId: 'test-brandkit-id',
          userId: 'test-user-id',
          options: {
            generateImages: true,
            temperature: 0.7
          }
        })
      });

      // Mock database operations
      mockEnv.DB.prepare.mockReturnValue({
        bind: jest.fn().mockReturnValue({
          first: jest.fn().mockResolvedValue({
            id: 'test-brandkit-id',
            name: 'Test Brand',
            tone: 'professional',
            target_audience: 'developers'
          })
        }),
        run: jest.fn().mockResolvedValue({ success: true, meta: { changes: 1 } })
      });

      const response = await router.handleRequest(request);
      const responseData = await response.json();

      expect(response.status).toBe(200);
      expect(responseData.success).toBe(true);
      expect(responseData.data).toHaveProperty('title');
      expect(responseData.data).toHaveProperty('sections');
      expect(responseData.data.sections).toBeInstanceOf(Array);
    });

    it('should return 400 for missing prompt', async () => {
      const request = new Request('http://localhost:8787/api/content/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contentType: 'blog',
          brandKitId: 'test-brandkit-id',
          userId: 'test-user-id'
        })
      });

      const response = await router.handleRequest(request);
      const responseData = await response.json();

      expect(response.status).toBe(400);
      expect(responseData.success).toBe(false);
      expect(responseData.error).toBe('Missing prompt');
    });

    it('should return 404 for non-existent brandkit', async () => {
      const request = new Request('http://localhost:8787/api/content/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt: 'Write a blog post about AI trends',
          contentType: 'blog',
          brandKitId: 'non-existent-brandkit',
          userId: 'test-user-id'
        })
      });

      // Mock database to return null for brandkit
      mockEnv.DB.prepare.mockReturnValue({
        bind: jest.fn().mockReturnValue({
          first: jest.fn().mockResolvedValue(null)
        })
      });

      const response = await router.handleRequest(request);
      const responseData = await response.json();

      expect(response.status).toBe(404);
      expect(responseData.success).toBe(false);
      expect(responseData.error).toBe('Brand kit not found');
    });
  });

  describe('GET /api/content/:id', () => {
    it('should retrieve content by ID', async () => {
      const request = new Request('http://localhost:8787/api/content/123', {
        method: 'GET'
      });

      // Mock database to return content
      mockEnv.DB.prepare.mockReturnValue({
        bind: jest.fn().mockReturnValue({
          first: jest.fn().mockResolvedValue({
            id: '123',
            title: 'Test Content',
            content: 'Test content body',
            status: 'published',
            created_at: '2024-01-01T00:00:00Z'
          })
        })
      });

      const response = await router.handleRequest(request);
      const responseData = await response.json();

      expect(response.status).toBe(200);
      expect(responseData.success).toBe(true);
      expect(responseData.data.title).toBe('Test Content');
    });

    it('should return 404 for non-existent content', async () => {
      const request = new Request('http://localhost:8787/api/content/999', {
        method: 'GET'
      });

      // Mock database to return null
      mockEnv.DB.prepare.mockReturnValue({
        bind: jest.fn().mockReturnValue({
          first: jest.fn().mockResolvedValue(null)
        })
      });

      const response = await router.handleRequest(request);
      const responseData = await response.json();

      expect(response.status).toBe(404);
      expect(responseData.success).toBe(false);
      expect(responseData.error).toBe('Content not found');
    });
  });

  describe('POST /api/content/topic-suggestions', () => {
    it('should generate topic suggestions', async () => {
      const request = new Request('http://localhost:8787/api/content/topic-suggestions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          brandKitId: 'test-brandkit-id',
          count: 4
        })
      });

      // Mock brandkit data
      mockEnv.DB.prepare.mockReturnValue({
        bind: jest.fn().mockReturnValue({
          first: jest.fn().mockResolvedValue({
            id: 'test-brandkit-id',
            name: 'Test Brand',
            tone: 'professional',
            target_audience: 'developers',
            industry: 'technology'
          })
        })
      });

      // Mock Gemini response for topic suggestions
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({
          candidates: [{
            content: {
              parts: [{
                text: JSON.stringify([
                  {
                    title: 'AI Trends in 2024',
                    description: 'Explore the latest AI trends',
                    keywords: ['AI', 'trends', '2024']
                  },
                  {
                    title: 'Machine Learning Best Practices',
                    description: 'Learn ML best practices',
                    keywords: ['ML', 'best practices', 'development']
                  }
                ])
              }]
            }
          }]
        })
      });

      const response = await router.handleRequest(request);
      const responseData = await response.json();

      expect(response.status).toBe(200);
      expect(responseData.success).toBe(true);
      expect(responseData.data).toBeInstanceOf(Array);
      expect(responseData.data.length).toBeGreaterThan(0);
    });
  });
});
