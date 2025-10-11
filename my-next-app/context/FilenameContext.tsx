// D:\ArsaWebDeveloper\Project\Vexta\my-next-app\context\FilenameContext.tsx
'use client';
import { createContext, useContext, useState, ReactNode } from "react";

type FilenameContextType = {
  filename: string;
  setFilename: (name: string) => void;
};

const FilenameContext = createContext<FilenameContextType | undefined>(undefined);

export function FilenameProvider({ children }: { children: ReactNode }) {
  const [filename, setFilename] = useState("");

  return (
    <FilenameContext.Provider value={{ filename, setFilename }}>
      {children}
    </FilenameContext.Provider>
  );
}

export function useFilename() {
  const context = useContext(FilenameContext);
  if (!context) {
    throw new Error("useFilename must be used within FilenameProvider");
  }
  return context;
}
