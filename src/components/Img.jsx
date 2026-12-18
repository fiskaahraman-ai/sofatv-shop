import manifest from '@/data/image-manifest.json';

// Responsive image for a static export: srcset + sizes from the build-time widths, explicit width/height (no CLS).
export default function Img({ name, alt, sizes = '100vw', priority = false, className, style }) {
  const m = manifest[name];
  if (!m) throw new Error(`Unknown image ${name}`);
  const srcSet = m.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ');
  const fallback = m.widths[Math.min(1, m.widths.length - 1)];
  return (
    <img
      src={`/img/${name}-${fallback}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={m.width}
      height={m.height}
      alt={alt}
      className={className}
      style={style}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
    />
  );
}
