import { notFound } from 'next/navigation';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { Steps, Table } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { guides, guideByKey } from '@/data/guides';
import { guideMeta } from '@/data/meta';
import { site, wa } from '@/config/site';
import { buildMetadata, organization, website, webpage, breadcrumb, howTo, graph } from '@/lib/seo';
import { rich, plain } from '@/lib/rich';

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ device: `iptv-${g.key}` }));

const keyOf = (device) => device.replace(/^iptv-/, '');

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = guideByKey(keyOf(device));
  if (!g) return {};
  return buildMetadata({ path: `/setup/iptv-${g.key}/`, ...guideMeta[g.key] });
}

const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = guideByKey(keyOf(device));
  if (!g) notFound();
  const path = `/setup/iptv-${g.key}/`;
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Setup', href: '/setup/' }, { label: g.device, href: path }];
  const data = graph(
    organization(),
    website(),
    webpage({ path, ...guideMeta[g.key] }),
    breadcrumb(crumbs),
    howTo({
      name: g.h1,
      description: plain(g.lead),
      steps: g.steps.map((s) => ({ title: s.title, plain: plain(s.body) })),
    }),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead crumbs={crumbs} h1={g.h1} lead={g.lead} updated={{ iso: g.updated, label: fmtDate(g.updated) }} />
      <Section narrow>
        <h2>What you need before you start</h2>
        <ul className="sf-list">{g.need.map((n, i) => <li key={i}>{rich(n)}</li>)}</ul>
      </Section>
      <Section alt narrow>
        <h2>{g.kw}: the steps, with the menu names</h2>
        <Steps items={g.steps} />
      </Section>
      <Section narrow>
        <h2>If a step fails</h2>
        <p>Find the step number where you are stuck. Each row names the symptom and the fix that works most often.</p>
        <Table head={['Step', 'What you see', 'What to do']} rows={g.fails} caption={`Fixes for ${g.device}`} />
        <h2>Where to go next</h2>
        <p>{rich(g.related)}</p>
      </Section>
      <CtaBand
        title={`Need a hand with ${g.device}?`}
        text={`If your ${g.kw} stops at a step, send us the model and the step you reached. We answer on WhatsApp around the clock.`}
        waText={`Hello Sofa TV, I need help with setup on ${g.device}. I am at step: `}
        waLabel="Get setup help"
      />
    </>
  );
}
