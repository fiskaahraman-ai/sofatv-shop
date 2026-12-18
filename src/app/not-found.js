import Link from '@/components/Link';

export const metadata = { title: 'Page not found | Sofa TV', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="sf-sec">
      <div className="sf-wrap sf-narrow">
        <h1>That page is not here</h1>
        <p className="sf-lead">The address may have changed or been mistyped. These pages are the usual places to start.</p>
        <p><Link className="sf-btn" href="/">Back to Sofa TV</Link> <Link className="sf-btn sf-btn--ghost" href="/pricing/">View plans</Link></p>
      </div>
    </section>
  );
}
