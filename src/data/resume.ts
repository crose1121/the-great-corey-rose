import { ResumeData } from "@/types";

export const resumeData: ResumeData = {
  name: "Corey Rose",
  tagline: "React Developer | Full-Stack Engineer",
  summary:
    "Full-Stack React Developer with 4+ years of experience delivering production-grade applications in the Fintech and Health Insurance industries. Proven track record of architecting scalable solutions from scratch and modernizing legacy systems with measurable results. Known for rapid execution, clean code, and active ownership across the entire development lifecycle.",
  contact: {
    email: "coreyrose1121@outlook.com",
    linkedin: "linkedin.com/in/corey-rose",
    linkedinUrl: "https://linkedin.com/in/corey-rose",
    github: "github.com/crose1121",
    githubUrl: "https://github.com/crose1121",
    location: "Fair Lawn, NJ",
  },
  skills: [
    { label: "Languages", skills: ["JavaScript", "TypeScript", "HTML", "CSS", "Java", "Python", "SQL", "Solidity"] },
    { label: "Frontend", skills: ["React", "Next.js", "Context API", "Redux", "Material UI"] },
    { label: "Backend", skills: ["Node.js", "Express", "Spring Framework", "Flask"] },
    { label: "Cloud & Architecture", skills: ["OpenShift", "Docker", "Kubernetes", "AWS"] },
    { label: "CI/CD", skills: ["Azure DevOps", "GitHub Actions", "Jenkins", "Harness"] },
    { label: "Databases", skills: ["PostgreSQL", "MongoDB", "SQL Server", "NoSQL"] },
    { label: "Testing", skills: ["Jest", "React Testing Library", "Mocha", "JUnit"] },
    { label: "Practices", skills: ["Agile/Scrum", "Git Workflow", "Code Review", "Remote Collaboration"] },
  ],
  experience: [
    {
      title: "React Developer",
      company: "Fiserv",
      period: "June 2023 – Present",
      location: "Berkeley Heights, NJ",
      description: "Fortune 500 global fintech company providing payment and banking solutions.",
      bullets: [
        "Led delivery of two enterprise React applications integrating 200+ API endpoints, improving platform reliability and accelerating feature development across multiple business units.",
        "Achieved full remediation of all vulnerable legacy components, strengthening application security and ensuring compliance with corporate and industry standards.",
        "Architected modern, scalable front-end solutions using React and TypeScript with cloud-native best practices, replacing outdated legacy structures and significantly reducing long-term maintenance overhead.",
        "Developed and maintained Java 17 microservices using Spring Framework and Spring Boot, implementing REST controllers and backend integrations that improved service reliability and enabled new enterprise features.",
        "Designed and configured Azure DevOps pipelines and Git workflows to streamline CI/CD, reduce deployment friction, and improve overall developer productivity.",
        "Created and managed MongoDB clusters to optimize data retrieval performance for high-traffic production environments.",
      ],
    },
    {
      title: "Full-Stack Developer",
      company: "Benesys, Inc.",
      period: "October 2022 – March 2023",
      location: "Remote | Troy, Michigan",
      description: "Third-party administrator specializing in health and welfare benefit systems.",
      bullets: [
        "Developed and deployed a Core Java–based claim-conversion system leveraging SQL to automate processing and improve operational accuracy for health insurance workflows.",
        "Built a React application using Redux for centralized state management, delivering a responsive and maintainable user experience.",
        "Resolved high-priority production issues under tight deadlines, ensuring system stability and uninterrupted service for end users.",
        "Oversaw production deployments, coordinating with cross-functional teams to ensure smooth releases and rapid incident resolution.",
      ],
    },
    {
      title: "React Developer",
      company: "Anthem Insurance / Zipdrug",
      period: "May 2022 – October 2022",
      location: "Remote | Indianapolis, Indiana",
      description: "Healthcare technology platform enabling safe, timely delivery of essential medications.",
      bullets: [
        "Delivered new React features for the Zipdrug Enhanced platform, improving user experience and expanding functionality for patient-facing medication delivery workflows.",
        "Contributed to a mission-critical healthcare system enabling timely delivery of life-saving medications to vulnerable patient populations.",
        "Collaborated closely with backend, product, and QA teams to design, refine, and ship user-facing features in a fast-paced healthcare environment.",
      ],
    },
    {
      title: "Independent Software Developer",
      company: "Coding Dojo Bootcamp",
      period: "November 2021 – April 2022",
      location: "Remote | Sunnyvale, California",
      description: "Fully immersive, multi-stack web development bootcamp.",
      bullets: [
        "Completed 1,200+ hours of intensive full-stack development training, building projects daily across JavaScript, Python, and Java.",
        "Developed multiple full-stack applications using React, Node.js, and Java/Spring, demonstrating rapid skill acquisition and consistent hands-on execution.",
        "Gained deep experience with Git workflows, debugging, testing, and modern development patterns through continuous project-based learning.",
        "Built a strong GitHub portfolio showcasing real-world problem solving, clean code, and iterative improvement.",
      ],
    },
  ],
  projects: [
    {
      name: "The Great Corey Rose Application",
      tagline: "Interactive Portfolio",
      tech: "Next.js Application",
      url: "https://thegreatcoreyrose.com",
      bullets: [
        "Built a modern, responsive portfolio application using Next.js 15 and TypeScript with the App Router, showcasing professional experience, technical skills, and projects with a polished, employer-facing design.",
        "Developed custom React hooks (useScrollSpy, useIntersectionObserver, useMediaQuery) to power scroll-triggered animations, active navigation tracking, and responsive breakpoint detection — all without third-party dependencies.",
        "Implemented a component-driven architecture with reusable, accessible UI components styled via CSS Modules, delivering smooth animations and a fully responsive mobile-first layout.",
        "Configured Jest and React Testing Library for unit testing with a Husky pre-commit hook enforcing all tests pass before code is committed, ensuring ongoing code quality.",
      ],
    },
    {
      name: "CheckMate",
      tagline: "Productivity & Planning Tool",
      tech: "Full-Stack Application",
      url: "http://3.144.149.112/",
      bullets: [
        "Designed and built a full-stack productivity application featuring task tracking, prioritization levels, and an interactive task calendar — all persisted to a database and synchronized in real time.",
        "Engineered a Node.js/TypeScript REST API on the server side, handling task creation, updates, status toggling (complete/incomplete), due-date management, and priority classification.",
        "Built the client-side interface in React with TypeScript, leveraging Context API for global state management and delivering a clean, fully responsive UI.",
        "Implemented a calendar view that displays all user tasks by due date, giving users a visual snapshot of upcoming work and deadlines at a glance.",
      ],
    },
  ],
  education: [
    { institution: "Coding Dojo", program: "Full-Stack Web Development Bootcamp (Remote)" },
    {
      institution: "Ramapo College of New Jersey",
      program: "B.A. Political Science & Economics",
      detail: "Presidential Scholarship Recipient ($72,000)",
    },
  ],
  competencies: [
    "Agile Development",
    "Remote Collaboration",
    "Mentorship & Training",
    "Adaptability",
    "Leadership",
    "Cross-Functional Communication",
  ],
  remoteWork:
    "4+ years of experience collaborating in fully distributed teams using async workflows, code reviews, and modern collaboration tools (Jira, Slack, Confluence, GitHub Projects). Consistent track record of delivering production features across multiple time zones with strong communication and autonomy.",
};
