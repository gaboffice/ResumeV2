import './globals.css';

import type { Metadata } from 'next';
import { Funnel_Sans } from 'next/font/google';
import { NuqsAdapter } from 'nuqs/adapters/next/app';

import Footer from '@/components/layout/footer';
import Navbar from '@/components/layout/navbar';
import { AutoPageTranslate } from '@/components/providers/auto-page-translate';
import { LanguageProvider } from '@/components/providers/language-provider';
import { StyleGlideProvider } from '@/components/providers/styleglide-provider';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { TooltipProvider } from '@/components/ui/tooltip';
import { getServerLocale } from '@/lib/i18n.server';

const funnelSans = Funnel_Sans({
  variable: '--font-funnel-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://echo-nextjs-template.vercel.app'),
  title: {
    default: 'Echo - Modern Next.js Template',
    template: '%s | Echo',
  },
  description:
    'A modern, fully featured Next.js template built with Shadcn/UI, TailwindCSS and TypeScript, perfect for your next web application.',
  keywords: [
    'Next.js',
    'React',
    'JavaScript',
    'TypeScript',
    'TailwindCSS',
    'Template',
    'Shadcn/UI',
    'Web Development',
  ],
  authors: [{ name: 'Echo' }],
  creator: 'Echo',
  publisher: 'Echo',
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
    locale: 'en_US',
    url: 'https://echo-nextjs-template.vercel.app',
    siteName: 'Echo',
    title: 'Echo - Modern Next.js Template',
    description:
      'A modern, fully featured Next.js template built with Shadcn/UI, TailwindCSS and TypeScript, perfect for your next web application.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Echo - Modern Next.js Template',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Echo - Modern Next.js Template',
    description:
      'A modern, fully featured Next.js template built with Shadcn/UI, TailwindCSS and TypeScript, perfect for your next web application.',
    images: ['/og-image.jpg'],
    creator: '@echo',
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
              {/* <NavigationProvider> */}
              <LanguageProvider initialLocale={locale}>
                <AutoPageTranslate />
                <StyleGlideProvider />
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
              </LanguageProvider>

              {/* Fixed bottom blur overlay for premium feel */}
              <div
                className="pointer-events-none fixed right-0 bottom-0 left-0 z-30 h-10 md:h-16"
                aria-hidden="true"
              >
                <div className="from-background/50 h-full w-full bg-gradient-to-t to-transparent backdrop-blur-[2px]" />
              </div>
              {/* </NavigationProvider> */}
            </TooltipProvider>
          </NuqsAdapter>
        </ThemeProvider>
      </body>
    </html>
  );
}
