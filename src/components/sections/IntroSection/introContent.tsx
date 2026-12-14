import { IntroActions } from './introActions';
import { doubleStar } from '@/assets';
import styles from './intro.module.css';
import { CelestialOrbit } from '@/components/effects/CelestialOrbit';

export function IntroContent() {
  return (
    <div className={styles.content}>
      <div className="flex items-center gap-2 text-lavender">
        <div className={styles.greeting}>
          <img src={doubleStar} className={styles.greetingIcon} aria-hidden="true" alt=""/>
          <span className={styles.greetingIntro}>Hi, I'm</span>
          <span className={styles.greetingName}>Jessica.</span>
        </div>
      </div>
      <div className="w-full">

        <p
        className="
          w-full font-mono text-sm font-medium uppercase
          leading-relaxed tracking-widest
          text-violet-light sm:text-base
        "
      >
        Senior Software Engineer
        <span className="mx-2 text-muted-foreground">/</span>
        Senior Frontend Engineer
      </p>
      </div>
      
      <div className={styles.headlineWrapper}>
        <CelestialOrbit className={styles.headlineOrbit} variant="headline" />
        <h1 className={styles.headline}>
          Engineering solutions to complex problems through the{' '}
          <span className={styles.headlineAccent}>
            magic of code.
          </span>
        </h1>
      </div>
      <div>
        <IntroActions />
      </div>
    </div>
  );
}