import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
export const revalidate = 60;

export default async function GovernmentPage() {
  const { data: committees } = await sb.from("committees").select("*").order("sort_order");
  return (
    <div className="container-content py-12">
      <h1 className="text-4xl font-bold mb-2">Правительство Санкт-Петербурга</h1>
      <p className="text-gray-600 mb-8 max-w-3xl">
        Высший исполнительный орган государственной власти города. Обеспечивает исполнение законов и указов, управляет городским хозяйством.
      </p>

      <h2 className="text-2xl font-bold mb-4">Состав Правительства</h2>
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        <div className="bg-white border rounded-xl p-5">
          <div className="w-16 h-16 bg-steel rounded-full mb-3" />
          <div className="font-bold">Иванов И.И.</div>
          <div className="text-sm text-gray-600">Губернатор Санкт-Петербурга</div>
        </div>
        <div className="bg-white border rounded-xl p-5">
          <div className="w-16 h-16 bg-steel rounded-full mb-3" />
          <div className="font-bold">Петров П.П.</div>
          <div className="text-sm text-gray-600">Вице-губернатор</div>
        </div>
        <div className="bg-white border rounded-xl p-5">
          <div className="w-16 h-16 bg-steel rounded-full mb-3" />
          <div className="font-bold">Сидорова А.С.</div>
          <div className="text-sm text-gray-600">Вице-губернатор</div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-4">Структура исполнительных органов</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {(committees || []).map((c: any) => (
          <Link key={c.id} href={`/committees/${c.slug}`} className="bg-gray-blue-light rounded-lg p-4 text-sm font-medium hover:bg-gray-blue">
            {c.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
