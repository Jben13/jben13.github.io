import type { ExperienceCompanyData } from './experience.types';

export const EXPERIENCE = [
  {
    id: 'experlogix',
    name: 'Experlogix, LLC',
    location: 'Salt Lake City, UT',
    workArrangement: 'Remote',
    startDate: 'May 2022',
    endDate: 'Dec 2026',
    website: 'https://www.experlogix.com',

    roles: [
      {
        id: 'experlogix-senior-ii',
        title: 'Senior Software Engineer II',
        startDate: 'Jan 2025',
        endDate: 'Dec 2026',
        description: 'Developed and enhanced enterprise applications using React and TypeScript, focusing on scalable software architecture, shared infrastructure, and reusable libraries. Improved development workflows through technical enhancements, custom tooling, and AI-assisted development practices.',
        achievements: [
          "Designed and enhanced core application infrastructure, including window management, event handling, and localization.",
          "Developed and extended shared libraries and reusable React components to improve consistency, scalability, and maintainability.",
          "Developed new features and resolved complex technical challenges within the company's flagship enterprise application.",
          "Created custom GitHub Copilot CLI tooling to automate pull request documentation and streamline development workflows.",
          "Integrated AI agents and custom skills into development workflows to improve coding, debugging, and code review efficiency."
        ],
        technologies: [
          'React',
          'TypeScript',
          'Storybook',
          'Vitest',
          'GitHub Copilot',
          'Azure DevOps',
        ],
      },
      {
        id: 'experlogix-senior-i',
        title: 'Senior Software Engineer I',
        startDate: 'Jan 2023',
        endDate: 'Dec 2024',
        description: "Contributed to the development of an enhanced version of the company's flagship enterprise application using React and TypeScript, focusing on reusable components, shared libraries, and scalable application architecture.",
        achievements: [
          "Designed and implemented localization architecture and supporting libraries from the ground up.",
          "Enabled dynamic language switching and shared translation resources across multiple applications within a monorepo.",
          "Developed reusable React components and shared libraries to standardize functionality across applications.",
          "Contributed to the development of new features for the enhanced flagship enterprise application.",
          "Resolved complex technical issues and enhanced existing components to improve functionality and maintainability."
        ],
        technologies: [
          'React',
          'TypeScript',
          'Storybook',
        ],
      },
      {
        id: 'experlogix-software-engineer',
        title: 'Software Engineer',
        startDate: 'May 2022',
        endDate: 'Jan 2023',
        description: "Contributed to the redesign and enhancement of the company's flagship enterprise application using C#, .NET, and Angular, focusing on reusable component development, UI consistency, and improved user experiences.",
        achievements: [
          "Contributed to the redesign of the company's flagship enterprise application using C#, .NET, and Angular.",
          "Developed reusable Angular components using Storybook and Adobe Spectrum styling libraries.",
          "Improved UI consistency and component reusability across the application.",
          "Collaborated with designers and engineers to translate updated application designs into functional user interfaces."
        ],
        technologies: [
          'Angular',
          'TypeScript',
          'C#',
          '.NET',
          'Storybook',
          'Spectrum',
        ],
      },
    ],
  },
  {
    id: 'iOffice',
    name: 'iOffice, LP',
    location: 'Houston, TX',
    workArrangement: 'Hybrid',
    startDate: 'Nov 2018',
    endDate: 'April 2022',
    website: 'https://www.iofficecorp.com',
    roles: [
      {
        id: 'ioffice-software-engineer',
        title: 'Software Engineer',
        startDate: 'Nov 2018',
        endDate: 'April 2022',
        description: "Developed and enhanced enterprise web and mobile applications, focusing on localization, application architecture, and user experience. Collaborated with cross-functional teams to deliver new features, improve existing software, and support engineering team development.",
        achievements: [
          "Developed a localization management tool, integrated translation services, and managed localization providers to streamline multilingual application support.",
          "Collaborated on migrating a legacy ColdFusion module to Angular, improving application architecture and user experience.",
          "Co-developed and launched a redesigned mobile application, enhancing functionality and usability.",
          "Partnered with designers to improve user interfaces and user experiences across flagship application modules.",
          "Delivered new features and bug fixes while collaborating with QA on manual testing and automated test plans.",
          "Participated in technical interviews, mentored new engineers, and created onboarding and development process documentation."
        ],
        technologies: [
          'Angular',
          'AngularJS',
          'TypeScript',
          'Storybook',
          'SCSS',
          'LESS',
          'Jest',
        ]
      },
    ],
  }
] as const satisfies readonly ExperienceCompanyData[];