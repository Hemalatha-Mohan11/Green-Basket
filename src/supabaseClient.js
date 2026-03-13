import { createClient } from '@supabase/supabase-js';

// Replace these variables with the actual values from your Supabase Dashboard -> Project Settings -> API
// I have set placeholders for now.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://itbchewjkcfoxhmuvbqv.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0YmNoZXdqa2Nmb3hobXV2YnF2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMzMjIyNTIsImV4cCI6MjA4ODg5ODI1Mn0.DPAGcPJdRf9d9acfVZm4kvn1pYC1-AuNqMAamHEtyaU';

export const supabase = createClient(supabaseUrl, supabaseKey);
