import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-graphite-dark text-white mt-20">
      <div className="container-content py-12 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold">СП</div>
            <div><div className="font-semibold">Правительство</div><div className="text-sm text-gray-400">Санкт-Петербурга</div></div>
          </div>
          <p className="text-sm text-gray-400">Смольный, Санкт-Петербург, 191124</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Разделы</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/governor" className="hover:text-white">Губернатор</Link></li>
            <li><Link href="/government" className="hover:text-white">Правительство</Link></li>
            <li><Link href="/committees" className="hover:text-white">Комитеты</Link></li>
            <li><Link href="/news" className="hover:text-white">Новости</Link></li>
            <li><Link href="/documents" className="hover:text-white">Документы</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Контакты</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>+7 (812) 000-00-00</li>
            <li>info@gov-spb.ru</li>
            <li><Link href="/appeal" className="text-white underline">Электронная приёмная →</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 text-center py-4 text-xs text-gray-500">© 2026 Правительство Санкт-Петербурга</div>
    </footer>
  );
}
