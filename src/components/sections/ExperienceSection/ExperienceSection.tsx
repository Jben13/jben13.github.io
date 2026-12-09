import { SectionHeading } from '@/components/common/SectionHeading';
import { Starfield } from '@/components/effects/Starfield';
import { ExperienceTimeline } from './ExperienceTimeline';
import { EXPERIENCE } from './experience.constants';

import styles from './experience.module.css';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className={styles.section}
      aria-labelledby="experience-heading"
    >
      <Starfield className={styles.starfield} density={80}/>
      <div className={styles.container}>
        <div className={styles.header}>
          <SectionHeading id="experience-heading">
            Professional Experience
          </SectionHeading>
        </div>
        <ExperienceTimeline companies={[...EXPERIENCE]} />
      </div>
    </section>
  );
}