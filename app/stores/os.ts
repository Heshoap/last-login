import { AppId, APPS } from "@/lib/apps";
import { activeId, Win } from "@/lib/windows";
import { create } from "zustand";

type OsStore = {
  wins: Win[];
  nextId: number;
  topZ: number;
  open: (id: AppId) => void;
  close: (id: number) => void;
  focus: (id: number) => void;
};

export const useOs = create<OsStore>()((set) => ({
  wins: [],
  nextId: 1,
  topZ: 0,

  open: (id) =>
    set((os) => {
      const app = APPS[id];
      const same = os.wins.find((win) => win.app === id);
      if (app.single && same) return raise(os, same.id);

      const step = (os.nextId % 6) * 28;
      const win: Win = {
        id: os.nextId,
        app: id,
        title: app.title,
        x: 130 + step,
        y: 24 + step,
        w: app.w,
        h: app.h,
        z: os.topZ + 1,
      };
      return {
        wins: [...os.wins, win],
        nextId: os.nextId + 1,
        topZ: os.topZ + 1,
      };
    }),
  close: (id) =>
    set((os) => ({ wins: os.wins.filter((win) => win.id !== id) })),
  focus: (id) => set((os) => raise(os, id)),
}));

function raise(os: OsStore, id: number): Partial<OsStore> {
  if (activeId(os.wins) === id) return os;
  const topZ = os.topZ + 1;
  return {
    topZ,
    wins: os.wins.map((win) => (win.id === id ? { ...win, z: topZ } : win)),
  };
}
