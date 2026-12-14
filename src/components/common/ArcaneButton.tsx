import type { ComponentProps } from 'react';
import { Download, Mail, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const arcaneIcons = {
  mail: Mail,
  github: FaGithub,
  sparkles: Sparkles,
  download: Download,
} as const;

const arcaneAppearances = {
  glow: {
    variant: 'default',
    className: 'arcane-button-glow',
  },
  celestial: {
    variant: 'outline',
    className: 'arcane-button-outline',
  },
} as const;

type ArcaneButtonProps = Omit<
  ComponentProps<typeof Button>,
  'variant' | 'render' | 'nativeButton'
> & {
  appearance?: keyof typeof arcaneAppearances;
  showIcon?: boolean;
  icon?: keyof typeof arcaneIcons;
  href?: string;
  openInNewTab?: boolean;
  download?: boolean | string;
};

export function ArcaneButton({
  children,
  className,
  appearance = 'glow',
  showIcon = true,
  icon = 'sparkles',
  href,
  openInNewTab = true,
  download,
  ...props
}: ArcaneButtonProps) {
  const Icon = arcaneIcons[icon];
  const config = arcaneAppearances[appearance];

  return (
    <Button
      {...props}
      variant={config.variant}
      nativeButton={!href}
      render={
        href ? (
          <a
            href={href}
            target={openInNewTab ? '_blank' : undefined}
            rel={openInNewTab ? 'noopener noreferrer' : undefined}
            download={download}
          />
        ) : undefined
      }
      className={cn(
        'arcane-button',
        config.className,
        'inline-flex h-11 items-center justify-center',
        'gap-2 rounded-full px-5 text-sm font-medium',
        className,
      )}
    >
      {showIcon && <Icon aria-hidden="true" className="size-4 shrink-0" />}
      {children}
    </Button>
  );
}
