import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HardHat, Building, Droplets, Zap, Package, Home } from 'lucide-react';

const services = [
  {
    icon: HardHat,
    title: 'Civil Engineering Works',
    description: 'Roads, drainage systems, earthworks, and public infrastructure projects executed to Federal and State standards.',
  },
  {
    icon: Building,
    title: 'Structural Works',
    description: 'Concrete and steel structural engineering for residential, commercial, and institutional projects.',
  },
  {
    icon: Droplets,
    title: 'Water Works',
    description: 'Water treatment, supply, and distribution infrastructure from design to commissioning.',
  },
  {
    icon: Zap,
    title: 'Electrical Works',
    description: 'Power installation, electrification projects, and electrical engineering solutions at every scale.',
  },
  {
    icon: Package,
    title: 'General Contracts & Supplies',
    description: 'Procurement, supply chain management, and contract execution for public and private sector clients.',
  },
  {
    icon: Home,
    title: 'Smart City Real Estate',
    description: 'Luxury smart homes and premium commercial developments across Nigeria and Africa.',
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="py-24 md:py-32 bg-rich-brown" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">
            What We Do
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-warm-white font-bold mb-4">
            Our Services
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-6" />
          <p className="font-body text-sand/80 max-w-2xl mx-auto text-base md:text-lg">
            We deliver comprehensive engineering and contracting solutions across every phase of infrastructure development.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="group relative bg-espresso/60 border border-walnut/20 rounded-lg p-8 hover:border-gold/40 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors duration-500">
                <service.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-heading text-xl text-warm-white font-semibold mb-3">
                {service.title}
              </h3>
              <p className="font-body text-sand/70 text-sm leading-relaxed">
                {service.description}
              </p>
              {/* Hover accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-lg" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}