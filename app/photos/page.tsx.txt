import { createClient } from "@supabase/supabase-js";
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
export const revalidate = 60;

export default async function PhotosPage() {
  const { data: news } = await sb.from("news").select("image_url,title,created_at").eq("published", true).not("image_url", "is", null).limit(12);
  return (
    <div className="container-content py-12">
      <h1 className="text-4xl font-bold mb-2">Фотографии</h1>
      <p className="text-gray-600 mb-8">Фотоальбомы официальных мероприятий</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(news || []).map((a: any, i: number) => (
          <div key={i} className="group">
            <img src={a.image_url} alt={a.title} className="w-full h-56 object-cover rounded-xl mb-3 group-hover:scale-105 transition" />
            <h3 className="font-bold">{a.title}</h3>
            <div className="text-xs text-gray-500">{new Date(a.created_at).toLocaleDateString("ru")}</div>
          </div>
        ))}
        {!news?.length && <p className="text-gray-500">Фото пока нет.</p>}
      </div>
    </div>
  );
}
