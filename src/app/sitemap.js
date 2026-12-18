import { site } from '@/config/site';
import { meta, guideMeta } from '@/data/meta';
import { posts } from '@/data/posts';

export const dynamic = 'force-static';

export default function sitemap() {
  const core = Object.values(meta).filter((m) => !m.noindex).map((m) => ({ path: m.path, date: site.updated }));
  const guides = Object.keys(guideMeta).map((k) => ({ path: `/setup/iptv-${k}/`, date: site.updated }));
  const blog = posts.map((p) => ({ path: `/blog/${p.slug}/`, date: p.updated }));
  return [...core, ...guides, ...blog].map((e) => ({ url: site.url + e.path, lastModified: e.date }));
}
