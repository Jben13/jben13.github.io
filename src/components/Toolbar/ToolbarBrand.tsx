
import { doubleStar } from '@/assets';

import styles from './toolbar.module.css';

export function ToolbarBrand() {
  return (
    <a
      href="#home"
      className={styles.brand}
      aria-label="Portfolio home"
    >
      <img src={doubleStar} className={styles.brandIcon} aria-hidden="true" alt=""/>

      <span className={styles.brandName}>
        JBen13
      </span>
    </a>
  );
}
