'use client';

import { FilenameProvider } from "@/context/FilenameContext";
import { DashboardContent } from "@/components/DashboardContent";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <FilenameProvider>
      <DashboardContent>{children}</DashboardContent>
    </FilenameProvider>
  );
}





