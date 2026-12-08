import { SectionHeading } from '../../common/SectionHeading';
import styles from './about.module.css';

export function AboutContent() {
  return (
    <div className={styles.content}>
      <SectionHeading id="about-heading">
        About Me
      </SectionHeading>

      <div className={styles.description}>
        <p>
          I'm a Senior Software Engineer with over{' '}
          <strong>8 years of experience</strong> building
          and enhancing enterprise, web, and mobile
          applications.
        </p>

        <p>
          I enjoy solving complex problems, building
          reusable systems, and finding ways to make
          software better for both users and developers.
          Whether I'm building something from the ground
          up or improving an existing application, I bring
          curiosity, creativity, and a thoughtful approach
          to everything I build.
        </p>
      </div>
    </div>
  );
}