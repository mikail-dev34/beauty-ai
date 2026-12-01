"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";

export default function NewAppointment() {

  const router = useRouter();


  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [services, setServices] = useState<any[]>([]);



  useEffect(() => {

    const savedServices =
      JSON.parse(localStorage.getItem("services") || "[]");

    setServices(savedServices);

  }, []);




  const saveAppointment = () => {


    const newAppointment = {

      customer,
      phone,
      service,
      date,
      time,
      status: "Bekliyor"

    };



    const oldAppointments =
      JSON.parse(
        localStorage.getItem("appointments") || "[]"
      );



    localStorage.setItem(
      "appointments",
      JSON.stringify([
        ...oldAppointments,
        newAppointment
      ])
    );



    router.push("/appointments");

  };





  return (

    <div className="flex min-h-screen bg-gray-100">


      <Sidebar />


      <main className="flex-1 p-8">


        <h1 className="text-3xl font-bold">
          Yeni Randevu Oluştur
        </h1>


        <p className="text-gray-500 mt-2 mb-8">
          Yeni müşteri randevusu ekleyin.
        </p>



        <div className="bg-white rounded-2xl shadow p-8 max-w-2xl">



          <label className="block mb-2">
            Müşteri
          </label>


          <input
            value={customer}
            onChange={(e)=>setCustomer(e.target.value)}
            placeholder="Müşteri adı"
            className="w-full border rounded-xl p-3 mb-5"
          />



          <label className="block mb-2">
            Telefon
          </label>


          <input
            value={phone}
            onChange={(e)=>setPhone(e.target.value)}
            placeholder="Telefon numarası"
            className="w-full border rounded-xl p-3 mb-5"
          />




          <label className="block mb-2">
            Hizmet
          </label>


          <select
            value={service}
            onChange={(e)=>setService(e.target.value)}
            className="w-full border rounded-xl p-3 mb-5"
          >

            <option value="">
              Hizmet seçiniz
            </option>


            {services.map((item)=>(

              <option
                key={item.id}
                value={item.name}
              >
                {item.name} - ₺{item.price}
              </option>

            ))}


          </select>





          <div className="grid md:grid-cols-2 gap-5 mb-5">


            <div>

              <label className="block mb-2">
                Tarih
              </label>


              <input
                type="date"
                value={date}
                onChange={(e)=>setDate(e.target.value)}
                className="w-full border rounded-xl p-3"
              />

            </div>



            <div>

              <label className="block mb-2">
                Saat
              </label>


              <input
                type="time"
                value={time}
                onChange={(e)=>setTime(e.target.value)}
                className="w-full border rounded-xl p-3"
              />

            </div>


          </div>





          <button
            onClick={saveAppointment}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Randevu Kaydet
          </button>



        </div>


      </main>


    </div>

  );

}