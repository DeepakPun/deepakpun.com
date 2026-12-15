"use client";

import { useState, useRef, useEffect, useId, type PointerEvent as ReactPointerEvent, type MouseEvent as ReactMouseEvent, type FocusEvent as ReactFocusEvent } from "react";
import { motion, AnimatePresence } from "motion/react";

export function PronunciationTooltip() {
    const [isOpen, setIsOpen] = useState(false);
    const [isPinned, setIsPinned] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const tooltipId = useId();

    useEffect(() => {
        const handlePointerDownOutside = (e: PointerEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
                setIsPinned(false);
            }
        };
        document.addEventListener("pointerdown", handlePointerDownOutside);
        return () => document.removeEventListener("pointerdown", handlePointerDownOutside);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsOpen(false);
                setIsPinned(false);
            }
        };
        document.addEventListener("keydown", handleEscape);
        return () => document.removeEventListener("keydown", handleEscape);
    }, [isOpen]);

    const handlePointerEnter = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.pointerType === "mouse") {
            setIsOpen(true);
        }
    };

    const handlePointerLeave = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.pointerType === "mouse" && !isPinned) {
            setIsOpen(false);
        }
    };

    const handleClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (isPinned) {
            setIsPinned(false);
            setIsOpen(false);
        } else {
            setIsPinned(true);
            setIsOpen(true);
        }
    };

    const handleFocus = () => {
        setIsOpen(true);
    };

    const handleBlur = (e: ReactFocusEvent<HTMLButtonElement>) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node) && !isPinned) {
            setIsOpen(false);
        }
    };

    return (
        <div
            ref={containerRef}
            className="relative inline-flex items-center"
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
        >
            <button
                type="button"
                onClick={handleClick}
                onFocus={handleFocus}
                onBlur={handleBlur}
                aria-expanded={isOpen}
                aria-describedby={isOpen ? tooltipId : undefined}
                aria-label="Pronunciation guide: Pun is pronounced Poon"
                className="px-2 py-0.5 rounded-md font-mono text-xs bg-slate-950/35 text-slate-300 border border-white/15 hover:border-lime-400/50 hover:text-lime-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400/60"
            >
                /poon/
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id={tooltipId}
                        initial={{ opacity: 0, y: 4, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        role="tooltip"
                        className="absolute left-0 top-full mt-2.5 w-max max-w-xs px-3 py-2 rounded-xl bg-slate-950/95 backdrop-blur-md border border-lime-400/40 shadow-xl shadow-black/40 text-xs font-mono text-slate-200 z-50 pointer-events-none"
                    >
                        <div className="absolute -top-1.5 left-4 w-2.5 h-2.5 rotate-45 bg-slate-950 border-l border-t border-lime-400/40" />

                        <span className="text-lime-400 font-bold">Pun</span>{" "}
                        <span className="text-slate-400">→</span> pronounced{" "}
                        <span className="text-white font-semibold">&ldquo;Poon&rdquo;</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}