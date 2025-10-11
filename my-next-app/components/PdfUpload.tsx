// D:\ArsaWebDeveloper\Project\Vexta\my-next-app\components\PdfUpload.tsx

"use client";

import { useRef, useState } from "react";

export function PdfUpload({ afterUpload }: { afterUpload?: (filename?: string) => void }) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file.name); // 📌 نمایش نام فایل انتخاب شده

    const token = localStorage.getItem("token");
    if (!token) {
      alert("❌ ابتدا وارد شوید");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pdf/upload`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    if (res.ok) {
      alert("✅ فایل با موفقیت آپلود شد");
      afterUpload?.(file.name); // ← نام فایل جدید هم پاس داده میشه
    } else {
      const errText = await res.text();
      alert("❌ خطا در آپلود: " + errText);
    }
  };

  return (
    <div className="space-y-2">
      {/* input مخفی */}
      <input
        type="file"
        accept="application/pdf"
        ref={inputRef}
        className="hidden"
        onChange={handleUpload}
      />

      {/* دکمه کاستوم */}
      <button
        onClick={() => inputRef.current?.click()}
        className="w-full px-4 py-2 bg-lime-400 text-white text-sm rounded-lg shadow hover:bg-emerald-600 transition"
      >
        📤 آپلود PDF
      </button>

      {/* نمایش نام فایل انتخاب‌شده */}
      {selectedFile && (
        <p className="text-xs text-gray-600 truncate">
          فایل انتخابی: <span className="font-semibold">{selectedFile}</span>
        </p>
      )}
    </div>
  );
}
