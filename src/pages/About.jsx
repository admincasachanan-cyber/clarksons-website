import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, MapPin, Truck, Factory } from 'lucide-react';

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden" style={{ minHeight: '460px' }}>
        <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/4bb7fcb8f_WhatsAppImage2026-05-15at95120AM1.jpg" alt="About" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-espresso/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-16 flex flex-col justify-end h-full">
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Who We Are</p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-warm-white leading-tight">About Us</h1>
          <div className="w-16 h-1 bg-gold mt-4" />
        </div>
      </section>

      {/* MAIN */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Our Story</p>
            <h2 className="font-heading text-3xl md:text-4xl text-dark-oak font-bold mb-6">Engineering Excellence, <span className="text-gold">Delivered.</span></h2>
            <div className="w-16 h-1 bg-gold mb-8" />
            <p className="font-body text-clay leading-relaxed mb-6">Clarksons Nig Ltd is a reputable Nigerian engineering and contracting company delivering civil engineering, structural works, water infrastructure, electrical installations, and general contracts across Nigeria and Africa.</p>
            <p className="font-body text-clay leading-relaxed">The company serves government agencies, institutions, and private sector clients with a reputation built on technical reliability, disciplined execution, and quality delivery.</p>
          </div>
          <div className="relative">
            <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/1521a3400_WhatsAppImage2026-05-15at95119AM1.jpg" alt="Construction" className="w-full h-[460px] object-cover rounded-lg" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-gold/30 rounded-lg -z-10" />
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-20 bg-rich-brown">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Building2, label: 'Government Project Experience', desc: 'Proven track record with Federal and State MDAs.' },
              { icon: MapPin, label: 'Smart City Development', desc: 'Luxury residential and commercial urban projects.' },
              { icon: Truck, label: 'Full Heavy Equipment Fleet', desc: 'Modern equipment for large-scale civil works.' },
              { icon: Factory, label: 'Asphalt Plant Access', desc: 'Direct access to major asphalt production facility.' },
            ].map((h) => (
              <div key={h.label} className="bg-espresso/60 border border-walnut/20 rounded-lg p-6">
                <div className="w-12 h-12 rounded bg-gold/10 flex items-center justify-center mb-4">
                  <h.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-body text-warm-white font-semibold text-sm mb-2">{h.label}</h3>
                <p className="font-body text-sand/60 text-xs leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO STRIP */}
      <section className="grid grid-cols-3 h-[300px] md:h-[420px]">
        {[
          'https://media.base44.com/images/public/69facd10585b7afc6806b12f/0eaf949eb_WhatsAppImage2026-05-15at95118AM.jpg',
          'https://media.base44.com/images/public/69facd10585b7afc6806b12f/860f8ac4d_WhatsAppImage2026-05-15at95119AM.jpg',
          'https://media.base44.com/images/public/69facd10585b7afc6806b12f/9ce6620a2_WhatsAppImage2026-05-15at95124AM.jpg',
        ].map((src, i) => (
          <div key={i} className="relative overflow-hidden">
            <img src={src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-espresso/30" />
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="py-16 bg-espresso">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-heading text-2xl md:text-3xl text-warm-white font-bold">Ready to Discuss Your Project?</h2>
          <Link to="/contact" className="flex items-center gap-3 px-8 py-4 bg-gold text-espresso font-body font-semibold text-sm rounded-full hover:bg-gold/90 transition-all shrink-0">
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}