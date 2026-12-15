import { ArcaneButton } from '@/components/common/ArcaneButton';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { PROFILE_INFO } from '@/data/profile';
import styles from './contact.module.css';

export function ContactActions() {
  const { email, github, linkedin } = PROFILE_INFO;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        {email && <ArcaneButton icon="mail" href={email}>Get in Touch</ArcaneButton>}
      </div>
      <div className={styles.socialLinks}>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="GitHub"
          >
            <FaGithub size={22} aria-hidden="true" />
          </a>
        )}

        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="LinkedIn"
          >
            <FaLinkedin size={22} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
