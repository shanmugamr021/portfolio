import type { IconType } from 'react-icons';
import {
  SiAngular, SiBootstrap, SiClaude, SiConfluence, SiDotnet, SiGit, SiGithubcopilot, SiHtml5, SiJasmine, SiJavascript, SiJira, SiJquery,
  SiMongodb, SiPostman, SiPrimeng, SiReact, SiSass, SiSelenium, SiTypescript, SiYaml,
} from 'react-icons/si';
import {
  TbApi, TbBolt, TbBrandAngular, TbBrandCSharp, TbBrandCss3, TbBrandOpenai, TbBrandVisualStudio, TbBrandVscode, TbCode,
  TbDatabase, TbDatabaseCog, TbDatabaseSearch, TbFileCode, TbFunction, TbHexagons, TbInfinity, TbLink, TbMessageChatbot,
  TbRefresh, TbSitemap, TbSparkles, TbSql, TbStack2, TbTemplate, TbTestPipe, TbWand,
} from 'react-icons/tb';
import { VscAzure, VscAzureDevops } from 'react-icons/vsc';

type SkillIcon = { Icon: IconType; color: string };

const azure = '#0078d4';
const dotnet = '#512bd4';

// Brand icon and colour for each skill. Skills without a brand mark get a generic icon.
const icons: Record<string, SkillIcon> = {
  'C#': { Icon: TbBrandCSharp, color: '#68217a' },
  '.NET 8': { Icon: SiDotnet, color: dotnet },
  '.NET Core': { Icon: SiDotnet, color: dotnet },
  'ASP.NET Core Web API': { Icon: TbApi, color: dotnet },
  'ASP.NET MVC': { Icon: TbSitemap, color: dotnet },
  'Entity Framework Core': { Icon: TbDatabaseCog, color: dotnet },
  'ADO.NET': { Icon: TbDatabase, color: dotnet },
  LINQ: { Icon: TbFunction, color: '#68217a' },
  'REST APIs': { Icon: TbLink, color: '#b97f00' },
  Microservices: { Icon: TbHexagons, color: '#b97f00' },
  React: { Icon: SiReact, color: '#149eca' },
  TypeScript: { Icon: SiTypescript, color: '#3178c6' },
  Angular: { Icon: SiAngular, color: '#dd0031' },
  AngularJS: { Icon: TbBrandAngular, color: '#b52e31' },
  JavaScript: { Icon: SiJavascript, color: '#e0b400' },
  jQuery: { Icon: SiJquery, color: '#0769ad' },
  HTML5: { Icon: SiHtml5, color: '#e34f26' },
  CSS3: { Icon: TbBrandCss3, color: '#1572b6' },
  SCSS: { Icon: SiSass, color: '#cc6699' },
  Bootstrap: { Icon: SiBootstrap, color: '#7952b3' },
  PrimeNG: { Icon: SiPrimeng, color: '#dd0031' },
  'Azure Function Apps': { Icon: TbBolt, color: azure },
  'Azure App Services': { Icon: VscAzure, color: azure },
  'Azure Storage': { Icon: TbDatabase, color: azure },
  'Azure DevOps': { Icon: VscAzureDevops, color: azure },
  'CI/CD': { Icon: TbInfinity, color: '#151515' },
  'YAML Pipelines': { Icon: SiYaml, color: '#cb171e' },
  'ARM Templates': { Icon: TbTemplate, color: azure },
  'Microsoft Foundry': { Icon: TbSparkles, color: azure },
  'SQL Server': { Icon: TbSql, color: '#cc2927' },
  Oracle: { Icon: TbDatabase, color: '#f80000' },
  MongoDB: { Icon: SiMongodb, color: '#47a248' },
  NoSQL: { Icon: TbStack2, color: '#47a248' },
  'Stored Procedures': { Icon: TbFileCode, color: '#cc2927' },
  'Query Optimization': { Icon: TbDatabaseSearch, color: '#b97f00' },
  Jasmine: { Icon: SiJasmine, color: '#8a4182' },
  Selenium: { Icon: SiSelenium, color: '#43b02a' },
  'Unit Testing': { Icon: TbTestPipe, color: '#b97f00' },
  Git: { Icon: SiGit, color: '#f05032' },
  Jira: { Icon: SiJira, color: '#0052cc' },
  Confluence: { Icon: SiConfluence, color: '#172b4d' },
  Postman: { Icon: SiPostman, color: '#ff6c37' },
  'Visual Studio': { Icon: TbBrandVisualStudio, color: '#5c2d91' },
  'VS Code': { Icon: TbBrandVscode, color: '#007acc' },
  'Agile / Scrum': { Icon: TbRefresh, color: '#151515' },
  'GitHub Copilot': { Icon: SiGithubcopilot, color: '#151515' },
  ChatGPT: { Icon: TbBrandOpenai, color: '#10a37f' },
  Claude: { Icon: SiClaude, color: '#d97757' },
  'Vibe Coding': { Icon: TbWand, color: '#b97f00' },
  'Prompt Engineering': { Icon: TbMessageChatbot, color: '#b97f00' },
};

export const iconFor = (skill: string): SkillIcon => icons[skill] ?? { Icon: TbCode, color: '#151515' };
