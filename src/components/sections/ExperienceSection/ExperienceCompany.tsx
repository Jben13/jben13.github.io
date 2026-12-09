import { ExperienceRole } from './ExperienceRole';
import { CelestialTrail } from '@/components/common/CelestialTrail';

import type { ExperienceCompanyData } from './experience.types';

import styles from './experience.module.css';

interface ExperienceCompanyProps {
  company: ExperienceCompanyData;
  isLastCompany: boolean;
}

export function ExperienceCompany({
  company,
  isLastCompany,
}: ExperienceCompanyProps) {
  return (
    <article
      className={styles.company}
      aria-label={company.name}
    >
      <ol className={styles.roles}>
        {company.roles.map((role, index) => {
          const isLastRole = index === company.roles.length - 1;
          const isLastTimelineRole = isLastCompany && isLastRole;

          return (
            <li
              key={role.id}
              className={styles.roleItem}
              data-company-transition={
                isLastRole && !isLastCompany
                  ? 'true'
                  : undefined
              }
            >
              {!isLastTimelineRole && (
                  <CelestialTrail />
                )}

              <ExperienceRole
                role={role}
                company={company}
              />
            </li>
          );
        })}
      </ol>
    </article>
  );
}