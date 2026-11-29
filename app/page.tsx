import Sidebar from "@/components/Sidebar";

export default function Dashboard() {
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

            <p className="text-gray-500">
              📅 Bugünkü Randevu
            </p>

            <h2 className="text-4xl font-bold mt-3">
              24
            </h2>

          </div>



          <div className="bg-white rounded-2xl shadow p-6">

            <p className="text-gray-500">
              👥 Toplam Müşteri
            </p>

            <h2 className="text-4xl font-bold mt-3">
              156
            </h2>

          </div>



          <div className="bg-white rounded-2xl shadow p-6">

            <p className="text-gray-500">
              💰 Aylık Gelir
            </p>

            <h2 className="text-4xl font-bold mt-3">
              ₺85.400
            </h2>

          </div>



          <div className="bg-white rounded-2xl shadow p-6">

            <p className="text-gray-500">
              ⭐ Ortalama Puan
            </p>

            <h2 className="text-4xl font-bold mt-3">
              4.9
            </h2>

          </div>


        </div>



        {/* Randevu Tablosu */}

        <div className="bg-white rounded-2xl shadow mt-10 p-6">


          <h2 className="text-2xl font-bold mb-6">
            Son Randevular
          </h2>



          <div className="space-y-4">


            <div className="flex justify-between bg-gray-100 rounded-xl p-4">

              <span>
                09:00 - Elif - Saç Kesimi
              </span>

              <span className="text-green-600 font-semibold">
                Tamamlandı
              </span>

            </div>



            <div className="flex justify-between bg-gray-100 rounded-xl p-4">

              <span>
                10:30 - Zeynep - Manikür
              </span>

              <span className="text-yellow-600 font-semibold">
                Bekliyor
              </span>

            </div>



            <div className="flex justify-between bg-gray-100 rounded-xl p-4">

              <span>
                13:00 - Ayşe - Cilt Bakımı
              </span>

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