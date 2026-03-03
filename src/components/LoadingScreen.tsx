'use client';

import { useEffect, useState } from 'react';

export default function LoadingScreen() {
    const [visible, setVisible] = useState(true);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        // Start fade-out after 2.2s, remove after 2.8s
        const fadeTimer = setTimeout(() => setFadeOut(true), 2200);
        const removeTimer = setTimeout(() => setVisible(false), 2800);
        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(removeTimer);
        };
    }, []);

    if (!visible) return null;

    return (
        <div
            className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white overflow-hidden transition-opacity duration-600 ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
            style={{ transition: 'opacity 0.6s ease' }}
        >
            {/* Ripple background — clamped so it never overflows small screens */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                <div
                    className="rounded-full border-2 border-primary/10 animate-ping"
                    style={{ width: 'min(18rem, 80vw)', height: 'min(18rem, 80vw)', animationDuration: '2s' }}
                />
                <div
                    className="absolute rounded-full border-2 border-primary/15 animate-ping"
                    style={{ width: 'min(12rem, 55vw)', height: 'min(12rem, 55vw)', animationDuration: '1.5s', animationDelay: '0.3s' }}
                />
            </div>

            {/* Logo */}
            <div className="relative z-10 flex flex-col items-center gap-6">
                <div className="w-36 h-36 rounded-full overflow-hidden shadow-2xl ring-4 ring-primary/20 animate-[bounce-in_0.8s_ease_forwards]">
                    <img
                        src="/images/logo.jpg"
                        alt="Logo"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Loading bar */}
                <div className="w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                        style={{
                            animation: 'loading-bar 2s ease forwards',
                        }}
                    />
                </div>

                <p
                    className="text-sm text-slate-400 tracking-widest uppercase font-medium"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                    Loading...
                </p>
            </div>

            <style jsx global>{`
        @keyframes loading-bar {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
        </div>
    );
}
