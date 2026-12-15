"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, FileText, NotebookText } from "lucide-react";
import { NAV_LINKS } from "@/constants/navigation";
import Logo from "./Logo";
import { PronunciationTooltip } from "./PronounciationTooltip";
import { resumeData } from "@/constants/resumeData";
import { SiGithub } from "react-icons/si";
import { SlSocialLinkedin } from "react-icons/sl";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const mainNavLinks = NAV_LINKS.filter((link) => link.href !== "/resume");
  const resumeLink = NAV_LINKS.find((link) => link.href === "/resume");
  const ResumeIcon = resumeLink?.icon ?? FileText;
  const isResumeActive = pathname.startsWith("/resume");

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen) {
        if (menuRef.current) {
          if (!menuRef.current.contains(event.target as Node)) {
            setIsOpen(false);
          }
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <header className="h-16 bg-linear-to-r from-teal-800 via-emerald-700 to-slate-900 border-b border-white/15 flex items-center justify-between px-6 z-50 relative shadow-md">
      {/* LEFT: Brand Logo */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="font-mono font-bold text-white tracking-tight text-xl drop-shadow-xs">
          <Logo name="DEEPAK.PUN" />
        </div>
        <PronunciationTooltip />
      </div>

      {/* RIGHT: Hamburger, mobile only */}
      <button
        className="md:hidden text-white p-2 rounded-xl bg-slate-950/30 hover:bg-slate-950/50 border border-white/15 transition-colors shrink-0 ml-auto z-20"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Drawer, mirrors Sidebar, mobile only and gated */}
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            ref={menuRef}
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ type: "spring", damping: 22, stiffness: 180 }}
            className="absolute top-16 left-0 w-full bg-linear-to-r from-teal-800 via-emerald-700 to-slate-900 border-b border-white/15 rounded-b-3xl shadow-2xl z-40 md:hidden overflow-hidden"
          >
            <div className="bg-slate-950/20 backdrop-blur-md p-8 flex flex-col">
              <div className="flex flex-col">
                <nav className="flex flex-col gap-3 relative font-mono">
                  {mainNavLinks.map((link) => {
                    const isActive =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);
                    const Icon = link.icon;

                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`relative px-5 py-3.5 text-lg tracking-tight transition-all duration-300 rounded-xl flex items-center gap-4 group border ${isActive
                          ? "text-white font-bold bg-slate-950/85 border-lime-300/70 shadow-lg shadow-black/35"
                          : "text-white/90 font-medium bg-slate-950/35 border-white/15 hover:bg-slate-950/60 hover:text-white hover:border-white/30"
                          }`}
                      >
                        {isActive ? (
                          <motion.div
                            layoutId="mobile-nav-highlight"
                            className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none"
                            transition={{
                              type: "spring",
                              stiffness: 350,
                              damping: 30,
                            }}
                          >
                            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-lime-300 shadow-[0_0_15px_#bef264]" />
                            <div
                              className="absolute inset-0 bg-linear-to-t from-lime-300/20 to-transparent opacity-60"
                              style={{
                                maskImage:
                                  "radial-gradient(50% 100% at 50% 100%, black, transparent)",
                              }}
                            />
                          </motion.div>
                        ) : null}

                        <span className="relative z-10 flex items-center gap-4">
                          {Icon ? (
                            <Icon
                              size={24}
                              className={
                                isActive
                                  ? "text-lime-300 drop-shadow-[0_0_8px_rgba(190,242,100,0.6)]"
                                  : "text-slate-200 group-hover:text-lime-300 transition-colors"
                              }
                            />
                          ) : null}
                          <span className="drop-shadow-xs">
                            {link.name.split("/").map((segment, index) => (
                              <span key={index}>
                                {index > 0 ? (
                                  <span
                                    className={
                                      isActive
                                        ? "text-lime-300 font-bold"
                                        : "text-slate-300 group-hover:text-lime-300/80"
                                    }
                                  >
                                    /
                                  </span>
                                ) : null}
                                {segment}
                              </span>
                            ))}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-6 pt-6 border-t border-white/20 flex flex-col gap-3 font-mono">
                  <Link
                    href="/resume"
                    onClick={() => setIsOpen(false)}
                    className={`group px-5 py-3.5 rounded-xl flex items-center justify-between transition-all duration-300 border ${isResumeActive
                      ? "bg-slate-950/90 text-white border-lime-300 ring-2 ring-lime-300/50 shadow-[0_10px_25px_rgba(2,6,23,0.45)]"
                      : "bg-white/95 hover:bg-white text-slate-950 border-white shadow-[0_8px_20px_rgba(2,6,23,0.22)] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(2,6,23,0.3)]"
                      }`}
                  >
                    <span className="flex items-center gap-3.5 text-lg font-bold tracking-tight">
                      <ResumeIcon
                        size={24}
                        className={
                          isResumeActive
                            ? "text-lime-300 shrink-0"
                            : "text-blue-600 group-hover:text-teal-600 transition-colors shrink-0"
                        }
                      />
                      {resumeLink?.name ?? "resume"}
                    </span>
                    <span
                      className={`text-xs font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-md transition-colors ${isResumeActive
                        ? "bg-lime-300 text-slate-950"
                        : "bg-slate-950 text-white"
                        }`}
                    >
                      CV
                    </span>
                  </Link>

                  <a
                    href="https://notes.deepakpun.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="group px-5 py-3.5 rounded-xl flex items-center justify-between bg-zinc-950/65 hover:bg-zinc-950/85 backdrop-blur-md border border-white/20 hover:border-lime-300/70 transition-all duration-300 shadow-lg shadow-black/30 hover:shadow-[0_0_20px_rgba(190,242,100,0.25)]"
                  >
                    <span className="flex items-center gap-3.5 text-lg font-bold tracking-wider text-white group-hover:text-lime-300 transition-colors">
                      <NotebookText size={24} className="text-lime-300 shrink-0" />
                      TECH_NOTES
                    </span>
                    <ArrowUpRight
                      size={20}
                      className="text-white/70 group-hover:text-lime-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </a>
                </div>
              </div>

              <div className="relative z-10 mt-6 pt-6 border-t border-white/20">
                <div className="flex items-center justify-center gap-3 px-1">
                  <div>
                    <motion.a
                      href={resumeData.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      whileHover={{ y: -3, scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="block p-2.5 rounded-xl bg-slate-950/35 border border-white/15 text-white hover:text-lime-300 hover:border-lime-300/60 hover:bg-slate-950/60 transition-all duration-300 shadow-sm"
                    >
                      <SiGithub size={24} />
                    </motion.a>
                  </div>

                  <div>
                    <motion.a
                      href={resumeData.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      whileHover={{ y: -3, scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="block p-2.5 rounded-xl bg-slate-950/35 border border-white/15 text-white hover:text-lime-300 hover:border-lime-300/60 hover:bg-slate-950/60 transition-all duration-300 shadow-sm"
                    >
                      <SlSocialLinkedin size={24} />
                    </motion.a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}