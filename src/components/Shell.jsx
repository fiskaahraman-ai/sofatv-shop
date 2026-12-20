import Link from '@/components/Link';
import Breadcrumbs from './Breadcrumbs';
import Img from './Img';
import { IconChat, IconArrow } from './Icons';
import { waLink } from '@/config/site';
import { imageAlt } from '@/data/images';
import { rich } from '@/lib/rich';

// Header block of every inner page: breadcrumbs, one H1, a lead paragraph.
export function PageHead({ crumbs, h1, lead, updated }) {
  return (
    <div className="sf-pagehead">
      <div className="sf-wrap sf-narrow">
        <Breadcrumbs crumbs={crumbs} />
        <h1>{h1}</h1>
        {lead && <p className="sf-lead">{rich(lead)}</p>}
        {updated && <p className="sf-updated">Last updated <time {...{ datetime: updated.iso }}>{updated.label}</time></p>}
      </div>
    </div>
  );
}

export function Section({ alt = false, narrow = false, children, className = '', id }) {
  return (
    <section id={id} className={`sf-sec${alt ? ' sf-sec--alt' : ''} ${className}`}>
      <div className={`sf-wrap${narrow ? ' sf-narrow sf-prose' : ''}`}>{children}</div>
    </section>
  );
}

export function SectionHead({ title, intro }) {
  return (
    <div className="sf-sechead">
      <h2>{rich(title)}</h2>
      {intro && <p>{rich(intro)}</p>}
    </div>
  );
}

// Closing band: one heading, one line, two buttons (the secondary one is an internal link, text set per page).
export function CtaBand({ title, text, waText, waLabel = 'Ask on WhatsApp', href, hrefLabel }) {
  return (
    <section className="sf-sec sf-cta">
      <div className="sf-wrap sf-cta-row">
        <div>
          <h2>{title}</h2>
          <p>{rich(text)}</p>
        </div>
        <div className="sf-cta-actions">
          <a className="sf-btn sf-btn--wa" href={waLink(waText)} target="_blank" rel="noopener noreferrer">
            <IconChat width={20} height={20} /> {waLabel}
          </a>
          {href && <Link className="sf-btn sf-btn--ghost" href={href}>{hrefLabel} <IconArrow width={18} height={18} /></Link>}
        </div>
      </div>
    </section>
  );
}

// Horizontal auto-scrolling strip of generic movie-night photos (real photos, never film posters).
export function Reel() {
  const names = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `reel-${n}`);
  return (
    <div className="sf-reel" role="group" aria-label="Movie night photos, scrolling sideways">
      <div className="sf-reel-track">
        {names.map((n) => (
          <figure key={n} className="sf-reel-item">
            <Img name={n} alt={imageAlt[n]} sizes="(max-width: 640px) 160px, 220px" />
          </figure>
        ))}
        {names.map((n) => (
          <figure key={`${n}-b`} className="sf-reel-item" aria-hidden="true">
            <Img name={n} alt="" sizes="(max-width: 640px) 160px, 220px" />
          </figure>
        ))}
      </div>
    </div>
  );
}
