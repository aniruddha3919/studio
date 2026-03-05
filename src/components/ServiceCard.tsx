'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  className?: string;
}

export default function ServiceCard({ title, description, image, className }: ServiceCardProps) {
  return (
    <div
      className={cn(
        'group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-400 flex flex-col items-center text-center px-7 py-10 cursor-pointer',
        className
      )}
    >
      {/* Circular Image */}
      <div className="w-32 h-32 rounded-full bg-gray-100 mb-7 overflow-hidden flex-shrink-0 group-hover:scale-105 transition-transform duration-400">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-primary mb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
        {title}
      </h3>

      {/* Divider */}
      <div className="w-10 h-0.5 bg-primary mb-4 rounded-full" />

      {/* Description */}
      <p className="text-gray-500 text-sm leading-relaxed mb-7 flex-grow">
        {description}
      </p>

      {/* Read More */}
      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:text-secondary transition-colors duration-300"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        Read More
        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
      </Link>
    </div>
  );
}