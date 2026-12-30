"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Home, LayoutGrid, LucideIcon, MessageSquare, UserRound, Wrench } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";

const icons: Record<string, LucideIcon> = { "/": Home, "/work": LayoutGrid, "/services": Wrench, "/about": UserRound, "/contact": MessageSquare };

/** App-style menu at the bottom of small screens. Its height is --tab-bar in globals.css. */
export default function MobileTabBar() {
  const { navigation } = useSiteContent();
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  // Five fit comfortably; anything more stays in the top menu.
  const tabs = [...navigation.filter(link => link.href !== "/contact").slice(0, 4), { href: "/contact", label: "Contact" }];
  return (
    <nav aria-label="Quick menu" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="mx-auto flex h-[3.75rem] max-w-lg px-1">
        {tabs.map(tab => {
          const Icon = icons[tab.href] || FileText;
          const current = pathname === tab.href;
          return (
            <li key={tab.href} className="min-w-0 flex-1">
              <Link href={tab.href} aria-current={current ? "page" : undefined} onClick={() => { if (current) window.scrollTo({ top: 0 }); }} className={`focus-ring flex h-full flex-col items-center justify-center gap-0.5 rounded-lg text-[.6875rem] font-semibold transition-colors ${current ? "text-primary" : "text-muted-foreground active:text-foreground"}`}>
                <span className={`grid h-7 w-12 place-items-center rounded-full transition-colors duration-300 ${current ? "bg-secondary" : ""}`}><Icon className="h-5 w-5" /></span>
                <span className="max-w-full truncate px-0.5">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
