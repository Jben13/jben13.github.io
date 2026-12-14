import { useActiveSection } from '@/hooks/useActiveSection';
import { ArcaneButton } from '@/components/common/ArcaneButton';
import { ToolbarBrand } from './ToolbarBrand';
import { ToolbarNavigation } from './ToolbarNavigation';
import { ToolbarMobileMenu } from './ToolbarMobileMenu';

import { navigationItems, resumeUrl } from './toolbar.constants';

import styles from './toolbar.module.css';

const sectionIds = navigationItems.map(({ href }) => href.slice(1));

export function Toolbar() {
  const activeSection = useActiveSection(sectionIds);

  return (
    <header className={styles.toolbar}>
      <div className={styles.container}>
        <ToolbarBrand />
        <ToolbarNavigation activeSection={activeSection} />
        <ArcaneButton
          appearance="celestial"
          icon="download"
          href={resumeUrl}
          download="Jessica_Benjamin_2026_Resume_v4.pdf"
          className={styles.resumeButton}
        >
          Resume
        </ArcaneButton>

        <ToolbarMobileMenu activeSection={activeSection} />
      </div>

      <div className={styles.divider} aria-hidden="true">
        <span className={styles.lineLeft} />
        <span className={styles.star} />
        <span className={styles.lineRight} />
      </div>
    </header>
  );
}
