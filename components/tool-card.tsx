"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Tool } from "@/lib/tools";
import { ArrowUpRight } from "lucide-react";

export function ToolCard({ tool, index = 0 }: { tool: Tool; index?: number }) {
  const Icon = tool.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.045, duration: 0.5, ease: [0.22,1,0.36,1] }}
      whileHover={{ y: -5 }}
      className="group relative"
    >
      <Link href={`/tool/${tool.slug}`} className="block h-full">
        <div className="relative h-full rounded-[26px] bg-white border border-zinc-200/80 p-[22px] soft-shadow transition-all group-hover:shadow-float group-hover:border-zinc-300 overflow-hidden">
          {/* glow blob */}
          <div
            className="absolute -right-10 -top-10 w-32 h-32 rounded-full blur-3xl opacity-[0.14] group-hover:opacity-[0.22] transition-opacity"
            style={{ background: `radial-gradient(circle, ${tool.color}, ${tool.accent})` }}
          />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-[52px] h-[52px] rounded-[16px] flex items-center justify-center shadow-sm"
                style={{ backgroundColor: `${tool.color}14` }}
              >
                <Icon size={24} style={{ color: tool.color }} strokeWidth={2.1} />
              </div>
              {tool.popular && (
                <span className="text-[10.5px] font-[700] tracking-wide uppercase px-2 py-1 rounded-full bg-zinc-900 text-white">
                  Popular
                </span>
              )}
            </div>
            <div className="text-[17.5px] font-[680] tracking-[-0.011em] mb-1.5 pr-6">{tool.title}</div>
            <p className="text-[13.8px] text-zinc-500 leading-[1.55]">{tool.description}</p>

            <div className="flex items-center gap-1 mt-4 text-[13px] font-[600] text-zinc-600 group-hover:text-[#6366F1] transition-colors">
              Open tool <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
