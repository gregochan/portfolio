import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import './site.css';
import { site } from '@/config/portfolio';

const jetBrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Gregory Chan — Graphic & Brand Designer, Vancouver',
  description:
    'Gregory Chan is a graphic and brand designer in Vancouver, building identities and experiences across screens, spaces and campaigns.',
  openGraph: {
    title: 'Gregory Chan — Graphic & Brand Designer, Vancouver',
    description: 'Identities, packaging, campaigns and spaces, for clients in Vancouver, Hong Kong and beyond.',
    type: 'website',
    url: site.url,
    siteName: 'Gregory Chan',
  },
};

export const viewport: Viewport = {
  themeColor: '#efefea',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* set the saved theme before paint, so a dark visit doesn't flash light */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wdth,wght@100..151,200..1000&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${jetBrains.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
