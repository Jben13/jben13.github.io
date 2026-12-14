import { enchantedValley } from '@/assets';

import styles from './contact.module.css';

export function ContactDecorations() {
  return (
    <div
      className={styles.decorations}
      aria-hidden="true"
    >
      <img
        src={enchantedValley}
        alt=""
        className={styles.backgroundImage}/>
        <div className={styles.backgroundOverlay} />
    </div>
  );
}