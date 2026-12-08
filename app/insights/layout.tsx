import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';

export default function InsightsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-dvh">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[480px] overflow-hidden">
        <div className="absolute -left-32 -top-20 h-[420px] w-[420px] rounded-full bg-teal-500/15 blur-[120px]" />
        <div className="absolute -right-32 top-10 h-[380px] w-[380px] rounded-full bg-violet-600/15 blur-[120px]" />
      </div>
      <header className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white">
          <FiArrowLeft /> Devendra Gangurde
        </Link>
        <Link href="/insights" className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-white/70 transition hover:border-white/30 hover:text-white">
          All insights
        </Link>
      </header>
      <main className="relative">{children}</main>
      <footer className="mx-auto mt-24 max-w-6xl border-t border-white/[0.06] px-5 py-8 text-xs text-white/35 md:px-8">
        © {new Date().getFullYear()} Devendra Gangurde ·{' '}
        <Link href="/#contact" className="hover:text-white">
          Get in touch
        </Link>
      </footer>
    </div>
  );
}
