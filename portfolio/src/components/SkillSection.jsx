// src/components/AboutSection.jsx
import React from 'react';
import { profile } from '../data/profile';
import { motion } from 'framer-motion';

export default function SkillSection() {
  return (
    <section className="py-20 px-6 bg-darkOlive text-white">
      <motion.div
        className="max-w-4xl mx-auto mb-12 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills</h2>
        <p className="text-lg text-gray-300">{profile.skillBio}</p>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        {profile.skills.map((skill, idx) => (
          <motion.div
            key={idx}
            className="mb-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-between mb-1">
              <span className="text-md font-medium">{skill.label}</span>
              <span className="text-md text-[#ff6b6b]">{skill.value}%</span>
            </div>
            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden relative">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-[#ff6b6b] via-[#ffb3b3] to-[#ff6b6b] shadow-[0_0_8px_1px_#ff6b6b55] transition-all duration-700"
                style={{ width: `${skill.value}%` }}
              ></div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
