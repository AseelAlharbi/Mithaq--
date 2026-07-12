"use client";

import { useEffect, useState } from "react";

export default function PaymentPage() {
  const [price, setPrice] = useState(0);

  const deliveryFee = 20;

  useEffect(() => {
    const rentalData = localStorage.getItem("rentalData");

    if (rentalData) {
      const data = JSON.parse(rentalData);
      setPrice(data.totalPrice);
    }
  }, []);

  const totalWithDelivery = price + deliveryFee;

  const handlePayment = () => {
    window.location.href = "/success";
  };

  return (
    <main className="min-h-screen bg-[#F5F9FB] flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-xl rounded-3xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center mb-8">
          الدفع
        </h1>

        <div className="bg-slate-50 border rounded-2xl p-6 mb-8">

          <div className="flex justify-between mb-3">
            <span>قيمة الإيجار</span>
            <span>{price} ريال</span>
          </div>

          <div className="flex justify-between mb-3">
            <span>رسوم التوصيل</span>
            <span>{deliveryFee} ريال</span>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between items-center">
            <span className="font-bold text-lg">
              المجموع النهائي
            </span>

            <span className="text-4xl font-bold text-[#005F7A]">
              {totalWithDelivery} ريال
            </span>
          </div>

        </div>

        <h2 className="font-semibold text-lg mb-4">
          اختر طريقة الدفع
        </h2>

        <div className="space-y-4 mb-8">

          <button
            onClick={handlePayment}
            className="w-full bg-black text-white py-4 rounded-2xl text-lg font-semibold"
          >
             Apple Pay
          </button>

          <button
            onClick={handlePayment}
            className="w-full border-2 border-[#005F7A] text-[#005F7A] py-4 rounded-2xl font-semibold"
          >
            إضافة بطاقة جديدة
          </button>

          <div className="border rounded-2xl p-5">

            <p className="font-semibold mb-4">
              بطاقة محفوظة
            </p>

            <div className="flex justify-between items-center">

              <div>
                <p className="font-medium">
                  Visa
                </p>

                <p className="text-slate-500">
                  **** **** **** 4582
                </p>
              </div>

              <button
                onClick={handlePayment}
                className="bg-[#005F7A] text-white px-5 py-2 rounded-xl"
              >
                استخدام
              </button>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}