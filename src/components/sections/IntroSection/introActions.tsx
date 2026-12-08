
import { Mail } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';

export function IntroActions() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <a
          href="#projects"
          className="
            arcane-button arcane-button-glow
            inline-flex h-11 items-center justify-center
            gap-2 rounded-full px-5
            text-sm font-medium
          "
        >
          <FaGithub size="1rem" aria-hidden="true" />
          View Projects
        </a>
        <a
          href="#contact"
          className="
            arcane-button arcane-button-outline
            inline-flex h-11 items-center justify-center
            gap-2 rounded-full px-5
            text-sm font-medium
          "
        >
          <Mail className="size-4" aria-hidden="true" />
          Get in Touch
        </a>
      </div>
    </div>
  );
}
