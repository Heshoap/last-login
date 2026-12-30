"use client";

import { useOs } from "@/app/stores/os";
import { activeId } from "@/lib/windows";
import { AppIcon } from "./AppIcon";
import { Clock } from "./Clock";

export function Taskbar() {
  const wins = useOs((os) => os.wins);
  const focus = useOs((os) => os.focus);
  const minimize = useOs((os) => os.minimize);
  const active = activeId(wins);

  return (
    <footer className="absolute inset-x-0 bottom-0 z-9000 flex h-12 items-center gap-2 bg-night/80 px-2.5 text-white backdrop-blur-lg">
      <button className="h-9 rounded-lg bg-linear-160 from-brand-light to-brand px-3.5 font-bold">
        누리
      </button>
      <div className="flex min-w-0 flex-1 gap-1.5 overflow-hidden">
        {wins.map((win) => (
          <button
            key={win.id}
            className={`flex h-9 max-w-48 items-center gap-2 rounded-lg border-b-2 pr-3 pl-1.5 text-note
            ${win.id === active ? "border-blue-400 bg-white/20" : "border-transparent bg-white/10"}
            `}
            onClick={() =>
              win.id === active ? minimize(win.id) : focus(win.id)
            }
          >
            <AppIcon id={win.app} size={22} />
            <span className="turncate">{win.title}</span>
          </button>
        ))}
      </div>
      <Clock />
    </footer>
  );
}
