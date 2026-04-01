'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
    { code: 'ua', label: 'UA' }
  ];

  const handleLanguageChange = (newLocale: string) => {
    // Убираем текущий префикс языка из пути и заменяем на новый
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <div className="flex bg-white/5 p-1 rounded-full border border-white/10 relative">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => handleLanguageChange(lang.code)}
          className={`relative px-4 py-1.5 text-xs font-bold tracking-widest transition-colors duration-300 z-10 ${
            locale === lang.code ? 'text-black' : 'text-gray-400 hover:text-white'
          }`}
        >
          {locale === lang.code && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-white rounded-full -z-10"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          {lang.label}
        </button>
      ))}
    </div>
  );
}