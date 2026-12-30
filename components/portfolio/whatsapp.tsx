"use client";

import { usePathname } from "next/navigation";
import { useSiteContent } from "@/components/site-content-provider";
import { TechLogo } from "@/components/portfolio/tech-badge";

export function whatsappLink(number: string, text: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export default function WhatsAppButton() {
  const { site } = useSiteContent();
  const pathname = usePathname();
  if (!site.whatsapp || pathname.startsWith("/admin")) return null;
  return (
    <a href={whatsappLink(site.whatsapp, "Hi Asif, I would like to talk about a website.")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="btn-whatsapp focus-ring fixed bottom-[calc(var(--tab-bar)+.875rem)] right-4 z-40 grid h-12 w-12 place-items-center rounded-full shadow-lg transition-colors sm:right-6 md:bottom-6">
      <TechLogo name="WhatsApp" className="h-6 w-6 [fill:currentColor]" />
    </a>
  );
}
