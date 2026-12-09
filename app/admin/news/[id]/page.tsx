"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/lib/supabase";
import ImageUpload from "@/components/ImageUpload";

export default function EditNews() {
  const { id } = useParams();
  const router = useRouter();
  const [f, setF] = useState<any>(null);

  useEffect(() => {
    createClient().from("news").select("*").eq("id", id).single().then(({ data }) => setF(data));
  }, [id]);

  async function save() {
    const { error } = await createClient().from("news").update(f).eq("id", id);
    if (error) alert(error.message); else router.push("/admin/news");
  }

  if (!f) return <div>Загрузка...</div>;
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Редактировать новость</h1>
      <div className="bg-white p-6 rounded-xl border space-y-3">
        <input value={f.slug} onChange={e => setF({ ...f, slug: e.target.value })} className="w-full px-4 py-2 border rounded" />
        <input value={f.title} onChange={e => setF({ ...f, title: e.target.value })} className="w-full px-4 py-2 border rounded" />
        <textarea value={f.excerpt} onChange={e => setF({ ...f, excerpt: e.target.value })} className="w-full px-4 py-2 border rounded" rows={2} />
        <textarea value={f.content} onChange={e => setF({ ...f, content: e.target.value })} className="w-full px-4 py-2 border rounded" rows={8} />
        <ImageUpload value={f.image_url} onChange={url => setF({ ...f, image_url: url })} />
        <button onClick={save} className="bg-steel text-white px-6 py-2.5 rounded-lg">Сохранить</button>
      </div>
    </div>
  );
}
