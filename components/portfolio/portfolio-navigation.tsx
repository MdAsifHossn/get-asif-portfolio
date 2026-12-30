"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageSquare, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useSiteContent } from "@/components/site-content-provider";
import LogoMark from "@/components/portfolio/logo";

export default function PortfolioNavigation() {
  const { navigation: links, site } = useSiteContent();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <nav className="shell flex h-14 items-center justify-between gap-4" aria-label="Primary navigation">
        <Link href="/" className="focus-ring flex min-w-0 items-center gap-2.5 rounded" aria-label={`${site.name}, home`}>
          <LogoMark />
          <span className="truncate font-bold tracking-tight">{site.name}</span>
        </Link>

        <div className="flex items-center gap-1.5">
          <div className="mr-1.5 hidden items-center gap-1 md:flex">
            {links.map(link => {
              const current = pathname === link.href;
              return <Link key={link.href} href={link.href} aria-current={current ? "page" : undefined} className={`focus-ring rounded-lg px-3 py-2 text-sm font-medium transition-colors ${current ? "bg-secondary text-primary" : "text-muted-foreground hover:text-foreground"}`}>{link.label}</Link>;
            })}
          </div>
          <button type="button" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="btn btn-outline h-9 w-9 px-0" aria-label="Toggle color theme">
            {mounted && (resolvedTheme === "dark" ? <Sun /> : <Moon />)}
          </button>
          <Link href="/contact" className="btn btn-primary hidden h-9 sm:inline-flex"><MessageSquare />Start a project</Link>
          <button type="button" onClick={() => setOpen(!open)} className="btn btn-outline h-9 w-9 px-0 md:hidden" aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </div>
      </nav>

      {open && <div className="shell flex flex-col gap-1 border-t border-border py-3 md:hidden">
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`focus-ring rounded-lg px-3 py-2.5 text-sm font-medium ${pathname === link.href ? "bg-secondary text-primary" : "text-foreground hover:bg-secondary"}`}>{link.label}</Link>)}
        <Link href="/resume" onClick={() => setOpen(false)} className={`focus-ring rounded-lg px-3 py-2.5 text-sm font-medium ${pathname === "/resume" ? "bg-secondary text-primary" : "text-foreground hover:bg-secondary"}`}>Résumé</Link>
        <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary mt-1"><MessageSquare />Start a project</Link>
      </div>}
    </header>
  );
}
