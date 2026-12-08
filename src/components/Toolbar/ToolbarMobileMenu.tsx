
import { useId, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import {
  navigationItems,
  resumeUrl,
} from './toolbar.constants';

import styles from './toolbar.module.css';

interface ToolbarMobileMenuProps {
  activeSection: string;
}

export function ToolbarMobileMenu({
  activeSection,
}: ToolbarMobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  return (
    <div
      className={styles.mobileMenu}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setIsOpen(false);
        }
      }}
    >
      <Button
        variant="ghost"
        size="icon"
        aria-label={
          isOpen ? 'Close navigation' : 'Open navigation'
        }
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X /> : <Menu />}
      </Button>

      <nav
        id={menuId}
        hidden={!isOpen}
        className={styles.mobilePanel}
        aria-label="Mobile navigation"
      >
        {navigationItems.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            aria-current={
              activeSection === href
                ? 'location'
                : undefined
            }
            className={cn(
              styles.mobileNavLink,
              activeSection === href &&
                styles.activeMobileNavLink,
            )}
            onClick={() => setIsOpen(false)}
          >
            {label}
          </a>
        ))}

        <div className={styles.mobileSeparator} />

        <a
          href={resumeUrl}
          download
          className={styles.mobileNavLink}
          onClick={() => setIsOpen(false)}
        >
          <Download size={16} />
          Download Résumé
        </a>
      </nav>
    </div>
  );
}
