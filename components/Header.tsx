"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Search, Globe, Eye, Menu, X } from "lucide-react";

const menu = [
  { href: "/", label: "Главная" },
  { href: "/governor", label: "Губернатор" },
  { href: "/government", label: "Правительство" },
  { href: "/committees", label: "Комитеты" },
  { href: "/news", label: "Новости" },
  { href: "/documents", label: "Документы" },
  { href: "/photos", label: "Фотографии" },
  { href: "/civil-service", label: "Госслужба" },
  { href: "/contacts", label: "Контакты" },
  { href: "/appeal", label: "Приёмная" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <header className="sticky top-0 z-50">
      <div className={`bg-white border-b border-gray-blue transition-all ${scrolled ? "h-0 overflow-hidden opacity-0" : "opacity-100"}`}>
        <div className="container-content flex items-center justify-between py-3 gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-steel text-white flex items-center justify-center font-bold">СП</div>
            <div className="hidden sm:block">
              <div className="text-sm font-semibold text-graphite">Правительство</div>
              <div className="text-xs text-steel">Санкт-Петербурга</div>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/login" className="text-xs text-steel hover:underline hidden sm:block">Вход</Link>
            <button className="p-2 hover:bg-gray-blue-light rounded-full"><Search className="w-5 h-5 text-steel" /></button>
            <button className="px-3 py-2 hover:bg-gray-blue-light rounded-full text-sm font-medium text-steel flex items-center gap-1"><Globe className="w-4 h-4" />RU</button>
            <button className="p-2 hover:bg-gray-blue-light rounded-full"><Eye className="w-5 h-5 text-steel" /></button>
            <button onClick={() => setMobile(true)} className="lg:hidden p-2"><Menu className="w-5 h-5 text-steel" /></button>
          </div>
        </div>
      </div>
      <div className="bg-steel text-white shadow-md">
        <div className="container-content hidden lg:flex overflow-x-auto no-scrollbar">
          {menu.map(m => (
            <Link key={m.href} href={m.href} className="px-4 py-4 text-sm font-medium hover:bg-steel-dark whitespace-nowrap">{m.label}</Link>
          ))}
        </div>
        <div className="container-content lg:hidden py-3 text-sm font-semibold">Правительство СПб</div>
      </div>
      {mobile && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobile(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-steel">Меню</span>
              <button onClick={() => setMobile(false)}><X className="w-5 h-5" /></button>
            </div>
            {menu.map(m => (
              <Link key={m.href} href={m.href} onClick={() => setMobile(false)} className="block py-3 px-4 hover:bg-gray-blue-light rounded-lg">{m.label}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
