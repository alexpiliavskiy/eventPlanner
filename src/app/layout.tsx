import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ThemeRegistry } from '@/components/ui/ThemeRegistry/ThemeRegistry';
import { Providers } from '@/store/provider';
import { AppSnackbar } from '@/components/ui/AppSnackbar/AppSnackbar';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Event Planner',
  description: 'Plan and manage your events efficiently',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <ThemeRegistry>
          <Providers>
            {children}
            <AppSnackbar />
          </Providers>
        </ThemeRegistry>
      </body>
    </html>
  );
}