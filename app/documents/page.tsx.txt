import Link from "next/link";
import { FileText } from "lucide-react";
import { createClient } from "@supabase/supabase-js";

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
export const revalidate = 60;

export default async function DocumentsPage() {
  const { data: docs } = await sb.from("documents").select("*").eq("published", true).order("doc_date", { ascending: false });
  return (
    <div className="container-content py-12">
      <h1 className="text-4xl font-bold mb-8">Документы</h1>
      <div className="bg-white border rounded-xl divide-y">
        {(docs || []).map((d: any) => (
          <Link key={d.id} href={`/documents/${d.slug}`} className="flex items-center gap-4 p-4 hover:bg-gray-blue-light">
            <FileText className="w-6 h-6 text-steel" />
            <div className="flex-1">
              <div className="font-medium">{d.title}</div>
              <div className="text-xs text-gray-500">{d.doc_type} {d.number} · {d.doc_date}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
