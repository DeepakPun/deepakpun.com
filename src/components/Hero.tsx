"use client";
import { motion } from "motion/react";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Container,
  FileText,
  GitBranch,
  Activity,
} from "lucide-react";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

export default function Hero() {
  const steps = [
    {
      stage: "CODE",
      title: "01. Dev",
      desc: "Next.js, Node and Vitest",
      icon: Code2,
      accent: "text-blue-400 border-blue-400/30 bg-blue-500/10",
      implemented: true,
    },
    {
      stage: "CI/CD",
      title: "02. Push",
      desc: "GitHub and GH Actions",
      icon: GitBranch,
      accent: "text-cyan-400 border-cyan-400/30 bg-cyan-500/10",
      implemented: true,
    },
    {
      stage: "SHIP",
      title: "03. Deploy",
      desc: "Docker and AWS / DO",
      icon: Container,
      accent: "text-teal-400 border-teal-400/30 bg-teal-500/10",
      implemented: true,
    },
    {
      stage: "OBS",
      title: "04. Monitor",
      desc: "Grafana, Prom and Loki",
      icon: Activity,
      accent: "text-emerald-400 border-emerald-400/30 bg-emerald-500/10",
      implemented: false,
    },
  ];

  const visibleSteps = steps.filter((step) => step.implemented);
  const visibleCount = visibleSteps.length;
  const lastVisibleIndex = visibleCount - 1;
  const feedbackSource =
    visibleCount > 0 ? visibleSteps[lastVisibleIndex] : steps[0];

  const feedbackLabel =
    feedbackSource.stage === "OBS"
      ? "logs, alerts and metrics feedback to dev"
      : feedbackSource.stage === "SHIP"
        ? "deploy feedback to dev"
        : feedbackSource.stage === "CI/CD"
          ? "push feedback to dev"
          : "code feedback to dev";

  const mobileFeedbackLabel =
    feedbackSource.stage === "OBS"
      ? "metrics and logs loop back to 01. dev"
      : feedbackSource.stage === "SHIP"
        ? "deploy feedback loops back to 01. dev"
        : feedbackSource.stage === "CI/CD"
          ? "push feedback loops back to 01. dev"
          : "code feedback loops back to 01. dev";

  const leftPct = visibleCount > 0 ? (1 / (2 * visibleCount)) * 100 : 0;
  const centerPct =
    visibleCount > 0
      ? ((2 * lastVisibleIndex + 1) / (2 * visibleCount)) * 100
      : 0;
  const rightPct = 100 - centerPct;
  const gridTemplate = visibleSteps.map(() => "1fr").join(" auto ");

  return (
    <section
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans min-h- flex flex-col justify-center px-8 md:px-16 relative z-10 overflow-hidden py-10`}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-5xl mx-auto"
      >
        {/* Top Content Block */}
        <div className="max-w-6xl">
          {/* Top Status Bar and Standout Resume CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
              </span>
              <span className="font-mono text-xs tracking-widest text-emerald-300 uppercase">
                System Initialized // {new Date().toLocaleDateString()}
              </span>
            </div>

            <Link
              href="/resume"
              className="font-mono inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-linear-to-r from-blue-500 via-teal-400 to-emerald-400 text-[#020617] font-bold text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:shadow-[0_0_35px_rgba(37,99,235,0.5)] hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <FileText className="w-3.5 h-3.5 text-[#020617]" />
              <span>View_Resume</span>
              <span className="px-1.5 py-0.5 text-xs rounded bg-[#020617] text-emerald-300 font-extrabold">
                CV
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          <h1 className="font-(family-name:--font-display) text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.05] mb-6 uppercase">
            Building Modern <br />{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-teal-300 to-emerald-400">
              Full-Stack
            </span>{" "}
            Web Apps.
          </h1>

          <p className="text-lg md:text-xl text-slate-300/80 max-w-2xl leading-relaxed mb-8 font-normal">
            I&apos;m a{" "}
            <span className="text-white font-medium">Full-Stack Developer</span>{" "}
            with hands-on{" "}
            <span className="text-white font-medium">cloud infrastructure</span>{" "}
            experience. I build reliable web applications, containerized{" "}
            <span className="text-white font-medium">Docker</span> services, and
            automated{" "}
            <span className="text-white font-medium">CI/CD pipelines</span>{" "}
            backed by{" "}
            <span className="text-white font-medium">
              Prometheus and Grafana
            </span>{" "}
            observability across{" "}
            <span className="text-white font-medium">AWS</span> and{" "}
            <span className="text-white font-medium">DigitalOcean</span>.
          </p>

          {/* Glass Architecture Log Card */}
          <div className="max-w-2xl p-4 rounded-2xl bg-[#020617]/60 border border-white/10 hover:border-white/20 transition-colors backdrop-blur-md mb-10 shadow-[0_8px_32px_rgba(2,6,23,0.6)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs font-mono text-emerald-400 tracking-widest uppercase">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-emerald-400/10 border border-emerald-400/20">
                  LOGS_04.01
                </span>
                <span>Deployment_Architecture</span>
              </div>
              <span className="text-white/40">
                DOCKER // NGINX
                {/* // GRAFANA // LOKI */}
              </span>
            </div>
            <p className="text-sm text-slate-300/75 leading-relaxed">
              Currently orchestrating containerized{" "}
              <span className="text-white font-medium">
                Next.js and Node.js
              </span>{" "}
              microservices where GitHub Actions run automated Vitest checks,
              ship Docker releases, and stream live telemetry into Grafana and
              Loki.
            </p>
          </div>
        </div>

        {/* Centered Continuous DevOps Loop Section */}
        <div className="w-full max-w-6xl mx-auto pt-6 border-t border-white/10">
          <div className="flex items-center justify-around mb-4 font-mono text-xs uppercase tracking-widest text-white/45">
            <span>CI/CD_CONTINUOUS_FEEDBACK_LOOP</span>
            <span className="text-emerald-400/90">STATUS: HEALTHY</span>
          </div>

          {/* Visible Pipeline Stages Only */}
          <div
            className="flex flex-col md:grid items-center gap-2.5"
            style={{ gridTemplateColumns: gridTemplate }}
          >
            {visibleSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="contents">
                  {/* Translucent Stage Card */}
                  <div className="w-full p-3.5 rounded-xl bg-[#020617]/65 border border-white/10 hover:border-teal-400/45 hover:bg-[#020617]/80 transition-all backdrop-blur-md font-mono relative group shadow-[0_4px_20px_rgba(2,6,23,0.5)]">
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`text-xs font-bold px-1.5 py-0.5 rounded border ${step.accent}`}
                      >
                        {step.stage}
                      </span>
                      <Icon className="w-3.5 h-3.5 text-white/40 group-hover:text-emerald-300 transition-colors" />
                    </div>
                    <div className="text-sm font-bold text-white uppercase tracking-wide">
                      {step.title}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {step.desc}
                    </div>
                  </div>

                  {/* Forward Arrow Between Visible Stages */}
                  {index < visibleSteps.length - 1 ? (
                    <div className="flex justify-center items-center font-mono text-sm rotate-90 md:rotate-0 py-0.5 md:py-0 text-teal-400/75">
                      →
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Feedback Loop Return Arrow, centered on first and last visible cards */}
          {visibleCount > 1 ? (
            <div className="hidden md:block relative h-5 mt-2">
              <div
                style={{ left: `${leftPct}%`, right: `${rightPct}%` }}
                className="absolute top-0 h-5 border-b border-l border-r border-dashed border-emerald-400/40 rounded-b-xl flex items-center justify-center"
              >
                {/* Upward Arrowhead pointing back into middle of 01. Dev */}
                <span className="absolute -top-2 left-0 -translate-x-1/2 text-blue-400 text-xs leading-none">
                  ▲
                </span>
                {/* Return Loop Badge */}
                <span className="translate-y-2.5 px-3.5 py-0.5 rounded-full bg-[#020617]/90 backdrop-blur-md border border-white/15 font-mono text-xs tracking-widest text-teal-300 uppercase flex items-center gap-1.5 shadow-md whitespace-nowrap">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  ← {feedbackLabel}
                </span>
              </div>
            </div>
          ) : null}

          {/* Mobile Return Loop Indicator */}
          {visibleCount > 1 ? (
            <div className="flex md:hidden items-center justify-center mt-3">
              <span className="px-3 py-1 rounded-full bg-[#020617]/85 backdrop-blur-md border border-white/15 font-mono text-xs tracking-widest text-teal-300 uppercase">
                ↺ {mobileFeedbackLabel}
              </span>
            </div>
          ) : null}
        </div>
      </motion.div>
    </section>
  );
}