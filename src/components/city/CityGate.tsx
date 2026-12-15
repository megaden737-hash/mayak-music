"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/data";

export type CityMode = "moscow" | "world";

const STORAGE_KEY = "mayak-city";

export function readCity(): { mode: CityMode; name: string } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { mode?: string; name?: string };
    if (parsed.mode !== "moscow" && parsed.mode !== "world") return null;
    if (!parsed.name) return null;
    return { mode: parsed.mode, name: parsed.name };
  } catch {
    return null;
  }
}

export function saveCity(mode: CityMode, name: string) {
  const payload = { mode, name };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  document.documentElement.setAttribute("data-city", mode);
  document.documentElement.setAttribute("data-city-name", name);
  window.dispatchEvent(new Event("mayak-city"));
}

export function CityName({ prefix = "" }: { prefix?: string }) {
  const [name, setName] = useState("");

  useEffect(() => {
    const read = () => setName(document.documentElement.getAttribute("data-city-name") || "");
    read();
    window.addEventListener("mayak-city", read);
    return () => window.removeEventListener("mayak-city", read);
  }, []);

  if (!name) return null;
  return (
    <>
      {prefix}
      {name}
    </>
  );
}

export function CityButton({ className = "" }: { className?: string }) {
  const [name, setName] = useState("Город");

  useEffect(() => {
    const read = () => setName(document.documentElement.getAttribute("data-city-name") || "Город");
    read();
    window.addEventListener("mayak-city", read);
    return () => window.removeEventListener("mayak-city", read);
  }, []);

  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("mayak-city-open"))}
    >
      {name}
    </button>
  );
}

export function CityGate() {
  const [open, setOpen] = useState(false);
  const [other, setOther] = useState(false);
  const [custom, setCustom] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const mode = document.documentElement.getAttribute("data-city");
    if (!mode || mode === "ask") setOpen(true);
    const show = () => {
      setOther(false);
      setError(null);
      setOpen(true);
    };
    window.addEventListener("mayak-city-open", show);
    return () => window.removeEventListener("mayak-city-open", show);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function pick(mode: CityMode, name: string) {
    saveCity(mode, name);
    setOpen(false);
    setOther(false);
    setCustom("");
    setError(null);
  }

  function pickCustom(e: React.FormEvent) {
    e.preventDefault();
    const name = custom.trim();
    if (name.length < 2) {
      setError("Напиши название города");
      return;
    }
    pick("world", name);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end bg-[#090a0c] text-[#f6f1e8] sm:items-center">
      <div className="mx-auto w-full max-w-3xl px-5 py-10 md:px-8 md:py-16">
        <p className="text-sm text-[#e2a04a]">Mayak · с {SITE.since}</p>
        <h1 className="mt-4 font-display text-[clamp(3rem,8vw,6rem)] leading-[0.88]">
          Твой город
        </h1>
        <p className="mt-4 max-w-md text-lg text-[#f6f1e8]/70">
          В Москве — студии на Красном Октябре. В остальных городах — агентство: услуги удалённо, по всему миру.
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => pick("moscow", "Москва")}
            className="min-h-24 border border-[#f6f1e8]/20 px-4 text-left font-display text-3xl hover:border-[#e2a04a] hover:text-[#e2a04a]"
          >
            Москва
          </button>
          <button
            type="button"
            onClick={() => pick("world", "Иркутск")}
            className="min-h-24 border border-[#f6f1e8]/20 px-4 text-left font-display text-3xl hover:border-[#e2a04a] hover:text-[#e2a04a]"
          >
            Иркутск
          </button>
          <button
            type="button"
            onClick={() => {
              setOther(true);
              setError(null);
            }}
            className="min-h-24 border border-[#f6f1e8]/20 px-4 text-left font-display text-3xl hover:border-[#e2a04a] hover:text-[#e2a04a]"
          >
            Другой
          </button>
        </div>

        {other && (
          <form onSubmit={pickCustom} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              autoFocus
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder="Название города"
              className="h-14 flex-1 border border-[#f6f1e8]/20 bg-transparent px-4 text-lg outline-none focus:border-[#e2a04a]"
            />
            <button type="submit" className="h-14 bg-[#e2a04a] px-6 font-semibold text-[#1a1208]">
              Открыть
            </button>
          </form>
        )}
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
      </div>
    </div>
  );
}
