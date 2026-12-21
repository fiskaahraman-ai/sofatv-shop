// Content pages served by app/[slug]/page.js. Every block uses the markup of src/lib/rich.jsx.
// Facts: only the confirmed ones (playbook section 4). No channel names, no licensing wording, no ratings.
import { guides } from './guides.js';

const guideLinkText = {
  firestick: 'Firestick IPTV setup steps',
  'android-tv': 'Android TV IPTV setup steps',
  'samsung-tv': 'Samsung Smart TV IPTV setup steps',
  'lg-tv': 'LG webOS TV IPTV setup steps',
  'apple-tv': 'Apple TV IPTV setup steps',
  'mag-box': 'MAG box IPTV setup steps',
  iphone: 'iPhone and iPad IPTV setup steps',
  'android-phone': 'Android phone and tablet IPTV setup steps',
  'windows-pc': 'Windows PC IPTV setup steps',
  mac: 'Mac IPTV setup steps',
};
const hubLinkText = {
  firestick: 'IPTV setup for Firestick and Fire TV',
  'android-tv': 'IPTV setup for Android TV and Google TV',
  'samsung-tv': 'IPTV setup for Samsung Smart TV',
  'lg-tv': 'IPTV setup for LG webOS TV',
  'apple-tv': 'IPTV setup for Apple TV',
  'mag-box': 'IPTV setup for a MAG box',
  iphone: 'IPTV setup for iPhone and iPad',
  'android-phone': 'IPTV setup for Android phone and tablet',
  'windows-pc': 'IPTV setup for Windows PC',
  mac: 'IPTV setup for Mac',
};
const xtreamLinkText = {
  firestick: 'Firestick login steps',
  'android-tv': 'Android TV login steps',
  'samsung-tv': 'Samsung and LG smart TV entry',
  'lg-tv': 'LG webOS entry',
  'apple-tv': 'Apple TV entry',
  'mag-box': 'the portal setup on a MAG box',
  'windows-pc': 'desktop player entry on Windows',
  mac: 'desktop player entry on Mac',
};
const guideCell = (g, text) => `[${text}](/setup/iptv-${g.key}/)`;

export const pages = {
  channels: {
    meta: 'channels',
    h1: 'The IPTV channel list: six groups the whole family can browse',
    lead: 'The Sofa TV IPTV channel list holds more than 40,000 live channels for USA and Canada households, with Europe and the rest of the world alongside. We describe the lineup by category, not by channel name, because the list moves and a fixed list on a web page would be out of date within weeks. Beside live TV sit 200,000+ movies and series on demand and a TV guide.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Channels', href: '/channels/' }],
    sections: [
      {
        alt: false,
        blocks: [
          { t: 'h2', x: 'How the IPTV channel list is organised into six groups' },
          { t: 'p', x: 'Every channel sits in one of the groups below inside the player. The count of 40,000+ includes channels in many languages, so a large share of it will not matter to you. The groups are what you will actually browse.' },
          {
            t: 'cards',
            cols: 3,
            items: [
              { icon: 'ball', title: 'Sports', body: 'Live sport channels and match-day feeds from North America, Europe and further afield. Pick this group first on a match evening.' },
              { icon: 'film', title: 'Movies', body: 'Channels that run films around the clock, next to the on-demand film library of 200,000+ titles with series.' },
              { icon: 'tv', title: 'Series', body: 'Drama, comedy and reality channels, plus on-demand series you can start from episode one.' },
              { icon: 'kids', title: 'Kids', body: 'Children\'s channels in their own group, so a young viewer can be pointed to one list and stay in it.' },
              { icon: 'news', title: 'News', body: 'Local and international news channels, useful in the morning and at six o\'clock.' },
              { icon: 'globe', title: 'International', body: 'Channels in many languages and from many countries, for households that watch in more than one language.' },
            ],
          },
        ],
      },
      {
        alt: true,
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Live TV and on demand are separate lists' },
          { t: 'p', x: 'Live channels follow the TV guide and play what is on now. The on-demand library of movies and series plays any time you start it. Both come with every plan, so you do not choose between them. Picture quality is 4K and Full HD where the source provides it; not every channel is in 4K, and a stream in 4K needs more speed, which the [IPTV subscription features such as EPG and 4K](/features/) page puts in numbers.' },
          {
            t: 'table',
            caption: 'Where to look in the player for each need',
            head: ['If you want', 'Open', 'What to check in the first week'],
            rows: [
              ['A match tonight', 'Live TV, Sports group', 'Start the channel five minutes early and watch the first minutes on your usual device.'],
              ['Something for the children', 'Live TV, Kids group', 'Confirm the group is clean to your taste before the child uses it.'],
              ['A film for the evening', 'Movies, then on demand', 'Search by title; try one older and one newer film.'],
              ['The news in another language', 'International group', 'Check that the language you need is in the list, because coverage varies by language.'],
              ['A programme you missed', 'TV guide (EPG)', 'Scroll back in the guide for a programme on the same channel.'],
            ],
          },
        ],
      },
      {
        alt: false,
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Check the lineup before you pay' },
          { t: 'p', x: 'A list of numbers does not tell you whether your channels are there. An [IPTV free trial on WhatsApp](/free-trial/) lets you open the real list on your own device and look for what you watch. If a group does not load, the [fixes when channels will not load](/support/) list the causes, and the quality depends partly on your line.' },
          { t: 'p', x: 'The [Xtream Codes or M3U login](/xtream-codes-vs-m3u/) you enter decides how the list is laid out in some apps, with Xtream Codes giving separate live, movie and series sections. If you are weighing this against a cable package, [replacing a cable lineup](/blog/iptv-vs-cable-cost/) shows the cost side, and [IPTV subscription plans by length](/pricing/) compare 3, 6 and 12 months.' },
          { t: 'note', x: 'We keep this IPTV channel list to categories, not channel names or logos. The mix of channels changes over time, and a fixed list would not stay true. Ask during the trial if there is a specific kind of channel you need.' },
        ],
      },
    ],
    cta: { title: 'See the real list on your own screen', text: 'Ask for a free trial on WhatsApp and open the IPTV channel list on the device you use every day.', waText: 'Hello Sofa TV, I would like to see the channel list in a free trial. My device is: ', waLabel: 'Try it free on WhatsApp first', href: '/devices/', hrefLabel: 'check IPTV supported devices' },
  },

  features: {
    meta: 'features',
    h1: 'IPTV subscription features: what a household gets on every Sofa TV plan',
    lead: 'This page lists the IPTV subscription features included in every Sofa TV plan, so you can compare them with any other seller line by line. Every plan has the same features; the only things that change are the length of the plan and the number of screens. The table says where you can check each item yourself.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Features', href: '/features/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'IPTV subscription features included in every plan' },
          {
            t: 'table',
            caption: 'Features, what each one means and where you can check it',
            head: ['Feature', 'What it means', 'Where to check it'],
            rows: [
              ['Live channels', '40,000+ channels in the player', 'Live TV tab, in the first week of use'],
              ['On demand', '200,000+ movies and series', 'Movies and Series tabs'],
              ['Picture quality', '4K and Full HD streams, where the channel provides them', 'Player quality indicator on a channel'],
              ['TV guide (EPG)', 'A programme grid for live channels', 'Guide screen of the player'],
              ['Logins', 'Xtream Codes and M3U', 'The message we send after you order'],
              ['Server uptime', '99.9% uptime', 'Report an outage to support with the time'],
              ['Support', '24/7 on WhatsApp', 'Message us at any hour'],
              ['Free trial', 'On request through WhatsApp', 'Ask before you buy'],
              ['Refund window', '5 days, for technical problems that stay unresolved', 'Terms on the [refund page](/refund/) and the plans'],
              ['Regions', 'USA, Canada and Europe', 'Ask if you live elsewhere'],
            ],
          },
          { t: 'h2', x: 'What 4K means in practice' },
          { t: 'p', x: 'A 4K stream carries about four times the pixels of Full HD, so it needs more speed and a screen that can show it. As a rule of thumb a 4K stream wants around 25 Mbps and Full HD around 8 Mbps, per screen. This is a general streaming rule, not a Sofa TV measurement, and the table in [why IPTV buffering at night happens](/blog/iptv-buffering-at-night/) turns it into a sizing method for your house.' },
          { t: 'h2', x: 'Xtream Codes and M3U: why both are offered' },
          { t: 'p', x: 'Players differ. Some want a server URL with a username and password (Xtream Codes), and some only accept one long playlist link (M3U). Offering both means we can match your device instead of asking you to change it. The page on [Xtream Codes vs M3U in detail](/xtream-codes-vs-m3u/) shows which one each kind of player prefers.' },
          { t: 'h2', x: 'The TV guide, and why it can be empty on day one' },
          { t: 'p', x: 'The guide downloads after the channel list, and a big list can take a few minutes the first time. A guide that stays empty after that is worth a message to support with the player name. A handful of channels may have no guide data even when the rest are fine.' },
          { t: 'h2', x: 'Screens, plan lengths and what they change' },
          { t: 'p', x: 'The screens you choose set how many streams can play at the same moment. The plan length sets the monthly cost. The IPTV subscription features above stay the same. Look at the [IPTV subscription plans with the same features](/pricing/) when you are ready, check the [IPTV supported devices behind these features](/devices/) for compatibility, and browse [the IPTV channel list and VOD lineup](/channels/) by category.' },
        ],
      },
    ],
    cta: { title: 'Test the features on your own device', text: 'The free trial runs the same service as a paid plan, so what you see in the first hour is what you would buy.', waText: 'Hello Sofa TV, I would like a free trial to check the features. My device is: ', waLabel: 'Try it free on WhatsApp first', href: '/setup/', hrefLabel: 'read the setup steps' },
  },

  devices: {
    meta: 'devices',
    h1: 'IPTV supported devices: check your TV or box before you pay',
    lead: 'Which IPTV supported devices work with Sofa TV? Any screen that can run a player app that accepts Xtream Codes or an M3U link, plus MAG boxes through a portal. The table gives the type of login each device uses and a link to its steps. App availability depends on the model, the system version and your region, so the first step on any device is to see what its store offers.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Devices', href: '/devices/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'IPTV supported devices at a glance: the compatibility table' },
          {
            t: 'table',
            caption: 'Ten kinds of device, the login each one uses and where the steps are',
            head: ['Device', 'Where you find a player', 'Login used', 'Steps'],
            rows: guides.map((g) => [
              g.device,
              {
                firestick: 'Amazon Appstore, or Downloader',
                'android-tv': 'Google Play Store',
                'samsung-tv': 'Apps panel on Tizen',
                'lg-tv': 'LG Content Store on webOS',
                'apple-tv': 'App Store on tvOS',
                'mag-box': 'Built in, no app needed',
                iphone: 'App Store',
                'android-phone': 'Google Play',
                'windows-pc': 'VLC or a desktop player',
                mac: 'VLC or a macOS player',
              }[g.key],
              g.login,
              guideCell(g, guideLinkText[g.key]),
            ]),
          },
          { t: 'h2', x: 'Older TVs and devices that are not on the list' },
          { t: 'p', x: 'A television without an app store is not a dead end. A Firestick or an Android TV box plugged into an HDMI port turns almost any screen with HDMI into a supported device. Game consoles, set-top boxes from a cable company and some very old smart TVs are the ones that usually do not have a player. If you are unsure, ask on WhatsApp with the exact model name before you buy.' },
          { t: 'p', x: 'If your device is not in the table, see [a device that is not on the list](/support/) for what to send us. We tell you honestly if it will not work, and the refund window of 5 days for unresolved technical problems applies to the plan.' },
          { t: 'h2', x: 'Picking the right device for the TV in each room' },
          { t: 'ul', items: [
            'Main living-room TV: a Firestick, an Android TV box or an Apple TV, on a network cable if you can.',
            'Bedroom TV: a Firestick is the least expensive way to add a supported device.',
            'A phone or tablet: a player from the App Store or Google Play, for use away from the TV.',
            'A computer: VLC with an M3U link, or a desktop player with Xtream details.',
          ] },
          { t: 'p', x: 'All the steps hang together on the [IPTV setup guide for each device](/setup/), which also lists what to have ready, and the screens you can use at the same time depend on the plan. A screen that is not among the IPTV supported devices above can usually join through a Firestick.' },
        ],
      },
    ],
    cta: { title: 'Not sure your model is supported?', text: 'Send us the exact model name on WhatsApp and we say yes or no before you order.', waText: 'Hello Sofa TV, can you tell me if this device works with your IPTV? The model is: ', waLabel: 'Ask about my device', href: '/free-trial/', hrefLabel: 'try it free first' },
  },

  setup: {
    meta: 'setup',
    h1: 'IPTV setup guide: pick the device, then follow its steps',
    lead: 'This IPTV setup guide is a map: pick your device, follow its steps, and check the fault table if something stops. Whatever the device, the job has the same four parts, which are a player app, a login type, your details and a first load of the lists. Allow ten to fifteen minutes for each screen.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Setup', href: '/setup/' }],
    sections: [
      {
        narrow: false,
        blocks: [
          { t: 'h2', x: 'Pick your device from the IPTV setup guide' },
          {
            t: 'cards',
            cols: 2,
            items: guides.map((g) => ({
              title: g.device,
              body: `${g.short}. Login: ${g.login}.`,
              href: `/setup/iptv-${g.key}/`,
              linkText: hubLinkText[g.key],
            })),
          },
        ],
      },
      {
        alt: true,
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What to have in hand before you start' },
          { t: 'ol', items: [
            'The login that Sofa TV sent you on WhatsApp: server URL, username and password, or an M3U link, or a portal URL for a MAG box.',
            'The device connected to the network, by cable where possible, and updated to its current system version.',
            'Free storage on the device, around 500 MB for a player and its lists.',
            'Ten minutes without interruptions, because a first load of 40,000+ channels takes a while.',
          ] },
          { t: 'p', x: 'Do not have the login yet? [Ask for an IPTV free trial](/free-trial/) and we send one, so you can follow the steps with a real login rather than a sample.' },
        ],
      },
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'The same four steps on every device' },
          { t: 'steps', items: [
            { title: 'Install a player', body: 'Use the device\'s own store: Appstore or Downloader on Fire TV, Google Play on Android, the App Store on Apple devices, the Apps panel on Samsung, the Content Store on LG.' },
            { title: 'Choose the login type', body: 'Pick Xtream Codes if the player offers it, otherwise the M3U link. The [Xtream Codes vs M3U comparison](/xtream-codes-vs-m3u/) page gives a table by device.' },
            { title: 'Type your details', body: 'Enter the server URL, username and password exactly as sent, without spaces at the ends. A long link is easier to paste from a phone message than to type on a remote.' },
            { title: 'Wait for the first load', body: 'Channels appear first, then movies and series, then the guide. Start one live channel, one film and look at the guide before you close the app.' },
          ] },
          { t: 'p', x: 'If setup stops with an error, open the [error table for IPTV not working](/support/) for the symptom you see. The [IPTV supported devices table](/devices/) shows whether your model is on the list. For tips that reach beyond one device, the [setup tips on the blog](/blog/) include a speed test method and a way to size your connection. Keep this IPTV setup guide open on a phone while you work on the TV.' },
        ],
      },
    ],
    cta: { title: 'Stuck on a step?', text: 'Tell us the device and the step on WhatsApp, with a photo of the screen. We answer around the clock.', waText: 'Hello Sofa TV, I am stuck during setup. My device is: ', waLabel: 'Get setup help', href: '/support/', hrefLabel: 'open the fix table' },
  },

  support: {
    meta: 'support',
    h1: 'IPTV not working? Find what the screen shows and follow the fix',
    lead: 'IPTV not working is rarely a mystery: the symptom tells you where to look. The table below maps the common symptoms to their likely cause and a fix you can try in a few minutes, and the second half tells you what to send us on WhatsApp when the fix does not hold. Support is open 24/7.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Support', href: '/support/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'IPTV not working: symptom, cause and fix' },
          {
            t: 'table',
            caption: 'The common faults, in the order they usually happen',
            head: ['Symptom', 'Likely cause', 'Fix'],
            rows: [
              ['Black screen after login', 'The player has not finished loading, or the stream address is wrong', 'Wait two minutes, then open a different channel. If all are black, reinstall the player and re-enter the login.'],
              ['Login failed or invalid credentials', 'A typo in the server URL, the username or the password', 'Retype all three by hand. Match capital letters and remove spaces at the ends. Check [wrong login type](/xtream-codes-vs-m3u/) if the player has Xtream and M3U options.'],
              ['Playlist loads but is empty', 'First load not finished, or the wrong tab is open', 'Open the Live TV tab, refresh the playlist in the player settings, restart the app.'],
              ['Stalls only in the evening', 'Busy network at home or in the street', 'Run the cable test in [why IPTV buffering at night happens](/blog/iptv-buffering-at-night/).'],
              ['No TV guide', 'The guide is still downloading, or the player has no guide address', 'Refresh the guide from the player settings; give the first load a few minutes.'],
              ['One channel is dead, the rest play', 'A fault on that channel', 'Report the channel name and the time to us. Other channels in the same group are the interim workaround.'],
              ['App will not install on Fire TV', 'Not enough storage, or unknown apps not allowed', 'Follow [Fire TV fixes in detail](/setup/iptv-firestick/) for the storage and the unknown apps switch.'],
              ['Works on Wi-Fi in one room only', 'Weak signal in the other room', 'Move the router, add a mesh node, or run a cable to that TV.'],
              ['Sound out of sync', 'Player decoder setting', 'Change the audio delay in the player, or switch the decoder from hardware to software.'],
            ],
          },
        ],
      },
      {
        alt: true,
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Fixes by device' },
          { t: 'p', x: 'Each device has its own typical fault. A Samsung TV usually fails at the install step, an LG TV at the playlist upload, an Apple TV at typing the login, a MAG box at the portal address and a PC at the player settings. The device guides carry a fault table for each.' },
          { t: 'ul', items: [
            '[Samsung TV app fixes](/setup/iptv-samsung-tv/)',
            '[LG TV app fixes](/setup/iptv-lg-tv/)',
            '[Apple TV sign-in fixes](/setup/iptv-apple-tv/)',
            '[MAG portal fixes](/setup/iptv-mag-box/)',
            '[Windows player fixes](/setup/iptv-windows-pc/)',
            '[Mac player fixes](/setup/iptv-mac/)',
          ] },
          { t: 'p', x: 'Everything else, including a first-time installation, starts on the [IPTV setup guide](/setup/).' },
        ],
      },
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What to send us on WhatsApp' },
          { t: 'p', x: 'A short, complete message gets an answer in one go. Include these four items:' },
          { t: 'ol', items: [
            'The device and the app or player, with its name.',
            'What you see, in one sentence, and a photo or screenshot of the error.',
            'The time it happened and your time zone, and whether it is every channel or one.',
            'Whether you are on Wi-Fi or a cable, and what you already tried from the table.',
          ] },
          { t: 'h2', x: 'When the problem stays unresolved' },
          { t: 'p', x: 'Technical problems that we cannot resolve are covered by a 5-day refund window. The [unresolved-problem refund window](/pricing/) is part of every plan, and the people who answer your message are the same [people behind Sofa TV support](/about/).' },
          { t: 'p', x: 'Other questions, such as the free trial or the number of screens, are answered in the [full IPTV FAQ](/faq/), or you can use the [contact page](/contact/) to see what to include for each topic.' },
        ],
      },
    ],
    cta: { title: 'Send us the details', text: 'For IPTV not working on one screen or on all of them, a photo of the error, the device name and the time are enough to start.', waText: 'Hello Sofa TV, my IPTV is not working. Device: ; what I see: ; since: ', waLabel: 'Message support', href: '/free-trial/', hrefLabel: 'test a fresh trial login' },
  },

  'free-trial': {
    meta: 'freeTrial',
    h1: 'Want an IPTV free trial? One WhatsApp message gets you a login',
    lead: 'An IPTV free trial lets you test the service on your own screen before you pay. You ask on WhatsApp, tell us your device, and we send a login. Whether a trial is available, and for how long, is confirmed in that chat. This page tells you what to send, and what to check in the first hour so the trial answers your real questions.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Free trial', href: '/free-trial/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'How to ask for an IPTV free trial' },
          { t: 'ol', items: [
            'Tap the WhatsApp button below. A message with your question is prepared for you.',
            'Add your device and model, for example a Fire TV Stick 4K or an LG webOS TV, and your country.',
            'Wait for our reply with a login, then follow the steps for your device from the [install before you test](/setup/) section.',
          ] },
          { t: 'p', x: 'A trial login is the same as a paid login in what it shows, so the lists you see are the lists you would buy.' },
          { t: 'h2', x: 'What to test in the first hour' },
          { t: 'p', x: 'The trial is short, so spend it on the things you will actually do. Work through the checklist in order.' },
          { t: 'ul', items: [
            'Open the group you watch most (sports, news, kids) and play three channels for five minutes each.',
            'Look for the two or three channels you could not live without.',
            'Start a film from the on-demand library and a series from its first episode.',
            'Open the TV guide and scroll one day ahead.',
            'If you will use more than one screen, start a second device and play both together.',
            'Run it on your busiest evening if the trial lasts long enough, as the [IPTV buffering at night test](/blog/iptv-buffering-at-night/) describes.',
          ] },
          { t: 'note', x: 'A smooth trial tells you about the lineup and your device, not about every future evening. That is why plans come with a 5-day refund window for technical problems that stay unresolved.' },
          { t: 'h2', x: 'After the trial' },
          { t: 'p', x: 'If it fits, pick the plan length and the number of screens on the [IPTV subscription plans after the trial](/pricing/). If it does not, tell us what failed; the cause is often the device or the Wi-Fi, which we can help with. For the kind of channels you will test, the [lineup you will test](/channels/) page explains the six groups, and the [people behind the trial](/about/) are the same support team you will talk to later.' },
          { t: 'p', x: 'If the trial login will not work on your device, open the [fixes for IPTV not working](/support/) before you write to us.' },
          { t: 'p', x: 'Before you ask, see whether your device is on the [IPTV supported devices check list](/devices/).' },
        ],
      },
    ],
    cta: { title: 'Ask for your free trial now', text: 'One message with your device name is enough to start your IPTV free trial.', waText: wa_trial_text(), waLabel: 'Try it free on WhatsApp first', href: '/pricing/', hrefLabel: 'see the plans first' },
  },

  reseller: {
    meta: 'reseller',
    h1: 'Join the IPTV reseller program and sell monthly credits to your clients',
    lead: 'The Sofa TV IPTV reseller program works with credit packages. You buy credits, and each credit gives one client one month on one connection. Packages run from 120 credits to 600 credits, priced $399 to $1,999. This page shows how to count credits for a real client and what the margin looks like against our own retail prices.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Reseller', href: '/reseller/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'How the IPTV reseller program credits work' },
          { t: 'p', x: 'One credit is one month on one connection. A client who wants 12 months on one screen uses 12 credits. A client who wants 12 months on two screens uses 24. Credits are bought in packages, and you decide the price you charge your own clients.' },
          {
            t: 'table',
            caption: 'Credit packages at both ends of the range',
            head: ['Package', 'Price', 'Cost per credit'],
            rows: [
              ['120 credits', '$399', 'about $3.33'],
              ['600 credits', '$1,999', 'about $3.33'],
            ],
          },
          { t: 'p', x: 'Ask us on WhatsApp for the packages between those two sizes. The cost per credit at both ends is the same, about $3.33, so the size of the package decides cash up front more than price per client.' },
          { t: 'h2', x: 'The margin worksheet' },
          { t: 'p', x: 'Fill in the table with your own selling prices. The example column uses Sofa TV\'s own retail price for one screen, to show how the arithmetic works.' },
          {
            t: 'table',
            caption: 'Margin per client',
            head: ['Line', 'How to get it', 'Example: 12 months, one screen'],
            rows: [
              ['Credits needed', 'Months times screens', '12 credits'],
              ['Your cost', 'Credits times $3.33', 'about $39.96'],
              ['Your selling price', 'What you charge the client', 'Your own figure'],
              ['Margin before your time', 'Selling price minus cost', 'Your figure minus $39.96'],
            ],
          },
          { t: 'p', x: 'For comparison, our own retail price is $69 for 12 months on one screen, shown on the [Sofa TV IPTV subscription plans](/pricing/) page, so your clients will see that number if they look. Decide your price with that in mind.' },
          { t: 'h2', x: 'What a client needs from you' },
          { t: 'ul', items: [
            'The device and setup help: send them the [setup guides](/setup/) for their device.',
            'A clear number of screens: [how many IPTV connections a client needs](/blog/how-many-iptv-connections/) explains it in plain language.',
            'A first contact for faults: you handle the first answer, and we back you up on WhatsApp.',
          ] },
          { t: 'h2', x: 'How to start' },
          { t: 'p', x: 'Message us with the package size you want. We confirm the price and the way credits reach you. If you want to see the retail product first, start at the [Sofa TV family IPTV subscription](/), and if you want to know who you are dealing with, read about [the team you will work with](/about/).' },
        ],
      },
    ],
    cta: { title: 'Talk about a credit package', text: 'Tell us how many clients you expect and we suggest a package size for your IPTV reseller program.', waText: 'Hello Sofa TV, I am interested in the reseller credit packages: ', waLabel: 'Ask about credits', href: '/pricing/', hrefLabel: 'compare retail prices' },
  },

  faq: {
    meta: 'faq',
    h1: 'IPTV FAQ: what a household asks before joining Sofa TV',
    lead: 'This IPTV FAQ answers the questions we hear most before someone subscribes: price, the trial, how many screens a plan covers, refunds, devices and logins. Each answer is short and true to how the service works today. If yours is not here, ask on WhatsApp.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'FAQ', href: '/faq/' }],
    faq: true,
    sections: [
      {
        narrow: false,
        blocks: [
          { t: 'h2', x: 'IPTV FAQ: price, trial, screens, devices and refunds' },
          { t: 'faq', items: [
            { q: 'How much does a Sofa TV subscription cost?', a: 'On one screen the plans are $35 (3 months), $49 (6 months) and $69 (12 months). Add a second screen and they become $63, $88.20 and $124.20, or a third and they reach $105, $147 and $207. The cheapest month is $5.75, on 12 months with one screen. See [every IPTV subscription plan side by side](/pricing/).' },
            { q: 'Can I try it before I pay?', a: 'Yes. A free trial is available on request through WhatsApp. Send your device and country and we reply with a login. See [how the IPTV free trial works](/free-trial/).' },
            { q: 'How many screens can I watch on at once?', a: 'The plan decides: 1, 2 or 3 screens at the same moment. You count the screens playing together, not the devices you own. The reasoning is in [how many IPTV connections a home needs](/blog/how-many-iptv-connections/).' },
            { q: 'How many channels and movies are there?', a: 'More than 40,000 live channels and more than 200,000 movies and series on demand, in 4K and Full HD where the channel provides them. The [IPTV channel list grouped by category](/channels/) explains how they are grouped.' },
            { q: 'Which devices work?', a: 'Fire TV, Android TV and Google TV, Samsung and LG smart TVs, Apple TV, MAG boxes, iPhone, iPad, Android phones and tablets, Windows and Mac. App availability depends on model and region. The [IPTV supported devices table](/devices/) lists the login for each.' },
            { q: 'Do I need a special box?', a: 'No. A device with a player app is enough. A television with no app store can use a Firestick or an Android box on its HDMI port.' },
            { q: 'What is the difference between Xtream Codes and M3U?', a: 'Xtream Codes is a server URL with a username and password that the app uses to build lists and a guide. M3U is a single playlist link. The [Xtream Codes vs M3U table](/xtream-codes-vs-m3u/) says which one each kind of device prefers.' },
            { q: 'What is the refund policy?', a: 'A 5-day refund window covers technical problems that we cannot resolve. Details are on the [refund policy](/refund/) page.' },
            { q: 'Is it written Sofa TV, SofaTV or Sofa IPTV?', a: 'We write Sofa TV. Many people type SofaTV or Sofa IPTV when they search, and all of those lead to this site, sofatv.shop.' },
            { q: 'Which regions do you serve?', a: 'USA, Canada and Europe. If you live elsewhere, ask first on WhatsApp.' },
            { q: 'Can I sell Sofa TV to my own clients?', a: 'Yes, through credit packages. One credit is one month on one connection. See the [IPTV reseller program credit packages](/reseller/).' },
            { q: 'How do I contact support?', a: 'On WhatsApp, 24 hours a day. The [contact page](/contact/) lists what to include so the first reply solves the problem.' },
          ] },
        ],
      },
    ],
    cta: { title: 'Your question is not here?', text: 'If this IPTV FAQ does not cover it, ask on WhatsApp and a person answers, around the clock.', waText: 'Hello Sofa TV, I have a question about your IPTV plans: ', waLabel: 'Ask a question', href: '/about/', hrefLabel: 'about the support team' },
  },

  about: {
    meta: 'about',
    h1: 'About Sofa TV',
    lead: 'Sofa TV sells IPTV subscriptions to households in the USA, Canada and Europe. The idea is simple: one subscription for the whole home, priced per screen, explained plainly, and supported on WhatsApp around the clock.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'About', href: '/about/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What we sell' },
          { t: 'p', x: 'A subscription with 40,000+ live channels, 200,000+ movies and series, 4K and Full HD streams, a TV guide, and Xtream Codes and M3U logins. You pick the plan length (3, 6 or 12 months) and the number of screens (1, 2 or 3). The page that sets this out is the [IPTV subscription plans we sell](/pricing/), and the [IPTV subscription features included](/features/) list each one line by line.' },
          { t: 'h2', x: 'How support works' },
          { t: 'p', x: 'Support runs on WhatsApp, 24 hours a day. There is no ticket queue to join: you send a message with your device and what you see, and a support team member replies. The articles on this site are written by that same team, which is why they are signed as the Support team and not by an individual.' },
          { t: 'h2', x: 'The name' },
          { t: 'p', x: 'The service is called Sofa TV, written as two words. People also search for it as SofaTV, Sofa IPTV or Sofa TV IPTV, and all of them reach this site. Other sellers use similar names. Our only website is sofatv.shop.' },
          { t: 'h2', x: 'What we do not do' },
          { t: 'ul', items: [
            'We do not show reviews, star ratings or customer counts. We offer a free trial and a 5-day refund window for unresolved technical problems, so you can judge the service yourself.',
            'We do not publish channel names or logos, because the lineup changes.',
            'We do not display a phone number on the site. Every contact goes through WhatsApp links.',
          ] },
          { t: 'h2', x: 'Where to go next' },
          { t: 'p', x: 'Start with the [family IPTV subscription for the whole home](/), ask for an [IPTV free trial login](/free-trial/) or, if you want to sell the service to your own clients, see the [IPTV reseller program option](/reseller/).' },
        ],
      },
    ],
    cta: { title: 'Talk to the support team', text: 'Send a message any hour of the day.', waText: 'Hello Sofa TV, I have a question: ', waLabel: 'Message us', href: '/contact/', hrefLabel: 'contact options' },
  },

  contact: {
    meta: 'contact',
    h1: 'Message the Sofa TV support team, day or night',
    lead: 'The fastest way to reach Sofa TV is a WhatsApp message, at any hour of the day. We do not run a phone line or a ticket form. This page shows what to put in the first message for each topic, so that the first reply is the useful one.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What to include, by topic' },
          {
            t: 'table',
            caption: 'First message checklist',
            head: ['Topic', 'Send us', 'Why'],
            rows: [
              ['Free trial', 'Device and model, country', 'We pick the right login type for your device'],
              ['Choosing a plan', 'Number of TVs, how many overlap, plan length', 'We confirm the screens you need'],
              ['A fault', 'Device, app, what you see, time, a photo', 'We can check it against the server'],
              ['Refund', 'The problem, the steps you tried, the date you ordered', 'The 5-day window covers unresolved technical problems'],
              ['Reseller credits', 'Package size and expected clients', 'We confirm price and delivery of credits'],
            ],
          },
          { t: 'p', x: 'Pick a ready-made message with the button below; edit it before you send. The [IPTV setup guide for every device](/setup/) answers installation questions faster than a chat, and the [fix table for IPTV not working](/support/) is the quickest route for a fault.' },
          { t: 'h2', x: 'Hours' },
          { t: 'p', x: 'Support is open 24/7. Replies are not instant at 3 am, but a message waits for a person and is not answered by a form.' },
        ],
      },
    ],
    cta: { title: 'Open WhatsApp', text: 'Your message is prepared; add your device and send it.', waText: 'Hello Sofa TV, I have a question about your IPTV plans: ', waLabel: 'Open WhatsApp', href: '/faq/', hrefLabel: 'read the FAQ first' },
  },

  'xtream-codes-vs-m3u': {
    meta: 'xtream',
    h1: 'Xtream Codes vs M3U: which login should you use?',
    lead: 'Xtream Codes vs M3U comes down to the app: some players want three fields (a server URL, a username and a password) and some want one long link. Both reach the same channels. The tables below explain each field, which login each kind of player prefers, and what to protect.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Setup', href: '/setup/' }, { label: 'Xtream Codes vs M3U', href: '/xtream-codes-vs-m3u/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Xtream Codes vs M3U: the two logins side by side' },
          {
            t: 'table',
            caption: 'Xtream Codes against M3U',
            head: ['Point', 'Xtream Codes', 'M3U'],
            rows: [
              ['What you enter', 'Server URL, username, password', 'One playlist link'],
              ['What the app builds', 'Live, movie and series sections, categories and the TV guide', 'A channel list; the guide may need a separate address'],
              ['Easiest to type', 'Three short fields', 'Easier to paste than to type'],
              ['Best for', 'Players built for IPTV', 'VLC and simple players'],
              ['Changes when', 'Rarely; the app re-reads the server', 'When the link is reissued'],
            ],
          },
          { t: 'h2', x: 'What each Xtream field means' },
          { t: 'ul', items: [
            '**Server URL:** the address of the service, starting with http. Copy it exactly, including the port number if there is one.',
            '**Username:** the account name we send you. It is case-sensitive.',
            '**Password:** also case-sensitive. A single wrong capital is the usual cause of "login failed".',
            '**Name:** a label you choose for the profile. Any name works.',
          ] },
          { t: 'h2', x: 'Which one for my app?' },
          {
            t: 'table',
            caption: 'Pick the login by device',
            head: ['Device or app', 'Use', 'Steps'],
            rows: [
              ['Fire TV with an IPTV player', 'Xtream Codes', `[${xtreamLinkText.firestick}](/setup/iptv-firestick/)`],
              ['Android TV or Google TV player', 'Xtream Codes, or M3U if the app lacks it', `[${xtreamLinkText['android-tv']}](/setup/iptv-android-tv/)`],
              ['Samsung Tizen player', 'The one the app offers, often M3U', `[${xtreamLinkText['samsung-tv']}](/setup/iptv-samsung-tv/)`],
              ['LG webOS player', 'The one the app offers, often M3U', `[${xtreamLinkText['lg-tv']}](/setup/iptv-lg-tv/)`],
              ['Apple TV and iPhone players', 'Xtream Codes', `[${xtreamLinkText['apple-tv']}](/setup/iptv-apple-tv/)`],
              ['MAG box', 'Portal URL tied to the MAC address', `[${xtreamLinkText['mag-box']}](/setup/iptv-mag-box/)`],
              ['VLC on Windows', 'M3U link', `[${xtreamLinkText['windows-pc']}](/setup/iptv-windows-pc/)`],
              ['VLC on Mac', 'M3U link', `[${xtreamLinkText.mac}](/setup/iptv-mac/)`],
            ],
          },
          { t: 'note', x: 'An M3U link contains your username and password inside it. Treat it like a password: do not post it in a forum or a public chat.' },
          { t: 'h2', x: 'If the login does not work' },
          { t: 'p', x: 'A login that fails is almost always a typo. Retype it without a space at either end, and check capital letters. If it is still refused, send us the app name and a screenshot; the [playlist that will not load](/support/) section of the fault table lists the other checks. Once it works, the [live channel categories](/channels/) show what the lists contain, and the whole [setup guides by device](/setup/) cover the rest of the steps.' },
        ],
      },
    ],
    cta: { title: 'Not sure which login fits your player?', text: 'Name the app on WhatsApp and we settle Xtream Codes vs M3U for you.', waText: 'Hello Sofa TV, which login should I use with this app: ', waLabel: 'Ask which login', href: '/devices/', hrefLabel: 'see all devices' },
  },

  terms: {
    meta: 'terms',
    h1: 'Terms of service',
    lead: 'These terms describe what a Sofa TV subscription covers and what we expect from you. By ordering, you agree to them.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Terms of service', href: '/terms/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'The service' },
          { t: 'p', x: 'Sofa TV sells a subscription to an IPTV service for the plan length and the number of screens you choose. Features are those listed on the [features page](/features/). Channel and on-demand content changes over time, and we do not promise any single channel.' },
          { t: 'h2', x: 'Screens and use' },
          { t: 'p', x: 'A plan covers the number of screens shown on its card, playing at the same moment. Your login is for your household. Do not share it publicly or resell it unless you hold a reseller arrangement with us.' },
          { t: 'h2', x: 'Payment and delivery' },
          { t: 'p', x: 'You order and pay through the arrangement agreed with support on WhatsApp. We send your login after payment is confirmed. Plan prices are those on the [pricing page](/pricing/) at the time you order.' },
          { t: 'h2', x: 'Refunds' },
          { t: 'p', x: 'A 5-day refund window applies to technical problems that we cannot resolve. The [refund policy](/refund/) explains how to claim it.' },
          { t: 'h2', x: 'Changes and suspension' },
          { t: 'p', x: 'We may update these terms, and the date at the foot of the site shows the last review. We may suspend a login that is used in breach of these terms, for example shared publicly.' },
          { t: 'h2', x: 'Contact' },
          { t: 'p', x: 'Questions about these terms go to support on WhatsApp through the [contact page](/contact/).' },
        ],
      },
    ],
  },

  privacy: {
    meta: 'privacy',
    h1: 'Privacy policy',
    lead: 'This policy explains what information Sofa TV receives, why, and what you can ask us to do with it.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Privacy policy', href: '/privacy/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What we receive' },
          { t: 'p', x: 'When you message us on WhatsApp we receive your WhatsApp number, your name as WhatsApp shows it, and whatever you write. We use it only to answer you, to set up your subscription and to give support.' },
          { t: 'h2', x: 'This website' },
          { t: 'p', x: 'This website does not use advertising or tracking cookies and has no accounts or forms. Our hosting provider may keep standard server logs, such as the address of a request and the time, for security and reliability.' },
          { t: 'h2', x: 'How long we keep it' },
          { t: 'p', x: 'We keep support messages and subscription details for as long as your subscription runs and for a reasonable period afterwards so we can answer a later question. You can ask us to delete them earlier.' },
          { t: 'h2', x: 'Your choices' },
          { t: 'p', x: 'You can ask what we hold about you, ask us to correct or delete it, or tell us to stop contacting you. Message us through the [contact page](/contact/). We do not sell your details.' },
          { t: 'h2', x: 'Third parties' },
          { t: 'p', x: 'WhatsApp is a service provided by another company and has its own privacy rules. Payment is handled through the arrangement agreed in chat, and the provider of that arrangement has its own policy as well.' },
        ],
      },
    ],
  },

  refund: {
    meta: 'refund',
    h1: 'Refund policy',
    lead: 'A Sofa TV subscription has a 5-day refund window for technical problems that stay unresolved. This page explains what that covers and how to claim it.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Refund policy', href: '/refund/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What is covered' },
          { t: 'p', x: 'If you report a technical problem within 5 days of your order and we cannot resolve it, you can ask for a refund. A technical problem is one that stops the service working on a supported device, such as a login that does not work or streams that fail after we have helped you test.' },
          { t: 'h2', x: 'How to claim it' },
          { t: 'ol', items: [
            'Message support on WhatsApp within the 5 days and describe the problem with the device, the time and a photo.',
            'Work through the fixes support suggests. They are usually quick.',
            'If the problem remains, say you want to use the refund window, and we refund the plan.',
          ] },
          { t: 'h2', x: 'What is not covered' },
          { t: 'ul', items: [
            'A change of mind when the service works as described.',
            'A device that is not supported and was not checked with us before ordering; the [device table](/devices/) and a free trial are there to prevent this.',
            'A slow home internet line; the [speed test method](/blog/iptv-buffering-at-night/) shows how to tell the difference.',
          ] },
          { t: 'p', x: 'To avoid a refund question at all, [try the free trial first](/free-trial/).' },
        ],
      },
    ],
  },

  dmca: {
    meta: 'dmca',
    h1: 'DMCA and copyright notices',
    lead: 'Sofa TV respects the rights of content owners. If you are a rights holder and you believe material reachable through our service infringes your rights, this page tells you how to tell us.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'DMCA', href: '/dmca/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What a notice must contain' },
          { t: 'ul', items: [
            'Your name and a way to contact you.',
            'A description of the work you say is infringed.',
            'Where we can find the material, as precisely as you can.',
            'A statement that you act in good faith and that the information in the notice is accurate.',
            'The signature of the rights holder or of a person who acts for them.',
          ] },
          { t: 'h2', x: 'How to send it' },
          { t: 'p', x: 'Send the notice through the [contact page](/contact/) and write DMCA at the start of your message. We read every notice.' },
          { t: 'h2', x: 'What we do' },
          { t: 'p', x: 'When a notice is complete, we review it and act on it. Where it is justified, we remove or disable access to the material. We may tell the affected customer that a notice was received.' },
        ],
      },
    ],
  },
};

function wa_trial_text() {
  return 'Hello Sofa TV, I would like to try it free first. At home we watch on this many screens: ; my device is: ';
}
