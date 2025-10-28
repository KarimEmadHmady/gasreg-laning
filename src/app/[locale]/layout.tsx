import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import Navbar from '@/components/ui/Navbar/Navbar';
import ReduxProvider from '@/redux/ReduxProvider';
import { Geist, Geist_Mono } from "next/font/google";
// import Footer from '@/components/ui/Footer/Footer';



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
}); 

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  // Ensure that the incoming `locale` is valid
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>
        <ReduxProvider>
          <NextIntlClientProvider>
            <Navbar />
            {children}
            {/* <Footer /> */}
          </NextIntlClientProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}