// app/layout.js
import './globals.css';
import VantaBackground from './components/VantaBackground';

export const metadata = {
    title: 'Day Counter · Quote Feed',
    description: 'A daily quote and day counter — minimal, serverless, ~$9/yr.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                {/* Animated globe sits behind everything */}
                <VantaBackground />
                {/* Page content sits above the globe */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                    {children}
                </div>
            </body>
        </html>
    );
}
