/*
  # Flow Hakuna Store - Initial Schema

  1. New Tables
    - `categories`
      - `id` (uuid, primary key)
      - `nombre` (text, unique) - Category name
      - `slug` (text, unique) - URL-friendly identifier
      - `descripcion` (text) - Optional description
      - `orden` (integer) - Display order
      - `created_at` (timestamp)

    - `products`
      - `id` (uuid, primary key)
      - `nombre` (text) - Product name
      - `slug` (text, unique) - URL-friendly identifier
      - `descripcion` (text) - Product description
      - `precio` (numeric) - Product price in CLP
      - `categoria_id` (uuid, foreign key to categories)
      - `imagenes` (text[]) - Array of image URLs
      - `disponible` (boolean, default true) - Available or sold out
      - `visible` (boolean, default true) - Show/hide from catalog
      - `destacado` (boolean, default false) - Featured product
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Public read access for visible products
    - Authenticated users can manage products (admin)

  3. Sample Data
    - Initial categories for streetwear store
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  descripcion text DEFAULT '',
  orden integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  slug text UNIQUE NOT NULL,
  descripcion text DEFAULT '',
  precio numeric(10,2) NOT NULL DEFAULT 0,
  categoria_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  imagenes text[] DEFAULT '{}',
  disponible boolean DEFAULT true,
  visible boolean DEFAULT true,
  destacado boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Categories policies
CREATE POLICY "Anyone can read categories"
  ON categories FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update categories"
  ON categories FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete categories"
  ON categories FOR DELETE
  TO authenticated
  USING (true);

-- Products policies - public can read visible products
CREATE POLICY "Anyone can read visible products"
  ON products FOR SELECT
  TO anon, authenticated
  USING (visible = true);

CREATE POLICY "Authenticated users can insert products"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update products"
  ON products FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete products"
  ON products FOR DELETE
  TO authenticated
  USING (true);

-- Admin policy to read ALL products (including hidden)
CREATE POLICY "Authenticated users can read all products"
  ON products FOR SELECT
  TO authenticated
  USING (true);

-- Insert initial categories
INSERT INTO categories (nombre, slug, descripcion, orden) VALUES
  ('Gorras', 'gorras', 'Gorras snapback, fitted, dad hat y más', 1),
  ('Poleras', 'poleras', 'Poleras streetwear y urbanas', 2),
  ('Mochilas', 'mochilas', 'Mochilas y bolsos urbanos', 3),
  ('Bolsos', 'bolsos', 'Bolsos y accesorios de calle', 4),
  ('Accesorios', 'accesorios', 'Accesorios y complementos urbanos', 5)
ON CONFLICT (slug) DO NOTHING;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_categoria_id ON products(categoria_id);
CREATE INDEX IF NOT EXISTS idx_products_visible ON products(visible);
CREATE INDEX IF NOT EXISTS idx_products_disponible ON products(disponible);
CREATE INDEX IF NOT EXISTS idx_products_destacado ON products(destacado);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);
