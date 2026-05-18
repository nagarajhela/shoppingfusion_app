-- Enable the pgvector extension for Semantic AI Search
CREATE EXTENSION IF NOT EXISTS vector;

-- Add a vector column to the products table to store embeddings (OpenAI text-embedding-3-small uses 1536 dimensions)
ALTER TABLE products ADD COLUMN IF NOT EXISTS embedding vector(1536);

-- Create a specialized index for rapid high-dimensional vector similarity search (HNSW algorithm)
CREATE INDEX IF NOT EXISTS products_embedding_hnsw_idx 
ON products 
USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 64);

-- Create a function to search products based on cosine similarity
-- This will be called by our Supabase Edge Functions when a user makes a semantic search
CREATE OR REPLACE FUNCTION semantic_product_search(
  query_embedding vector(1536),
  match_threshold float,
  match_count int,
  user_lat float DEFAULT NULL,
  user_lng float DEFAULT NULL,
  max_distance_km float DEFAULT 50
)
RETURNS TABLE (
  id uuid,
  title text,
  price decimal,
  similarity float,
  seller_id uuid
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    p.id,
    p.title,
    p.price,
    1 - (p.embedding <=> query_embedding) as similarity,
    p.seller_id
  FROM products p
  -- Optional: Join with sellers to enforce hyperlocal boundaries if coordinates provided
  -- LEFT JOIN sellers s ON s.id = p.seller_id
  WHERE 1 - (p.embedding <=> query_embedding) > match_threshold
    AND p.is_active = true
  ORDER BY p.embedding <=> query_embedding
  LIMIT match_count;
END;
$$;
