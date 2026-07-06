"use client";

import { Hero } from "@/components/hero";
import { ToolsGrid } from "@/components/tools-grid";
import { motion } from "framer-motion";
import Link from "next/link";
import { ShieldCheck, Timer, Lock, Heart } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const features = [
  { icon: ShieldCheck, title: "Private by design", desc: "Files never leave your browser unless you choose server optimize. Auto-deleted instantly.", color: "#22C55E"},
  { icon: Timer, title: "Ridiculously fast", desc: "WebAssembly + client-side conversion. Merge a 200-page PDF in <2s.", color: "#F59E0B"},
  { icon: Lock, title: "No signup, forever free", desc: "No email walls, no watermarks, no limits. Just a beautiful tool.", color: "#6366F1"},
  { icon: Heart, title: "Crafted like Linear", desc: "Soft gradients, glassmorphism, Framer Motion. Feels premium.", color: "#8B5CF6"},
];

export default function Home() {
  return (
    <div>
      <Hero />
      <ToolsGrid />

      {/* Features */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i*0.07 }}
              className="rounded-[24px] glass-strong p-6 soft-shadow"
            >
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-3" style={{ backgroundColor: `${f.color}14` }}>
                <f.icon size={20} style={{ color: f.color }} />
              </div>
              <div className="font-[650] text-[16px] mb-1.5">{f.title}</div>
              <div className="text-[13.8px] text-zinc-500 leading-relaxed">{f.desc}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="max-w-[1100px] mx-auto px-5 sm:px-8 lg:px-10 my-14">
        <div className="relative overflow-hidden rounded-[32px] p-[1px] bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#06B6D4]">
          <div className="rounded-[31px] bg-white/95 backdrop-blur-xl px-7 sm:px-12 py-12 sm:py-16 text-center relative">
            <div className="absolute inset-0 mesh-bg opacity-70 pointer-events-none" />
            <div className="relative">
              <div className="text-[28px] sm:text-[36px] font-[740] tracking-[-0.018em]">Convert like a pro, look like a designer</div>
              <p className="text-zinc-500 mt-3 max-w-xl mx-auto">Join 140,000+ monthly users who switched from clunky converters to Bantu Convert.</p>
              <div className="mt-7 flex justify-center gap-3">
                <Link href="#tools" className="px-6 h-12 rounded-2xl bg-zinc-900 text-white font-[600] text-[15px] flex items-center shadow-soft hover:shadow-float transition">Browse all 20 tools</Link>
                <Link href="/tool/merge-pdf" className="px-6 h-12 rounded-2xl border border-zinc-300 font-[560] text-[15px] flex items-center hover:bg-zinc-50 transition">Try Merge PDF</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-[860px] mx-auto px-5 sm:px-8 lg:px-10 py-10 pb-24">
        <h3 className="text-[28px] sm:text-[34px] font-[720] tracking-[-0.016em] text-center mb-8">Frequently asked</h3>
        <Accordion type="single" collapsible className="w-full">
          {[
            { q: "Is Bantu Convert really free?", a: "Yes. 100% free, no signup, no watermarks. We process most files directly in your browser for privacy."},
            { q: "Are my files safe?", a: "Yes. Client-side conversion means files never leave your device for PDF and image tools. Server tools auto-delete after 1 hour."},
            { q: "What file size is supported?", a: "Up to 200MB per file on the free plan, which covers 99% of everyday use. Batch processing supported."},
            { q: "Do you support Bahasa Indonesia?", a: "H tentu! Toggle EN / ID di navbar. Semua tools tersedia dua bahasa."},
            { q: "Can I use this commercially?", a: "Absolutely. No watermark, no attribution needed. Build cool stuff."},
          ].map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
