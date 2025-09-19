
// Content Routes
// Defines routes for all AI content generation and CRUD endpoints

import { ContentController } from '../controllers/contentController.js';

export function setupContentRoutes(router, env) {
  const contentController = new ContentController(env);

  // ===== AI CONTENT GENERATION ROUTES =====

  // POST /api/content/generate - Generate full content from prompt
  router.post('/api/content/generate', async (request) => {
    return await contentController.generateContent(request);
  });

  // GET /api/content/test-brandkit - Test brand kit data fetching
  router.get('/api/content/test-brandkit', async (request) => {
    return await contentController.contentGeneration.testBrandKitData(request);
  });

  // POST /api/content/outline - Generate content outline
  router.post('/api/content/outline', async (request) => {
    return await contentController.generateOutline(request);
  });

  // POST /api/content/shorten - Shorten/summarize content
  router.post('/api/content/shorten', async (request) => {
    return await contentController.shortenContent(request);
  });

  // POST /api/content/expand - Expand content
  router.post('/api/content/expand', async (request) => {
    return await contentController.expandContent(request);
  });

  // POST /api/content/rewrite - Rewrite/paraphrase content
  router.post('/api/content/rewrite', async (request) => {
    return await contentController.rewriteContent(request);
  });

  // POST /api/content/translate - Translate content
  router.post('/api/content/translate', async (request) => {
    return await contentController.translateContent(request);
  });

  // POST /api/content/tone - Adjust tone of content
  router.post('/api/content/tone', async (request) => {
    return await contentController.adjustTone(request);
  });

  // POST /api/content/seo-optimize - SEO optimize content
  router.post('/api/content/seo-optimize', async (request) => {
    return await contentController.seoOptimizeContent(request);
  });

  // POST /api/content/generate-images - Generate image prompts for blog sections
  router.post('/api/content/generate-images', async (request) => {
    return await contentController.generateSectionImages(request);
  });

  // POST /api/content/topic-suggestions - Generate topic suggestions based on brandkit
  router.post('/api/content/topic-suggestions', async (request) => {
    return await contentController.generateTopicSuggestions(request);
  });

  // ===== CRUD ROUTES =====

  // GET /api/content - Get all content
  router.get('/api/content', async (request) => {
    return await contentController.getAllContent(request);
  });

  // GET /api/content/:id - Get content by ID
  router.get('/api/content/:id', async (request, { params }) => {
    return await contentController.getContentById(request, params.id);
  });

  // PUT /api/content/:id - Update content
  router.put('/api/content/:id', async (request, { params }) => {
    return await contentController.updateContent(request, params.id);
  });

  // DELETE /api/content/:id - Delete content
  router.delete('/api/content/:id', async (request, { params }) => {
    return await contentController.deleteContent(request, params.id);
  });

  // ===== MEDIA GENERATION ROUTES =====

  // POST /api/media/generate-image - Generate image from prompt
  router.post('/api/media/generate-image', async (request) => {
    return await contentController.generateImage(request);
  });


  // POST /api/media/generate-banner - Generate marketing banner
  router.post('/api/media/generate-banner', async (request) => {
    return await contentController.generateBanner(request);
  });

  // POST /api/media/generate-social - Generate social media image
  router.post('/api/media/generate-social', async (request) => {
    return await contentController.generateSocialMediaImage(request);
  });

  // POST /api/media/generate-logo - Generate logo
  router.post('/api/media/generate-logo', async (request) => {
    return await contentController.generateLogo(request);
  });


  // ===== MEDIA CRUD ROUTES =====

  // GET /api/media - Get all media
  router.get('/api/media', async (request) => {
    return await contentController.getAllMedia(request);
  });

  // GET /api/media/:id - Get media by ID
  router.get('/api/media/:id', async (request, { params }) => {
    return await contentController.getMediaById(request, params.id);
  });

  // DELETE /api/media/:id - Delete media
  router.delete('/api/media/:id', async (request, { params }) => {
    return await contentController.deleteMedia(request, params.id);
  });

  return router;
}
