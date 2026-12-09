"use client";
import { useState } from "react";

const recipients = [
  "Губернатор Санкт-Петербурга",
  "Правительство Санкт-Петербурга",
  "Комитет финансов",
  "Комитет по транспорту",
  "Комитет по культуре",
  "Комитет по здравоохранению",
  "Комитет по образованию",
  "Комитет по градостроительству и архитектуре",
  "Комитет по вопросам законности, правопорядка и безопасности",
];

const FORMSPREE_ID = "meakonad";

export default function AppealForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("err");
      }
    } catch {
      setStatus("err");
    }
  }

  return (
    <div className="max-w-2xl bg-white border rounded-2xl p-6 md:p-8">
      <form onSubmit={onSubmit} className="space-y-4">
        <select
          name="recipient"
          required
          className="w-full px-3 py-2.5 border rounded-lg"
        >
          <option value="">Выберите адресата</option>
          {recipients.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>

        <input
          name="name"
          placeholder="ФИО"
          required
          className="w-full px-3 py-2.5 border rounded-lg"
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="w-full px-3 py-2.5 border rounded-lg"
        />

        <textarea
          name="message"
          placeholder="Текст обращения"
          required
          rows={6}
          className="w-full px-3 py-2.5 border rounded-lg"
        />

        <input name="files" type="file" multiple className="text-sm" />

        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" name="consent" required className="mt-1" />
          <span>Согласен на обработку персональных данных</span>
        </label>

        <button
          disabled={status === "loading"}
          className="bg-steel text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
        >
          {status === "loading" ? "Отправка..." : "Отправить"}
        </button>

        {status === "ok" && (
          <div className="bg-green-50 text-green-800 p-3 rounded-lg text-sm">
            ✅ Обращение принято
          </div>
        )}
        {status === "err" && (
          <div className="bg-red-50 text-red-800 p-3 rounded-lg text-sm">
            ❌ Ошибка отправки. Попробуйте ещё раз.
          </div>
        )}
      </form>
    </div>
  );
}
