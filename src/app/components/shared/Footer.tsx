'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="border-t border-white/5 bg-black/20 mt-20"
    >
      <div className="max-w-6xl mx-auto px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-gray-500 text-sm font-light">
          © {currentYear} Igor Tereshchenko. Built with Next.js 15.
        </div>

        <div className="flex gap-8 text-sm uppercase tracking-widest font-semibold">
          {/* Ссылка на твой GitHub */}
          <a 
            href="https://github.com/ZorGor8" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-400 hover:text-white transition-colors"
          >
            GitHub
          </a>
          
          {/* Пока оставляем заглушку для LinkedIn, если его нет */}
          <a 
            href="#" 
            className="text-gray-400 hover:text-white transition-colors"
          >
            LinkedIn
          </a>

          {/* Твоя рабочая почта */}
          <a 
            href="mailto:igorzenzen2@gmail.com" 
            className="text-gray-400 hover:text-white transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </motion.footer>
  );
}