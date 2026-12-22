// src/constants/capstones.ts
export type CapstoneTier = "foundation" | "scaled" | "flagship";

export interface CapstoneProject {
    id: string;
    capstoneNumber: string;
    tier: CapstoneTier;
    highlightText: string;
    title: string;
    summary: string;
    liveLink?: string;
    liveLabel?: string;
    docsLink?: string;
    docsLabel?: string;
    githubLink?: string;
    featured?: boolean;
    finopsNote?: string;
    techStack: string[];
    status: "LIVE" | "ARCHIVED_FINOPS" | "IN_PROGRESS";
    resumeHighlights?: string[];
}

export const CAPSTONE_PROJECTS: CapstoneProject[] = [
    {
        id: "capstone-01",
        capstoneNumber: "01",
        tier: "foundation",
        highlightText: "Foundation // First Deployment",
        title: "SnipScale",
        summary:
            "A live DevOps sandbox and URL shortener built from decoupled microservices, with containerized services, automated CI/CD checks, short-link redirects, and real-time click tracking.",
        liveLink: "https://labs.deepakpun.com",
        liveLabel: "Launch SnipScale",
        docsLink: "https://notes.deepakpun.com/notes/en/microservices-architecture/",
        docsLabel: "How I Did It",
        githubLink: "https://github.com/DeepakPun/snipscale",
        featured: true,
        techStack: [
            "Next.js",
            "Node.js & Express",
            "Docker & Docker Compose",
            "MongoDB",
            "Nginx & SSL/TLS",
            "Vitest & Supertest",
            "DigitalOcean",
            "GitHub Actions CI/CD",
        ],
        status: "LIVE",
        resumeHighlights: [
            "Architected SnipScale, a decoupled microservices URL shortener (Next.js UI, Node.js + Express REST APIs, MongoDB) containerized with Docker and Docker Compose.",
            "Engineered automated GitHub Actions CI/CD pipelines with Vitest & Supertest integration checks to block broken redirect and API endpoints before deployment.",
            "Provisioned and hardened a DigitalOcean Linux Droplet with Nginx reverse-proxy routing, SSL/TLS termination, and isolated Docker Compose networking.",
            // "Implemented infrastructure and application observability using Prometheus, Grafana, and Loki to monitor droplet vitals, HTTP/SSL endpoints, and centralized container logs.",
        ],
    },
    {
        id: "capstone-02",
        capstoneNumber: "02",
        tier: "scaled",
        highlightText: "Serverless // AWS Cloud",
        title: "Serverless Full-Stack",
        summary:
            "A decoupled React and Express REST architecture deployed natively on AWS, combining private S3 storage, CloudFront edge routing, AWS Amplify CI/CD, and Lambda + API Gateway with strict IAM and CORS controls, followed by a full FinOps teardown.",
        docsLink: "https://notes.deepakpun.com/notes/en/aws-serverless-fullstack/",
        docsLabel: "How I Did It",
        githubLink: "https://github.com/DeepakPun/aws-fullstack-dep",
        finopsNote: "Torn down after verification. $0.00 ongoing cost.",
        featured: false,
        techStack: [
            "AWS Lambda & API Gateway",
            "S3 & CloudFront (OAC)",
            "AWS Amplify CI/CD",
            "IAM & CORS",
            "React & Express",
        ],
        status: "ARCHIVED_FINOPS",
        resumeHighlights: [
            "Deployed a serverless Express.js REST API on AWS Lambda behind Amazon API Gateway (HTTP API) with least-privilege IAM execution roles.",
            "Secured a private S3 static React frontend behind Amazon CloudFront using Origin Access Control (OAC) and a custom CloudFront edge rewrite function.",
            "Configured AWS Amplify CI/CD, synchronized strict cross-origin (CORS) policies across API Gateway and Express, and executed a full FinOps teardown ($0.00 post-verification).",
        ],
    },
];