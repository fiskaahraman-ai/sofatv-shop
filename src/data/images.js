// Image registry. Sources live in assets/source (real Unsplash photos, free to use, copied and re-encoded).
// scripts/images.mjs writes public/img/<name>-<width>.webp and src/data/image-manifest.json from this list.
export const images = [
  // Hero. Desktop: source cut at x=2050 (faces sit right of the text column), left side mirrored to widen the canvas.
  // Phone: separate 3:2 crop of both faces, shown above the text. AVIF + WebP, see scripts/images.mjs.
  {
    name: 'hall', source: 'hall.jpg', hero: true, avifQuality: 52, quality: 72,
    desktop: { cut: { left: 0, top: 0, width: 2050, height: 1350 }, extendLeft: 800, widths: [1080, 1280, 1600, 1920, 2400] },
    phone: { cut: { left: 560, top: 150, width: 1800, height: 1200 }, widths: [480, 640, 828, 1080] },
  },
  { name: 'reel-1', source: 'reel1.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'reel-2', source: 'reel2.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'reel-3', source: 'reel3.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'reel-4', source: 'reel4.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'reel-5', source: 'reel5.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'reel-6', source: 'reel6.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'reel-7', source: 'reel7.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
  { name: 'reel-8', source: 'reel8.jpg', widths: [320, 480, 640], ratio: [2, 3], position: 'attention' },
];

export const imageAlt = {
  hall: 'Father and son share popcorn on a sofa, watching a family IPTV subscription',
  'reel-1': 'Two people on a green sofa sharing a bowl of popcorn with a remote',
  'reel-2': 'An older couple smiling together on a grey sofa with the remote',
  'reel-3': 'A mother and two young children watching a tablet together on a sofa',
  'reel-4': 'A woman lying on a dark leather sofa lit by an old TV set',
  'reel-5': 'Two people seen from behind on a sofa watching a film on a wall TV',
  'reel-6': 'Friends in team shirts cheering a football match on TV at home',
  'reel-7': 'A group of friends on a sofa watching a tense film with snacks',
  'reel-8': 'Two friends hugging a cushion and sharing popcorn during a scary film',
};
