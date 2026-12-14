import { ArrowUp, Sparkles } from 'lucide-react';

import { CelestialDivider } from '@/components/effects/CelestialDivider';

import styles from './footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <CelestialDivider />

      <div className={styles.container}>
        <div className={styles.brand}>
          <a href="#home" className={styles.logo}>
            <Sparkles size={24} aria-hidden="true" />
            <span>JBEN13</span>
          </a>

          <p className={styles.copyright}>
            © {year} Jessica Benjamin
          </p>
        </div>

        <div className={styles.credit}>
          <p className={styles.tagline}>
            Designed & developed with a little{' '}
            <span>magic.</span>
          </p>

          <p className={styles.technologies}>
            React · TypeScript · Vite
          </p>
        </div>

        <a
          href="#home"
          className={styles.backToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={20} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}