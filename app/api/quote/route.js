// app/api/quote/route.js
// CLAUDE SONNET — Edge function: GET a random quote from Supabase
export const runtime = 'edge';
export const dynamic = 'force-dynamic'; // Prevents Next.js caching

import { getSupabase } from '../../../lib/supabase';

export async function GET() {
    try {
        const supabase = getSupabase();
        // Fetch one random quote — efficient on small tables
        const { data, error } = await supabase
            .from('quotes')
            .select('id, text, author')
            .order('id', { ascending: false }) // most recent first as fallback
            .limit(50); // fetch 50, pick random client-side to avoid DB random() cost

        if (error) throw error;

        // Pick a random quote from the batch (zero extra DB cost)
        const quote = data && data.length > 0
            ? data[Math.floor(Math.random() * data.length)]
            : { text: 'Every day is a new beginning.', author: 'Anonymous' };

        return Response.json(quote, {
            headers: {
                'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
            },
        });
    } catch (err) {
        // Graceful fallback — never show a broken page
        return Response.json(
            { text: 'Every day is a new beginning.', author: 'Anonymous' },
            { status: 200 }
        );
    }
}
