// src/components/GallerySection.jsx
import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    title: 'Lead Fashion Designer',
    company: 'Couture House',
    years: '2021 - Present',
    description: 'Leading the design team for runway and bridal collections, collaborating with top models and stylists.'
  },
  {
    title: 'Assistant Designer',
    company: 'Urban Vogue',
    years: '2019 - 2021',
    description: 'Worked on casual and party wear lines, focusing on color theory and textile innovation.'
  },
  {
    title: 'Fashion Design Graduate',
    company: 'National Institute of Fashion Technology',
    years: '2015 - 2019',
    description: 'Graduated with honors, specialized in pattern making and fashion illustration.'
  },
];

export default function ExperienceSection() {
  return (
    <section className="py-20 px-6 relative">
      {/* Subtle vertical gradient overlay for depth */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-b from-transparent via-[#18181b66] to-transparent" />
      <motion.div
        className="max-w-3xl mx-auto text-center mb-12 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight futuristic-glow">Experience</h2>
        <p className="text-lg text-gray-300 mb-6">A journey through my professional and academic milestones in fashion design.</p>
      </motion.div>
      <div className="max-w-2xl mx-auto flex flex-col gap-10 relative z-10">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.title}
            className="relative rounded-2xl p-6 shadow-xl border border-[#ff6b6b]/40 bg-white/15 backdrop-blur-xl transition-all duration-500 hover:shadow-[0_0_48px_8px_#ff6b6b66] hover:border-[#ff6b6b]"
            initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: idx * 0.1 }}
            viewport={{ once: true }}
            style={{ boxShadow: '0 4px 32px 0 rgba(255,107,107,0.10)' }}
          >
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="flex-shrink-0 flex flex-col items-center md:items-start">
                <div className="text-2xl font-bold text-[#ff6b6b] mb-1">{exp.title}</div>
                <div className="text-md text-gray-200 mb-1">{exp.company}</div>
                <div className="text-sm text-gray-400 mb-2">{exp.years}</div>
              </div>
              <div className="flex-1 text-left text-gray-300 text-md md:pl-4 border-l-2 border-[#ff6b6b]/30 md:border-l-2 md:border-t-0 border-t-2 pt-4 md:pt-0 md:mt-0 mt-4">
                {exp.description}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
