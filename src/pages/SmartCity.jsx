import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SmartCity() {
  return (
    <>
      <section className="relative overflow-hidden" style={{ minHeight: '460px' }}>
        <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/9c9e13ac9_WhatsAppImage2026-05-15at95126AM.jpeg" alt="Smart City" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-espresso/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-16 flex flex-col justify-end">
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Premium Development</p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-warm-white leading-tight">Smart City Development</h1>
          <div className="w-16 h-1 bg-gold mt-4" />
        </div>
      </section>

      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Our Vision</p>
            <h2 className="font-heading text-3xl md:text-4xl text-dark-oak font-bold mb-6">Redefining Urban Living in Africa</h2>
            <div className="w-16 h-1 bg-gold mb-8" />
            <p className="font-body text-clay leading-relaxed mb-6">Our smart city developments combine luxury real estate with intelligent infrastructure — creating communities designed for modern Nigerian life and beyond.</p>
            <p className="font-body text-clay leading-relaxed mb-8">From luxury residential estates to integrated commercial hubs, we develop projects that set new standards for quality and livability across Africa.</p>
            <ul className="space-y-4">
              {['Luxury residential estates', 'Commercial developments', 'Smart infrastructure integration', 'Modern urban planning'].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-gold shrink-0" />
                  <span className="font-body text-dark-oak text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-rows-2 gap-4 h-[500px]">
            <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/cdd7a1f10_WhatsAppImage2026-05-15at95123AM2.jpg" alt="Construction team" className="w-full h-full object-cover rounded-lg" />
            <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/1cdece46d_WhatsAppImage2026-05-15at95125AM1.jpg" alt="Development" className="w-full h-full object-cover rounded-lg" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-rich-brown">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Luxury Estates', desc: 'Premium gated residential communities with full amenities.' },
            { title: 'Smart Infrastructure', desc: 'Integrated technology in roads, utilities, and connectivity.' },
            { title: 'Commercial Hubs', desc: 'Mixed-use developments for business and retail.' },
            { title: 'Urban Planning', desc: 'Comprehensive master planning for sustainable communities.' },
          ].map((f) => (
            <div key={f.title} className="bg-espresso/60 border border-walnut/20 rounded-lg p-6 hover:border-gold/40 transition-all">
              <div className="w-8 h-1 bg-gold mb-5" />
              <h3 className="font-body text-warm-white font-semibold text-sm mb-3">{f.title}</h3>
              <p className="font-body text-sand/60 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-espresso">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-heading text-2xl md:text-3xl text-warm-white font-bold">Inquire About Our Developments</h2>
          <Link to="/contact" className="flex items-center gap-3 px-8 py-4 bg-gold text-espresso font-body font-semibold text-sm rounded-full hover:bg-gold/90 transition-all shrink-0">
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}