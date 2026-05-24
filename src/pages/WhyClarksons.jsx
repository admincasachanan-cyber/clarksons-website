import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Wrench, Factory, Home, Truck, Users } from 'lucide-react';

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!started) return;
    let n = 0;
    const step = target / 60;
    const t = setInterval(() => { n += step; if (n >= target) { setCount(target); clearInterval(t); } else setCount(Math.floor(n)); }, 24);
    return () => clearInterval(t);
  }, [started, target]);
  return <span ref={ref} className="font-heading text-4xl md:text-5xl font-bold text-gold">{count}{suffix}</span>;
}

const strengths = [
  { icon: ShieldCheck, title: 'Proven Record with Government MDAs', desc: 'Federal and State government contracts across Nigeria.' },
  { icon: Wrench, title: 'Full Civil, Structural & Electrical Capability', desc: 'All core disciplines under one roof.' },
  { icon: Factory, title: 'Access to Major Asphalt Production Facilities', desc: 'Direct access on the Aba–Owerri–PH Expressway.' },
  { icon: Home, title: 'Smart City Development Experience', desc: 'Luxury residential and commercial urban projects.' },
  { icon: Truck, title: 'Modern Heavy Equipment Fleet', desc: 'Excavators, graders, rollers, pavers — maintained in-house.' },
  { icon: Users, title: 'Consortium Strength & Shared Resources', desc: 'Strategic partnerships for larger contract capacity.' },
];

export default function WhyClarksons() {
  return (
    <>
      <section className="relative overflow-hidden" style={{ minHeight: '460px' }}>
        <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/860f8ac4d_WhatsAppImage2026-05-15at95119AM.jpg" alt="Why Clarksons" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-espresso/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-16 flex flex-col justify-end">
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Our Advantage</p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-warm-white leading-tight">Why Clarksons</h1>
          <div className="w-16 h-1 bg-gold mt-4" />
        </div>
      </section>

      <section className="py-20 bg-espresso">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[{ t: 250, s: '+', l: 'Projects Executed' }, { t: 15, s: '+', l: 'Years Experience' }, { t: 35, s: '+', l: 'Active Clients' }, { t: 500, s: '+', l: 'Skilled Personnel' }].map((s, i) => (
            <div key={i}>
              <Counter target={s.t} suffix={s.s} />
              <p className="font-body text-sand/70 text-sm mt-2 tracking-wide">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Our Strengths</p>
            <h2 className="font-heading text-3xl md:text-4xl text-dark-oak font-bold">What Sets Us Apart</h2>
            <div className="w-16 h-1 bg-gold mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {strengths.map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-6 rounded-lg border border-sand/60 hover:border-gold/40 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-lg bg-espresso/5 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-body text-dark-oak font-semibold text-base mb-2">{item.title}</h3>
                  <p className="font-body text-clay text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-rich-brown">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-heading text-2xl md:text-3xl text-warm-white font-bold">Build With Confidence.</h2>
          <Link to="/contact" className="flex items-center gap-3 px-8 py-4 bg-gold text-espresso font-body font-semibold text-sm rounded-full hover:bg-gold/90 transition-all shrink-0">
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}