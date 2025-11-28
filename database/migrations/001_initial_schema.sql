-- Enable UUID extension if needed, though we use SERIAL for simplicity as requested
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Categories Table
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

-- Products Table
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    barcode VARCHAR(50) UNIQUE NOT NULL,
    name TEXT NOT NULL,
    brand TEXT,
    category_id INT REFERENCES categories(id),
    image_url TEXT,
    nutrients JSONB DEFAULT '{}'::jsonb, -- {fat, sat_fat, sugar, salt, calories, proteins}
    additives JSONB DEFAULT '[]'::jsonb, -- Array of additive codes/names
    score INT,
    color VARCHAR(20), -- 'green', 'orange', 'red'
    pros JSONB DEFAULT '[]'::jsonb,
    cons JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    preferences JSONB DEFAULT '{}'::jsonb, -- {diet: 'vegan', allergies: ['nuts']}
    created_at TIMESTAMP DEFAULT NOW()
);

-- History Table
CREATE TABLE history (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    product_id INT REFERENCES products(id) ON DELETE CASCADE,
    scanned_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_products_barcode ON products(barcode);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_history_user ON history(user_id);
CREATE INDEX idx_history_scanned_at ON history(scanned_at DESC);
