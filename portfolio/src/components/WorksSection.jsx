import React from 'react';
import { profile } from '../data/profile';

const categoryOrder = [
  'Ethnic Wear',
  'Casual Wear',
  'Evening & Party Wear',
  'Bridal Couture & Runway Collections',
];

const accentColors = [
  'from-[#ff6b6b] to-[#ffb3b3]',
  'from-[#6bafff] to-[#b3e0ff]',
  'from-[#ffb36b] to-[#ffe0b3]',
  'from-[#b36bff] to-[#e0b3ff]',
];

export default function WorksSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
        {categoryOrder.map((cat, idx) => {
          const images = profile.galleryCategories?.[cat] || [];
          return (
            <div key={cat} className="flex flex-col gap-6">
              <h3
                className={`text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r ${accentColors[idx % accentColors.length]} bg-clip-text text-transparent drop-shadow-lg`}
              >
                {cat}
              </h3>
              <div className="relative">
                <div className="flex gap-6 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-[#ff6b6b]/40 scrollbar-track-transparent snap-x snap-mandatory">
                  {images.map((img, i) => (
                    <div
                      key={img}
                      className="flex-shrink-0 w-56 h-80 md:w-72 md:h-96 rounded-2xl bg-white/10 backdrop-blur-md shadow-xl border border-white/20 overflow-hidden group snap-center transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_32px_4px_#ff6b6b55]"
                    >
                      <img
                        src={`/images/${img}`}
                        alt={`${cat} ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
} 