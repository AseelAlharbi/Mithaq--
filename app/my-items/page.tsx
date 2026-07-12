export default function MyItemsPage() {
  return (
    <main className="p-10">

      <h1 className="text-4xl font-bold mb-8">
        ممتلكاتي
      </h1>

      <button className="mb-6 px-5 py-3 bg-[##005F7A] text-white rounded-xl">
        إضافة منتج
      </button>

      <div className="grid md:grid-cols-3 gap-6">

        {[1,2,3].map((item) => (
          <div
            key={item}
            className="bg-white rounded-2xl shadow overflow-hidden"
          >

            <div className="h-52 bg-slate-200 flex items-center justify-center">
              صورة المنتج
            </div>

            <div className="p-5">

              <h3 className="font-bold">
                كاميرا Sony A7
              </h3>

              <p className="text-gray-500 mt-2">
                80 ريال / يوم
              </p>

            </div>

          </div>
        ))}

      </div>

    </main>
  );
}