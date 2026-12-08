import type { InsightDoc } from './types';

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

/** URL part of an article: built from its title, or its id when the title has no latin letters. */
export const insightSlug = (i: { id: string; title: string }) => slugify(i.title) || i.id;

export const readMinutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));

export const formatInsightDate = (d: string) => {
  const t = Date.parse(d);
  return Number.isNaN(t) ? d : new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export type Insight = InsightDoc & { id: string };
