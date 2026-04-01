import {getRequestConfig} from 'next-intl/server';
import {routing} from './routing';

export default getRequestConfig(async ({requestLocale}) => {
  const locale = await requestLocale;

  // Создаем проверку: является ли полученная строка одной из наших локалей
  const isValidLocale = locale && (routing.locales as readonly string[]).includes(locale);
  
  // Если локаль невалидна, используем дефолтную
  const finalLocale = isValidLocale ? locale : routing.defaultLocale;

  return {
    locale: finalLocale,
    messages: (await import(`../messages/${finalLocale}.json`)).default
  };
});