import { withBase } from "../i18n/utils";

const base = withBase("/products/primemonitor");

export const primeMonitorGallery = [
  { src: `${base}/cover.webp`, cat: "panels", key: "g01" },
  { src: `${base}/taskbar.webp`, cat: "panels", key: "g03" },
  { src: `${base}/sensors.webp`, cat: "panels", key: "g19" },
  { src: `${base}/benchmark-sessions.webp`, cat: "panels", key: "g29" },
  { src: `${base}/history.webp`, cat: "panels", key: "g17" },
  { src: `${base}/game-1.webp`, cat: "widgets", key: "g11" },
  { src: `${base}/game-2.webp`, cat: "widgets", key: "g12" },
  { src: `${base}/systemsummary.webp`, cat: "widgets", key: "g20" },
  { src: `${base}/networklatency.webp`, cat: "widgets", key: "g25" },
  { src: `${base}/cpu.webp`, cat: "widgets", key: "g06" },
  { src: `${base}/gpu.webp`, cat: "widgets", key: "g07" },
  { src: `${base}/minimalclock.webp`, cat: "widgets", key: "g21" },
  { src: `${base}/calendar.webp`, cat: "widgets", key: "g22" },
  { src: `${base}/digitalclock.webp`, cat: "widgets", key: "g24" },
  { src: `${base}/context-menu.webp`, cat: "menus", key: "g34" },
  { src: `${base}/more-menu.webp`, cat: "menus", key: "g35" },
  { src: `${base}/taskbar-menu.webp`, cat: "menus", key: "g36" },
  { src: `${base}/monitor-items.webp`, cat: "settings", key: "g14" },
  { src: `${base}/taskbar-settings.webp`, cat: "settings", key: "g37" },
  { src: `${base}/notifications.webp`, cat: "settings", key: "g38" },
  { src: `${base}/workspace-profiles.webp`, cat: "settings", key: "g30" },
  { src: `${base}/settings-panel.webp`, cat: "settings", key: "g31" },
  { src: `${base}/theme-editor.webp`, cat: "settings", key: "g13" },
  { src: `${base}/web.webp`, cat: "web", key: "g18" },
  { src: `${base}/speed-test.webp`, cat: "web", key: "g32" },
  { src: `${base}/lively.webp`, cat: "web", key: "g33" },
] as const;

export type PrimeMonitorShot = (typeof primeMonitorGallery)[number]["key"];
