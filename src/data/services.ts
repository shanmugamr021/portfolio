export type Service = { title: string; text: string; icon: string };

export const services: Service[] = [
  {
    icon: '{ }',
    title: 'Full-stack web apps',
    text: 'ASP.NET Core Web APIs and microservices in C# and .NET 8, with React (TypeScript) or Angular front ends.',
  },
  {
    icon: '☁',
    title: 'Azure cloud and DevOps',
    text: 'Function Apps, App Services and Storage on Azure, deployed through CI/CD YAML pipelines and ARM templates.',
  },
  {
    icon: '◆',
    title: 'Technical leadership',
    text: 'Leading delivery in agile teams: code reviews, unit testing, security remediation and production support.',
  },
];
