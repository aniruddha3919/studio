'use client';

import { Star } from 'lucide-react';

const testimonials = [
    {
        name: 'Priya Sharma',
        event: 'Wedding Reception',
        rating: 5,
        avatar: 'PS',
        text: 'Suravi Caterer made our wedding absolutely magical! The Bengali cuisine was authentic and every guest kept asking where we found such an amazing caterer.',
    },
    {
        name: 'Rahul Banerjee',
        event: 'Corporate Event',
        rating: 5,
        avatar: 'RB',
        text: 'We hired Suravi for our annual company dinner. Professional service, diverse menu, and the food was outstanding. Will definitely book again!',
    },
    {
        name: 'Anjali Mukherjee',
        event: 'Pooja Ceremony',
        rating: 5,
        avatar: 'AM',
        text: 'The prasad and traditional items prepared by Suravi Caterer for our Durga Puja were absolutely divine. Authentic taste, beautifully presented.',
    },
    {
        name: 'Souvik Das',
        event: 'Birthday Party',
        rating: 5,
        avatar: 'SD',
        text: 'Organised a surprise birthday party for 80 guests — Suravi handled everything effortlessly. The food variety was incredible and everyone loved it!',
    },
    {
        name: 'Reshma Ghosh',
        event: 'Anniversary Dinner',
        rating: 5,
        avatar: 'RG',
        text: 'Suravi Caterer turned our anniversary into an unforgettable evening. Every dish was cooked to perfection. Highly recommend them to everyone!',
    },
    {
        name: 'Debashish Roy',
        event: 'Small Party Reception',
        rating: 5,
        avatar: 'DR',
        text: 'Small gathering but big taste! The team was punctual, courteous, and the food kept everyone coming back for seconds. Amazing value for money.',
    },
];

// Double the array for seamless infinite scroll
const all = [...testimonials, ...testimonials];

export default function Testimonials() {
    return (
        <section className="w-full py-12 overflow-hidden bg-white">
            {/* Header */}
            <div className="text-center mb-14 px-6">
                <div className="flex items-center justify-center gap-3 mb-3">
                    <div className="w-8 h-px bg-primary" />
                    <span
                        className="text-secondary font-semibold text-sm tracking-widest uppercase"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        What Clients Say
                    </span>
                    <div className="w-8 h-px bg-primary" />
                </div>
                <h2
                    className="text-4xl md:text-5xl font-bold text-primary"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                    <span className="border-b-4 border-secondary">H</span>appy Customers
                </h2>
            </div>

            {/* Scrolling Track */}
            <div className="relative">
                {/* Left fade */}
                <div className="absolute left-0 top-0 h-full w-24 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />
                {/* Right fade */}
                <div className="absolute right-0 top-0 h-full w-24 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />

                <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused]">
                    {all.map((t, i) => (
                        <div
                            key={i}
                            className="w-80 flex-shrink-0 bg-white border border-slate-100 rounded-2xl shadow-md p-6 flex flex-col gap-4 hover:shadow-xl transition-shadow duration-300"
                        >
                            {/* Stars */}
                            <div className="flex gap-1">
                                {Array.from({ length: t.rating }).map((_, s) => (
                                    <Star key={s} size={16} className="fill-amber-400 text-amber-400" />
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-slate-600 text-sm leading-relaxed flex-grow">
                                "{t.text}"
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                                    {t.avatar}
                                </div>
                                <div>
                                    <p className="font-bold text-primary text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                        {t.name}
                                    </p>
                                    <p className="text-xs text-slate-400">{t.event}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Marquee keyframe */}
            <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
        </section>
    );
}
