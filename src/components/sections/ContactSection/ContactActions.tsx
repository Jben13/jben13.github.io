import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { CONTACT_INFO } from './contact.constants';
import styles from './contact.module.css';

export function ContactActions() {
  const { email, github, linkedin } = CONTACT_INFO;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        {email && (
           <a
            href={`mailto:${email}`}
            className="
              arcane-button arcane-button-glow
              inline-flex h-11 items-center justify-center
              gap-2 rounded-full px-5
              text-sm font-medium
            "
          >
            <Mail className="size-4" aria-hidden="true" />
            Get in Touch
          </a>
        )}
      </div>
      <div className={styles.socialLinks}>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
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
          >
            <FaLinkedin size={22} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}