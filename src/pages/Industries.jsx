import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Landmark, Building2, GraduationCap, Heart, HardHat, Factory, Globe } from 'lucide-react';

const industries = [
  { icon: Landmark, label: 'Federal & State Government Bodies', desc: 'Ministries, departments, and agencies at the federal and state level across Nigeria.' },
  { icon: Building2, label: 'MDAs & Parastatals', desc: 'Government agencies, parastatals, and regulatory bodies requiring civil and electrical works.' },
  { icon: GraduationCap, label: 'Educational Institutions', desc: 'Public universities, polytechnics, and research facilities requiring infrastructure development.' },
  { icon: Heart, label: 'Healthcare Facilities', desc: 'Hospitals, clinics, and healthcare complexes requiring structural, electrical, and water infrastructure.' },
  { icon: HardHat, label: 'Private Developers', desc: 'Real estate developers seeking trusted contractors for residential and commercial projects.' },
  { icon: Factory, label: 'Energy & Industrial Clients', desc: 'Energy sector clients and industrial facilities requiring specialized engineering solutions.' },
  { icon: Globe, label: 'International Clients', desc: 'International organizations, NGOs, and multinationals operating infrastructure programs in Africa.' },
];

export default function Industries() {
  return (
    <>
      <section className="relative overflow-hidden" style={{ minHeight: '460px' }}>
        <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/1521a3400_WhatsAppImage2026-05-15at95119AM1.jpg" alt="Industries" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-espresso/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-16 flex flex-col justify-end">
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Who We Serve</p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-warm-white leading-tight">Industries & Clients</h1>
          <div className="w-16 h-1 bg-gold mt-4" />
        </div>
      </section>

      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-body text-clay max-w-2xl mb-16 text-base leading-relaxed">
            We execute projects for government agencies, institutions, and private sector clients who demand technical excellence and reliable delivery.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((item) => (
              <div key={item.label} className="group flex flex-col p-8 rounded-lg border border-sand/60 bg-warm-white hover:border-gold/40 hover:shadow-lg transition-all duration-400">
                <div className="w-14 h-14 rounded-full bg-espresso/5 flex items-center justify-center mb-5 group-hover:bg-gold/10 transition-colors">
                  <item.icon className="w-7 h-7 text-walnut group-hover:text-gold transition-colors" />
                </div>
                <h3 className="font-body text-dark-oak font-semibold text-base mb-3">{item.label}</h3>
                <p className="font-body text-clay text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-espresso">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-heading text-2xl md:text-3xl text-warm-white font-bold">Your Sector. Our Expertise.</h2>
          <Link to="/contact" className="flex items-center gap-3 px-8 py-4 bg-gold text-espresso font-body font-semibold text-sm rounded-full hover:bg-gold/90 transition-all shrink-0">
            Get In Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}