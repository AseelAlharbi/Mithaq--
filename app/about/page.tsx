import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F5F9FB] py-12">
      <div className="max-w-6xl mx-auto px-6">

        {/* Hero */}
<section className="bg-white rounded-[40px] p-12 shadow-sm text-center mb-12 border border-slate-100">
  
          <Image
            src="/logo.png"
            alt="Mithaq Logo"
            width={180}
            height={180}
            className="mx-auto mb-6"
          />

          <h1 className="text-5xl font-bold text-[#005F7A] mb-5">
            من نحن
          </h1>

          <p className="text-slate-600 text-xl leading-9 max-w-3xl mx-auto">
            ميثاق منصة سعودية تهدف إلى تعزيز الثقة بين الأفراد في عمليات
            التأجير من خلال توفير بيئة آمنة وموثوقة لإدارة الطلبات
            والمدفوعات والضمانات.
          </p>

        </section>

        {/* تعريف الشركة */}
        <section className="bg-white rounded-3xl p-8 shadow-sm mb-8">

          <h2 className="text-3xl font-bold text-[#005F7A] mb-4">
            تعريف الشركة
          </h2>

          <p className="text-slate-700 text-lg leading-9">
            ميثاق هي منصة تقنية سعودية متخصصة في تنظيم عمليات التأجير بين
            الأفراد بطريقة آمنة وموثوقة، حيث تتيح للمستخدمين عرض ممتلكاتهم
            وتأجيرها وإدارة الطلبات والمدفوعات بكل سهولة مع تعزيز الثقة بين
            الأطراف.
          </p>

        </section>

        {/* الرؤية والرسالة */}
        <section className="grid md:grid-cols-2 gap-8 mb-8">

          <div className="bg-white rounded-3xl p-8 shadow-sm">

            <h2 className="text-3xl font-bold text-[#005F7A] mb-4">
              الرؤية
            </h2>

            <p className="text-slate-700 text-lg leading-8">
              أن تصبح ميثاق المنصة السعودية الرائدة في بناء الثقة الرقمية
              وتمكين الاقتصاد التشاركي.
            </p>

          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm">

            <h2 className="text-3xl font-bold text-[#005F7A] mb-4">
              الرسالة
            </h2>

            <p className="text-slate-700 text-lg leading-8">
              تمكين الأفراد من إجراء عمليات تأجير آمنة وسهلة من خلال
              حلول رقمية تحفظ الحقوق وتعزز الثقة.
            </p>

          </div>

        </section>

        {/* الأهداف */}
        <section className="bg-white rounded-3xl p-8 shadow-sm mb-8">

          <h2 className="text-3xl font-bold text-[#005F7A] mb-6">
            الأهداف
          </h2>

          <ul className="space-y-4 text-lg text-slate-700">

            <li>
              • بناء بيئة موثوقة للتعاملات بين الأفراد.
            </li>

            <li>
              • تقليل النزاعات والمخاطر في عمليات التأجير.
            </li>

            <li>
              • تمكين المستخدمين من الاستفادة من ممتلكاتهم غير المستغلة.
            </li>

            <li>
              • دعم التحول الرقمي والاقتصاد التشاركي في المملكة.
            </li>

          </ul>

        </section>

        {/* الخدمات */}
        <section className="mb-12">

          <h2 className="text-3xl font-bold text-[#005F7A] mb-6">
            الخدمات المقدمة
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white p-6 rounded-3xl shadow-sm">
              <h3 className="font-bold text-xl mb-3">
                💳 المحفظة الرقمية
              </h3>

              <p>
                إدارة المدفوعات والأرصدة بسهولة وأمان.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm">
              <h3 className="font-bold text-xl mb-3">
                🛡️ حساب الضمان
              </h3>

              <p>
                حفظ الأموال حتى اكتمال عملية التأجير.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm">
              <h3 className="font-bold text-xl mb-3">
                📦 الضمان الذكي
              </h3>

              <p>
                إدارة الضمانات المالية رقمياً.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm">
              <h3 className="font-bold text-xl mb-3">
                📷 تأجير الأصول
              </h3>

              <p>
                تأجير الكاميرات والأجهزة والمعدات.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm">
              <h3 className="font-bold text-xl mb-3">
                🚚 خدمات التوصيل
              </h3>

              <p>
                تسهيل استلام وتسليم المنتجات بين الأطراف.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm">
              <h3 className="font-bold text-xl mb-3">
                ⚖️ إدارة النزاعات
              </h3>

              <p>
                معالجة النزاعات بطريقة منظمة وعادلة.
              </p>
            </div>

          </div>

        </section>

        {/* فريق العمل */}
       <section>

  <h2 className="text-3xl font-bold text-[#005F7A] mb-8">
    فريق العمل
  </h2>

  <div className="grid md:grid-cols-3 gap-6">

    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition">

      <h3 className="text-2xl font-bold">
        راما العريفي
      </h3>

      <p className="text-[#005F7A] mt-2">
        مديرة المشروع
      </p>

      <p className="text-slate-600 mt-4 leading-8">
        قيادة المشروع وتحويل الفكرة إلى منتج رقمي يخدم المستخدمين ويحقق أهداف المنصة.
      </p>

    </div>

    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition">

      <h3 className="text-2xl font-bold">
        أسيل الحربي
      </h3>

      <p className="text-[#005F7A] mt-2">
        المدير التقني
      </p>

      <p className="text-slate-600 mt-4 leading-8">
        تطوير المنصة والإشراف على تجربة المستخدم والجوانب التقنية للنظام.
      </p>

    </div>

    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition">

      <h3 className="text-2xl font-bold">
        نورة العتيبي
      </h3>

      <p className="text-[#005F7A] mt-2">
        مديرة التسويق
      </p>

      <p className="text-slate-600 mt-4 leading-8">
        دراسة احتياجات السوق وبناء الهوية التسويقية والوصول للفئات المستهدفة.
      </p>

    </div>

  </div>
{/* الدعم الفني وإدارة النزاعات */}
<section className="mt-12">

  <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-[0_8px_30px_rgb(0,0,0,0.08)]">

    <h2 className="text-3xl font-bold text-[#005F7A] mb-4">
      الدعم الفني وإدارة النزاعات
    </h2>

    <p className="text-slate-600 text-lg leading-8 mb-4">
      في حال وجود مشكلة تقنية أو نزاع متعلق بعملية التأجير يمكن التواصل
      معنا عبر البريد الإلكتروني وسيتم التعامل مع الطلب بأسرع وقت ممكن.
    </p>

    <a
      href="mailto:mithaq.sa.team@gmail.com"
      className="text-xl font-semibold text-[#005F7A]"
    >
      mithaq.sa.team@gmail.com
    </a>

  </div>

</section>
</section>

      </div>
    </main>
  );
  
}
