import { ArcaneButton } from '@/components/common/ArcaneButton';

export function IntroActions() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <ArcaneButton icon="github">View Projects</ArcaneButton>
        <ArcaneButton icon="mail" appearance='celestial'>Get in Touch</ArcaneButton>
      </div>
    </div>
  );
}
