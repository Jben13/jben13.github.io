import { CelestialStar } from '@/components/common/CelestialStar';

import type {
  ExperienceCompanyData,
  ExperienceRoleData,
} from './experience.types';

import styles from './experience.module.css';


interface ExperienceRoleProps {
  role: ExperienceRoleData;
  company: ExperienceCompanyData;
}

export function ExperienceRole({
  role,
  company,
}: ExperienceRoleProps) {
  const {
    id,
    title,
    startDate,
    endDate,
    achievements,
  } = role;

  return (
    <article
      className={styles.role}
      aria-labelledby={`${id}-heading`}
    >
      <CelestialStar className={styles.marker} />

      <header className={styles.roleHeader}>
        <h3
          id={`${id}-heading`}
          className={styles.roleTitle}
        >
          {title}
        </h3>

        <div className={styles.roleMeta}>
          {company.website ? (
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.companyLink}
            >
              {company.name}
            </a>
          ) : (
            <span>{company.name}</span>
          )}

          <span
            className={styles.metaSeparator}
            aria-hidden="true"
          >
            ·
          </span>

          <span className={styles.roleDate}>
            {startDate} – {endDate}
          </span>
        </div>

        <div className={styles.roleLocation}>
          {company.location}

          {company.workArrangement && (
            <>
              <span aria-hidden="true"> · </span>
              {company.workArrangement}
            </>
          )}
        </div>
      </header>

      <ul className={styles.achievements}>
        {achievements.map((achievement) => (
          <li
            key={achievement}
            className={styles.achievement}
          >
            {achievement}
          </li>
        ))}
      </ul>
    </article>
  );
}