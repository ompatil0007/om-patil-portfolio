import { projects, achievements, certificates } from '../lib/data';

export const dynamic = 'force-static';
const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://om-patil-dev.vercel.app';

export default function sitemap() {
  const main = ['', '/skills', '/projects', '/coding-profiles', '/achievements', '/certificates', '/education', '/contact']
    .map((p) => ({ url: `${BASE}${p}/`, changeFrequency: 'monthly', priority: p === '' ? 1 : 0.8 }));
  const detail = [
    ...projects.map((p) => `/projects/${p.slug}`),
    ...achievements.map((a) => `/achievements/${a.slug}`),
    ...certificates.map((c) => `/certificates/${c.slug}`),
  ].map((p) => ({ url: `${BASE}${p}/`, changeFrequency: 'monthly', priority: 0.6 }));
  return [...main, ...detail];
}
