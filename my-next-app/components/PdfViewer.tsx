// 'use client';

import { useEffect, useState } from 'react';

interface Props {
  filename: string;
}

export function PdfViewer({ filename }: Props) {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!filename) return;

    const fetchPdf = async () => {
      setLoading(true);
      setError(null);

      try {
        const token = localStorage.getItem('token'); // گرفتن توکن از localStorage
        if (!token) {
          setError('شما وارد سیستم نشده‌اید.');
          setLoading(false);
          return;
        }

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pdf/view/${filename}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          const errText = await res.text();
          throw new Error(errText || 'خطا در دریافت PDF');
        }

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        setPdfUrl(url);
      } catch (err: any) {
        console.error(err);
        setError(err.message || 'مشکلی پیش آمد');
      } finally {
        setLoading(false);
      }
    };

    fetchPdf();

    // پاک کردن URL blob هنگام unmount یا تغییر فایل
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [filename]);

  if (!filename) {
    return <p className="text-gray-500">فایلی انتخاب نشده است.</p>;
  }

  if (loading) {
    return <p className="text-gray-500">در حال بارگذاری...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div className="flex-1 flex items-center justify-center bg-white p-4">
      {pdfUrl ? (
        <iframe
          src={pdfUrl}
          className="w-full h-[90vh] rounded shadow-md"
        />
      ) : (
        <p className="text-gray-500">PDF در دسترس نیست.</p>
      )}
    </div>
  );
}
