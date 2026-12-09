import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { createClient } from "@supabase/supabase-js";

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

export default async function DocItem({ params }: { params: { slug: string } }) {
  const { data: d } = await sb.from("documents").select("*").eq("slug", params.slug).single();
  if (!d) return notFound();
  return (
    <div className="container-content py-12 max-w-4xl">
      <div className="text-xs uppercase font-semibold text-steel mb-2">{d.doc_type} {d.number} · {d.doc_date}</div>
      <h1 className="text-3xl font-bold mb-6">{d.title}</h1>
      {d.pdf_url && (
        <>
          <a href={d.pdf_url} target="_blank" className="inline-flex items-center gap-2 bg-steel text-white px-5 py-2.5 rounded-lg mb-6"><Download className="w-4 h-4" /> Скачать PDF</a>
          <iframe src={d.pdf_url} className="w-full h-[600px] border rounded-xl" />
        </>
      )}
    </div>
  );
}
