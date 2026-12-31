"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown, ArrowUp, BriefcaseBusiness, ChevronDown, CircleCheck, CircleAlert, ExternalLink, FileText, FolderKanban,
  GraduationCap, Home, LayoutDashboard, LogOut, Menu, Moon, Navigation, Palette, PanelLeftClose, PanelLeftOpen, Plus, Save,
  Settings2, Sun, Trash2, Wrench, X,
} from "lucide-react";
import { useTheme } from "next-themes";
import LogoMark from "@/components/portfolio/logo";
import ThemePicker, { type ThemeSettings } from "@/components/admin/theme-picker";
import TechBadge from "@/components/portfolio/tech-badge";
import { techIcons } from "@/lib/tech-icons";
import { themeCss } from "@/lib/themes";
import type { SiteContent } from "@/lib/site-content";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };
type JsonObject = { [key: string]: JsonValue };
type SectionKey = keyof SiteContent;
type View = "overview" | SectionKey;

const sectionMeta: Record<string, { label: string; description: string; icon: typeof Home }> = {
  theme: { label: "Theme", description: "Colours of your website, light or dark", icon: Palette },
  site: { label: "Site settings", description: "Name, contact details, WhatsApp and social links", icon: Settings2 },
  navigation: { label: "Navigation", description: "Links in the main menu", icon: Navigation },
  home: { label: "Home page", description: "Hero, process, skills, about and contact text", icon: Home },
  pages: { label: "Inner pages", description: "Headings for work, services, about and contact", icon: FileText },
  services: { label: "Services", description: "What you offer and what is included", icon: Wrench },
  projects: { label: "Projects", description: "The websites shown in your portfolio", icon: FolderKanban },
  experiences: { label: "Experience", description: "Companies, roles and responsibilities", icon: BriefcaseBusiness },
  education: { label: "Education", description: "Degrees, institutions and results", icon: GraduationCap },
};

/** Fields with a fixed set of values the site knows how to show. */
const choices: Record<string, string[]> = { status: ["Live", "Preview", "Demo", "In development", "Private"] };
const suggestions: Record<string, string[]> = { type: ["E-commerce", "Business", "Marketplace", "Education", "Web app", "Mobile app", "Game"] };
const fieldHints: Record<string, string> = {
  rotatingStart: "Starts the heading, before the words that change",
  whatsapp: "Country code and number, for example 8801XXXXXXXXX. Leave empty to hide WhatsApp.",
  imageUrl: "A path in /public/images or a full image URL. 1280 × 800 works best.",
  featured: "Shown on the home page",
  type: "Used as the project filter",
};

function title(key: string) {
  return key.replace(/Url$/, " URL").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, character => character.toUpperCase());
}

const isObject = (value: JsonValue | undefined): value is JsonObject => !!value && typeof value === "object" && !Array.isArray(value);

function blankCopy(value: JsonValue): JsonValue {
  if (typeof value === "string") return "";
  if (typeof value === "number") return 0;
  if (typeof value === "boolean") return false;
  if (Array.isArray(value)) return [];
  if (isObject(value)) return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, key === "id" ? `item-${Date.now()}` : blankCopy(child)]));
  return null;
}

const smallButton = "focus-ring grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:pointer-events-none disabled:opacity-30";

/** Technologies are edited as badges, exactly as visitors see them. */
function TagList({ name, value, onChange }: { name: string; value: string[]; onChange: (value: string[]) => void }) {
  const [draft, setDraft] = useState("");
  function add() {
    const next = draft.trim();
    if (next && !value.includes(next)) onChange([...value, next]);
    setDraft("");
  }
  return (
    <div>
      <p className="mb-1.5 text-sm font-medium">{title(name)}</p>
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-input bg-card p-2">
        {value.map((tag, index) => (
          <span key={`${tag}-${index}`} className="inline-flex items-center gap-0.5"><TechBadge name={tag} compact /><button type="button" aria-label={`Remove ${tag}`} onClick={() => onChange(value.filter((_, position) => position !== index))} className="focus-ring grid h-6 w-6 place-items-center rounded text-muted-foreground hover:text-destructive"><X className="h-3.5 w-3.5" /></button></span>
        ))}
        <input list="tech-options" value={draft} aria-label={`Add to ${title(name)}`} placeholder="Type a skill, press Enter" onChange={event => setDraft(event.target.value)} onBlur={add} onKeyDown={event => { if (event.key === "Enter") { event.preventDefault(); add(); } }} className="h-7 min-w-[170px] flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground" />
      </div>
    </div>
  );
}

function ListField({ name, value, onChange, template }: { name: string; value: JsonValue[]; onChange: (value: JsonValue) => void; template?: JsonValue }) {
  const [open, setOpen] = useState<number | null>(null);
  const sample = value[0] ?? template ?? "";
  const textOnly = typeof sample === "string";

  function move(from: number, to: number) {
    const next = [...value];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
    setOpen(null);
  }
  function remove(index: number) { onChange(value.filter((_, position) => position !== index)); setOpen(null); }
  function add() { onChange([...value, blankCopy(sample)]); setOpen(value.length); }
  const replace = (index: number, next: JsonValue) => onChange(value.map((current, position) => position === index ? next : current));

  return (
    <section>
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold">{title(name)} <span className="font-medium text-muted-foreground">({value.length})</span></h3>
        <button type="button" onClick={add} className="btn btn-outline h-8 px-3 text-xs"><Plus />Add</button>
      </div>
      {value.length === 0 && <p className="rounded-lg border border-dashed border-input p-5 text-center text-sm text-muted-foreground">Nothing here yet. Select Add to create the first one.</p>}
      <div className="space-y-2">
        {value.map((item, index) => {
          const tools = <div className="flex shrink-0 items-center">
            <button type="button" aria-label="Move up" disabled={index === 0} onClick={() => move(index, index - 1)} className={smallButton}><ArrowUp className="h-4 w-4" /></button>
            <button type="button" aria-label="Move down" disabled={index === value.length - 1} onClick={() => move(index, index + 1)} className={smallButton}><ArrowDown className="h-4 w-4" /></button>
            <button type="button" aria-label="Remove" onClick={() => remove(index)} className={`${smallButton} hover:text-destructive`}><Trash2 className="h-4 w-4" /></button>
          </div>;

          if (textOnly || !isObject(item)) return <div key={index} className="flex items-center gap-1.5"><textarea rows={String(item).length > 90 ? 3 : 1} aria-label={`${title(name)} ${index + 1}`} value={String(item ?? "")} onChange={event => replace(index, event.target.value)} className="field resize-y" />{tools}</div>;

          const heading = String(item.title || item.label || item.degree || item.company || `${title(name)} ${index + 1}`);
          const detail = [item.type, item.status, item.role, item.href].filter(Boolean).join(" · ");
          const expanded = open === index;
          return (
            <div key={index} className="overflow-hidden rounded-lg border border-border bg-card">
              <div className="flex items-center gap-1 p-2">
                <button type="button" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : index)} className="focus-ring flex min-w-0 flex-1 items-center gap-3 rounded p-1 text-left">
                  <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${expanded ? "" : "-rotate-90"}`} />
                  {/* eslint-disable-next-line @next/next/no-img-element -- the URL can point anywhere */}
                  {typeof item.imageUrl === "string" && item.imageUrl && <img src={item.imageUrl} alt="" className="h-10 w-16 shrink-0 rounded border border-border object-cover object-top" />}
                  <span className="min-w-0"><span className="block truncate text-sm font-semibold">{heading}</span>{detail && <span className="block truncate text-xs text-muted-foreground">{detail}</span>}</span>
                </button>
                {tools}
              </div>
              {expanded && <div className="border-t border-border p-3.5 sm:p-4"><ObjectFields value={item} onChange={next => replace(index, next)} /></div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ObjectFields({ value, onChange }: { value: JsonObject; onChange: (value: JsonValue) => void }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {Object.entries(value).filter(([key]) => key !== "id").map(([key, child]) => (
        <div key={key} className={(child && typeof child === "object") || isLong(key, child) ? "md:col-span-2" : ""}>
          <Field name={key} value={child} onChange={next => onChange({ ...value, [key]: next })} />
        </div>
      ))}
    </div>
  );
}

function isLong(name: string, value: JsonValue) {
  return typeof value === "string" && (value.length > 90 || /description|paragraph|summary|^text$|footerText/i.test(name));
}

function Field({ name, value, onChange }: { name: string; value: JsonValue; onChange: (value: JsonValue) => void }) {
  if (Array.isArray(value)) {
    if (name === "tech" || name === "technologies") return <TagList name={name} value={value as string[]} onChange={onChange} />;
    return <ListField name={name} value={value} onChange={onChange} />;
  }
  if (isObject(value)) return <fieldset className="rounded-lg border border-border p-3.5 sm:p-4"><legend className="px-1.5 text-sm font-bold">{title(name)}</legend><ObjectFields value={value} onChange={onChange} /></fieldset>;

  const hint = fieldHints[name];
  if (typeof value === "boolean") return <label className="flex min-h-[42px] cursor-pointer items-center justify-between gap-3 rounded-lg border border-input bg-card px-3 text-sm font-medium md:mt-[26px]"><span>{hint || title(name)}</span><input type="checkbox" checked={value} onChange={event => onChange(event.target.checked)} className="h-4 w-4 accent-[hsl(var(--primary))]" /></label>;

  const text = String(value ?? "");
  let control;
  if (choices[name]) control = <select value={text} onChange={event => onChange(event.target.value)} className="field h-[42px]">{Array.from(new Set([...choices[name], text])).map(option => <option key={option} value={option}>{option || "Not set"}</option>)}</select>;
  else if (isLong(name, value)) control = <textarea rows={3} value={text} onChange={event => onChange(event.target.value)} className="field resize-y leading-relaxed" />;
  else control = <input type={typeof value === "number" ? "number" : "text"} list={suggestions[name] ? `${name}-options` : undefined} value={text} onChange={event => onChange(typeof value === "number" ? Number(event.target.value) : event.target.value)} className="field" />;

  return (
    <label className="block text-sm font-medium">
      <span className="mb-1.5 block">{title(name)}</span>{control}
      {suggestions[name] && <datalist id={`${name}-options`}>{suggestions[name].map(option => <option key={option} value={option} />)}</datalist>}
      {hint && <span className="mt-1 block text-xs font-normal text-muted-foreground">{hint}</span>}
    </label>
  );
}

function Overview({ content, onOpen }: { content: SiteContent; onOpen: (section: SectionKey) => void }) {
  const skills = new Set(content.home.skills.capabilities.flatMap(group => group.tech));
  const numbers = [
    { label: "Projects", value: content.projects.length, section: "projects" as const },
    { label: "Live websites", value: content.projects.filter(project => project.status === "Live").length, section: "projects" as const },
    { label: "Services", value: content.services.length, section: "services" as const },
    { label: "Skills", value: skills.size, section: "home" as const },
  ];
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {numbers.map(item => <button key={item.label} type="button" onClick={() => onOpen(item.section)} className="panel focus-ring p-4 text-left transition-colors hover:border-primary/50"><span className="block text-2xl font-bold tabular-nums">{item.value}</span><span className="text-sm text-muted-foreground">{item.label}</span></button>)}
      </div>
      <section>
        <h2 className="mb-3 font-bold">Edit your website</h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {(Object.keys(sectionMeta) as SectionKey[]).map(key => { const meta = sectionMeta[key]; return <button key={key} type="button" onClick={() => onOpen(key)} className="panel focus-ring flex items-start gap-3 p-4 text-left transition-colors hover:border-primary/50"><span className="icon-tile h-9 w-9"><meta.icon /></span><span><span className="block text-sm font-bold">{meta.label}</span><span className="mt-0.5 block text-[.8125rem] leading-snug text-muted-foreground">{meta.description}</span></span></button>; })}
        </div>
      </section>
      <section>
        <div className="mb-3 flex items-center justify-between"><h2 className="font-bold">Projects on your site</h2><button type="button" onClick={() => onOpen("projects")} className="btn btn-outline h-8 px-3 text-xs">Manage projects</button></div>
        <ul className="panel divide-y divide-border">
          {content.projects.map(project => (
            <li key={project.id} className="flex items-center gap-3 p-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element -- the URL can point anywhere */}
              {project.imageUrl && <img src={project.imageUrl} alt="" className="h-10 w-16 shrink-0 rounded border border-border object-cover object-top" />}
              <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{project.title}</span><span className="block truncate text-xs text-muted-foreground">{project.type}{project.featured ? " · On home page" : ""}</span></span>
              <span className={`rounded px-2 py-1 text-xs font-semibold ${project.status === "Live" ? "bg-secondary text-primary" : "bg-muted text-muted-foreground"}`}>{project.status || "Not set"}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default function AdminDashboard({ initialContent }: { initialContent: SiteContent }) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [published, setPublished] = useState<SiteContent>(initialContent);
  const [active, setActive] = useState<View>("overview");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const dirty = content !== published;
  const sections = useMemo(() => Object.keys(sectionMeta).filter(key => key in content) as SectionKey[], [content]);
  const meta = active === "overview" ? { label: "Overview", description: "Everything on your website at a glance", icon: LayoutDashboard } : sectionMeta[active];

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function changeTheme(theme: ThemeSettings) {
    // Also switch this browser, so the choice is visible here and on the site.
    if (theme.mode !== content.theme.mode) setTheme(theme.mode);
    setContent(current => ({ ...current, theme }));
  }

  function open(view: View) { setActive(view); setMobileOpen(false); window.scrollTo({ top: 0 }); }

  async function save() {
    const snapshot = content;
    setSaving(true); setStatus(null);
    try {
      const response = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(snapshot) });
      const result = await response.json().catch(() => ({}));
      if (response.ok) {
        setPublished(snapshot);
        setStatus({ ok: true, text: `Published at ${new Date(result.savedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` });
        router.refresh();
      } else setStatus({ ok: false, text: response.status === 401 ? "Your session ended. Sign in again in a new tab, then save." : result.error || "Couldn't save. Try again." });
    } catch { setStatus({ ok: false, text: "Couldn't reach the server. Check your connection and try again." }); }
    setSaving(false);
  }

  async function logout() {
    if (dirty && !window.confirm("You have unpublished changes. Log out and lose them?")) return;
    setPublished(content);
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login"); router.refresh();
  }

  function sidebar(compact: boolean) {
    const item = (view: View, label: string, Icon: typeof Home) => <button key={view} type="button" onClick={() => open(view)} title={compact ? label : undefined} aria-label={label} aria-current={active === view ? "page" : undefined} className={`focus-ring flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${compact ? "justify-center" : ""} ${active === view ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}><Icon className="h-[18px] w-[18px] shrink-0" />{!compact && <span className="truncate">{label}</span>}</button>;
    return (
      <aside className={`flex h-full flex-col border-r border-border bg-card ${compact ? "w-[68px]" : "w-[232px]"}`}>
        <div className={`flex h-14 items-center gap-2.5 border-b border-border px-4 ${compact ? "justify-center" : ""}`}><LogoMark />{!compact && <span className="truncate text-sm font-bold">Portfolio admin</span>}</div>
        <nav aria-label="Dashboard" className="flex-1 space-y-1 overflow-y-auto p-2.5">
          {item("overview", "Overview", LayoutDashboard)}
          {sections.map(section => item(section, sectionMeta[section].label, sectionMeta[section].icon))}
        </nav>
        <div className="border-t border-border p-2.5"><button type="button" onClick={logout} aria-label="Log out" title={compact ? "Log out" : undefined} className={`focus-ring flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-destructive ${compact ? "justify-center" : ""}`}><LogOut className="h-[18px] w-[18px] shrink-0" />{!compact && "Log out"}</button></div>
      </aside>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Tries the selected theme here before it is published. */}
      <style dangerouslySetInnerHTML={{ __html: themeCss(content.theme.preset) }} />
      <datalist id="tech-options">{Object.keys(techIcons).filter(name => name !== "WhatsApp").map(name => <option key={name} value={name} />)}</datalist>
      <div className="fixed inset-y-0 left-0 z-40 hidden lg:block">{sidebar(collapsed)}</div>
      {mobileOpen && <div className="fixed inset-0 z-50 lg:hidden"><button type="button" className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} aria-label="Close menu" /><div className="relative h-full w-[232px]">{sidebar(false)}</div></div>}

      <div className={collapsed ? "lg:pl-[68px]" : "lg:pl-[232px]"}>
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={() => setMobileOpen(true)} className="btn btn-outline h-9 w-9 px-0 lg:hidden" aria-label="Open menu"><Menu /></button>
            <button type="button" onClick={() => setCollapsed(value => !value)} className={`${smallButton} hidden lg:grid`} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>{collapsed ? <PanelLeftOpen className="h-[18px] w-[18px]" /> : <PanelLeftClose className="h-[18px] w-[18px]" />}</button>
            <span className="hidden truncate text-sm text-muted-foreground sm:block" aria-live="polite">{dirty ? "Unpublished changes" : "All changes published"}</span>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="btn btn-outline h-9 w-9 px-0" aria-label="Toggle color theme">{mounted && (resolvedTheme === "dark" ? <Sun /> : <Moon />)}</button>
            <a href="/" target="_blank" className="btn btn-outline h-9 px-3" aria-label="View site"><ExternalLink /><span className="hidden sm:inline">View site</span></a>
            <button type="button" onClick={save} disabled={saving || !dirty} className="btn btn-primary h-9 px-3.5"><Save />{saving ? "Publishing…" : "Publish"}</button>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
          <h1 className="text-2xl font-bold tracking-tight">{meta.label}</h1>
          <p className="mb-6 mt-1 text-sm text-muted-foreground">{meta.description}</p>
          {status && <p role="status" className={`mb-5 flex items-center gap-2 rounded-lg border bg-card px-3.5 py-2.5 text-sm font-medium ${status.ok ? "border-primary/40 text-primary" : "border-destructive/50 text-destructive"}`}>{status.ok ? <CircleCheck className="h-4 w-4 shrink-0" /> : <CircleAlert className="h-4 w-4 shrink-0" />}{status.text}</p>}
          {active === "overview"
            ? <Overview content={content} onOpen={open} />
            : active === "theme" ? <ThemePicker value={content.theme} live={published.theme} onChange={changeTheme} />
            : <EditorSection key={active} name={active} value={content[active] as unknown as JsonValue} onChange={value => setContent(current => ({ ...current, [active]: value }))} />}
        </div>
      </div>
    </main>
  );
}

function EditorSection({ name, value, onChange }: { name: string; value: JsonValue; onChange: (value: JsonValue) => void }) {
  if (isObject(value)) {
    // Sections made only of groups (home, pages) get one tab per group instead of one very long form.
    const groups = Object.keys(value);
    if (groups.every(key => isObject(value[key]))) return <TabbedGroups value={value} onChange={onChange} />;
    return <div className="panel p-4 sm:p-5"><ObjectFields value={value} onChange={onChange} /></div>;
  }
  return <Field name={name} value={value} onChange={onChange} />;
}

function TabbedGroups({ value, onChange }: { value: JsonObject; onChange: (value: JsonValue) => void }) {
  const [tab, setTab] = useState(Object.keys(value)[0]);
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Page sections">{Object.keys(value).map(key => <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)} className={`btn h-9 px-3 ${tab === key ? "btn-primary" : "btn-outline font-medium"}`}>{title(key)}</button>)}</div>
      <div className="panel p-4 sm:p-5"><ObjectFields key={tab} value={value[tab] as JsonObject} onChange={next => onChange({ ...value, [tab]: next })} /></div>
    </div>
  );
}
