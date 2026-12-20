// Central site facts. Only confirmed facts live here (playbook section 4).
export const site = {
  name: 'Sofa TV',
  url: 'https://www.sofatv.shop',
  domain: 'sofatv.shop',
  alternateNames: ['SofaTV', 'Sofa IPTV', 'Sofa TV IPTV', 'sofatv'],
  tagline: 'One IPTV subscription for every screen in the house',
  whatsapp: '212753936672', // used only inside wa.me links, never shown as text
  published: '2026-12-18',
  updated: '2026-12-18',
  facts: {
    channels: '40,000+',
    vod: '200,000+',
    uptime: '99.9%',
    refundDays: 5,
    lowestMonthly: '$5.75',
    regions: 'USA, Canada and Europe',
  },
};

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const wa = {
  trial: 'Hello Sofa TV, I would like to try it free first. At home we watch on this many screens: ; my device is: ',
  help: 'Hello Sofa TV, I need help with my subscription. The problem is: ',
  general: 'Hello Sofa TV, I have a question about your IPTV plans: ',
  reseller: 'Hello Sofa TV, I am interested in the reseller credit packages: ',
};

export const nav = {
  main: [
    { href: '/pricing/', label: 'Pricing' },
    { href: '/channels/', label: 'Channels' },
    { href: '/features/', label: 'Features' },
    { href: '/setup/', label: 'Setup' },
    { href: '/reseller/', label: 'Reseller' },
    { href: '/support/', label: 'Support' },
  ],
  more: [
    { href: '/devices/', label: 'Devices' },
    { href: '/free-trial/', label: 'Free trial' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/blog/', label: 'Blog' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
  ],
  policies: [
    { href: '/terms/', label: 'Terms of service' },
    { href: '/privacy/', label: 'Privacy policy' },
    { href: '/refund/', label: 'Refund policy' },
    { href: '/dmca/', label: 'DMCA' },
  ],
};
