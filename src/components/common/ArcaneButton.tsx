import type { ComponentProps } from 'react';
import { Mail, Sparkles } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa6';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const arcaneIcons = {
  mail: Mail,
  github: Github,
  sparkles: Sparkles,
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

type ArcaneButtonProps = Omit<ComponentProps<typeof Button>, 'variant'> & {
  appearance?: 'glow' | 'celestial';
  showIcon?: boolean;
  icon?: keyof typeof arcaneIcons;
};

export function ArcaneButton({
  children,
  className,
  appearance = 'glow',
  showIcon = true,
  icon = 'sparkles',
  ...props
}: ArcaneButtonProps) {
  const Icon = arcaneIcons[icon];
  const config = arcaneAppearances[appearance];

  return (
    <Button
      {...props}
      variant={appearance === 'celestial' ? 'outline' : 'default'}
      className={cn(
        'arcane-button inline-flex h-11 items-center justify-center',
        'gap-2 rounded-full px-5 text-sm font-medium',
        config.className,
        className,
      )}
    >
      {showIcon && (
        <Icon aria-hidden="true" className="size-4 shrink-0"/>
      )}
      {children}
    </Button>
  );
}