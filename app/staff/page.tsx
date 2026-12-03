"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

export default function Staff() {

  const [staff, setStaff] = useState<any[]>([]);

  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [specialty, setSpecialty] = useState("");

  const [editIndex, setEditIndex] = useState<number | null>(null);



  useEffect(() => {

    const savedStaff =
      JSON.parse(localStorage.getItem("staff") || "[]");

    setStaff(savedStaff);

  }, []);





  const saveStaff = () => {


    if(!name || !specialty){

      alert("Lütfen isim ve uzmanlık girin.");

      return;

    }



    let updatedStaff;



    if(editIndex !== null){


      updatedStaff = [...staff];


      updatedStaff[editIndex] = {

        name,
        phone,
        specialty

      };


    } else {


      updatedStaff = [

        ...staff,

        {

          name,
          phone,
          specialty

        }

      ];


    }




    setStaff(updatedStaff);



    localStorage.setItem(
      "staff",
      JSON.stringify(updatedStaff)
    );



    setName("");
    setPhone("");
    setSpecialty("");

    setEditIndex(null);

    setShowForm(false);


  };





  const editStaff = (index:number)=>{


    const person = staff[index];


    setName(person.name);

    setPhone(person.phone);

    setSpecialty(person.specialty);


    setEditIndex(index);

    setShowForm(true);


  };






  const deleteStaff = (index:number)=>{


    const updatedStaff =
      staff.filter((_,i)=>i !== index);



    setStaff(updatedStaff);



    localStorage.setItem(
      "staff",
      JSON.stringify(updatedStaff)
    );


  };






  return (

    <div className="flex min-h-screen bg-gray-100">


      <Sidebar />


      <main className="flex-1 p-8">


        <h1 className="text-3xl font-bold">
          Personel Yönetimi
        </h1>


        <p className="text-gray-500 mt-2">
          Salon çalışanlarını yönetin.
        </p>




        <div className="bg-white rounded-2xl shadow p-6 mt-8">


          <button

            onClick={()=>setShowForm(!showForm)}

            className="bg-blue-600 text-white px-5 py-3 rounded-xl"

          >

            ➕ Yeni Personel

          </button>





          {showForm && (

            <div className="mt-6 space-y-4">


              <input

                placeholder="Personel adı"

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

                placeholder="Uzmanlık"

                value={specialty}

                onChange={(e)=>setSpecialty(e.target.value)}

                className="w-full border rounded-xl p-3"

              />



              <button

                onClick={saveStaff}

                className="bg-green-600 text-white px-5 py-3 rounded-xl"

              >

                💾 Kaydet

              </button>


            </div>

          )}







          <div className="mt-8 space-y-4">



            {staff.map((person,index)=>(



              <div

                key={index}

                className="bg-gray-100 rounded-xl p-4"

              >



                <h3 className="font-bold text-lg">

                  👩 {person.name}

                </h3>



                <p>
                  📞 {person.phone}
                </p>



                <p>
                  ✂️ {person.specialty}
                </p>




                <button

                  onClick={()=>editStaff(index)}

                  className="mt-4 mr-3 bg-yellow-500 text-white px-4 py-2 rounded-xl"

                >

                  ✏️ Düzenle

                </button>





                <button

                  onClick={()=>deleteStaff(index)}

                  className="mt-4 bg-red-600 text-white px-4 py-2 rounded-xl"

                >

                  🗑️ Sil

                </button>




              </div>


            ))}



          </div>


        </div>


      </main>


    </div>

  );

}