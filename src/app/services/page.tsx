import { siteConfig } from '@/config/siteConfig';
import ServiceCard from '@/components/ServiceCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-20 space-y-24">
      <section className="max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary mb-6">Our Services</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          From corporate elegance to backyard celebrations, we provide professional catering for every occasion.
        </p>
      </section>

      <section className="w-full py-16 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              image={service.image}
            />
          ))}
        </div>
      </section>


      {/* Featured Service Showcase */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="rounded-3xl overflow-hidden shadow-2xl h-[500px]">
              <img
                src="../images/download.png"
                alt="Featured Event Catering"
                className="w-full h-full object-cover"
                data-ai-hint="wedding reception"
              />
            </div>
            <div>
              <h2 className="text-blue-600 font-medium tracking-widest uppercase text-sm mb-4">The Highlight</h2>
              <h3 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-6">Wedding Catering Like No Other</h3>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Your wedding day deserves perfection. We specialize in creating custom dining experiences that reflect your personality and love story. From the first bite of appetizer to the final piece of cake, our attention to detail is unmatched.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 font-medium text-primary">
                  <div className="w-2 h-2 rounded-full bg-secondary"></div>
                  Pre-wedding Tasting Sessions
                </li>
                <li className="flex items-center gap-3 font-medium text-primary">
                  <div className="w-2 h-2 rounded-full bg-secondary"></div>
                  Thematic Table Decor Integration
                </li>
                <li className="flex items-center gap-3 font-medium text-primary">
                  <div className="w-2 h-2 rounded-full bg-secondary"></div>
                  Professional Uniformed Staff
                </li>
              </ul>
              <Button asChild className="gradient-blue text-white rounded-full px-10 py-6">
                <Link href="/contact">Inquire About Weddings</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}