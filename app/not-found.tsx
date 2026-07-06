import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="max-w-[700px] mx-auto px-6 py-28 text-center">
      <div className="text-[13px] font-[600] text-[#6366F1] mb-3">404 • cute, right?</div>
      <h1 className="text-[40px] sm:text-[52px] font-[760] tracking-[-0.018em]">Page not found</h1>
      <p className="text-zinc-500 mt-3">That converter escaped. Let’s get you back to the studio.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/"><Button variant="gradient" size="lg">Go home</Button></Link>
        <Link href="/tool/merge-pdf"><Button variant="outline" size="lg">Try Merge PDF</Button></Link>
      </div>
    </div>
  )
}
