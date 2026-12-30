import { APPS, type AppId } from "@/lib/apps";
export function AppIcon({ id, size }: { id: AppId; size: number }) {
  const app = APPS[id];
  return (
    <span
      className="inline-grid flex-none place-items-center rounded-[24%] leading-none shadow-md"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.55,
        background: app.color,
      }}
    >
      {app.icon}
    </span>
  );
}
