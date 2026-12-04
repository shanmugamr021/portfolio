export type SkillGroup = { group: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    group: 'Backend',
    items: ['C#', '.NET 8', '.NET Core', 'ASP.NET Core Web API', 'ASP.NET MVC', 'Entity Framework Core', 'ADO.NET', 'LINQ', 'REST APIs', 'Microservices'],
  },
  {
    group: 'Frontend',
    items: ['React', 'TypeScript', 'Angular', 'AngularJS', 'JavaScript', 'jQuery', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap', 'PrimeNG'],
  },
  {
    group: 'Azure and DevOps',
    items: ['Azure Function Apps', 'Azure App Services', 'Azure Storage', 'Azure DevOps', 'CI/CD', 'YAML Pipelines', 'ARM Templates', 'Microsoft Foundry'],
  },
  {
    group: 'Data',
    items: ['SQL Server', 'Oracle', 'MongoDB', 'NoSQL', 'Stored Procedures', 'Query Optimization'],
  },
  {
    group: 'Testing and tools',
    items: ['Jasmine', 'Selenium', 'Unit Testing', 'Git', 'Jira', 'Confluence', 'Postman', 'Visual Studio', 'VS Code', 'Agile / Scrum'],
  },
  {
    group: 'AI tools and practices',
    items: ['GitHub Copilot', 'ChatGPT', 'Claude', 'Vibe Coding', 'Prompt Engineering'],
  },
];

export const allSkills = skillGroups.flatMap((g) => g.items);
