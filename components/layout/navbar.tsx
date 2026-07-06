"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import { tools } from "@/lib/tools";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState<"EN" | "ID">("EN");

  const results = query
    ? tools.filter(t => t.title.toLowerCase().includes(query.toLowerCase()) || t.description.toLowerCase().includes(query.toLowerCase())).slice(0, 6)
    : [];

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="absolute inset-0 border-b border-zinc-200/60 glass-strong" />
      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="h-[72px] flex items-center justify-between gap-4">
         {/* Logo */}
<Link href="/" className="flex items-center gap-3">
  <Image
    src="/logo.png"
    alt="Bantu Convert"
    width={40}
    height={40}
    priority
    className="w-10 h-10 shrink-0"
  />

  <div className="leading-tight">
    <div className="text-[17px] font-[700] tracking-[-0.015em] text-zinc-900 dark:text-white">
      Bantu Convert
    </div>
    <div className="text-[11px] text-zinc-500 dark:text-zinc-400 -mt-0.5 font-[500]">
      Bantuin kamu convert file
    </div>
  </div>
</Link>

          {/* Search - desktop */}
          <div className="hidden lg:flex items-center flex-1 max-w-[420px] mx-6 relative">
            <Search className="absolute left-3.5 w-4 h-4 text-zinc-400" />
            <Input
              placeholder={lang === "EN" ? "Search 20+ tools…  try “merge pdf”" : "Cari 20+ tools… coba “merge pdf”"}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSearchOpen(!!e.target.value); }}
              onFocus={() => query && setSearchOpen(true)}
              onBlur={() => setTimeout(()=>setSearchOpen(false), 180)}
              className="pl-10 h-11 rounded-2xl bg-zinc-50/80"
            />
            <AnimatePresence>
              {searchOpen && results.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="absolute top-[52px] left-0 right-0 glass-strong rounded-[20px] soft-shadow p-2"
                >
                  {results.map(r => (
                    <Link
                      key={r.slug}
                      href={`/tool/${r.slug}`}
                      className="flex items-center gap-3 px-3 py-[10px] rounded-[14px] hover:bg-zinc-100 transition"
                    >
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${r.color}12`}}>
                        <r.icon size={16} style={{color: r.color}} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-[600]">{r.title}</div>
                        <div className="text-[12px] text-zinc-500 truncate">{r.description}</div>
                      </div>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setLang(lang === "EN" ? "ID" : "EN")}
              className="hidden sm:flex items-center gap-1.5 text-[13px] font-[550] text-zinc-600 px-3 h-9 rounded-xl hover:bg-zinc-100 transition"
            >
              <Globe size={15} />
              {lang}
            </button>

           

            <div className="hidden sm:block">
              <Button variant="premium" size="sm">
                All Tools
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden rounded-xl"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={18}/> : <Menu size={18}/>}
            </Button>
          </div>
        </div>
      </div>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t border-zinc-200/70 glass-strong overflow-hidden"
          >
            <div className="px-5 py-5 space-y-3 max-w-[1200px] mx-auto">
              <div className="relative">
                <Search className="absolute left-3.5 top-[13px] w-4 h-4 text-zinc-400" />
                <Input
                  placeholder="Search tools…"
                  value={query}
                  onChange={e=>setQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              {query && results.map(r => (
                <Link key={r.slug} onClick={()=>setOpen(false)} href={`/tool/${r.slug}`} className="block text-[14px] px-2 py-1.5">{r.title}</Link>
              ))}
              <div className="flex gap-6 text-[14px] pt-2 text-zinc-600">
                <Link href="#tools">Tools</Link>
                <Link href="#faq">FAQ</Link>
                <Link href="/privacy">Privacy</Link>
                <button onClick={() => setLang(lang === "EN" ? "ID" : "EN")}>{lang === "EN" ? "ID / EN" : "EN / ID"}</button>
              </div>
              <a href="https://github.com/rizkyfhadill" target="_blank" className="text-[12.5px] text-[#6366F1] font-[550]">github.com/rizkyfhadill →</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

