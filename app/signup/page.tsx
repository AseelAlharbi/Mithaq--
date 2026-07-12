"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [idNumber, setIdNumber] = useState("");

  const handleSignup = async () => {
    try {
      if (!name) {
        setMessage("الاسم مطلوب");
        return;
      }

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await setDoc(
        doc(db, "users", userCredential.user.uid),
        {
          name,
          email,
          photoUrl: "",
          score: 950,
          wallet: 0,
          createdAt: new Date(),
        }
      );

      window.location.href = "/";
    } catch (error: any) {
      setMessage(error.message);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F4F7FA]">

      <div className="bg-white p-8 rounded-3xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold mb-6 text-center">
          إنشاء حساب
        </h1>

    <input
  type="text"
  placeholder="الاسم الكامل"
  value={name}
  onChange={(e) => setName(e.target.value)}
  className="w-full border p-3 rounded-xl mb-4"
/>

<input
  type="text"
  placeholder="رقم الهوية / الإقامة"
  value={idNumber}
  onChange={(e) => setIdNumber(e.target.value)}
  className="w-full border p-3 rounded-xl mb-4"
/>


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
          onClick={handleSignup}
          className="w-full bg-[#005F7A] text-white py-3 rounded-xl font-semibold"
        >
          إنشاء حساب
        </button>

        {message && (
          <p className="mt-4 text-center text-red-600">
            {message}
          </p>
        )}

        <p className="mt-6 text-center text-slate-600">
          لديك حساب بالفعل؟{" "}
          <a
            href="/login"
            className="text-[#005F7A] font-bold"
          >
            سجل دخول
          </a>
        </p>

      </div>

    </main>
  );
}