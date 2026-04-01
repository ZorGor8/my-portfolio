'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function HomePage() {
  const t = useTranslations(); 

  // Базовые настройки для всех секций
  const animationProps = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 }
  };

  return (
    <main className="min-h-screen max-w-6xl mx-auto px-8 py-24 bg-black text-white">
      
     {/* Hero Section */}
      <motion.section 
        className="mb-32 mt-16 text-center flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-7xl font-extrabold tracking-tighter mb-6 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent w-full">
          {t('Index.title')}
        </h1>
        <p className="text-2xl text-gray-400 font-light mb-4 w-full">
          {t('Index.subtitle')}
        </p>
        <p className="max-w-2xl text-lg text-gray-500 leading-relaxed italic mx-auto">
          {t('Index.about_short')}
        </p>
      </motion.section>

      {/* About Me Section */}
    <motion.section className="mb-32 max-w-4xl mx-auto text-center" {...animationProps}>
  <h2 className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-8 font-semibold">
    {t('About.title')}
  </h2>
  <div className="text-xl text-gray-300 leading-relaxed font-light space-y-6">
    {t('About.description')}
  </div>
</motion.section>
      {/* Skills Section */}
<motion.section 
  className="mb-32"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
>
<h2 className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-10 font-semibold text-center w-full">    {t('Skills.title')}
  </h2>
<div className="flex flex-wrap gap-3 max-w-4xl mx-auto justify-center">
    {/* Мы используем t.raw для получения массива из JSON */}
    {(t.raw('Skills.items') as string[]).map((skill, index) => (
      <motion.span
        key={index}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.05 }}
        className="px-5 py-2 bg-white/5 border border-white/10 rounded-full text-gray-300 text-sm hover:bg-white/10 hover:border-white/20 transition-colors"
      >
        {skill}
      </motion.span>
    ))}
  </div>
{/* Additional Skills Section */}
<motion.section 
  className="mb-32"
  {...animationProps}
>

<h2 className="text-sm uppercase tracking-[0.3em] text-gray-500 mt-16 mb-10 font-semibold text-center w-full">
    {t('AdditionalSkills.title')}
  </h2>
  <div className="flex flex-wrap gap-3 max-w-4xl mx-auto justify-center">
    {(t.raw('AdditionalSkills.items') as string[]).map((skill, index) => (
      <motion.span
        key={index}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.1 }}
className="px-5 py-2 bg-blue-500/5 border border-blue-500/20 rounded-full text-blue-300 text-sm hover:bg-blue-500/10 transition-colors"
      >
        {skill}
      </motion.span>
    ))}
  </div>
</motion.section>

































 
 














</motion.section>
      {/* Projects Grid */}
      <section>
        <motion.h2 
          className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-12 font-semibold"
          {...animationProps}
        >
          {t('Index.projects')}
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            className="group border border-white/5 bg-white/[0.02] p-10 rounded-3xl cursor-pointer"
            whileHover={{ y: -10, backgroundColor: "rgba(255, 255, 255, 0.05)", borderColor: "rgba(255, 255, 255, 0.2)" }}
            {...animationProps}
          >
            <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">Guitar Store</h3>
            <p className="text-gray-500 mb-6 leading-relaxed text-sm">React + TypeScript + Vite. Полноценный магазин с корзиной.</p>
            <div className="flex gap-3">
              <span className="text-[10px] uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full text-gray-300">TypeScript</span>
              <span className="text-[10px] uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full text-gray-300">Vite</span>
            </div>
          </motion.div>

          <motion.div 
            className="group border border-white/5 bg-white/[0.02] p-10 rounded-3xl cursor-pointer"
            whileHover={{ y: -10, backgroundColor: "rgba(255, 255, 255, 0.05)", borderColor: "rgba(255, 255, 255, 0.2)" }}
            {...animationProps}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-3 group-hover:text-purple-400 transition-colors">Portfolio</h3>
            <p className="text-gray-500 mb-6 leading-relaxed text-sm">Next.js 15 + i18n. Твой текущий проект на MacBook M4.</p>
            <div className="flex gap-3">
              <span className="text-[10px] uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full text-gray-300">Next.js 15</span>
              <span className="text-[10px] uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full text-gray-300">Turbopack</span>
            </div>
          </motion.div>
        {/* Contact Section */}
{/* Contact Section */}
<motion.section 
  className="mb-32 flex flex-col items-center justify-center text-center w-full" 
  {...animationProps}
>
  <h2 className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-10 font-semibold">
    {t('Contact.title')}
  </h2>
  
  <div className="flex flex-col items-center space-y-4 w-full">
    <a 
      href="mailto:igorzenzen2@gmail.com" 
      className="text-gray-300 hover:text-blue-400 transition-colors text-lg inline-block w-full"
    >
      igorzenzen2@gmail.com
    </a>

    <a 
      href="https://github.com/ZorGor8" 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-gray-400 hover:text-blue-400 transition-colors text-lg inline-block w-full"
    >
      github.com/ZorGor8
    </a>
  </div>
</motion.section>
        </div>
      </section>
    </main>
  );
}