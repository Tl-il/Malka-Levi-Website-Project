import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { checkRateLimit } from "@/lib/rate-limit";

const MAX_BYTES = 10 * 1024 * 1024; // 10MB

function detectMagicType(buf: Uint8Array): "png" | "jpeg" | "pdf" | "svg" | null {
  // PNG: 89 50 4E 47
  if (buf.length >= 4 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return "png";
  }
  // JPEG: FF D8 FF
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "jpeg";
  }
  // PDF: %PDF
  if (buf.length >= 4 && buf[0] === 0x25 && buf[1] === 0x50 && buf[2] === 0x44 && buf[3] === 0x46) {
    return "pdf";
  }
  // SVG: text starting with <svg or <?xml containing <svg
  const head = new TextDecoder("utf-8", { fatal: false }).decode(buf.slice(0, 512)).trimStart();
  if (head.startsWith("<svg") || (head.startsWith("<?xml") && head.includes("<svg"))) {
    return "svg";
  }
  return null;
}

function sanitizeSvg(raw: string): string {
  return raw
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = checkRateLimit(ip, 5, 10 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json({ error: "יותר מדי בקשות. נסו שוב בעוד מספר דקות." }, { status: 429 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "לא נבחר קובץ תקין." }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "גודל הקובץ חורג מ-10MB." }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    let bytes: Uint8Array<ArrayBuffer> = new Uint8Array(arrayBuffer);
    const detected = detectMagicType(bytes);

    if (!detected) {
      return NextResponse.json(
        { error: "סוג הקובץ אינו נתמך. יש להעלות PNG, JPG, PDF או SVG תקין." },
        { status: 400 }
      );
    }

    if (detected === "svg") {
      const cleanSvg = sanitizeSvg(new TextDecoder("utf-8").decode(bytes));
      const encoded = new TextEncoder().encode(cleanSvg);
      bytes = new Uint8Array(encoded.buffer.slice(0)) as Uint8Array<ArrayBuffer>;
    }

    const filePath = `logos/${randomUUID()}.${detected}`;

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const { createAdminClient } = await import("@/lib/supabase/admin");
      const supabase = createAdminClient();
      const mimeMap = {
        png: "image/png",
        jpeg: "image/jpeg",
        pdf: "application/pdf",
        svg: "image/svg+xml",
      };
      const { error } = await supabase.storage
        .from("customer-logos")
        .upload(filePath, bytes, { contentType: mimeMap[detected], upsert: false });

      if (error) {
        return NextResponse.json({ error: "שגיאה בשמירת הקובץ." }, { status: 500 });
      }
    }

    return NextResponse.json({ ok: true, path: filePath });
  } catch {
    return NextResponse.json({ error: "שגיאה בעיבוד הקובץ." }, { status: 500 });
  }
}
