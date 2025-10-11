import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VEXTA", // 👈 عنوان سایت
  description: "PDF Tools Platform - ابزارهای PDF مثل ترجمه و خلاصه‌سازی",
  icons: {
    icon: "/favicon.ico", // 👈 مسیر فایل favicon در public
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}


