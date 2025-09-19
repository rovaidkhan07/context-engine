-- Initial database schema for AI CMO Content Management
-- Migration: 0001_initial.sql

-- Content table for storing all generated content
CREATE TABLE IF NOT EXISTS content (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT NOT NULL,
    content_type TEXT NOT NULL, -- 'blog', 'ad_copy', 'outline', 'summary', etc.
    original_prompt TEXT,
    generation_method TEXT NOT NULL, -- 'generate', 'outline', 'shorten', 'expand', 'rewrite', 'translate', 'tone', 'seo-optimize'
    language TEXT DEFAULT 'en',
    tone TEXT,
    word_count INTEGER,
    seo_keywords TEXT, -- JSON array of keywords
    metadata TEXT, -- JSON object for additional data
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Brand kits table for storing brand information
CREATE TABLE IF NOT EXISTS brand_kits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    brand_voice TEXT,
    tone_guidelines TEXT,
    color_palette TEXT, -- JSON array of colors
    typography TEXT, -- JSON object with font information
    logo_url TEXT,
    brand_guidelines TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Content templates table for reusable content structures
CREATE TABLE IF NOT EXISTS content_templates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    template_type TEXT NOT NULL, -- 'blog', 'ad_copy', 'email', 'social_media'
    structure TEXT NOT NULL, -- JSON object defining the template structure
    variables TEXT, -- JSON array of required variables
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Media table for storing generated images and videos
CREATE TABLE IF NOT EXISTS media (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    media_type TEXT NOT NULL, -- 'image', 'video'
    generation_type TEXT NOT NULL, -- 'banner', 'social_media', 'product', 'logo', 'infographic', 'thumbnail', 'storyboard', 'promotional', 'explainer'
    prompt TEXT NOT NULL,
    model_used TEXT,
    file_url TEXT,
    thumbnail_url TEXT,
    width INTEGER,
    height INTEGER,
    duration INTEGER, -- for videos in seconds
    file_size INTEGER, -- in bytes
    metadata TEXT, -- JSON object for additional data
    status TEXT DEFAULT 'pending', -- 'pending', 'processing', 'completed', 'failed'
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_content_type ON content(content_type);
CREATE INDEX IF NOT EXISTS idx_content_method ON content(generation_method);
CREATE INDEX IF NOT EXISTS idx_content_created_at ON content(created_at);
CREATE INDEX IF NOT EXISTS idx_brand_kits_name ON brand_kits(name);
CREATE INDEX IF NOT EXISTS idx_templates_type ON content_templates(template_type);
CREATE INDEX IF NOT EXISTS idx_media_type ON media(media_type);
CREATE INDEX IF NOT EXISTS idx_media_generation_type ON media(generation_type);
CREATE INDEX IF NOT EXISTS idx_media_status ON media(status);
CREATE INDEX IF NOT EXISTS idx_media_created_at ON media(created_at);
