// Public GitHub repositories, shown in the Projects section and given to BLOO.
// Cached for an hour, so a new repo shows up on the site without any manual upload.

export const GITHUB_USER = 'Devenzz';

export interface GithubRepo {
  name: string;
  title: string;
  description: string;
  language: string;
  stars: number;
  url: string;
  homepage: string;
  topics: string[];
  updatedAt: string;
}

interface ApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  homepage: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
}

const prettyName = (name: string) =>
  name
    .replace(/[-_]+/g, ' ')
    .replace(/\bnl2sql\b/i, 'NL2SQL')
    .replace(/\b(nlp|ann|cnn|rnn|rfq|nx|ai|genai)\b/gi, (m) => m.toUpperCase())
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();

const clean = (s: string) => s.replace(/\*\*|__|`/g, '').replace(/\s+/g, ' ').trim();

export async function getGithubRepos(): Promise<GithubRepo[]> {
  try {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-site' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as ApiRepo[];
    return data
      .filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== GITHUB_USER.toLowerCase())
      .map((r) => ({
        name: r.name,
        title: prettyName(r.name),
        description: clean(r.description ?? ''),
        language: r.language ?? '',
        stars: r.stargazers_count,
        url: r.html_url,
        homepage: r.homepage?.trim() ?? '',
        topics: r.topics ?? [],
        updatedAt: r.pushed_at,
      }))
      // Repos with a description first, then the most starred
      .sort((a, b) => Number(!!b.description) - Number(!!a.description) || b.stars - a.stars);
  } catch {
    return [];
  }
}

/** Repos not already shown as a hand-written project card (matched by repo link). */
export function extraRepos(repos: GithubRepo[], usedUrls: (string | undefined)[]): GithubRepo[] {
  const used = new Set(usedUrls.filter(Boolean).map((u) => u!.toLowerCase().replace(/\/+$/, '')));
  return repos.filter((r) => !used.has(r.url.toLowerCase()));
}
