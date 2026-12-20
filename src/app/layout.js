import { Fraunces, Manrope } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { site } from '@/config/site';
import './globals.css';

const display = Fraunces({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
// preload only the font of the H1; the body font loads normally (adjustFontFallback keeps swaps free of layout shift)
const body = Manrope({ subsets: ['latin'], display: 'swap', preload: false, variable: '--font-body' });

export const metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: '#FBF7F2' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="sf-skip" href="#main">Skip to the content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
