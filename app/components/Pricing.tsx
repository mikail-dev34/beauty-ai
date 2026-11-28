export default function Pricing() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">
            Size Uygun Paketi Seçin
          </h2>

          <p className="mt-4 text-gray-600">
            Salonunuz için ihtiyacınız olan tüm özellikler tek yerde.
          </p>
        </div>


        <div className="grid md:grid-cols-3 gap-8">


          <div className="bg-white rounded-2xl p-8 shadow-md">
            <h3 className="text-2xl font-bold">
              Başlangıç
            </h3>

            <p className="mt-4 text-4xl font-bold">
              Ücretsiz
            </p>

            <ul className="mt-6 space-y-3 text-gray-600">
              <li>✓ Randevu Yönetimi</li>
              <li>✓ Müşteri Takibi</li>
              <li>✓ Temel Raporlar</li>
            </ul>

            <button className="mt-8 w-full rounded-lg bg-gray-900 py-3 text-white">
              Başla
            </button>
          </div>



          <div className="bg-blue-600 text-white rounded-2xl p-8 shadow-xl">

            <h3 className="text-2xl font-bold">
              Profesyonel
            </h3>

            <p className="mt-4 text-4xl font-bold">
              499 TL
            </p>

            <ul className="mt-6 space-y-3">
              <li>✓ Tüm Başlangıç Özellikleri</li>
              <li>✓ Gelir Analizi</li>
              <li>✓ Personel Yönetimi</li>
            </ul>

            <button className="mt-8 w-full rounded-lg bg-white py-3 text-blue-600">
              Başla
            </button>

          </div>




          <div className="bg-white rounded-2xl p-8 shadow-md">

            <h3 className="text-2xl font-bold">
              Premium
            </h3>

            <p className="mt-4 text-4xl font-bold">
              999 TL
            </p>

            <ul className="mt-6 space-y-3 text-gray-600">
              <li>✓ AI Asistan</li>
              <li>✓ Gelişmiş Raporlama</li>
              <li>✓ Öncelikli Destek</li>
            </ul>

            <button className="mt-8 w-full rounded-lg bg-gray-900 py-3 text-white">
              Başla
            </button>

          </div>


        </div>

      </div>
    </section>
  );
}