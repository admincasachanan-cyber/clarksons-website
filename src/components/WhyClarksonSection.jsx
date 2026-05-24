import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShieldCheck, Wrench, Factory, Home, Truck, Users } from 'lucide-react';

const strengths = [
  { icon: ShieldCheck, title: 'Proven Record with Government MDAs' },
  { icon: Wrench, title: 'Full Civil, Structural & Electrical Capability' },
  { icon: Factory, title: 'Access to Major Asphalt Production Facilities' },
  { icon: Home, title: 'Smart City Development Experience' },
  { icon: Truck, title: 'Modern Heavy Equipment Fleet' },
  { icon: Users, title: 'Consortium Strength & Shared Resources' },
];

const stats = [
  { value: 250, suffix: '+', label: 'Projects Executed' },
  { value: 15, suffix: '+', label: 'Years of Experience' },
  { value: 35, suffix: '+', label: 'Active Clients' },
  { value: 500, suffix: '+', label: 'Skilled Personnel' },
];

function AnimatedCounter({ target, suffix, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span className="font-heading text-4xl md:text-5xl font-bold text-gold">
      {count}{suffix}
    </span>
  );
}

export default function WhyClarksonSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="why-clarksons" className="py-24 md:py-32 bg-espresso" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">
            Our Advantage
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-warm-white font-bold mb-4">
            Why Clarksons
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto" />
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="text-center"
            >
              <AnimatedCounter target={stat.value} suffix={stat.suffix} inView={inView} />
              <p className="font-body text-sand/70 text-sm mt-2 tracking-wide">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Strengths */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {strengths.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + 0.08 * i }}
              className="flex items-start gap-4 p-6 rounded-lg border border-walnut/20 hover:border-gold/30 transition-all duration-400"
            >
              <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                <item.icon className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h3 className="font-body text-warm-white font-semibold text-base mb-1">{item.title}</h3>
                <div className="w-8 h-0.5 bg-gold/30" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}