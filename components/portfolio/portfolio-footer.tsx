"use client";

import Link from "next/link";
import { ArrowUp, Facebook, Github, Linkedin, Mail } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";
import { usePathname } from "next/navigation";
import LogoMark from "@/components/portfolio/logo";

export default function PortfolioFooter() {
  const { site, navigation } = useSiteContent();
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <footer className="border-t border-border bg-card pb-[var(--tab-bar)]">
      <div className="shell flex flex-col gap-6 py-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xs"><p className="flex items-center gap-2.5 font-bold"><LogoMark />{site.name}</p><p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{site.footerText}</p></div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-muted-foreground">
          {navigation.map(link => <Link key={link.href} href={link.href} className="focus-ring rounded hover:text-foreground">{link.label}</Link>)}
          <Link href="/resume" className="focus-ring rounded hover:text-foreground">Résumé</Link>
        </nav>
        <div className="flex gap-2">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="btn btn-outline h-9 w-9 px-0"><Github /></a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="btn btn-outline h-9 w-9 px-0"><Linkedin /></a>
          {site.facebook && <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="btn btn-outline h-9 w-9 px-0"><Facebook /></a>}
          <a href={`mailto:${site.email}`} aria-label="Email" className="btn btn-outline h-9 w-9 px-0"><Mail /></a>
          <button type="button" onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top" className="btn btn-outline h-9 w-9 px-0"><ArrowUp /></button>
        </div>
      </div>
      <div className="shell"><p className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border py-4 pr-16 text-xs text-muted-foreground"><span>© {new Date().getFullYear()} {site.name}</span><Link href="/privacy" className="focus-ring rounded hover:text-foreground">Privacy</Link></p></div>
    </footer>
  );
}
