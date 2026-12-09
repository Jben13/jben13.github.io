import { celestialTerrarium } from '@/assets';
import styles from './about.module.css';

export function AboutIllustration() {
  return (
    <div className={styles.illustration} aria-hidden="true">
      <div className={styles.illustrationGlow} />
      <img
        src={celestialTerrarium}
        className={styles.terrarium}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}