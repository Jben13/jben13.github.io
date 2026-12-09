
import { SectionHeading } from '../../common/SectionHeading';
import { Starfield } from '@/components/effects/Starfield';
import { ObservatoryDecorations } from './ObservatoryDecorations';
import { SkillCard } from './SkillCard';
import { SKILL_CATEGORIES } from './skills.constants';

import styles from './skills.module.css';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className={styles.section}
      aria-labelledby="skills-heading"
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <SectionHeading id="skills-heading">
            Technical Skills
          </SectionHeading>
          <p className={styles.description}>
            The languages, frameworks, and tools
            behind the software I build.
          </p>
        </div>
        <Starfield className={styles.starfield} density={80}/>
        <div className={styles.observatory}>
          <ObservatoryDecorations />
          <div className={styles.grid}>
            {SKILL_CATEGORIES.map((category) => (
              <SkillCard
                key={category.id}
                category={category}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
