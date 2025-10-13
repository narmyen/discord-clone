// components/file-upload.tsx
'use client'

import { FileIcon, X } from "lucide-react";
import Image from "next/image";
import { UploadDropzone } from "@/lib/uploadthing";
import { useState } from "react";

interface FileUploadProps {
  onChange: (url: string) => void;
  value: string;
  endpoint: "messageFile" | "serverImage";
}

const FileUpload = ({ onChange, value, endpoint }: FileUploadProps) => {
  // เก็บเมทาดาต้าไว้สำหรับ “แสดงผล” ให้ถูกประเภท
  const [meta, setMeta] = useState<{ name?: string; type?: string } | null>(null);

  const isPdf =
    (meta?.type === "application/pdf") ||
    (meta?.name?.toLowerCase().endsWith(".pdf"));

  if (value && !isPdf) {
    return (
      <div className="relative w-32 h-32">
        <Image
          fill
          src={value}
          alt={meta?.name || "Upload"}
          className="rounded-full object-cover shadow"
          onError={() => onChange("")}
        />
        <button
          onClick={() => { onChange(""); setMeta(null); }}
          className="bg-rose-500 hover:bg-rose-600 text-white p-1 rounded-full absolute top-0 right-0 shadow-sm"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  if (value && isPdf) {
    return (
      <div className="relative flex items-center p-2 mt-2 rounded-md bg-background/10">
        <FileIcon className="h-10 w-10 fill-indigo-200 stroke-indigo-400" />
        <a href={value} target="_blank" rel="noopener noreferrer"
           className="ml-2 text-sm text-indigo-500 hover:underline break-all">
          {meta?.name || value}
        </a>
        <button
          onClick={() => { onChange(""); setMeta(null); }}
          className="bg-rose-500 hover:bg-rose-600 text-white p-1 rounded-full absolute -top-2 -right-2 shadow-sm"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <UploadDropzone
      endpoint={endpoint}
      onClientUploadComplete={(res) => {
        const f = res?.[0];
        if (!f) return;

        // บางเวอร์ชันเป็น url, บางตัวอย่างเก่าเป็น fileUrl
        const url  = (f as any).url ?? (f as any).fileUrl ?? "";
        const name = f.name;
        const type = f.serverData?.type || f.type; 

        setMeta({ name, type });
        onChange(url);
      }}
      onUploadError={(error: Error) => {
        console.error("UPLOAD ERROR:", error);
      }}
    />
  );
};

export default FileUpload;
