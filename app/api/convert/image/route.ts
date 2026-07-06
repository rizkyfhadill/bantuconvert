import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;
    const format = (form.get("format") as string) || "webp";
    const quality = parseInt((form.get("quality") as string) || "82", 10);
    const width = form.get("width") ? parseInt(form.get("width") as string, 10) : undefined;

    if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

    const buf = Buffer.from(await file.arrayBuffer());
    let s = sharp(buf, { failOn: "none" }).rotate();
    if (width) s = s.resize({ width, withoutEnlargement: true });

    let out: Buffer;
    let mime = "image/webp";

    if (format === "png") { out = await s.png({ compressionLevel: 9 }).toBuffer(); mime="image/png"; }
    else if (format === "jpeg" || format === "jpg") { out = await s.jpeg({ quality, mozjpeg: true }).toBuffer(); mime="image/jpeg"; }
    else { out = await s.webp({ quality }).toBuffer(); mime="image/webp"; }

    return new NextResponse(out as any, {
      headers: {
        "Content-Type": mime,
        "Content-Disposition": `attachment; filename="bantu-convert.${format === "jpeg" ? "jpg": format}"`,
        "Cache-Control": "no-store"
      }
    });
  } catch (e:any) {
    return NextResponse.json({ error: e.message || "convert failed" }, { status: 500 });
  }
}
