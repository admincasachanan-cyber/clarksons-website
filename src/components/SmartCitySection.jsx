import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function SmartCitySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="smart-city" className="py-24 md:py-32 bg-rich-brown" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="overflow-hidden rounded-lg">
              <img
                src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/90eea4157_generated_37620b88.png"
                alt="Smart city aerial view"
                className="w-full h-[450px] object-cover"
              />
            </div>
            {/* Inset Image */}
            <div className="absolute -bottom-6 -right-4 md:right-8 w-48 h-48 md:w-56 md:h-56 rounded-lg overflow-hidden border-4 border-rich-brown shadow-2xl">
              <img
                src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/6134e3319_generated_0afba290.png"
                alt="Luxury estate development"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">
              Premium Living
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-warm-white font-bold mb-6 leading-tight">
              Smart City
              <br />
              <span className="text-gold">Development</span>
            </h2>
            <div className="w-16 h-1 bg-gold mb-8" />

            <p className="font-body text-sand/80 text-base md:text-lg leading-relaxed mb-6">
              We deliver luxury residential estates and premium commercial developments that define modern urban living in Nigeria and Africa.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                'Luxury residential estates',
                'Commercial developments',
                'Smart infrastructure integration',
                'Modern urban planning',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-gold shrink-0" />
                  <span className="font-body text-warm-white/80 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-3 text-gold font-body font-semibold text-sm tracking-wide hover:gap-4 transition-all duration-300"
            >
              Inquire About Our Developments
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}