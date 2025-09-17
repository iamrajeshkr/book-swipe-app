-- Supabase Database Schema for Book Swipe App
-- Run this in your Supabase SQL Editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    total_swipes INTEGER DEFAULT 0,
    interested_count INTEGER DEFAULT 0,
    not_interested_count INTEGER DEFAULT 0
);

-- Swipes table (individual swipe actions)
CREATE TABLE IF NOT EXISTS swipes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    book_name VARCHAR(255) NOT NULL,
    book_index INTEGER NOT NULL,
    action VARCHAR(20) NOT NULL CHECK (action IN ('interested', 'not-interested')),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sessions table (for tracking user sessions)
CREATE TABLE IF NOT EXISTS sessions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    session_start TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    session_end TIMESTAMP WITH TIME ZONE,
    total_books INTEGER DEFAULT 40,
    interested_count INTEGER DEFAULT 0,
    not_interested_count INTEGER DEFAULT 0,
    is_completed BOOLEAN DEFAULT FALSE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_swipes_user_id ON swipes(user_id);
CREATE INDEX IF NOT EXISTS idx_swipes_timestamp ON swipes(timestamp);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);

-- Create a function to update user stats when swipes are added
CREATE OR REPLACE FUNCTION update_user_stats()
RETURNS TRIGGER AS $$
BEGIN
    -- Update user's total swipes and counts
    UPDATE users 
    SET 
        total_swipes = total_swipes + 1,
        interested_count = interested_count + CASE WHEN NEW.action = 'interested' THEN 1 ELSE 0 END,
        not_interested_count = not_interested_count + CASE WHEN NEW.action = 'not-interested' THEN 1 ELSE 0 END,
        last_login = NOW()
    WHERE id = NEW.user_id;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update user stats
CREATE TRIGGER trigger_update_user_stats
    AFTER INSERT ON swipes
    FOR EACH ROW
    EXECUTE FUNCTION update_user_stats();

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE swipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (adjust based on your needs)
CREATE POLICY "Allow public read access" ON users FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON users FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON users FOR UPDATE USING (true);

CREATE POLICY "Allow public read access" ON swipes FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON swipes FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON swipes FOR UPDATE USING (true);

CREATE POLICY "Allow public read access" ON sessions FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON sessions FOR UPDATE USING (true);

-- Create storage bucket for book covers
INSERT INTO storage.buckets (id, name, public) 
VALUES ('book-covers', 'book-covers', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policy for book covers
CREATE POLICY "Allow public read access" ON storage.objects 
FOR SELECT USING (bucket_id = 'book-covers');

CREATE POLICY "Allow public upload" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'book-covers');
