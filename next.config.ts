import createNextIntlPlugin from 'next-intl/plugin';

// Мы указываем путь ОТНОСИТЕЛЬНО корня проекта
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Твои настройки Next.js
};

export default withNextIntl(nextConfig);