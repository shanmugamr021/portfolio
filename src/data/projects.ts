export type Project = { name: string; summary: string; stack: string[]; links?: { label: string; href: string }[] };

export const projects: Project[] = [
  {
    name: 'AI Director Studio',
    summary: 'Case study coming soon.', // TODO (task 5): facts from Shan
    stack: ['React', 'Node', 'PostgreSQL', 'Azure', 'ComfyUI', 'RunningHub.ai'],
  },
  {
    name: '3D Portfolio',
    summary: 'This website: a film-style 3D portfolio, hosted free on GitHub Pages.',
    stack: ['React', 'TypeScript', 'three.js', 'Vite', 'GitHub Actions'],
    links: [{ label: 'View on GitHub', href: 'https://github.com/shanmugamr021/portfolio' }],
  },
];
