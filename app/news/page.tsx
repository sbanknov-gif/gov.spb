import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
export const revalidate = 60;

export default async function NewsPage() {
  const { data: news } = await sb.from("news").select("*").eq("published", true).order("created_at", { ascending: false });
  return (
    <div className="container-content py-12">
      <h1 className="text-4xl font-bold mb-8">Новости</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(news || []).map(n => (
          <Link key={n.id} href={`/news/${n.slug}`} className="group">
            {n.image_url && <img src={n.image_url} alt={n.title} className="w-full h-48 object-cover rounded-xl mb-3" />}
            <div className="text-xs text-steel uppercase font-semibold">{n.category}</div>
            <h3 className="font-bold group-hover:text-steel">{n.title}</h3>
            <p className="text-sm text-gray-600">{n.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
