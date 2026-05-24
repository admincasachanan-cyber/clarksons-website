import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Factory, Truck, ClipboardCheck, Settings } from 'lucide-react';

const capabilities = [
  {
    icon: Factory,
    title: 'Asphalt Plant Access',
    description: 'Direct access to one of Nigeria\'s largest asphalt production facilities on the Aba–Owerri–PH Expressway.',
  },
  {
    icon: Truck,
    title: 'Heavy Equipment Fleet',
    description: 'Modern fleet of excavators, graders, rollers, pavers, and heavy-duty trucks for large-scale operations.',
  },
  {
    icon: ClipboardCheck,
    title: 'Large-Scale Capacity',
    description: 'Proven capacity to execute Federal and State-level infrastructure contracts simultaneously.',
  },
  {
    icon: Settings,
    title: 'Project Management',
    description: 'Engineering project management expertise with rigorous quality control and timeline discipline.',
  },
];

export default function EquipmentSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="equipment" className="py-24 md:py-32 bg-warm-white relative overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">
              Our Capacity
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-dark-oak font-bold mb-6 leading-tight">
              Equipment &{' '}
              <span className="text-gold">Capacity</span>
            </h2>
            <div className="w-16 h-1 bg-gold mb-8" />

            <div className="space-y-6">
              {capabilities.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-espresso/5 flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-body text-dark-oak font-semibold text-base mb-1">{item.title}</h3>
                    <p className="font-body text-clay text-sm leading-relaxed">{item.description}</p>
                  </div>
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
            <div className="overflow-hidden rounded-lg">
              <img
                src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/bee3d5446_generated_8af838bb.png"
                alt="Heavy construction equipment and asphalt plant"
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Stats Badge */}
            <div className="absolute -bottom-6 left-6 bg-espresso rounded-lg p-6 shadow-2xl">
              <p className="font-heading text-3xl font-bold text-gold">100+</p>
              <p className="font-body text-warm-white/70 text-sm">Heavy Equipment Units</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}