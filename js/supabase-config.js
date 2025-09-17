// Supabase Configuration
// Replace these with your actual Supabase project details

const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE'; // Replace with your Project URL
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE'; // Replace with your anon public key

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
