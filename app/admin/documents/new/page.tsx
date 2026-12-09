"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function NewDocument() {
  const [f, setF] = useState({
    slug: "", title: "", number: "", doc_type: "Постановление",
    doc_date: new Date().toISOString().slice(0, 10),
    description: "", pdf_url: "", published: true
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function uploadPdf(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    const sb = createClient();
    const path = `${Date.now()}-${file.name}`;
    const { error } = await sb.storage.from("documents").upload(path, file);
    if (!error) {
      const { data } = sb.storage.from("documents").getPublicUrl(path);
      setF(prev => ({ ...prev, pdf_url: data.publicUrl }));
    } else alert(error.message);
    setLoading(false);
  }

  async function save() {
    if (!f.title || !f.slug) { alert("Заполните title и slug"); return; }
    const { error } = await createClient().from("documents").insert(f);
    if (error) { alert(error.message); return; }
    router.push("/admin/documents");
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Новый документ</h1>
      <div className="bg-white p-6 rounded-xl border space-y-3">
        <input placeholder="Slug (например postanovlenie-101)" value={f.slug} onChange={e => setF({ ...f, slug: e.target.value })} className="w-full px-4 py-2 border rounded" />
        <input placeholder="Название документа" value={f.title} onChange={e => setF({ ...f, title: e.target.value })} className="w-full px-4 py-2 border rounded" />
        <input placeholder="Номер (№ 101)" value={f.number} onChange={e => setF({ ...f, number: e.target.value })} className="w-full px-4 py-2 border rounded" />
        <select value={f.doc_type} onChange={e => setF({ ...f, doc_type: e.target.value })} className="w-full px-4 py-2 border rounded">
          {["Постановление","Распоряжение","Указ","Распоряжение Правительства","Проект НПА"].map(t => <option key={t}>{t}</option>)}
        </select>
        <input type="date" value={f.doc_date} onChange={e => setF({ ...f, doc_date: e.target.value })} className="w-full px-4 py-2 border rounded" />
        <textarea placeholder="Описание" value={f.description} onChange={e => setF({ ...f, description: e.target.value })} className="w-full px-4 py-2 border rounded" rows={3} />
        <div>
          <label className="text-sm font-medium block mb-1">PDF-файл</label>
          <input type="file" accept="application/pdf" onChange={uploadPdf} className="text-sm" />
          {loading && <span className="text-xs text-gray-500 ml-2">Загрузка...</span>}
          {f.pdf_url && <a href={f.pdf_url} target="_blank" className="text-xs text-steel underline block mt-1">Загружен: {f.pdf_url.split("/").pop()}</a>}
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={f.published} onChange={e => setF({ ...f, published: e.target.checked })} /> Опубликовать
        </label>
        <button onClick={save} className="bg-steel text-white px-6 py-2.5 rounded-lg">Сохранить</button>
      </div>
    </div>
  );
}
