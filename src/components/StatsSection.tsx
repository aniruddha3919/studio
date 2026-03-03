"use client";

import React from 'react';
import { Users, Calendar, Star, Award } from 'lucide-react';

const stats = [
    { label: 'Events Hosted', value: '500+', icon: Calendar },
    { label: 'Years Experience', value: '15+', icon: Award },
    { label: 'Client Rating', value: '4.9/5', icon: Star },
    { label: 'Happy Clients', value: '2k+', icon: Users },
    { label: 'Master Chefs', value: '10+', icon: Award },
    { label: 'Cities Covered', value: '5+', icon: Award },
];

export default function StatsSection() {
    return (
        <section className="py-12 bg-white border-y border-slate-100 overflow-hidden">
            <div className="relative flex overflow-hidden group">
                <div className="flex animate-scroll whitespace-nowrap py-4">
                    {[...stats, ...stats].map((stat, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-6 px-12 border-r border-slate-100 last:border-0"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                                <stat.icon size={24} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-3xl font-bold text-primary tracking-tighter">
                                    {stat.value}
                                </span>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                    {stat.label}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx global>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
        </section>
    );
}
