import { tools, getTool } from "@/lib/tools";
import { notFound } from "next/navigation";
import ToolClient from "./tool-client";

export function generateStaticParams() {
  return tools.map(t => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};
  return {
    title: `${tool.title} — Bantu Convert`,
    description: tool.description,
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return notFound();
  const { icon, ...serializableTool } = tool;
  return <ToolClient tool={serializableTool} />;
}
