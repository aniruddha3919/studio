'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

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
      className="flex flex-col items-center bg-white overflow-hidden mt-16"
      style={{ height: 'calc(100vh - 72px)', paddingTop: '8px' }}
    >
      {/* Sliding Image — fills available vertical space */}
      <div className="flex-1 flex items-end justify-center w-full min-h-0 px-4 relative">
        {IMAGES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt="Chef"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-full w-auto object-contain object-bottom transition-opacity duration-700"
            style={{
              maxHeight: '100%',
              opacity: i === current ? 1 : 0,
            }}
          />
        ))}
      </div>

      {/* Text + Buttons — re-animates on every slide */}
      <div
        key={current}
        className="w-full px-6 max-w-sm mx-auto flex flex-col gap-4 pb-8 pt-4 animate-fade-in-up"
        style={{ animationDuration: '0.5s' }}
      >
        <div>
          <p
            className="text-4xl font-bold text-black"
            style={{ fontFamily: "'Poppins', sans-serif", lineHeight: 1.15 }}
          >
            Taste THE
          </p>
          <p
            className="text-4xl font-black text-black uppercase"
            style={{ fontFamily: "'Poppins', sans-serif", lineHeight: 1.05 }}
          >
            CELEBRATION
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Button
            asChild
            size="lg"
            className="bg-[#1a56ff] hover:bg-[#0044cc] text-white rounded-full py-7 text-lg font-semibold shadow-md w-full"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <Link href="/contact">Book Now</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full py-7 text-lg font-semibold border-[1.5px] border-slate-300 text-[#1a56ff] hover:bg-blue-50 w-full"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <Link href="/services">Explore Menu</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
