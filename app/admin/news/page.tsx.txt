"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";

export default function AdminNews() {
  const [list, setList] = useState<any[]>([]);
  const sb = createClient();
  async function load() {
    const { data } = await sb.from("news").select("*").order("created_at", { ascending: false });
    setList(data || []);
  }
  useEffect(() => { load(); }, []);
  async function del(id: string) {
    if (!confirm("Удалить?")) return;
    await sb.from("news").delete().eq("id", id);
    load();
  }
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Новости</h1>
        <Link href="/admin/news/new" className="bg-steel text-white px-5 py-2.5 rounded-lg">+ Добавить</Link>
      </div>
      <div className="bg-white rounded-xl border divide-y">
        {list.map(n => (
          <div key={n.id} className="p-4 flex justify-between items-center">
            <div>
              <div className="font-medium">{n.title}</div>
              <div className="text-xs text-gray-500">{n.category} · {new Date(n.created_at).toLocaleDateString("ru")} · {n.published ? "✅ Опубликовано" : "⏸ Черновик"}</div>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/news/${n.id}`} className="text-sm text-steel hover:underline">Ред.</Link>
              <button onClick={() => del(n.id)} className="text-sm text-red-600 hover:underline">Удалить</button>
            </div>
          </div>
        ))}
        {!list.length && <div className="p-6 text-gray-500 text-sm">Нет новостей. Добавьте первую.</div>}
      </div>
    </div>
  );
}
