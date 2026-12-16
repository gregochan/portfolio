import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import './site.css';
import { site } from '@/config/portfolio';
import { ThemeColor } from '@/components/site/theme-color';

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

// theme-color is set by the inline script below and kept in step by <ThemeColor />
export const viewport: Viewport = {};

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
            __html: `(function(){var d=false;try{d=localStorage.getItem("theme")==="dark"}catch(e){}if(d)document.documentElement.dataset.theme="dark";var m=document.createElement("meta");m.name="theme-color";m.content=d?"#0e0e0d":"#fafaf7";document.head.appendChild(m)})()`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wdth,wght@100..151,200..1000&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${jetBrains.variable} font-sans antialiased`}>
        <ThemeColor />
        {children}
      </body>
    </html>
  );
}
