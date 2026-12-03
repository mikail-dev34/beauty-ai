"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

export default function Customers() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [note, setNote] = useState("");

  const [editIndex, setEditIndex] = useState<number | null>(null);

  useEffect(() => {
    const savedCustomers = JSON.parse(
      localStorage.getItem("customers") || "[]"
    );

    setCustomers(savedCustomers);
  }, []);

  const saveCustomer = () => {
    if (!name || !phone) {
      alert("Lütfen ad ve telefon girin.");
      return;
    }

    let updatedCustomers;

    if (editIndex !== null) {
      updatedCustomers = [...customers];

      updatedCustomers[editIndex] = {
        name,
        phone,
        birthDate,
        note,
      };
    } else {
      updatedCustomers = [
        ...customers,
        {
          name,
          phone,
          birthDate,
          note,
        },
      ];
    }

    setCustomers(updatedCustomers);

    localStorage.setItem(
      "customers",
      JSON.stringify(updatedCustomers)
    );

    setName("");
    setPhone("");
    setBirthDate("");
    setNote("");

    setEditIndex(null);
    setShowForm(false);
  };


  const editCustomer = (index: number) => {
    const customer = customers[index];

    setName(customer.name);
    setPhone(customer.phone);
    setBirthDate(customer.birthDate);
    setNote(customer.note);

    setEditIndex(index);
    setShowForm(true);
  };


  const deleteCustomer = (index: number) => {
    const updatedCustomers = customers.filter(
      (_, i) => i !== index
    );

    setCustomers(updatedCustomers);

    localStorage.setItem(
      "customers",
      JSON.stringify(updatedCustomers)
    );
  };


  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <main className="flex-1 p-8">

        <h1 className="text-3xl font-bold">
          Müşteri Yönetimi
        </h1>

        <p className="text-gray-500 mt-2">
          Müşterilerinizi yönetin.
        </p>


        <div className="bg-white rounded-2xl shadow mt-8 p-6">

          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-5 py-3 rounded-xl"
          >
            ➕ Yeni Müşteri
          </button>


          {showForm && (

            <div className="mt-6 space-y-4">

              <input
                placeholder="Müşteri Adı"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                className="w-full border rounded-xl p-3"
              />


              <input
                placeholder="Telefon"
                value={phone}
                onChange={(e)=>setPhone(e.target.value)}
                className="w-full border rounded-xl p-3"
              />


              <input
                type="date"
                value={birthDate}
                onChange={(e)=>setBirthDate(e.target.value)}
                className="w-full border rounded-xl p-3"
              />


              <textarea
                placeholder="Not"
                value={note}
                onChange={(e)=>setNote(e.target.value)}
                className="w-full border rounded-xl p-3"
              />


              <button
                onClick={saveCustomer}
                className="bg-green-600 text-white px-5 py-3 rounded-xl"
              >
                💾 Kaydet
              </button>

            </div>

          )}



          <div className="mt-8 space-y-4">


            {customers.length === 0 ? (

              <p className="text-gray-500">
                Henüz müşteri bulunmuyor.
              </p>

            ) : (

              customers.map((customer,index)=>(

                <div
                  key={index}
                  className="bg-gray-100 rounded-xl p-4"
                >

                  <h3 className="font-bold text-lg">
                    {customer.name}
                  </h3>


                  <p>
                    📞 {customer.phone}
                  </p>


                  <p>
                    🎂 {customer.birthDate}
                  </p>


                  <p>
                    📝 {customer.note}
                  </p>


                  <div className="mt-4">

                    <button
                      onClick={()=>editCustomer(index)}
                      className="bg-yellow-500 text-white px-4 py-2 rounded-xl mr-3"
                    >
                      ✏️ Düzenle
                    </button>


                    <button
                      onClick={()=>deleteCustomer(index)}
                      className="bg-red-600 text-white px-4 py-2 rounded-xl"
                    >
                      🗑️ Sil
                    </button>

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