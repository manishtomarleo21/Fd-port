import React from 'react';
import { motion } from 'framer-motion';

export default function ThankYouSection() {
  return (
    <section className="relative py-20 px-6 bg-pinkish text-darkOlive overflow-hidden">
      <motion.div
        className="text-center z-10 relative"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold mb-4">Thank You</h2>
        <p className="text-lg max-w-xl mx-auto">
          Thank you for viewing my portfolio. Feel free to reach out for collaborations, bookings, or just to say hello!
        </p>
        {/* Social Media Icons */}
        <div className="flex justify-center gap-8 mt-8">
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl text-[#0077b5] transition drop-shadow-lg hover:drop-shadow-[0_0_16px_#0077b5] hover:text-[#00aaff] focus:drop-shadow-[0_0_24px_#0077b5]"
            aria-label="LinkedIn"
          >
            <i className="fab fa-linkedin"></i>
          </a>
          <a
            href="https://x.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl text-[#1da1f2] transition drop-shadow-lg hover:drop-shadow-[0_0_16px_#1da1f2] hover:text-[#00e6ff] focus:drop-shadow-[0_0_24px_#1da1f2]"
            aria-label="Twitter/X"
          >
            <i className="fab fa-x-twitter"></i>
          </a>
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl text-[#e1306c] transition drop-shadow-lg hover:drop-shadow-[0_0_16px_#e1306c] hover:text-[#ff6b81] focus:drop-shadow-[0_0_24px_#e1306c]"
            aria-label="Instagram"
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href="https://pinterest.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl text-[#e60023] transition drop-shadow-lg hover:drop-shadow-[0_0_16px_#e60023] hover:text-[#ff4d67] focus:drop-shadow-[0_0_24px_#e60023]"
            aria-label="Pinterest"
          >
            <i className="fab fa-pinterest"></i>
          </a>
        </div>
      </motion.div>

      {/* Floating decorative shapes */}
      <motion.div
        className="absolute w-64 h-64 bg-white rounded-full opacity-10 blur-2xl top-[-50px] left-[-60px]"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />

      <motion.div
        className="absolute w-48 h-48 bg-goldAccent rounded-full opacity-10 blur-2xl bottom-[-40px] right-[-50px]"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 5 }}
      />
    </section>
  );
}
