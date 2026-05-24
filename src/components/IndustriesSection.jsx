import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Landmark, Building2, GraduationCap, Heart, HardHat, Factory, Globe } from 'lucide-react';

const industries = [
  { icon: Landmark, label: 'Federal & State Government Bodies' },
  { icon: Building2, label: 'Ministries, Departments & Agencies' },
  { icon: GraduationCap, label: 'Public Universities' },
  { icon: Heart, label: 'Healthcare Facilities' },
  { icon: HardHat, label: 'Private Developers' },
  { icon: Factory, label: 'Energy & Industrial Clients' },
  { icon: Globe, label: 'International Clients' },
];

export default function IndustriesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="industries" className="py-24 md:py-32 bg-warm-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">
            Who We Serve
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-dark-oak font-bold mb-4">
            Industries & Clients
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-6" />
          <p className="font-body text-clay max-w-2xl mx-auto text-base md:text-lg">
            We execute projects for government agencies, institutions, and private sector clients who demand technical excellence and reliable delivery.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {industries.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.08 * i }}
              className="group flex flex-col items-center text-center p-6 rounded-lg border border-sand/60 bg-warm-white hover:border-gold/40 hover:shadow-lg transition-all duration-400"
            >
              <div className="w-16 h-16 rounded-full bg-espresso/5 flex items-center justify-center mb-4 group-hover:bg-gold/10 transition-colors duration-400">
                <item.icon className="w-7 h-7 text-walnut group-hover:text-gold transition-colors duration-400" />
              </div>
              <p className="font-body text-sm font-medium text-dark-oak">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}