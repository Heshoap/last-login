"use client";

import { AppId, APPS } from "@/lib/apps";
import { useState } from "react";
import { AppIcon } from "./AppIcon";
import { Taskbar } from "./Taskbar";
import { useOs } from "@/app/stores/os";
import { activeId } from "@/lib/windows";
import { Window } from "./Window";
import { AppView } from "../apps/AppView";

const ICONS = Object.values(APPS);

export function Desktop() {
  const [selected, setSelected] = useState<AppId | null>(null);
  const wins = useOs((os) => os.wins);
  const open = useOs((os) => os.open);
  const active = activeId(wins);

  function clickIcon(id: AppId) {
    if (selected === id) {
      open(id); //더블클릭
      setSelected(null);
    } else {
      setSelected(id);
    }
  }

  return (
    <div
      className="fixed inset-0 overflow-hidden bg-[url(/wallpapers/lighthouse.svg)] bg-cover bg-center select-none"
      onClick={(e) => {
        setSelected(null);
      }}
    >
      <div className="absolute top-4 left-3.5 grid gap-2">
        {ICONS.map((app) => (
          <button
            key={app.id}
            className={`grid w-24 justify-items-center gap-1.5 rounded-lg border px-1 pt-2.5 pb-2 text-note text-white text-shadow-md ${
              selected === app.id
                ? "border-white/45 bg-sky-300/35"
                : "border-transparent hover:bg-white/10"
            }`}
            onClick={(e) => {
              clickIcon(app.id);
              e.stopPropagation();
            }}
          >
            <AppIcon id={app.id} size={54} />
            <span>{app.title}</span>
          </button>
        ))}
      </div>
      {wins.map((win) => (
        <Window key={win.id} win={win} active={win.id === active}>
          <AppView win={win} />
        </Window>
      ))}
      <Taskbar />
    </div>
  );
}
