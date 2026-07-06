export const metadata = { title: "Privacy — Bantu Convert" };

export default function PrivacyPage(){
  return (
    <div className="max-w-[820px] mx-auto px-5 sm:px-8 py-20">
      <h1 className="text-[38px] font-[750] tracking-[-0.018em] mb-4">Privacy Policy</h1>
      <p className="text-zinc-500">Last updated July 2026</p>
      <div className="prose prose-zinc max-w-none mt-10 space-y-6 text-[15.5px] leading-relaxed">
        <p><strong>Bantu Convert</strong> is privacy-first. We process PDF & Image conversions entirely in your browser. Files never leave your device.</p>
        <p>Optional server optimization (Sharp API) processes files in-memory and deletes them immediately. No logs, no database, no accounts.</p>
        <h3 className="text-[20px] font-[680]">What we collect</h3>
        <p>Nothing personal. Anonymous product analytics only (page views).</p>
        <h3 className="text-[20px] font-[680]">Cookies</h3>
        <p>Only theme preference (next-themes). No tracking cookies.</p>
        <p>Contact: hello@bantuconvert.id — Bandung, Indonesia 🇮🇩</p>
      </div>
    </div>
  )
}
