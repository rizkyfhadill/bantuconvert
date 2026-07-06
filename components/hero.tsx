"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield, Zap, Globe2 } from "lucide-react";
import Link from "next/link";
import { FileDropzone } from "@/components/file-dropzone";
import { tools } from "@/lib/tools";

export function Hero() {
  const quick = tools.filter(t=>t.popular).slice(0,6);

  return (
    <section className="relative overflow-hidden">
      {/* mesh background */}
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute inset-0 noise pointer-events-none" />
      {/* floating blobs */}
      <motion.div
        animate={{ y: [0, -18, 0], x: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full blur-[120px] opacity-[0.28] pointer-events-none"
        style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}
      />
      <motion.div
        animate={{ y: [0, 22, 0], x: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-40 -left-32 w-[360px] h-[360px] rounded-full blur-[110px] opacity-[0.22] pointer-events-none"
        style={{ background: "linear-gradient(135deg,#06B6D4,#22C55E)" }}
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 pt-16 sm:pt-24 pb-16">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-[7px] rounded-full glass text-[12.5px] font-[550] text-zinc-700 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
            <Sparkles size={13} className="text-[#8B5CF6]" />
            New • 20+ conversion tools, Privacy First  • by <a href="https://github.com/rizkyfhadill" target="_blank" className="text-[#6366F1] hover:underline">rizkyfhadill</a>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06 }}
            className="text-[40px] sm:text-[56px] lg:text-[68px] font-[750] tracking-[-0.022em] leading-[0.95] text-balance"
          >
            Convert files
            <br />
            <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
              beautifully fast
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="mt-5 text-[17px] sm:text-[19px] text-zinc-500 leading-relaxed max-w-xl mx-auto text-balance"
          >
                   Convert files with speed and simplicity. Everything runs securely, right in your browser.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex items-center justify-center gap-3 sm:gap-5 mt-8 text-[12.5px] sm:text-[13.5px] text-zinc-500"
          >
            <div className="flex items-center gap-1.5"><Shield size={15} className="text-[#22C55E]" /> 100% private</div>
            <div className="w-1 h-1 rounded-full bg-zinc-300" />
            <div className="flex items-center gap-1.5"><Zap size={15} className="text-[#F59E0B]" /> Instant</div>
            <div className="w-1 h-1 rounded-full bg-zinc-300" />
            <div className="flex items-center gap-1.5"><Globe2 size={15} className="text-[#06B6D4]" /> No limits</div>
          </motion.div>
        </div>

        {/* Dropzone card */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.28, type: "spring", stiffness: 100 }}
          className="max-w-[880px] mx-auto mt-11"
        >
          <div className="relative">
            <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-r from-[#6366F1]/25 via-[#8B5CF6]/25 to-[#06B6D4]/25 blur-2xl" />
            <div className="relative glass-strong rounded-[28px] p-[18px] sm:p-[22px] shadow-float">
              <FileDropzone large />
              <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
                {quick.map(q => (
                  <Link key={q.slug} href={`/tool/${q.slug}`}>
                    <button className="px-[13px] py-[8px] rounded-full text-[12.5px] font-[550] bg-zinc-100/90 hover:bg-white transition border border-zinc-200/70 flex items-center gap-1.5">
                      <q.icon size={13} style={{ color: q.color }} />
                      {q.title}
                    </button>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trust row */}
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 mt-10 text-[12.5px] text-zinc-500">
          <span>Trusted style like</span>
          <div className="flex items-center gap-6 sm:gap-10 opacity-80">
            <span className="font-[650] tracking-tight">iLovePDF</span>
            <span className="font-[650] tracking-tight">TinyWow</span>
            <span className="font-[650] tracking-tight">Canva</span>
            <span className="font-[650] tracking-tight">Linear</span>
          </div>
        </div>
      </div>
    </section>
  );
}
