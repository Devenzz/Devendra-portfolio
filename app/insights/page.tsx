import type { Metadata } from 'next';
import { getInsights } from '@/lib/server-content';
import { SITE_URL } from '@/lib/format';
import { InsightCard } from '@/components/site/Insights';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Articles by Devendra Gangurde on AI automation, data analysis, Power BI and Generative AI in business.',
  alternates: { canonical: `${SITE_URL}/insights` },
  openGraph: { url: `${SITE_URL}/insights`, title: 'Insights | Devendra Gangurde' },
};

export default async function InsightsPage() {
  const insights = await getInsights();
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 md:px-8">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-teal-300">Writing</p>
      <h1 className="mt-3 text-4xl font-bold text-white md:text-6xl">Insights</h1>
      <p className="mt-4 max-w-xl text-white/55">Notes on AI automation, data and business analysis, from real work.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {insights.map((x, i) => (
          <InsightCard key={x.id} insight={x} i={i} />
        ))}
      </div>
    </div>
  );
}
