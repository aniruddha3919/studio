import Link from 'next/link';
import { siteConfig } from '@/config/siteConfig';
import { Button } from '@/components/ui/button';
import { ArrowRight, UtensilsCrossed } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const chefImage = PlaceHolderImages.find(img => img.id === 'hero-chef');

  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-slate-50">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full filter blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary/10 rounded-full filter blur-[80px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 text-primary rounded-full text-sm font-bold tracking-wide animate-fade-in-up">
              <UtensilsCrossed size={16} />
              EXCEPTIONAL FLAVORS AWAIT
            </div>
            
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary leading-tight animate-fade-in-up animation-delay-200">
              Taste the <span className="text-gradient">Celebration.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light max-w-2xl mx-auto lg:mx-0 animate-fade-in-up animation-delay-400">
              {siteConfig.tagline}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-in-up animation-delay-600">
              <Button asChild size="lg" className="gradient-blue text-white rounded-full px-10 py-8 text-lg group w-full sm:w-auto shadow-xl hover:shadow-primary/20 transition-all">
                <Link href="/contact" className="flex items-center gap-2">
                  Book Your Event
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-10 py-8 text-lg w-full sm:w-auto border-2 hover:bg-slate-100 transition-colors">
                <Link href="/services">Explore Our Menu</Link>
              </Button>
            </div>
            
            <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-sm text-muted-foreground animate-fade-in-up animation-delay-600">
              <div className="flex flex-col">
                <span className="font-bold text-primary text-2xl tracking-tighter">500+</span>
                <span className="uppercase text-[10px] tracking-widest font-bold">Events Hosted</span>
              </div>
              <div className="h-10 w-px bg-slate-200"></div>
              <div className="flex flex-col">
                <span className="font-bold text-primary text-2xl tracking-tighter">15+</span>
                <span className="uppercase text-[10px] tracking-widest font-bold">Years Experience</span>
              </div>
              <div className="h-10 w-px bg-slate-200"></div>
              <div className="flex flex-col">
                <span className="font-bold text-primary text-2xl tracking-tighter">4.9/5</span>
                <span className="uppercase text-[10px] tracking-widest font-bold">Client Rating</span>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative flex justify-center items-center lg:justify-end">
            <div className="relative w-full max-w-[500px] aspect-square animate-float">
              {/* Decorative Circle Background */}
              <div className="absolute inset-4 bg-gradient-to-tr from-primary to-secondary rounded-full opacity-10 animate-pulse"></div>
              
              {/* The Chef Image */}
              <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden shadow-2xl border-8 border-white group">
                <img 
                  src={chefImage?.imageUrl || "https://picsum.photos/seed/chef/800/800"} 
                  alt="Our Expert Chef" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  data-ai-hint={chefImage?.imageHint || "friendly chef"}
                />
                
                {/* Floating Badge */}
                <div className="absolute bottom-6 left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-fade-in-up animation-delay-600">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                    <UtensilsCrossed size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Expertise</p>
                    <p className="text-sm font-bold text-primary">Master of Flavors</p>
                  </div>
                </div>
              </div>

              {/* Decorative Dots/Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary/20 rounded-full mix-blend-multiply filter blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full mix-blend-multiply filter blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}