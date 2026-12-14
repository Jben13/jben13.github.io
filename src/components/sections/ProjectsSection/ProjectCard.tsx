import { useState } from 'react';

import { ProjectPreview } from './ProjectPreview';
import { ProjectLinks } from './ProjectLinks';
import { ProjectDetails } from './ProjectDetails';

import type { ProjectData } from './projects.types';

import styles from './projects.module.css';

interface ProjectCardProps {
  project: ProjectData;
}

const CATEGORY_LABELS = {
  personal: 'Personal Project',
  professional: 'Professional Project',
  'open-source': 'Open Source',
} as const;

export function ProjectCard({
  project,
}: ProjectCardProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <article
      className={styles.card}
      data-featured={project.featured || undefined}
      aria-labelledby={`${project.id}-heading`}
    >
      <ProjectPreview project={project} />

      <div className={styles.cardContent}>
        <span className={styles.category}>
          {CATEGORY_LABELS[project.category]}
        </span>

        <h3 id={`${project.id}-heading`} className={styles.title}>
          {project.title}
        </h3>

        <p className={styles.description}>
          {project.description}
        </p>

        <ul
          className={styles.technologies}
          aria-label="Technologies used"
        >
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className={styles.technology}
            >
              {technology}
            </li>
          ))}
        </ul>

        <ProjectLinks
          project={project}
          onViewDetails={() => setDetailsOpen(true)}
        />
      </div>

      {project.details && (
        <ProjectDetails
          project={project}
          open={detailsOpen}
          onOpenChange={setDetailsOpen}
        />
      )}
    </article>
  );
}