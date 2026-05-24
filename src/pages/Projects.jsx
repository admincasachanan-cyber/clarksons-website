import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const categories = ['All', 'Civil', 'Structural', 'Water', 'Electrical', 'Smart City'];
const projects = [
  { cat: 'Civil', title: 'Highway Rehabilitation', sub: 'Federal Roads, Nigeria', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/27e62056d_WhatsAppImage2026-05-15at95117AM.jpg' },
  { cat: 'Structural', title: 'Bridge Construction', sub: 'Cross River State', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/9ce6620a2_WhatsAppImage2026-05-15at95124AM.jpg' },
  { cat: 'Water', title: 'Water Treatment Plant', sub: 'Abuja, FCT', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/38056339d_WhatsAppImage2026-05-15at95122AM1.jpg' },
  { cat: 'Electrical', title: 'Rural Electrification', sub: 'Anambra State', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/ca4458e23_WhatsAppImage2026-05-15at95120AM3.jpg' },
  { cat: 'Smart City', title: 'Luxury Estate Phase 1', sub: 'Lekki, Lagos', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/1cdece46d_WhatsAppImage2026-05-15at95125AM1.jpg' },
  { cat: 'Civil', title: 'Drainage System', sub: 'Port Harcourt, Rivers', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/a43585ab5_WhatsAppImage2026-05-15at95121AM.jpg' },
  { cat: 'Structural', title: 'Institutional Complex', sub: 'University of Abuja', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/8431e58b6_WhatsAppImage2026-05-15at95123AM1.jpg' },
  { cat: 'Smart City', title: 'Smart City Phase 2', sub: 'Abuja, FCT', img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/976a859de_WhatsAppImage2026-05-15at95125AM.jpg' },
];

export default function Projects() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter(p => p.cat === active);

  return (
    <>
      <section className="relative overflow-hidden" style={{ minHeight: '460px' }}>
        <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/4bb7fcb8f_WhatsAppImage2026-05-15at95120AM1.jpg" alt="Projects" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-espresso/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-16 flex flex-col justify-end">
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Our Portfolio</p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-warm-white leading-tight">Projects & Operations</h1>
          <div className="w-16 h-1 bg-gold mt-4" />
        </div>
      </section>

      <section className="bg-rich-brown border-b border-walnut/20">
        <div className="max-w-7xl mx-auto px-6 flex gap-2 py-4 overflow-x-auto">
          {categories.map(c => (
            <button key={c} onClick={() => setActive(c)}
              className={`px-5 py-2 font-body text-sm font-medium rounded transition-all whitespace-nowrap ${active === c ? 'bg-gold text-espresso' : 'text-sand/70 hover:text-warm-white'}`}>
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="py-16 bg-rich-brown">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <div key={p.title} className="group relative overflow-hidden rounded-lg" style={{ minHeight: '260px' }}>
                <img src={p.img} alt={p.title} className="w-full h-full object-cover absolute inset-0 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-gold font-body text-xs tracking-[0.2em] uppercase font-semibold">{p.cat}</span>
                  <h3 className="font-heading text-base text-warm-white font-semibold mt-1">{p.title}</h3>
                  <p className="font-body text-sand/60 text-xs mt-1">{p.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-espresso">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-heading text-2xl md:text-3xl text-warm-white font-bold">Start Your Project Today.</h2>
          <Link to="/contact" className="flex items-center gap-3 px-8 py-4 bg-gold text-espresso font-body font-semibold text-sm rounded-full hover:bg-gold/90 transition-all shrink-0">
            Get In Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}