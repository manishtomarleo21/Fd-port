import React from 'react';
import { useNavigate } from 'react-router-dom';
import { profile } from '../data/profile';

const tabs = [
  { label: 'About', href: '#about', icon: 'person' },
  { label: 'Works', href: '/works', icon: 'grid_view', isRoute: true },
  { label: 'Skills', href: '#skills', icon: 'star' },
  { label: 'Contact', href: '#contact', icon: 'mail' },
];

export default function CoverSection() {
  const navigate = useNavigate();

  const handleTabClick = (tab) => {
    if (tab.isRoute) {
      navigate(tab.href);
    } else {
      const el = document.querySelector(tab.href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section className="relative w-full min-h-screen text-white overflow-hidden">
      {/* Name Heading (top-left, layered) */}
      <div className="absolute top-0 left-0 z-30 px-10 pt-8 select-none pointer-events-none">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white/80 drop-shadow-lg relative">
          {(() => {
            const [first, ...rest] = profile.name.split(' ');
            return <>
              {first} <span className="bg-gradient-to-r from-[#ff6b6b] via-[#ffb3b3] to-[#ff6b6b] bg-clip-text text-transparent animate-gradient-move">{rest.join(' ')}</span>
            </>;
          })()}
        </h2>
      </div>

      {/* Simple Tabs (Top Right, small, no outer div) */}
      <div className="absolute top-0 right-0 z-30 px-10 pt-8 flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            onClick={() => handleTabClick(tab)}
            className="flex items-center gap-1 px-3 py-1 rounded-full font-light text-xs md:text-sm bg-white/10 text-white/80 hover:bg-gradient-to-r hover:from-[#ff6b6b] hover:to-[#ffb3b3] hover:text-white hover:shadow-[0_0_8px_2px_#ff6b6b66] transition-all duration-300 focus:outline-none"
            style={{ backdropFilter: 'blur(8px)' }}
          >
            <span className="material-icons text-base md:text-lg" style={{ lineHeight: 1 }}>{tab.icon}</span>
            <span className="font-light text-xs text-white/60">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Navigation (hidden, handled by tabs) */}
      <div className="absolute top-0 left-0 w-full z-20 px-10 py-6 flex justify-between items-center text-sm font-medium uppercase pointer-events-none select-none opacity-0">
        <span className="tracking-widest text-gray-300">{profile.name}</span>
        <div className="flex space-x-6 text-gray-300">
          <a href="#works" className="hover:text-white transition">Work</a>
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </div>
      </div>

      {/* Glassmorphic Panel for Profile & Tagline */}
      <div className="relative z-10 flex justify-center items-center w-full h-full px-6 md:px-16 py-32">
        {/* Glass Panel wraps both text and image */}
        <div className="relative flex flex-col lg:flex-row items-center gap-12 w-full max-w-7xl bg-white/10 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/30 p-10 lg:p-20">
          {/* Tagline and Description */}
          <div className="flex-1 min-w-[250px]">
            <h1 className="relative z-10 text-5xl md:text-5xl font-extrabold leading-tight mb-2">
              {profile.tagline.split('\n').map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="relative z-10 mt-6 text-lg text-gray-200 max-w-md">
              {profile.description}
            </p>
            <a
              href="#works"
              className="relative z-10 inline-block mt-8 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition"
            >
              Explore My Work
            </a>
          </div>
          {/* Profile Picture */}
          <div className="flex-1 flex justify-center items-center">
            <div className="relative">
              <img
                src="/images/profile.jpg"
                alt="Profile"
                className="w-64 h-64 md:w-80 md:h-80 rounded-full shadow-2xl object-cover border-4 border-white/30 backdrop-blur-md"
              />
              {/* Optional: Add a subtle glow or ring for more effect */}
              <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-pulse pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
        <div className="text-sm text-white/80 animate-bounce">Scroll to explore ↓</div>
      </div>
    </section>
  );
}

/*
Add this to your global CSS if not present:
@keyframes gradient-move {
  0% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}
.animate-gradient-move {
  background-size: 200% 200%;
  animation: gradient-move 3s linear infinite alternate;
}
*/
