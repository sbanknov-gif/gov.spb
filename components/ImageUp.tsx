"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase";

export default function ImageUpload({ value, onChange, bucket = "media" }: { value: string; onChange: (url: string) => void; bucket?: string }) {
  const [loading, setLoading] = useState(false);
  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    const sb = createClient();
    const path = `${Date.now()}-${file.name}`;
    const { error } = await sb.storage.from(bucket).upload(path, file);
    if (!error) {
      const { data } = sb.storage.from(bucket).getPublicUrl(path);
      onChange(data.publicUrl);
    }
    setLoading(false);
  }
  return (
    <div>
      <input type="file" accept="image/*" onChange={upload} className="text-sm" />
      {loading && <span className="text-xs text-gray-500 ml-2">Загрузка...</span>}
      {value && <img src={value} alt="preview" className="mt-2 w-32 h-20 object-cover rounded" />}
    </div>
  );
}
