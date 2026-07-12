"use client";

import { useState } from "react";

export default function ContractPage() {
  const [agreed, setAgreed] = useState(false);

  const handleContinue = () => {
    if (!agreed) {
      alert("يجب الموافقة على العقد أولاً");
      return;
    }

    window.location.href = "/payment";
  };

  return (
    <main className="min-h-screen bg-[#F5F9FB] py-10 px-6">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow p-8">

        <h1 className="text-4xl font-bold text-center text-[#005F7A] mb-8">
          عقد تأجير إلكتروني
        </h1>

        <div className="space-y-6 text-slate-700 leading-8">

          <p>
            يقر المستأجر بأنه اطلع على مواصفات المنتج وحالته قبل إتمام عملية التأجير،
            ويوافق على استلامه بالحالة الموضحة في المنصة.
          </p>

          <p>
            يلتزم المستأجر باستخدام المنتج للغرض المخصص له فقط وعدم إساءة
            الاستخدام أو إجراء أي تعديل أو إصلاح دون موافقة المالك.
          </p>

          <p>
            يلتزم المستأجر بإعادة المنتج في الموعد المحدد وبنفس الحالة التي
            استلمه بها، مع مراعاة الاستهلاك الطبيعي الناتج عن الاستخدام المعتاد.
          </p>

          <p>
            في حال فقدان المنتج أو تعرضه للتلف أو الكسر نتيجة الإهمال أو سوء
            الاستخدام، يتحمل المستأجر كامل التكاليف المترتبة على الإصلاح أو
            الاستبدال وفق تقدير المالك.
          </p>

          <p>
            يحق للمالك المطالبة بالتعويض المناسب في حال تأخر إعادة المنتج عن
            المدة المتفق عليها.
          </p>

          <p>
            يوافق الطرفان على أن جميع البيانات المدخلة صحيحة، وأن أي معلومات
            مضللة قد تؤدي إلى إلغاء الطلب أو اتخاذ الإجراءات المناسبة.
          </p>

          <p>
            يقر المستأجر بأن منصة ميثاق تعمل كوسيط لتنظيم عملية التأجير بين
            الأطراف ولا تتحمل مسؤولية الأضرار الناتجة عن سوء الاستخدام أو مخالفة
            بنود هذا العقد.
          </p>

          <p>
            يعتبر الضغط على زر الموافقة بمثابة توقيع إلكتروني وإقرار بالالتزام
            بجميع البنود المذكورة أعلاه.
          </p>

        </div>

        <div className="mt-10 bg-slate-50 border rounded-2xl p-6">

          <label className="flex items-start gap-3">

            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1"
            />

            <span>
              أتعهد بالالتزام بجميع بنود العقد والمحافظة على المنتج وإعادته
              بالحالة المتفق عليها، وأوافق على اعتبار هذه الموافقة توقيعاً
              إلكترونياً ملزماً.
            </span>

          </label>

        </div>

        <button
          onClick={handleContinue}
          className="w-full mt-8 bg-[#005F7A] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#004b61]"
        >
          الموافقة والانتقال للدفع
        </button>

      </div>

    </main>
  );
}