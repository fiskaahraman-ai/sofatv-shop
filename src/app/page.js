import Link from '@/components/Link';
import Img, { preloadHero } from '@/components/Img';
import PricingCards from '@/components/PricingCards';
import JsonLd from '@/components/JsonLd';
import { Section, SectionHead, CtaBand, Reel } from '@/components/Shell';
import { Cards, Faq, Steps, Table } from '@/components/Blocks';
import { IconChat, IconCheck } from '@/components/Icons';
import { imageAlt } from '@/data/images';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { site, waLink, wa } from '@/config/site';
import { buildMetadata, organization, website, webpage, service, faqPage, graph } from '@/lib/seo';
import { plain, rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.home);

const faq = [
  { q: 'How much is Sofa TV, and what is the lowest monthly price?', a: 'The entry price is $35 for 3 months on one screen. The cheapest month is $5.75, which is the 12-month plan at $69. [All plans and screens](/pricing/) are on one page.' },
  { q: 'Can I try Sofa TV before I pay?', a: 'Yes, a free trial is available on request through WhatsApp. Send your device and country and you get a login. The [IPTV free trial page](/free-trial/) says what to test.' },
  { q: 'How many screens can watch at the same time?', a: 'One, two or three, depending on the plan you pick. You count the screens that play together, not the devices that have the app. See [how many IPTV connections a home needs](/blog/how-many-iptv-connections/).' },
  { q: 'Is it Sofa TV, SofaTV or Sofa IPTV?', a: 'We write Sofa TV. People also search for SofaTV and Sofa IPTV, and all of them reach sofatv.shop.' },
  { q: 'What if the service stops working on my device?', a: 'Message support on WhatsApp at any hour. A 5-day refund window covers technical problems that stay unresolved. The [fix table for IPTV not working](/support/) lists the common faults first.' },
];

const steps = [
  { title: 'Choose your plan', body: 'Pick 3, 6 or 12 months and one, two or three screens, then send the order on WhatsApp.' },
  { title: 'Receive your login', body: 'We reply with a server URL, username and password, an M3U link, or a portal URL for a MAG box.' },
  { title: 'Install a player on each TV', body: 'Use the store of the device, then follow the [step-by-step setup for your TV](/setup/) with its menu names.' },
  { title: 'Open the guide and play', body: 'Channels load first, then films and series, then the TV guide. Start with the group the family watches most.' },
];

const postCards = {
  'iptv-buffering-at-night': { title: 'Why a stream stalls at 8 pm', body: 'A pattern-by-pattern test, a speed table per screen and the details to send support.', link: 'Why evenings stall and what to test' },
  'iptv-vs-cable-cost': { title: 'IPTV against a cable bill', body: 'A worksheet for your own bill, then our plan prices worked out per month.', link: 'The cable bill worksheet' },
  'how-many-iptv-connections': { title: 'Screens, not TVs', body: 'What a connection means and three real evenings, counted for one, two and three screens.', link: 'Counting screens, not TVs' },
};

const households = [
  ['One person, one TV', '1 screen', '$69', '$5.75'],
  ['A couple, living room and bedroom', '2 screens', '$124.20', '$10.35'],
  ['A family: living room, kids room and a phone', '3 screens', '$207', '$17.25'],
];

export default function Home() {
  preloadHero('hall');
  const data = graph(
    organization(),
    website(),
    webpage({ path: '/', title: meta.home.title, description: meta.home.description }),
    service(),
    faqPage(faq.map((f) => ({ q: f.q, a: plain(f.a) }))),
  );
  return (
    <>
      <JsonLd data={data} />

      <section className="sf-hero">
        <div className="sf-hero-img">
          <Img name="hall" alt={imageAlt.hall} sizes="100vw" priority />
        </div>
        <div className="sf-wrap sf-hero-inner">
          <div className="sf-hero-copy">
            <h1><span className="sf-nowrap">Sofa TV</span> is one family IPTV subscription for the living room, the bedroom and every phone</h1>
            <p className="sf-hero-lead">
              Sofa TV is a family IPTV subscription: one plan for the screens your household watches in the same evening.
              You get 40,000+ live channels and 200,000+ movies and series in 4K, from $5.75 a month on the 12-month plan.
              See the <Link href="/channels/">IPTV channel list for USA and Canada</Link> or <a href="#household">which plan fits your household</a>.
            </p>
            <div className="sf-hero-actions">
              <Link className="sf-btn" href="/pricing/">Pick your household’s plan</Link>
              <a className="sf-btn sf-btn--light" href={waLink(wa.trial)} target="_blank" rel="noopener noreferrer">
                <IconChat width={20} height={20} /> Try it free on WhatsApp first
              </a>
            </div>
            <ul className="sf-facts">
              <li>Up to 4K</li>
              <li>1, 2 or 3 screens</li>
              <li>24/7 WhatsApp support</li>
            </ul>
          </div>
        </div>
      </section>

      <Section>
        <SectionHead
          title="Sofa IPTV family subscription plans: one, two or three screens"
          intro="Every plan has the same channels, movies and features. Choose how long it runs and how many screens play at once in your home. Prices are in US dollars."
        />
        <PricingCards idPrefix="home-plans" />
        <p className="sf-plan-foot">
          {rich('Not sure how many screens? [See which plan fits your household](/#household). Every plan has a 5-day refund window for unresolved technical problems, and the [IPTV subscription features on every plan](/features/) list the rest. [IPTV subscription plans by length and screens](/pricing/) sit side by side on the plans page.')}
        </p>
      </Section>

      <Section alt id="household">
        <SectionHead
          title="Which plan fits your household?"
          intro="Count the screens that play in the same evening, not the TVs you own. A family IPTV subscription is priced on that count; here are three typical homes on the 12-month plan."
        />
        <Table
          caption="Household, screens and the 12-month price"
          head={['Household', 'Screens', '12 months', 'Per month']}
          rows={households}
        />
        <p>
          {rich('Not sure how to count? [How many IPTV connections a house needs](/blog/how-many-iptv-connections/) works through three real evenings, and [IPTV vs cable cost for a whole year](/blog/iptv-vs-cable-cost/) puts the yearly cost next to a cable bill.')}
        </p>
      </Section>

      <Section>
        <SectionHead
          title="What the whole family can watch"
          intro="40,000+ live channels in six groups, and 200,000+ movies and series on demand. Where each group starts and how the guide works is explained on the channels page."
        />
        <Cards
          cols={3}
          items={[
            { icon: 'ball', title: 'Sports', body: 'Match-day channels from North America and Europe, in Full HD and 4K where offered.' },
            { icon: 'film', title: 'Movies and series', body: 'Film channels all day and an on-demand library you can start any time.' },
            { icon: 'kids', title: 'Kids', body: 'A group of its own, so a child can be pointed to one list.' },
            { icon: 'news', title: 'News', body: 'Local and international news channels for the morning and the evening.' },
            { icon: 'globe', title: 'International', body: 'Channels in many languages for homes that watch in more than one.' },
            { icon: 'tv', title: 'TV guide', body: 'A programme grid for live channels, loaded after the first start.' },
          ]}
        />
        <p className="sf-after-cards">
          {rich('Want the detail? The [IPTV channel list by category](/channels/) page explains each group, and [the full feature table](/features/) lists them line by line.')}
        </p>
      </Section>

      <Section alt>
        <SectionHead
          title="Movie night on every screen"
          intro="Use the big TV for the film, a tablet in the kitchen for the match, a phone on the train. The same login runs on each, up to the number of screens in your plan."
        />
        <Reel />
      </Section>

      <Section>
        <SectionHead
          title="From order to first channel, in four steps"
          intro="From order to first channel usually takes a quarter of an hour per TV."
        />
        <Steps items={steps} />
        <p className="sf-after-cards">
          {rich('Check that your TV or box is on the [IPTV supported devices list](/devices/) before you order, and [ask for a free trial on WhatsApp](wa:trial) if you want to see it first.')}
        </p>
      </Section>

      <Section alt>
        <div className="sf-split">
          <div>
            <h2>Why a family picks Sofa TV</h2>
            <ul className="sf-checks">
              {[
                'A family IPTV subscription priced per screen, so a household of one pays for one.',
                'The same login on every TV, phone and tablet in the house.',
                'Xtream Codes and M3U logins, so almost any player works.',
                'Support on WhatsApp at any hour, with a person replying.',
                'A free trial on request and a 5-day refund window for unresolved technical problems.',
              ].map((t) => (
                <li key={t}><IconCheck width={20} height={20} />{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Common questions</h2>
            <Faq items={faq} />
            <p className="sf-after-cards">{rich('The [IPTV FAQ with every answer](/faq/) covers devices, logins and refunds in full.')}</p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead title="Three evening reads from the support team" intro="Short guides for a family home, each with a worked table." />
        <div className="sf-cards sf-cards--3">
          {posts.map((p) => (
            <article key={p.slug} className="sf-card">
              <h3>{postCards[p.slug].title}</h3>
              <p>{postCards[p.slug].body}</p>
              <Link className="sf-card-link" href={`/blog/${p.slug}/`}>{postCards[p.slug].link}</Link>
            </article>
          ))}
        </div>
        <p className="sf-after-cards">{rich('More on the [IPTV guides and tips from our blog](/blog/).')}</p>
      </Section>

      <CtaBand
        title="Try it on your own sofa first"
        text="Ask for a free trial on WhatsApp to see the family IPTV subscription on your own TV, or learn [who is behind Sofa TV](/about/) and how the [IPTV reseller program credit packages](/reseller/) work. When a stream stops, see [what to do when IPTV is not working](/support/)."
        waText={wa.trial}
        waLabel="Try it free on WhatsApp first"
      />
    </>
  );
}
