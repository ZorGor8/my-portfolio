'use client';

import { motion } from 'framer-motion';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-md"
    >
      <div className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
        {/* Логотип / Инициалы */}
        <div className="text-xl font-bold tracking-tighter hover:opacity-70 transition-opacity cursor-default">
          IT
        </div>

        {/* Переключатель языков */}
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
        </div>
      </div>
    </motion.nav>
  );
}