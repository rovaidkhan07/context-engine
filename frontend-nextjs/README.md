# AI CMO Platform - Context Engine

## Overview
A Next.js frontend for the AI CMO Platform that includes:
- **Brandkit Manager**: Create and manage brand guidelines
- **Context Engine**: Generate AI-powered blog posts using brandkits

## Features

### Brandkit Manager
- Create brandkits with tone, target audience, industry, and key values
- View and manage existing brandkits
- Delete brandkits
- Real-time validation and error handling

### Context Engine
- Select existing brandkits for content generation
- Generate blog posts using AI with brand guidelines
- AI-powered suggestions to enhance content
- Save drafts and publish blog posts
- Edit generated content before publishing

## Tech Stack
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Radix UI** for components
- **Lucide React** for icons
- **Cloudflare D1** database integration

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Make sure your Cloudflare Worker is running on port 8787**

4. **Open your browser:**
   - Main app: http://localhost:3000/dashboard
   - Marketing page: http://localhost:3000/marketing

## API Integration

The frontend connects to your Cloudflare D1 database through these API endpoints:

- `GET /api/brandkits` - Fetch all brandkits
- `POST /api/brandkits` - Create new brandkit
- `DELETE /api/brandkits/:id` - Delete brandkit
- `GET /api/blog` - Fetch blog posts
- `POST /api/blog` - Generate new blog post
- `PUT /api/blog` - Update blog post

## Project Structure

```
src/
├── app/                     # Next.js App Router
│   ├── (dashboard)/         # Main dashboard
│   ├── (marketing)/         # Marketing pages
│   ├── api/                 # API routes
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page (redirects to dashboard)
├── components/
│   ├── ui/                  # Reusable UI components
│   ├── brandkit-manager.tsx # Brandkit management
│   └── context-engine.tsx   # Blog generation
└── styles/                  # Additional styles
```

## Usage

1. **Create a Brandkit:**
   - Go to the Brandkits tab
   - Click "Create Brandkit"
   - Fill in brand details (name, description, tone, etc.)
   - Save the brandkit

2. **Generate Blog Post:**
   - Go to the Context Engine tab
   - Select a brandkit
   - Enter a blog topic
   - Click "Generate Blog Post"
   - Review and edit the generated content
   - Use AI suggestions to enhance the post
   - Save or publish the blog post

## That's It!

Your Context Engine is now fully integrated with your Cloudflare D1 database and ready to use! 🚀