export default function ScorePage() {
  return (
    <main className="min-h-screen bg-[#F5F9FB] p-10">

      <div className="max-w-5xl mx-auto">

        <div className="bg-white rounded-3xl p-10 shadow text-center">

          <h1 className="text-6xl font-bold">
            950
          </h1>

          <p className="text-green-600 text-2xl mt-4">
            موثوق جداً
          </p>

        </div>

        <div className="grid md:grid-cols-4 gap-6 mt-8">

          <div className="bg-white p-6 rounded-3xl shadow">
            <h3>الالتزام</h3>
            <p className="text-3xl font-bold mt-3">98%</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow">
            <h3>العمليات</h3>
            <p className="text-3xl font-bold mt-3">152</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow">
            <h3>النزاعات</h3>
            <p className="text-3xl font-bold mt-3">1</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow">
            <h3>التقييمات</h3>
            <p className="text-3xl font-bold mt-3">4.9</p>
          </div>

        </div>

      </div>

    </main>
  );
}