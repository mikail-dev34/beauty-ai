"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menu = [
    {
      name: "Dashboard",
      icon: "📊",
      href: "/dashboard",
    },
    {
      name: "Randevular",
      icon: "📅",
      href: "/appointments",
    },
    {
      name: "Hizmetler",
      icon: "💆",
      href: "/services",
    },
    {
      name: "Müşteriler",
      icon: "👥",
      href: "/customers",
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-gray-950 text-white p-6 flex flex-col">

      <div className="mb-10">
        <h1 className="text-3xl font-bold">
          BeautyAI
        </h1>

        <p className="text-gray-400 text-sm mt-2">
          Salon Yönetim Sistemi
        </p>
      </div>

      <nav className="space-y-3 flex-1">
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
              pathname === item.href
                ? "bg-blue-600"
                : "hover:bg-gray-800"
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="border-t border-gray-800 pt-5">
        <button className="w-full text-left rounded-xl px-4 py-3 hover:bg-gray-800">
          🚪 Çıkış
        </button>
      </div>

    </aside>
  );
}