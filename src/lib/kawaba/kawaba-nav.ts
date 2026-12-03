import type { NavItem } from "@/components/SiteNav";

// The overview lives at /kawaba, which the "kawaba" half of the wordmark
// links to. Individual lessons are listed on the lessons page rather than in
// the nav.
export const kawabaNav: NavItem[] = [
  { label: "lessons", href: "/kawaba/lessons" },
  { label: "dictionary", href: "/kawaba/dictionary" },
];
