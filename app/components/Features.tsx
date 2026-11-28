export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">
            Salonunuzu Tek Panelden Yönetin
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Randevu, müşteri ve gelir takibini kolayca kontrol edin.
          </p>
        </div>


        <div className="grid md:grid-cols-4 gap-6">

       <div className="rounded-2xl bg-white p-6 shadow-md hover:shadow-xl transition">4
            <div className="text-3xl">
              📅
            </div>

            <h3 className="mt-4 font-bold text-xl">
              Akıllı Randevu
            </h3>

            <p className="mt-2 text-gray-600">
              Randevularınızı kolayca planlayın ve takip edin.
            </p>
          </div>


     <div className="rounded-2xl bg-white p-6 shadow-md hover:shadow-xl transition">
            <div className="text-3xl">
              👥
            </div>

            <h3 className="mt-4 font-bold text-xl">
              Müşteri Yönetimi
            </h3>

            <p className="mt-2 text-gray-600">
              Müşteri bilgilerini ve geçmiş işlemleri yönetin.
            </p>
          </div>


          <div className="rounded-2xl bg-white p-6 shadow-md hover:shadow-xl transition">
            <div className="text-3xl">
              💰
            </div>

            <h3 className="mt-4 font-bold text-xl">
              Gelir Takibi
            </h3>

            <p className="mt-2 text-gray-600">
              Kazançlarınızı ve performansınızı analiz edin.
            </p>
          </div>

<div className="rounded-2xl bg-white p-6 shadow-md hover:shadow-xl transition">4
            <div className="text-3xl">
              🤖
            </div>

            <h3 className="mt-4 font-bold text-xl">
              AI Asistan
            </h3>

            <p className="mt-2 text-gray-600">
              İşletmeniz için akıllı öneriler alın.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}