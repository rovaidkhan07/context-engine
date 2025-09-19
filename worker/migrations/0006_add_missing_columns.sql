-- Migration: Add missing columns for comprehensive blog generation
-- Description: Adds all missing columns to content and brand_kits tables

-- Add missing columns to content table
ALTER TABLE content ADD COLUMN subtitle TEXT;
ALTER TABLE content ADD COLUMN author TEXT;
ALTER TABLE content ADD COLUMN meta_description TEXT;
ALTER TABLE content ADD COLUMN subheadings TEXT; -- JSON array of subheadings
ALTER TABLE content ADD COLUMN cta TEXT; -- Call-to-action text
ALTER TABLE content ADD COLUMN hashtags TEXT; -- JSON array of hashtags
ALTER TABLE content ADD COLUMN keywords TEXT; -- JSON array of keywords
ALTER TABLE content ADD COLUMN sections TEXT; -- JSON array of sections with image prompts
ALTER TABLE content ADD COLUMN brand_kit_id INTEGER;
ALTER TABLE content ADD COLUMN user_id TEXT;
ALTER TABLE content ADD COLUMN reading_time INTEGER; -- Estimated reading time in minutes

-- Add missing columns to brand_kits table
ALTER TABLE brand_kits ADD COLUMN user_id TEXT;
ALTER TABLE brand_kits ADD COLUMN target_audience TEXT;
ALTER TABLE brand_kits ADD COLUMN industry TEXT;
ALTER TABLE brand_kits ADD COLUMN key_values TEXT; -- JSON array of brand values
ALTER TABLE brand_kits ADD COLUMN brand_colors TEXT; -- JSON array of brand colors (rename from color_palette)
ALTER TABLE brand_kits ADD COLUMN contact_info TEXT; -- JSON object for contact information
ALTER TABLE brand_kits ADD COLUMN social_links TEXT; -- JSON object for social media links
ALTER TABLE brand_kits ADD COLUMN metadata TEXT; -- JSON object for additional metadata

-- Create indexes for new fields
CREATE INDEX IF NOT EXISTS idx_content_brand_kit_id ON content(brand_kit_id);
CREATE INDEX IF NOT EXISTS idx_content_user_id ON content(user_id);
CREATE INDEX IF NOT EXISTS idx_content_reading_time ON content(reading_time);
CREATE INDEX IF NOT EXISTS idx_brand_kits_user_id ON brand_kits(user_id);
CREATE INDEX IF NOT EXISTS idx_brand_kits_target_audience ON brand_kits(target_audience);
CREATE INDEX IF NOT EXISTS idx_brand_kits_industry ON brand_kits(industry);
