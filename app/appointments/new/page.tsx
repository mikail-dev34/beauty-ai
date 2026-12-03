"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";

export default function NewAppointment() {

  const router = useRouter();

  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [staff, setStaff] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [services, setServices] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [staffList, setStaffList] = useState<any[]>([]);



  useEffect(() => {

    const savedServices =
      JSON.parse(localStorage.getItem("services") || "[]");

    setServices(savedServices);



    const savedCustomers =
      JSON.parse(localStorage.getItem("customers") || "[]");

    setCustomers(savedCustomers);



    const savedStaff =
      JSON.parse(localStorage.getItem("staff") || "[]");

    setStaffList(savedStaff);


  }, []);





  const saveAppointment = () => {


    const oldAppointments =
      JSON.parse(
        localStorage.getItem("appointments") || "[]"
      );



    const conflict = oldAppointments.some(
      (item:any) =>
        item.date === date &&
        item.time === time &&
        item.staff === staff
    );



    if (conflict) {

      alert(
        "⚠️ Bu personelin bu saatte başka randevusu var."
      );

      return;

    }




    const newAppointment = {

      customer,
      phone,
      service,
      staff,
      date,
      time,
      status: "Bekliyor"

    };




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


          <select

            value={customer}

            onChange={(e)=>{

              const selectedCustomer =
                customers.find(
                  (item)=> item.name === e.target.value
                );

              setCustomer(selectedCustomer?.name || "");

              setPhone(selectedCustomer?.phone || "");

            }}

            className="w-full border rounded-xl p-3 mb-5"

          >

            <option value="">
              Müşteri seçiniz
            </option>


            {customers.map((item,index)=>(

              <option
                key={index}
                value={item.name}
              >
                {item.name}
              </option>

            ))}

          </select>




          <label className="block mb-2">
            Telefon
          </label>


          <input

            value={phone}

            onChange={(e)=>setPhone(e.target.value)}

            className="w-full border rounded-xl p-3 mb-5"

            placeholder="Telefon numarası"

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





          <label className="block mb-2">
            Personel
          </label>


          <select

            value={staff}

            onChange={(e)=>setStaff(e.target.value)}

            className="w-full border rounded-xl p-3 mb-5"

          >

            <option value="">
              Personel seçiniz
            </option>


            {staffList.map((item,index)=>(

              <option
                key={index}
                value={item.name}
              >
                {item.name} - {item.specialty}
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