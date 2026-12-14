import { SectionHeading } from '@/components/common/SectionHeading';
import { Starfield } from '@/components/effects/Starfield';
import { ProjectCard } from './ProjectCard';
import { PROJECTS } from './projects.constants';

import styles from './projects.module.css';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className={styles.section}
      aria-labelledby="projects-heading"
    >
      <Starfield className={styles.starfield} density={80}/>
      <div className={styles.container}>
        <div className={styles.header}>
          <SectionHeading id="projects-heading">
            Featured Projects
          </SectionHeading>
        </div>

        <div className={styles.grid}>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project}/>
          ))}
        </div>
      </div>
    </section>
  );
}