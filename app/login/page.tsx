"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      window.location.href = "/";
    } catch (error) {
      setMessage("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F4F7FA]">

      <div className="bg-white p-8 rounded-3xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold mb-6 text-center">
          تسجيل الدخول
        </h1>

        <input
          type="email"
          placeholder="البريد الإلكتروني"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-xl mb-4"
        />

        <input
          type="password"
          placeholder="كلمة المرور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded-xl mb-6"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-[#005F7A] text-white py-3 rounded-xl font-semibold"
        >
          تسجيل الدخول
        </button>

        {message && (
          <p className="mt-4 text-center text-red-600">
            {message}
          </p>
        )}

        <p className="mt-6 text-center text-slate-600">
          ليس لديك حساب؟{" "}
          <a
            href="/signup"
            className="text-[#005F7A] font-bold"
          >
            أنشئ حساب
          </a>
        </p>

      </div>

    </main>
  );
}