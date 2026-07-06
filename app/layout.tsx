import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bantu Convert - Beautiful online file converter",
  description: "Premium, fast, private file converter. PDF, Image, Word, Excel, PowerPoint. Inspired by iLovePDF, Canva, Linear. No signup. Built by Rizky Fadillah.",
  metadataBase: new URL("https://github.com/rizkyfhadill"),
  authors: [{ name: "Rizky Fadillah", url: "https://github.com/rizkyfhadill" }],
  creator: "Rizky Fadillah",
  openGraph: {
    title: "Bantu Convert - Beautiful online file converter",
    description: "Convert files beautifully fast. 20+ premium tools, 100% browser-side.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bantu Convert",
    description: "Beautiful online file converter"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#FAFAFC] text-zinc-900 font-sans`}
      >
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster richColors position="top-center" closeButton />
      </body>
    </html>
  );
}
