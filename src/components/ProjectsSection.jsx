import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const projects = [
  {
    image: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/cf5b58314_generated_1102e72a.png',
    title: 'Road Construction',
    category: 'Civil Engineering',
    description: 'Multi-lane highway construction and rehabilitation across Nigeria.',
  },
  {
    image: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/30422662d_generated_ed6a3f03.png',
    title: 'Bridge Engineering',
    category: 'Structural Works',
    description: 'Concrete and steel bridge construction for critical transport corridors.',
  },
  {
    image: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/06f34bf33_generated_b070ed9b.png',
    title: 'Drainage Infrastructure',
    category: 'Water Works',
    description: 'Large-scale drainage and water distribution systems for urban areas.',
  },
  {
    image: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/38b253583_generated_9a46c33d.png',
    title: 'Electrification Projects',
    category: 'Electrical Works',
    description: 'Power installation and electrification for communities and institutions.',
  },
  {
    image: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/6134e3319_generated_0afba290.png',
    title: 'Residential Estates',
    category: 'Smart City',
    description: 'Premium luxury residential developments with modern infrastructure.',
  },
  {
    image: 'https://media.base44.com/images/public/69facd10585b7afc6806b12f/90eea4157_generated_37620b88.png',
    title: 'Smart City Development',
    category: 'Urban Planning',
    description: 'Integrated smart city projects combining real estate and infrastructure.',
  },
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-24 md:py-32 bg-warm-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">
            Our Portfolio
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-dark-oak font-bold mb-4">
            Projects & Operations
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-6" />
          <p className="font-body text-clay max-w-2xl mx-auto text-base md:text-lg">
            We build infrastructure that transforms communities and powers economic growth across Africa.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="group relative overflow-hidden rounded-lg cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-gold font-body text-xs tracking-[0.2em] uppercase font-semibold">
                  {project.category}
                </span>
                <h3 className="font-heading text-xl text-warm-white font-semibold mt-1 mb-2">
                  {project.title}
                </h3>
                <p className="font-body text-sand/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}