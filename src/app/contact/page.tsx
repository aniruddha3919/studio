"use client";

import { siteConfig } from '@/config/siteConfig';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Phone, Mail, Instagram, MapPin, Send, MessageCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ContactPage() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inquiry Sent!",
      description: "Thank you for reaching out. We'll get back to you shortly.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="pt-32 pb-20 space-y-24">
      <section className="max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary mb-6">Let&apos;s Talk Food</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Planning an event? We&apos;re here to help you create a menu that your guests will rave about.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info & Info Cards */}
          <div className="space-y-8">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-3xl font-headline font-bold text-primary mb-8">Get In Touch</h2>
              <div className="space-y-8">
                <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-light text-muted-foreground uppercase tracking-widest">Call Us</p>
                    <p className="text-lg font-bold text-primary">{siteConfig.contact.phone}</p>
                  </div>
                </a>

                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-light text-muted-foreground uppercase tracking-widest">Email Us</p>
                    <p className="text-lg font-bold text-primary">{siteConfig.contact.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-light text-muted-foreground uppercase tracking-widest">Find Us</p>
                    <p className="text-lg font-bold text-primary">{siteConfig.contact.location}</p>
                  </div>
                </div>

                <a href={`https://instagram.com/${siteConfig.contact.instagram}`} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <Instagram size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-light text-muted-foreground uppercase tracking-widest">Follow Us</p>
                    <p className="text-lg font-bold text-primary">@{siteConfig.contact.instagram}</p>
                  </div>
                </a>
              </div>

              <div className="mt-12 pt-10 border-t border-slate-100">
                <Button asChild size="lg" className="w-full bg-[#25D366] hover:bg-[#20bd5c] text-white rounded-2xl py-8">
                  <a href={`https://wa.me/${siteConfig.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                    <MessageCircle size={24} />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            <div className="h-[300px] rounded-3xl overflow-hidden shadow-md border-4 border-white">
              <iframe
                src={siteConfig.contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-primary/5 p-10 md:p-16 rounded-3xl">
            <h2 className="text-3xl font-headline font-bold text-primary mb-2">Book a Consultation</h2>
            <p className="text-muted-foreground mb-10">Tell us about your event and we&apos;ll create the perfect menu.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-primary font-bold">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required className="rounded-xl border-slate-200 focus:ring-primary h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-primary font-bold">Phone Number</Label>
                  <Input id="phone" placeholder="+91 XXXX XXXX XX" required className="rounded-xl border-slate-200 focus:ring-primary h-12" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="event" className="text-primary font-bold">Event Type</Label>
                <Input id="event" placeholder="Wedding, Birthday, Corporate..." required className="rounded-xl border-slate-200 focus:ring-primary h-12" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-primary font-bold">Your Message</Label>
                <Textarea id="message" placeholder="Tell us about guest count, date, and food preferences..." className="min-h-[150px] rounded-xl border-slate-200 focus:ring-primary p-4" required />
              </div>

              <Button type="submit" className="w-full gradient-blue text-white rounded-2xl py-8 text-lg font-bold group">
                <span className="flex items-center gap-3">
                  Send Inquiry
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}