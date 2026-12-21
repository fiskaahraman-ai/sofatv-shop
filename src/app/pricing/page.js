import PricingCards from '@/components/PricingCards';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, SectionHead, CtaBand } from '@/components/Shell';
import { Table } from '@/components/Blocks';
import { meta } from '@/data/meta';
import { buildMetadata, organization, website, webpage, breadcrumb, service, graph } from '@/lib/seo';
import { rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.pricing);

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Pricing', href: '/pricing/' }];

const perMonthRows = [
  ['3 months', '$11.67', '$21.00', '$35.00'],
  ['6 months', '$8.17', '$14.70', '$24.50'],
  ['12 months', '$5.75', '$10.35', '$17.25'],
];

export default function PricingPage() {
  const data = graph(
    organization(),
    website(),
    webpage({ path: '/pricing/', title: meta.pricing.title, description: meta.pricing.description }),
    breadcrumb(crumbs),
    service(),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="IPTV subscription plans, priced by the screens your household uses"
        lead="These IPTV subscription plans share one lineup of 40,000+ live channels and 200,000+ movies and series in 4K. Choose 3, 6 or 12 months, then choose how many screens play at the same time. The lowest price is $5.75 a month on the 12-month plan with one screen. Prices are in US dollars."
      />
      <Section>
        <SectionHead title="How many screens play at once in your home?" intro="Switch the screens above the cards and the prices below update. Two screens cost twice the one-screen price minus 10%; three screens cost three times the one-screen price." />
        <PricingCards idPrefix="plans" />
      </Section>
      <Section alt>
        <div className="sf-prose sf-narrow">
          <h2>What IPTV subscription plans cost per month</h2>
          <p>The same prices turned into a monthly figure, so you can compare plan lengths and screen counts without a calculator.</p>
          <Table caption="Monthly equivalent in US dollars" head={['Plan', '1 screen', '2 screens', '3 screens']} rows={perMonthRows} />
          <h2>Before you order</h2>
          <ul className="sf-list">
            <li>{rich('Not sure which size fits? Read [which plan fits your household](/#household), with three typical homes.')}</li>
            <li>{rich('Not sure about the lineup or your device? [Test an IPTV free trial before you choose](/free-trial/) on WhatsApp.')}</li>
            <li>{rich('Count the screens that play together, not the TVs you own: [how many IPTV connections your household needs](/blog/how-many-iptv-connections/).')}</li>
            <li>{rich('See how a plan compares with a cable bill in [IPTV vs cable cost worked out for a year](/blog/iptv-vs-cable-cost/).')}</li>
            <li>{rich('Check [IPTV supported devices for your TV](/devices/) first, then follow the [IPTV setup guide for your device](/setup/).')}</li>
            <li>{rich('Know what you get: [IPTV subscription features in every plan](/features/) and [the IPTV channel list by category](/channels/).')}</li>
          </ul>
          <h2>Refunds</h2>
          <p>{rich('Every plan has a 5-day refund window for technical problems that stay unresolved. The [refund policy](/refund/) explains how to claim it. Questions about payment or screens are answered in the [IPTV FAQ answers](/faq/).')}</p>
          <p>{rich('Selling to your own clients? See the [IPTV reseller program credits](/reseller/). Back to the [family IPTV subscription overview](/).')}</p>
        </div>
      </Section>
      <CtaBand
        title="Ready to order?"
        text="Press the order button on one of the IPTV subscription plans and WhatsApp opens with your choice written for you. Support replies at any hour."
        waText="Hello Sofa TV, I have a question about the plans: "
        waLabel="Ask before you order"
        href="/free-trial/"
        hrefLabel="try the trial first"
      />
    </>
  );
}
