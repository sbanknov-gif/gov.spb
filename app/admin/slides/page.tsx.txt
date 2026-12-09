"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import ImageUpload from "@/components/ImageUpload";

export default function AdminSlides() {
  const [list, setList] = useState<any[]>([]);
  const [newSlide, setNewSlide] = useState({ image_url: "", title: "", subtitle: "", sort_order: 0, active: true });
  const sb = createClient();

  async function load() {
    const { data } = await sb.from("slides").select("*").order("sort_order");
    setList(data || []);
  }
  useEffect(() => { load(); }, []);

  async function add() {
    if (!newSlide.image_url) { alert("Загрузите фото"); return; }
    await sb.from("slides").insert(newSlide);
    setNewSlide({ image_url: "", title: "", subtitle: "", sort_order: list.length + 1, active: true });
    load();
  }

  async function del(id: string) {
    if (!confirm("Удалить слайд?")) return;
    await sb.from("slides").delete().eq("id", id);
    load();
  }

  async function toggle(id: string, active: boolean) {
    await sb.from("slides").update({ active }).eq("id", id);
    load();
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Слайдер</h1>

      <div className="bg-white p-5 rounded-xl border mb-6 space-y-2">
        <h2 className="font-semibold">Добавить слайд</h2>
        <input value={newSlide.title} onChange={e => setNewSlide({ ...newSlide, title: e.target.value })} placeholder="Заголовок" className="w-full px-3 py-2 border rounded" />
        <input value={newSlide.subtitle} onChange={e => setNewSlide({ ...newSlide, subtitle: e.target.value })} placeholder="Подзаголовок" className="w-full px-3 py-2 border rounded" />
        <ImageUpload value={newSlide.image_url} onChange={url => setNewSlide({ ...newSlide, image_url: url })} />
        <button onClick={add} className="bg-steel text-white px-5 py-2 rounded">Добавить</button>
      </div>

      <div className="space-y-3">
        {list.map(s => (
          <div key={s.id} className="bg-white p-4 rounded-xl border flex gap-4 items-center">
            {s.image_url && <img src={s.image_url} alt="" className="w-32 h-20 object-cover rounded" />}
            <div className="flex-1">
              <div className="font-medium">{s.title}</div>
              <div className="text-sm text-gray-500">{s.subtitle}</div>
              <div className="text-xs text-gray-400">Порядок: {s.sort_order}</div>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={s.active} onChange={e => toggle(s.id, e.target.checked)} /> Активен
            </label>
            <button onClick={() => del(s.id)} className="text-red-600 text-sm">Удалить</button>
          </div>
        ))}
        {!list.length && <p className="text-gray-500 text-sm">Нет слайдов.</p>}
      </div>
    </div>
  );
}
