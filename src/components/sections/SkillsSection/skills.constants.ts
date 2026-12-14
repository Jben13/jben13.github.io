import {
  CodeXml,
  Server,
  Layers,
  ShieldCheck,
  Terminal,
  Sparkles,
} from 'lucide-react';

import type { SkillCategory } from './skills.types';

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: CodeXml,
    color: '#d46aff',
    skills: [
      { name: 'React' },
      { name: 'Angular' },
      { name: 'AngularJS'},
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Tailwind CSS' },
      { name: 'SCSS' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: Server,
    color: '#528aff',
    skills: [
      { name: 'C#' },
      { name: '.NET' },
      { name: 'REST APIs' },
    ],
  },
  {
    id: 'architecture',
    title: 'Architecture',
    icon: Layers,
    color: '#9870ff',
    skills: [
      { name: 'Component Libraries' },
      { name: 'Reusable Architecture' },
      { name: 'Localization' },
      { name: 'Monorepos' },
      { name: 'Event-Driven Systems' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing & Quality',
    icon: ShieldCheck,
    color: '#36e8bb',
    skills: [
      { name: 'Vitest' },
      { name: 'Storybook' },
      { name: 'Jest' },
      { name: 'Jasmine' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    icon: Terminal,
    color: '#38cfff',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Azure DevOps' },
      { name: 'VS Code' },
      { name: 'Vite' },
      { name: 'Jira' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    icon: Sparkles,
    color: '#ff60b5',
    skills: [
      { name: 'GitHub Copilot' },
      { name: 'Copilot CLI' },
      { name: 'AI Agents' },
      { name: 'Workflow Automation' },
      { name: 'Prompt Engineering' },
    ],
  },
] as const satisfies readonly SkillCategory[];