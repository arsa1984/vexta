// D:\ArsaWebDeveloper\Project\Vexta\my-next-app\app\register\page.tsx

"use client";

import { useState } from "react";
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const [name, setname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:8000/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, name }),
      });

      if (res.ok) {
        setMessage("ثبت‌نام با موفقیت انجام شد! حالا می‌توانید وارد شوید.");
        setname("");
        setEmail("");
        setPassword("");
        router.push('/login');
      } else {
        const data = await res.json();
        setMessage(data.detail || "خطایی در ثبت‌نام رخ داد.");
      }
    } catch (error) {
      setMessage("خطای شبکه، دوباره تلاش کنید.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow-md w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">ثبت‌نام</h1>

        <label className="block mb-2">
          نام کاربری
          <input
            type="text"
            required
            className="mt-1 block w-full border rounded px-3 py-2"
            value={name}
            onChange={(e) => setname(e.target.value)}
          />
        </label>

        <label className="block mb-2">
          ایمیل
          <input
            type="email"
            required
            className="mt-1 block w-full border rounded px-3 py-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="block mb-4">
          رمز عبور
          <input
            type="password"
            required
            className="mt-1 block w-full border rounded px-3 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        {message && (
          <p className="mb-4 text-center text-red-600">{message}</p>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
        >
          ثبت‌نام
        </button>
      </form>
    </div>
  );
}
