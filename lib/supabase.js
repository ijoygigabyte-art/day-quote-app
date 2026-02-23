// lib/supabase.js
// Lazy Supabase client — instantiated on first request, NOT at import time.
// This prevents build-time errors when env vars are absent (Vercel / CI).
import { createClient } from '@supabase/supabase-js';

let _client = null;

export function getSupabase() {
    if (!_client) {
        _client = createClient(
            process.env.SUPABASE_URL,
            process.env.SUPABASE_ANON_KEY
        );
    }
    return _client;
}
