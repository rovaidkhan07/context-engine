-- Migration: Update content table with comprehensive blog fields
-- Description: Adds new fields to support comprehensive blog generation

-- Add new columns to content table
ALTER TABLE content ADD COLUMN subtitle TEXT;
ALTER TABLE content ADD COLUMN author TEXT;
ALTER TABLE content ADD COLUMN meta_description TEXT;
ALTER TABLE content ADD COLUMN subheadings TEXT; -- JSON array of subheadings
ALTER TABLE content ADD COLUMN cta TEXT; -- Call-to-action text
ALTER TABLE content ADD COLUMN hashtags TEXT; -- JSON array of hashtags
ALTER TABLE content ADD COLUMN keywords TEXT; -- JSON array of keywords (replaces seo_keywords)
ALTER TABLE content ADD COLUMN sections TEXT; -- JSON array of sections with image prompts
ALTER TABLE content ADD COLUMN brand_kit_id INTEGER;
ALTER TABLE content ADD COLUMN user_id TEXT;
ALTER TABLE content ADD COLUMN reading_time INTEGER; -- Estimated reading time in minutes

-- Create indexes for new fields
CREATE INDEX IF NOT EXISTS idx_content_brand_kit_id ON content(brand_kit_id);
CREATE INDEX IF NOT EXISTS idx_content_user_id ON content(user_id);
CREATE INDEX IF NOT EXISTS idx_content_reading_time ON content(reading_time);

-- Note: We keep seo_keywords for backward compatibility but keywords is the new field
