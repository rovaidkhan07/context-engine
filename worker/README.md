# AI CMO Backend - Cloudflare Worker

A fully functional AI-powered marketing assistant backend built with Cloudflare Workers, D1 database, and Gemini AI integration.

## 🚀 Features

### AI Content Generation Endpoints
- **POST /api/content/generate** - Generate full blog posts, ad copy, emails, etc.
- **POST /api/content/outline** - Generate content outlines
- **POST /api/content/shorten** - Summarize and shorten content
- **POST /api/content/expand** - Expand content with more detail
- **POST /api/content/rewrite** - Rewrite/paraphrase content
- **POST /api/content/translate** - Translate content to different languages
- **POST /api/content/tone** - Adjust content tone (professional, friendly, etc.)
- **POST /api/content/seo-optimize** - Optimize content for SEO

### Media Generation Endpoints
- **POST /api/media/generate-image** - Generate images from prompts
- **POST /api/media/generate-banner** - Generate marketing banners
- **POST /api/media/generate-social** - Generate social media content
- **POST /api/media/generate-logo** - Generate logos
- **POST /api/media/generate-thumbnail** - Generate video thumbnails

### CRUD Operations
- **GET /api/content** - Get all content (with pagination)
- **GET /api/content/:id** - Get specific content by ID
- **PUT /api/content/:id** - Update existing content
- **DELETE /api/content/:id** - Delete content

## 🛠️ Setup Instructions

### 1. Prerequisites
- Node.js 18+ installed
- Cloudflare account
- Gemini API key

### 2. Install Dependencies
```bash
cd worker
npm install
```

### 3. Configure Wrangler
```bash
# Login to Cloudflare
npx wrangler login

# Create D1 database
npx wrangler d1 create ai-cmo-content

# Update wrangler.toml with your database ID
```

### 4. Set Environment Variables
```bash
# Set your Gemini API key
npx wrangler secret put GEMINI_API_KEY
```

### 5. Run Database Migrations
```bash
npx wrangler d1 migrations apply ai-cmo-content
```

### 6. Deploy
```bash
# Deploy to Cloudflare Workers
npx wrangler deploy
```

## 📚 API Documentation

### Content Generation

#### Generate Full Content
```bash
POST /api/content/generate
Content-Type: application/json

{
  "prompt": "Write a blog post about sustainable marketing practices",
  "contentType": "blog",
  "options": {
    "temperature": 0.7,
    "maxOutputTokens": 1024
  }
}
```

#### Generate Outline
```bash
POST /api/content/outline
Content-Type: application/json

{
  "topic": "Digital Marketing Trends 2024",
  "contentType": "blog"
}
```

#### Shorten Content
```bash
POST /api/content/shorten
Content-Type: application/json

{
  "content": "Your long content here...",
  "targetLength": "50%"
}
```

#### Expand Content
```bash
POST /api/content/expand
Content-Type: application/json

{
  "content": "Your short content here...",
  "targetLength": "double"
}
```

#### Rewrite Content
```bash
POST /api/content/rewrite
Content-Type: application/json

{
  "content": "Your content here...",
  "style": "professional"
}
```

#### Translate Content
```bash
POST /api/content/translate
Content-Type: application/json

{
  "content": "Your content here...",
  "targetLanguage": "es",
  "sourceLanguage": "en"
}
```

#### Adjust Tone
```bash
POST /api/content/tone
Content-Type: application/json

{
  "content": "Your content here...",
  "targetTone": "friendly",
  "currentTone": "formal"
}
```

#### SEO Optimize
```bash
POST /api/content/seo-optimize
Content-Type: application/json

{
  "content": "Your content here...",
  "keywords": ["marketing", "digital", "strategy"],
  "targetKeyword": "digital marketing"
}
```

### CRUD Operations

#### Get All Content
```bash
GET /api/content?limit=10&offset=0
```

#### Get Content by ID
```bash
GET /api/content/123
```

#### Update Content
```bash
PUT /api/content/123
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

#### Delete Content
```bash
DELETE /api/content/123
```

## 🧪 Testing with Postman

### Import Collection
1. Create a new Postman collection
2. Add environment variables:
   - `base_url`: Your deployed worker URL
   - `content_id`: For testing CRUD operations

### Test Endpoints
1. **Generate Content**: POST to `{{base_url}}/api/content/generate`
2. **Get All Content**: GET `{{base_url}}/api/content`
3. **Update Content**: PUT `{{base_url}}/api/content/{{content_id}}`

### Sample Test Data
```json
{
  "prompt": "Write a compelling product description for a wireless headphone",
  "contentType": "ad_copy"
}
```

## 🏗️ Architecture

```
worker/
├── src/
│   ├── controllers/
│   │   └── contentController.js    # All API logic
│   ├── models/
│   │   └── contentModel.js         # D1 database operations
│   ├── services/
│   │   ├── geminiService.js        # Gemini AI integration
│   │   └── utils.js                # Utility functions
│   ├── routes/
│   │   └── contentRoutes.js        # Route definitions
│   ├── index.js                    # Worker entry point
│   └── router.js                   # Router configuration
├── migrations/
│   └── 0001_initial.sql            # Database schema
├── wrangler.toml                   # Cloudflare configuration
└── package.json                    # Dependencies
```

## 🔧 Configuration

### wrangler.toml
```toml
name = "context-engine-worker"
main = "src/index.js"
compatibility_date = "2024-01-01"

[[d1_databases]]
binding = "DB"
database_name = "ai-cmo-content"
database_id = "your-database-id"
migrations_dir = "migrations"
```

### Environment Variables
- `GEMINI_API_KEY`: Your Google Gemini API key
- `DB`: D1 database binding (automatically configured)

## 🚀 Deployment

### Development
```bash
npx wrangler dev
```

### Production
```bash
npx wrangler deploy
```

## 📊 Database Schema

### Content Table
- `id`: Primary key
- `title`: Content title
- `content`: Generated content
- `content_type`: Type (blog, ad_copy, etc.)
- `original_prompt`: User's original prompt
- `generation_method`: Method used (generate, outline, etc.)
- `language`: Content language
- `tone`: Content tone
- `word_count`: Word count
- `seo_keywords`: JSON array of keywords
- `metadata`: Additional data (JSON)
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp

## 🎯 Response Format

All endpoints return consistent JSON responses:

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

## 🔍 Monitoring

### Health Check
```bash
GET /health
```

### Content Statistics
Access via database queries or add a dedicated endpoint.

## 🛡️ Security

- CORS enabled for all origins
- Input validation on all endpoints
- Error handling with proper HTTP status codes
- Environment variables for sensitive data

## 📈 Performance

- Cloudflare Workers edge computing
- D1 database for fast queries
- Efficient Gemini API integration
- Pagination for large datasets

## 🚀 Next Steps

1. Add authentication/authorization
2. Implement rate limiting
3. Add content analytics
4. Create content templates
5. Add batch processing
6. Implement webhooks
7. Add content versioning

## 📞 Support

For issues or questions:
1. Check the logs in Cloudflare dashboard
2. Verify environment variables
3. Test with Postman collection
4. Check database migrations

---

**Built with ❤️ using Cloudflare Workers, D1, and Gemini AI**
