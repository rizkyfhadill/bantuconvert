"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, File as FileIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatBytes } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { tools } from "@/lib/tools";
import { toast } from "sonner";

export function FileDropzone({ large = false, accept, multiple = true, toolSlug }: {
  large?: boolean;
  accept?: Record<string, string[]>;
  multiple?: boolean;
  toolSlug?: string;
}) {
  const router = useRouter();
  const [hover, setHover] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (!acceptedFiles.length) return;
    // heuristic: guess best tool
    if (!toolSlug) {
      const f = acceptedFiles[0];
      let target = "/tool/merge-pdf";
      if (f.type.startsWith("image/")) target = "/tool/jpg-to-png";
      else if (f.type === "application/pdf") target = "/tool/merge-pdf";
      else if (f.name.endsWith(".docx") || f.name.endsWith(".doc")) target = "/tool/word-to-pdf";
      // stash files in sessionStorage (names only placeholder — actual tool page will re-ask)
      try { sessionStorage.setItem("bantu_pending_tool", target.split("/").pop() || ""); } catch {}
      toast.success(`${acceptedFiles.length} file${acceptedFiles.length>1?'s':''} ready`, {
        description: "Opening the best converter…",
      });
      router.push(target);
      return;
    }
    // inside a tool page, emit a custom event
    window.dispatchEvent(new CustomEvent("bantu-files-dropped", { detail: acceptedFiles }));
  }, [router, toolSlug]);

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop,
    accept,
    multiple,
    onDragEnter: () => setHover(true),
    onDragLeave: () => setHover(false),
    onDropAccepted: () => setHover(false),
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className={cn(
          "relative rounded-[24px] border-2 border-dashed transition-all cursor-pointer group",
          large ? "min-h-[250px] sm:min-h-[274px]" : "min-h-[210px]",
          isDragActive || hover
            ? "border-[#6366F1] bg-[#6366F1]/[0.035]"
            : "border-zinc-300 bg-white/60 hover:border-zinc-400"
        )}
      >
        <input {...getInputProps()} />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={isDragActive ? "active" : "idle"}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="flex flex-col items-center"
            >
              <div className="relative mb-4">
                <div className={cn(
                  "w-16 h-16 rounded-[20px] flex items-center justify-center transition-all",
                  isDragActive
                    ? "bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] text-white shadow-glow scale-105"
                    : "bg-zinc-100 text-zinc-500"
                )}>
                  <UploadCloud size={28} />
                </div>
                <div className="absolute -right-1 -bottom-1 w-6 h-6 bg-white rounded-full flex items-center justify-center border shadow-sm">
                  <span className="text-[12px]">✨</span>
                </div>
              </div>

              <div className="text-[19px] sm:text-[21px] font-[680] tracking-[-0.012em]">
                {isDragActive ? "Drop to convert instantly" : "Drag & drop files here"}
              </div>
              <div className="text-[14px] text-zinc-500 mt-1.5">
                or click to browse • private, browser-side, super fast
              </div>

              <div className="mt-5">
                <Button variant="gradient" size={large ? "xl" : "lg"} type="button" className="pointer-events-none">
                  Choose File
                </Button>
              </div>

              <div className="text-[11.5px] text-zinc-400 mt-3">
                Max 200MB per file • PDF, Images, DOCX, XLSX, PPTX, TXT
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* cute floating mini cards */}
        <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity }} className="hidden sm:flex absolute -left-6 top-10 glass rounded-[16px] px-3 py-2 text-[11.5px] font-[550] shadow-soft">
          🗂 PDF • DOCX
        </motion.div>
        <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 3.4, repeat: Infinity, delay: 0.4 }} className="hidden sm:flex absolute -right-5 bottom-12 glass rounded-[16px] px-3 py-2 text-[11.5px] font-[550] shadow-soft">
          🖼️ JPG • PNG • WEBP
        </motion.div>
      </div>

      {acceptedFiles.length > 0 && !toolSlug && (
        <div className="mt-3 text-[13px] text-zinc-500 flex items-center gap-2">
          <FileIcon size={14} /> {acceptedFiles.length} file(s) • {formatBytes(acceptedFiles.reduce((a,f)=>a+f.size,0))}
        </div>
      )}
    </div>
  );
}
