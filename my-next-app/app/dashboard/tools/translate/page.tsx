"use client";

import { useState } from "react";
import { useFilename } from "@/context/FilenameContext";
import jsPDF from "jspdf";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

(pdfMake as any).vfs = pdfFonts && (pdfFonts as any).pdfMake?.vfs;

export default function TranslatePage() {
  const { filename } = useFilename();
  const [lang, setLang] = useState("fa");
  const [loading, setLoading] = useState(false);
  const [translatedText, setTranslatedText] = useState("");

  // 📌 فقط ترجمه متن و نمایش در UI
  const handleTranslate = async () => {
    if (!filename) {
      alert("لطفاً یک فایل انتخاب کنید");
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`/api/pdf/translate-text/${filename}?lang=${lang}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("خطا در ترجمه فایل");

      const data = await res.json();
      setTranslatedText(data.translated_text);
    } catch (err) {
      console.error(err);
      alert("ترجمه انجام نشد!");
    } finally {
      setLoading(false);
    }
  };

  // 📌 دانلود Word از بک‌اند
  const handleDownloadWord = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch(`/api/pdf/translate/${filename}?lang=${lang}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}_translated.docx`;
    a.click();
  };

  // 📌 دانلود TXT از فرانت
  const handleDownloadTxt = () => {
    const blob = new Blob([translatedText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}_translated.txt`;
    a.click();
  };

  // 📌 دانلود PDF با pdfmake (فعلاً با Roboto)
  const handleDownloadPdf = () => {
    if (!translatedText) {
      alert("هیچ ترجمه‌ای موجود نیست");
      return;
    }

    const docDefinition = {
      content: [
        { text: translatedText, alignment: "right" }
      ],
      defaultStyle: {
        font: "Roboto",
      },
    };

    (pdfMake as any).createPdf(docDefinition).download(`${filename}_translated.pdf`);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Translate PDF</h1>
      <p className="mb-2">📂 فایل انتخاب شده: <b>{filename || "هیچ فایلی انتخاب نشده"}</b></p>

      {/* انتخاب زبان */}
      <div className="mb-4">
        <label className="mr-2">زبان مقصد:</label>
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="fa">فارسی</option>
          <option value="en">انگلیسی</option>
          <option value="de">آلمانی</option>
        </select>
      </div>

      {/* دکمه‌ها */}
      <div className="flex gap-4 mb-4">
        <button
          onClick={handleTranslate}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {loading ? "⏳ در حال ترجمه..." : "ترجمه متن"}
        </button>

        <button
          onClick={handleDownloadWord}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          دانلود Word
        </button>

        <button
          onClick={handleDownloadTxt}
          disabled={!translatedText}
          className="bg-yellow-600 text-white px-4 py-2 rounded"
        >
          دانلود TXT
        </button>

        <button
          onClick={handleDownloadPdf}
          disabled={!translatedText}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          دانلود PDF
        </button>
      </div>

      {/* نمایش متن ترجمه */}
      {translatedText && (
        <div className="border p-4 rounded bg-gray-50 max-h-96 overflow-y-auto">
          <h2 className="font-bold mb-2">📄 متن ترجمه شده:</h2>
          <pre className="whitespace-pre-wrap">{translatedText}</pre>
        </div>
      )}
    </div>
  );
}
