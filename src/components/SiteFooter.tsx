import { display, mono } from "../theme";

const socials = [
  {
    href: "https://github.com/huckops",
    icon: "fa-brands fa-github",
    label: "GitHub",
  },
  {
    href: "https://t.me/Huck",
    icon: "fa-brands fa-telegram",
    label: "Telegram",
  },
  {
    href: "https://blog.huckops.xyz",
    icon: "fa-solid fa-feather",
    label: "博客",
  },
  {
    href: "mailto:huck@huckops.com",
    icon: "fa-solid fa-envelope",
    label: "Email",
  },
];

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-zinc-800/70">
      <div className="mx-auto w-full max-w-5xl px-6 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div
              className={`${mono} text-[0.7rem] uppercase tracking-[0.25em] text-zinc-500`}
            >
              联系 / Contact
            </div>
            <a
              href="mailto:huck@huckops.com"
              className={`ignore ${display} mt-3 inline-block text-2xl font-medium text-zinc-100 underline decoration-zinc-700 underline-offset-8 transition-colors hover:text-violet-300 hover:decoration-violet-400`}
            >
              huck@huckops.com
            </a>
          </div>

          <div className="flex gap-2.5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                title={s.label}
                className="ignore flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 text-zinc-500 transition-all hover:-translate-y-0.5 hover:border-violet-500/50 hover:text-violet-300"
              >
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-zinc-800/60 pt-6 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} <span className="ignore">HuckOps</span>{" "}
            · All rights reserved.
          </p>
          <p className={mono}>Built with React + Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
