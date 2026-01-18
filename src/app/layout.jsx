import { Geist, Geist_Mono } from 'next/font/google';
import { GoogleTagManager, GoogleAnalytics } from '@next/third-parties/google';
import 'react-quill-new/dist/quill.snow.css';
import './globals.css';
import Providers from '@/providers/Providers';
import GlobalProvider from '@/providers/GlobalProvider';
import Analytics from '@/components/Analytics';
import { APP_NAME } from '@/utils/constants';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata = {
  title: `${APP_NAME} - Intelligent Talent Sourcing & Screening Platform`,
  description:
    'Transform your hiring process with our all-in-one platform for sourcing, screening, and matching top talent. Featuring verified skill assessments, automated workflows, and intelligent job matching.',
};

export default function RootLayout({ children }) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html lang='en'>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Providers>
          <GlobalProvider>
            <Analytics />
            {children}
          </GlobalProvider>
        </Providers>
      </body>
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
