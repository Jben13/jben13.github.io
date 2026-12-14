export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  outcome: string;
  href?: string;
  repository?: string;
};

export type ProjectData = {
  id: string;
  title: string;
  category: string;
  featured?: boolean;
  description: string;
  technologies: readonly string[];
  details: {
    overview: string;
    challenge: string;
    solution: string;
    highlights: readonly string[];
  };
};

export const PROJECTS = [
  {
    id: 'portfolio',
    title: 'Developer Portfolio',
    category: 'personal',
    featured: true,

    description:
      'A personal portfolio combining modern web development, ' +
      'reusable architecture, and a celestial-inspired design.',

    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'GitHub Pages',
    ],

    details: {
      overview:
        'A personal website designed to showcase my professional ' +
        'experience, technical skills, and engineering projects.',

      challenge:
        'Create a memorable professional portfolio that balances ' +
        'personality, visual creativity, and usability.',

      solution:
        'Build a modular React application with reusable components, ' +
        'responsive layouts, and a cohesive visual design system.',

      highlights: [
        'Reusable component architecture',
        'Responsive layouts',
        'Custom celestial-inspired design',
        'Static deployment through GitHub Pages',
      ],
    },
  },
  {
    id: 'localization',
    title: 'Localization Framework',
    category: 'professional',

    description:
      'A reusable localization architecture supporting shared ' +
      'translation files and dynamic language switching ' +
      'across multiple applications.',

    technologies: [
      'React',
      'TypeScript',
      'Localization',
      'Monorepo',
    ],

    details: {
      overview:
        'Designed and implemented localization infrastructure ' +
        'from the ground up for enterprise applications.',

      challenge:
        'The applications lacked a shared localization system, ' +
        'requiring an extensible solution that could support ' +
        'multiple applications and languages.',

      solution:
        'Created a reusable localization library with shared ' +
        'translation resources and dynamic language switching.',

      highlights: [
        'Localization infrastructure built from scratch',
        'Shared translation resources',
        'Dynamic language switching',
        'Reusable architecture across applications',
      ],
    },
  },
  {
    id: 'component-library',
    title: 'Reusable Component Libraries',
    category: 'professional',

    description:
      'Reusable UI components and shared application systems ' +
      'designed to improve consistency, maintainability, ' +
      'and development efficiency.',

    technologies: [
      'React',
      'TypeScript',
      'Storybook',
      'Vitest',
    ],

    details: {
      overview:
        'Developed and enhanced reusable libraries supporting ' +
        'enterprise application development.',

      challenge:
        'Complex applications required consistent UI behavior ' +
        'and shared functionality across multiple features.',

      solution:
        'Developed reusable components and enhanced shared ' +
        'application infrastructure.',

      highlights: [
        'Designer window components',
        'Window management systems',
        'Event handling infrastructure',
        'Reusable tree components',
        'Shared UI libraries',
      ],
    },
  },
  {
    id: 'developer-automation',
    title: 'AI-Powered Developer Tooling',
    category: 'professional',

    description:
      'AI-assisted development workflows that automate ' +
      'pull request summaries and support code reviews.',

    technologies: [
      'GitHub Copilot',
      'Copilot CLI',
      'AI Agents',
      'Automation',
    ],

    details: {
      overview:
        'Integrated AI-assisted tools into everyday ' +
        'software development workflows.',

      challenge:
        'Repetitive development tasks and pull request ' +
        'preparation consumed valuable engineering time.',

      solution:
        'Created custom Copilot CLI skills for pull request ' +
        'summaries and incorporated AI-assisted review workflows.',

      highlights: [
        'Custom Copilot CLI skills',
        'Automated pull request descriptions',
        'AI-assisted code reviews',
        'Developer workflow improvements',
      ],
    },
  },
] as const satisfies readonly ProjectData[];