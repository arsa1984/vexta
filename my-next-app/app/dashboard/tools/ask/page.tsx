"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AskRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/dashboard");
  }, [router]);

  return null; // یا میتونی یه Spinner یا لودینگ بذاری اینجا
}
