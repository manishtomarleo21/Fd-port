// src/components/StatementSection.jsx
import React from 'react';
import { motion } from 'framer-motion';

export default function StatementSection() {
  return (
    <section className="py-20 px-6 bg-darkOlive text-white">
      <motion.div
        className="max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Creative Philosophy</h2>
        <p className="text-lg leading-relaxed text-gray-300">
          In a world constantly evolving with trends and visuals, I strive to create a narrative that not only captures beauty but speaks emotion. My work is rooted in authenticity, elegance, and bold individuality.
        </p>
        <p className="mt-6 text-lg leading-relaxed text-gray-300">
          From conceptual development to final composition, every frame I build is driven by purpose and story. I believe that fashion is not just an art form—it's a declaration, a language of its own.
        </p>
      </motion.div>
    </section>
  );
}
