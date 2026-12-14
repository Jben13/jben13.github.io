import { ArcaneButton } from '@/components/common/ArcaneButton';
import { PROFILE_INFO } from '@/data/profile';

export function IntroActions() {
  const { email, github } = PROFILE_INFO;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <ArcaneButton icon="github" href={github}>
          View Projects
        </ArcaneButton>
        <ArcaneButton icon="mail" appearance="celestial" href={email}>
          Get in Touch
        </ArcaneButton>
      </div>
    </div>
  );
}
