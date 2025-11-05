import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Providers from '@/providers/Providers';
import CommonProvider from '@/providers/CommonProvider';
import SessionProvider from '@/providers/SessionProvider';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata = {
  title: 'Softpatch - Intelligent Talent Sourcing & Screening Platform',
  description: 'Transform your hiring process with our all-in-one platform for sourcing, screening, and matching top talent. Featuring verified skill assessments, automated workflows, and intelligent job matching.',
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Providers>
          <CommonProvider>
            <SessionProvider>{children}</SessionProvider>
          </CommonProvider>
        </Providers>
      </body>
    </html>
  );
}
