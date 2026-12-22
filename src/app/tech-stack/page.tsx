"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FaAws, FaDatabase, FaServer, FaVial } from "react-icons/fa";
import {
  SiAstro,
  SiDigitalocean,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithubactions,
  SiGrafana,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostman,
  SiPrometheus,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVitest,
} from "react-icons/si";
import { JetBrains_Mono } from "next/font/google";
import { resumeData, type SkillCategory } from "@/constants/resumeData";

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Keys must match the skill strings in resumeData exactly
const ICON_MAP: Record<string, IconType> = {
  "Next.js": SiNextdotjs,
  React: SiReact,
  TypeScript: SiTypescript,
  "JavaScript (ES6+)": SiJavascript,
  "Tailwind CSS": SiTailwindcss,
  Astro: SiAstro,
  "HTML5/CSS3": SiHtml5,
  "Node.js": SiNodedotjs,
  "【entity-Express¦canonical_name=Express】.js": SiExpress,
  "Python (Flask)": SiPython,
  "REST APIs": SiPostman,
  SQL: FaDatabase,
  MongoDB: SiMongodb,
  Docker: SiDocker,
  "Docker Compose": SiDocker,
  "GitHub Actions (CI/CD)": SiGithubactions,
  "【entity-AWS¦canonical_name=AWS】 (EC2, S3, Lambda, API Gateway, CloudFront, Route 53, IAM, Amplify, CloudWatch)":
    FaAws,
  DigitalOcean: SiDigitalocean,
  Nginx: SiNginx,
  "Linux CLI": SiLinux,
  "Git / GitHub": SiGit,
  Grafana: SiGrafana,
  Prometheus: SiPrometheus,
  Loki: SiGrafana,
  Vitest: SiVitest,
  Supertest: FaVial,
  // Node Exporter, Blackbox Exporter, and Promtail have no brand icon
  // and intentionally fall back to FaServer below.
};

// Short label plus detail line for skill strings too long for a pill
const SKILL_DISPLAY: Record<string, { label: string; detail?: string }> = {
  "【entity-AWS¦canonical_name=AWS】 (EC2, S3, Lambda, API Gateway, CloudFront, Route 53, IAM, Amplify, CloudWatch)":
  {
    label: "【entity-AWS¦canonical_name=AWS】",
    detail:
      "EC2, S3, Lambda, API Gateway, CloudFront, Route 53, IAM, Amplify, CloudWatch",
  },
};

const categories: { key: SkillCategory; title: string }[] = [
  { key: "frontend", title: "FRONTEND" },
  { key: "backendAndDatabases", title: "BACKEND & DATABASES" },
  { key: "opsAndCloud", title: "OPS & CLOUD" },
  { key: "observabilityAndTesting", title: "OBSERVABILITY & TESTING" },
];

export default function TechStack() {
  return (
    <div
      className={`${jetBrainsMono.className} min-h-full w-full px-6 md:px-12 lg:px-16 py-24 flex flex-col justify-start antialiased`}
    >
      <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
        SYSTEM_STACK
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 xl:p-7 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl flex flex-col gap-6"
          >
            <h2 className="text-xs font-bold tracking-[0.3em] text-teal-400 uppercase border-b border-white/10 pb-2 leading-relaxed">
              {cat.title}
            </h2>

            <div className="grid gap-3">
              {resumeData.skills[cat.key].map((skillName) => {
                const IconComponent = ICON_MAP[skillName] || FaServer;
                const display = SKILL_DISPLAY[skillName] ?? {
                  label: skillName,
                };
                return (
                  <div
                    key={skillName}
                    className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-400/50 transition-colors group cursor-default"
                  >
                    <IconComponent className="text-xl text-teal-400 group-hover:text-white transition-colors shrink-0" />
                    <span className="flex flex-col gap-1 min-w-0">
                      <span className="text-xs font-bold text-white uppercase tracking-[0.18em] leading-snug wrap-break-word">
                        {display.label}
                      </span>
                      {display.detail && (
                        <span className="text- text-white/50 leading-relaxed">
                          {display.detail}
                        </span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}