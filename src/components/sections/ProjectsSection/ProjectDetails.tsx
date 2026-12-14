import {
  BookOpen,
  Target,
  Lightbulb,
  Sparkles,
  Check,
} from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

import type { ProjectData } from './projects.types';

import styles from './projects.module.css';

interface ProjectDetailsProps {
  project: ProjectData;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetails({
  project,
  open,
  onOpenChange,
}: ProjectDetailsProps) {
  if (!project.details) return null;

  const {
    overview,
    challenge,
    solution,
    highlights,
  } = project.details;

  const sections = [
    {
      title: 'Overview',
      icon: BookOpen,
      content: overview,
    },
    {
      title: 'The Challenge',
      icon: Target,
      content: challenge,
    },
    {
      title: 'The Solution',
      icon: Lightbulb,
      content: solution,
    },
  ];

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className={styles.dialog}>
        <DialogHeader>
          <DialogTitle className={styles.dialogTitle}>
            {project.title}
          </DialogTitle>

          <DialogDescription
            className={styles.dialogDescription}
          >
            {project.description}
          </DialogDescription>
        </DialogHeader>

        <ul className={styles.technologies}>
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className={styles.technology}
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className={styles.dialogBody}>
          {sections.map(({ title, icon: Icon, content }) => (
            <section
              key={title}
              className={styles.detailSection}
            >
              <h3 className={styles.detailHeading}>
                <Icon size={20} aria-hidden="true" />
                {title}
              </h3>

              <p>{content}</p>
            </section>
          ))}

          <section className={styles.detailSection}>
            <h3 className={styles.detailHeading}>
              <Sparkles size={20} aria-hidden="true" />
              Key Highlights
            </h3>

            <ul className={styles.highlightList}>
              {highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={16} aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}