"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditAppointment() {

  const params = useParams();
  const router = useRouter();
const [customer, setCustomer] = useState("");
const [phone, setPhone] = useState("");
const [service, setService] = useState("");
const [date, setDate] = useState("");
const [time, setTime] = useState("");
useEffect(() => {
  const appointments = JSON.parse(
    localStorage.getItem("appointments") || "[]"
  );

  const appointment = appointments[Number(params.id)];

  if (appointment) {
    setCustomer(appointment.customer);
    setPhone(appointment.phone);
    setService(appointment.service);
    setDate(appointment.date);
    setTime(appointment.time);
  }
}, [params.id]);
 return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100">

    <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

      <h1 className="text-2xl font-bold mb-6">
        Randevu Düzenle
      </h1>

      <input
        className="border p-3 w-full mb-3 rounded"
        placeholder="Müşteri adı"
        value={customer}
        onChange={(e) => setCustomer(e.target.value)}
      />

      <input
        className="border p-3 w-full mb-3 rounded"
        placeholder="Telefon"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        className="border p-3 w-full mb-3 rounded"
        placeholder="Hizmet"
        value={service}
        onChange={(e) => setService(e.target.value)}
      />

      <input
        className="border p-3 w-full mb-3 rounded"
        placeholder="Tarih"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        className="border p-3 w-full mb-5 rounded"
        placeholder="Saat"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />


      <button
  className="bg-blue-600 text-white w-full p-3 rounded"
  onClick={() => {

    const appointments = JSON.parse(
      localStorage.getItem("appointments") || "[]"
    );

    appointments[Number(params.id)] = {
      customer,
      phone,
      service,
      date,
      time,
    };

    localStorage.setItem(
      "appointments",
      JSON.stringify(appointments)
    );

    router.push("/appointments");

  }}
>
  Kaydet
</button>
    </div>

  </div>
);

}