import { APPS } from "@/lib/apps";
import { Win } from "@/lib/windows";

export function AppView({ win }: { win: Win }) {
  return <p>{APPS[win.app].title}</p>;
}
