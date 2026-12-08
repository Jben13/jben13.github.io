
import { cn } from '@/lib/utils';

import { navigationItems } from './toolbar.constants';
import styles from './toolbar.module.css';

interface ToolbarNavigationProps {
  activeSection: string;
}

export function ToolbarNavigation({
  activeSection,
}: ToolbarNavigationProps) {
  return (
    <nav
      className={styles.navigation}
      aria-label="Primary navigation"
    >
      {navigationItems.map(({ label, href }) => {
        const isActive = activeSection === href;

        return (
          <a
            key={href}
            href={href}
            aria-current={
              isActive ? 'location' : undefined
            }
            className={cn(
              styles.navLink,
              isActive && styles.activeNavLink,
            )}
          >
            {label}
          </a>
        );
      })}
    </nav>
  );
}
