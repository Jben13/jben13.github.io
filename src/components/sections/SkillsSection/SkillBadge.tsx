import type { Skill } from './skills.types';
import styles from './skills.module.css';

interface SkillBadgeProps {
  skill: Skill;
}

export function SkillBadge({ skill }: SkillBadgeProps) {
  return (
    <span className={styles.skillBadge}>
      {skill.icon && (
        <img
          src={skill.icon}
          className={styles.skillIcon}
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
      )}
      {skill.name}
    </span>
  );
}
