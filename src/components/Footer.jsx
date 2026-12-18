import Link from '@/components/Link';
import Logo from './Logo';
import { nav, site } from '@/config/site';

export default function Footer() {
  const learn = [...nav.main, ...nav.more.slice(0, 2)];
  return (
    <footer className="sf-footer">
      <div className="sf-wrap sf-footer-grid">
        <div className="sf-footer-brand">
          <Link href="/" className="sf-logo-link" aria-label="Sofa TV home"><Logo /></Link>
          <p>{site.tagline}. Plans for one, two or three screens, with support on WhatsApp around the clock.</p>
        </div>
        <nav aria-label="Explore" className="sf-footer-col">
          <p className="sf-footer-title">Explore</p>
          {learn.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav aria-label="Company" className="sf-footer-col">
          <p className="sf-footer-title">Company</p>
          {nav.more.slice(2).map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          <Link href="/xtream-codes-vs-m3u/">Xtream or M3U</Link>
        </nav>
        <nav aria-label="Policies" className="sf-footer-col">
          <p className="sf-footer-title">Policies</p>
          {nav.policies.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
      </div>
      <div className="sf-wrap sf-footer-base">
        <p>&copy; {new Date().getFullYear()} Sofa TV. All rights reserved. Last reviewed December 2026.</p>
      </div>
    </footer>
  );
}
