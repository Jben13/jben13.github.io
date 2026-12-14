import { useId, type CSSProperties } from 'react';
import { SkillIcon } from './SkillIcon';
import type { SkillCategory } from './skills.types';

import styles from './skills.module.css';
import { SkillBadge } from './SkillBadge';

interface SkillCardProps {
  category: SkillCategory;
}

export function SkillCard({ category }: SkillCardProps) {
  const { id, title, icon: Icon, color, skills } = category;
  const headingId = useId();

  return (
    <article
      className={`${styles.card} ${styles[id]}`}
      aria-labelledby={headingId}
      style={{ '--accent': color } as CSSProperties}
    >
      <div className={styles.cardHeader}>
        <SkillIcon icon={Icon} color={color} size={86} />
        <h3 id={headingId} className={styles.cardTitle}>
          {title}
        </h3>
      </div>
      <div className={styles.cardDivider} aria-hidden="true">
        <span>✦</span>
      </div>
      <div className={styles.cardContent}>
        <ul className={styles.skillList}>
          {skills.map((skill) => (
            <li key={skill.name}>
              <SkillBadge skill={skill} />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
