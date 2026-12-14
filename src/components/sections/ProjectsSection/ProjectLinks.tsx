import {
  // Github,
  ExternalLink,
  ArrowRight,
  LockKeyhole,
} from 'lucide-react';

import type { ProjectData } from './projects.types';

import styles from './projects.module.css';

interface ProjectLinksProps {
  project: ProjectData;
  onViewDetails: () => void;
}

export function ProjectLinks({
  project,
  onViewDetails,
}: ProjectLinksProps) {
  const isProfessional =
    project.category === 'professional';

  return (
    <div className={styles.actions}>
      <div className={styles.externalLinks}>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.actionLink}
          >
            {/* <Github size={17} aria-hidden="true" /> */}
            View Code
          </a>
        )}

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.actionLink}
          >
            <ExternalLink size={16} aria-hidden="true" />
            Live Demo
          </a>
        )}

        {isProfessional && !project.githubUrl && (
          <span className={styles.privateProject}>
            <LockKeyhole size={14} aria-hidden="true" />
            Enterprise Project
          </span>
        )}
      </div>

      {project.details && (
        <button
          type="button"
          className={styles.detailsButton}
          onClick={onViewDetails}
        >
          {isProfessional
            ? 'View Case Study'
            : 'View Details'}

          <ArrowRight size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}