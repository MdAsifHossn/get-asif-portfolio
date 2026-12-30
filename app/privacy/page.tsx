import type { Metadata } from "next";
import PageHero from "@/components/portfolio/page-hero";
import { getSiteContent } from "@/lib/content-repository";

export const metadata: Metadata = { title: "Privacy", description: "What this website does with the details you share." };

export default async function PrivacyPage() {
  const { site } = await getSiteContent();
  const sections = [
    { title: "What you send me", text: "The contact form asks for your name, email and project details. Your message reaches me by email or WhatsApp, depending on the button you choose. This website does not keep a copy." },
    { title: "How I use it", text: "I use your details only to reply to you and work on your project. I do not sell them or add you to a mailing list." },
    { title: "Services involved", text: "Messages pass through the email service or WhatsApp you use, and may pass through EmailJS, which delivers form messages. The website is hosted on Netlify, which may log technical details such as IP addresses to keep it running safely. These companies have their own privacy policies." },
    { title: "Cookies and tracking", text: "There are no advertising or analytics trackers. Your light or dark theme choice is saved in your browser. A sign-in cookie is used only for my own admin dashboard." },
    { title: "Links to other websites", text: "My projects, social profiles and apps open on other websites, where this page does not apply." },
  ];
  return <main>
    <PageHero eyebrow="Privacy" title="Your details" accent="stay private" description="A short, plain explanation of what this website does with your information." />
    <section className="section">
      <div className="shell">
        <div className="max-w-2xl space-y-7">
          {sections.map(section => <section key={section.title}><h2 className="text-lg font-bold">{section.title}</h2><p className="lede mt-1.5">{section.text}</p></section>)}
          <section>
            <h2 className="text-lg font-bold">See or delete your details</h2>
            <p className="lede mt-1.5">To see what I hold about you, or to have it deleted, write to <a href={`mailto:${site.email}`} className="focus-ring break-all rounded font-medium text-primary underline underline-offset-4">{site.email}</a>.</p>
          </section>
          <p className="border-t border-border pt-5 text-sm text-muted-foreground">Last updated: 30 December 2026</p>
        </div>
      </div>
    </section>
  </main>;
}
