import { CAPSTONE_PROJECTS, type CapstoneProject } from "./capstones";

export type SkillCategory =
    | "frontend"
    | "backendAndDatabases"
    | "opsAndCloud"
    | "observabilityAndTesting";

export interface ResumeProject {
    name: string;
    url: string;
    stack: string;
    featured: boolean;
    highlights: string[];
}

export interface ResumeExperience {
    role: string;
    company: string;
    highlights: string[];
}

export interface ResumeData {
    name: string;
    title: string;
    contact: {
        email: string;
        location: string;
        website: string;
        linkedin: string;
        github: string;
    };
    summary: string;
    skills: Record<SkillCategory, string[]>;
    projects: ResumeProject[];
    certificationsAndLabs: string[];
    experience: ResumeExperience[];
}

const normalizeUrl = (url: string) =>
    url
        .replace(/^https?:\/\/(www\.)?/, "")
        .replace(/\.git$/, "")
        .replace(/\/+$/, "");

const capstoneProjects: ResumeProject[] = CAPSTONE_PROJECTS.filter(
    (project): project is CapstoneProject & { resumeHighlights: string[] } =>
        !!project.resumeHighlights && project.resumeHighlights.length > 0
).map((project) => {
    const rawUrl =
        project.liveLink || project.docsLink || project.githubLink || "deepakpun.com";

    return {
        name: `${project.title} (Capstone ${project.capstoneNumber})`,
        url: normalizeUrl(rawUrl),
        stack: project.techStack.join(", "),
        featured: project.featured ?? false,
        highlights: project.resumeHighlights,
    };
});

export const resumeData: ResumeData = {
    name: "DEEPAK PUN",
    title: "Full-Stack Developer & Cloud / DevOps Engineer",
    contact: {
        email: "contact@deepakpun.com",
        location: "Parkville, MD",
        website: "deepakpun.com",
        linkedin: "https://www.linkedin.com/in/mrpun",
        github: "https://www.github.com/DeepakPun",
    },
    summary:
        "Full-Stack Developer and Cloud/DevOps Engineer experienced in building, containerizing, and deploying resilient web applications with automated CI/CD pipelines. Proficient in React, Next.js, Node.js, Python, SQL/MongoDB, Docker, GitHub Actions CI/CD, AWS, and Linux observability tools. Seeking a Junior Full-Stack, DevOps, or Cloud Support Engineer role to deliver scalable software and reliable infrastructure.",
    skills: {
        frontend: [
            "Next.js",
            "React",
            "TypeScript",
            "JavaScript (ES6+)",
            "Tailwind CSS",
            "Astro",
            "HTML5/CSS3",
        ],
        backendAndDatabases: [
            "Node.js",
            "Express.js",
            "Python (Flask)",
            "REST APIs",
            "SQL",
            "MongoDB",
        ],
        opsAndCloud: [
            "Docker",
            "Docker Compose",
            "GitHub Actions (CI/CD)",
            "AWS (EC2, S3, Lambda, API Gateway, CloudFront, Route 53, IAM, Amplify, CloudWatch)",
            "DigitalOcean",
            "Nginx",
            "Linux CLI",
            "Git / GitHub",
        ],
        observabilityAndTesting: [
            "Grafana",
            "Prometheus",
            "Node Exporter",
            "Blackbox Exporter",
            "Loki",
            "Promtail",
            "Vitest",
            "Supertest",
        ],
    },
    projects: [
        ...capstoneProjects,
        {
            name: "DeepakPun.com: Personal Portfolio",
            url: "deepakpun.com",
            stack: "Next.js, TypeScript, Tailwind CSS, AWS Route 53, Vercel",
            featured: false,
            highlights: [
                "Designed, developed, and deployed a responsive developer portfolio using Next.js and Tailwind CSS.",
                "Configured custom domain routing, DNS records, and SSL certificates via AWS Route 53.",
            ],
        },
        {
            name: "DeepakPun Notes: Technical Markdown Notes",
            url: "notes.deepakpun.com",
            stack: "Astro, Markdown, GitHub, Vercel",
            featured: false,
            highlights: [
                "Built a fast, static Markdown technical note app using Astro with automated Git-push deployments via Vercel.",
            ],
        },
    ],
    certificationsAndLabs: [
        "AWS Solutions Architect Associate (SAA-C03), In Progress",
        "Technical Coursework (Udemy): Completed intensive bootcamps covering Full-Stack Web Development, React/Next.js, Node/Express, Python/Flask, SQL, Docker, and Microservices Architecture.",
        "Provisioned, secured (IAM, Security Groups), and configured AWS EC2 Linux instances, S3 bucket policies, Route 53 hosted zones, and CloudWatch billing alerts in hands-on labs.",
    ],
    experience: [
        {
            role: "PC Sales Associate",
            company: "Retail Electronics",
            highlights: [
                "Advised customers on custom PC hardware, system specifications, and software compatibility to match technical requirements and budgets.",
                "Diagnosed hardware and OS issues, translating complex technical concepts into clear solutions for non-technical buyers.",
            ],
        },
        {
            role: "Warehouse Associate",
            company: "Amazon",
            highlights: [
                "Maintained high accuracy and speed in fast-paced inventory sorting, order fulfillment, and logistics workflows under strict operational metrics.",
                "Selected to cross-train as an Amnesty responder, one of a small group trusted to enter the restricted automated robotics floor and help restore operations under strict safety protocols in a fast-paced environment.",
            ],
        },
        {
            role: "Independent Rideshare & Delivery Driver",
            company: "Uber, Lyft, Papa John's, DoorDash, GrubHub",
            highlights: [
                "Managed independent scheduling, route optimization, and reliable customer service across hundreds of time-sensitive trips and deliveries.",
                "Resolved customer issues calmly under pressure while maintaining high satisfaction ratings and vehicle upkeep.",
            ],
        },
    ],
};