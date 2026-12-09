"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";

export default function AdminSettings() {
  const [formspreeId, setFormspreeId] = useState("meakonad");
  const [blocks, setBlocks] = useState<any>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sb = createClient();
    sb.from("settings").select("*").then(({ data }) => {
      data?.forEach((row: any) => {
        if (row.key === "formspree_id") setFormspreeId(typeof row.value === "string" ? row.value : "meakonad");
        if (row.key === "homepage_blocks") setBlocks(row.value || {});
      });
    });
  }, []);

  async function save() {
    const sb = createClient();
    await sb.from("settings").upsert({ key: "formspree_id", value: formspreeId });
    await sb.from("settings").upsert({ key: "homepage_blocks", value: blocks });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function toggleBlock(k: string) {
    setBlocks({ ...blocks, [k]: !blocks[k] });
  }

  const blockLabels: any = {
    slider: "Слайдер", news: "Новости", directions: "Направления",
    stats: "Статистика", events: "Мероприятия", documents: "Документы", appeal: "Приёмная"
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Настройки</h1>

      <div className="bg-white p-6 rounded-xl border mb-4">
        <h2 className="font-semibold mb-2">Formspree (приёмная)</h2>
        <p className="text-sm text-gray-500 mb-2">ID формы из formspree.io (например, xyzabcde)</p>
        <input
          value={formspreeId}
          onChange={e => setFormspreeId(e.target.value)}
          className="w-full px-3 py-2 border rounded"
          placeholder="meakonad"
        />
      </div>

      <div className="bg-white p-6 rounded-xl border mb-4">
        <h2 className="font-semibold mb-3">Блоки главной страницы</h2>
        {Object.keys(blockLabels).map(k => (
          <label key={k} className="flex items-center gap-2 mb-2 text-sm">
            <input type="checkbox" checked={!!blocks[k]} onChange={() => toggleBlock(k)} /> {blockLabels[k]}
          </label>
        ))}
      </div>

      <button onClick={save} className="bg-steel text-white px-6 py-2.5 rounded-lg">Сохранить настройки</button>
      {saved && <span className="ml-3 text-green-600 text-sm">✅ Сохранено</span>}
    </div>
  );
}
