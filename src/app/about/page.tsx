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
              src="https://scontent.fccu31-2.fna.fbcdn.net/v/t39.30808-6/602366270_1463500555776601_1983691143598948156_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=9IymFzAfAk4Q7kNvwFuhbei&_nc_oc=AdkPbsQ326q6puuCigNDKuLYfWSp-gjXx9Z38hB8kEdVto2BQ8nsANmwmV5nXN7rvXg&_nc_zt=23&_nc_ht=scontent.fccu31-2.fna&_nc_gid=tbRg5p6Rv3fmOiDrKdEkgg&_nc_ss=8&oh=00_AfzUvYMn2hhuQvv35ifhtZNalvDK1GOoYrdx8Ho-PU-9mA&oe=69AC9C4E" 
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
          <img src="https://scontent.fccu31-2.fna.fbcdn.net/v/t39.30808-6/624519404_1496246125835377_6285961954643515166_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_ohc=AJL-anIjTFQQ7kNvwEjWGJ6&_nc_oc=Adm5op0UknqfHNRHLhx5NxG4IUWI5o6e9ToboF0PMW-NuuOYYpDDkVUTQU7HhKVblH4&_nc_zt=23&_nc_ht=scontent.fccu31-2.fna&_nc_gid=r5hvzc7Sr7zCUYCnsE-vjg&_nc_ss=8&oh=00_AfxHxwZ61jLoJR2fKEXy63mLj8qM6zHNmMZYHQhtOjaaJQ&oe=69AC8EAB" alt="Gallery" className="rounded-2xl w-full h-48 object-cover" data-ai-hint="buffet food" />
          <img src="https://scontent.fccu31-1.fna.fbcdn.net/v/t39.30808-6/642791880_1521215980005058_3364887809892279679_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=7b2446&_nc_ohc=kcz_rj_to3EQ7kNvwFJuAgU&_nc_oc=AdkvSN8IDsMqbA8FiTi_4oOgnwvNQUS8HYw9pWA_iNu2tqmC017ygZHI_SU7XtIjnvU&_nc_zt=23&_nc_ht=scontent.fccu31-1.fna&_nc_gid=REf6vRLyc9brjoTLFRON8w&_nc_ss=8&oh=00_AfwIR7MGM4HZorm83WejIOXaVvtESzLU2SfNd0P9E5f8ng&oe=69ACA4F9" alt="Gallery" className="rounded-2xl w-full h-48 object-cover" data-ai-hint="dessert table" />
          <img src="https://scontent.fccu31-1.fna.fbcdn.net/v/t39.30808-6/642850619_1521216306671692_5002639138298108481_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=7b2446&_nc_ohc=WYLKnVuJkAUQ7kNvwHwSneU&_nc_oc=Adkjm4chVAHNlLn1P0MQFRtwj_WaOkraw6jBT55OYYxsrrJsvaTAk9ff6ySvj0iEyOw&_nc_zt=23&_nc_ht=scontent.fccu31-1.fna&_nc_gid=auKjMkDCIuDquyHuNiY-Mw&_nc_ss=8&oh=00_AfwFpQJuuOiNO-miwgu35Mmcpb698rPg-A2r_H_YVzD2dQ&oe=69AC9BB7" alt="Gallery" className="rounded-2xl w-full h-48 object-cover" data-ai-hint="party drinks" />
          <img src="https://scontent.fccu31-1.fna.fbcdn.net/v/t39.30808-6/645593336_1521216166671706_3513689248125425783_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=7b2446&_nc_ohc=jZ4ZGZCe8sAQ7kNvwEAuuLu&_nc_oc=AdmH9xshKF5rnOPuJP9GdMtxD3DubIz7ntrLSVtbjWom8-bcKk1yfeduJG2s-mMXyCE&_nc_zt=23&_nc_ht=scontent.fccu31-1.fna&_nc_gid=1KJTykKlvUFaIVmWlqTEQA&_nc_ss=8&oh=00_AfxCHfEl4Ft1CVplnxCvFe3usf_-sXyLrnd7lrHNf-byog&oe=69ACAA2B" alt="Gallery" className="rounded-2xl w-full h-48 object-cover" data-ai-hint="wedding cake" />
        </div>
      </section>
    </div>
  );
}