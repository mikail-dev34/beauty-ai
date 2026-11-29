"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";

export default function Appointments() {
    const [appointments, setAppointments] = useState<any[]>([]);



useEffect(() => {

  const savedAppointments =
    JSON.parse(localStorage.getItem("appointments") || "[]");

  setAppointments(savedAppointments);

}, []);
const deleteAppointment = (index: number) => {

  const updatedAppointments = appointments.filter((_, i) => i !== index);

  setAppointments(updatedAppointments);

  localStorage.setItem(
    "appointments",
    JSON.stringify(updatedAppointments)
  );

};
  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />


      <main className="flex-1 p-8">


        <div className="flex justify-between items-center mb-10">

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Randevular
            </h1>

            <p className="text-gray-500 mt-2">
              Günlük randevu takibi ve yönetimi
            </p>
          </div>


         <Link
  href="/appointments/new"
  className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700"
>
  + Yeni Randevu
</Link>
</div>

        <div className="bg-white rounded-2xl shadow p-6">


          <h2 className="text-xl font-bold mb-6">
            Bugünkü Randevular
          </h2>


          <div className="space-y-4">
            {appointments.map((item, index) => (
  <div
    key={index}
    className="flex justify-between items-center bg-gray-100 rounded-xl p-5"
  >

    <div>
     <p className="font-bold">
  {item.time} - {item.customer}
</p>

<p className="text-sm text-gray-500">
  📞 {item.phone}
</p>

<p className="text-gray-500">
  {item.service}
</p>
    </div>

<div className="flex items-center gap-3">
  <span className="text-yellow-600 font-semibold">
    {item.status}
  </span>
<Link
  href={`/appointments/edit/${index}`}
  className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600"
>
  ✏️ Düzenle
</Link>
  <button
    onClick={() => deleteAppointment(index)}
    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
  >
    🗑️ Sil
  </button>
</div>

  </div>
))}


            <div className="flex justify-between items-center bg-gray-100 rounded-xl p-5">

              <div>
                <p className="font-bold">
                  09:00 - Elif
                </p>

                <p className="text-gray-500">
                  Saç Kesimi
                </p>
              </div>

              <span className="text-green-600 font-semibold">
                Tamamlandı
              </span>

            </div>



            <div className="flex justify-between items-center bg-gray-100 rounded-xl p-5">

              <div>
                <p className="font-bold">
                  10:30 - Zeynep
                </p>

                <p className="text-gray-500">
                  Manikür
                </p>
              </div>

              <span className="text-yellow-600 font-semibold">
                Bekliyor
              </span>

            </div>



            <div className="flex justify-between items-center bg-gray-100 rounded-xl p-5">

              <div>
                <p className="font-bold">
                  13:00 - Ayşe
                </p>

                <p className="text-gray-500">
                  Cilt Bakımı
                </p>
              </div>

              <span className="text-blue-600 font-semibold">
                Yaklaşıyor
              </span>

            </div>


          </div>


        </div>


      </main>

    </div>
  );
}