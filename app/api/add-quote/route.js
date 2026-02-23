// app/api/add-quote/route.js
// CLAUDE SONNET — Edge function: POST a new quote (admin-protected)
export const runtime = 'edge';

import { createClient } from '@supabase/supabase-js';

// Service role client — bypasses RLS, used only in this protected admin route
let _adminClient = null;
function getAdminSupabase() {
    if (!_adminClient) {
        _adminClient = createClient(
            process.env.SUPABASE_URL,
            process.env.SUPABASE_SERVICE_KEY  // service role key, never exposed to browser
        );
    }
    return _adminClient;
}

export async function POST(req) {
    // 1. Check Bearer token
    const auth = req.headers.get('Authorization') ?? '';
    if (auth !== `Bearer ${process.env.ADMIN_SECRET}`) {
        return new Response('Forbidden', { status: 403 });
    }

    // 2. Parse body
    let body;
    try {
        body = await req.json();
    } catch {
        return new Response('Invalid JSON', { status: 400 });
    }

    const text = (body.text ?? '').trim();
    const author = (body.author ?? 'Anonymous').trim();

    if (!text) {
        return new Response('text is required', { status: 400 });
    }

    // 3. Insert into Supabase (admin client bypasses RLS)
    const supabase = getAdminSupabase();
    const { data, error } = await supabase
        .from('quotes')
        .insert({ text, author })
        .select('id, text, author')
        .single();

    if (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json(data, { status: 201 });
}
