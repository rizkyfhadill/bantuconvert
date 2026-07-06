"use client";

import Link from "next/link";
import Image from "next/image";
import { Twitter, Github, Instagram } from "lucide-react";
import { tools } from "@/lib/tools";

export function Footer() {
  return (
    <footer className="mt-28 border-t border-zinc-200/70 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image
  src="/logo.png"
  alt="Bantu Convert"
  width={44}
  height={44}
  className="w-11 h-11"
  priority
/>
              <div className="text-[18px] font-[700] tracking-[-0.015em] text-zinc-900">Bantu Convert</div>
            </div>
            <p className="text-[14.5px] text-zinc-500 leading-relaxed max-w-sm">
            Fast, secure, and privacy-first file conversion.
              Convert PDF, images, and documents directly in your browser.
              <br />
            </p>
            <div className="flex gap-3 mt-5">
              <a href="https://github.com/rizkyfhadill" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center hover:scale-105 transition" aria-label="GitHub">
                <Github size={16} className="text-zinc-600" />
              </a>
              <a href="https://github.com/rizkyfhadill" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center hover:scale-105 transition" aria-label="Twitter">
                <Twitter size={16} className="text-zinc-600" />
              </a>
              <a href="https://github.com/rizkyfhadill" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center hover:scale-105 transition" aria-label="Instagram">
                <Instagram size={16} className="text-zinc-600" />
              </a>
            </div>
          </div>

          <div>
            <div className="text-[13px] font-[650] text-zinc-900 mb-4">PDF Tools</div>
            <ul className="space-y-[10px] text-[13.5px] text-zinc-500">
              {tools.filter(t=>t.category==="pdf").slice(0,5).map(t=>(
                <li key={t.slug}><Link href={`/tool/${t.slug}`} className="hover:text-[#6366F1] transition">{t.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-[13px] font-[650] text-zinc-900 mb-4">Image Tools</div>
            <ul className="space-y-[10px] text-[13.5px] text-zinc-500">
              {tools.filter(t=>t.category==="image").slice(0,5).map(t=>(
                <li key={t.slug}><Link href={`/tool/${t.slug}`} className="hover:text-[#6366F1] transition">{t.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-[13px] font-[650] text-zinc-900 mb-4">Company</div>
            <ul className="space-y-[10px] text-[13.5px] text-zinc-500">
              <li><Link href="#" className="hover:text-[#6366F1]">About</Link></li>
              <li><Link href="/privacy" className="hover:text-[#6366F1]">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-[#6366F1]">Terms</Link></li>
              <li><Link href="https://github.com/rizkyfhadill" target="_blank" className="hover:text-[#6366F1]">Contact @rizkyfhadill</Link></li>
              <li><Link href="#" className="hover:text-[#6366F1]">Status</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-zinc-200/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-zinc-500">
          <div>
            © {new Date().getFullYear()} Bantu Convert by{" "}
            <a href="https://github.com/rizkyfhadill" target="_blank" rel="noopener noreferrer" className="text-[#6366F1] hover:underline font-[550]">rizkyfhadill</a>
            {" "}• Bekasi, Indonesia 🇮🇩 
          </div>
          <div className="flex items-center gap-4">
            <span>🔒 100% browser-side</span>
            <span>•</span>
            <span>⚡️ No upload limits</span>
            <span>•</span>
            <span>🌱 Carbon neutral</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
