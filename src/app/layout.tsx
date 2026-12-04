import './globals.css';

import type { Metadata } from 'next';
import { Funnel_Sans } from 'next/font/google';
import { NuqsAdapter } from 'nuqs/adapters/next/app';

import Footer from '@/components/layout/footer';
import Navbar from '@/components/layout/navbar';
import { AutoPageTranslate } from '@/components/providers/auto-page-translate';
import { LanguageProvider } from '@/components/providers/language-provider';
import { SmoothScroll } from '@/components/providers/smooth-scroll';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { TooltipProvider } from '@/components/ui/tooltip';
import { SITE } from '@/lib/constants';
import { getServerLocale } from '@/lib/i18n.server';

const funnelSans = Funnel_Sans({
  variable: '--font-funnel-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    'Gabriel Silva',
    'Product design',
    'UI/UX',
    'Portfolio',
    'São Paulo',
    'Figma',
    'Next.js',
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: '48x48' },
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon/favicon.ico' },
    ],
    apple: [{ url: '/favicon/apple-touch-icon.png', sizes: '180x180' }],
    shortcut: [{ url: '/favicon/favicon.ico' }],
  },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: '/og-image.webp',
        width: 1200,
        height: 630,
        alt: SITE.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    images: ['/og-image.webp'],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getServerLocale();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`flex min-h-screen flex-col antialiased ${funnelSans.variable}`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
        >
          <NuqsAdapter>
            <TooltipProvider delayDuration={300}>
              <LanguageProvider initialLocale={locale}>
                <AutoPageTranslate />
                <SmoothScroll />
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
              </LanguageProvider>

              <div
                className="pointer-events-none fixed right-0 bottom-0 left-0 z-30 h-10 md:h-16"
                aria-hidden="true"
              >
                <div className="from-background/50 h-full w-full bg-gradient-to-t to-transparent backdrop-blur-[2px]" />
              </div>
            </TooltipProvider>
          </NuqsAdapter>
        </ThemeProvider>
      </body>
    </html>
  );
}