"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CityMode = "moscow" | "world";

const STORAGE_KEY = "mayak-city";

type CityState = {
  mode: CityMode;
  name: string;
};

type CityContextValue = CityState & {
  setCity: (mode: CityMode, name?: string) => void;
};

const DEFAULT_CITY: CityState = { mode: "moscow", name: "Москва" };

const CityContext = createContext<CityContextValue>({
  ...DEFAULT_CITY,
  setCity: () => {},
});

function applyDom(city: CityState) {
  document.documentElement.setAttribute("data-city", city.mode);
  document.documentElement.setAttribute("data-city-name", city.name);
}

export function CityProvider({ children }: { children: ReactNode }) {
  const [city, setCityState] = useState<CityState>(DEFAULT_CITY);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        applyDom(DEFAULT_CITY);
        return;
      }
      const parsed = JSON.parse(raw) as { mode?: string; name?: string };
      if (parsed.mode === "world") {
        const next = { mode: "world" as const, name: parsed.name || "Другой город" };
        setCityState(next);
        applyDom(next);
        return;
      }
      applyDom(DEFAULT_CITY);
    } catch {
      applyDom(DEFAULT_CITY);
    }
  }, []);

  const setCity = useCallback((mode: CityMode, name?: string) => {
    const next: CityState = {
      mode,
      name: name || (mode === "moscow" ? "Москва" : "Другой город"),
    };
    setCityState(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    applyDom(next);
    window.dispatchEvent(new Event("mayak-city"));
  }, []);

  const value = useMemo(() => ({ ...city, setCity }), [city, setCity]);

  return <CityContext.Provider value={value}>{children}</CityContext.Provider>;
}

export function useCity() {
  return useContext(CityContext);
}

export function CitySwitch({
  moscow,
  world,
}: {
  moscow: ReactNode;
  world: ReactNode;
}) {
  const { mode } = useCity();
  return <>{mode === "world" ? world : moscow}</>;
}

export function CityName({ prefix = "" }: { prefix?: string }) {
  const { name } = useCity();
  return (
    <>
      {prefix}
      {name}
    </>
  );
}
