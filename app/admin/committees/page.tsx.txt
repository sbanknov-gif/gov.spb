"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";

export default function AdminCommittees() {
  const [list, setList] = useState<any[]>([]);
  const sb = createClient();

  async function load() {
    const { data } = await sb.from("committees").select("*").order("sort_order");
    setList(data || []);
  }
  useEffect(() => { load(); }, []);

  async function update(item: any) {
    await sb.from("committees").update({
      title: item.title, description: item.description,
      chairman: item.chairman, phone: item.phone, email: item.email,
    }).eq("id", item.id);
    alert("Сохранено");
  }

  function change(id: string, field: string, value: string) {
    setList(prev => prev.map(x => x.id === id ? { ...x, [field]: value } : x));
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Комитеты</h1>
      <div className="space-y-4">
        {list.map(c => (
          <div key={c.id} className="bg-white p-5 rounded-xl border space-y-2">
            <input value={c.title} onChange={e => change(c.id, "title", e.target.value)} className="w-full px-3 py-2 border rounded font-semibold" />
            <input value={c.chairman || ""} onChange={e => change(c.id, "chairman", e.target.value)} placeholder="Председатель" className="w-full px-3 py-2 border rounded text-sm" />
            <input value={c.description || ""} onChange={e => change(c.id, "description", e.target.value)} placeholder="Описание" className="w-full px-3 py-2 border rounded text-sm" />
            <div className="grid grid-cols-2 gap-2">
              <input value={c.phone || ""} onChange={e => change(c.id, "phone", e.target.value)} placeholder="Телефон" className="px-3 py-2 border rounded text-sm" />
              <input value={c.email || ""} onChange={e => change(c.id, "email", e.target.value)} placeholder="Email" className="px-3 py-2 border rounded text-sm" />
            </div>
            <button onClick={() => update(c)} className="bg-steel text-white px-4 py-2 rounded text-sm">Сохранить</button>
          </div>
        ))}
      </div>
    </div>
  );
}
