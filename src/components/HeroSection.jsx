import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/cf5b58314_generated_1102e72a.png"
          alt="Infrastructure construction at sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/70 to-espresso/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-espresso/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          {/* Accent Line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-gold mb-8"
          />

          <p className="text-gold font-body text-sm md:text-base tracking-[0.25em] uppercase mb-4 font-medium">
            Engineering & Contracting
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-warm-white font-bold leading-[1.1] mb-6">
            Building Infrastructure
            <br />
            <span className="text-gold">That Powers Growth.</span>
          </h1>

          <p className="font-body text-warm-white/70 text-base md:text-lg leading-relaxed max-w-xl mb-10">
            Clarksons Nig Ltd delivers engineering, construction, infrastructure, and smart city development projects across Nigeria and Africa.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
              className="group px-8 py-4 bg-gold text-espresso font-body font-semibold text-sm tracking-wide rounded flex items-center justify-center gap-3 hover:bg-gold/90 transition-all duration-300"
            >
              Explore Our Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border border-warm-white/30 text-warm-white font-body font-medium text-sm tracking-wide rounded hover:border-gold hover:text-gold transition-all duration-300"
            >
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="w-6 h-6 text-gold/60" />
      </motion.div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-warm-white to-transparent" />
    </section>
  );
}