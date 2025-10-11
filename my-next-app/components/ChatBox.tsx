//D:\arsa\project\Vexta\my-next-app\components\ChatBox.tsx

'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ChatBox() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // برای اتوماتیک اسکرول کردن به پایین وقتی پیام جدید اضافه میشه
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages(prev => [...prev, "🙋‍♂️: " + userMessage]);
    setInput("");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/chat/ask", {

        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          filename: "sample.pdf",  // اگر در آینده داینامیک کردی اینجا بفرست
          question: userMessage,
        }),
      });

      if (!res.ok) {
        throw new Error("مشکل در پاسخ سرور");
      }

      const data = await res.json();

      setMessages(prev => [...prev, "🤖: " + (data.answer || "پاسخی دریافت نشد.")]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, "❌ خطا در ارتباط با سرور"]);
    }
  };

  return (
    <Card className="w-full h-full flex flex-col">
      <CardContent className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((msg, index) => (
          <div key={index} className="bg-gray-100 p-2 rounded">
            {msg}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </CardContent>
      <div className="p-4 flex gap-2 border-t">
        <Input
          placeholder="پیامتو بنویس..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <Button onClick={handleSend}>ارسال</Button>
      </div>
    </Card>
  );
}

