import { siteConfig } from '@/config/siteConfig';
import { CheckCircle2, Target, Users, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20 space-y-24">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary mb-6">Our Story</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          {siteConfig.description}
        </p>
      </section>

      {/* Mission */}
      <section className="bg-primary/5 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="inline-flex items-center justify-center p-3 bg-secondary/10 rounded-2xl mb-6">
              <Target className="text-secondary" size={32} />
            </div>
            <h2 className="text-4xl font-headline font-bold text-primary mb-6">Our Mission</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {siteConfig.about.mission}
            </p>
          </div>
          <div className="order-1 md:order-2 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/mission1/800/600" 
              alt="Our Mission" 
              className="w-full h-full object-cover"
              data-ai-hint="chef cooking"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-6">Why Choose {siteConfig.name}?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We pride ourselves on our core values that set us apart in the catering industry.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteConfig.about.whyChooseUs.map((item, idx) => {
            const IconsArr = [HeartHandshake, Users, ShieldCheck, CheckCircle2];
            const Icon = IconsArr[idx % IconsArr.length];
            return (
              <div key={item.title} className="p-8 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-headline font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Image Gallery Mockup */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <img src="https://picsum.photos/seed/gallery1/400/400" alt="Gallery" className="rounded-2xl w-full h-48 object-cover" data-ai-hint="buffet food" />
          <img src="https://picsum.photos/seed/gallery2/400/400" alt="Gallery" className="rounded-2xl w-full h-48 object-cover" data-ai-hint="dessert table" />
          <img src="https://picsum.photos/seed/gallery3/400/400" alt="Gallery" className="rounded-2xl w-full h-48 object-cover" data-ai-hint="party drinks" />
          <img src="https://picsum.photos/seed/gallery4/400/400" alt="Gallery" className="rounded-2xl w-full h-48 object-cover" data-ai-hint="wedding cake" />
        </div>
      </section>
    </div>
  );
}