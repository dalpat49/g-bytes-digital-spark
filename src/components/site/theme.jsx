import { createContext, useContext, useEffect, useState } from "react";
const ThemeCtx = createContext({ theme: "dark", toggle: () => {
} });
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    const saved = typeof localStorage !== "undefined" && localStorage.getItem("theme");
    const t = saved ?? "light";
    setTheme(t);
    document.documentElement.classList.toggle("light", t === "light");
    document.documentElement.classList.toggle("dark", t === "dark");
  }, []);
  const toggle = () => {
    setTheme((p) => {
      const n = p === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("light", n === "light");
      document.documentElement.classList.toggle("dark", n === "dark");
      try {
        localStorage.setItem("theme", n);
      } catch {
      }
      return n;
    });
  };
  return <ThemeCtx.Provider value={{ theme, toggle }}>{children}</ThemeCtx.Provider>;
}
export const useTheme = () => useContext(ThemeCtx);
