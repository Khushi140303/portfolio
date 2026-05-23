import type { Metadata } from 'next';
import { Instrument_Serif, Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import CustomCursor from '@/components/CustomCursor';

const display = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Khushi Agarwal · Engineer & ML Researcher',
  description:
    'CS grad student at NYU Tandon. Full-stack engineer, ML researcher, and quantitative finance enthusiast. Currently building things at GoElite.',
  openGraph: {
    title: 'Khushi Agarwal',
    description: 'Engineer & ML researcher at NYU Tandon.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="grain">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
