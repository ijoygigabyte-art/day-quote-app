'use client';
// app/page.js
// GEMINI 3.0 (UI) + CLAUDE SONNET (logic) — Main page
// Day calculation: pure client-side JS (zero server cost)
// Quote: fetched from /api/quote on mount + on demand

import { useState, useEffect, useCallback } from 'react';

// ── Day helpers (Sonnet) ──────────────────────────────────────────────
const START_DATE = new Date('2025-01-01T00:00:00');

function getDayNumber() {
    const now = new Date();
    return Math.floor((now - START_DATE) / 86_400_000) + 1;
}

function getDayName() {
    return new Date().toLocaleDateString('en-US', { weekday: 'long' });
}

// ── Main component ────────────────────────────────────────────────────
export default function Home() {
    const [dayN] = useState(getDayNumber);
    const [dayName] = useState(getDayName);

    const [quote, setQuote] = useState(null);   // { text, author }
    const [loading, setLoading] = useState(true);

    const fetchQuote = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/quote');
            const data = await res.json();
            setQuote(data);
        } catch {
            setQuote({ text: 'Every day is a new beginning.', author: 'Anonymous' });
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchQuote(); }, [fetchQuote]);

    return (
        <main className="container">

            {/* ── Eyebrow ── */}
            <p className="eyebrow">Since Jan 1 · 2025</p>

            {/* ── Day counter (Gemini design) ── */}
            <h1 className="day-number">
                Day<br />
                <span>{dayN}</span>
            </h1>
            <p className="day-name">{dayName}</p>

            {/* ── Quote card ── */}
            <section className="quote-card" aria-live="polite" key={loading ? 'loading' : quote?.text}>
                {loading ? (
                    <>
                        <div className="skeleton skeleton-text" aria-hidden="true" />
                        <div className="skeleton skeleton-text2" aria-hidden="true" />
                        <div className="skeleton skeleton-name" aria-hidden="true" />
                    </>
                ) : (
                    <>
                        <blockquote className="quote-text">"{quote?.text}"</blockquote>
                        <p className="quote-author">{quote?.author ?? 'Anonymous'}</p>
                    </>
                )}

                <button
                    className="refresh-btn"
                    onClick={fetchQuote}
                    disabled={loading}
                    aria-label="Load another quote"
                >
                    {loading ? 'Loading…' : 'New quote'}
                </button>
            </section>

            {/* ── Footer ── */}
            <footer className="footer">
                Vercel Free · Supabase Free · ~$9/yr
            </footer>

        </main>
    );
}
