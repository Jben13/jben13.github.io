import { ABOUT_HIGHLIGHTS } from './about.constants';
import styles from './about.module.css';

export function AboutHighlights() {
  return (
    <ul
      className={styles.highlights}
      aria-label="Engineering strengths"
    >
      {ABOUT_HIGHLIGHTS.map(
        ({ icon: Icon, title }) => (
          <li key={title} className={styles.highlight}>
            <Icon
              className={styles.highlightIcon}
              strokeWidth={1.75}
              aria-hidden="true"
            />

            <div className={styles.highlightContent}>
              <span className={styles.highlightTitle}>
                {title}
              </span>
            </div>
          </li>
        ),
      )}
    </ul>
  );
}