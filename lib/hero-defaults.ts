/** Editable homepage hero (admin -> Overview). Stored as one Firestore doc: site/hero. */
export interface HeroContent {
  typewriter: string[]; // phrases typed out in the nav, top-left
  eyebrow: string; // small teal line above the name
  firstName: string; // white
  lastName: string; // teal
  summary: string; // paragraph under the name
  roles: string[]; // floating chips around the photo (up to 5)
  photo?: string; // homepage photo as a data URL; '' or missing shows the placeholder
}

export const MAX_HERO_ROLES = 5;

export const DEFAULT_HERO: HeroContent = {
  typewriter: ['Devendra Gangurde', 'Business Analyst', 'AI Process Automation', 'Data Analyst'],
  eyebrow: 'Business Analyst · AI Automation',
  firstName: 'Devendra',
  lastName: 'Gangurde',
  summary:
    'Data & Business Analyst at RGK Group of Industries, specialising in AI automation and process automation. I combine Python, SQL, Power BI and Generative AI to replace repetitive manual work with automated workflows, and turn raw operational data into decisions management can act on.',
  roles: ['AI Automation', 'Business Analyst', 'Data Analyst', 'GenAI & LLMs', 'Power BI'],
  photo: '',
};
