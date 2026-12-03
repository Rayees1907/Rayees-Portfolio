export type SkillProficiencyTier = 'practical' | 'foundational' | 'learning';

export type TechIconKey =
  | 'azure'
  | 'aws'
  | 'docker'
  | 'kubernetes'
  | 'jenkins'
  | 'github-actions'
  | 'gitlab'
  | 'azure-devops'
  | 'terraform'
  | 'ansible'
  | 'linux'
  | 'nginx'
  | 'sonarqube'
  | 'trivy'
  | 'gitleaks'
  | 'bash'
  | 'python'
  | 'django'
  | 'postgresql'
  | 'redis'
  | 'git'
  | 'maven';

export interface ProfileConfig {
  fullName: string;
  monogram: string;
  headline: string;
  availabilityLabel: string;
  availabilityDetail: string;
  location: string;
  internshipLocation: string;
  email: string;
  linkedinUrl: string;
  linkedinHandle: string;
  githubUrl: string;
  githubHandle: string;
  resumePdfPath: string;
  /** Optional portrait path in /public; undefined renders a crisp geometric monogram instead of a placeholder photo */
  photoUrl?: string;
  /** Optional Formspree / form endpoint via VITE_CONTACT_ENDPOINT; falls back cleanly to mailto compose */
  contactEndpoint?: string;
  introSummary: string;
  targetRoleAreas: string[];
  targetJobTitles: string[];
}

export interface RecruiterHighlight {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface AboutBlock {
  paragraphs: string[];
  problemSolvingFocus: {
    title: string;
    detail: string;
  }[];
  currentlyLearningNote: string;
}

export interface SkillItem {
  name: string;
  icon: TechIconKey;
  tier: SkillProficiencyTier;
  tierLabel: string;
  capability: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'source' | 'pipeline' | 'security' | 'runtime' | 'data';
  x: number;
  y: number;
  description: string;
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  kind: 'Project' | 'Internship Engineering';
  featured?: boolean;
  simpleSummary: string;
  problemAddressed: string;
  roleAndContribution: string;
  technicalImplementation: string[];
  deploymentWorkflow: string[];
  technologies: string[];
  architecture: {
    summary: string;
    nodes: ArchNode[];
    edges: ArchEdge[];
  };
  /** Specific repository URL if published separately; otherwise links to GitHub profile cleanly */
  repoUrl?: string;
  liveDemoUrl?: string;
  githubProfileUrl: string;
}

export interface ExperienceItem {
  id: string;
  kind: 'Internship' | 'Training';
  role: string;
  organization: string;
  location: string;
  duration: string;
  durationBadge: string;
  summary: string;
  contributions: {
    verb: string;
    detail: string;
  }[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  focus: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Training Program' | 'Internship Credential';
  note: string;
  /** Only include if a verified public credential URL exists */
  verificationUrl?: string;
}

export interface WhyHireItem {
  id: string;
  title: string;
  evidenceTag: string;
  description: string;
  linkedSource: string;
}

export interface PipelineStage {
  id: string;
  title: string;
  tool: string;
  category: 'source' | 'ci' | 'security' | 'container' | 'infra' | 'runtime';
  summary: string;
  terminalLines: string[];
}

export interface PipelineScenario {
  id: string;
  name: string;
  badge: string;
  description: string;
  stages: PipelineStage[];
}
