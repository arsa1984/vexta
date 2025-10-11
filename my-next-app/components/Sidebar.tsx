// D:\ArsaWebDeveloper\Project\Vexta\my-next-app\components\Sidebar.tsx

'use client';

import { useEffect, useState } from "react";
import { PdfUpload } from './PdfUpload';
import PdfList from './PdfList';
import Link from 'next/link';
import { Home, Wrench, History, User, LogOut, ChevronDown, ChevronUp } from 'lucide-react';
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";

interface Props {
  onSelect?: (filename: string) => void;
}

interface DecodedToken {
  name?: string;
  sub?: string;
  exp?: number;
}

export function Sidebar({ onSelect }: Props) {
  const [toolsOpen, setToolsOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const [mutateFiles, setMutateFiles] = useState<() => void>(() => () => {});
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user_name');
    router.push('/login');
  };

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const decoded: DecodedToken = jwtDecode(token);
        setUserName(decoded.name || null);
      }
    } catch (error) {
      console.error("خطا در دیکد کردن توکن:", error);
    }
  }, []);

  return (
    <aside className="w-80 bg-gray-100 border-r h-screen flex flex-col">
      {/* لوگو */}
      <div className="p-5 border-b">
        <h2 className="text-2xl font-extrabold text-emerald-700">VEXTA</h2>
        {userName && (
          <p className="text-gray-600 text-sm mt-1">
              <span className="font-semibold"> عزیز {userName}  سلام </span>
          </p>
        )}
      </div>

      {/* منو */}
      <nav className="flex-1 p-4 space-y-2 text-gray-600">
        <Link href="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-emerald-50 hover:text-emerald-700 transition">
          <Home size={20} /> خانه
        </Link>

        {/* ابزارها */}
        <div>
          <button
            onClick={() => setToolsOpen(!toolsOpen)}
            className="flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-emerald-300 hover:text-emerald-600 transition"
          >
            <span className="flex items-center gap-2">
              <Wrench size={20} /> ابزارها
            </span>
            {toolsOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {toolsOpen && (
            <div className="ml-8 mt-2 space-y-1 text-sm text-gray-600">
              <Link href="/dashboard/tools/ask" className="block hover:text-emerald-700">سوال از PDF</Link>
              <Link href="/dashboard/tools/pdf-to-image" className="block hover:text-emerald-700">تبدیل به تصویر</Link>
              <Link href="/dashboard/tools/pdf-to-word" className="block hover:text-emerald-700">تبدیل به Word</Link>
              <Link href="/dashboard/tools/translate" className="block hover:text-emerald-700">ترجمه PDF</Link>
              <Link href="/dashboard/tools/summarize" className="block hover:text-emerald-700">خلاصه‌سازی</Link>
            </div>
          )}
        </div>

        <Link href="/dashboard/history" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-emerald-50 hover:text-emerald-600 transition">
          <History size={20} /> تاریخچه
        </Link>

        <Link href="/dashboard/profile" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-emerald-50 hover:text-emerald-600 transition">
          <User size={20} /> حساب کاربری
        </Link>
      </nav>

      {/* آپلود + لیست فایل‌ها */}
      <div className="p-4 border-t space-y-4">
        {/* دکمه آپلود سبز پررنگ */}
        <div className="bg-gray-50 border rounded-lg p-4 shadow-sm">
          <PdfUpload afterUpload={() => mutateFiles()} />
        </div>

        <div className="bg-white rounded-lg p-3 max-h-56 overflow-y-auto shadow-inner">
          <PdfList onMutate={(mutate: () => void) => setMutateFiles(() => mutate)} />
        </div>

        {/* خروج */}
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
        >
          <LogOut size={18} /> خروج
        </button>
      </div>
    </aside>
  );
}
