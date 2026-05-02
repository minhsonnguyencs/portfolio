export interface CategoryColors {
  headerColor: string;
  bg: string;
  border: string;
  textColor: string;
  glow: string;
}

export interface SkillItem {
  name: string;
  icon: string;
  iconColor?: string;
}

export interface SkillCategory {
  label: string;
  headerIcon: string;
  colors: CategoryColors;
  skills: SkillItem[];
}

export interface AllSkillsData {
  generalSkills: SkillCategory[];
  skillsWeb: SkillCategory[];
  skillsData: SkillCategory[];
}
