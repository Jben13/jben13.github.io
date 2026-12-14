import { SectionHeading } from '@/components/common/SectionHeading/SectionHeading';
import { ContactActions } from './ContactActions';
import { ContactDecorations } from './ContactDecorations';

import styles from './contact.module.css';

export function ContactSection() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <ContactDecorations />

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.headingContainer}>
            <SectionHeading id="contact-heading" doubleLine>
              Let's build something together.
            </SectionHeading>
          </div>

          <p className={styles.description}>
            I'm always interested in new opportunities, meaningful projects, and connecting with
            others who share a passion for technology and creative problem-solving.
          </p>

          <ContactActions />
        </div>
      </div>
    </section>
  );
}
