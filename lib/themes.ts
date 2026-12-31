/** Every colour of the site comes from here. The dashboard stores only the id of the chosen theme. */
type Recipe = {
  id: string; name: string; description: string; radius: string;
  /** Main colour on light pages (carries white text) and on dark pages (carries dark text). */
  light: [number, number, number]; dark: [number, number, number];
  /** Hue and strength of the page background. */
  paper: [number, number];
  /** Strength of the coloured surfaces: 1 is normal, 0 is plain grey. */
  tone?: number;
};

const recipes: Recipe[] = [
  { id: "forest", name: "Forest Green", description: "Calm and trustworthy", radius: ".4rem", light: [161, 62, 25], dark: [156, 48, 58], paper: [80, 24] },
  { id: "ocean", name: "Ocean Blue", description: "Clean and professional", radius: ".5rem", light: [214, 78, 38], dark: [210, 88, 69], paper: [210, 36] },
  { id: "lagoon", name: "Lagoon Teal", description: "Fresh and modern", radius: ".7rem", light: [190, 85, 25], dark: [183, 58, 57], paper: [185, 26] },
  { id: "indigo", name: "Royal Indigo", description: "Confident and techy", radius: ".5rem", light: [242, 54, 48], dark: [236, 86, 77], paper: [235, 32] },
  { id: "violet", name: "Soft Violet", description: "Creative and gentle", radius: ".85rem", light: [272, 52, 43], dark: [270, 74, 77], paper: [275, 28] },
  { id: "rose", name: "Rose Pink", description: "Warm and stylish", radius: ".85rem", light: [334, 66, 40], dark: [338, 78, 74], paper: [340, 34] },
  { id: "crimson", name: "Crimson Red", description: "Bold and energetic", radius: ".3rem", light: [354, 68, 39], dark: [356, 82, 72], paper: [20, 24] },
  { id: "terracotta", name: "Terracotta", description: "Earthy and friendly", radius: ".6rem", light: [16, 68, 36], dark: [18, 78, 66], paper: [34, 40] },
  { id: "honey", name: "Golden Honey", description: "Sunny and premium", radius: ".5rem", light: [36, 88, 27], dark: [42, 88, 60], paper: [44, 44] },
  { id: "ink", name: "Mono Ink", description: "Minimal black and white", radius: ".25rem", light: [220, 12, 15], dark: [220, 10, 90], paper: [220, 8], tone: .3 },
];

type Colors = Record<string, string>;
export type Theme = { id: string; name: string; description: string; radius: string; light: Colors; dark: Colors };

function build({ id, name, description, radius, light, dark, paper: [paperHue, paperTone], tone = 1 }: Recipe): Theme {
  const hue = light[0];
  const hsl = (h: number, s: number, l: number) => `${h} ${Math.round(s * tone)}% ${l}%`;
  const main = ([h, s, l]: [number, number, number]) => `${h} ${s}% ${l}%`;
  // The logo keeps its own two colours, so it looks the same on light and dark pages.
  const logo = { logo: main(light), "logo-accent": `${dark[0]} ${Math.min(dark[1], 70)}% 76%` };
  const surface = (background: string, card: string, text: string, soft: string, softText: string, muted: string) => ({
    background, foreground: text, card, "card-foreground": text, popover: card, "popover-foreground": text,
    secondary: soft, "secondary-foreground": softText, accent: soft, "accent-foreground": softText, muted,
  });
  return {
    id, name, description, radius,
    light: {
      ...logo,
      ...surface(`${paperHue} ${paperTone}% 96%`, "0 0% 100%", hsl(hue, 24, 10), hsl(hue, 34, 92), hsl(hue, 50, 18), `${paperHue} ${Math.round(paperTone * .65)}% 92%`),
      primary: main(light), "primary-foreground": "0 0% 100%", ring: main(light),
      "muted-foreground": hsl(hue, 9, 36), tint: hsl(hue, 36, 91),
      destructive: "0 68% 46%", "destructive-foreground": "0 0% 100%",
      border: `${paperHue} ${Math.round(paperTone * .55)}% 85%`, input: `${paperHue} ${Math.round(paperTone * .55)}% 80%`,
    },
    dark: {
      ...logo,
      ...surface(hsl(hue, 18, 7), hsl(hue, 16, 10), hsl(paperHue, 18, 93), hsl(hue, 20, 16), hsl(hue, 26, 86), hsl(hue, 14, 14)),
      primary: main(dark), "primary-foreground": hsl(hue, 40, 7), ring: main(dark),
      "muted-foreground": hsl(hue, 8, 66), tint: hsl(hue, 22, 11),
      destructive: "0 70% 62%", "destructive-foreground": "0 0% 8%",
      border: hsl(hue, 12, 19), input: hsl(hue, 12, 25),
    },
  };
}

export const themes = recipes.map(build);

export function getTheme(id: string) {
  return themes.find(theme => theme.id === id) || themes[0];
}

/** The colours as CSS custom properties, for a style attribute. */
export function themeVariables(theme: Theme, mode: "light" | "dark") {
  return Object.fromEntries([...Object.entries(theme[mode]).map(([key, value]) => [`--${key}`, value]), ["--radius", theme.radius]]) as React.CSSProperties;
}

/** The whole theme as a style sheet. */
export function themeCss(id: string) {
  const theme = getTheme(id);
  const block = (colors: Colors) => Object.entries(colors).map(([key, value]) => `--${key}:${value}`).join(";");
  return `html:root{${block(theme.light)};--radius:${theme.radius}}html.dark{${block(theme.dark)}}`;
}
