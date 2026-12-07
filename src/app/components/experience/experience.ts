import { Component } from '@angular/core';

interface Bilingual {
  sv: string;
  en: string;
}

interface Job {
  period: Bilingual;
  title: Bilingual;
  company: string;
  current?: boolean;
  /** may contain <b> tags */
  points: Bilingual[];
  tags: string[];
}

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  protected readonly jobs: Job[] = [
    {
      period: { sv: 'jun 2026 — nov 2026', en: 'Jun 2026 — Nov 2026' },
      title: { sv: 'Junior Backend Developer', en: 'Junior Backend Developer' },
      company: 'Dibz · Stockholm',
      points: [
        {
          sv: 'Utvecklade och underhöll backendlösningar i <b>Python</b> på <b>AWS</b> med <b>Lambda-mikrotjänster</b>, <b>API Gateway</b>, <b>SQS</b>, <b>DynamoDB</b> och <b>ECS</b>, samt automatiserade användarflöden med <b>Selenium</b>, <b>Requests</b> och <b>cron jobs</b>.',
          en: 'Developed and maintained backend solutions in <b>Python</b> on <b>AWS</b> using <b>Lambda microservices</b>, <b>API Gateway</b>, <b>SQS</b>, <b>DynamoDB</b> and <b>ECS</b>, and automated user flows with <b>Selenium</b>, <b>Requests</b> and <b>cron jobs</b>.',
        },
        {
          sv: 'Ansvarade för drift och felsökning av login- och registreringsköer. Använde <b>CloudWatch</b> för loggövervakning och <b>S3</b> för bildhantering, och åtgärdade snabbt fel som påverkade användarflödena.',
          en: 'Responsible for operating and troubleshooting login and registration queues. Used <b>CloudWatch</b> for log monitoring and <b>S3</b> for image handling, and quickly resolved issues affecting user flows.',
        },
        {
          sv: 'Analyserade data med <b>SQL</b> i <b>AWS Athena</b> mot en snapshot av produktionsdatabasen.',
          en: 'Analyzed data with <b>SQL</b> in <b>AWS Athena</b> against a snapshot of the production database.',
        },
        {
          sv: 'Fungerade som <b>andrahandssupport</b> (2nd line): samarbetade direkt med supportteamet, felsökte ärenden och skapade eller anpassade <b>API:er</b> efter deras behov.',
          en: 'Served as <b>2nd line support</b>: collaborated directly with the support team, troubleshot tickets, and created or adapted <b>APIs</b> to their needs.',
        },
        {
          sv: 'Arbetade agilt i tvåveckorssprintar med <b>Jira</b> och <b>Slack</b>, använde <b>Claude AI</b> i utvecklingen och skapade egna <b>Claude Skills</b> för att effektivisera återkommande arbetsflöden.',
          en: 'Worked agile in two-week sprints with <b>Jira</b> and <b>Slack</b>, used <b>Claude AI</b> in development, and built custom <b>Claude Skills</b> to streamline recurring workflows.',
        },
      ],
      tags: [
        'Python', 'AWS Lambda', 'API Gateway', 'SQS', 'DynamoDB', 'ECS', 'AWS CloudWatch', 'AWS S3', 'AWS Athena',
        'SQL', 'Selenium', 'Requests', 'cron', 'Jira', 'Slack', 'Claude AI', 'Scrum',
      ],
    },
    {
      period: { sv: 'jan 2025 — apr 2025', en: 'Jan 2025 — Apr 2025' },
      title: { sv: 'Fullstackutvecklare (praktik)', en: 'Software Engineer Intern' },
      company: 'APCOA · Stockholm',
      points: [
        {
          sv: 'Utvecklade en AI-driven kundtjänstchatbot med <b>OpenAI GPT</b> och <b>function calling</b>, med realtidsdata och automatiskt genererade mejlmallar.',
          en: 'Developed an AI-powered customer-service chatbot using <b>OpenAI GPT</b> and <b>function calling</b>, with real-time data and automatically generated email templates.',
        },
        {
          sv: 'Designade, utvecklade och driftsatte <b>REST API:t</b> som chatboten bygger på.',
          en: 'Designed, built and deployed the <b>REST API</b> behind it.',
        },
        {
          sv: 'Testade i flera miljöer för att säkerställa kvalitet och tillförlitlighet.',
          en: 'Tested across multiple environments to ensure quality and reliability.',
        },
        { sv: 'Arbetade i ett agilt <b>Scrum</b>-team.', en: 'Worked in an Agile <b>Scrum</b> team.' },
      ],
      tags: ['OpenAI API', 'REST API', 'Scrum'],
    },
    {
      period: { sv: 'okt 2024 — dec 2024', en: 'Oct 2024 — Dec 2024' },
      title: { sv: 'Fullstackutvecklare (praktik)', en: 'Software Engineer Intern' },
      company: 'APCOA · Stockholm',
      points: [
        { sv: 'Byggde en <b>mobilapp från grunden</b> under praktiken.', en: 'Built a <b>mobile app from scratch</b> during the internship.' },
        {
          sv: 'Tog fram <b>UI/UX-skisser</b> med fokus på användarcentrerad design och integrerade <b>externa API:er</b>.',
          en: 'Created <b>UI/UX mockups</b> with a user-centred focus and integrated <b>external APIs</b>.',
        },
        { sv: 'Designade <b>databasscheman och ER-diagram</b>.', en: 'Designed <b>database schemas and ER diagrams</b>.' },
        {
          sv: 'Deltog i sprintplanering och uppgiftshantering i en agil miljö.',
          en: 'Took part in sprint planning and task management in an Agile setting.',
        },
      ],
      tags: ['C#', 'TypeScript', 'Angular', 'HTML', 'CSS'],
    },
  ];
}
