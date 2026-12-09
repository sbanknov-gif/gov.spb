"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { LayoutDashboard, Newspaper, FileText, Building2, Image as Img, Settings, LogOut } from "lucide-react";

const items = [
  { href: "/admin", label: "Дашборд", icon: LayoutDashboard },
  { href: "/admin/news", label: "Новости", icon: Newspaper },
  { href: "/admin/documents", label: "Документы", icon: FileText },
  { href: "/admin/committees", label: "Комитеты", icon: Building2 },
  { href: "/admin/slides", label: "Слайдер", icon: Img },
  { href: "/admin/settings", label: "Настройки", icon: Settings },
];

export default function AdminSidebar() {
  const path = usePathname();
  const router = useRouter();
  async function logout() {
    await createClient().auth.signOut();
    router.push("/login");
    router.refresh();
  }
  return (
    <aside className="w-64 bg-graphite text-white p-4 min-h-screen">
      <div className="font-bold text-lg mb-6">Админка</div>
      <nav className="space-y-1">
        {items.map(i => (
          <Link key={i.href} href={i.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${path === i.href ? "bg-steel" : "hover:bg-white/10"}`}>
            <i.icon className="w-4 h-4" />{i.label}
          </Link>
        ))}
      </nav>
      <button onClick={logout} className="mt-8 flex items-center gap-3 px-3 py-2 text-sm text-red-300 hover:bg-white/10 rounded-lg w-full">
        <LogOut className="w-4 h-4" /> Выйти
      </button>
    </aside>
  );
}
