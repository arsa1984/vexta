// D:\ArsaWebDeveloper\Project\Vexta\my-next-app\components\PdfList.tsx
"use client";

import React, { useState, useEffect } from "react";
import { getToken } from "./auth";
import { useFilename } from "@/context/FilenameContext";
import { FileText, Trash2 } from "lucide-react";

export default function PdfList({ onMutate }: { onMutate: (mutate: () => void) => void }) {
  const [pdfFiles, setPdfFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const { setFilename } = useFilename();

  const fetchFiles = async () => {
    setLoading(true);
    setErrMsg("");

    try {
      const token = getToken();
      if (!token) {
        setErrMsg("توکن پیدا نشد. لطفاً دوباره وارد شوید.");
        setPdfFiles([]);
        return;
      }

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pdf/files`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      let data: any = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (!res.ok) {
        console.error("❌ دریافت لیست فایل‌ها ناموفق:", res.status, data);
        setErrMsg(
          typeof data?.detail === "string"
            ? data.detail
            : `خطا در دریافت فایل‌ها (کد ${res.status})`
        );
        setPdfFiles([]);
        return;
      }

      const list: string[] = Array.isArray(data)
        ? data
        : Array.isArray(data?.files)
        ? data.files
        : [];

      setPdfFiles(list);
    } catch (e) {
      console.error("⚠️ خطا در fetchFiles:", e);
      setErrMsg("خطای شبکه در دریافت لیست PDF");
      setPdfFiles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
    onMutate(fetchFiles);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (filename: string) => {
    if (!confirm(`آیا مطمئنی میخوای ${filename} رو حذف کنی؟`)) return;

    try {
      const token = getToken();
      if (!token) {
        alert("توکن پیدا نشد. لطفاً دوباره وارد شوید.");
        return;
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/pdf/${filename}`,
        { method: "DELETE", headers: { Authorization: `Bearer ${token}` } }
      );

      let data: any = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (!res.ok) {
        alert(`خطا در حذف: ${data?.detail || `کد وضعیت ${res.status}`}`);
        return;
      }

      setPdfFiles((prev) => prev.filter((f) => f !== filename));
      alert("فایل و داده‌های مرتبط حذف شدند");
    } catch (e) {
      console.error("⚠️ خطا در حذف فایل:", e);
      alert("خطای شبکه در حذف فایل");
    }
  };

  return (
    <div>
      {loading && <div className="text-gray-500 mb-2">در حال بارگذاری لیست فایل‌ها…</div>}
      {errMsg && <div className="text-red-600 mb-2">{errMsg}</div>}

      <ul className="space-y-2">
        {Array.isArray(pdfFiles) && pdfFiles.length > 0 ? (
          pdfFiles.map((file) => (
            <li
              key={file}
              className="flex items-center justify-between bg-white px-3 py-2 rounded-lg shadow-sm border hover:bg-blue-50 transition cursor-pointer"
            >
              <div
                className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
                onClick={() => setFilename(file)}
              >
                <FileText size={18} className="text-blue-500" />
                <span className="truncate max-w-[150px]">{file}</span>
              </div>

              <button
                onClick={() => handleDelete(file)}
                className="text-red-500 hover:text-red-700 transition"
              >
                <Trash2 size={18} />
              </button>
            </li>
          ))
        ) : (
          !loading &&
          !errMsg && <li className="text-gray-500">فایلی برای نمایش موجود نیست.</li>
        )}
      </ul>
    </div>
  );
}
