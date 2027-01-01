import type { Icon } from "@/lib/nav";

const P: Record<Icon, React.ReactNode> = {
  pen: <><path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" /><path d="M14 6l3 3" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></>,
  refresh: <><path d="M20 11a8 8 0 0 0-14.5-4.5L4 8" /><path d="M4 4v4h4" /><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16" /><path d="M20 20v-4h-4" /></>,
  layers: <><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></>,
  users: <><circle cx="9" cy="9" r="3.2" /><path d="M3 19c.6-3 3-4.6 6-4.6s5.4 1.6 6 4.6" /><circle cx="17" cy="8" r="2.4" /><path d="M16.5 13.6c2.4.2 4 1.6 4.5 4" /></>,
  cap: <><path d="M2 9l10-5 10 5-10 5-10-5z" /><path d="M6 11v5c2 2 10 2 12 0v-5" /><path d="M22 9v6" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2" /><path d="M3 12h18" /></>,
  bag: <><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
  frame: <><rect x="4" y="4" width="16" height="16" rx="1" /><path d="M7 16l4-5 3 3 2-2 2 4" /></>,
  sticker: <><path d="M20 12a8 8 0 1 1-8-8h8v8z" /><path d="M20 12h-5a3 3 0 0 1-3-3V4" /></>,
  print: <><path d="M7 8V3h10v5" /><rect x="3" y="8" width="18" height="9" rx="2" /><path d="M7 14h10v7H7z" /></>,
  wall: <><path d="M3 20h18" /><rect x="8" y="5" width="8" height="8" /><path d="M5 20v-3h14v3" /></>,
};

export default function NavIcon({ name }: { name: Icon }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name]}
    </svg>
  );
}
