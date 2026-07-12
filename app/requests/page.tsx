"use client";

export default function RequestsPage() {
  return (
    <main className="min-h-screen bg-[#F5F9FB] p-8">

      <h1 className="text-3xl font-bold mb-8">
        الطلبات
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        {/* الطلبات المستلمة */}
        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="font-bold text-xl mb-6">
            الطلبات المستلمة
          </h2>

          <div className="border rounded-xl p-4 mb-4">

            <h3 className="font-bold text-lg">
              كاميرا Sony A7
            </h3>

            <p className="text-gray-600 mt-2">
              المستأجر: أحمد محمد
            </p>

            <p className="text-gray-600">
              من: 2026/06/28
            </p>

            <p className="text-gray-600">
              إلى: 2026/06/30
            </p>

            <p className="font-semibold mt-3">
              الإجمالي: 160 ريال
            </p>

            <div className="flex gap-3 mt-5">

              <button
                className="flex-1 bg-green-600 text-white py-2 rounded-lg"
                onClick={() => alert("تم قبول الطلب")}
              >
                قبول
              </button>

              <button
                className="flex-1 bg-red-600 text-white py-2 rounded-lg"
                onClick={() => alert("تم رفض الطلب")}
              >
                رفض
              </button>

            </div>

          </div>

        </div>

        {/* الطلبات المرسلة */}
        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="font-bold text-xl mb-6">
            الطلبات المرسلة
          </h2>

          <div className="border rounded-xl p-4">

            <h3 className="font-bold text-lg">
              بروجكتر
            </h3>

            <p className="text-gray-600 mt-2">
              المالك: محمد أحمد
            </p>

            <p className="text-gray-600">
              من: 2026/07/01
            </p>

            <p className="text-gray-600">
              إلى: 2026/07/03
            </p>

            <p className="font-semibold mt-3">
              الإجمالي: 180 ريال
            </p>

            <span className="inline-block mt-4 px-4 py-2 rounded-full bg-yellow-100 text-yellow-700">
              قيد المراجعة
            </span>

          </div>

        </div>

      </div>

    </main>
  );
}