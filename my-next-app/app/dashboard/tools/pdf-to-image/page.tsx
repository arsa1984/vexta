'use client';

import { useFilename } from "@/context/FilenameContext";
import { useState } from "react";

export default function PdfToImagePage() {
  const { filename } = useFilename();
  const [loading, setLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState<number>(1);

  const handleDownloadImage = async () => {
    if (!filename) {
      alert("لطفاً یک فایل PDF انتخاب کنید.");
      return;
    }

    if (pageNumber < 1) {
      alert("❌ شماره صفحه معتبر نیست");
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("❌ شما لاگین نکردید!");
        return;
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/pdf/pdf-to-image/${filename}/${pageNumber}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error("خطا در دریافت تصویر");
      }

      // گرفتن باینری
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      // ساخت لینک دانلود
      const a = document.createElement("a");
      a.href = url;
      a.download = `${filename}_page${pageNumber}.jpg`; // اسم فایل خروجی
      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("❌ خطا در دانلود تصویر");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">📸 تبدیل PDF به تصویر</h2>

      <div className="flex items-center gap-3 mb-4">
        <label className="font-semibold">شماره صفحه:</label>
        <input
          type="number"
          value={pageNumber}
          onChange={(e) => setPageNumber(Number(e.target.value))}
          className="border rounded px-3 py-1 w-24"
          min={1}
        />
      </div>

      <button
        onClick={handleDownloadImage}
        disabled={!filename || loading}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition disabled:opacity-50 w-[300px]"
      >
        {loading ? "⏳ در حال تبدیل..." : `📥 دانلود صفحه ${pageNumber} به JPG`}
      </button>
    </div>
  );
}






















// 'use client';

// import { useState } from 'react';

// export default function PdfToImagePage() {
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [images, setImages] = useState<string[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   // مدیریت انتخاب فایل PDF
//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       setSelectedFile(e.target.files[0]);
//       setImages([]);
//       setError('');
//     }
//   };

//   // ارسال فایل به سرور برای تبدیل
//   const handleConvert = async () => {
//     if (!selectedFile) return;
//     setLoading(true);
//     setError('');
//     setImages([]);

//     const formData = new FormData();
//     formData.append('file', selectedFile);

//     try {
//       const res = await fetch('http://localhost:8000/api/pdf/convert-to-images', {
//         method: 'POST',
//         body: formData,
//       });

//       if (!res.ok) {
//         throw new Error('خطا در تبدیل فایل');
//       }

//       const data = await res.json();

//       // فرض می‌کنیم سرور آدرس تصاویر را به صورت آرایه URL می‌دهد
//       setImages(data.images || []);
//     } catch (err: any) {
//       setError(err.message || 'خطایی رخ داده');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-6 max-w-4xl mx-auto">
//       <h1 className="text-2xl font-bold mb-6">به تصویر pdf تبدیل</h1>

//       <input
//         type="file"
//         accept=".pdf"
//         onChange={handleFileChange}
//         className="mb-4"
//       />

//       <button
//         onClick={handleConvert}
//         disabled={!selectedFile || loading}
//         className="bg-blue-600 text-white py-2 px-4 rounded disabled:opacity-50 hover:bg-blue-700 transition"
//       >
//         {loading ? 'در حال تبدیل...' : 'تبدیل'}
//       </button>

//       {error && <p className="mt-4 text-red-600">{error}</p>}

//       <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
//         {images.map((src, i) => (
//           <img
//             key={i}
//             src={src}
//             alt={`صفحه ${i + 1}`}
//             className="border rounded shadow"
//           />
//         ))}
//       </div>
//     </div>
//   );
// }
