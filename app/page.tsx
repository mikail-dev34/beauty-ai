import Footer from "./components/Footer";
import Stats from "./components/Stats";4
import Pricing from "./components/Pricing";4
import Navbar from "./components/Navbar";
import Features from "./components/Features";
export default function Home() {
  return (
    <>
      <Navbar />

   <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl">

          <div>
            <h1 className="text-5xl font-bold text-gray-900">
              Güzellik Salonları İçin
              <br />
              Yeni Nesil Yönetim Sistemi
            </h1>

            <p className="mt-6 text-xl text-gray-600">
              Randevularınızı, müşterilerinizi ve personelinizi
              tek panelden kolayca yönetin.
            </p>
<div className="mt-8 flex gap-4 items-center">
              <button className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
                Ücretsiz Başla
              </button>

              <button className="rounded-lg border border-gray-300 px-6 py-3 text-gray-700 hover:bg-gray-100">
                Demo İzle
              </button>
            </div>
          </div>


          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-xl font-bold text-gray-800">
              BeautyAI Dashboard
            </h2>
            <p className="mt-2 text-sm text-gray-500">
  Salon performansınızı tek ekrandan takip edin.
</p>

            <div className="mt-6 space-y-4">
              <div className="rounded-lg bg-gray-100 p-4 flex justify-between">
  <span>📅 Bugünkü Randevular</span>
  <strong>24</strong>
</div>

              <div className="rounded-lg bg-gray-100 p-4 flex justify-between">
  <span>👥 Müşteri Yönetimi</span>
  <strong>156</strong>
</div>

             <div className="rounded-lg bg-gray-100 p-4 flex justify-between">
  <span>💰 Gelir Takibi</span>
  <strong>₺12.450</strong>
</div>
            </div>
          </div>

        </div>
      </main>
      <Features />
      <Pricing />
      <Stats />

<Footer />

</>
  );
}