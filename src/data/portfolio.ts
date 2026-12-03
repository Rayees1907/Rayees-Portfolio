import type {
  AboutBlock,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  PipelineScenario,
  ProfileConfig,
  ProjectItem,
  RecruiterHighlight,
  SkillCategory,
  WhyHireItem,
} from './types';

/**
 * Centralized portfolio data derived directly from Syed Mohammad Rayees's resume.
 * Update entries here without modifying React components.
 */
export const PROFILE: ProfileConfig = {
  fullName: 'Syed Mohammad Rayees',
  monogram: 'SMR',
  headline: 'Junior DevOps & Cloud Engineer · CI/CD Automation, Docker, Microsoft Azure & DevSecOps',
  availabilityLabel: 'Open to Entry-Level Opportunities',
  availabilityDetail: 'Available for full-time roles across India (Remote / Relocation)',
  location: 'Hubli, Karnataka, India',
  internshipLocation: 'Bengaluru, Karnataka',
  email: 'syedrayees1907@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/rayees-devops',
  linkedinHandle: 'linkedin.com/in/rayees-devops',
  githubUrl: 'https://github.com/Rayees1907',
  githubHandle: 'github.com/Rayees1907',
  resumePdfPath: '/Syed_Mohammad_Rayees_Resume.pdf',
  // Editable optional portrait path in /public. Leave undefined to render the geometric monogram badge.
  photoUrl: undefined,
  // Optional form backend URL (e.g. Formspree). When unset, the contact form opens a pre-filled mailto draft honestly.
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || undefined,
  introSummary:
    'Entry-level DevOps Engineer with 6 months of internship experience automating CI/CD pipelines, containerizing multi-service workloads, and deploying applications on Microsoft Azure with Linux, Nginx, and DevSecOps security gates. Currently expanding software engineering skills in Python and Django.',
  targetRoleAreas: [
    'CI/CD & Deployment Automation',
    'Cloud Infrastructure (Azure & AWS)',
    'Linux & Systems Administration',
    'Docker & Multi-Service Containers',
    'IT, Technical & Application Support',
    'Python & Django (Currently Learning)',
  ],
  targetJobTitles: [
    'DevOps Engineer',
    'Cloud Engineer',
    'Linux Administrator',
    'System Administrator',
    'Infrastructure Engineer',
    'Junior Site Reliability Engineer',
    'IT Support Engineer',
    'Technical Support Engineer',
    'Application Support Engineer',
    'Associate Software Engineer',
    'Junior Python Developer (Entry-Level)',
  ],
};

export const RECRUITER_HIGHLIGHTS: RecruiterHighlight[] = [
  {
    id: 'exp',
    label: 'Hands-on Experience',
    value: '6 Months Internship',
    detail: 'DevOps Engineer Intern at AKHM Software Solutions Pvt. Ltd. (Dec 2025 – May 2026)',
  },
  {
    id: 'core',
    label: 'Strongest Stack',
    value: 'CI/CD · Docker · Azure · Linux',
    detail: 'Jenkins, GitHub Actions, Docker Compose, Nginx reverse proxy, Azure VMs & VNet',
  },
  {
    id: 'security',
    label: 'DevSecOps Practice',
    value: 'SAST, Trivy & Gitleaks',
    detail: 'Integrated SonarQube quality gates, container vulnerability scans & secret detection',
  },
  {
    id: 'education',
    label: 'Academic Foundation',
    value: 'MCA (7.90 / 10 GPA)',
    detail: 'Master of Computer Applications (2023–2025) + AWS SAA Training (upGrad)',
  },
];

export const ABOUT_CONTENT: AboutBlock = {
  paragraphs: [
    'I am Syed Mohammad Rayees, an entry-level DevOps and Cloud Infrastructure Engineer based in Karnataka, India, holding a Master of Computer Applications (MCA) and 6 months of hands-on internship experience in Bengaluru.',
    'During my DevOps Engineering internship at AKHM Software Solutions, I worked directly on the mechanics of modern software delivery—writing Jenkins and GitHub Actions pipelines, containerizing multi-tier applications with Docker and Docker Compose, provisioning Microsoft Azure virtual machines and virtual networks, and configuring Nginx for reverse proxy routing and load balancing.',
    'Alongside infrastructure, Linux administration, and DevSecOps security checks, I am actively learning Python and Django to strengthen my application development foundation so I can bridge both operations and software engineering teams effectively.',
  ],
  problemSolvingFocus: [
    {
      title: 'Automating Manual Build & Release Steps',
      detail: 'Replacing repetitive deployments with webhook-triggered Jenkins and GitHub Actions workflows.',
    },
    {
      title: 'Standardizing Environments with Containers',
      detail: 'Packaging frontend, backend, database, and cache tiers in Docker & Compose to eliminate environment drift.',
    },
    {
      title: 'Securing Delivery Pipelines Early',
      detail: 'Catching leaked secrets, code issues, and image vulnerabilities before deployment using Gitleaks, SonarQube, and Trivy.',
    },
    {
      title: 'Routing & Cloud Networking Fundamentals',
      detail: 'Configuring Azure VMs, VNets, and Nginx reverse proxy/load balancing for reliable multi-service traffic flow.',
    },
  ],
  currentlyLearningNote:
    'Current learning focus: Building practical backend and web development fluency in Python and Django while continuing to deepen infrastructure, Linux, and cloud operations expertise.',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'linux-systems',
    title: 'Operating Systems & Linux Administration',
    subtitle: 'Server operations, service troubleshooting, and shell-level diagnostics',
    items: [
      {
        name: 'Linux Administration',
        icon: 'linux',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Manage Linux server environments for containerized workloads, service status checks, networking diagnostics, and self-hosted runner setups.',
      },
      {
        name: 'Bash Scripting',
        icon: 'bash',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Write shell commands and automation steps inside CI/CD jobs to build artifacts, verify environments, and orchestrate container restarts.',
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    subtitle: 'Virtual infrastructure, networking, storage, and foundational AWS architecture',
    items: [
      {
        name: 'Microsoft Azure',
        icon: 'azure',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Provisioned Virtual Machines, configured Virtual Networks (VNet), and integrated Azure Blob Storage for multi-tier web deployments.',
      },
      {
        name: 'Amazon Web Services (AWS)',
        icon: 'aws',
        tier: 'foundational',
        tierLabel: 'Training & Lab Exposure',
        capability:
          'Trained across core AWS infrastructure services—EC2, S3, IAM, VPC, and RDS—through the AWS Solutions Architect – Associate program.',
      },
    ],
  },
  {
    id: 'containers',
    title: 'Containers & Orchestration',
    subtitle: 'Packaging, multi-service isolation, and container registry workflows',
    items: [
      {
        name: 'Docker & Docker Hub',
        icon: 'docker',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Containerized Java and multi-tier web services, built reproducible images in CI, scanned images for CVEs, and published to Docker Hub.',
      },
      {
        name: 'Docker Compose',
        icon: 'docker',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Defined and isolated multi-service application stacks (application tiers, PostgreSQL, Redis) to standardize build and runtime stages.',
      },
      {
        name: 'Kubernetes',
        icon: 'kubernetes',
        tier: 'foundational',
        tierLabel: 'Foundational / Exposure',
        capability:
          'Familiar with core Kubernetes container orchestration concepts, pod lifecycle, and service abstractions alongside Docker workflows.',
      },
    ],
  },
  {
    id: 'cicd',
    title: 'CI/CD & Build Automation',
    subtitle: 'Webhook-driven builds, automated tests, and deployment pipelines',
    items: [
      {
        name: 'Jenkins & GitHub Webhooks',
        icon: 'jenkins',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Built and maintained automated Jenkins pipelines triggered by GitHub webhooks to build Docker images and deploy to Azure VMs.',
      },
      {
        name: 'GitHub Actions (Self-Hosted Runners)',
        icon: 'github-actions',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Configured self-hosted runner workflows automating Maven builds, test execution, artifact handling, security scans, and image publishing.',
      },
      {
        name: 'GitLab CI/CD & Azure DevOps',
        icon: 'gitlab',
        tier: 'foundational',
        tierLabel: 'Tool Familiarity',
        capability:
          'Familiar with pipeline definitions, stage orchestration, and repository-integrated CI/CD concepts in GitLab CI/CD and Azure DevOps.',
      },
      {
        name: 'Maven',
        icon: 'maven',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Automated Java compilation, dependency resolution, unit test runs, and artifact packaging inside CI pipelines.',
      },
    ],
  },
  {
    id: 'iac',
    title: 'Infrastructure as Code & Configuration',
    subtitle: 'Declarative provisioning and repeatable server configuration',
    items: [
      {
        name: 'Terraform',
        icon: 'terraform',
        tier: 'foundational',
        tierLabel: 'Foundational / Exposure',
        capability:
          'Understands declarative infrastructure provisioning workflows for cloud compute and networking resources.',
      },
      {
        name: 'Ansible',
        icon: 'ansible',
        tier: 'foundational',
        tierLabel: 'Foundational / Exposure',
        capability:
          'Familiar with agentless configuration management and playbook-driven server setup automation.',
      },
    ],
  },
  {
    id: 'networking',
    title: 'Networking & Traffic Routing',
    subtitle: 'Reverse proxying, load distribution, and cloud network isolation',
    items: [
      {
        name: 'Nginx (Reverse Proxy & Load Balancing)',
        icon: 'nginx',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Configured Nginx reverse proxy routing and load balancing across frontend and backend container services on Azure VMs.',
      },
      {
        name: 'Azure VNet & AWS VPC',
        icon: 'azure',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Provisioned virtual network segments for cloud VM deployments and studied subnet/routing isolation in AWS VPC.',
      },
    ],
  },
  {
    id: 'security',
    title: 'DevSecOps & Security Gates',
    subtitle: 'Shift-left static analysis, container vulnerability scanning, and secret hygiene',
    items: [
      {
        name: 'SonarQube (Quality Gates & SAST)',
        icon: 'sonarqube',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Integrated automated static application security testing (SAST) and quality gates to validate code quality before image build.',
      },
      {
        name: 'Trivy (Vulnerability Scanning)',
        icon: 'trivy',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Embedded container image vulnerability scanning in CI pipelines prior to publishing images to Docker Hub.',
      },
      {
        name: 'Gitleaks (Secret Detection)',
        icon: 'gitleaks',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Configured automated secret scanning in CI workflows to detect accidental credentials or tokens in source repositories.',
      },
    ],
  },
  {
    id: 'databases-git',
    title: 'Databases, Caching & Version Control',
    subtitle: 'Data persistence, in-memory caching, and collaborative Git workflows',
    items: [
      {
        name: 'PostgreSQL & Redis',
        icon: 'postgresql',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Integrated PostgreSQL relational storage and Redis caching layers within a containerized 3-tier Azure application deployment.',
      },
      {
        name: 'Git & GitHub',
        icon: 'git',
        tier: 'practical',
        tierLabel: 'Practical Experience',
        capability:
          'Daily version control, branching, webhook triggers, and CI/CD repository integration.',
      },
    ],
  },
  {
    id: 'learning',
    title: 'Currently Learning (Software Development)',
    subtitle: 'Transparently building application engineering depth alongside DevOps strengths',
    items: [
      {
        name: 'Python',
        icon: 'python',
        tier: 'learning',
        tierLabel: 'Currently Learning',
        capability:
          'Listed on resume for scripting basics; actively learning clean Python fundamentals, automation scripts, and backend application logic.',
      },
      {
        name: 'Django',
        icon: 'django',
        tier: 'learning',
        tierLabel: 'Currently Learning',
        capability:
          'Currently learning Django web framework concepts (models, views, routing, database integration) to bridge software development and deployment.',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'school-management-azure',
    title: 'School Management System — Azure 3-Tier Deployment',
    subtitle: 'Multi-tier containerized web infrastructure with Jenkins CI/CD & Nginx routing',
    period: 'Jan 2026 – Mar 2026',
    kind: 'Project',
    featured: true,
    simpleSummary:
      'Deployed a complete three-tier web application on Microsoft Azure where code changes pushed to GitHub automatically trigger builds, package services into containers, and update live frontend/backend traffic behind an Nginx reverse proxy.',
    problemAddressed:
      'Multi-tier applications with separate frontend, backend, database, cache, and object storage layers easily suffer from configuration drift and error-prone manual deployments when updated across environments.',
    roleAndContribution:
      'Owned the cloud infrastructure provisioning, containerization, reverse proxy routing configuration, and Jenkins webhook CI/CD automation on Microsoft Azure.',
    technicalImplementation: [
      'Containerized frontend and backend application services using Docker on Microsoft Azure Virtual Machines.',
      'Configured Nginx as a reverse proxy to route incoming requests cleanly between frontend and backend services.',
      'Automated build and deployment cycles using Jenkins triggered directly via GitHub webhooks.',
      'Integrated stateful and cloud storage tiers: PostgreSQL for relational data, Redis for caching, and Azure Blob Storage for media/files.',
    ],
    deploymentWorkflow: [
      'Developer pushes code change to GitHub repository.',
      'GitHub webhook triggers the Jenkins CI/CD pipeline automatically.',
      'Jenkins pulls latest source, builds updated Docker images, and packages the multi-service stack.',
      'Updated containers are deployed to Microsoft Azure Virtual Machines.',
      'Nginx reverse proxy routes traffic across the frontend and backend services backed by PostgreSQL, Redis, and Azure Blob Storage.',
    ],
    technologies: [
      'Microsoft Azure',
      'Docker',
      'Nginx',
      'Jenkins',
      'GitHub Webhooks',
      'PostgreSQL',
      'Redis',
      'Azure Blob Storage',
    ],
    architecture: {
      summary:
        'Webhook-automated three-tier deployment on Azure VMs with Nginx ingress routing, relational DB, in-memory cache, and Blob Storage.',
      nodes: [
        {
          id: 'github',
          label: 'GitHub Repo',
          sublabel: 'Webhook Trigger',
          layer: 'source',
          x: 60,
          y: 120,
          description: 'Source code repository configured with webhook events to notify Jenkins on new commits.',
        },
        {
          id: 'jenkins',
          label: 'Jenkins CI/CD',
          sublabel: 'Build & Deploy',
          layer: 'pipeline',
          x: 245,
          y: 120,
          description: 'Automates Docker image builds and orchestrates remote deployment to Azure Virtual Machines.',
        },
        {
          id: 'nginx',
          label: 'Nginx Proxy',
          sublabel: 'Azure VM Ingress',
          layer: 'runtime',
          x: 430,
          y: 120,
          description: 'Routes external HTTP requests cleanly across containerized frontend and backend services.',
        },
        {
          id: 'frontend',
          label: 'Frontend Tier',
          sublabel: 'Docker Container',
          layer: 'runtime',
          x: 615,
          y: 55,
          description: 'Containerized client UI service served behind Nginx.',
        },
        {
          id: 'backend',
          label: 'Backend API',
          sublabel: 'Docker Container',
          layer: 'runtime',
          x: 615,
          y: 185,
          description: 'Containerized application logic tier communicating with database, cache, and object storage.',
        },
        {
          id: 'postgres',
          label: 'PostgreSQL',
          sublabel: 'Primary DB',
          layer: 'data',
          x: 810,
          y: 45,
          description: 'Relational database storing core school management records.',
        },
        {
          id: 'redis',
          label: 'Redis',
          sublabel: 'Cache Layer',
          layer: 'data',
          x: 810,
          y: 125,
          description: 'In-memory caching layer integrated to serve frequent reads efficiently.',
        },
        {
          id: 'blob',
          label: 'Azure Blob',
          sublabel: 'Object Storage',
          layer: 'data',
          x: 810,
          y: 205,
          description: 'Cloud object storage for uploaded files and static assets.',
        },
      ],
      edges: [
        { from: 'github', to: 'jenkins', label: 'Webhook' },
        { from: 'jenkins', to: 'nginx', label: 'Deploy' },
        { from: 'nginx', to: 'frontend', label: 'UI Route' },
        { from: 'nginx', to: 'backend', label: 'API Route' },
        { from: 'backend', to: 'postgres' },
        { from: 'backend', to: 'redis' },
        { from: 'backend', to: 'blob' },
      ],
    },
    githubProfileUrl: 'https://github.com/Rayees1907',
  },
  {
    id: 'java-board-game-devsecops',
    title: 'Java Board Game Application — DevSecOps CI/CD Pipeline',
    subtitle: 'Automated Maven build, quality gates, SAST, vulnerability & secret scanning on self-hosted runner',
    period: 'Apr 2026 – May 2026',
    kind: 'Project',
    featured: true,
    simpleSummary:
      'Built an automated DevSecOps delivery pipeline for a Java application so every code update is automatically checked for leaked secrets, tested, analyzed for code quality and security flaws, packaged into a Docker container, scanned for vulnerabilities, and published to Docker Hub.',
    problemAddressed:
      'Standard CI pipelines often compile and ship code without checking for hardcoded secrets, static code vulnerabilities, or insecure container base layers—pushing preventable security risks downstream.',
    roleAndContribution:
      'Designed and implemented the end-to-end GitHub Actions workflow on a self-hosted runner, integrating Maven automation, SonarQube, Gitleaks, Docker packaging, and Trivy scanning.',
    technicalImplementation: [
      'Configured a self-hosted GitHub Actions runner to execute full CI/CD stages reliably in a controlled environment.',
      'Integrated Gitleaks secret detection at the source stage to catch exposed keys or credentials early.',
      'Automated Maven build, unit tests, and artifact handling inside the pipeline.',
      'Enforced SonarQube Quality Gates and Static Application Security Testing (SAST) before containerization.',
      'Containerized the Java application with Docker, ran Trivy vulnerability scanning against the image, and published verified images to Docker Hub.',
    ],
    deploymentWorkflow: [
      'Code push triggers GitHub Actions workflow on the self-hosted runner.',
      'Gitleaks scans repository history and diffs for accidental secrets.',
      'Maven builds the Java project, executes tests, and packages the artifact.',
      'SonarQube performs SAST analysis and evaluates the configured Quality Gate.',
      'Docker builds the runtime image and Trivy scans image layers for known vulnerabilities.',
      'Verified image is tagged and pushed to Docker Hub.',
    ],
    technologies: [
      'GitHub Actions',
      'Self-Hosted Runner',
      'Maven',
      'SonarQube',
      'Trivy',
      'Gitleaks',
      'Docker',
      'Docker Hub',
    ],
    architecture: {
      summary:
        'Shift-left DevSecOps pipeline running on a self-hosted GitHub Actions runner with three automated security gates before Docker Hub publishing.',
      nodes: [
        {
          id: 'repo',
          label: 'GitHub Actions',
          sublabel: 'Self-Hosted Runner',
          layer: 'source',
          x: 60,
          y: 120,
          description: 'Triggers pipeline execution on a dedicated self-hosted runner.',
        },
        {
          id: 'gitleaks',
          label: 'Gitleaks',
          sublabel: 'Secret Detection',
          layer: 'security',
          x: 235,
          y: 120,
          description: 'Scans commits and files to block hardcoded credentials or tokens.',
        },
        {
          id: 'maven',
          label: 'Maven Build',
          sublabel: 'Compile & Tests',
          layer: 'pipeline',
          x: 405,
          y: 120,
          description: 'Compiles Java source, runs automated tests, and handles build artifacts.',
        },
        {
          id: 'sonar',
          label: 'SonarQube',
          sublabel: 'SAST & Quality Gate',
          layer: 'security',
          x: 575,
          y: 55,
          description: 'Runs static application security testing and checks quality gate thresholds.',
        },
        {
          id: 'docker',
          label: 'Docker Build',
          sublabel: 'Container Image',
          layer: 'runtime',
          x: 575,
          y: 185,
          description: 'Packages the built Java artifact into a lightweight container image.',
        },
        {
          id: 'trivy',
          label: 'Trivy Scan',
          sublabel: 'CVE Analysis',
          layer: 'security',
          x: 745,
          y: 120,
          description: 'Audits the built Docker image for OS and dependency vulnerabilities.',
        },
        {
          id: 'hub',
          label: 'Docker Hub',
          sublabel: 'Image Registry',
          layer: 'data',
          x: 880,
          y: 120,
          description: 'Stores the scanned container image ready for downstream deployment.',
        },
      ],
      edges: [
        { from: 'repo', to: 'gitleaks' },
        { from: 'gitleaks', to: 'maven' },
        { from: 'maven', to: 'sonar' },
        { from: 'sonar', to: 'docker' },
        { from: 'maven', to: 'docker' },
        { from: 'docker', to: 'trivy' },
        { from: 'trivy', to: 'hub', label: 'Publish' },
      ],
    },
    githubProfileUrl: 'https://github.com/Rayees1907',
  },
  {
    id: 'akhm-multi-service-infra',
    title: 'Multi-Service Containerization & Azure VM Delivery',
    subtitle: 'Internship engineering work: isolated Compose stacks, Azure VNet, and Nginx load balancing',
    period: 'Dec 2025 – May 2026',
    kind: 'Internship Engineering',
    featured: false,
    simpleSummary:
      'Standardized how multi-service applications are built, isolated, and deployed to Microsoft Azure Virtual Machines during a 6-month DevOps internship—combining Jenkins webhook automation, Docker Compose, Azure VNet networking, and Nginx load balancing.',
    problemAddressed:
      'Running multiple interdependent services directly on shared VMs creates port conflicts, inconsistent build environments, and fragile manual traffic routing.',
    roleAndContribution:
      'Worked as DevOps Engineer Intern at AKHM Software Solutions Pvt. Ltd. building Jenkins delivery pipelines, provisioning Azure VMs and VNets, containerizing multi-service stacks, and configuring Nginx routing.',
    technicalImplementation: [
      'Built and maintained Jenkins CI/CD pipelines triggered by GitHub webhooks to automate Docker image builds and deployments to Azure VMs.',
      'Provisioned Microsoft Azure cloud compute (VMs) and virtual networking (VNet) for structured application hosting.',
      'Configured Nginx reverse proxy and load balancing rules for reliable application routing across services.',
      'Containerized multi-service applications using Docker and Docker Compose to standardize build environments and isolate services across deployment stages.',
    ],
    deploymentWorkflow: [
      'GitHub commit fires webhook event to Jenkins server.',
      'Jenkins executes build stage and produces updated service container images.',
      'Docker Compose deploys isolated service containers onto provisioned Azure VMs inside the VNet.',
      'Nginx acts as reverse proxy and load balancer directing client traffic cleanly.',
    ],
    technologies: [
      'Jenkins',
      'GitHub Webhooks',
      'Docker',
      'Docker Compose',
      'Microsoft Azure VMs',
      'Azure VNet',
      'Nginx',
      'Linux',
    ],
    architecture: {
      summary:
        'Internship delivery topology isolating multi-service containers with Docker Compose inside Azure VNet behind Nginx load balancing.',
      nodes: [
        {
          id: 'gh',
          label: 'GitHub',
          sublabel: 'Webhook Event',
          layer: 'source',
          x: 70,
          y: 120,
          description: 'Repository push events automatically trigger Jenkins builds.',
        },
        {
          id: 'jen',
          label: 'Jenkins',
          sublabel: 'CI/CD Pipeline',
          layer: 'pipeline',
          x: 260,
          y: 120,
          description: 'Builds Docker images and deploys updates to Azure Virtual Machines.',
        },
        {
          id: 'vnet',
          label: 'Azure VNet + VM',
          sublabel: 'Cloud Network',
          layer: 'runtime',
          x: 470,
          y: 120,
          description: 'Provisioned virtual network and Linux VM hosting containerized workloads.',
        },
        {
          id: 'lb',
          label: 'Nginx',
          sublabel: 'Proxy & Load Balancer',
          layer: 'runtime',
          x: 665,
          y: 120,
          description: 'Handles reverse proxying and load balancing for application routing.',
        },
        {
          id: 'compose',
          label: 'Docker Compose',
          sublabel: 'Isolated Services',
          layer: 'data',
          x: 850,
          y: 120,
          description: 'Runs isolated multi-service containers with standardized build environments.',
        },
      ],
      edges: [
        { from: 'gh', to: 'jen', label: 'Trigger' },
        { from: 'jen', to: 'vnet', label: 'Deploy' },
        { from: 'vnet', to: 'lb' },
        { from: 'lb', to: 'compose', label: 'Route' },
      ],
    },
    githubProfileUrl: 'https://github.com/Rayees1907',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'akhm-intern',
    kind: 'Internship',
    role: 'DevOps Engineer Intern',
    organization: 'AKHM Software Solutions Pvt. Ltd.',
    location: 'Bengaluru, Karnataka',
    duration: 'Dec 2025 – May 2026',
    durationBadge: '6 Months · Internship',
    summary:
      'Hands-on internship focused on CI/CD pipeline automation, Microsoft Azure cloud infrastructure provisioning, Docker multi-service containerization, and Nginx routing.',
    contributions: [
      {
        verb: 'Automated',
        detail:
          'Built and maintained automated Jenkins CI/CD pipelines triggered by GitHub webhooks to automate Docker image builds and application deployments to Microsoft Azure Virtual Machines.',
      },
      {
        verb: 'Provisioned & Configured',
        detail:
          'Provisioned Microsoft Azure cloud infrastructure and virtual networking (VNet), and configured Nginx reverse proxy and load balancing for reliable application routing.',
      },
      {
        verb: 'Containerized & Isolated',
        detail:
          'Containerized multi-service applications using Docker and Docker Compose to standardize build environments and isolate services across deployment stages.',
      },
    ],
    technologies: [
      'Jenkins',
      'GitHub Webhooks',
      'Docker',
      'Docker Compose',
      'Microsoft Azure',
      'Azure VNet',
      'Nginx',
      'Linux',
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Sri Sai College of IT & Management, JNTUA, Kadapa',
    period: '2023 – 2025',
    score: 'GPA: 7.90 / 10',
    focus: 'Postgraduate degree in computer applications, software engineering foundations, and systems.',
  },
  {
    id: 'bsc',
    degree: 'Bachelor of Science (B.Sc.) in Computer Science',
    institution: 'Rani Tirumala Devi Degree College, Yogi Vemana University, Proddatur',
    period: '2021 – 2023',
    score: 'GPA: 7.45 / 10',
    focus: 'Undergraduate computer science curriculum covering programming fundamentals and computing systems.',
  },
];

export const CERTIFICATION_ITEMS: CertificationItem[] = [
  {
    id: 'aws-saa-upgrad',
    title: 'AWS Solutions Architect – Associate Training',
    issuer: 'upGrad',
    category: 'Training Program',
    note: 'Structured cloud architecture training covering EC2, S3, IAM, VPC, and RDS.',
  },
  {
    id: 'akhm-cert',
    title: 'DevOps Engineer Internship Certificate',
    issuer: 'AKHM Software Solutions Pvt. Ltd.',
    category: 'Internship Credential',
    note: 'Completed 6-month DevOps internship (Dec 2025 – May 2026) in Bengaluru, Karnataka.',
  },
];

export const WHY_HIRE_ME: WhyHireItem[] = [
  {
    id: 'cicd',
    title: 'Practical CI/CD Automation',
    evidenceTag: 'Jenkins · GitHub Actions',
    description:
      'Not just theoretical knowledge—built webhook-triggered Jenkins pipelines and self-hosted GitHub Actions workflows for real multi-tier and Java applications.',
    linkedSource: 'AKHM Internship & Both Resume Projects',
  },
  {
    id: 'cloud-net',
    title: 'Cloud & Virtual Networking Fluency',
    evidenceTag: 'Azure VMs & VNet · AWS Training',
    description:
      'Provisioned Azure VMs, VNets, and Blob Storage for multi-tier workloads, backed by AWS Solutions Architect – Associate training across EC2, S3, IAM, VPC, and RDS.',
    linkedSource: 'School Mgmt Deployment & upGrad Training',
  },
  {
    id: 'containers',
    title: 'Containerization & Service Isolation',
    evidenceTag: 'Docker · Docker Compose',
    description:
      'Standardized build environments and isolated application, database, and caching services using Docker and Docker Compose.',
    linkedSource: 'AKHM Internship & 3-Tier Deployment',
  },
  {
    id: 'devsecops',
    title: 'Security-First Delivery Mindset',
    evidenceTag: 'SonarQube · Trivy · Gitleaks',
    description:
      'Embedded secret detection, SAST quality gates, and container vulnerability scanning directly into CI pipelines before image publishing.',
    linkedSource: 'Java Board Game DevSecOps Pipeline',
  },
  {
    id: 'linux-nginx',
    title: 'Linux, Nginx & Support Readiness',
    evidenceTag: 'Linux · Nginx · Troubleshooting',
    description:
      'Hands-on Linux administration, Bash scripting, reverse proxy configuration, and load balancing—skills directly transferable to SysAdmin, Infrastructure, and Support roles.',
    linkedSource: 'AKHM Internship & Systems Stack',
  },
  {
    id: 'learning',
    title: 'CS Foundation & Active Growth',
    evidenceTag: 'MCA (7.90) · Python & Django',
    description:
      'Combines an MCA degree and DevOps internship with disciplined, ongoing learning in Python and Django to support development and operations teams alike.',
    linkedSource: 'Academic Record & Current Learning Track',
  },
];

/**
 * Illustrative technical workflows strictly reflecting tools documented on the resume.
 * Explicitly badged in UI as a conceptual simulation, not a live production monitor.
 */
export const PIPELINE_SCENARIOS: PipelineScenario[] = [
  {
    id: 'devsecops-ci',
    name: 'DevSecOps CI/CD Pipeline',
    badge: 'Java Board Game Stack',
    description:
      'Illustrative flow showing how GitHub Actions, Gitleaks, Maven, SonarQube, Docker, and Trivy coordinate before publishing an image to Docker Hub.',
    stages: [
      {
        id: 'source',
        title: 'Source Commit',
        tool: 'Git & GitHub',
        category: 'source',
        summary: 'Code push lands on main branch and dispatches event to the self-hosted runner.',
        terminalLines: [
          '$ git push origin main',
          '[webhook] event=push ref=refs/heads/main',
          '[runner]  dispatched job to self-hosted-linux-01',
        ],
      },
      {
        id: 'secrets',
        title: 'Secret Scan',
        tool: 'Gitleaks',
        category: 'security',
        summary: 'Scans repository commits and workspace files to ensure no API keys or credentials are exposed.',
        terminalLines: [
          '$ gitleaks detect --source . --no-git=false',
          '[gitleaks] scanning commit range & working tree...',
          '[gitleaks] 0 leaks detected — secret gate passed',
        ],
      },
      {
        id: 'build',
        title: 'Build & Test',
        tool: 'Maven',
        category: 'ci',
        summary: 'Compiles Java sources, executes unit tests, and packages the build artifact.',
        terminalLines: [
          '$ mvn -B clean verify',
          '[INFO] Compiling source files & running test suite...',
          '[INFO] BUILD SUCCESS — artifact packaged in target/',
        ],
      },
      {
        id: 'sast',
        title: 'SAST & Quality Gate',
        tool: 'SonarQube',
        category: 'security',
        summary: 'Performs static code analysis and enforces quality gate thresholds prior to packaging.',
        terminalLines: [
          '$ mvn sonar:sonar -Dsonar.qualitygate.wait=true',
          '[sonar] SAST & maintainability checks complete',
          '[sonar] Quality Gate status: PASSED',
        ],
      },
      {
        id: 'containerize',
        title: 'Containerize',
        tool: 'Docker',
        category: 'container',
        summary: 'Builds a reproducible runtime container image from the verified artifact.',
        terminalLines: [
          '$ docker build -t rayees/boardgame-app:build .',
          '[docker] step 1/5 : FROM eclipse-temurin:21-jre-alpine',
          '[docker] image built cleanly',
        ],
      },
      {
        id: 'vuln',
        title: 'Image Scan',
        tool: 'Trivy',
        category: 'security',
        summary: 'Scans OS packages and application dependencies inside the container image for CVEs.',
        terminalLines: [
          '$ trivy image --severity HIGH,CRITICAL rayees/boardgame-app:build',
          '[trivy] inspecting image layers & libraries...',
          '[trivy] scan finished — policy check passed',
        ],
      },
      {
        id: 'publish',
        title: 'Publish Image',
        tool: 'Docker Hub',
        category: 'infra',
        summary: 'Pushes the verified, scanned container image to Docker Hub for deployment.',
        terminalLines: [
          '$ docker push rayees/boardgame-app:build',
          '[registry] digest pushed to Docker Hub',
          '[pipeline] illustrative workflow completed',
        ],
      },
    ],
  },
  {
    id: 'azure-3tier',
    name: 'Azure 3-Tier Delivery',
    badge: 'School Management Stack',
    description:
      'Illustrative flow demonstrating Jenkins webhook automation deploying Dockerized frontend/backend services onto Azure VMs behind Nginx.',
    stages: [
      {
        id: 'webhook',
        title: 'Webhook Trigger',
        tool: 'GitHub Webhooks',
        category: 'source',
        summary: 'Repository push fires an HTTP webhook payload to the Jenkins build server.',
        terminalLines: [
          '[github] POST /github-webhook/ (push event)',
          '[jenkins] signature verified — queueing pipeline run',
        ],
      },
      {
        id: 'jenkins-ci',
        title: 'Pipeline Build',
        tool: 'Jenkins',
        category: 'ci',
        summary: 'Jenkins checks out source code and builds updated Docker images for frontend and backend.',
        terminalLines: [
          '[Jenkinsfile] Stage: Build Docker Services',
          '$ docker compose build frontend backend',
          '[jenkins] images built for multi-tier stack',
        ],
      },
      {
        id: 'azure-net',
        title: 'Cloud Infra',
        tool: 'Azure VMs & VNet',
        category: 'infra',
        summary: 'Deployment targets provisioned Linux Virtual Machines inside an isolated Azure Virtual Network.',
        terminalLines: [
          '[azure] target: Linux VM inside configured VNet',
          '[ssh]   syncing compose manifest & environment config',
        ],
      },
      {
        id: 'compose-up',
        title: 'Multi-Service Stack',
        tool: 'Docker Compose',
        category: 'container',
        summary: 'Starts isolated containers wired to PostgreSQL, Redis caching, and Azure Blob Storage.',
        terminalLines: [
          '$ docker compose up -d --remove-orphans',
          '[compose] frontend, backend, postgres, redis: running',
          '[storage] Azure Blob Storage endpoint connected',
        ],
      },
      {
        id: 'nginx-route',
        title: 'Reverse Proxy',
        tool: 'Nginx',
        category: 'runtime',
        summary: 'Nginx routes client requests to the frontend tier and forwards API routes to the backend tier.',
        terminalLines: [
          '$ nginx -t && systemctl reload nginx',
          '[nginx] syntax is ok — proxy_pass rules active',
          '[route] / -> frontend:3000 | /api -> backend:8080',
        ],
      },
    ],
  },
];
