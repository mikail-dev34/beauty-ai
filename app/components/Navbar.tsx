export default function Navbar() {
  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">
          BeautyAI
        </div>

        {/* Menü */}
        <div className="hidden gap-8 md:flex">
          <a href="#" className="text-gray-600 hover:text-blue-600 transition">
            Özellikler
          </a>

          <a href="#" className="text-gray-600 hover:text-blue-600 transition">
            Fiyatlar
          </a>

          <a href="#" className="text-gray-600 hover:text-blue-600 transition">
            Demo
          </a>
        </div>

        {/* Sağ Buton */}
        <button className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 transition">
          Giriş Yap
        </button>
      </div>
    </nav>
  );
}4