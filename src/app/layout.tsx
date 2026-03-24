import type { Metadata } from 'next';
import { Inter, Geist_Mono } from 'next/font/google';
import LenisProvider from '@/components/providers/LenisProvider';
import CustomCursor from '@/components/ui/CustomCursor';
import PageLoader from '@/components/ui/PageLoader';
import { AppointmentProvider } from '@/context/AppointmentContext';
import AppointmentDrawer from '@/components/ui/AppointmentDrawer';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'MedCare Hospital — World-Class Healthcare',
    template: '%s | MedCare Hospital',
  },
  description: 'Advanced medical care with compassion. Trusted by 2,400+ patients monthly.',
  keywords: ['hospital', 'healthcare', 'medical', 'doctors', 'appointments'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <head>
        {/* Figma capture script */}
        <script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async></script>
        {/* Clash Display & Cabinet Grotesk via Fontshare */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=cabinet-grotesk@400,500,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <PageLoader />
        <AppointmentProvider>
          <LenisProvider>
            <CustomCursor />
            {children}
            <AppointmentDrawer />
          </LenisProvider>
        </AppointmentProvider>
      </body>
    </html>
  );
}
