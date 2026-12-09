import Link from "next/link";
import * as Icons from "lucide-react";
import { createClient } from "@supabase/supabase-js";

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
export const revalidate = 60;

export default async function CommitteesPage() {
  const { data: list } = await sb.from("committees").select("*").order("sort_order");
  return (
    <div className="container-content py-12">
      <h1 className="text-4xl font-bold mb-8">Комитеты</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(list || []).map((c: any) => {
          const Icon = (Icons as any)[c.icon] || Icons.Circle;
          return (
            <Link key={c.id} href={`/committees/${c.slug}`} className="bg-white border rounded-xl p-6 hover:shadow-lg">
              <Icon className="w-8 h-8 text-steel mb-3" />
              <h3 className="font-semibold mb-2">{c.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{c.description}</p>
              <div className="text-xs text-gray-500 border-t pt-2">Председатель: {c.chairman}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
