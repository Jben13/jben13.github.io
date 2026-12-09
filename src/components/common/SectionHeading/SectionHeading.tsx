import type { ReactNode } from 'react';
import styles from './section-heading.module.css';

interface SectionHeadingProps {
  children: ReactNode;
  id?: string;
  className?: string;
  doubleLine?: boolean;
}

export function SectionHeading({
  children,
  id,
  className,
  doubleLine = false,
}: SectionHeadingProps) {
  if (doubleLine) {
    return (
      <div
      className={[styles.heading, className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={styles.decoration} aria-hidden="true">
        <span className={styles.lineLeft} />
        <span className={styles.star} />
      </div>  

      <h2 id={id} className={styles.title}>
        {children}
      </h2>

      <div className={styles.decoration} aria-hidden="true">
        <span className={styles.star} />
        <span className={styles.lineRight} />
      </div>
    </div>
    );
  }
  return (
    <div
      className={[styles.heading, className]
        .filter(Boolean)
        .join(' ')}
    >
      <h2 id={id} className={styles.title}>
        {children}
      </h2>

      <div className={styles.decoration} aria-hidden="true">
        <span className={styles.star} />
        <span className={styles.lineRight} />
      </div>
    </div>
  );
}