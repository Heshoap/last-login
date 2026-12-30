import { useOs } from "@/app/stores/os";
import { Rect, Win } from "@/lib/windows";
import { PointerEvent, ReactNode, useRef } from "react";
import { AppIcon } from "./AppIcon";

const MIN_W = 340;
const MIN_H = 240;
const BUTTON = "h-6.5 w-8.5 rounded-md text-xs hover:bg-black/10";

type Drag = {
  kind: "move" | "size";
  startX: number;
  startY: number;
  from: Rect;
};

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
  const minimize = useOs((os) => os.minimize);
  const maximize = useOs((os) => os.maximize);
  const place = useOs((os) => os.place);
  const drag = useRef<Drag | null>(null);

  function startDrag(e: PointerEvent, kind: Drag["kind"]) {
    if (win.maximized) return;
    drag.current = { kind, startX: e.clientX, startY: e.clientY, from: win };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function moveDrag(e: PointerEvent) {
    if (!drag.current) return;
    const { kind, startX, startY, from } = drag.current;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const next =
      kind === "move"
        ? { x: from.x + dx, y: Math.max(0, from.y + dy) }
        : { w: Math.max(MIN_W, from.w + dx), h: Math.max(MIN_H, from.h + dy) };
    place(win.id, next);
  }

  function endDrag() {
    drag.current = null;
  }

  const look = [
    "absolute animate-appear flex-col overflow-hidden border border-black/35 bg-white",
    win.minimized ? "hidden" : "flex",
    active ? "shadow-2xl shadow-black/80" : "shadow-lg shadow-black/40",
    win.maximized
      ? "inset-x-0 top-0 bottom-12"
      : "max-h-[calc(100dvh-60px)] max-w-[calc(100vw 12px)] rounded-xl",
  ];
  const rect = win.maximized
    ? {}
    : { left: win.x, top: win.y, width: win.w, height: win.h };

  return (
    <section
      className={look.join(" ")}
      style={{ ...rect, zIndex: win.z }}
      onPointerDownCapture={() => focus(win.id)}
      aria-label={win.title}
    >
      <header
        className={`flex h-9.5 flex-none touch-none items-center gap-2 pr-1.5 pl-2.5 text-note ${
          active ? "bg-slate-300" : "bg-slate-200 text-slate-500"
        }`}
        onPointerDown={(event) => startDrag(event, "move")}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={() => maximize(win.id)}
      >
        <AppIcon id={win.app} size={20} />
        <span className="flex-1 truncate">{win.title}</span>
        <div
          className="flex gap-0.5"
          onPointerDown={(event) => event.stopPropagation()}
          onDoubleClick={(event) => event.stopPropagation()}
        >
          <button
            className={BUTTON}
            aria-label="최소화"
            onClick={() => minimize(win.id)}
          >
            ─
          </button>
          <button
            className={BUTTON}
            aria-label="최대화"
            onClick={() => maximize(win.id)}
          >
            {win.maximized ? "❐" : "□"}
          </button>

          <button
            className="h-6.5 w-8.5 rounded-md text-xs hover:bg-red-500 hover:text-white"
            aria-label="닫기"
            onClick={() => close(win.id)}
          >
            ✕
          </button>
        </div>
      </header>
      <div className="min-h-0 flex-1 overflow-auto select-text">{children}</div>
      <div
        className={`absolute right-0 bottom-0 size-4.5 cursor-nwse-resize touch-none
${win.maximized ? "hidden" : ""}`}
        onPointerDown={(event) => startDrag(event, "size")}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      />
    </section>
  );
}
