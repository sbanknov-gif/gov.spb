"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function EditDocument() {
  const { id } = useParams();
  const router = useRouter();
  const [f, setF] = useState<any>(null);

  useEffect(() => {
    createClient().from("documents").select("*").eq("id", id).single().then(({ data }) => setF(data));
  }, [id]);

  async function uploadPdf(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const sb = createClient();
    const path = `${Date.now()}-${file.name}`;
    const { error } = await sb.storage.from("documents").upload(path, file);
    if (!error) {
      const { data } = sb.storage.from("documents").getPublicUrl(path);
      setF((prev: any) => ({ ...prev, pdf_url: data.publicUrl }));
    }
  }

  async function save() {
    const { error } = await createClient().from("documents").update(f).eq("id", id);
    if (error) alert(error.message); else router.push("/admin/documents");
  }

  if (!f) return <div>Загрузка...</div>;
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Редактировать документ</h1>
      <div className="bg-white p-6 rounded-xl border space-y-3">
        <input value={f.slug} onChange={e => setF({ ...f, slug: e.target.value })} className="w-full px-4 py-2 border rounded" />
        <input value={f.title} onChange={e => setF({ ...f, title: e.target.value })} className="w-full px-4 py-2 border rounded" />
        <input value={f.number || ""} onChange={e => setF({ ...f, number: e.target.value })} className="w-full px-4 py-2 border rounded" />
        <select value={f.doc_type} onChange={e => setF({ ...f, doc_type: e.target.value })} className="w-full px-4 py-2 border rounded">
          {["Постановление","Распоряжение","Указ","Распоряжение Правительства","Проект НПА"].map(t => <option key={t}>{t}</option>)}
        </select>
        <input type="date" value={f.doc_date || ""} onChange={e => setF({ ...f, doc_date: e.target.value })} className="w-full px-4 py-2 border rounded" />
        <textarea value={f.description || ""} onChange={e => setF({ ...f, description: e.target.value })} className="w-full px-4 py-2 border rounded" rows={3} />
        <div>
          <label className="text-sm font-medium block mb-1">Заменить PDF</label>
          <input type="file" accept="application/pdf" onChange={uploadPdf} className="text-sm" />
          {f.pdf_url && <a href={f.pdf_url} target="_blank" className="text-xs text-steel underline block mt-1">Текущий файл</a>}
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={f.published} onChange={e => setF({ ...f, published: e.target.checked })} /> Опубликовано
        </label>
        <button onClick={save} className="bg-steel text-white px-6 py-2.5 rounded-lg">Сохранить</button>
      </div>
    </div>
  );
}
