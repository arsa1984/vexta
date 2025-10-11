// D:\ArsaWebDeveloper\Project\Vexta\my-next-app\app\dashboard\tools\pdf-to-word\page.tsx

"use client";

import { useFilename } from "@/context/FilenameContext";
import { useState } from "react";

export default function ExtractTextPage() {
  const { filename } = useFilename();
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleExtract = async () => {
    if (!filename) {
      alert("لطفاً ابتدا یک فایل PDF انتخاب کنید.");
      return;
    }
    
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      alert("ابتدا وارد شوید");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/pdf/pdf-to-word/${filename}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        const t = await res.text();
        throw new Error(t || "خطا در تبدیل به Word");
      }

      // دریافت باینری و دانلود فایل Word
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${filename.replace(/\.pdf$/i, "")}.docx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      // اگر می‌خواستی متن استخراج‌شده رو هم نشون بدی (نه فقط Word):
      // const textData = await res.text();
      // setText(textData);

    } catch (err) {
      console.error(err);
      alert("❌ خطا در تبدیل یا دانلود فایل");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">📝 PDF استخراج متن از</h2>

      <button
        onClick={handleExtract}
        disabled={!filename || loading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50 w-[300px]"
      >
        {loading ? "در حال تبدیل..." : "📥 دانلود Word"}
      </button>

      {text && (
        <>
          <h3 className="mt-6 font-semibold text-gray-700">📄 متن استخراج‌شده:</h3>
          <div className="bg-white p-4 border rounded max-h-[400px] overflow-y-auto whitespace-pre-wrap text-sm mt-2">
            {text}
          </div>
        </>
      )}
    </div>
  );
}
