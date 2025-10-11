// D:\ArsaWebDeveloper\Project\Vexta\my-next-app\components\DashboardContent.tsx

"use client";

import { Sidebar } from "@/components/Sidebar";
import { PdfViewer } from "@/components/PdfViewer";
import { useFilename } from "@/context/FilenameContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function DashboardContent({ children }: { children: React.ReactNode }) {
  const { filename, setFilename } = useFilename();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.replace("/login");
        return;
      }

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          console.warn("❌ توکن معتبر نیست → هدایت به لاگین");
          localStorage.removeItem("token");
          router.replace("/login");
        } else {
          console.log("✅ کاربر معتبر تایید شد");
        }
      } catch (err) {
        console.error("⚠️ خطا در بررسی اعتبار توکن:", err);
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  // ✨ حالت لودینگ قشنگ‌تر
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500"></div>
        <span className="ml-3 text-gray-600 text-lg">در حال بارگذاری...</span>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* ستون چپ - سایدبار */}
      <div className="border-r bg-white shadow-md">
        <Sidebar onSelect={(name) => setFilename(name)} />
      </div>

      {/* ستون وسط - نمایش PDF */}
      <div className="flex-1 overflow-y-auto p-6 bg-white">
        {filename ? (
          <PdfViewer filename={filename} />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <div className="text-5xl mb-4">📄</div>
            <p className="text-lg">لطفاً یک فایل PDF انتخاب کنید</p>
          </div>
        )}
      </div>

      {/* ستون راست - ابزارها */}
      <div className="w-[550px] bg-gray-50 border-l shadow-inner p-6 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
