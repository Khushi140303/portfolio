import type { Metadata } from 'next';
import { Space_Grotesk, Manrope, JetBrains_Mono, Audiowide } from 'next/font/google';
import './globals.css';
import CustomCursor from '@/components/CustomCursor';
import ClickRipple from '@/components/ClickRipple';
import DropletIntro from '@/components/DropletIntro';

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-display',
  display: 'swap',
});

const neon = Audiowide({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-neon',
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
  title: 'Khushi Agarwal · Software Engineer',
  description:
    'Software engineer and NYU Tandon CS grad student building backend and data systems: APIs, pipelines and production AI agents.',
  openGraph: {
    title: 'Khushi Agarwal',
    description: 'Software engineer, NYU Tandon M.S. CS (May 2027).',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${neon.variable}`}>
      <body className="grain">
        <DropletIntro />
        <CustomCursor />
        <ClickRipple />
        {children}
      </body>
    </html>
  );
}
