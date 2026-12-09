import { createClient } from "@supabase/supabase-js";
import Slider from "@/components/Slider";
import Link from "next/link";
import * as Icons from "lucide-react";

const sb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const revalidate = 60;

export default async function Home() {
  const { data: slides } = await sb.from("slides").select("*").eq("active", true).order("sort_order");
  const { data: news } = await sb.from("news").select("*").eq("published", true).order("created_at", { ascending: false }).limit(6);
  const { data: committees } = await sb.from("committees").select("*").order("sort_order").limit(8);
  const { data: stats } = await sb.from("stats").select("*").order("sort_order");
  const { data: events } = await sb.from("events").select("*").order("event_date").limit(3);
  const { data: docs } = await sb.from("documents").select("*").eq("published", true).order("doc_date", { ascending: false }).limit(5);

  return (
    <>
      <Slider slides={slides || []} />

      {/* Новости */}
      <section className="container-content py-16">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Новости</h2>
          <Link href="/news" className="text-steel hover:underline">Все новости →</Link>
        </div>
        {news && news.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-6">
            <Link href={`/news/${news[0].slug}`} className="lg:col-span-2 group">
              <img src={news[0].image_url} alt={news[0].title} className="w-full h-80 object-cover rounded-2xl mb-4" />
              <div className="text-xs text-steel uppercase font-semibold mb-1">{news[0].category} · {new Date(news[0].created_at).toLocaleDateString("ru")}</div>
              <h3 className="text-2xl font-bold group-hover:text-steel">{news[0].title}</h3>
              <p className="text-gray-600 mt-2">{news[0].excerpt}</p>
            </Link>
            <div className="space-y-4">
              {news.slice(1, 5).map(n => (
                <Link key={n.id} href={`/news/${n.slug}`} className="block border-b border-gray-blue pb-4 group">
                  <div className="text-xs text-steel uppercase font-semibold">{n.category}</div>
                  <h4 className="font-semibold group-hover:text-steel">{n.title}</h4>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-gray-500">Пока нет новостей. Добавьте их в админке.</p>
        )}
      </section>

      {/* Направления */}
      <section className="bg-gray-blue-light py-16">
        <div className="container-content">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Основные направления</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(committees || []).map((c: any) => {
              const Icon = (Icons as any)[c.icon] || Icons.Circle;
              return (
                <Link key={c.id} href={`/committees/${c.slug}`} className="bg-white p-6 rounded-xl hover:shadow-lg transition">
                  <Icon className="w-8 h-8 text-steel mb-3" />
                  <h3 className="font-semibold mb-1">{c.title}</h3>
                  <p className="text-sm text-gray-600">{c.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Статистика */}
      <section className="container-content py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Санкт-Петербург в цифрах</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {(stats || []).map((s: any) => (
            <div key={s.id} className="bg-steel text-white p-6 rounded-xl">
              <div className="text-sm opacity-80">{s.label}</div>
              <div className="text-3xl font-bold">{s.value}</div>
              <div className="text-xs opacity-70">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Мероприятия */}
      <section className="bg-gray-blue-light py-16">
        <div className="container-content">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Ближайшие мероприятия</h2>
          <div className="space-y-3">
            {(events || []).map((e: any) => (
              <div key={e.id} className="bg-white p-5 rounded-xl border border-gray-blue">
                <h3 className="font-semibold">{e.title}</h3>
                <p className="text-sm text-gray-600">{e.description}</p>
                <div className="text-sm text-steel font-medium mt-2">{e.event_date} · {e.event_time}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Документы */}
      <section className="container-content py-16">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Последние документы</h2>
          <Link href="/documents" className="text-steel hover:underline">Все документы →</Link>
        </div>
        <div className="bg-white border border-gray-blue rounded-xl divide-y divide-gray-blue">
          {(docs || []).map((d: any) => (
            <Link key={d.id} href={`/documents/${d.slug}`} className="flex items-center gap-4 p-4 hover:bg-gray-blue-light">
              <Icons.FileText className="w-6 h-6 text-steel" />
              <div className="flex-1">
                <div className="font-medium">{d.title}</div>
                <div className="text-xs text-gray-500">{d.doc_type} {d.number} · {d.doc_date}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Приёмная */}
      <section className="container-content py-16">
        <div className="bg-steel rounded-2xl p-8 md:p-12 text-white">
          <h2 className="text-3xl font-bold mb-3">Смольный.com</h2>
          <p className="text-lg text-white/90 mb-6 max-w-2xl">Электронная приёмная Правительства Санкт-Петербурга.</p>
          <Link href="/appeal" className="inline-block bg-white text-steel font-semibold px-6 py-3 rounded-lg">Направить обращение →</Link>
        </div>
      </section>
    </>
  );
}
