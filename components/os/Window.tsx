import { useOs } from "@/app/stores/os";
import { Win } from "@/lib/windows";
import { ReactNode } from "react";
import { AppIcon } from "./AppIcon";

export function Window({
  win,
  active,
  children,
}: {
  win: Win;
  active: boolean;
  children: ReactNode;
}) {
  const focus = useOs((os) => os.focus);
  const close = useOs((os) => os.close);

  return (
    <section
      className={`absolute flex min-h-[calc(100dvh-60px)] max-w-[calc(100wv-12px)] animate-appear flex-col overflow-hidden rounded-xl border border-black/35 bg-white ${
        active ? "shadow-2xl shadow-black/80" : "shadow-lg shadow-black/40"
      }`}
      style={{
        left: win.x,
        top: win.y,
        width: win.x,
        height: win.h,
        zIndex: win.z,
      }}
      onPointerDownCapture={() => focus(win.id)}
      aria-label={win.title}
    >
      <header
        className={`flex h-9.5 flex-none items-center gap-2 pr-1.5 pl-2.5 text-note ${active ? "bg-slate-300" : "bg-slate-200 text-slate-500"}`}
      >
        <AppIcon id={win.app} size={20} />
        <span className="flex-1 truncate">{win.title}</span>
        <div className="flex gap-0.5">
          <button
            className="h-6 w-8.5 rounded-md text-xs hover:bg-red-500 hover:text-white"
            aria-label="닫기"
            onClick={() => close(win.id)}
          >
            x
          </button>
        </div>
      </header>
      <div className="min-h-0 flex-1 overflow-auto select-text">{children}</div>
    </section>
  );
}
