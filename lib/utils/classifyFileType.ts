// lib/utils/classifyFile.ts
export type FileKind = "image" | "pdf" | "other";

export function classifyFile(opts: {
    url?: string | null;
    fileType?: string | null;
    fileName?: string | null;
}): FileKind {
    const { url = "", fileType = "", fileName = "" } = opts;

    // 1) เช็คจาก MIME ก่อน (น่าเชื่อถือสุด)
    if (fileType?.startsWith("image/")) return "image";
    if (fileType === "application/pdf") return "pdf";

    // 2) เช็คจากชื่อไฟล์ (ถ้ามี)
    const name = fileName?.toLowerCase();
    if (/\.(avif|webp|png|jpe?g|gif|bmp|svg)$/.test(name || "")) return "image";
    if (name?.endsWith(".pdf")) return "pdf";

    // 3) เช็คจาก URL path (ตัด query ออกก่อน)
    try {
        const u = new URL(url || "");
        const path = u.pathname.toLowerCase();
        if (/\.(avif|webp|png|jpe?g|gif|bmp|svg)$/.test(path)) return "image";
        if (path.endsWith(".pdf")) return "pdf";
    } catch {}

    return "other";
}
