"use client";

import { useState } from "react";

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("pending");

  const orders = {
    pending: [
      {
        id: "MTHQ-2026",
        product: "كاميرا Sony A7",
        status: "قيد المراجعة",
      },
    ],
    accepted: [
      {
        id: "MTHQ-2025",
        product: "فستان سهرة",
        status: "مقبول",
      },
    ],
    active: [
      {
        id: "MTHQ-2024",
        product: "كنبة مودرن",
        status: "نشط",
      },
    ],
    completed: [
      {
        id: "MTHQ-2023",
        product: "بروجكتر",
        status: "مكتمل",
      },
    ],
    rejected: [
      {
        id: "MTHQ-2022",
        product: "كاميرا Canon",
        status: "مرفوض",
      },
    ],
  };

  const currentOrders =
    orders[activeTab as keyof typeof orders];

  return (
    <main className="min-h-screen bg-[#F5F9FB] p-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          طلباتي
        </h1>

        <div className="flex gap-3 flex-wrap mb-8">

          <button
            onClick={() => setActiveTab("pending")}
            className={`px-5 py-3 rounded-xl ${
              activeTab === "pending"
                ? "bg-[#005F7A] text-white"
                : "bg-white"
            }`}
          >
            قيد المراجعة
          </button>

          <button
            onClick={() => setActiveTab("accepted")}
            className={`px-5 py-3 rounded-xl ${
              activeTab === "accepted"
                ? "bg-[#005F7A] text-white"
                : "bg-white"
            }`}
          >
            مقبول
          </button>

          <button
            onClick={() => setActiveTab("active")}
            className={`px-5 py-3 rounded-xl ${
              activeTab === "active"
                ? "bg-[#005F7A] text-white"
                : "bg-white"
            }`}
          >
            نشط
          </button>

          <button
            onClick={() => setActiveTab("completed")}
            className={`px-5 py-3 rounded-xl ${
              activeTab === "completed"
                ? "bg-[#005F7A] text-white"
                : "bg-white"
            }`}
          >
            مكتمل
          </button>

          <button
            onClick={() => setActiveTab("rejected")}
            className={`px-5 py-3 rounded-xl ${
              activeTab === "rejected"
                ? "bg-[#005F7A] text-white"
                : "bg-white"
            }`}
          >
            مرفوض
          </button>

        </div>

        <div className="space-y-4">

          {currentOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white p-6 rounded-3xl shadow"
            >
              <div className="flex justify-between items-center">

                <div>
                  <h3 className="font-bold text-xl">
                    {order.product}
                  </h3>

                  <p className="text-slate-500">
                    {order.id}
                  </p>
                </div>

                <span className="bg-slate-100 px-4 py-2 rounded-xl">
                  {order.status}
                </span>

              </div>
            </div>
          ))}

        </div>

      </div>

    </main>
  );
}