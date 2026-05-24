import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

function useCountUp(target, inView) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let n = 0;
    const step = target / 60;
    const t = setInterval(() => {
      n += step;
      if (n >= target) { setCount(target); clearInterval(t); }
      else setCount(Math.floor(n));
    }, 24);
    return () => clearInterval(t);
  }, [inView, target]);
  return count;
}

export default function Home() {
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);
  const p1 = useCountUp(250, statsVisible);
  const p2 = useCountUp(15, statsVisible);
  const p3 = useCountUp(35, statsVisible);
  const p4 = useCountUp(500, statsVisible);

  return (
    <>
      {/* HERO */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/1521a3400_WhatsAppImage2026-05-15at95119AM1.jpg"
            alt="Construction site"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-espresso/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-28">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="max-w-3xl">
            <motion.div initial={{ width: 0 }} animate={{ width: 80 }} transition={{ duration: 0.8, delay: 0.3 }} className="h-1 bg-gold mb-8" />
            <p className="text-gold font-body text-sm md:text-base tracking-[0.25em] uppercase mb-4 font-medium">Engineering & Contracting</p>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-warm-white font-bold leading-[1.1] mb-6">
              Building Infrastructure<br />
              <span className="text-gold">That Powers Growth.</span>
            </h1>
            <p className="font-body text-warm-white/70 text-base md:text-lg leading-relaxed max-w-xl mb-10">
              Clarksons Nig Ltd delivers engineering, construction, infrastructure, and smart city development projects across Nigeria and Africa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/services" className="group px-8 py-4 bg-gold text-espresso font-body font-semibold text-sm tracking-wide rounded-full flex items-center justify-center gap-3 hover:bg-gold/90 transition-all">
                Explore Our Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="px-8 py-4 border border-warm-white/30 text-warm-white font-body font-medium text-sm tracking-wide rounded-full hover:border-gold hover:text-gold transition-all">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <ChevronDown className="w-6 h-6 text-gold/60" />
        </motion.div>

      </section>

      {/* ABOUT STRIP */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Who We Are</p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-dark-oak font-bold mb-6 leading-tight">
              Engineering Excellence, <span className="text-gold">Delivered.</span>
            </h2>
            <div className="w-16 h-1 bg-gold mb-8" />
            <p className="font-body text-clay leading-relaxed mb-6 text-base md:text-lg">
              Clarksons Nig Ltd is a reputable Nigerian engineering and contracting company delivering civil engineering, structural works, water infrastructure, electrical installations, and general contracts across Nigeria and Africa.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-gold font-body font-semibold text-sm hover:gap-4 transition-all">
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-lg">
              <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/0eaf949eb_WhatsAppImage2026-05-15at95118AM.jpg" alt="Engineers on site" className="w-full h-[420px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-gold/30 rounded-lg -z-10" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 bg-rich-brown">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">What We Do</p>
            <h2 className="font-heading text-3xl md:text-5xl text-warm-white font-bold mb-4">Our Services</h2>
            <div className="w-16 h-1 bg-gold mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Civil Engineering Works', desc: 'Roads, drainage, earthworks, and public infrastructure to Federal and State standards.' },
              { title: 'Structural Works', desc: 'Concrete and steel engineering for residential, commercial, and institutional projects.' },
              { title: 'Water Works', desc: 'Water treatment, supply, and distribution from design to commissioning.' },
              { title: 'Electrical Works', desc: 'Power installation and electrical engineering at every scale.' },
              { title: 'General Contracts & Supplies', desc: 'Procurement and contract execution for public and private sector clients.' },
              { title: 'Smart City Real Estate', desc: 'Luxury smart homes and premium commercial developments across Africa.' },
            ].map((s, i) => (
              <Link key={s.title} to="/services" className="group bg-espresso/60 border border-walnut/20 rounded-lg p-8 hover:border-gold/40 transition-all duration-500 hover:-translate-y-1 relative overflow-hidden">
                <h3 className="font-heading text-xl text-warm-white font-semibold mb-3">{s.title}</h3>
                <p className="font-body text-sand/70 text-sm leading-relaxed">{s.desc}</p>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-lg" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} className="py-20 bg-espresso">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[{ n: p1, s: '+', l: 'Projects Executed' }, { n: p2, s: '+', l: 'Years of Experience' }, { n: p3, s: '+', l: 'Active Clients' }, { n: p4, s: '+', l: 'Skilled Personnel' }].map((s, i) => (
            <div key={i}>
              <div className="font-heading text-4xl md:text-5xl font-bold text-gold">{s.n}{s.s}</div>
              <p className="font-body text-sand/70 text-sm mt-2 tracking-wide">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS TEASER */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Our Portfolio</p>
              <h2 className="font-heading text-3xl md:text-5xl text-dark-oak font-bold">Projects & Operations</h2>
              <div className="w-16 h-1 bg-gold mt-4" />
            </div>
            <Link to="/projects" className="hidden md:flex items-center gap-2 text-gold font-body font-semibold text-sm hover:gap-4 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/27e62056d_WhatsAppImage2026-05-15at95117AM.jpg', cat: 'Civil Engineering', title: 'Road Construction' },
              { img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/9ce6620a2_WhatsAppImage2026-05-15at95124AM.jpg', cat: 'Structural Works', title: 'Structural Works' },
              { img: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/1cdece46d_WhatsAppImage2026-05-15at95125AM1.jpg', cat: 'Civil Engineering', title: 'Infrastructure Development' },
            ].map((p) => (
              <Link key={p.title} to="/projects" className="group relative overflow-hidden rounded-lg">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-gold font-body text-xs tracking-[0.2em] uppercase font-semibold">{p.cat}</span>
                  <h3 className="font-heading text-xl text-warm-white font-semibold mt-1">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 md:hidden text-center">
            <Link to="/projects" className="inline-flex items-center gap-2 text-gold font-body font-semibold text-sm">View All <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden" style={{ minHeight: '360px' }}>
        <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/860f8ac4d_WhatsAppImage2026-05-15at95119AM.jpg" alt="Equipment" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-espresso/80" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center py-24 px-6">
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-4 font-semibold">Let's Build Together</p>
          <h2 className="font-heading text-3xl md:text-5xl text-warm-white font-bold mb-8 max-w-2xl leading-tight">
            Ready to Start Your Project?
          </h2>
          <Link to="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-espresso font-body font-semibold text-sm rounded-full hover:bg-gold/90 transition-all">
            Get In Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}