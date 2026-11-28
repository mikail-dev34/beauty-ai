export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-8">

          <div>
            <h3 className="text-2xl font-bold">
              BeautyAI
            </h3>

            <p className="mt-4 text-gray-400">
              Güzellik salonları için akıllı yönetim sistemi.
            </p>
          </div>


          <div>
            <h4 className="font-bold">
              Ürün
            </h4>

            <ul className="mt-4 space-y-2 text-gray-400">
              <li>Özellikler</li>
              <li>Fiyatlar</li>
              <li>Demo</li>
            </ul>
          </div>


          <div>
            <h4 className="font-bold">
              Destek
            </h4>

            <ul className="mt-4 space-y-2 text-gray-400">
              <li>Yardım</li>
              <li>İletişim</li>
              <li>Gizlilik</li>
            </ul>
          </div>

        </div>


        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-400">
          © 2026 BeautyAI. Tüm hakları saklıdır.
        </div>


      </div>
    </footer>
  );
}