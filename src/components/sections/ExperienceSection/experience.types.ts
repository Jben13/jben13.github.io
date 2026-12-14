export interface ExperienceRoleData {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  description?: string;
  achievements: readonly string[];
  technologies?: readonly string[];
}

export interface ExperienceCompanyData {
  id: string;
  name: string;
  location: string;
  workArrangement?: 'Remote' | 'Hybrid' | 'On-site';
  startDate: string;
  endDate: string;
  website?: string;
  logo?: string;
  roles: readonly ExperienceRoleData[];
}
