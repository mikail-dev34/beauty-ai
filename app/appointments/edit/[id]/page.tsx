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

    <div className="min-h-screen flex items-center justify-center">

      <h1 className="text-3xl font-bold">

        Düzenlenen Randevu ID: {params.id}

      </h1>

    </div>

  );

}