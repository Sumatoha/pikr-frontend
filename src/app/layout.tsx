import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { I18nProvider } from '@/lib/i18n/context';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  title: 'Pikr - Собирайте отзывы легко',
  description:
    'Сервис сбора отзывов через QR-код для локального бизнеса. Получайте больше положительных отзывов на Google и 2GIS.',
  keywords: ['отзывы', 'QR код', 'бизнес', 'обратная связь', '2GIS', 'Google отзывы', 'reviews'],
  authors: [{ name: 'Pikr' }],
  openGraph: {
    title: 'Pikr - Собирайте отзывы легко',
    description:
      'Сервис сбора отзывов через QR-код для локального бизнеса.',
    url: 'https://pikr.io',
    siteName: 'Pikr',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pikr - Собирайте отзывы легко',
    description:
      'Сервис сбора отзывов через QR-код для локального бизнеса.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#6366F1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={inter.className}>
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
