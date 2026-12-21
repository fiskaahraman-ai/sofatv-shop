import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { site } from '@/config/site';
import { buildMetadata, organization, website, webpage, breadcrumb, graph } from '@/lib/seo';

export const metadata = buildMetadata(meta.blog);

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }];
const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const teaser = {
  'iptv-buffering-at-night': 'Why a stream that is smooth at noon stalls in the evening, with a pattern table, a speed-per-screen table and a wired-versus-Wi-Fi test.',
  'iptv-vs-cable-cost': 'A worksheet for your own cable bill, then Sofa TV plan prices turned into a monthly figure, with a note for Canadian households.',
  'how-many-iptv-connections': 'What a connection means, three real evenings counted out, and how to pick one, two or three screens without paying for more.',
};
const link = {
  'iptv-buffering-at-night': 'Read about evening buffering',
  'iptv-vs-cable-cost': 'Read the cost comparison',
  'how-many-iptv-connections': 'Read the connections guide',
};

export default function BlogIndex() {
  const data = graph(organization(), website(), webpage({ path: '/blog/', title: meta.blog.title, description: meta.blog.description }, 'CollectionPage'), breadcrumb(crumbs));
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="IPTV guides written for busy households, by our support team"
        lead="These IPTV guides answer the three questions our support team hears most: why streams stall in the evening, what IPTV costs next to cable, and how many connections a home needs. Each guide has a table you can use with your own numbers."
      />
      <Section>
        <div className="sf-post-list">
          {posts.map((p) => (
            <article key={p.slug} className="sf-card">
              <h2 className="sf-post-title">{p.h1}</h2>
              <p>{teaser[p.slug]}</p>
              <p className="sf-post-meta">
                <span>By the Support team</span>
                <span>Published <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
                <span>Updated <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
              </p>
              <Link className="sf-card-link" href={`/blog/${p.slug}/`}>{link[p.slug]}</Link>
            </article>
          ))}
        </div>
      </Section>
      <CtaBand
        title="Have a question the IPTV guides do not answer?"
        text="Ask on WhatsApp, or pair these IPTV guides with the setup steps for your device."
        waText="Hello Sofa TV, I have a question: "
        waLabel="Ask the support team"
        href="/setup/"
        hrefLabel="browse the setup guides"
      />
    </>
  );
}
