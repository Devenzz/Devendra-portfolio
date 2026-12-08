import SiteChrome from '@/components/site/SiteChrome';
import Hero, { MobileStats } from '@/components/site/Hero';
import { Activities, Certifications, CornerPreview, Education, Experience, Projects, Skills } from '@/components/site/Sections';
import { Contact, Footer } from '@/components/site/Contact';
import { getSiteContent } from '@/lib/server-content';
import { currentLocation } from '@/lib/format';
import { extraRepos, getGithubRepos } from '@/lib/github';

export const revalidate = 60;

export default async function Home() {
  const [c, allRepos] = await Promise.all([getSiteContent(), getGithubRepos()]);
  const repos = extraRepos(allRepos, c.projects.map((p) => p.repoUrl));
  const location = currentLocation(c.experiences);
  const stats = {
    companies: c.experiences.length,
    certifications: c.certifications.length,
    skills: c.skills.length,
    projects: c.projects.length + repos.length,
    degrees: c.education.length,
  };
  // Post bodies aren't needed on the homepage; keep the payload small
  const posts = c.posts.map(({ id, title, body, imageIds, createdAt }) => ({ id, title, body: body.slice(0, 140), imageIds, createdAt }));

  return (
    <>
      <SiteChrome phrases={c.hero.typewriter} />
      <main className="relative z-[1]">
        <Hero hero={c.hero} stats={stats} location={location} />
        <MobileStats stats={stats} />
        <Skills skills={c.skills} />
        <Activities activities={c.activities} />
        <Projects projects={c.projects} repos={repos} />
        <Experience experiences={c.experiences} />
        <Education education={c.education} />
        <Certifications certifications={c.certifications} />
        <CornerPreview posts={posts} />
        <Contact location={location} />
      </main>
      <Footer location={location} />
    </>
  );
}
