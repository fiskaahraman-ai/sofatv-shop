'use client';
import Link from '@/components/Link';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { IconMenu, IconClose } from './Icons';
import { nav } from '@/config/site';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`sf-header${open ? ' menu-open' : ''}`}>
      <div className="sf-wrap sf-header-row">
        <Link href="/" className="sf-logo-link" aria-label="Sofa TV home" onClick={close}>
          <Logo />
        </Link>
        <nav className="sf-nav" aria-label="Main">
          {nav.main.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
        <div className="sf-header-cta">
          <Link href="/pricing/" className="sf-btn sf-btn--sm">View plans</Link>
        </div>
        <button
          type="button"
          className="sf-burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`}>
        <nav aria-label="Mobile">
          <Link href="/" onClick={close}>Home</Link>
          {nav.main.map((l) => (
            <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>
          ))}
          {nav.more.map((l) => (
            <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
