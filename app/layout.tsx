import type {Metadata} from 'next';
import {Anton, Plus_Jakarta_Sans, JetBrains_Mono} from 'next/font/google';
import './globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'COURT ACTION — High-Performance Tennis Club & Court Booking',
  description:
    'Elevate your game at COURT ACTION. Book championship clay, hard, and indoor grass tennis courts, join pro performance clinics, and experience kinetic scroll-driven court action.',
  openGraph: {
    title: 'COURT ACTION — High-Performance Tennis Club & Court Booking',
    description:
      'Elevate your game at COURT ACTION. Book championship clay, hard, and indoor grass tennis courts, join pro performance clinics, and experience kinetic scroll-driven court action.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'COURT ACTION — High-Performance Tennis Club & Court Booking',
    description:
      'Elevate your game at COURT ACTION. Book championship clay, hard, and indoor grass tennis courts, join pro performance clinics, and experience kinetic scroll-driven court action.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${anton.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#2386E2] text-white antialiased selection:bg-[#E05A36] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
