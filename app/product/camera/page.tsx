"use client";

import { useMemo, useState } from "react";

export default function CameraPage() {
  const dailyPrice = 80;
  const insurancePrice = 30;

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [insurance, setInsurance] = useState(false);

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
  }, [fromDate, toDate, insurance]);

  return (
    <main className="min-h-screen bg-[#F5F9FB] py-10">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-10">

          <div>
            <img
              src="/camera.jpg"
              alt="Sony A7"
              className="w-full h-[500px] object-cover rounded-3xl"
            />
          </div>

          <div>

            <span className="bg-[#D9EEF5] text-[#005F7A] px-3 py-1 rounded-full">
              كاميرات
            </span>

            <h1 className="text-4xl font-bold mt-4">
              كاميرا Sony A7
            </h1>

            <p className="text-gray-600 mt-4">
              كاميرا احترافية مناسبة للتصوير وصناعة المحتوى والمناسبات.
            </p>

            <div className="bg-white rounded-3xl shadow p-6 mt-8">

              <div className="flex justify-between mb-4">
                <span>السعر اليومي</span>
                <span className="font-bold">
                  {dailyPrice} ريال
                </span>
              </div>

              <div className="flex justify-between mb-6">
                <span>المالك</span>

                <a
                  href="/profile-owner"
                  className="text-[#005F7A] font-semibold hover:underline"
                >
                  محمد أحمد
                </a>
              </div>

              <label className="block mb-2">
                تاريخ البداية
              </label>

              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full border rounded-xl p-3 mb-5"
              />

              <label className="block mb-2">
                تاريخ النهاية
              </label>

              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full border rounded-xl p-3 mb-5"
              />

              <label className="flex items-center gap-3 mb-6">

                <input
                  type="checkbox"
                  checked={insurance}
                  onChange={(e) =>
                    setInsurance(e.target.checked)
                  }
                />

                <span>
                 <strong> إضافة التأمين (+30 ريال)</strong>
                 <br></br>هذا الأصل مشمول بتغطية تأمينية وفق الشروط والأحكام، وتُطبق إجراءات التأمين والضمان عند حدوث أي ضرر أو فقد

                </span>

              </label>

              <div className="bg-slate-50 border rounded-2xl p-5 mb-6">

                <p className="text-slate-500">
                  الإجمالي
                </p>

                <p className="text-3xl font-bold text-[#005F7A] mt-2">
                  {totalPrice} ريال
                </p>

              </div>
<a
  href="/chat"
  className="w-full block text-center border-2 border-[#005F7A] text-[#005F7A] py-4 rounded-xl font-semibold mb-4 hover:bg-[#005F7A] hover:text-white transition"
>
  محادثة مع المالك
</a>
              <button
  onClick={() => {
    if (!fromDate || !toDate) {
      alert("يرجى اختيار تاريخ البداية والنهاية");
      return;
    }

    if (totalPrice <= 0) {
      alert("التواريخ غير صحيحة");
      return;
    }

    localStorage.setItem(
      "rentalData",
      JSON.stringify({
        productName: "كاميرا Sony A7",
        fromDate,
        toDate,
        insurance,
        totalPrice,
      })
    );

    window.location.href = "/contract";
  }}
  className="w-full bg-[#005F7A] text-white py-4 rounded-xl"
>
  استئجار الآن
</button>

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}