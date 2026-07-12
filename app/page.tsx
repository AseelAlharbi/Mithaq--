"use client";

import { useMemo, useState } from "react";

const products = [
  {
    id: 1,
    name: "كاميرا Sony A7",
    category: "كاميرات",
    price: 80,
   image: "camera.jpg",

    
  },
  {
    id: 2,
    name: "نظارة VR",
    category: "إلكترونيات",
    price: 120,
       image: "vr.jpeg",

  },
  {
    id: 3,
    name: "كنب فاخر بطول 2 متر  ",
    category: "أثاث",
    price: 150,
      image: "sofa.jpeg",

  },
  {
    id: 4,
    name: "بروجكتر",
    category: "إلكترونيات",
    price: 90,
      image: "projector.jpeg",

  },
  
   {
    id: 5,
    name: "دريل",
    category: "معدات",
    price: 20,
       image: "drill.png",

  },
  {
    id: 6,
    name: "سماعة بلوتوث",
    category: "إلكترونيات",
    price: 50,
       image: "blutooth.jpeg",

  },

   {
    id: 7,
    name: "فستان مقاس ميديم",
    category: "ملابس",
    price: 120,
       image: "dress.png",

  },

  {
      id: 8,
      name: "طقم حقائب سفر",
      category: "حقائب",
      price: 140,
      image: "/bags.jpeg",
    },

     {
      id: 9,
      name: "طابعة سوني للصور ",
      category: "إلكترونيات",
      price: 140,
      image: "/printer.jpeg",
    },
  
];

const categories = [
  "الكل",
  "كاميرات",
  "إلكترونيات",
  "معدات",
  "أثاث",
  "ملابس",
  "حقائب",
  "مجوهرات",
  "ساعات",
  "أجهزة ألعاب",
    "معدات تخييم",
  "دراجات",

];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        selectedCategory === "الكل" ||
        product.category === selectedCategory;

      const searchMatch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, search]);
 
  return (
<main className="min-h-screen bg-[linear-gradient(to_bottom,#005F7A,#D9EAF0,#F7FAFB)]">
         <section className="max-w-7xl mx-auto px-6 py-10">

  <div className="relative bg-white/90 backdrop-blur-md rounded-[40px] border border-white shadow-[0_20px_60px_rgba(0,95,122,0.12)] p-12 overflow-hidden grid md:grid-cols-2 gap-12 items-center mb-16">

    <div>

      <span className="bg-[#D9EEF5] text-[#005F7A] px-4 py-2 rounded-full text-sm">
        منصة التأجير الموثوقة
      </span>

      <h1 className="text-5xl font-bold mt-6 leading-tight">
        استأجر و أجر ممتلكاتك
        <span className="text-[#005F7A]"> بسهولة وأمان </span>

        
      </h1>

      <p className="text-gray-600 mt-6 text-lg">
       <b> ميثاق لأن الثقة أصل كل معاملة
        </b>
      </p>

      <div className="flex gap-4 mt-8">

        <a
          href="/signup"
          className="bg-[#005F7A] text-white px-6 py-3 rounded-xl"
        >
          ابدأ الآن
        </a>

    

      </div>

    </div>

    

  <div className="grid grid-cols-2 gap-4">

  <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100">
    <h3 className="text-4xl font-bold text-[#005F7A] mb-3">
      الثقة
    </h3>

    <p className="text-slate-500 leading-8">
      بناء بيئة موثوقة بين الأطراف
    </p>
  </div>

  <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100">
    <h3 className="text-4xl font-bold text-[#005F7A] mb-3">
      حماية الحقوق
    </h3>

    <p className="text-slate-500 leading-8">
      ضمان حقوق المؤجر والمستأجر
    </p>
  </div>

  <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100">
    <h3 className="text-4xl font-bold text-[#005F7A] mb-3">
      إدارة النزاعات
    </h3>

    <p className="text-slate-500 leading-8">
      معالجة الخلافات بشكل منظم وعادل
    </p>
  </div>

  <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100 flex items-center justify-center">
    <img
      src="/logo.png"
      alt="Mithaq"
      className="w-56"
    />
  </div>

</div>

  </div>

        <input
          type="text"
          placeholder="ابحث عن منتج..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
className="w-full p-5 rounded-2xl border border-slate-200 bg-white shadow-sm mb-8 text-lg"        />

       <div className="flex flex-wrap gap-3 mb-10">

  {categories.map((category) => (

    <button
      key={category}
      onClick={() => setSelectedCategory(category)}
      className={`px-5 py-2 rounded-full transition-all duration-200 ${
        selectedCategory === category
          ? "bg-[#005F7A] text-white border border-[#005F7A]"
          : "bg-white text-slate-700 border border-slate-300"
      }`}
    >
      {category}
    </button>

  ))}

</div>

        <div className="grid md:grid-cols-3 gap-6">

          {filteredProducts.map((product) => (

            <div
              key={product.id}
className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-[0_10px_35px_rgba(0,0,0,0.08)] hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,95,122,0.15)] transition-all duration-300"            >

              <img
  src={product.image}
  alt={product.name}
className="w-full h-64 object-cover"/>

              <div className="p-5">

                <span className="text-xs bg-[#D9EEF5] text-[##005F7A] px-3 py-1 rounded-full">
                  {product.category}
                </span>

                <h3 className="font-bold text-lg mt-4 mb-4">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between">

                  <span className="font-bold text-[##005F7A]">
                    {product.price} ريال / يوم
                  </span>

                 {product.id === 1 ? (
 <a
  href="/product/camera"
  className="bg-[#005F7A] text-white px-4 py-2 rounded-lg"
>
  التفاصيل
</a>
) : (
  <button
    className="bg-gray-400 text-white px-4 py-2 rounded-lg cursor-not-allowed"
  >
    قريباً
  </button>
)}

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}