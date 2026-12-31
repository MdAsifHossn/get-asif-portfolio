import { education, experiences, personalInfo, projects } from "@/lib/portfolio-data";

export const defaultSiteContent = {
  /** preset is an id from lib/themes.ts; mode is what new visitors see, "light" or "dark". */
  theme: { preset: "forest", mode: "light" },
  site: {
    name: personalInfo.name,
    role: "Web Developer",
    location: personalInfo.location,
    email: personalInfo.email,
    phone: personalInfo.phone,
    whatsapp: "8801627949479",
    github: personalInfo.github,
    linkedin: personalInfo.linkedin,
    facebook: personalInfo.facebook,
    siteUrl: "https://getasif.netlify.app",
    availability: "Available for new projects",
    footerText: "Websites, online shops and dashboards for growing businesses.",
  },
  navigation: [
    { href: "/", label: "Home" }, { href: "/work", label: "Work" },
    { href: "/services", label: "Services" }, { href: "/about", label: "About" },
  ],
  home: {
    hero: {
      eyebrow: "Web developer in Dhaka, Bangladesh",
      title: "Websites, shops and dashboards",
      accent: "that help your business grow",
      rotatingStart: "I build",
      rotatingWords: ["online shops", "business websites", "admin dashboards", "learning platforms", "mobile apps"],
      description: "I design and build fast websites that look good on every phone, and a simple dashboard so you can run them yourself.",
      primaryButton: "See my work",
      secondaryButton: "View résumé",
      resumeUrl: "/resume",
      image: "/images/asif-hero-v2.jpg",
      highlights: ["4+ years of experience", "Mobile-first design", "Your own dashboard"],
    },
    work: { eyebrow: "My work", title: "Websites I have built", description: "Open any project to see the details or visit it live." },
    process: { eyebrow: "How it works", title: "From first message to launch", steps: [
      { icon: "message", title: "Tell me your idea", text: "Share what your business does and what you need." },
      { icon: "layout", title: "See the plan", text: "You get a clear page list, features and timeline." },
      { icon: "code", title: "I build it", text: "You review real pages as they are made." },
      { icon: "rocket", title: "Launch and learn", text: "The site goes live and I show you the dashboard." },
    ] },
    skills: { eyebrow: "My skills", title: "Tools I work with every day", description: "Modern, well-supported technology that keeps your website fast and easy to maintain.", capabilities: [
      { icon: "palette", title: "Frontend", text: "What your visitors see and use.", tech: ["React", "Next.js", "TypeScript", "JavaScript", "Vue.js", "Nuxt", "Astro"] },
      { icon: "blocks", title: "Design, motion and 3D", text: "Clean layouts, smooth details and 3D scenes.", tech: ["Tailwind CSS", "shadcn/ui", "Sass", "Bootstrap", "GSAP", "Framer Motion", "Three.js"] },
      { icon: "database", title: "Backend and mobile", text: "Orders, content, accounts and Android apps.", tech: ["MongoDB", "Supabase", "Prisma", "Wix", "TanStack Query", "Kotlin", "Android"] },
      { icon: "workflow", title: "Tools and hosting", text: "Reliable delivery and launch.", tech: ["Git", "GitHub", "Vercel", "Netlify", "Cloudflare", "Postman", "Jira"] },
    ] },
    about: {
      eyebrow: "About me", title: "Hi, I'm Asif.", accent: "I build with care.",
      paragraph1: "I'm a web developer based in Dhaka, and my hometown is Jhenaidah. For more than four years I've helped teams and business owners turn ideas into websites people enjoy using, across shops, education and hiring.",
      paragraph2: "I keep communication clear, build for phones first and hand over a site you can update without calling a developer.",
      values: [
        { icon: "compass", title: "Business first", text: "Every page starts from what your customer needs to do." },
        { icon: "layers", title: "Ready to grow", text: "New pages, products and features are easy to add later." },
        { icon: "code", title: "Care in the details", text: "Fast loading, clear text and tidy screens on every device." },
      ],
    },
    contact: { eyebrow: "Contact", title: "Tell me about", accent: "your project", description: "Write what you need. I'll reply with a clear next step." },
  },
  pages: {
    about: { eyebrow: "About me", title: "The person", accent: "behind the work", description: "My background, experience and how I like to work.", storyTitle: "Curious, grounded and always learning", storyParagraph1: "I grew up in Jhenaidah and studied science there before moving on to computer science at BUBT. I started with the building blocks of the web and grew through real product work in React, Next.js, Vue, Nuxt and Wix. Today I take a website from the first sketch to launch, including the dashboard behind it.", storyParagraph2: "Outside software, I care about family, purposeful living and sustainable rural enterprise in Bangladesh. That keeps me practical: create value, build trust and think beyond the next release.", image: "/images/asif-hero-v2.jpg" },
    work: { eyebrow: "My work", title: "Websites I have", accent: "designed and built", description: "Online shops, company websites, learning platforms, apps and a 3D game.", approachEyebrow: "My approach", approachTitle: "Clear process, fewer surprises", principles: ["Understand the business and its customers", "Agree on pages, features and timeline", "Build with real content, phones first", "Test, launch and support"] },
    services: { eyebrow: "Services", title: "What I can", accent: "build for you", description: "Choose a starting point. Every project is shaped around your business." },
    contact: { eyebrow: "Contact", title: "Let's talk about", accent: "your project", description: "Send a message here, by email or on WhatsApp." },
  },
  services: [
    { icon: "store", title: "Online shop", text: "Sell your products with a shop that is easy to order from.", items: ["Product and category pages", "Cash on delivery and bKash", "Order tracking", "Admin dashboard"] },
    { icon: "globe", title: "Business website", text: "A professional website that explains what you do and brings in customers.", items: ["Custom design", "Fast on mobile", "Contact form and WhatsApp", "Search-ready pages"] },
    { icon: "dashboard", title: "Admin dashboard", text: "One private place to manage your content, orders and customers.", items: ["Secure login", "Content and photo editing", "Orders and stock", "Sales charts"] },
    { icon: "refresh", title: "Website redesign", text: "Give your current website a cleaner look and better speed.", items: ["Design refresh", "Speed improvements", "Mobile fixes", "Wix and WordPress sites"] },
  ],
  projects,
  experiences,
  education,
};

export type SiteContent = typeof defaultSiteContent;
