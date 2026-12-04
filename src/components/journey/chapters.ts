import type { Stage } from '../../scene/evolution/stages';

// The five chapters of the career, oldest first.
export const chapters: { org: string; stage: Stage; year: string; word: string; note: string }[] = [
  { org: 'Astonish InfoTech', stage: 'seed', year: '2014', word: 'Seed', note: 'Chapter 1: a seed is planted. First systems in C# and ASP.NET.' },
  { org: 'Skalable Technologies', stage: 'sprout', year: '2016', word: 'Sprout', note: 'Chapter 2: it sprouts. Building for the web.' },
  { org: 'HCL', stage: 'sapling', year: '2018', word: 'Branches', note: 'Chapter 3: first branches. Banking systems talking to each other.' },
  { org: 'ITC Infotech', stage: 'cloud', year: '2022', word: 'Cloud', note: 'Chapter 4: the cloud arrives. Azure Functions and CI/CD.' },
  { org: 'UST', stage: 'today', year: '2025', word: 'Tree', note: 'Chapter 5: a full tree in the cloud, with AI sparks.' },
];

export const chapterId = (i: number) => (i === 0 ? 'experience' : `chapter-${i + 1}`);
