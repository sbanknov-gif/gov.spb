"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";

export default function AdminDocuments() {
  const [list, setList] = useState<any[]>([]);
  const sb = createClient();

  async function load() {
    const { data } = await sb.from("documents").select("*").order("doc_date", { ascending: false });
    setList(data || []);
  }
  useEffect(() => { load(); }, []);

  async function del(id: string) {
    if (!confirm("Удалить документ?")) return;
    await sb.from("documents").delete().eq("id", id);
    load();
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Документы</h1>
        <Link href="/admin/documents/new" className="bg-steel text-white px-5 py-2.5 rounded-lg">+ Добавить</Link>
      </div>
      <div className="bg-white rounded-xl border divide-y">
        {list.map(d => (
          <div key={d.id} className="p-4 flex justify-between items-center">
            <div>
              <div className="font-medium">{d.title}</div>
              <div className="text-xs text-gray-500">{d.doc_type} {d.number} · {d.doc_date} · {d.published ? "✅" : "⏸"}</div>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/documents/${d.id}`} className="text-sm text-steel hover:underline">Ред.</Link>
              <button onClick={() => del(d.id)} className="text-sm text-red-600 hover:underline">Удалить</button>
            </div>
          </div>
        ))}
        {!list.length && <div className="p-6 text-gray-500 text-sm">Нет документов.</div>}
      </div>
    </div>
  );
}
