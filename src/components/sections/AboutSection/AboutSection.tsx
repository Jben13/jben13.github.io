import { Starfield } from '@/components/effects/Starfield';
import { AboutContent } from './AboutContent';
import { AboutHighlights } from './AboutHighlights';
import { AboutIllustration } from './AboutIllustration';

import styles from './about.module.css';

export function AboutSection() {
  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="about-heading"
    >
      <Starfield className={styles.starfield} density={60} />
      <div className={styles.container}>
        <AboutIllustration />
        <AboutContent />
        <AboutHighlights />
      </div>
    </section>
  );
}