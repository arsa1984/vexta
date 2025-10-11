// D:\ArsaWebDeveloper\Project\Vexta\my-next-app\app\dashboard\tools\summarize\page.tsx
"use client";

import { useState } from "react";
import { getToken } from "@/components/auth";
import { useFilename } from "@/context/FilenameContext";

export default function SummarizePage() {
  const { filename } = useFilename(); // فایل انتخابی کاربر
  const [lines, setLines] = useState<number>(0);
  const [mode, setMode] = useState<string>("paragraph");
  const [summary, setSummary] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const handleSummarize = async () => {
    if (!filename) {
      setError("❌ لطفاً یک فایل PDF انتخاب کنید");
      return;
    }

    setLoading(true);
    setError("");
    setSummary("");

    try {
      const token = getToken();
      if (!token) {
        setError("❌ ابتدا وارد شوید");
        setLoading(false);
        return;
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/pdf/summarize/${filename}?lines=${lines}&mode=${mode}&lang=fa`,
        {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || "خطا در دریافت خلاصه");

      setSummary(data.summary);
    } catch (err: any) {
      setError(err.message || "⚠️ خطا در ارتباط با سرور");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-bold text-gray-700">📝 ابزار خلاصه‌سازی PDF</h1>

      {!filename && (
        <div className="text-gray-500">
          📄 لطفاً از ستون سمت چپ یک فایل PDF انتخاب کنید.
        </div>
      )}

      {filename && (
        <>
          <div className="space-y-2">
            <label className="block text-gray-600 text-sm">
              تعداد خطوط (اگر ۰ باشد → بر اساس حالت خلاصه‌سازی انتخابی عمل می‌شود)
            </label>
            <input
              type="number"
              min={0}
              value={lines}
              onChange={(e) => setLines(Number(e.target.value))}
              className="w-full border p-2 rounded-lg text-gray-700"
              placeholder="مثلاً 10"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-gray-600 text-sm">
              حالت خلاصه‌سازی
            </label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="w-full border p-2 rounded-lg text-gray-700"
            >
              <option value="paragraph">یک پاراگراف</option>
              <option value="short">خیلی کوتاه (چند جمله)</option>
            </select>
          </div>

          <button
            onClick={handleSummarize}
            disabled={loading}
            className="px-4 py-2 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition"
          >
            {loading ? "⏳ در حال خلاصه‌سازی..." : "خلاصه کن"}
          </button>
        </>
      )}

      {error && <div className="text-red-600">{error}</div>}

      {summary && (
        <div className="p-4 bg-gray-50 border rounded-lg whitespace-pre-line">
          <strong>📄 خلاصه:</strong>
          <p className="mt-2 text-gray-700">{summary}</p>
        </div>
      )}
    </div>
  );
}
