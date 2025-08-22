export interface HeaderModel {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
}

export interface SummaryModel {
  title: string;
  description: string;
  careerSummary: string;
}

export interface ProjectModel {
  name: string;
  description: string;
  isRecent: boolean;
}

export interface ExperienceModel {
  company: string;
  location: string;
  position: string;
  period: string;
  description: string;
  projects: ProjectModel[];
}

export interface EducationModel {
  degree: string;
  specialization: string;
  institution: string;
}

export interface ResumeModel {
  header: HeaderModel;
  summary: SummaryModel;
  experience: ExperienceModel[];
  education: EducationModel[];
  [key: string]: any;
  skills: string[];
}
