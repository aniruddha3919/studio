import Link from 'next/link';
import { siteConfig } from '@/config/siteConfig';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary rounded-full filter blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary mb-6 leading-tight">
            {siteConfig.name} <br />
            <span className="text-gradient">Catering Excellence.</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed font-light">
            {siteConfig.tagline}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button asChild size="lg" className="gradient-blue text-white rounded-full px-8 py-7 text-lg group w-full sm:w-auto">
              <Link href="/contact" className="flex items-center gap-2">
                Book Your Event
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 py-7 text-lg w-full sm:w-auto">
              <Link href="/services">View Our Menu</Link>
            </Button>
          </div>
          
          <div className="mt-12 flex items-center gap-8 text-sm text-muted-foreground grayscale opacity-70">
            <div className="flex flex-col">
              <span className="font-bold text-primary text-xl">500+</span>
              <span>Events Hosted</span>
            </div>
            <div className="h-8 w-px bg-border"></div>
            <div className="flex flex-col">
              <span className="font-bold text-primary text-xl">5★</span>
              <span>Customer Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}