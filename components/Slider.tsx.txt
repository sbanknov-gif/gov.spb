"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Slider({ slides }: { slides: any[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setI(x => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);
  if (!slides.length) return null;
  return (
    <section className="relative h-[60vh] md:h-[75vh] overflow-hidden bg-graphite">
      {slides.map((s, idx) => (
        <div key={s.id} className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? "opacity-100" : "opacity-0"}`}>
          <img src={s.image_url} alt={s.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
      ))}
      <div className="absolute inset-0 flex items-end">
        <div className="container-content pb-16 text-white">
          <h1 className="text-3xl md:text-5xl font-bold max-w-3xl mb-3">{slides[i].title}</h1>
          <p className="text-lg text-white/90">{slides[i].subtitle}</p>
        </div>
      </div>
      <button onClick={() => setI((i - 1 + slides.length) % slides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 p-3 rounded-full text-white"><ChevronLeft /></button>
      <button onClick={() => setI((i + 1) % slides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 p-3 rounded-full text-white"><ChevronRight /></button>
    </section>
  );
}
