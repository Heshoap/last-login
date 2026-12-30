export type AppId = "mail" | "browser" | "notebook" | "settings";

export type AppInfo = {
  id: AppId;
  title: string;
  icon: string;
  color: string;
  w: number; //처음 창의 크기
  h: number; //처음 창의 크기
  single: boolean; //true면 창이 하나만 열림
};

export const APPS: Record<AppId, AppInfo> = {
  mail: {
    id: "mail",
    title: "메일",
    icon: "✉",
    color: "linear-gradient(160deg, #6db3f8, #2f6fe0)",
    w: 780,
    h: 500,
    single: true,
  },
  browser: {
    id: "browser",
    title: "누리브라우저",
    icon: "🌐",
    color: "linear-gradient(160deg,  #8ee3c8, #1f9d86)",
    w: 900,
    h: 600,
    single: true,
  },
  notebook: {
    id: "notebook",
    title: "수첩",
    icon: "�",
    color: "linear-gradient(160deg, #ffd98a, #e79a2b)",
    w: 460,
    h: 560,
    single: false,
  },
  settings: {
    id: "settings",
    title: "설정",
    icon: "⚙",
    color: "linear-gradient(160deg, #cfd6e4, #8792a8)",
    w: 480,
    h: 420,
    single: true,
  },
};
