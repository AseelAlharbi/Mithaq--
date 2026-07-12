export default function ReviewsPage() {
  return (
    <main className="p-10">

      <h1 className="text-4xl font-bold mb-8">
        التقييمات
      </h1>

      <div className="space-y-4">

        <div className="bg-white p-6 rounded-2xl shadow">
          ⭐⭐⭐⭐⭐
          <p className="mt-2">
            المالك متعاون جداً والمنتج ممتاز.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          ⭐⭐⭐⭐
          <p className="mt-2">
            تجربة رائعة وسهلة.
          </p>
        </div>

      </div>

    </main>
  );
}