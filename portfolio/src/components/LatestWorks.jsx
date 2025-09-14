// src/components/LatestWorks.jsx
import React from 'react';
import { profile } from '../data/profile';
import { motion } from 'framer-motion';

const neonColor = '#ff6b6b'; // Light red

export default function LatestWorks() {
  return (
    <section className="py-20 px-6">
      <motion.div
        className="text-center mb-14"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-wide futuristic-glow">My Latest Works</h2>
        <p className="text-lg text-white/80">Selected work from recent photoshoots</p>
      </motion.div>
      <div className="relative max-w-4xl mx-auto flex flex-col gap-0">
        {profile.galleryImages.map((img, idx) => {
          const isLeft = idx % 2 === 0;
          const info = profile.galleryInfo?.[idx] || { title: '', description: '' };
          return (
            <div
              key={img}
              className={`w-full flex ${isLeft ? 'flex-row justify-start' : 'flex-row-reverse justify-end'} items-center`} 
              style={{ marginTop: idx === 0 ? 0 : idx * 10 }}
            >
              {/* Image Card */}
              <motion.div
                className="relative group cursor-pointer z-10 flex"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.06, rotateZ: isLeft ? 2 : -2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="overflow-hidden rounded-2xl shadow-xl w-56 md:w-72 h-96"
                  whileHover={{
                    rotateX: isLeft ? -6 : 6,
                    rotateY: isLeft ? 6 : -6,
                    boxShadow: `0 0 32px 4px ${neonColor}, 0 0 0 2px ${neonColor}`,
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 18, duration: 0.4 }}
                  style={{ willChange: 'transform' }}
                >
                  <img
                    src={`/images/${img}`}
                    alt={`Work ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Neon border glow */}
                  <div className="absolute inset-0 rounded-2xl pointer-events-none group-hover:shadow-[0_0_32px_8px_#ff6b6b] transition-shadow duration-300" />
                </motion.div>
              </motion.div>
              {/* Line and Info Box */}
              <motion.div
                className={`flex items-center ${isLeft ? 'ml-4' : 'mr-4'} flex-1 min-w-0`}
                initial={{ opacity: 0, width: 0 }}
                whileInView={{ opacity: 1, width: 'auto' }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                {/* Line */}
                <div className={`h-1 w-12 md:w-24 bg-gradient-to-r from-white/80 to-[#ff6b6b] rounded-full ${isLeft ? '' : 'order-2'}`} />
                {/* Info Box */}
                <div className={`px-4 py-2 rounded-xl border border-[#ff6b6b] bg-black/70 text-white shadow-lg max-w-xs ${isLeft ? 'ml-4 text-left' : 'mr-4 text-right'} truncate`}
                  style={{ fontSize: '0.95rem' }}
                >
                  <div className="font-semibold text-[#ff6b6b] mb-1 truncate">{info.title}</div>
                  <div className="text-white/90 truncate">{info.description}</div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Optional: Add this to your global CSS for a glowing header effect
// .futuristic-glow { text-shadow: 0 0 8px #fff, 0 0 24px #ff6b6b; }
