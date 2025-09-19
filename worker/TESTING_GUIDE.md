# 🧪 AI CMO Backend Testing Guide

## Quick Start Testing

### 1. **Local Development Server**
```bash
# Start local server
npx wrangler dev src/index.js

# Server will be available at: http://localhost:8787
```

### 2. **Test with curl (Command Line)**

#### Test Health Check
```bash
curl http://localhost:8787/health
```

#### Test Content Generation
```bash
curl -X POST http://localhost:8787/api/content/generate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Write a blog post about AI marketing trends",
    "contentType": "blog"
  }'
```

#### Test Image Generation
```bash
curl -X POST http://localhost:8787/api/media/generate-image \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Professional marketing banner for tech startup",
    "options": {
      "width": 1024,
      "height": 1024
    }
  }'
```

### 3. **Test with Postman**

1. **Import Collection**: Import `postman_collection.json` into Postman
2. **Set Environment Variable**: 
   - `base_url`: `http://localhost:8787` (for local testing)
   - `base_url`: `https://your-worker.your-subdomain.workers.dev` (for production)

### 4. **Test with Browser**

Open these URLs in your browser:
- `http://localhost:8787/` - Root endpoint
- `http://localhost:8787/health` - Health check
- `http://localhost:8787/api/content` - Get all content

## Complete API Testing Checklist

### ✅ Content Generation Tests

#### 1. Generate Full Content
```bash
POST /api/content/generate
{
  "prompt": "Write about sustainable marketing practices",
  "contentType": "blog",
  "options": {
    "temperature": 0.7,
    "maxOutputTokens": 1024
  }
}
```

#### 2. Generate Outline
```bash
POST /api/content/outline
{
  "topic": "Digital Marketing Trends 2024",
  "contentType": "blog"
}
```

#### 3. Shorten Content
```bash
POST /api/content/shorten
{
  "content": "This is a very long piece of content that needs to be shortened...",
  "targetLength": "50%"
}
```

#### 4. Expand Content
```bash
POST /api/content/expand
{
  "content": "Marketing is important for business success.",
  "targetLength": "double"
}
```

#### 5. Rewrite Content
```bash
POST /api/content/rewrite
{
  "content": "Our product is really good and you should buy it.",
  "style": "professional"
}
```

#### 6. Translate Content
```bash
POST /api/content/translate
{
  "content": "Hello, welcome to our website!",
  "targetLanguage": "es",
  "sourceLanguage": "en"
}
```

#### 7. Adjust Tone
```bash
POST /api/content/tone
{
  "content": "We regret to inform you that your request has been denied.",
  "targetTone": "friendly",
  "currentTone": "formal"
}
```

#### 8. SEO Optimize
```bash
POST /api/content/seo-optimize
{
  "content": "Our company offers great marketing services.",
  "keywords": ["marketing", "digital", "strategy"],
  "targetKeyword": "digital marketing"
}
```

### ✅ Media Generation Tests

#### 1. Generate Image
```bash
POST /api/media/generate-image
{
  "prompt": "Professional marketing banner for tech startup, modern design",
  "options": {
    "width": 1024,
    "height": 1024,
    "model": "stability-ai/stable-diffusion-xl-base-1.0"
  }
}
```


#### 3. Generate Banner
```bash
POST /api/media/generate-banner
{
  "prompt": "Marketing banner for AI-powered platform",
  "brandColors": ["#3B82F6", "#1E40AF"],
  "options": {
    "width": 1200,
    "height": 630
  }
}
```

#### 4. Generate Social Media Image
```bash
POST /api/media/generate-social
{
  "prompt": "Instagram post about digital marketing trends",
  "platform": "instagram",
  "options": {
    "width": 1080,
    "height": 1080
  }
}
```

#### 5. Generate Logo
```bash
POST /api/media/generate-logo
{
  "companyName": "TechFlow",
  "industry": "software development",
  "style": "modern",
  "options": {
    "width": 1024,
    "height": 1024
  }
}
```

#### 6. Generate Thumbnail
```bash
POST /api/media/generate-thumbnail
{
  "videoTitle": "How to Build an AI Marketing Assistant",
  "style": "youtube",
  "options": {
    "width": 1280,
    "height": 720
  }
}
```

### ✅ CRUD Operations Tests

#### 1. Get All Content
```bash
GET /api/content?limit=10&offset=0
```

#### 2. Get Content by ID
```bash
GET /api/content/1
```

#### 3. Update Content
```bash
PUT /api/content/1
{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

#### 4. Delete Content
```bash
DELETE /api/content/1
```

#### 5. Get All Media
```bash
GET /api/media?limit=10&offset=0
```

#### 6. Get Media by ID
```bash
GET /api/media/1
```

#### 7. Delete Media
```bash
DELETE /api/media/1
```

## Expected Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully"
}
```

### Error Response
```json
{
  "error": "Error type",
  "message": "Detailed error message"
}
```

## Testing Tips

1. **Start with Health Check**: Always test `/health` first
2. **Test Content Generation**: Try simple prompts first
3. **Check Database**: Verify data is being stored
4. **Test Error Cases**: Try invalid inputs
5. **Check CORS**: Test from browser console
6. **Monitor Logs**: Check wrangler logs for errors

## Common Issues & Solutions

### Issue: "Missing entry-point"
**Solution**: Use `npx wrangler dev src/index.js`

### Issue: "Database not found"
**Solution**: Run `npx wrangler d1 migrations apply ai-cmo-content --remote`

### Issue: "API key not found"
**Solution**: Set secrets with `npx wrangler secret put GEMINI_API_KEY`

### Issue: "CORS errors"
**Solution**: Check that CORS headers are included in responses

## Production Deployment

### 1. Deploy to Cloudflare
```bash
npx wrangler deploy
```

### 2. Update Environment Variables
- Set `base_url` to your deployed worker URL
- Test all endpoints with production URL

### 3. Monitor Performance
- Check Cloudflare dashboard
- Monitor API usage
- Check database performance

## Next Steps After Testing

1. **Fix any issues** found during testing
2. **Deploy to production** when ready
3. **Set up monitoring** and logging
4. **Create frontend** to consume the API
5. **Add authentication** if needed
6. **Set up rate limiting** for production use

---

**Happy Testing! 🚀**
