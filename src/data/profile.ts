// From Shan's resume. No phone number or address.
// Importing the PDF gives it a new address whenever it changes, so browsers never serve an old cached copy.
import resumeUrl from '../assets/Shanmugam_Ramasamy_Resume.pdf?url';

export const profile = {
  name: 'Shanmugam Ramasamy',
  firstName: 'Shanmugam',
  role: 'Full-Stack Developer and Azure Engineer',
  title: 'Lead II, Software Engineering',
  intro:
    'Full-stack developer and Azure engineer. I build web applications in .NET, React and Angular and ship them on Microsoft Azure, using AI-driven development with GitHub Copilot, Claude and ChatGPT.',
  about: [
    'I build high-performance, scalable backend APIs in C# and .NET 8, and responsive front ends in React (TypeScript) and Angular. I use GitHub Copilot, ChatGPT and Claude to prototype and debug faster, and I review what they produce.',
    'On Azure I work with Function Apps, App Services and Storage Accounts, and I keep delivery moving with automated CI/CD YAML pipelines in Azure DevOps.',
    'I lead teams through agile delivery, code reviews and production support, and I care about security, reliability and clean, testable code.',
  ],
  stats: [
    { value: 12, suffix: '+', label: 'years building for the web' },
    { value: 5, suffix: '', label: 'companies, from engineer to lead' },
    { value: 2, suffix: '', label: 'Microsoft Azure certifications' },
  ],
  portrait: 'portrait.jpg',
  resumeFileName: 'Shanmugam_Ramasamy_AI_Fullstack_Azure_developer.pdf', // fixed name of the saved download (the link address changes by itself)
  links: {
    email: 'mailto:shanmugamr021@gmail.com',
    linkedin: 'https://www.linkedin.com/in/shanmugam-ramasamy-379a97205/',
    github: 'https://github.com/shanmugamr021',
    resume: resumeUrl, // public copy without phone; source in resume/resume.html
  },
};
