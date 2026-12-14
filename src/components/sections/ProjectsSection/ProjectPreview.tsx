import {
  Code2,
  Languages,
  Blocks,
  Bot,
  Sparkles,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';
import type { ProjectData } from './projects.types';

import styles from './projects.module.css';

const PROJECT_ICONS: Record<string, LucideIcon> = {
  portfolio: Code2,
  localization: Languages,
  'component-library': Blocks,
  'developer-automation': Bot,
};

interface ProjectPreviewProps {
  project: ProjectData;
}

export function ProjectPreview({
  project,
}: ProjectPreviewProps) {
  const Icon = PROJECT_ICONS[project.id] ?? Code2;

  return (
    <div className={styles.preview}>
      {project.image ? (
        <img
          src={project.image}
          alt={project.imageAlt ?? ''}
          className={styles.previewImage}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className={styles.previewFallback} aria-hidden="true">
          <div className={styles.previewGlow} />
          <div className={styles.orbit} />
          <Sparkles className={styles.sparkleLeft} />
          <Sparkles className={styles.sparkleRight} />

          <div className={styles.previewIcon}>
            <Icon size={48} strokeWidth={1.25} />
          </div>
        </div>
      )}

      {project.featured && (
        <span className={styles.featuredLabel}>
          <Sparkles size={14} aria-hidden="true" />
          Featured
        </span>
      )}
    </div>
  );
}