import type { LucideIcon } from 'lucide-react';

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  color: string;
  skills: Skill[];
}
