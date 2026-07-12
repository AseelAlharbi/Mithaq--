"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [products, setProducts] = useState<any[]>([]);

const [userName, setUserName] = useState("محمد أحمد");
const [editing, setEditing] = useState(false);
 useEffect(() => {
  const savedProducts = JSON.parse(
    localStorage.getItem("products") || "[]"
  );

  setProducts(savedProducts);

  const savedName = localStorage.getItem("userName");

  if (savedName) {
    setUserName(savedName);
  }
}, []);

  return (
    <main className="min-h-screen bg-[#F5F9FB] py-10">

      <div className="max-w-6xl mx-auto px-6">

        <div className="bg-white rounded-3xl p-8 shadow">

          <div className="flex flex-col md:flex-row gap-8 items-center">

            <div className="w-36 h-36 rounded-full bg-slate-200 flex items-center justify-center">
              صورة المالك
            </div>

            <div>
<div className="flex items-center gap-3">

  {editing ? (

    <>
      <input
        type="text"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        className="border rounded-lg px-3 py-2"
      />

      <button
        onClick={() => {
          localStorage.setItem("userName", userName);
          setEditing(false);
        }}
        className="bg-[#005F7A] text-white px-4 py-2 rounded-lg"
      >
        حفظ
      </button>
    </>

  ) : (

    <>
      <h1 className="text-4xl font-bold">
        {userName}
      </h1>

      <button
        onClick={() => setEditing(true)}
        className="text-[#005F7A] border px-3 py-1 rounded-lg"
      >
        تعديل
      </button>
    </>

  )}

</div>

              <p className="text-gray-500 mt-2">
                يرد عادة خلال ساعتين
              </p>

              <div className="flex gap-3 mt-4">

                <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">
                  موثوق
                </span>

                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
                  مالك نشط
                </span>

              </div>

            </div>

          </div>

        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="bg-white p-6 rounded-3xl shadow">

            <h3 className="text-gray-500">
              عدد التأجيرات
            </h3>

            <p className="text-4xl font-bold mt-3">
              152
            </p>

          </div>

          <div className="bg-white p-6 rounded-3xl shadow">

            <h3 className="text-gray-500">
              نسبة قبول الطلبات
            </h3>

            <p className="text-4xl font-bold mt-3">
              97%
            </p>

          </div>

          <div className="bg-white p-6 rounded-3xl shadow">

            <h3 className="text-gray-500">
              متوسط التقييم
            </h3>

            <p className="text-4xl font-bold mt-3">
              4.9
            </p>

          </div>

        </div>

        <div className="bg-white p-8 rounded-3xl shadow mt-8">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              المنتجات المملوكة
            </h2>

            <a
              href="/add-product"
              className="w-12 h-12 rounded-xl bg-[#005F7A] text-white text-3xl flex items-center justify-center"
            >
              +
            </a>

          </div>

          {products.length === 0 ? (

            <div className="text-center py-12 text-gray-500">
              لا توجد منتجات مضافة بعد
            </div>

          ) : (

            <div className="grid md:grid-cols-3 gap-5">

              {products.map((product) => (

                <div
                  key={product.id}
                  className="border rounded-2xl overflow-hidden bg-white"
                >

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-4">

                    <h3 className="font-bold">
                      {product.name}
                    </h3>

                    <p className="text-gray-500 mt-2">
                      {product.price} ريال / يوم
                    </p>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </main>
  );
}