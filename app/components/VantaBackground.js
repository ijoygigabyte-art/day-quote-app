'use client';
// app/components/VantaBackground.js
// Loads Three.js + Vanta.Globe from CDN and initialises the animation

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

export default function VantaBackground() {
    const vantaRef = useRef(null);
    const effectRef = useRef(null);
    const [threeLoaded, setThreeLoaded] = useState(false);

    function initVanta() {
        if (
            !vantaRef.current ||
            effectRef.current ||
            typeof window === 'undefined' ||
            !window.VANTA ||
            !window.THREE
        ) return;

        effectRef.current = window.VANTA.GLOBE({
            el: vantaRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0x7e5d67,
            size: 1.50,
            backgroundColor: 0x12f47,
        });
    }

    useEffect(() => {
        return () => {
            if (effectRef.current) {
                effectRef.current.destroy();
                effectRef.current = null;
            }
        };
    }, []);

    return (
        <>
            {/* Three.js — must load before Vanta */}
            <Script
                src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"
                strategy="lazyOnload"
                onLoad={() => setThreeLoaded(true)}
            />
            {/* Vanta Globe — only loads after Three.js is ready */}
            {threeLoaded && (
                <Script
                    src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.globe.min.js"
                    strategy="lazyOnload"
                    onLoad={initVanta}
                />
            )}

            {/* Full-screen canvas target — sits behind everything */}
            <div
                ref={vantaRef}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: 0,
                }}
            />
        </>
    );
}
