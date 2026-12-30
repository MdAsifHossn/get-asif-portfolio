"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import { CircleCheck, Facebook, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { useSiteContent } from "@/components/site-content-provider";
import { TechLogo } from "@/components/portfolio/tech-badge";
import { whatsappLink } from "@/components/portfolio/whatsapp";

export default function ContactSection({ showHeading = true }: { showHeading?: boolean }) {
  const { site, services, home: { contact } } = useSiteContent();
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      const subject = encodeURIComponent(String(data.get("subject")));
      const body = encodeURIComponent(`Hi Asif,\n\n${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      return;
    }

    setSending(true);
    try {
      await emailjs.send(serviceId, templateId, {
        from_name: data.get("name"), from_email: data.get("email"),
        subject: data.get("subject"), message: data.get("message"), to_email: site.email,
      }, publicKey);
      form.reset();
      toast.success("Message sent. Thank you!", { description: "I'll get back to you as soon as possible." });
    } catch {
      toast.error("The message couldn't be sent.", { description: "Please email me directly instead." });
    } finally { setSending(false); }
  }

  function sendOnWhatsApp() {
    const form = formRef.current;
    if (!form) return;
    // An email address is only needed for the email route.
    for (const name of ["name", "message"]) {
      const field = form.elements.namedItem(name) as HTMLInputElement;
      if (!field.reportValidity()) return;
    }
    const data = new FormData(form);
    window.open(whatsappLink(site.whatsapp, `Hi Asif, I'm ${data.get("name")}.\nProject: ${data.get("subject")}\n\n${data.get("message")}`), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="section">
      <div className="shell grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <div>
          {showHeading && <>
            <p className="eyebrow">{contact.eyebrow}</p>
            <h2 className="title mt-1">{contact.title} {contact.accent}</h2>
            <p className="lede mb-6 mt-2">{contact.description}</p>
          </>}
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3"><span className="icon-tile h-9 w-9"><Mail /></span><a href={`mailto:${site.email}`} className="focus-ring break-all rounded font-medium hover:text-primary">{site.email}</a></li>
            {site.whatsapp && <li className="flex items-center gap-3"><span className="icon-tile h-9 w-9"><Phone /></span><span><a href={`tel:+${site.whatsapp.replace(/\D/g, "")}`} className="focus-ring rounded font-medium hover:text-primary">{site.whatsapp.replace(/\D/g, "").replace(/^880(?=1\d{9}$)/, "0")}</a><span className="block text-xs text-muted-foreground">Call or WhatsApp</span></span></li>}
            {site.facebook && <li className="flex items-center gap-3"><span className="icon-tile h-9 w-9"><Facebook /></span><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="focus-ring break-all rounded font-medium hover:text-primary">{site.facebook.replace(/^https?:\/\/(www\.)?|\/$/g, "")}</a></li>}
            <li className="flex items-center gap-3"><span className="icon-tile h-9 w-9"><MapPin /></span>{site.location}</li>
            <li className="flex items-center gap-3"><span className="icon-tile h-9 w-9"><CircleCheck /></span>{site.availability}</li>
          </ul>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="panel p-4 sm:p-5">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <label className="text-sm font-medium">Your name<input required name="name" autoComplete="name" className="field mt-1.5" /></label>
            <label className="text-sm font-medium">Email<input required name="email" type="email" autoComplete="email" className="field mt-1.5" /></label>
          </div>
          <label className="mt-3.5 block text-sm font-medium">What do you need?
            <select name="subject" className="field mt-1.5 h-[42px]">{services.map(item => <option key={item.title}>{item.title}</option>)}<option>Something else</option></select>
          </label>
          <label className="mt-3.5 block text-sm font-medium">Project details<textarea required name="message" rows={4} placeholder="Your business, the pages you want, and any website you like" className="field mt-1.5 resize-y leading-relaxed" /></label>
          <div className={`mt-4 grid gap-2.5 ${site.whatsapp ? "sm:grid-cols-2" : ""}`}>
            <button disabled={sending} className="btn btn-primary h-11"><Send />{sending ? "Sending…" : "Send by email"}</button>
            {site.whatsapp && <button type="button" onClick={sendOnWhatsApp} className="btn btn-whatsapp h-11"><TechLogo name="WhatsApp" className="[fill:currentColor]" />Send on WhatsApp</button>}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Your details are used only to reply to you. <Link href="/privacy" className="focus-ring rounded font-medium text-foreground underline underline-offset-2">Privacy</Link></p>
        </form>
      </div>
    </section>
  );
}
