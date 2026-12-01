"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

export default function Dashboard() {
  const [appointments, setAppointments] = useState<any[]>([]);
const totalRevenue = appointments
  .filter((item) => item.status === "Tamamlandı")
  .reduce((total, item) => {
    switch (item.service) {
      case "Saç Kesimi":
        return total + 500;

      case "Manikür":
        return total + 400;

      case "Cilt Bakımı":
        return total + 900;

      default:
        return total;
    }
  }, 0);
  useEffect(() => {
    const savedAppointments = JSON.parse(
      localStorage.getItem("appointments") || "[]"
    );

    setAppointments(savedAppointments);
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Üst Başlık */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">
            Günaydın Ayşe 👋
          </h1>

          <p className="text-gray-500 mt-2">
            Bugünkü salon performansınız
          </p>
        </div>

        {/* İstatistik Kartları */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500">📅 Bugünkü Randevu</p>

            <h2 className="text-4xl font-bold mt-3">
              {appointments.length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500">👥 Toplam Müşteri</p>

            <h2 className="text-4xl font-bold mt-3">
              {appointments.length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500">💰 Aylık Gelir</p>

           <h2 className="text-4xl font-bold mt-3">
  ₺{totalRevenue}
</h2>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500">⭐ Ortalama Puan</p>

            <h2 className="text-4xl font-bold mt-3">
              4.9
            </h2>
          </div>
        </div>

        {/* Son Randevular */}
        <div className="bg-white rounded-2xl shadow mt-10 p-6">
          <h2 className="text-2xl font-bold mb-6">
            Son Randevular
          </h2>

          <div className="space-y-4">
            {appointments.length === 0 ? (
              <p className="text-gray-500">
                Henüz randevu bulunmuyor.
              </p>
            ) : (
              appointments.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between bg-gray-100 rounded-xl p-4"
                >
                  <span>
                    {item.time} - {item.customer} - {item.service}
                  </span>

                  <span
                    className={
                      item.status === "Tamamlandı"
                        ? "text-green-600 font-semibold"
                        : item.status === "İptal Edildi"
                        ? "text-red-600 font-semibold"
                        : "text-yellow-600 font-semibold"
                    }
                  >
                    {item.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}