import { AppId } from "./apps";

export type Rect = { x: number; y: number; w: number; h: number };

export type Win = Rect & {
  id: number;
  app: AppId;
  title: string;
  z: number;
  minimized: boolean;
  maximized: boolean;
};

export function activeId(wins: Win[]): number | null {
  let top: Win | null = null;
  for (const win of wins) {
    if (win.minimized) continue;
    if (!top || win.z > top.z) top = win;
  }
  return top?.id || null;
}
