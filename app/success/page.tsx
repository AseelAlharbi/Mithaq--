export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-[#F5F9FB] flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-xl rounded-3xl shadow-lg p-10 text-center">

        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-5xl">✅</span>
        </div>

        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          تم إرسال الطلب
        </h1>

        <p className="text-slate-600 text-lg mb-8">
          تم إرسال طلب التأجير للمالك وبانتظار الموافقة.
        </p>

        <div className="bg-slate-50 border rounded-2xl p-6 mb-8">

          <div className="flex justify-between mb-3">
            <span>الحالة</span>
            <span className="text-amber-600 font-semibold">
              قيد المراجعة
            </span>
          </div>

          <div className="flex justify-between">
            <span>رقم الطلب</span>
            <span>
              #MTHQ-2026
            </span>
          </div>

        </div>

        <div className="flex gap-4">

          <a
            href="/"
            className="flex-1 bg-[#005F7A] text-white py-4 rounded-2xl font-semibold"
          >
            العودة للرئيسية
          </a>

          <a
            href="/orders"
            className="flex-1 border-2 border-[#005F7A] text-[#005F7A] py-4 rounded-2xl font-semibold"
          >
            متابعة الطلب
          </a>

        </div>

      </div>

    </main>
  );
}