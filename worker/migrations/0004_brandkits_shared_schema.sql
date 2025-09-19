-- Migration: Create brandkits table matching shared database schema
-- Description: Creates the brandkits table to match the existing shared database structure

CREATE TABLE IF NOT EXISTS brandkits (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    brand_name TEXT,
    original_prompt TEXT,
    brand_slogan TEXT,
    brand_archetype TEXT,
    brand_positioning TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_brandkits_user_id ON brandkits(user_id);
CREATE INDEX IF NOT EXISTS idx_brandkits_brand_name ON brandkits(brand_name);
CREATE INDEX IF NOT EXISTS idx_brandkits_created_at ON brandkits(created_at);
