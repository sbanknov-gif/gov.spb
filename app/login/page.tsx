"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setLoading(true);
    const sb = createClient();
    const { error } = await sb.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) { setErr(error.message); return; }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <form onSubmit={onSubmit} className="bg-white border border-gray-blue rounded-2xl p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6">Вход в админку</h1>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-3 border rounded-lg mb-3" />
        <input type="password" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-3 border rounded-lg mb-3" />
        {err && <p className="text-red-600 text-sm mb-3">{err}</p>}
        <button disabled={loading} className="w-full bg-steel text-white py-3 rounded-lg font-semibold disabled:opacity-50">
          {loading ? "Вход..." : "Войти"}
        </button>
      </form>
    </div>
  );
}
