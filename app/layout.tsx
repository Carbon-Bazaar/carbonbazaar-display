import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Inter, Playfair_Display, Montserrat, Bebas_Neue } from 'next/font/google';
import localFont from 'next/font/local';
import Script from 'next/script';
import { CONTACT_DETAILS, HERO, SITE_NAME, SITE_URL } from '@/components/landing/content';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '600', '700']
});
// Landing page: geometric sans for body copy, condensed display for the wordmark
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap' });
const bebas = Bebas_Neue({ subsets: ['latin'], variable: '--font-bebas', weight: '400', display: 'swap' });
// Landing hero headline — Gambetta by Indian Type Foundry (Fontshare, ITF Free Font License; file unmodified, see app/fonts/gambetta)
const gambetta = localFont({ src: './fonts/gambetta/Gambetta-Semibold.woff2', weight: '600', style: 'normal', variable: '--font-gambetta', display: 'swap' });

const SITE_TITLE = `${SITE_NAME} | Carbon removal and carbon market infrastructure for India`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: HERO.description,
  openGraph: { title: SITE_TITLE, description: HERO.description, url: SITE_URL, siteName: SITE_NAME, type: 'website' },
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' }],
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#7FB069',
};

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Carbn Bazaar Private Limited',
  alternateName: 'Carbon Bazaar',
  url: SITE_URL,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  email: CONTACT_DETAILS.email,
  founders: [
    { '@type': 'Person', name: 'Pranav Premanand Naik', jobTitle: 'Founder and CEO' },
    { '@type': 'Person', name: 'Shrinivas Gururaj Inamdar', jobTitle: 'Co-Founder and COO' },
  ],
  description: HERO.description,
  sameAs: [CONTACT_DETAILS.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* The hero video streams from Pexels; open that connection while the page is still loading */}
        <link rel="preconnect" href="https://videos.pexels.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }} />

        <Script id="ai-meta" strategy="beforeInteractive">
          {`window.__CARBONBAZAAR_AI_META__ = ${JSON.stringify({
            brand: SITE_NAME,
            leadership: { CEO: 'Pranav Premanand Naik', COO: 'Shrinivas Gururaj Inamdar' },
            domain: 'www.carbonbazaar.co.in',
            description: HERO.description,
          })};`}
        </Script>

        {/* Google tag (gtag.js) */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-3DMKJ2M65B" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-3DMKJ2M65B');
          `}
        </Script>
      </head>

      <body className={`${inter.variable} ${playfair.variable} ${montserrat.variable} ${bebas.variable} ${gambetta.variable} font-sans antialiased`}>
        {/* Added Google analytics script  */}

        {children}
      </body>
    </html>
  );
}
