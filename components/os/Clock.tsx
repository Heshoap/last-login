"use client";

import { useSyncExternalStore } from "react";

function subscribe(notify: () => void) {
  const timer = setInterval(notify, 1000);
  return () => clearInterval(timer);
}

function readTime() {
  return new Date().toLocaleDateString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function serverTime() {
  return "--:--";
}

export function Clock() {
  const time = useSyncExternalStore(subscribe, readTime, serverTime);
  return (
    <div className="grid px-2 text-right text-xs leading-snug">
      <b>{time}</b>
      <span className="opacity-75">2026.11.13(금)</span>
    </div>
  );
}
