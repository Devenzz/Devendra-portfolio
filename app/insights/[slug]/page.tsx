import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { FiArrowLeft, FiClock } from 'react-icons/fi';
import { getInsights } from '@/lib/server-content';
import { SITE_URL } from '@/lib/format';
import { formatInsightDate, insightSlug, readMinutes } from '@/lib/insights';
import { InsightCard } from '@/components/site/Insights';

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

async function find(slug: string) {
  const all = await getInsights();
  const decoded = decodeURIComponent(slug);
  return { all, insight: all.find((x) => insightSlug(x) === decoded || x.id === decoded) };
}

export async function generateStaticParams() {
  return (await getInsights()).map((x) => ({ slug: insightSlug(x) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { insight } = await find((await params).slug);
  if (!insight) return { title: 'Not found' };
  const url = `${SITE_URL}/insights/${insightSlug(insight)}`;
  return {
    title: insight.title,
    description: insight.summary,
    keywords: insight.tags,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title: insight.title, description: insight.summary, publishedTime: insight.date, authors: ['Devendra Gangurde'] },
    twitter: { card: 'summary_large_image', title: insight.title, description: insight.summary },
  };
}

export default async function InsightPage({ params }: Props) {
  const { all, insight } = await find((await params).slug);
  if (!insight) notFound();
  const more = all.filter((x) => x.id !== insight.id).slice(0, 2);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: insight.title,
    description: insight.summary,
    datePublished: insight.date,
    keywords: insight.tags.join(', '),
    author: { '@type': 'Person', name: 'Devendra Gangurde', url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/insights/${insightSlug(insight)}`,
  };

  return (
    <article className="mx-auto max-w-3xl px-5 pt-10 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="flex flex-wrap gap-1.5">
        {insight.tags.map((t) => (
          <span key={t} className="rounded-full border border-teal-300/20 bg-teal-300/5 px-2.5 py-0.5 text-xs text-teal-200">
            {t}
          </span>
        ))}
      </div>
      <h1 className="mt-5 text-3xl font-bold leading-tight text-white md:text-5xl">{insight.title}</h1>
      <p className="mt-5 text-lg text-white/60">{insight.summary}</p>
      <div className="mt-6 flex items-center gap-4 border-b border-white/[0.08] pb-8 text-sm text-white/45">
        <span>By Devendra Gangurde</span>
        <span>{formatInsightDate(insight.date)}</span>
        <span className="inline-flex items-center gap-1">
          <FiClock size={13} /> {readMinutes(insight.body)} min read
        </span>
      </div>
      {insight.cover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={insight.cover} alt="" className="mt-8 w-full rounded-3xl border border-white/10 object-cover" />
      )}
      <div className="article-md mt-10">
        <ReactMarkdown components={{ a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a> }}>
          {insight.body}
        </ReactMarkdown>
      </div>
      <div className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <p className="font-semibold text-white">Want to talk about this?</p>
        <p className="mt-1 text-sm text-white/55">I'm open to roles and projects in AI automation and data analysis.</p>
        <Link href="/#contact" className="mt-4 inline-flex rounded-full bg-teal-300 px-4 py-2 text-sm font-semibold text-black hover:bg-teal-200">
          Get in touch
        </Link>
      </div>
      {more.length > 0 && (
        <div className="mt-16">
          <p className="mb-5 text-sm font-medium text-white/60">More insights</p>
          <div className="grid gap-5 md:grid-cols-2">
            {more.map((x, i) => (
              <InsightCard key={x.id} insight={x} i={i + 1} />
            ))}
          </div>
        </div>
      )}
      <Link href="/insights" className="mt-10 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white">
        <FiArrowLeft /> All insights
      </Link>
    </article>
  );
}
