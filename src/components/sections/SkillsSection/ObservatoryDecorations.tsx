import { enchantedArmillary } from '@/assets';

import styles from './skills.module.css';

export function ObservatoryDecorations() {
  return (
    <>
      <img
        className={styles.armillary}
        src={enchantedArmillary}
        alt=""
        aria-hidden="true"
        decoding="async"
      />
    </>
  );
}
