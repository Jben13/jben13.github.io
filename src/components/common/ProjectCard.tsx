
import type { LucideIcon } from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { Starfield } from '../effects/Starfield';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  technologies?: string[];
  href?: string;
  className?: string;
}

export function ProjectCard({
  title,
  description,
  icon: Icon,
  technologies = [],
  href,
  className,
}: ProjectCardProps) {
  return (
    <Card
      className={cn(
        'arcane-card relative isolate overflow-hidden',
        'flex h-full flex-col',
        className,
      )}
    >
      <Starfield
        density={20}
        className="opacity-30"
      />

      <CardHeader className="relative">
        <div
          className="
            mb-3 flex size-12 items-center justify-center
            rounded-lg border border-violet-light/20
            bg-accent text-violet-light
          "
        >
          <Icon aria-hidden="true" className="size-6" />
        </div>

        <CardTitle className="font-heading text-xl">
          {title}
        </CardTitle>

        <CardDescription>
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="relative flex-1">
        <div className="flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <Badge
              key={technology}
              variant="secondary"
            >
              {technology}
            </Badge>
          ))}
        </div>
      </CardContent>

      {href && (
        <CardFooter className="relative">
          <a
            href={href}
            className="
              group flex w-full items-center justify-between
              text-sm font-medium text-violet-light
              transition-colors hover:text-magic-glow
            "
          >
            Explore project

            <ArrowUpRight
              aria-hidden="true"
              className="
                size-4 transition-transform
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          </a>
        </CardFooter>
      )}
    </Card>
  );
}
