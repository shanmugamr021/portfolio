// From Shan's resume, with client names left out.
export type Role = { title: string; org: string; period: string; points: string[] };

export const experience: Role[] = [
  {
    title: 'Lead II, Software Engineering',
    org: 'UST',
    period: '14 Mar 2025 – Present',
    points: [
      'Security hardening, encryption in transit, and full-stack development in .NET 8 and React.',
      'Building backend services in C#, .NET 8 and ASP.NET Core Web API behind React (TypeScript) interfaces.',
      'Using GitHub Copilot, ChatGPT and Claude to write, refactor, debug, test and document code, with all output reviewed and tested.',
      'Maintaining Azure DevOps CI/CD YAML pipelines, with code reviews and unit testing.',
    ],
  },
  {
    title: 'Lead Consultant',
    org: 'ITC Infotech',
    period: '26 Feb 2022 – 07 Mar 2025',
    points: [
      'Led development of enterprise applications in C# and ASP.NET Core for aviation operations.',
      'Designed Azure Function Apps and Web APIs that automated operational processes.',
      'Built responsive React and TypeScript UI components, and resolved critical production issues.',
      'Implemented and maintained CI/CD YAML pipelines in Azure DevOps.',
    ],
  },
  {
    title: 'Technical Lead',
    org: 'HCL',
    period: '11 Jan 2018 – 25 Feb 2022',
    points: [
      'Led new features for a core banking CRM application using ASP.NET MVC and Angular 6/8.',
      'Built RESTful .NET Core Web APIs on an Oracle database.',
      'Integrated the Angular app with upstream and downstream banking systems; unit tested with Jasmine.',
    ],
  },
  {
    title: 'Software Developer',
    org: 'Skalable Technologies',
    period: '12 Oct 2016 – 22 Dec 2017',
    points: [
      'Built an internal ticketing and workflow system with email-based tickets, drag-and-drop status and role-based access.',
      'Developed C#, ASP.NET MVC and .NET Core Web APIs with Entity Framework and SQL Server; AngularJS UI.',
      'Automated testing with Selenium and Jasmine.',
    ],
  },
  {
    title: 'Software Engineer',
    org: 'Astonish InfoTech',
    period: '17 Nov 2014 – 07 Oct 2016',
    points: [
      'Built an education management and fee tracking system in C# and ASP.NET, with a fee dashboard.',
      'Designed the data access layer with ADO.NET and SQL Server 2008.',
    ],
  },
];
