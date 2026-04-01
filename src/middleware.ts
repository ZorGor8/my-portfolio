import createMiddleware from 'next-intl/middleware';
 
export default createMiddleware({
  // Список поддерживаемых локалей
  locales: ['en', 'ru', 'ua'],
 
  // Если язык не указан, используем этот
  defaultLocale: 'en'
});
 
export const config = {
  // Массив путей, для которых работает Middleware
  matcher: ['/', '/(ru|en|ua)/:path*']
};