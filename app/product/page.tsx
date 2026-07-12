"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

function ProductContent() {
  const searchParams = useSearchParams();
  const productId = Number(searchParams.get("id"));

  const products = [
    {
      id: 1,
      name: "كاميرا Sony A7",
      category: "كاميرات",
      price: 80,
      image: "/camera.jpg",
      description:
        "كاميرا احترافية مناسبة للتصوير وصناعة المحتوى والمناسبات.",
    },
    {
      id: 2,
      name: "فستان مقاس ميديم",
      category: "ملابس",
      price: 120,
      image: "/dress.png",
      description:
        "فستان أنيق مناسب للمناسبات والحفلات.",
    },
    {
      id: 3,
      name: "كنب فاخر بطول 2 متر",
      category: "أثاث",
      price: 150,
      image: "/sofa.jpeg",
      description:
        "كنب فاخر ومريح مناسب للمجالس والاستراحات.",
    },
    {
      id: 4,
      name: "بروجكتر",
      category: "إلكترونيات",
      price: 90,
      image: "/projector.jpeg",
      description:
        "بروجكتر عالي الجودة للعروض والاجتماعات.",
    },
    {
      id: 5,
      name: "طاولة استقبال",
      category: "معدات",
      price: 70,
      image: "/table.jpeg",
      description:
        "طاولة استقبال مناسبة للفعاليات والمعارض.",
    },
    {
      id: 6,
      name: "سماعة بلوتوث",
      category: "إلكترونيات",
      price: 50,
      image: "/blutooth.jpeg",
      description:
        "سماعة بلوتوث بجودة صوت ممتازة.",
    },

    {
      id: 7,
      name: "طقم حقائب سفر",
      category: "",
      price: 230,
      image: "/bags.jpeg",
      description:
        "طقم مكون من 3 حقائب بأحجام متنوعة بلون فضي",
    },
  ];

  const product = products.find(
    (p) => p.id === productId
  );

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [insurance, setInsurance] = useState(false);

  if (!product) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          المنتج غير موجود
        </h1>
      </main>
    );
  }

  const dailyPrice = product.price;
  const insurancePrice = 30;
  const deposit = 500;

  const totalPrice = useMemo(() => {
    if (!fromDate || !toDate) return 0;

    const start = new Date(fromDate);
    const end = new Date(toDate);

    const days = Math.ceil(
      (end.getTime() - start.getTime()) /
        (1000 * 60 * 60 * 24)
    );

    if (days <= 0) return 0;

    return (
      days * dailyPrice +
      (insurance ? insurancePrice : 0)
    );
  }, [
    fromDate,
    toDate,
    insurance,
    dailyPrice,
  ]);

  const handleRent = () => {
    if (!fromDate || !toDate) {
      alert(
        "يرجى اختيار تاريخ البداية والنهاية"
      );
      return;
    }

    if (totalPrice <= 0) {
      alert("التواريخ غير صحيحة");
      return;
    }

    localStorage.setItem(
      "rentalData",
      JSON.stringify({
        productId,
        productName: product.name,
        fromDate,
        toDate,
        insurance,
        totalPrice,
      })
    );

    window.location.href = "/payment";
  };

  return (
    <main className="min-h-screen bg-[#F5F9FB] py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[450px] object-cover rounded-3xl"
          />
        </div>

        <div>
          <span className="bg-[#D9EEF5] text-[#005F7A] px-3 py-1 rounded-full">
            {product.category}
          </span>

          <h1 className="text-4xl font-bold mt-4">
            {product.name}
          </h1>

          <p className="text-slate-600 mt-4 mb-8">
            {product.description}
          </p>

          <div className="bg-white p-6 rounded-3xl shadow">

            <div className="flex justify-between mb-4">
              <span>السعر اليومي</span>
              <span>
                {dailyPrice} ريال
              </span>
            </div>

            <div className="flex justify-between mb-4">
              <span>الضمان</span>
              <span>
                {deposit} ريال
              </span>
            </div>

            <hr className="my-6" />

            <label className="block mb-2">
              تاريخ البداية
            </label>

            <input
              type="date"
              value={fromDate}
              onChange={(e) =>
                setFromDate(e.target.value)
              }
              className="w-full border rounded-xl p-3 mb-5"
            />

            <label className="block mb-2">
              تاريخ النهاية
            </label>

            <input
              type="date"
              value={toDate}
              onChange={(e) =>
                setToDate(e.target.value)
              }
              className="w-full border rounded-xl p-3 mb-5"
            />

            <label className="flex items-center gap-3 mb-6">
              <input
                type="checkbox"
                checked={insurance}
                onChange={(e) =>
                  setInsurance(
                    e.target.checked
                  )
                }
              />

              <span>
                إضافة التأمين (+30 ريال)
              </span>
            </label>

            <div className="bg-slate-50 border p-5 rounded-2xl mb-6">
              <p className="text-slate-500 mb-2">
                الإجمالي
              </p>

              <p className="text-3xl font-bold text-[#005F7A]">
                {totalPrice} ريال
              </p>
            </div>

            <button
              onClick={handleRent}
              className="w-full bg-[#005F7A] text-white py-4 rounded-xl font-semibold"
            >
              استئجار الآن
            </button>

          </div>
        </div>

      </div>
    </main>
  );
}

export default function ProductPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F5F9FB] flex items-center justify-center">
          <p>Loading...</p>
        </main>
      }
    >
      <ProductContent />
    </Suspense>
  );
}