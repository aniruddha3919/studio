'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/siteConfig';

const IMAGES = [
  '/images/shef1.jpg',
  '/images/shef2.jpg',
  '/images/shef4.jpg',
  '/images/shef3.jpg',
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="bg-white overflow-hidden mt-16"
      style={{ minHeight: 'calc(100vh - 64px)' }}
    >
      {/* ── Mobile layout: stacked (image top, text bottom) ── */}
      <div className="flex flex-col mt-5 lg:hidden" style={{ height: 'calc(100vh - 64px)' }}>
        {/* Badge at very top */}
        <div className="px-6 pt-4 pb-1 ">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold tracking-wide border border-blue-100">
            🍽 Premium Catering
          </span>
        </div>
        {/* Image */}
        <div className="flex-1 relative min-h-0 w-full mt-5">
          {IMAGES.map((src, i) => (
            <img
              key={src}
              src={src}
              alt="Chef"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-full w-auto object-contain object-bottom transition-opacity duration-700"
              style={{ maxHeight: '100%', opacity: i === current ? 1 : 0 }}
            />
          ))}
        </div>

        {/* Text + Buttons */}
        <div
          key={current}
          className="px-6 max-w-sm mx-auto w-full flex flex-col gap-4 pb-8 pt-4 animate-fade-in-up"
          style={{ animationDuration: '0.5s' }}
        >
          <div>
            <p className="text-4xl font-bold text-black" style={{ fontFamily: "'Poppins', sans-serif", lineHeight: 1.15 }}>
              Taste THE
            </p>
            <p className="text-4xl font-black text-black uppercase" style={{ fontFamily: "'Poppins', sans-serif", lineHeight: 1.05 }}>
              CELEBRATION
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Button asChild size="lg" className="bg-[#1a56ff] hover:bg-[#0044cc] text-white rounded-full py-7 text-lg font-semibold shadow-md w-full" style={{ fontFamily: "'Poppins', sans-serif" }}>
              <Link href="/contact">Book Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full py-7 text-lg font-semibold border-[1.5px] border-slate-300 text-[#1a56ff] hover:bg-blue-50 w-full" style={{ fontFamily: "'Poppins', sans-serif" }}>
              <Link href="/services">Explore Menu</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* ── Desktop layout: image left, text right ── */}
      <div
        className="hidden lg:grid grid-cols-2 items-center max-w-7xl mx-auto px-12"
        style={{ height: 'calc(100vh - 64px)' }}
      >
        {/* Left — sliding image */}
        <div className="relative h-full flex items-end justify-center">
          {IMAGES.map((src, i) => (
            <img
              key={src}
              src={src}
              alt="Chef"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 transition-opacity duration-700 object-contain object-bottom"
              style={{
                height: '90%',
                maxHeight: '90%',
                width: 'auto',
                opacity: i === current ? 1 : 0,
              }}
            />
          ))}
        </div>

        {/* Right — text + buttons */}
        <div
          key={`desktop-${current}`}
          className="flex flex-col gap-8 pl-8 animate-fade-in-up"
          style={{ animationDuration: '0.5s' }}
        >
          {/* Tag */}
          <span className="inline-flex items-center gap-2 self-start px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold tracking-wide border border-blue-100">
            🍽 Premium Catering
          </span>

          <div>
            <p
              className="font-bold text-black"
              style={{ fontFamily: "'Poppins', sans-serif", fontSize: 'clamp(2.5rem, 4vw, 4.5rem)', lineHeight: 1.1 }}
            >
              Taste THE
            </p>
            <p
              className="font-black text-black uppercase"
              style={{ fontFamily: "'Poppins', sans-serif", fontSize: 'clamp(3rem, 5vw, 5.5rem)', lineHeight: 1.0 }}
            >
              CELEBRATION
            </p>
          </div>

          <p className="text-lg text-slate-500 leading-relaxed max-w-md" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {siteConfig.tagline}
          </p>

          <div className="flex gap-4">
            <Button
              asChild size="lg"
              className="bg-[#1a56ff] hover:bg-[#0044cc] text-white rounded-full px-10 py-7 text-lg font-semibold shadow-lg hover:scale-105 transition-all"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              <Link href="/contact">Book Now</Link>
            </Button>
            <Button
              asChild variant="outline" size="lg"
              className="rounded-full px-10 py-7 text-lg font-semibold border-2 border-slate-200 text-[#1a56ff] hover:bg-blue-50 transition-all"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              <Link href="/services">Explore Menu</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="flex gap-10 pt-4 border-t border-slate-100">
            {[['500+', 'Events Hosted'], ['15+', 'Years Experience'], ['4.9/5', 'Client Rating']].map(([val, label]) => (
              <div key={label}>
                <p className="text-3xl font-black text-primary" style={{ fontFamily: "'Poppins', sans-serif" }}>{val}</p>
                <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
