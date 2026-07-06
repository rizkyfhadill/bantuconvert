"use client";

import { tools, categories } from "@/lib/tools";
import { ToolCard } from "./tool-card";
import { motion } from "framer-motion";
import { useState } from "react";

export function ToolsGrid() {
  const [active, setActive] = useState<"all"|"pdf"|"image"|"document">("all");
  const filtered = active === "all" ? tools : tools.filter(t => t.category === active);

  return (
    <section id="tools" className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-20 sm:py-28">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <motion.h2
          initial={{ opacity:0, y:12 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          className="text-[32px] sm:text-[42px] font-[740] tracking-[-0.018em]"
        >
          Every tool you’ll actually use
        </motion.h2>
        <p className="text-[16px] text-zinc-500 mt-3">
          20 premium converters, beautifully designed. No watermarks. No email capture. Just works.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        {[
          { id: "all", name: "All Tools", emoji: "✨", count: tools.length },
          ...categories.map(c => ({ id: c.id, name: c.name, emoji: c.emoji, count: c.count }))
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id as any)}
            className={`px-4 py-[10px] rounded-full text-[13.5px] font-[560] transition-all border ${
              active === tab.id
                ? "bg-zinc-900 text-white border-zinc-900 shadow-soft"
                : "bg-white border-zinc-200 text-zinc-600 hover:border-zinc-300"
            }`}
          >
            <span className="mr-1.5">{tab.emoji}</span>{tab.name} <span className="opacity-60 ml-1">{tab.count}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
        {filtered.map((t, i) => (
          <ToolCard key={t.slug} tool={t} index={i} />
        ))}
      </div>
    </section>
  );
}
