import Hero from '@/components/Hero';
import { siteConfig } from '@/config/siteConfig';
import ServiceCard from '@/components/ServiceCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-20 pb-20">
      <Hero />

      {/* Services Overview */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-medium tracking-widest uppercase text-sm mb-4">What We Do</h2>
          <h3 className="text-4xl md:text-5xl font-headline font-bold text-primary">Exceptional Catering Services</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.services.slice(0, 3).map((service) => (
            <ServiceCard 
              key={service.title}
              title={service.title}
              description={service.description}
              iconName={service.icon}
            />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild variant="link" className="text-primary font-bold text-lg group">
            <Link href="/services" className="flex items-center gap-2">
              Explore All Services
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden relative shadow-inner">
               <img 
                src="https://picsum.photos/seed/catering1/800/800" 
                alt="Catering Service Presentation" 
                className="w-full h-full object-cover"
                data-ai-hint="catering food"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-3xl text-white shadow-2xl hidden md:block">
              <p className="text-4xl font-bold mb-1">15+</p>
              <p className="text-sm font-light uppercase tracking-widest">Years of Craft</p>
            </div>
          </div>
          <div>
            <h2 className="text-blue-600 font-medium tracking-widest uppercase text-sm mb-4">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-6">Crafting Memorable Culinary Moments</h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="space-y-4 mb-10">
              {siteConfig.about.whyChooseUs.slice(0, 3).map((item) => (
                <div key={item.title} className="flex items-start space-x-3">
                  <CheckCircle2 className="text-secondary shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-primary">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button asChild className="gradient-blue text-white rounded-full px-8 py-6">
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="gradient-blue rounded-3xl p-10 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_100%)]"></div>
          <h2 className="text-3xl md:text-5xl font-headline font-bold mb-6 relative z-10">Ready to make your event unforgettable?</h2>
          <p className="text-xl text-blue-100/80 mb-10 max-w-2xl mx-auto relative z-10">
            Let us handle the culinary details while you focus on enjoying your special day.
          </p>
          <Button asChild size="lg" className="bg-white text-primary hover:bg-blue-50 rounded-full px-10 py-7 text-lg relative z-10">
            <Link href="/contact">Book Your Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}