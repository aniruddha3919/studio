import Hero from '@/components/Hero';
import AnimatedSection from '@/components/AnimatedSection';
import { siteConfig } from '@/config/siteConfig';
import ServiceCard from '@/components/ServiceCard';
import Testimonials from '@/components/Testimonials';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';


const GALLERY_IMAGES = [
  {
    src: 'https://scontent.fccu31-2.fna.fbcdn.net/v/t39.30808-6/624519404_1496246125835377_6285961954643515166_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_ohc=AJL-anIjTFQQ7kNvwEjWGJ6&_nc_oc=Adm5op0UknqfHNRHLhx5NxG4IUWI5o6e9ToboF0PMW-NuuOYYpDDkVUTQU7HhKVblH4&_nc_zt=23&_nc_ht=scontent.fccu31-2.fna&_nc_gid=r5hvzc7Sr7zCUYCnsE-vjg&_nc_ss=8&oh=00_AfxHxwZ61jLoJR2fKEXy63mLj8qM6zHNmMZYHQhtOjaaJQ&oe=69AC8EAB',
    alt: 'Gallery 1',
  },
  {
    src: 'https://scontent.fccu31-1.fna.fbcdn.net/v/t39.30808-6/642791880_1521215980005058_3364887809892279679_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=7b2446&_nc_ohc=kcz_rj_to3EQ7kNvwFJuAgU&_nc_oc=AdkvSN8IDsMqbA8FiTi_4oOgnwvNQUS8HYw9pWA_iNu2tqmC017ygZHI_SU7XtIjnvU&_nc_zt=23&_nc_ht=scontent.fccu31-1.fna&_nc_gid=REf6vRLyc9brjoTLFRON8w&_nc_ss=8&oh=00_AfwIR7MGM4HZorm83WejIOXaVvtESzLU2SfNd0P9E5f8ng&oe=69ACA4F9',
    alt: 'Gallery 2',
  },
  {
    src: 'https://scontent.fccu31-1.fna.fbcdn.net/v/t39.30808-6/642850619_1521216306671692_5002639138298108481_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=7b2446&_nc_ohc=WYLKnVuJkAUQ7kNvwHwSneU&_nc_oc=Adkjm4chVAHNlLn1P0MQFRtwj_WaOkraw6jBT55OYYxsrrJsvaTAk9ff6ySvj0iEyOw&_nc_zt=23&_nc_ht=scontent.fccu31-1.fna&_nc_gid=auKjMkDCIuDquyHuNiY-Mw&_nc_ss=8&oh=00_AfwFpQJuuOiNO-miwgu35Mmcpb698rPg-A2r_H_YVzD2dQ&oe=69AC9BB7',
    alt: 'Gallery 3',
  },
  {
    src: 'https://scontent.fccu31-1.fna.fbcdn.net/v/t39.30808-6/645593336_1521216166671706_3513689248125425783_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=7b2446&_nc_ohc=jZ4ZGZCe8sAQ7kNvwEAuuLu&_nc_oc=AdmH9xshKF5rnOPuJP9GdMtxD3DubIz7ntrLSVtbjWom8-bcKk1yfeduJG2s-mMXyCE&_nc_zt=23&_nc_ht=scontent.fccu31-1.fna&_nc_gid=1KJTykKlvUFaIVmWlqTEQA&_nc_ss=8&oh=00_AfxCHfEl4Ft1CVplnxCvFe3usf_-sXyLrnd7lrHNf-byog&oe=69ACAA2B',
    alt: 'Gallery 4',
  },
];

export default function Home() {
  return (
    <div className="pb-20">
      <Hero />
      {/* Transition Banner Image */}
      <div className="relative w-full overflow-hidden" style={{ height: '260px' }}>
        <img
          src="/images/our-service2.png"
          alt="Our Services"
          className="w-full h-full object-cover object-top"
        />
      </div>

      <div className="space-y-32">

        {/* Services Overview — overlaps the banner image above */}
        <AnimatedSection direction="up">
          <section className="w-full pt-12 pb-20 px-6 bg-white rounded-t-3xl shadow-lg relative z-10 -mt-24">
            {/* Section Header */}
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="w-8 h-px bg-primary" />
                <span className="text-secondary font-semibold text-sm tracking-widest uppercase" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  Our Services
                </span>
                <div className="w-8 h-px bg-primary" />
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold text-primary"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                <span className="border-b-4 border-secondary">W</span>hat We Offer
              </h2>
            </div>

            {/* Cards Grid */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {siteConfig.services.map((service, i) => (
                <AnimatedSection key={service.title} direction="up" delay={i * 120}>
                  <ServiceCard
                    title={service.title}
                    description={service.description}
                    image={service.image}
                  />
                </AnimatedSection>
              ))}
            </div>
          </section>
        </AnimatedSection>

        {/* Gallery Section */}
        <AnimatedSection direction="fade">
          <section className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-blue-600 font-medium tracking-widest uppercase text-sm mb-3">Our Gallery</h2>
              <h3 className="text-4xl md:text-5xl font-headline font-bold text-primary">Moments We've Crafted</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {GALLERY_IMAGES.map((img, i) => (
                <AnimatedSection key={img.alt} direction="up" delay={i * 100}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="rounded-2xl w-full h-56 object-cover hover:scale-105 transition-transform duration-300 shadow-md"
                  />
                </AnimatedSection>
              ))}
            </div>
          </section>
        </AnimatedSection>

        {/* About Preview */}
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden relative shadow-inner">
                  <img
                    src="https://scontent.fccu31-2.fna.fbcdn.net/v/t39.30808-6/602366270_1463500555776601_1983691143598948156_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=9IymFzAfAk4Q7kNvwFuhbei&_nc_oc=AdkPbsQ326q6puuCigNDKuLYfWSp-gjXx9Z38hB8kEdVto2BQ8nsANmwmV5nXN7rvXg&_nc_zt=23&_nc_ht=scontent.fccu31-2.fna&_nc_gid=tbRg5p6Rv3fmOiDrKdEkgg&_nc_ss=8&oh=00_AfzUvYMn2hhuQvv35ifhtZNalvDK1GOoYrdx8Ho-PU-9mA&oe=69AC9C4E"
                    alt="Catering Service Presentation"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-3xl text-white shadow-2xl hidden md:block">
                  <p className="text-4xl font-bold mb-1">15+</p>
                  <p className="text-sm font-light uppercase tracking-widest">Years of Craft</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={150}>
              <div>
                <h2 className="text-blue-600 font-medium tracking-widest uppercase text-sm mb-4">About Us</h2>
                <h3 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-6">Trusted By Numerous satisfied clients</h3>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {siteConfig.description}
                </p>
                <div className="space-y-4 mb-10">
                  {siteConfig.about.whyChooseUs.slice(0, 3).map((item, i) => (
                    <AnimatedSection key={item.title} direction="right" delay={i * 100 + 200}>
                      <div className="flex items-start space-x-3">
                        <CheckCircle2 className="text-secondary shrink-0 mt-1" size={24} />
                        <div>
                          <h4 className="font-bold text-primary">{item.title}</h4>
                          <p className="text-muted-foreground text-sm">{item.description}</p>
                        </div>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
                <Button asChild className="gradient-blue text-white rounded-full px-8 py-6">
                  <Link href="/about">Learn More About Us</Link>
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Testimonials — auto horizontal scroll */}
        <div className="!mt-0">
          <Testimonials />
        </div>

        {/* CTA Section */}
        <AnimatedSection direction="up">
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
        </AnimatedSection>

      </div>
    </div>
  );
}