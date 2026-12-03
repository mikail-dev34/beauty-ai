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



  const deleteAppointment = (index:number) => {

    const updatedAppointments =
      appointments.filter((_,i)=> i !== index);

    setAppointments(updatedAppointments);

    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedAppointments)
    );

  };



  const updateStatus = (index:number,status:string)=>{

    const updatedAppointments = [...appointments];

    updatedAppointments[index].status = status;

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

            <h1 className="text-3xl font-bold">
              Randevular
            </h1>


            <p className="text-gray-500 mt-2">
              Günlük randevu takibi ve yönetimi
            </p>

          </div>



          <Link
            href="/appointments/new"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            + Yeni Randevu
          </Link>


        </div>



        <div className="bg-white rounded-2xl shadow p-6">


          <h2 className="text-xl font-bold mb-6">
            Randevu Listesi
          </h2>



          <div className="space-y-4">


          {appointments.length === 0 ? (

            <p className="text-gray-500">
              Henüz randevu bulunmuyor.
            </p>


          ) : (


            appointments.map((item,index)=>(


              <div
                key={index}
                className="bg-gray-100 rounded-xl p-5"
              >


                <div className="flex justify-between">


                  <div>


                    <h3 className="font-bold text-lg">
                      👤 {item.customer}
                    </h3>


                    <p>
                      📞 {item.phone}
                    </p>


                    <p>
                      💇 {item.service}
                    </p>


                    <p>
                      📅 {item.date}
                    </p>


                    <p>
                      ⏰ {item.time}
                    </p>
<p>
  👩 {item.staff}
</p>

                  </div>




                  <div className="flex flex-col gap-3">


                    <select
                      value={item.status}
                      onChange={(e)=>
                        updateStatus(index,e.target.value)
                      }
                      className="border rounded-lg px-3 py-2"
                    >

                      <option value="Bekliyor">
                        🟡 Bekliyor
                      </option>


                      <option value="Tamamlandı">
                        🟢 Tamamlandı
                      </option>


                      <option value="İptal Edildi">
                        🔴 İptal Edildi
                      </option>


                    </select>



                    <Link
                      href={`/appointments/edit/${index}`}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg text-center"
                    >
                      ✏️ Düzenle
                    </Link>



                    <button
                      onClick={()=>deleteAppointment(index)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg"
                    >
                      🗑️ Sil
                    </button>


                  </div>


                </div>


              </div>


            ))

          )}


          </div>


        </div>


      </main>


    </div>

  );

}