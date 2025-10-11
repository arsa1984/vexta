'use client';

import { useState } from "react";
import { QnABox } from "@/components/QnABox";
import { useFilename } from "@/context/FilenameContext";

export default function DashboardPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const { filename } = useFilename(); // ✅ گرفتن filename از context

  const handleAsk = async () => {
    if (!question.trim() || !filename) {
      setAnswer("سؤال یا نام فایل مشخص نشده است.");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/pdf/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question, filename }) // ✅ فرستادن واقعی filename
      });

      const data = await response.json();
      setAnswer(data.answer || data.detail);
    } catch (error) {
      console.error("خطا:", error);
      setAnswer("خطایی رخ داد.");
    }
  };

  return (
    <QnABox
      question={question}
      answer={answer}
      setQuestion={setQuestion}
      handleAsk={handleAsk}
      clearAnswer={() => setAnswer("")}
      
    />
  );
}
