import React from 'react';
import { profile } from '../data/profile';
import { motion } from 'framer-motion';

const infoItems = [
  {
    icon: 'location_on',
    value: 'Indore, India',
    color: '#ff6b6b',
  },
  {
    icon: 'work',
    value: '4+ years',
    color: '#ff6b6b',
  },
  {
    icon: 'school',
    value: 'National Institute of Fashion Technology (2019 passout)',
    color: '#ff6b6b',
  },
];

export default function AboutMeSection() {
  return (
    <section className="py-20 px-6 relative">
      {/* Subtle vertical gradient overlay for depth */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-b from-transparent via-[#18181b66] to-transparent" />
      <motion.div
        className="max-w-2xl mx-auto relative z-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Heading and Subheading */}
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight futuristic-glow">About Me</h2>
          <p className="text-lg text-gray-300 mb-2">A glimpse into my journey, background, and creative world.</p>
        </div>
        <motion.div
          className="rounded-3xl bg-white/15 backdrop-blur-xl border border-[#ff6b6b]/40 shadow-xl p-8 flex flex-col items-center gap-6 transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_8px_48px_8px_#ff6b6b44]"
          whileHover={{ scale: 1.025 }}
        >
          {/* Animated Glow Behind Image */}
          <div className="relative mb-2">
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-[#ff6b6b99] to-transparent blur-2xl opacity-70 z-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.7, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
            />
            <img
              src={profile.profileImage}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover shadow-2xl border-4 border-[#ff6b6b] relative z-10"
            />
          </div>
          {/* Gradient Name */}
          <div className="text-2xl font-bold mb-1 bg-gradient-to-r from-[#ff6b6b] via-[#ffb3b3] to-[#ff6b6b] bg-clip-text text-transparent animate-gradient-move">
            {profile.name}
          </div>
          <div className="text-md text-[#ff6b6b] font-semibold mb-2">Fashion Designer</div>
          <div className="text-center text-gray-200 text-lg mb-2">{profile.bio}</div>
          {/* Divider */}
          <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#ff6b6b] via-[#ffb3b3] to-[#ff6b6b] opacity-70 mb-2" />
          {/* Animated Info Lines (icons only) */}
          <div className="flex flex-row items-start justify-center gap-8 w-full mt-2 mb-2">
            {infoItems.map((item, idx) => (
              <motion.div
                key={item.icon}
                className="flex flex-col items-center text-gray-400 w-32 min-w-0"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.15 }}
                viewport={{ once: true }}
              >
                <span className="material-icons text-3xl mb-1" style={{ color: item.color }}>{item.icon}</span>
                <span className="text-sm text-white/90 text-center min-h-10 flex items-center justify-center w-full" title={typeof item.value === 'string' ? item.value : undefined}>
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="flex gap-4 mt-2">
            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff6b6b] transition text-2xl">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff6b6b] transition text-2xl">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://pinterest.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff6b6b] transition text-2xl">
              <i className="fab fa-pinterest"></i>
            </a>
          </div>
        </motion.div>
      </motion.div>
      {/* Gradient text animation keyframes (add to global CSS if not present) */}
      {/*
      @keyframes gradient-move {
        0% { background-position: 0% 50%; }
        100% { background-position: 100% 50%; }
      }
      .animate-gradient-move {
        background-size: 200% 200%;
        animation: gradient-move 3s linear infinite alternate;
      }
      */}
    </section>
  );
} 