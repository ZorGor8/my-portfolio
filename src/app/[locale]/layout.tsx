import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import "./globals.css";
import Navbar from '../components/shared/Navbar'; 
import Footer from '../components/shared/Footer'; // Убедись, что здесь нет лишних точек

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} className="dark">
      <body className="bg-black antialiased selection:bg-white/10 relative overflow-x-hidden text-white">
        {/* Фоновые эффекты */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute bottom-[0%] right-[-5%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[120px]" />
        </div>

        <NextIntlClientProvider messages={messages}>
          {/* Контейнер-флексбук на всю высоту экрана */}
          <div className="flex flex-col min-h-screen">
            <Navbar />
            
            {/* flex-grow заставляет этот блок занимать всё свободное место, выталкивая футер вниз */}
            <main className="flex-grow relative z-10 pt-20">
              {children}
            </main>

            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}