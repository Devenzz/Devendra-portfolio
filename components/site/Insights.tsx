import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight, FiClock } from 'react-icons/fi';
import { formatInsightDate, insightSlug, readMinutes, type Insight } from '@/lib/insights';
import { Reveal, SectionHeading } from './Effects';

const GRADIENTS = [
  'from-teal-400/30 via-cyan-500/10 to-transparent',
  'from-violet-500/30 via-fuchsia-500/10 to-transparent',
  'from-amber-400/25 via-rose-500/10 to-transparent',
];

export function InsightCard({ insight, i = 0 }: { insight: Insight; i?: number }) {
  return (
    <Link
      href={`/insights/${insightSlug(insight)}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] transition hover:-translate-y-1 hover:border-white/20"
    >
      <div className="relative h-40 overflow-hidden">
        {insight.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={insight.cover} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]}`}>
            <div className="bg-grid absolute inset-0 opacity-40" />
            <span className="absolute bottom-3 left-5 font-mono text-5xl font-bold text-white/10">{String(i + 1).padStart(2, '0')}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6 pt-2">
        <div className="flex flex-wrap gap-1.5">
          {insight.tags.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full border border-teal-300/20 bg-teal-300/5 px-2.5 py-0.5 text-[11px] text-teal-200">
              {t}
            </span>
          ))}
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-snug text-white">{insight.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-white/55">{insight.summary}</p>
        <div className="mt-5 flex items-center gap-3 text-xs text-white/40">
          <span>{formatInsightDate(insight.date)}</span>
          <span className="inline-flex items-center gap-1">
            <FiClock size={12} /> {readMinutes(insight.body)} min read
          </span>
          <FiArrowUpRight className="ml-auto text-white/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-300" size={16} />
        </div>
      </div>
    </Link>
  );
}

/** Homepage preview: the first three articles and a link to all of them. */
export function InsightsPreview({ insights }: { insights: Insight[] }) {
  if (!insights.length) return null;
  return (
    <section id="insights" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Writing" title="Insights" caption="notes on AI, data & automation" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {insights.slice(0, 3).map((x, i) => (
            <Reveal key={x.id} delay={i * 0.08} className="h-full">
              <InsightCard insight={x} i={i} />
            </Reveal>
          ))}
        </div>
        {insights.length > 3 && (
          <div className="mt-10 flex justify-center">
            <Link href="/insights" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/5">
              Read all {insights.length} articles <FiArrowRight />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
