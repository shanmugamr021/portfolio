export * from './profile';
export * from './services';
export * from './skills';
export * from './projects';
export * from './experience';
export * from './credentials';

export const sections = [
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;
