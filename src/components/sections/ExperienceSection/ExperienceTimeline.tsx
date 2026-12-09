import { ExperienceCompany } from './ExperienceCompany';

import type { ExperienceCompanyData } from './experience.types';

import styles from './experience.module.css';

interface ExperienceTimelineProps {
  companies: ExperienceCompanyData[];
}

export function ExperienceTimeline({
  companies,
}: ExperienceTimelineProps) {
  return (
    <ol className={styles.timeline}>
      {companies.map((company, index) => (
        <li
          key={company.id}
          className={styles.timelineItem}
        >
          <ExperienceCompany
            company={company}
            isLastCompany={index === companies.length - 1}
          />
        </li>
      ))}
    </ol>
  );
}