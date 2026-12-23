"use client";

import dynamic from "next/dynamic";
import { resumeData, type SkillCategory } from "@/constants/resumeData";
import { ExternalLink, Mail, MapPin } from "lucide-react";
const RESUME_LAST_UPDATED = 'December, 2026'

const ResumeActions = dynamic(
    () =>
        import("@/components/ResumeActions").then((mod) => mod.ResumeActions),
    {
        ssr: false,
        loading: () => (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
                <span className="px-5 py-3 text-xs font-mono uppercase tracking-wider bg-zinc-900/90 text-white/50 rounded-full border border-white/15">
                    Loading...
                </span>
                <span className="px-6 py-3 text-xs font-mono uppercase tracking-wider bg-teal-400/40 text-zinc-950/60 rounded-full">
                    Initializing PDF...
                </span>
            </div>
        ),
    }
);

const skillLabels: Record<SkillCategory, string> = {
    frontend: "FRONTEND",
    backendAndDatabases: "BACKEND & DATABASES",
    opsAndCloud: "OPS & CLOUD",
    observabilityAndTesting: "OBSERVABILITY & TESTING",
};

const skillOrder: SkillCategory[] = [
    "frontend",
    "backendAndDatabases",
    "opsAndCloud",
    "observabilityAndTesting",
];

const formatHref = (url: string) =>
    url.startsWith("http") ? url : `https://${url}`;

const displayUrl = (url: string) =>
    url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function ResumePage() {

    return (
        <main className="max-w-6xl mx-auto px-6 md:px-12 py-12 text-white">
            {/* Header & Dynamic Download CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-8 mb-8">
                <div>
                    <p className="text-xs font-mono tracking-[0.3em] text-teal-400 uppercase mb-2">
                        SYS_DOC // RESUME_LATEST
                    </p>
                    <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
                        {resumeData.name}
                    </h1>
                    <p className="text-base sm:text-lg text-white/70 mt-1">
                        {resumeData.title}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <ResumeActions />
                </div>
            </div>

            {/* Contact Metadata Strip */}
            <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-white/80 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl px-5 py-4 mb-10 font-mono">
                <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-teal-400" />
                    {resumeData.contact.location}
                </span>
                <a
                    href={`mailto:${resumeData.contact.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-teal-400 transition"
                >
                    <Mail className="w-3.5 h-3.5 text-teal-400" />
                    {resumeData.contact.email}
                </a>
                <a
                    href={formatHref(resumeData.contact.website)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-teal-400 transition underline underline-offset-4"
                >
                    {displayUrl(resumeData.contact.website)}
                </a>
                <a
                    href={formatHref(resumeData.contact.github)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-teal-400 transition underline underline-offset-4"
                >
                    {displayUrl(resumeData.contact.github)}
                </a>
                <a
                    href={formatHref(resumeData.contact.linkedin)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-teal-400 transition underline underline-offset-4"
                >
                    {displayUrl(resumeData.contact.linkedin)}
                </a>
            </div>

            {/* Summary */}
            <section className="mb-10">
                <h2 className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-teal-400 mb-3">
                    01 // SUMMARY
                </h2>
                <p className="text-white/80 leading-relaxed">{resumeData.summary}</p>
            </section>

            {/* Technical Skills */}
            <section className="mb-10">
                <h2 className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-teal-400 mb-4">
                    02 // TECHNICAL_SKILLS
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {skillOrder.map((key) => (
                        <div
                            key={key}
                            className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-5"
                        >
                            <h3 className="font-mono text-xs font-bold tracking-[0.2em] text-teal-400 uppercase mb-3">
                                {skillLabels[key]}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {resumeData.skills[key].map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-white/5 text-white border border-white/10 px-3 py-1.5 rounded-lg text-xs font-mono leading-relaxed"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Projects */}
            <section className="mb-10">
                <h2 className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-teal-400 mb-4">
                    03 // ENGINEERING_PROJECTS
                </h2>
                <div className="space-y-4">
                    {resumeData.projects.map((project) => (
                        <div
                            key={project.name}
                            className={
                                project.featured
                                    ? "relative overflow-hidden rounded-2xl border border-teal-400/40 bg-teal-400/[0.07] backdrop-blur-xl p-6 sm:p-7"
                                    : "bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6"
                            }
                        >
                            {project.featured && (
                                <>
                                    <span
                                        aria-hidden="true"
                                        className="absolute inset-y-0 left-0 w-1 bg-teal-400"
                                    />
                                    <p className="mb-3 font-mono text- font-bold uppercase tracking-[0.25em] text-teal-300">
                                        Featured system
                                    </p>
                                </>
                            )}
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1.5">
                                <h3
                                    className={`font-bold text-white min-w-0 ${project.featured ? "text-xl sm:text-2xl" : "text-lg"
                                        }`}
                                >
                                    {project.name}
                                </h3>
                                {project.url && project.url !== "deepakpun.com" && (
                                    <a
                                        href={formatHref(project.url)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-start sm:justify-end gap-1 text-xs font-mono text-teal-400 hover:underline break-all sm:max-w-[45%] sm:text-right shrink-0"
                                    >
                                        {displayUrl(project.url)}
                                        <ExternalLink className="w-3 h-3 shrink-0 mt-0.5" />
                                    </a>
                                )}
                            </div>
                            <p className="text-xs font-mono text-white/50 mb-3">
                                Stack: {project.stack}
                            </p>
                            <ul className="list-disc list-outside ml-4 space-y-1.5 text-sm text-white/80">
                                {project.highlights.map((bullet, bIdx) => (
                                    <li key={bIdx}>{bullet}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* Certifications & Cloud Labs */}
            <section className="mb-10">
                <h2 className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-teal-400 mb-4">
                    04 // CERTIFICATIONS_&amp;_CLOUD_LABS
                </h2>
                <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6">
                    <ul className="list-disc list-outside ml-4 space-y-1.5 text-sm text-white/80">
                        {resumeData.certificationsAndLabs.map((item, idx) => (
                            <li key={idx}>{item}</li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Work Experience */}
            <section>
                <h2 className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-teal-400 mb-4">
                    05 // WORK_EXPERIENCE
                </h2>
                <div className="space-y-4">
                    {resumeData.experience.map((job) => (
                        <div
                            key={`${job.company}-${job.role}`}
                            className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6"
                        >
                            <h3 className="font-bold text-lg text-white mb-3">
                                {job.role}{" "}
                                <span className="text-teal-400 font-mono text-sm font-normal">
                                    {"//"} {job.company}
                                </span>
                            </h3>
                            <ul className="list-disc list-outside ml-4 space-y-1.5 text-sm text-white/80">
                                {job.highlights.map((bullet, bIdx) => (
                                    <li key={bIdx}>{bullet}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>
            <footer className="mt-6 border-t pt-2 text-xs text-gray-500">
                <p>Last updated: {RESUME_LAST_UPDATED}</p>
            </footer>
        </main>
    );
}