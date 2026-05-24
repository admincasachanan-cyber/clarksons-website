import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, MapPin, Truck, Factory } from 'lucide-react';

const highlights = [
  { icon: Building2, label: 'Government Project Experience' },
  { icon: MapPin, label: 'Smart City Development' },
  { icon: Truck, label: 'Full Heavy Equipment Fleet' },
  { icon: Factory, label: 'Access to Major Asphalt Plant' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 md:py-32 bg-warm-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">
              Who We Are
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-dark-oak font-bold mb-6 leading-tight">
              Engineering Excellence,{' '}
              <span className="text-gold">Delivered.</span>
            </h2>

            <div className="w-16 h-1 bg-gold mb-8" />

            <p className="font-body text-clay leading-relaxed mb-6 text-base md:text-lg">
              Clarksons Nig Ltd is a reputable Nigerian engineering and contracting company delivering civil engineering, structural works, water infrastructure, electrical installations, and general contracts across Nigeria and Africa.
            </p>
            <p className="font-body text-clay leading-relaxed mb-10 text-base md:text-lg">
              The company serves government agencies, institutions, and private sector clients with a reputation built on technical reliability, disciplined execution, and quality delivery.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-sand/40"
                >
                  <div className="w-10 h-10 rounded bg-gold/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="font-body text-sm text-dark-oak font-medium">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-lg">
              <img
                src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/4101ef799_generated_6c74e02f.png"
                alt="Engineers reviewing blueprints on site"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 to-transparent" />
            </div>
            {/* Accent */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-gold/30 rounded-lg -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-gold/10 rounded-lg -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}