import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HardHat, Building, Droplets, Zap, Package, Home } from 'lucide-react';

const services = [
  { icon: HardHat, title: 'Civil Engineering Works', desc: 'Roads, drainage systems, earthworks, and public infrastructure projects executed to Federal and State standards. We handle projects from design through commissioning.', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/27e62056d_WhatsAppImage2026-05-15at95117AM.jpg' },
  { icon: Building, title: 'Structural Works', desc: 'Concrete and steel structural engineering for residential, commercial, and institutional projects. From foundations to complex superstructures.', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/9ce6620a2_WhatsAppImage2026-05-15at95124AM.jpg' },
  { icon: Droplets, title: 'Water Works', desc: 'Water treatment, supply, and distribution infrastructure. Full design-build-commissioning capability for public and private water systems.', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/38056339d_WhatsAppImage2026-05-15at95122AM1.jpg' },
  { icon: Zap, title: 'Electrical Works', desc: 'Power installation, electrification projects, and electrical engineering solutions. From rural electrification to institutional power systems.', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/860f8ac4d_WhatsAppImage2026-05-15at95119AM.jpg' },
  { icon: Package, title: 'General Contracts & Supplies', desc: 'Procurement, supply chain management, and contract execution for public and private sector clients. Efficient delivery at scale.', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/4a6762910_WhatsAppImage2026-05-15at95120AM2.jpg' },
  { icon: Home, title: 'Smart City Real Estate', desc: 'Luxury smart homes and premium commercial developments. Integrated urban planning and smart infrastructure for modern living.', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/1cdece46d_WhatsAppImage2026-05-15at95125AM1.jpg' },
];

export default function Services() {
  return (
    <>
      <section className="relative overflow-hidden" style={{ minHeight: '460px' }}>
        <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/357dca888_WhatsAppImage2026-05-15at95118AM2.jpg" alt="Services" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-espresso/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-16 flex flex-col justify-end">
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">What We Do</p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-warm-white leading-tight">Our Services</h1>
          <div className="w-16 h-1 bg-gold mt-4" />
        </div>
      </section>

      <section className="py-24 bg-rich-brown">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.title} className="group bg-espresso/60 border border-walnut/20 rounded-lg overflow-hidden hover:border-gold/40 transition-all duration-500 hover:-translate-y-1">
                <div className="h-48 overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <div className="w-12 h-12 rounded bg-gold/10 flex items-center justify-center mb-5">
                    <s.icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-heading text-xl text-warm-white font-semibold mb-3">{s.title}</h3>
                  <p className="font-body text-sand/70 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-espresso">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-heading text-2xl md:text-3xl text-warm-white font-bold">Discuss Your Project With Us</h2>
          <Link to="/contact" className="flex items-center gap-3 px-8 py-4 bg-gold text-espresso font-body font-semibold text-sm rounded-full hover:bg-gold/90 transition-all shrink-0">
            Get In Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}