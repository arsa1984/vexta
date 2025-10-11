// D:\ArsaWebDeveloper\Project\Vexta\my-next-app\my-banner.tsx
"use client"; 
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
      
      {/* عنوان */}
      <motion.h1
        initial={{ opacity: 0, y: 50 }}            // قبل از ورود
        whileInView={{ opacity: 1, y: 0 }}         // وقتی توی دید اومد
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}                  // فقط یه بار اجرا بشه
        className="text-5xl font-extrabold text-gray-800 mb-6"
      >
        به دنیای PDF خوش اومدی
      </motion.h1>

      {/* زیرعنوان */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
        className="text-lg text-gray-600 max-w-xl text-center"
      >
        این یه نمونه بنر ساده‌ست که با اسکرول، انیمیشن می‌گیره 🎉
      </motion.p>

      {/* SVG موج */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        viewport={{ once: true }}
        className="absolute bottom-0 w-full"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#3b82f6"
            fillOpacity="1"
            d="M0,128L48,128C96,128,192,128,288,160C384,192,480,256,576,256C672,256,768,192,864,149.3C960,107,1056,85,1152,96C1248,107,1344,149,1392,170.7L1440,192L1440,320L0,320Z"
          ></path>
        </svg>
      </motion.div>
    </section>
  );
}
