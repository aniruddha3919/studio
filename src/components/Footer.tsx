import Link from 'next/link';
import { siteConfig } from '@/config/siteConfig';
import { Instagram, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-2xl font-headline font-bold mb-6">{siteConfig.name}</h2>
          <p className="text-blue-100/70 mb-8 leading-relaxed">
            {siteConfig.description}
          </p>
          <div className="flex space-x-4">
            <Link href={`https://instagram.com/${siteConfig.contact.instagram}`} className="bg-white/10 p-3 rounded-full hover:bg-secondary transition-colors">
              <Instagram size={20} />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-headline font-bold text-xl mb-6">Quick Links</h3>
          <ul className="space-y-4 text-blue-100/70">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-headline font-bold text-xl mb-6">Our Services</h3>
          <ul className="space-y-4 text-blue-100/70">
            {siteConfig.services.slice(0, 4).map((service) => (
              <li key={service.title}>{service.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-headline font-bold text-xl mb-6">Contact Us</h3>
          <ul className="space-y-4 text-blue-100/70">
            <li className="flex items-start space-x-3">
              <MapPin size={20} className="shrink-0 text-secondary" />
              <span>{siteConfig.contact.location}</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={20} className="shrink-0 text-secondary" />
              <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-white transition-colors">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={20} className="shrink-0 text-secondary" />
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white transition-colors">
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-blue-100/50 text-sm">
        <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved. Designed with precision.</p>
      </div>
    </footer>
  );
}