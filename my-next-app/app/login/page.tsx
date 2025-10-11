// D:\ArsaWebDeveloper\Project\Vexta\my-next-app\app\login\page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("🔹 دکمه ورود کلیک شد");
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      console.log("📡 status:", res.status);

      let data;
      try {
        data = await res.json();
        console.log("📨 response:", data);
      } catch {
        throw new Error('پاسخ غیرقابل خواندن از سرور');
      }

      if (res.status === 403) {
        // 🚨 کاربر ثبت‌نام کرده ولی ایمیل تایید نشده
        setShowOtp(true);
        setError("ایمیل تایید نشده، لطفاً کد ارسال‌شده را وارد کنید.");
        return;
      }

      if (!res.ok) {
        throw new Error(data?.detail || 'خطایی در ورود رخ داده است');
      }

      if (data?.access_token) {
        localStorage.setItem('token', data.access_token);
        document.cookie = `token=${data.access_token}; Path=/; Max-Age=86400; SameSite=Lax`;
        console.log('توکن ذخیره شد:', data.access_token);

        window.location.href = "/dashboard";
      } else {
        throw new Error('توکن از سرور دریافت نشد');
      }
    } catch (err: any) {
      console.error('خطا در ورود:', err);
      setError(err.message || 'خطای ناشناخته رخ داد');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.detail || 'کد وارد شده نادرست است');
      }

      alert("✅ ایمیل تایید شد، حالا دوباره وارد شوید.");
      setShowOtp(false);
    } catch (err: any) {
      console.error('خطا در تایید کد:', err);
      setError(err.message || 'خطای ناشناخته در تایید کد');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">ورود</h2>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        {!showOtp ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block mb-1">ایمیل</label>
              <input
                type="email"
                className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block mb-1">رمز عبور</label>
              <input
                type="password"
                className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? '...' : 'ورود'}
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <label className="block mb-1">کد تایید</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <button
              onClick={handleVerifyOtp}
              className="w-full bg-green-600 text-white py-2 rounded-xl hover:bg-green-700 transition"
            >
              تایید کد
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
