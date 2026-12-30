import type { Metadata } from "next";
import Image from "next/image";
import { Download, ExternalLink } from "lucide-react";
import PageHero from "@/components/portfolio/page-hero";

export const metadata: Metadata = { title: "Résumé", description: "View or download the résumé of Md. Asif Hossain, web developer in Dhaka." };

// Both files are made from resume/resume.html by resume/build.cjs.
const pdf = "/Md-Asif-Hossain-Resume.pdf";

export default function ResumePage() {
  return <main>
    <PageHero eyebrow="Résumé" title="My experience" accent="on one page" description="Read it here, or save the PDF to share or print." />
    <section className="section">
      <div className="shell">
        <div className="mx-auto max-w-[820px]">
          <div className="mb-5 flex flex-wrap gap-2.5">
            <a href={pdf} download className="btn btn-primary"><Download />Download PDF</a>
            <a href={pdf} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><ExternalLink />Open PDF</a>
          </div>
          <a href={pdf} target="_blank" rel="noopener noreferrer" className="panel focus-ring block overflow-hidden">
            <Image src="/images/resume.png" alt="Résumé of Md. Asif Hossain. Open the PDF for selectable text." width={1588} height={2246} priority sizes="(max-width: 860px) 94vw, 820px" className="h-auto w-full" />
          </a>
        </div>
      </div>
    </section>
  </main>;
}
