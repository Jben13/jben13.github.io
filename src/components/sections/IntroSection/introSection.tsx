import { Toolbar } from '@/components/Toolbar';
import { Starfield } from '@/components/effects/Starfield';
import { Wisteria } from '@/components/effects/Wisteria';

import { IntroContent } from './introContent';
import { IntroIllustration } from './introIllustrations';
import { violetNebula } from '@/assets';

import styles from './intro.module.css';

export function IntroSection() {
  return (
    <section id="home" className={styles.introSection}>
      <div aria-hidden="true" className={styles.decorations}>
        <img src={violetNebula} alt="" className={styles.background} />
        <div className={styles.backgroundOverlay} />
        <Starfield density={60} />
      </div>
      <Toolbar />
      <div className={styles.container}>
        <IntroContent />
        <IntroIllustration />
      </div>
      <div aria-hidden="true" className={styles.foregroundDecorations}>
        <Wisteria side="left" className={styles.wisteriaLeft} />
        <Wisteria side="right" className={styles.wisteriaRight} />
      </div>
    </section>
  );
}
