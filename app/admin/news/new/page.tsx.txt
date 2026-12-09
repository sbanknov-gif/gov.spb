"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import ImageUpload from "@/components/ImageUpload";

export default function NewNews() {
  const [f, setF] = useState({ slug: "", title: "", excerpt: "", content: "", category: "Правительство", image_url: "", published: true });
  const router = useRouter();

  async function save() {
    if (!f.title || !f.slug) { alert("Заполните title и slug"); return; }
    const { error } = await createClient().from("news").insert(f);
    if (error) { alert(error.message); return; }
    router.push("/admin/news");
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Новая новость</h1>
      <div className="bg-white p-6 rounded-xl border space-y-3">
        <input placeholder="Slug (например my-news)" value={f.slug} onChange={e => setF({ ...f, slug: e.target.value })} className="w-full px-4 py-2 border rounded" />
        <input placeholder="Заголовок" value={f.title} onChange={e => setF({ ...f, title: e.target.value })} className="w-full px-4 py-2 border rounded" />
        <select value={f.category} onChange={e => setF({ ...f, category: e.target.value })} className="w-full px-4 py-2 border rounded">
          {["Губернатор","Правительство","Вице-губернаторы","Комитеты","Официальные заявления"].map(c => <option key={c}>{c}</option>)}
        </select>
        <textarea placeholder="Краткое описание" value={f.excerpt} onChange={e => setF({ ...f, excerpt: e.target.value })} className="w-full px-4 py-2 border rounded" rows={2} />
        <textarea placeholder="Полный текст" value={f.content} onChange={e => setF({ ...f, content: e.target.value })} className="w-full px-4 py-2 border rounded" rows={8} />
        <div>
          <label className="text-sm font-medium">Фото</label>
          <ImageUpload value={f.image_url} onChange={url => setF({ ...f, image_url: url })} />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={f.published} onChange={e => setF({ ...f, published: e.target.checked })} /> Опубликовать
        </label>
        <button onClick={save} className="bg-steel text-white px-6 py-2.5 rounded-lg">Сохранить</button>
      </div>
    </div>
  );
}
