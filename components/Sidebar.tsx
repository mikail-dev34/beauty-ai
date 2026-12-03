import Link from "next/link";
export default function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-gray-950 text-white p-6 flex flex-col">

      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold">
          BeautyAI
        </h1>

        <p className="text-gray-400 text-sm mt-2">
          Salon Yönetim Sistemi
        </p>
      </div>


      {/* Menü */}
      <nav className="space-y-3 flex-1">

       <Link 
  href="/dashboard"
  className="flex items-center gap-3 bg-blue-600 rounded-xl px-4 py-3"
>
  📊
  <span>Dashboard</span>
</Link>

     <Link
  href="/appointments"
  className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-800"
>
  📅
  <span>Randevular</span>
</Link>


        <Link
  href="/customers"
  className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-800"
>
  👥
  <span>Müşteriler</span>
</Link>


        <a className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-800">
          👩
          <span>Personel</span>
        </a>


        <Link
  href="/services"
  className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-800"
>
  💆
  <span>Hizmetler</span>
</Link>

        <a className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-800">
          💰
          <span>Gelirler</span>
        </a>


        <a className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-800">
          ⚙️
          <span>Ayarlar</span>
        </a>

      </nav>


      {/* Alt bölüm */}
      <div className="border-t border-gray-800 pt-5">

        <button className="w-full text-left rounded-xl px-4 py-3 hover:bg-gray-800">
          🚪 Çıkış
        </button>

      </div>


    </aside>
  );
}