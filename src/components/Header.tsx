import { Bell, Moon, Music, SunMedium } from "lucide-react";
import { useEffect, useState } from "react";

function applyTheme(next: "light" | "dark") {
  document.documentElement.setAttribute("data-theme", next);
  document.documentElement.style.colorScheme = next;
  localStorage.setItem("theme", next);
}

function getInitialTheme(): "light" | "dark" {
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function Header() {
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <header className="app-header">
      <div className="app-header__left">
        <Music size={42} className="accent" />
        <h1 className="app-header__title">Explore</h1>
      </div>

      <div className="app-header__right">
        <button className="icon-btn" aria-label="Notifications">
          <Bell size={22} />
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
          aria-label={
            theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
          }
          title={theme === "dark" ? "Tema claro" : "Tema oscuro"}
        >
          {theme === "dark" ? <SunMedium size={22} /> : <Moon size={22} />}
        </button>
      </div>
    </header>
  );
}
