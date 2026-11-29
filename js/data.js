(function (global) {
  "use strict";

  const RESUME_DATA = {
    storageKey: "rayees-portfolio",
    identity: {
      fullName: "Syed Mohammad Rayees",
      brandName: "Rayees",
      title: "DevOps Engineer | Cloud & Infrastructure Automation",
      location: "Hubli, Karnataka, India",
      workLocation: "Bengaluru, Karnataka",
      phone: "+91 9640728610",
      email: "syedrayees1907@gmail.com",
      linkedin: "https://www.linkedin.com/in/rayees-devops",
      linkedinHandle: "linkedin.com/in/rayees-devops",
      github: "https://github.com/Rayees1907",
      githubHandle: "github.com/Rayees1907",
      summary:
        "DevOps Engineer with 6 months of internship experience in CI/CD automation, cloud infrastructure and application deployment. Skilled in AWS, Microsoft Azure, Jenkins, Docker, and Linux administration, with hands-on experience integrating security checks into CI/CD pipelines."
    },

    ways: [
      {
        num: "01",
        title: "CI/CD & Cloud Infrastructure",
        description:
          "Automated Jenkins and GitHub Actions pipelines with webhooks, Docker & Compose containerization, Nginx reverse proxy & load balancing, and AWS / Microsoft Azure cloud provisioning.",
        cta: "Explore deployments",
        href: "#work"
      },
      {
        num: "02",
        title: "Security-Integrated DevSecOps",
        description:
          "Hands-on pipeline security gates combining SonarQube quality gates & SAST, Trivy container vulnerability scanning, and Gitleaks secret detection before artifact publishing.",
        cta: "Inspect DevSecOps lab",
        href: "#lab"
      }
    ],

    projects: [
      {
        id: "school-management-azure",
        title: "School Management System",
        shortTitle: "School Mgmt 3-Tier",
        period: "Jan 2026 – Mar 2026",
        category: "Azure 3-Tier Deployment",
        group: "projects",
        badgeClass: "pub",
        badgeText: "Project",
        stack: ["Microsoft Azure", "Docker", "Nginx", "Jenkins", "PostgreSQL", "Redis", "Azure Blob Storage"],
        summary:
          "Deployed a three-tier application on Microsoft Azure using Docker, Nginx frontend/backend routing, Jenkins GitHub webhook CI/CD, Azure Blob Storage, PostgreSQL, and Redis caching.",
        bullets: [
          "Deployed a three-tier application on Microsoft Azure using Docker and configured Nginx routing for frontend and backend services.",
          "Automated application builds and deployments with Jenkins and GitHub webhooks; integrated Azure Blob Storage, PostgreSQL and Redis caching."
        ],
        architectureFlow: [
          "GitHub Webhook → Jenkins Pipeline",
          "Docker Build → Azure Virtual Machines",
          "Nginx Reverse Proxy → Frontend / Backend",
          "PostgreSQL · Redis Cache · Azure Blob Storage"
        ],
        link: "https://github.com/Rayees1907"
      },
      {
        id: "java-board-game-devsecops",
        title: "Java Board Game Application",
        shortTitle: "Java DevSecOps CI/CD",
        period: "Apr 2026 – May 2026",
        category: "DevSecOps CI/CD",
        group: "devsecops",
        badgeClass: "pub",
        badgeText: "Project",
        stack: ["GitHub Actions", "Self-Hosted Runner", "Maven", "SonarQube", "Trivy", "Gitleaks", "Docker Hub"],
        summary:
          "Implemented a GitHub Actions CI/CD pipeline on a self-hosted runner automating Maven builds, tests, SonarQube SAST, Trivy scanning, Gitleaks secret detection, and Docker Hub publishing.",
        bullets: [
          "Implemented a GitHub Actions CI/CD pipeline on a self-hosted runner to automate Maven builds, tests, artifact handling and Docker Hub image publishing.",
          "Integrated SonarQube quality gates and SAST, Trivy vulnerability scanning and Gitleaks secret detection into the pipeline; containerized the application using Docker."
        ],
        architectureFlow: [
          "Self-Hosted GitHub Actions Runner",
          "Gitleaks Secret Scan → Maven Build & Tests",
          "SonarQube SAST & Quality Gate",
          "Docker Build → Trivy Vulnerability Scan → Docker Hub"
        ],
        link: "https://github.com/Rayees1907"
      },
      {
        id: "akhm-jenkins-azure-cd",
        title: "Jenkins Webhook to Azure VM Delivery",
        shortTitle: "Jenkins → Azure CI/CD",
        period: "Dec 2025 – May 2026",
        category: "Internship · AKHM Software",
        group: "internship",
        badgeClass: "wip",
        badgeText: "Internship",
        stack: ["Jenkins", "GitHub Webhooks", "Docker", "Azure VMs", "Linux"],
        summary:
          "Built and maintained Jenkins CI/CD pipelines triggered by GitHub webhooks to automate Docker image builds and application deployments directly onto Azure Virtual Machines.",
        bullets: [
          "Built and maintained Jenkins CI/CD pipelines using GitHub webhooks to automate Docker image builds and application deployments to Azure Virtual Machines."
        ],
        architectureFlow: [
          "GitHub Push Event → Webhook Trigger",
          "Jenkins Build & Docker Image Packaging",
          "Automated Deployment to Azure Virtual Machines"
        ],
        link: null
      },
      {
        id: "akhm-nginx-azure-vnet",
        title: "Azure VNet & Nginx Reverse Proxy",
        shortTitle: "Azure VNet & Nginx LB",
        period: "Dec 2025 – May 2026",
        category: "Internship · Cloud & Networking",
        group: "cloud",
        badgeClass: "wip",
        badgeText: "Internship",
        stack: ["Microsoft Azure", "VNet", "Nginx", "Load Balancing", "Linux"],
        summary:
          "Configured Nginx reverse proxy and load balancing while provisioning Azure infrastructure and virtual networking to route and scale application traffic cleanly.",
        bullets: [
          "Configured Nginx reverse proxy and load balancing, and provisioned Azure infrastructure and virtual networking for application deployments."
        ],
        architectureFlow: [
          "Azure Virtual Network (VNet) & VM Provisioning",
          "Nginx Reverse Proxy & Upstream Load Balancing",
          "Isolated Service Traffic Routing"
        ],
        link: null
      },
      {
        id: "akhm-docker-compose-isolation",
        title: "Multi-Service Docker Standardization",
        shortTitle: "Docker Compose Stack",
        period: "Dec 2025 – May 2026",
        category: "Internship · Containerization",
        group: "cloud",
        badgeClass: "wip",
        badgeText: "Internship",
        stack: ["Docker", "Docker Compose", "Linux Administration", "Bash"],
        summary:
          "Containerized multi-service applications with Docker and Docker Compose to standardize build reproducibility and isolate runtime services across environments.",
        bullets: [
          "Containerized multi-service applications with Docker and Docker Compose to standardize builds and isolate services across environments."
        ],
        architectureFlow: [
          "Dockerfile Standardization per Service",
          "Docker Compose Multi-Container Orchestration",
          "Isolated Networks & Reproducible Environments"
        ],
        link: null
      }
    ],

    projectFilters: [
      { id: "all", label: "All" },
      { id: "projects", label: "Projects" },
      { id: "devsecops", label: "DevSecOps" },
      { id: "internship", label: "Internship" },
      { id: "cloud", label: "Cloud & Infra" }
    ],

    marqueeTools: [
      "AWS EC2 · S3 · IAM · VPC · RDS",
      "Microsoft Azure · VMs · VNet · Blob",
      "Jenkins",
      "GitHub Actions",
      "GitLab CI/CD",
      "Azure DevOps",
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Terraform",
      "Ansible",
      "SonarQube",
      "Trivy",
      "Gitleaks",
      "Nginx",
      "PostgreSQL",
      "Redis",
      "Python",
      "Bash",
      "Linux",
      "Git & GitHub",
      "Maven"
    ],

    terminalSlides: [
      {
        cmd: "gitleaks detect --source . --verbose",
        out: "WRN no leaks found · 0 hardcoded credentials detected across commit history."
      },
      {
        cmd: "sonar-scanner -Dsonar.qualitygate.wait=true",
        out: "INFO Quality Gate status: PASSED · SAST checks clean across Java source tree."
      },
      {
        cmd: "trivy image --severity HIGH,CRITICAL --exit-code 1 rayees/board-game:1.4",
        out: "PASS · 0 critical vulnerabilities found. Pushing verified image to Docker Hub."
      },
      {
        cmd: "docker compose up -d --build && nginx -t && sudo systemctl reload nginx",
        out: "Container stack healthy (frontend, api, postgres, redis) · Nginx upstream reloaded."
      }
    ],

    labHighlights: [
      {
        num: "01",
        title: "Webhook-Driven CI/CD",
        desc: "Automated build, test, and deployment pipelines in Jenkins and GitHub Actions (including self-hosted runners) triggered directly from GitHub webhooks.",
        tag: "Jenkins · GitHub Actions · Maven"
      },
      {
        num: "02",
        title: "Security Gates in Pipeline",
        desc: "Embedded Gitleaks secret detection, SonarQube SAST quality gates, and Trivy image vulnerability scanning before artifacts reach container registries.",
        tag: "SonarQube · Trivy · Gitleaks"
      },
      {
        num: "03",
        title: "Cloud & Container Routing",
        desc: "Provisioned Azure VMs, virtual networks, Blob Storage, PostgreSQL, and Redis behind Docker Compose isolation and Nginx reverse proxy load balancing.",
        tag: "Azure · AWS · Docker · Nginx"
      }
    ],

    stageCards: [
      {
        num: "01",
        badge: "Applied",
        badgeClass: "ok",
        title: "Jenkins + GitHub Webhooks",
        desc: "Automated Docker image builds and deployments to Azure Virtual Machines directly from source commits during AKHM internship and School Management deployment.",
        chips: ["Jenkins", "GitHub Webhooks", "Docker", "Azure VMs"]
      },
      {
        num: "02",
        badge: "Applied",
        badgeClass: "ok",
        title: "GitHub Actions Self-Hosted",
        desc: "Configured a self-hosted runner to orchestrate Maven builds, automated unit tests, artifact handling, and Docker Hub image publishing.",
        chips: ["GitHub Actions", "Self-Hosted Runner", "Maven", "Docker Hub"]
      },
      {
        num: "03",
        badge: "Security",
        badgeClass: "dev",
        title: "DevSecOps Security Gates",
        desc: "Integrated SAST quality gates with SonarQube, container CVE scanning via Trivy, and credential leak checks with Gitleaks directly into CI/CD.",
        chips: ["SonarQube", "SAST", "Trivy", "Gitleaks"]
      },
      {
        num: "04",
        badge: "Applied",
        badgeClass: "ok",
        title: "Azure 3-Tier & Nginx Routing",
        desc: "Deployed frontend, backend, PostgreSQL, Redis cache, and Azure Blob Storage layers with Nginx reverse proxy routing and load balancing.",
        chips: ["Azure VNet", "Nginx", "PostgreSQL", "Redis", "Blob Storage"]
      },
      {
        num: "05",
        badge: "Applied",
        badgeClass: "ok",
        title: "Docker & Compose Isolation",
        desc: "Standardized multi-service builds and isolated application dependencies across environments using Docker and Docker Compose.",
        chips: ["Docker", "Docker Compose", "Linux", "Bash"]
      },
      {
        num: "06",
        badge: "Core Stack",
        badgeClass: "",
        title: "AWS, Kubernetes & IaC",
        desc: "Hands-on cloud foundation across AWS (EC2, S3, IAM, VPC, RDS), Kubernetes orchestration, Terraform & Ansible automation, GitLab CI/CD, and Azure DevOps.",
        chips: ["AWS", "Kubernetes", "Terraform", "Ansible", "GitLab CI/CD"]
      }
    ],

    education: [
      {
        degree: "Master of Computer Applications (MCA)",
        meta: "2023 – 2025",
        detail: "Sri Sai College of IT & Management, JNTUA, Kadapa · GPA: 7.90/10"
      },
      {
        degree: "Bachelor of Science (B.Sc.) in Computer Science",
        meta: "2021 – 2023",
        detail: "Rani Tirumala Devi Degree College, Yogi Vemana University, Proddatur · GPA: 7.45/10"
      }
    ],

    skillBars: [
      { name: "CI/CD Automation", sub: "Jenkins · GitHub Actions · GitLab CI/CD · Azure DevOps", pct: 90 },
      { name: "Containers & Orchestration", sub: "Docker · Docker Compose · Kubernetes", pct: 88 },
      { name: "Cloud Platforms", sub: "AWS (EC2, S3, IAM, VPC, RDS) · Azure (VMs, VNet, Blob)", pct: 86 },
      { name: "DevSecOps Security", sub: "SonarQube SAST · Trivy · Gitleaks", pct: 85 },
      { name: "Infrastructure as Code", sub: "Terraform · Ansible", pct: 80 },
      { name: "Systems, Scripting & DBs", sub: "Linux · Nginx · Bash · Python · PostgreSQL", pct: 87 }
    ],

    skillPillTags: [
      "EC2", "S3", "IAM", "VPC", "RDS", "Azure VMs", "Azure VNet", "Blob Storage",
      "Nginx Reverse Proxy", "Load Balancing", "Redis", "Maven", "Git"
    ],

    workflowSteps: [
      {
        title: "Commit & Secret Check",
        desc: "Developer pushes code; GitHub webhooks fire and Gitleaks scans commits for exposed secrets or credentials."
      },
      {
        title: "Build & Quality Gate",
        desc: "Jenkins or self-hosted GitHub Actions compiles artifacts (e.g. Maven), runs tests, and enforces SonarQube SAST gates."
      },
      {
        title: "Containerize & Scan",
        desc: "Application is packaged with Docker / Docker Compose and scanned with Trivy before pushing to Docker Hub."
      },
      {
        title: "Provision Cloud Infra",
        desc: "Cloud compute, virtual networking (AWS VPC / Azure VNet), storage, and databases are configured via Terraform/Ansible or cloud tooling."
      },
      {
        title: "Route & Monitor",
        desc: "Nginx reverse proxy & load balancing route traffic cleanly across isolated frontend, backend, PostgreSQL, and Redis tiers."
      }
    ],

    skillCategories: [
      {
        kick: "Cloud & Infrastructure",
        title: "AWS, Microsoft Azure & IaC",
        items: [
          "Amazon Web Services (AWS): EC2, S3, IAM, VPC, RDS",
          "Microsoft Azure: Virtual Machines (VMs), Virtual Network (VNet), Blob Storage",
          "Infrastructure as Code & Orchestration: Terraform, Ansible, Kubernetes",
          "Containers: Docker & multi-service Docker Compose isolation"
        ]
      },
      {
        kick: "CI/CD, Security & Systems",
        title: "Pipelines, DevSecOps & Linux",
        items: [
          "CI/CD & Version Control: Jenkins, GitHub Actions, GitLab CI/CD, Azure DevOps, Git, GitHub",
          "DevSecOps: SonarQube (SAST & quality gates), Trivy vulnerability scanning, Gitleaks secret detection",
          "Scripting & Systems: Python, Bash, Linux administration, Nginx reverse proxy & load balancing",
          "Data & Caching: PostgreSQL, Redis caching, Azure Blob Storage"
        ]
      }
    ],

    experienceTimeline: [
      {
        date: "Dec 2025 – May 2026",
        role: "DevOps Engineer Intern",
        org: "AKHM Software Solutions Pvt. Ltd. · Bengaluru, Karnataka",
        desc: "Built and maintained Jenkins CI/CD pipelines using GitHub webhooks to automate Docker image builds and deployments to Azure VMs. Configured Nginx reverse proxy and load balancing, provisioned Azure infrastructure and virtual networking, and containerized multi-service applications with Docker and Docker Compose.",
        chips: ["Jenkins", "GitHub Webhooks", "Docker", "Docker Compose", "Azure VMs", "Azure VNet", "Nginx"]
      },
      {
        date: "Apr 2026 – May 2026",
        role: "Java Board Game Application · DevSecOps CI/CD",
        org: "Hands-On DevSecOps Project",
        desc: "Implemented a GitHub Actions CI/CD pipeline on a self-hosted runner to automate Maven builds, tests, artifact handling and Docker Hub image publishing. Integrated SonarQube quality gates and SAST, Trivy vulnerability scanning and Gitleaks secret detection; containerized the application using Docker.",
        chips: ["GitHub Actions", "Self-Hosted Runner", "Maven", "SonarQube", "Trivy", "Gitleaks", "Docker Hub"]
      },
      {
        date: "Jan 2026 – Mar 2026",
        role: "School Management System · Azure 3-Tier Deployment",
        org: "Cloud Architecture Project",
        desc: "Deployed a three-tier application on Microsoft Azure using Docker and configured Nginx routing for frontend and backend services. Automated application builds and deployments with Jenkins and GitHub webhooks; integrated Azure Blob Storage, PostgreSQL and Redis caching.",
        chips: ["Microsoft Azure", "Docker", "Nginx", "Jenkins", "PostgreSQL", "Redis", "Blob Storage"]
      },
      {
        date: "2023 – 2025",
        role: "Master of Computer Applications (MCA)",
        org: "Sri Sai College of IT & Management, JNTUA, Kadapa",
        desc: "Completed postgraduate degree in Computer Applications with a GPA of 7.90/10, building strong software engineering, systems, and database foundations.",
        chips: ["GPA: 7.90/10", "JNTUA", "Computer Applications"]
      },
      {
        date: "2021 – 2023",
        role: "Bachelor of Science (B.Sc.) in Computer Science",
        org: "Rani Tirumala Devi Degree College, Yogi Vemana University, Proddatur",
        desc: "Graduated in Computer Science with a GPA of 7.45/10.",
        chips: ["GPA: 7.45/10", "Computer Science"]
      }
    ],

    milestones: [
      {
        title: "GitHub Repositories",
        sub: "github.com/Rayees1907",
        href: "https://github.com/Rayees1907"
      },
      {
        title: "LinkedIn Profile",
        sub: "linkedin.com/in/rayees-devops",
        href: "https://www.linkedin.com/in/rayees-devops"
      },
      {
        title: "AKHM Software Solutions",
        sub: "6-Month DevOps Internship · Bengaluru",
        href: "#journey"
      },
      {
        title: "AWS SAA Training",
        sub: "AWS Solutions Architect - Associate · upGrad",
        href: "#journey"
      }
    ],

    certifications: [
      {
        code: "AWS",
        title: "AWS Solutions Architect - Associate Training",
        org: "upGrad",
        featured: false
      },
      {
        code: "AKHM",
        title: "DevOps Engineer Internship Certificate",
        org: "AKHM Software Solutions Pvt. Ltd.",
        featured: false
      },
      {
        code: "7.90",
        title: "Master of Computer Applications (MCA)",
        org: "JNTUA, Kadapa · 2023 – 2025",
        featured: false
      },
      {
        code: "6 MO",
        title: "Production CI/CD & Cloud Delivery",
        org: "Bengaluru · Dec 2025 – May 2026",
        featured: true
      }
    ],

    contactRows: [
      {
        type: "mail",
        label: "Email",
        value: "syedrayees1907@gmail.com",
        href: "mailto:syedrayees1907@gmail.com"
      },
      {
        type: "phone",
        label: "Phone",
        value: "+91 9640728610",
        href: "tel:+919640728610"
      },
      {
        type: "linkedin",
        label: "LinkedIn",
        value: "linkedin.com/in/rayees-devops",
        href: "https://www.linkedin.com/in/rayees-devops"
      },
      {
        type: "github",
        label: "GitHub",
        value: "github.com/Rayees1907",
        href: "https://github.com/Rayees1907"
      },
      {
        type: "pin",
        label: "Location",
        value: "Hubli, Karnataka, India",
        href: null
      }
    ],

    jdKeywords: [
      "aws", "ec2", "s3", "iam", "vpc", "rds",
      "azure", "virtual machines", "vm", "vms", "vnet", "virtual network", "blob storage",
      "jenkins", "github actions", "gitlab", "gitlab ci/cd", "azure devops", "ci/cd", "cicd", "webhooks",
      "git", "github", "docker", "docker compose", "kubernetes", "k8s", "terraform", "ansible", "iac",
      "sonarqube", "trivy", "gitleaks", "sast", "devsecops", "vulnerability scanning", "secret detection",
      "python", "bash", "linux", "nginx", "reverse proxy", "load balancing", "postgresql", "redis", "maven"
    ]
  };

  function matchJobDescription(text) {
    const normalized = String(text || "").toLowerCase();
    if (!normalized.trim()) {
      return { score: "--", matches: [], message: "Paste a job description first." };
    }
    const matches = RESUME_DATA.jdKeywords.filter(function (kw) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp("(^|[^a-z0-9+])" + escaped + "($|[^a-z0-9+])", "i");
      return re.test(normalized);
    });
    const pct = Math.min(100, Math.round((matches.length / Math.min(18, RESUME_DATA.jdKeywords.length)) * 100));
    return {
      score: pct + "%",
      matches: matches,
      message: matches.length === 0
        ? "No direct skill overlaps found. Try pasting a DevOps, Cloud, or CI/CD job description."
        : null
    };
  }

  function filterProjects(projects, activeFilter, query) {
    const q = String(query || "").trim().toLowerCase();
    return projects.filter(function (item) {
      const matchesFilter = activeFilter === "all" || item.group === activeFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.category,
        item.summary,
        item.period,
        item.stack.join(" "),
        item.bullets.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return haystack.indexOf(q) !== -1;
    });
  }

  global.RAYEES_PORTFOLIO_DATA = RESUME_DATA;
  global.RAYEES_PORTFOLIO_UTILS = {
    matchJobDescription: matchJobDescription,
    filterProjects: filterProjects
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      RESUME_DATA: RESUME_DATA,
      matchJobDescription: matchJobDescription,
      filterProjects: filterProjects
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
