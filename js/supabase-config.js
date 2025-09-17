// Supabase Configuration
// Replace these with your actual Supabase project details

const SUPABASE_URL = 'https://ozlofabcvzllobxbqxhw.supabase.co'; // Your Project URL
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96bG9mYWJjdnpsbG9ieGJxeGh3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxNDMxOTYsImV4cCI6MjA3MzcxOTE5Nn0.Tqfj-Qy1OdgHSqAk0lkZdxfG9to5KYK0QOOyyQYRUTM';

// Initialize Supabase client
const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Database table names
const TABLES = {
    USERS: 'users',
    SWIPES: 'swipes',
    SESSIONS: 'sessions'
};

// Storage bucket name
const STORAGE_BUCKET = 'book-covers';

// Export for use in other files
window.supabaseClient = supabaseClient;
window.TABLES = TABLES;
window.STORAGE_BUCKET = STORAGE_BUCKET;
