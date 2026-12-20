import { notFound } from 'next/navigation';
import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { Blocks } from '@/components/Blocks';
import { posts, postBySlug } from '@/data/posts';
import { buildMetadata, organization, website, webpage, breadcrumb, blogPosting, graph } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const m = buildMetadata({ path: `/blog/${p.slug}/`, title: p.title, description: p.description });
  m.openGraph.type = 'article';
  return m;
}

const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function Post({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }, { label: p.h1.split(':')[0], href: path }];
  const data = graph(
    organization(),
    website(),
    webpage({ path, title: p.title, description: p.description }, 'WebPage'),
    breadcrumb(crumbs),
    blogPosting(p, path),
  );
  return (
    <>
      <JsonLd data={data} />
      <div className="sf-pagehead">
        <div className="sf-wrap sf-narrow">
          <nav className="sf-crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/blog/">Blog</Link></li>
              <li><span aria-current="page">Guide</span></li>
            </ol>
          </nav>
          <h1>{p.h1}</h1>
          <p className="sf-lead">{p.lead}</p>
          <p className="sf-post-meta">
            <span>By the <Link href="/about/">Support team</Link></span>
            <span>Published <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
            <span>Updated <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
          </p>
        </div>
      </div>
      <Section>
        <div className="sf-post-body sf-prose sf-narrow">
          <Blocks blocks={p.blocks} />
        </div>
      </Section>
      <CtaBand
        title="Test it on your own evening"
        text="Ask for a free trial on WhatsApp and run the checks from this guide on your own TV."
        waText="Hello Sofa TV, I would like a free trial. My device is: "
        waLabel="Try it free on WhatsApp first"
        href="/blog/"
        hrefLabel="more IPTV guides"
      />
    </>
  );
}
