export default function WalletPage() {
return ( <main className="min-h-screen bg-[#F5F9FB] p-8">

  <div className="max-w-7xl mx-auto">

    <div className="mb-10">
      <h1 className="text-4xl font-bold text-[#005F7A]">
        المحفظة الرقمية
      </h1>

      <p className="text-slate-500 mt-2">
        متابعة الرصيد والأرباح والضمانات المالية
      </p>
    </div>

    {/* البطاقات الرئيسية */}

    <div className="grid md:grid-cols-4 gap-6 mb-10">

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <p className="text-slate-500 mb-2">الرصيد الحالي</p>
        <h3 className="text-3xl font-bold text-[#005F7A]">
          2,500 ر.س
        </h3>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <p className="text-slate-500 mb-2">الضمانات المحتجزة</p>
        <h3 className="text-3xl font-bold text-amber-600">
          800 ر.س
        </h3>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <p className="text-slate-500 mb-2">إجمالي الأرباح</p>
        <h3 className="text-3xl font-bold text-green-600">
          1,200 ر.س
        </h3>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <p className="text-slate-500 mb-2">التعويضات</p>
        <h3 className="text-3xl font-bold text-red-500">
          0 ر.س
        </h3>
      </div>

    </div>


    {/* الرسم البياني */}

    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-10">

      <h2 className="text-2xl font-bold mb-6">
        الأرباح الشهرية
      </h2>

      <div className="flex items-end gap-4 h-64">

        <div className="flex-1 bg-[#D9EEF5] rounded-t-xl h-24"></div>
        <div className="flex-1 bg-[#D9EEF5] rounded-t-xl h-32"></div>
        <div className="flex-1 bg-[#D9EEF5] rounded-t-xl h-20"></div>
        <div className="flex-1 bg-[#D9EEF5] rounded-t-xl h-40"></div>
        <div className="flex-1 bg-[#005F7A] rounded-t-xl h-52"></div>
        <div className="flex-1 bg-[#D9EEF5] rounded-t-xl h-36"></div>

      </div>

      <div className="flex justify-between mt-4 text-slate-500 text-sm">

        <span>يناير</span>
        <span>فبراير</span>
        <span>مارس</span>
        <span>أبريل</span>
        <span>مايو</span>
        <span>يونيو</span>

      </div>

    </div>

    {/* العمليات الأخيرة */}

    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">

      <h2 className="text-2xl font-bold mb-6">
        آخر العمليات
      </h2>

      <div className="space-y-4">

        <div className="flex justify-between border-b pb-4">
          <div>
            <p className="font-semibold">تأجير كاميرا Sony A7</p>
            <p className="text-slate-500 text-sm">20 يونيو 2026</p>
          </div>

          <span className="text-green-600 font-bold">
            +80 ر.س
          </span>
        </div>

        <div className="flex justify-between border-b pb-4">
          <div>
            <p className="font-semibold">ضمان عملية تأجير</p>
            <p className="text-slate-500 text-sm">18 يونيو 2026</p>
          </div>

          <span className="text-amber-600 font-bold">
            -500 ر.س
          </span>
        </div>

        <div className="flex justify-between">
          <div>
            <p className="font-semibold">استرداد ضمان</p>
            <p className="text-slate-500 text-sm">15 يونيو 2026</p>
          </div>

          <span className="text-green-600 font-bold">
            +500 ر.س
          </span>
        </div>

      </div>

    </div>

  </div>

</main>


);
}
