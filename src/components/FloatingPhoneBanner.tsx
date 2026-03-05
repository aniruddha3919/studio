'use client';

import { Phone } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

export default function FloatingPhoneBanner() {
    return (
        <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 flex items-center">
            <a
                href={`tel:${siteConfig.contact.phone}`}
                className="bg-primary hover:bg-secondary text-white py-6 px-3 rounded-r-2xl shadow-2xl transition-all duration-300 group flex flex-col items-center gap-4 border-y border-r border-white/20"
                style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
            >
                <div className="flex items-center gap-2 rotate-180">
                    <span className="font-bold tracking-widest text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        {siteConfig.contact.phone}
                    </span>
                    <Phone size={20} className="fill-white animate-pulse" />
                </div>
            </a>
        </div>
    );
}
