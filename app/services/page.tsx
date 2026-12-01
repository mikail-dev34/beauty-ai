"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

const defaultServices = [
  {
    id: 1,
    name: "Cilt Bakımı",
    duration: 60,
    price: 1500,
  },
  {
    id: 2,
    name: "Leke Protokolü",
    duration: 90,
    price: 2500,
  },
  {
    id: 3,
    name: "Bölgesel İncelme",
    duration: 60,
    price: 3000,
  },
  {
    id: 4,
    name: "Lazer Epilasyon",
    duration: 45,
    price: 1200,
  },
  {
    id: 5,
    name: "İğneli Epilasyon",
    duration: 60,
    price: 1800,
  },
  {
    id: 6,
    name: "Kaş Laminasyonu",
    duration: 45,
    price: 900,
  },
];


export default function Services() {

  const [services, setServices] = useState<any[]>([]);

  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");
  const [price, setPrice] = useState("");

  const [editId, setEditId] = useState<number | null>(null);


  useEffect(() => {

    const savedServices = localStorage.getItem("services");

    if (savedServices) {
      setServices(JSON.parse(savedServices));
    } else {
      setServices(defaultServices);

      localStorage.setItem(
        "services",
        JSON.stringify(defaultServices)
      );
    }

  }, []);



  const saveService = () => {

    if (!name || !duration || !price) {
      return;
    }


    let updatedServices;


    if (editId) {

      updatedServices = services.map((service) =>
        service.id === editId
          ? {
              ...service,
              name,
              duration: Number(duration),
              price: Number(price),
            }
          : service
      );

    } else {

      const newService = {
        id: Date.now(),
        name,
        duration: Number(duration),
        price: Number(price),
      };

      updatedServices = [
        ...services,
        newService,
      ];

    }


    setServices(updatedServices);

    localStorage.setItem(
      "services",
      JSON.stringify(updatedServices)
    );


    setName("");
    setDuration("");
    setPrice("");
    setEditId(null);
    setShowForm(false);

  };



  const deleteService = (id:number) => {

    const updatedServices = services.filter(
      (service) => service.id !== id
    );


    setServices(updatedServices);


    localStorage.setItem(
      "services",
      JSON.stringify(updatedServices)
    );

  };



  const editService = (service:any) => {

    setEditId(service.id);

    setName(service.name);
    setDuration(String(service.duration));
    setPrice(String(service.price));

    setShowForm(true);

  };



  return (

    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />


      <main className="flex-1 p-8">

        <h1 className="text-3xl font-bold">
          Hizmet Yönetimi
        </h1>


        <p className="text-gray-500 mt-2">
          Güzellik merkezinizde sunduğunuz hizmetleri yönetin.
        </p>



        <div className="bg-white rounded-2xl shadow mt-8 p-6">


          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-5 py-3 rounded-xl"
          >
            ➕ Yeni Hizmet
          </button>



          {showForm && (

            <div className="mt-6 space-y-4">


              <input
                placeholder="Hizmet adı"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                className="w-full p-3 border rounded-xl"
              />


              <input
                placeholder="Süre (dakika)"
                value={duration}
                onChange={(e)=>setDuration(e.target.value)}
                className="w-full p-3 border rounded-xl"
              />


              <input
                placeholder="Fiyat"
                value={price}
                onChange={(e)=>setPrice(e.target.value)}
                className="w-full p-3 border rounded-xl"
              />


              <button
                onClick={saveService}
                className="bg-green-600 text-white px-5 py-3 rounded-xl"
              >
                Kaydet
              </button>


            </div>

          )}




          <div className="mt-8 space-y-4">


            {services.map((service)=>(

              <div
                key={service.id}
                className="flex justify-between items-center bg-gray-100 rounded-xl p-4"
              >


                <div>

                  <h3 className="font-bold text-lg">
                    {service.name}
                  </h3>


                  <p className="text-gray-500">
                    {service.duration} dakika
                  </p>

                </div>



                <div className="flex items-center gap-3">


                  <span className="font-bold">
                    ₺{service.price}
                  </span>


                  <button
                    onClick={()=>editService(service)}
                    className="bg-yellow-500 text-white px-3 py-2 rounded-lg"
                  >
                    ✏️
                  </button>


                  <button
                    onClick={()=>deleteService(service.id)}
                    className="bg-red-500 text-white px-3 py-2 rounded-lg"
                  >
                    🗑️
                  </button>


                </div>


              </div>

            ))}


          </div>


        </div>


      </main>


    </div>

  );

}