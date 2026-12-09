import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

export default async function CommitteePage({ params }: { params: { slug: string } }) {
  const { data: c } = await sb.from("committees").select("*").eq("slug", params.slug).single();
  if (!c) return notFound();

  return (
    <div>
      <div className="h-64 bg-steel relative">
        <div className="absolute inset-0 flex items-end">
          <div className="container-content pb-6 text-white">
            <h1 className="text-3xl md:text-4xl font-bold">{c.title}</h1>
          </div>
        </div>
      </div>
      <div className="container-content py-12 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">Описание</h2>
          <p className="text-gray-600 mb-6">{c.description}. Комитет осуществляет государственную политику в соответствующей сфере.</p>
          <h2 className="text-2xl font-bold mb-4">Направления деятельности</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Разработка и реализация городских программ</li>
            <li>Контроль качества предоставляемых услуг</li>
            <li>Взаимодействие с подведомственными учреждениями</li>
          </ul>
        </div>
        <aside className="bg-gray-blue-light p-6 rounded-xl h-fit">
          <h3 className="font-semibold mb-3">Председатель</h3>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-full bg-steel text-white flex items-center justify-center font-bold">
              {(c.chairman || "?").split(" ").map((s: string) => s[0]).join("")}
            </div>
            <div>
              <div className="font-medium">{c.chairman || "Не указан"}</div>
              <div className="text-xs text-gray-500">Председатель комитета</div>
            </div>
          </div>
          <div className="border-t border-gray-blue pt-3 text-sm space-y-1 text-gray-600">
            <div>📞 {c.phone || "+7 (812) 000-00-00"}</div>
            <div>✉️ {c.email || "info@gov-spb.ru"}</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
