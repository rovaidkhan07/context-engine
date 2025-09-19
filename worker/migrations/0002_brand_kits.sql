-- Migration: Create brand_kits table
-- Description: Creates the brand_kits table for storing brand kit information

CREATE TABLE IF NOT EXISTS brand_kits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    brand_colors TEXT, -- JSON string for brand color palette
    typography TEXT, -- JSON string for typography settings
    logo_url TEXT,
    brand_voice TEXT,
    target_audience TEXT,
    brand_values TEXT, -- JSON array of brand values
    contact_info TEXT, -- JSON object for contact information
    social_links TEXT, -- JSON object for social media links
    brand_guidelines TEXT, -- JSON object for brand guidelines
    metadata TEXT, -- JSON object for additional metadata
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_brand_kits_user_id ON brand_kits(user_id);
CREATE INDEX IF NOT EXISTS idx_brand_kits_name ON brand_kits(name);
CREATE INDEX IF NOT EXISTS idx_brand_kits_created_at ON brand_kits(created_at);
