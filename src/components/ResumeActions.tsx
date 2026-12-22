"use client";

import { useState } from "react";
import { pdf } from "@react-pdf/renderer";
import { ResumePDF } from "@/components/ResumePDF";
import { Download, Eye } from "lucide-react";

export function ResumeActions() {
    const [busy, setBusy] = useState<"preview" | "download" | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handlePreview = async () => {
        // Open the tab synchronously so popup blockers allow it
        const tab = window.open("", "_blank");
        setBusy("preview");
        setError(null);
        try {
            const blob = await pdf(<ResumePDF />).toBlob();
            const url = URL.createObjectURL(blob);
            if (tab) {
                tab.opener = null;
                tab.location.href = url;
            } else {
                window.open(url, "_blank", "noopener,noreferrer");
            }
            setTimeout(() => URL.revokeObjectURL(url), 60000);
        } catch (err) {
            tab?.close();
            console.error(err);
            setError("PDF failed to generate. Check the browser console.");
        } finally {
            setBusy(null);
        }
    };

    const handleDownload = async () => {
        setBusy("download");
        setError(null);
        try {
            const blob = await pdf(<ResumePDF />).toBlob();
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "Deepak_Pun_Resume.pdf";
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 10000);
        } catch (err) {
            console.error(err);
            setError("PDF failed to generate. Check the browser console.");
        } finally {
            setBusy(null);
        }
    };

    return (
        <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
                type="button"
                onClick={handlePreview}
                disabled={busy !== null}
                className="inline-flex items-center justify-center gap-2 bg-zinc-900/90 hover:bg-zinc-800 text-white border border-white/15 hover:border-teal-400/50 font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-full transition disabled:opacity-50 disabled:pointer-events-none"
            >
                <Eye className="w-4 h-4 text-teal-400" />
                {busy === "preview" ? "Loading..." : "Preview PDF"}
            </button>

            <button
                type="button"
                onClick={handleDownload}
                disabled={busy !== null}
                className="inline-flex items-center justify-center gap-2 bg-teal-400 hover:bg-teal-300 text-zinc-950 font-mono text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full transition disabled:opacity-50 disabled:pointer-events-none"
            >
                <Download className="w-4 h-4" />
                {busy === "download" ? "Building..." : "Download PDF"}
            </button>

            {error && (
                <span className="w-full text-xs font-mono text-red-400">{error}</span>
            )}
        </div>
    );
}