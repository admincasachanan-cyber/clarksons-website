import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Factory, Truck, ClipboardCheck, Settings } from 'lucide-react';

const equipment = [
  { title: 'Asphalt Plant', desc: 'Direct access to one of Nigeria\'s major asphalt production facilities on the Aba–Owerri–PH Expressway. High-volume output for federal and state road projects.' },
  { title: 'Excavators', desc: 'Fleet of modern hydraulic excavators for earthworks, trenching, demolition, and site preparation. Multiple tonnage classes available.' },
  { title: 'Motor Graders', desc: 'Precision graders for road sub-base preparation, levelling, and surface finishing on highway and access road projects.' },
  { title: 'Vibratory Rollers', desc: 'Smooth drum and padfoot rollers for compaction of asphalt, soil, and granular materials across all project types.' },
  { title: 'Asphalt Pavers', desc: 'Tracked and wheeled pavers for precision asphalt laying on road rehabilitation and new construction projects.' },
  { title: 'Heavy Trucks', desc: 'Fleet of articulated dump trucks, tipper trucks, and low-loaders for material haulage and equipment transport.' },
  { title: 'Cranes & Lifting', desc: 'Mobile and crawler cranes for structural erection, bridge construction, and heavy lifting operations.' },
  { title: 'Concrete Equipment', desc: 'Batching plants, transit mixers, concrete pumps, and vibrators for all structural and civil concrete works.' },
];

export default function Equipment() {
  return (
    <>
      <section className="relative overflow-hidden" style={{ minHeight: '460px' }}>
        <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/5df39609f_WhatsAppImage2026-05-15at95118AM1.jpg" alt="Equipment" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-espresso/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-16 flex flex-col justify-end">
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Our Capacity</p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-warm-white leading-tight">Equipment & Capacity</h1>
          <div className="w-16 h-1 bg-gold mt-4" />
        </div>
      </section>

      <section className="py-16 bg-espresso">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 gap-8 text-center">
          {[{ n: '100+', l: 'Equipment Units' }, { n: '8', l: 'Equipment Categories' }, { n: '24/7', l: 'Mobilization Ready' }].map((s, i) => (
            <div key={i}>
              <div className="font-heading text-3xl md:text-5xl font-bold text-gold">{s.n}</div>
              <p className="font-body text-sand/70 text-sm mt-2">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Our Fleet</p>
            <h2 className="font-heading text-3xl md:text-4xl text-dark-oak font-bold">Equipment Categories</h2>
            <div className="w-16 h-1 bg-gold mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {equipment.map((e, i) => (
              <div key={e.title} className="flex gap-5 p-6 rounded-lg border border-sand/60 hover:border-gold/40 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-lg bg-espresso/5 flex items-center justify-center shrink-0 mt-1">
                  {i === 0 ? <Factory className="w-6 h-6 text-gold" /> : i === 5 || i === 4 ? <Truck className="w-6 h-6 text-gold" /> : i === 6 ? <ClipboardCheck className="w-6 h-6 text-gold" /> : <Settings className="w-6 h-6 text-gold" />}
                </div>
                <div>
                  <h3 className="font-body text-dark-oak font-semibold text-base mb-2">{e.title}</h3>
                  <p className="font-body text-clay text-sm leading-relaxed">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden" style={{ minHeight: '360px' }}>
        <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/68cf14246_WhatsAppImage2026-05-15at95122AM.jpg" alt="Heavy machinery" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-espresso/75" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-heading text-2xl md:text-4xl text-warm-white font-bold max-w-xl">Built for Scale. Ready to Deploy.</h2>
          <Link to="/contact" className="flex items-center gap-3 px-8 py-4 bg-gold text-espresso font-body font-semibold text-sm rounded-full hover:bg-gold/90 transition-all shrink-0">
            Mobilize Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}