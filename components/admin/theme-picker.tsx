"use client";

import { Check, Moon, Sun } from "lucide-react";
import LogoMark from "@/components/portfolio/logo";
import { getTheme, themes, themeVariables, type Theme } from "@/lib/themes";

export type ThemeSettings = { preset: string; mode: string };

/** A tiny page in the theme's own colours. */
function Preview({ theme, mode }: { theme: Theme; mode: "light" | "dark" }) {
  return (
    <span className="block bg-background p-3 text-foreground" style={themeVariables(theme, mode)}>
      <span className="flex items-center justify-between"><LogoMark className="h-5 w-5" /><span className="h-1.5 w-8 rounded-full bg-border" /></span>
      <span className="mt-3 block text-[.8125rem] font-bold leading-tight">I build <span className="text-primary">shops</span></span>
      <span className="mt-1.5 block h-1.5 w-full rounded-full bg-muted-foreground/40" />
      <span className="mt-1 block h-1.5 w-2/3 rounded-full bg-muted-foreground/40" />
      <span className="mt-3 flex gap-1.5"><span className="h-5 flex-1 rounded bg-primary" /><span className="h-5 flex-1 rounded border border-border bg-card" /></span>
      <span className="mt-2 block h-6 rounded bg-secondary" />
    </span>
  );
}

export default function ThemePicker({ value, live, onChange }: { value: ThemeSettings; live: ThemeSettings; onChange: (value: ThemeSettings) => void }) {
  const selected = getTheme(value.preset).id;
  const onSite = getTheme(live.preset).id;
  return (
    <div className="space-y-7">
      <section>
        <h2 className="font-bold">Colour theme</h2>
        <p className="mb-3 mt-0.5 text-sm text-muted-foreground">Select one to try it on this dashboard. Publish puts it on your website.</p>
        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3">
          {themes.map(theme => {
            const current = theme.id === selected;
            return (
              <button key={theme.id} type="button" aria-pressed={current} onClick={() => onChange({ ...value, preset: theme.id })} className={`focus-ring overflow-hidden rounded-lg border bg-card text-left transition-shadow ${current ? "border-primary ring-2 ring-primary" : "border-border hover:border-primary/50"}`}>
                <span className="grid grid-cols-2" aria-hidden="true"><Preview theme={theme} mode="light" /><Preview theme={theme} mode="dark" /></span>
                <span className="flex items-center justify-between gap-2 border-t border-border px-3 py-2.5">
                  <span className="min-w-0"><span className="block truncate text-sm font-bold">{theme.name}</span><span className="block truncate text-xs text-muted-foreground">{theme.id === onSite ? "On your website now" : theme.description}</span></span>
                  {current && <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="h-3.5 w-3.5" /></span>}
                </span>
              </button>
            );
          })}
        </div>
      </section>
      <section>
        <h2 className="font-bold">New visitors see</h2>
        <p className="mb-3 mt-0.5 text-sm text-muted-foreground">Anyone can still switch with the sun and moon button, and their choice is remembered.</p>
        <div className="flex gap-2" role="group" aria-label="New visitors see">
          {([["light", "Light", Sun], ["dark", "Dark", Moon]] as const).map(([mode, label, Icon]) => (
            <button key={mode} type="button" aria-pressed={value.mode === mode} onClick={() => onChange({ ...value, mode })} className={`btn h-10 ${value.mode === mode ? "btn-primary" : "btn-outline"}`}><Icon />{label}</button>
          ))}
        </div>
      </section>
    </div>
  );
}
