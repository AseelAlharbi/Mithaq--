"use client";

import { useState } from "react";

const productImages = [
  "/camera.jpg",
  "/dress.png",
  "/sofa.jpeg",
  "/projector.jpeg",
  "/table.jpeg",
];

export default function AddProductPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [selectedImage, setSelectedImage] = useState("");

  const handleAdd = () => {
    if (!name || !price || !selectedImage) {
      alert("جميع الحقول مطلوبة");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      price,
      image: selectedImage,
    };

    const oldProducts = JSON.parse(
      localStorage.getItem("products") || "[]"
    );

    oldProducts.push(newProduct);

    localStorage.setItem(
      "products",
      JSON.stringify(oldProducts)
    );

    alert("تمت إضافة المنتج بنجاح");

    window.location.href = "/profile";
  };

  return (
    <main className="min-h-screen bg-[#F5F9FB] py-10">

      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 shadow">

        <h1 className="text-3xl font-bold text-[#005F7A] mb-8">
          إضافة منتج جديد
        </h1>

        <label className="block mb-2 font-medium">
          اسم المنتج
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-3 rounded-xl mb-6"
          placeholder="مثال: كاميرا Sony A7"
        />

        <label className="block mb-2 font-medium">
          سعر التأجير اليومي
        </label>

        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border p-3 rounded-xl mb-8"
          placeholder="80"
        />

        <label className="block mb-4 font-medium">
          اختر صورة المنتج
        </label>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">

          {productImages.map((image) => (

            <button
              key={image}
              type="button"
              onClick={() => setSelectedImage(image)}
              className={`overflow-hidden rounded-2xl border-4 transition ${
                selectedImage === image
                  ? "border-[#005F7A]"
                  : "border-slate-200"
              }`}
            >

              <img
                src={image}
                alt="Product"
                className="w-full h-40 object-cover"
              />

            </button>

          ))}

        </div>

        {selectedImage && (

          <div className="mb-8">

            <p className="font-medium mb-3">
              الصورة المختارة
            </p>

            <img
              src={selectedImage}
              alt="Selected Product"
              className="w-full h-64 object-cover rounded-2xl border"
            />

          </div>

        )}

        <button
          onClick={handleAdd}
          className="w-full bg-[#005F7A] text-white py-4 rounded-xl font-semibold"
        >
          إضافة المنتج
        </button>

      </div>

    </main>
  );
}