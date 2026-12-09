import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

export default async function NewsItem({ params }: { params: { slug: string } }) {
  const { data: n } = await sb.from("news").select("*").eq("slug", params.slug).single();
  if (!n) return notFound();
  return (
    <article className="container-content py-12 max-w-4xl">
      <div className="text-xs text-steel uppercase font-semibold mb-2">{n.category}</div>
      <h1 className="text-4xl font-bold mb-6">{n.title}</h1>
      {n.image_url && <img src={n.image_url} alt={n.title} className="w-full h-80 object-cover rounded-2xl mb-6" />}
      <div className="prose max-w-none text-gray-700 whitespace-pre-line">{n.content}</div>
    </article>
  );
}
