import { NavLink } from "react-router-dom";
import { display, mono } from "../theme";

const navLinks = [
  { to: "/", label: "首页", end: true },
  { to: "/github", label: "GitHub", end: false },
  { to: "/huggingface", label: "Hugging Face", end: false },
];

export default function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/70 bg-zinc-950/70 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-6 sm:px-8">
        <NavLink to="/" className="ignore flex items-center">
          <span
            className={`${display} text-xl font-bold tracking-tight text-zinc-50`}
          >
            HuckOps<span className="text-violet-400">.</span>
          </span>
        </NavLink>

        <div className="flex items-center gap-5">
          <nav className="flex items-center gap-4 text-[0.85rem] sm:gap-5">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `${mono} transition-colors ${
                    isActive
                      ? "text-violet-300"
                      : "text-zinc-500 hover:text-zinc-200"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div id="translate" className="hidden sm:block" />
        </div>
      </div>
    </header>
  );
}
