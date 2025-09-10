-- CME StretchAI Grocery API Database Initialization
-- This script runs automatically when the PostgreSQL container starts

-- Create the main database (already created by POSTGRES_DB env var)
-- But we can add any additional setup here if needed

-- Create extensions if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Set timezone
SET timezone = 'UTC';

-- Log the initialization
DO $$
BEGIN
    RAISE NOTICE 'CME StretchAI Grocery API database initialized successfully!';
    RAISE NOTICE 'Database: cme_stretchai_grocery';
    RAISE NOTICE 'User: postgres';
    RAISE NOTICE 'Ready for migrations...';
END $$;
