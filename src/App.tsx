import React, { ReactNode, SVGProps, useEffect, useMemo, useState } from "react";

type NavItem = string;

type FeaturedItem = {
  id: number;
  type: "Video" | "Guide";
  category: "Leveling" | "PvP" | "Mythic+";
  title: string;
  description: string;
  length: string;
  accent: string;
};

type CategoryName = "All" | "Leveling" | "PvP" | "Delves" | "Mythic+" | "Gear";

type CategoryCard = {
  name: Exclude<CategoryName, "All">;
  blurb: string;
  icon: React.ComponentType<IconProps>;
  glow: string;
};

type GuideItem = {
  title: string;
  category: Exclude<CategoryName, "All">;
  date: string;
  description: string;
};

type GearItem = {
  title: string;
  type: string;
};

type SocialLink = {
  label: string;
  href: string;
  icon: React.ComponentType<IconProps>;
};

type IconProps = {
  className?: string;
};

type CardProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  action?: ReactNode;
};

type CategoryBadgeProps = {
  children: ReactNode;
  category: CategoryName;
};

type IconBaseProps = SVGProps<SVGSVGElement> & {
  children: ReactNode;
};

const navItems: NavItem[] = ["Videos", "Leveling", "PvP", "Delves", "Mythic+", "Gear", "About"];

const featuredItems: FeaturedItem[] = [
  {
    id: 1,
    type: "Video",
    category: "Leveling",
    title: "Fastest Midnight Alt Leveling Route",
    description: "A practical route breakdown with pull pacing, route order, and where the real XP starts to spike.",
    length: "8:42",
    accent: "from-violet-700/70 via-fuchsia-600/20 to-transparent",
  },
  {
    id: 2,
    type: "Guide",
    category: "PvP",
    title: "Sub Rogue BGB Strategy Guide",
    description: "Win conditions, opener logic, target swaps, and what actually keeps players stuck.",
    length: "11:05",
    accent: "from-rose-700/70 via-orange-500/20 to-transparent",
  },
  {
    id: 3,
    type: "Video",
    category: "Mythic+",
    title: "Mistweaver +12 Skyreach POV",
    description: "Danger points, cooldown flow, and clean healing decisions in a real run.",
    length: "15:33",
    accent: "from-cyan-700/70 via-blue-500/20 to-transparent",
  },
];

const categoryCards: CategoryCard[] = [
  {
    name: "Leveling",
    blurb: "XP farms, routes, and alt efficiency.",
    icon: ArrowUpBadgeIcon,
    glow: "shadow-[0_0_30px_rgba(74,222,128,0.18)]",
  },
  {
    name: "PvP",
    blurb: "BGB, arena, and winning habits.",
    icon: SwordsIcon,
    glow: "shadow-[0_0_30px_rgba(248,113,113,0.18)]",
  },
  {
    name: "Delves",
    blurb: "Boss tips, class matchups, and routes.",
    icon: PortalIcon,
    glow: "shadow-[0_0_30px_rgba(96,165,250,0.18)]",
  },
  {
    name: "Mythic+",
    blurb: "Pull logic, route notes, and mechanics.",
    icon: KeyIcon,
    glow: "shadow-[0_0_30px_rgba(168,85,247,0.18)]",
  },
  {
    name: "Gear",
    blurb: "Creator setup and recommended tools.",
    icon: HelmIcon,
    glow: "shadow-[0_0_30px_rgba(250,204,21,0.14)]",
  },
];

const guideLibrary: GuideItem[] = [
  {
    title: "The War Within Leveling Guide 1–70",
    category: "Leveling",
    date: "May 18, 2024",
    description: "Fastest routes, zone order, and tips to hit max level with less downtime.",
  },
  {
    title: "Solo Shuffle: Climb the Rating Ladder",
    category: "PvP",
    date: "May 16, 2024",
    description: "Mindset, matchup priorities, and how to stop bleeding rounds.",
  },
  {
    title: "Zaralek Delves: Gold & Loot Guide",
    category: "Delves",
    date: "May 14, 2024",
    description: "Best delves for gear, gold, and repeatable value.",
  },
  {
    title: "Mythic+ Dungeon Cheat Sheet",
    category: "Mythic+",
    date: "May 12, 2024",
    description: "Routes, interrupts, and key mechanics worth tracking every run.",
  },
  {
    title: "SteelSeries Apex Pro Setup for Content Creators",
    category: "Gear",
    date: "May 10, 2024",
    description: "A practical keyboard setup page for your stream and recording workflow.",
  },
];

const creatorGear: GearItem[] = [
  { title: "Elgato 4K X", type: "Capture Card" },
  { title: "Shure SM7B", type: "Microphone" },
  { title: "SteelSeries Apex Pro", type: "Keyboard" },
  { title: "Logitech G Pro X", type: "Headset" },
];

const socialLinks: SocialLink[] = [
  { label: "YouTube", href: "#", icon: YoutubeIcon },
  { label: "Discord", href: "#", icon: DiscordIcon },
  { label: "X", href: "#", icon: XIcon },
];

const tagColors: Record<CategoryName, string> = {
  All: "border-white/10 bg-white/5 text-zinc-200",
  Leveling: "bg-emerald-500/15 text-emerald-300 border-emerald-400/20",
  PvP: "bg-rose-500/15 text-rose-300 border-rose-400/20",
  Delves: "bg-sky-500/15 text-sky-300 border-sky-400/20",
  "Mythic+": "bg-violet-500/15 text-violet-300 border-violet-400/20",
  Gear: "bg-amber-500/15 text-amber-300 border-amber-400/20",
};

const filterCategories: CategoryName[] = ["All", "Leveling", "PvP", "Delves", "Mythic+", "Gear"];

const buttonBase =
  "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-violet-400/60";

function IconBase({ children, className = "h-4 w-4", ...props }: IconBaseProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

function PlayIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <polygon points="8 5 19 12 8 19 8 5" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

function SearchIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-4.2-4.2" />
    </IconBase>
  );
}

function ArrowRightIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M5 12h14" />
      <path d="m13 5 7 7-7 7" />
    </IconBase>
  );
}

function YoutubeIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <rect x="2.5" y="6" width="19" height="12" rx="3" />
      <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

function DiscordIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M8 8.5c2.8-1.5 5.2-1.5 8 0" />
      <path d="M7.5 16c2.7 1.6 6.3 1.6 9 0" />
      <path d="M7 9c-1.3 1.6-2 3.5-2 5.5 1.3 1.1 2.7 1.8 4 2.2" />
      <path d="M17 9c1.3 1.6 2 3.5 2 5.5-1.3 1.1-2.7 1.8-4 2.2" />
      <circle cx="9.5" cy="12.5" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="12.5" r="0.75" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

function XIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M4 4 20 20" />
      <path d="M20 4 4 20" />
    </IconBase>
  );
}

function MailIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </IconBase>
  );
}

function MenuIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </IconBase>
  );
}

function ArrowUpBadgeIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M12 20V6" />
      <path d="m7 11 5-5 5 5" />
      <path d="M6 22h12" />
    </IconBase>
  );
}

function SwordsIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M14.5 5.5 18.5 1.5" />
      <path d="M5.5 14.5 1.5 18.5" />
      <path d="M9 15 15 9" />
      <path d="M8 8 16 16" />
      <path d="M6 6 8 8" />
      <path d="M16 16 18 18" />
      <path d="M4 20 8 16" />
      <path d="M16 8 20 4" />
    </IconBase>
  );
}

function PortalIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M6 20h12" />
      <path d="M7 20V6l5-3 5 3v14" />
      <path d="M10 12h4" />
    </IconBase>
  );
}

function KeyIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <circle cx="8" cy="15" r="3" />
      <path d="M10.5 13.5 20 4" />
      <path d="M17 4h3v3" />
      <path d="M15 6h3v3" />
    </IconBase>
  );
}

function HelmIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="M6 18V9l6-4 6 4v9" />
      <path d="M9 18v-4h6v4" />
      <path d="M7 10h10" />
    </IconBase>
  );
}

function GemIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="m6 8 3-4h6l3 4-6 12-6-12Z" />
      <path d="M3 8h18" />
      <path d="m9 4 3 4 3-4" />
    </IconBase>
  );
}

function Card({ children, className = "", id }: CardProps) {
  return (
    <div id={id} className={`rounded-[1.75rem] border border-white/10 bg-white/5 backdrop-blur-sm ${className}`}>
      {children}
    </div>
  );
}

function SectionHeader({ eyebrow, title, action }: SectionHeaderProps) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="text-xs uppercase tracking-[0.24em] text-violet-300/80">{eyebrow}</div>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

function CategoryBadge({ children, category }: CategoryBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${tagColors[category]}`}
    >
      {children}
    </span>
  );
}

function LogoMark() {
  return (
    <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center">
      <div className="absolute -top-16 left-1/2 z-20 -translate-x-1/2 md:-top-20">
        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-violet-400/30 bg-zinc-950/90 shadow-[0_0_60px_rgba(139,92,246,0.35)] md:h-36 md:w-36">
          <div className="absolute inset-1 rounded-full border border-white/10 bg-[radial-gradient(circle_at_40%_35%,rgba(255,255,255,0.06),transparent_45%),radial-gradient(circle_at_bottom,rgba(139,92,246,0.18),transparent_55%)]" />
          <div className="relative text-center leading-none">
            <div className="text-4xl md:text-5xl">💀</div>
            <div className="absolute -right-6 top-2 rotate-12 text-3xl md:text-4xl">👍</div>
          </div>
        </div>
      </div>

      <div className="relative mt-14 w-full rounded-[2rem] border border-violet-400/20 bg-[linear-gradient(180deg,rgba(15,15,24,0.94),rgba(7,7,12,0.98))] px-5 pb-6 pt-10 shadow-[0_0_80px_rgba(76,29,149,0.45)] md:px-8 md:pb-8 md:pt-12">
        <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.22),transparent_34%),radial-gradient(circle_at_bottom,rgba(99,102,241,0.16),transparent_34%)]" />
        <div className="pointer-events-none absolute left-4 right-4 top-3 h-px bg-gradient-to-r from-transparent via-violet-300/30 to-transparent" />
        <div className="pointer-events-none absolute bottom-3 left-4 right-4 h-px bg-gradient-to-r from-transparent via-violet-300/20 to-transparent" />

        <div className="relative text-center">
          <div className="font-serif text-4xl font-black uppercase tracking-[0.08em] text-zinc-50 drop-shadow-[0_0_20px_rgba(168,85,247,0.5)] sm:text-6xl lg:text-7xl">
            CHADAVER<span className="text-violet-400">.GG</span>
          </div>
          <div className="mx-auto mt-4 flex max-w-fit items-center gap-3 rounded-full border border-white/10 bg-black/30 px-5 py-2 text-xs uppercase tracking-[0.38em] text-violet-200/90">
            <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_14px_rgba(168,85,247,0.9)]" />
            ChadaverTV
            <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_14px_rgba(168,85,247,0.9)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChadaverGGHomepage() {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryName>("All");
  const [email, setEmail] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const filteredGuides = useMemo<GuideItem[]>(() => {
    if (selectedCategory === "All") return guideLibrary;
    return guideLibrary.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!submitted) return;
    const timer = window.setTimeout(() => setSubmitted(false), 2600);
    return () => window.clearTimeout(timer);
  }, [submitted]);

  const handleEmailSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-[#05050a] text-zinc-100 selection:bg-violet-500/30 selection:text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(88,28,135,0.22),transparent_25%),radial-gradient(circle_at_top_right,rgba(99,102,241,0.12),transparent_30%),linear-gradient(180deg,#05050a_0%,#070711_35%,#05050a_100%)]" />
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:36px_36px] opacity-[0.08]" />

      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-50 rounded-[1.75rem] border border-white/10 bg-zinc-950/70 px-4 py-3 backdrop-blur-xl shadow-[0_10px_50px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between gap-4">
            <a href="#top" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-300 shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                <GemIcon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Chadaver.gg</div>
                <div className="text-sm font-semibold text-zinc-100">WoW creator hub</div>
              </div>
            </a>

            <nav className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\+/g, "")}`}
                  className="rounded-2xl px-4 py-2 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-300 transition hover:border-violet-400/30 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <a
                href="#community"
                className={`${buttonBase} bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-[0_0_28px_rgba(139,92,246,0.32)] hover:brightness-110`}
              >
                Join the community
              </a>
            </div>

            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-200 lg:hidden"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>

          {mobileOpen ? (
            <div className="mt-4 grid gap-2 rounded-[1.5rem] border border-white/10 bg-black/30 p-3 lg:hidden">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\+/g, "")}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
                >
                  {item}
                </a>
              ))}
              <a
                href="#community"
                className="mt-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Join the community
              </a>
            </div>
          ) : null}
        </header>

        <main id="top" className="pb-12">
          <section className="relative overflow-hidden pt-8 sm:pt-10 lg:pt-14">
            <div className="pointer-events-none absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.12),transparent_45%)]" />
            <div className="mx-auto max-w-6xl text-center">
              <LogoMark />

              <h1 className="mt-8 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                WoW guides, videos, and creator hub.
              </h1>
              <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-zinc-300 sm:text-lg">
                In-depth guides, practical gameplay breakdowns, and a dark fantasy brand experience built around your channel.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#videos"
                  className={`${buttonBase} min-w-[190px] bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-[0_0_30px_rgba(139,92,246,0.32)] hover:brightness-110`}
                >
                  <PlayIcon className="mr-2 h-4 w-4" />
                  Watch latest
                </a>
                <a
                  href="#guides"
                  className={`${buttonBase} min-w-[190px] border border-white/10 bg-white/5 text-white hover:bg-white/10`}
                >
                  <SearchIcon className="mr-2 h-4 w-4" />
                  Browse guides
                </a>
              </div>
            </div>
          </section>

          <section id="videos" className="pt-14">
            <SectionHeader
              eyebrow="Featured content"
              title="Latest uploads and anchor content"
              action={
                <a href="#guides" className="inline-flex items-center text-sm font-medium text-violet-300 hover:text-violet-200">
                  View all guides <ArrowRightIcon className="ml-2 h-4 w-4" />
                </a>
              }
            />

            <div className="grid gap-4 lg:grid-cols-3">
              {featuredItems.map((item) => (
                <Card key={item.id} className="overflow-hidden transition hover:-translate-y-1 hover:border-violet-400/20">
                  <div className={`relative aspect-video bg-gradient-to-br ${item.accent}`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_35%),linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,0.72))]" />
                    <div className="absolute left-4 top-4">
                      <CategoryBadge category={item.category}>{item.type}</CategoryBadge>
                    </div>
                    <div className="absolute bottom-4 right-4 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-xs text-zinc-200">
                      {item.length}
                    </div>
                    <div className="absolute inset-x-4 bottom-4">
                      <div className="text-sm uppercase tracking-[0.18em] text-zinc-400">{item.category}</div>
                      <div className="mt-1 text-xl font-semibold text-white">{item.title}</div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm leading-6 text-zinc-400">{item.description}</p>
                    <button type="button" className="mt-4 inline-flex items-center text-sm font-medium text-violet-300 hover:text-violet-200">
                      Open page <ArrowRightIcon className="ml-2 h-4 w-4" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section id="leveling" className="pt-14">
            <SectionHeader eyebrow="Explore by category" title="Find the exact type of content faster" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {categoryCards.map(({ name, blurb, icon: Icon, glow }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSelectedCategory(name)}
                  className={`text-left ${glow}`}
                >
                  <Card
                    className={`h-full p-5 transition hover:border-violet-400/20 ${selectedCategory === name ? "border-violet-400/40 bg-violet-500/10" : ""}`}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/30 text-zinc-100">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="mt-5 text-lg font-semibold text-white">{name}</div>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{blurb}</p>
                  </Card>
                </button>
              ))}
            </div>
          </section>

          <section id="guides" className="grid gap-6 pt-14 lg:grid-cols-[1.3fr_0.9fr]">
            <Card className="p-6 sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-violet-300/80">Guide library</div>
                  <h2 className="mt-1 text-2xl font-semibold text-white">Recent posts and searchable pages</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {filterCategories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${selectedCategory === category ? "border-violet-400/40 bg-violet-500/10 text-violet-200" : "border-white/10 bg-white/5 text-zinc-400 hover:text-white"}`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {filteredGuides.map((guide) => (
                  <div
                    key={guide.title}
                    className="rounded-[1.4rem] border border-white/10 bg-black/25 p-4 transition hover:border-violet-400/20"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="text-lg font-semibold text-white">{guide.title}</div>
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">{guide.description}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <CategoryBadge category={guide.category}>{guide.category}</CategoryBadge>
                        <span className="text-xs uppercase tracking-[0.18em] text-zinc-500">{guide.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="space-y-6">
              <Card id="gear" className="p-6 sm:p-7">
                <div className="text-xs uppercase tracking-[0.24em] text-violet-300/80">Creator setup</div>
                <h2 className="mt-1 text-2xl font-semibold text-white">Recommended gear</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {creatorGear.map((item, index) => (
                    <div key={item.title} className="rounded-[1.4rem] border border-white/10 bg-black/25 p-4">
                      <div className="flex h-24 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-800 text-violet-300">
                        {index === 0 ? "▭" : index === 1 ? "🎙️" : index === 2 ? "⌨️" : "🎧"}
                      </div>
                      <div className="mt-4 text-base font-semibold text-white">{item.title}</div>
                      <div className="mt-1 text-sm text-zinc-400">{item.type}</div>
                      <button type="button" className="mt-3 inline-flex items-center text-sm font-medium text-violet-300 hover:text-violet-200">
                        View <ArrowRightIcon className="ml-2 h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </Card>

              <Card id="about" className="p-6 sm:p-7">
                <div className="text-xs uppercase tracking-[0.24em] text-violet-300/80">Why this site works</div>
                <h2 className="mt-1 text-2xl font-semibold text-white">Built for discoverability</h2>
                <div className="mt-5 space-y-3 text-sm leading-6 text-zinc-300">
                  <div className="rounded-[1.2rem] border border-white/10 bg-black/25 p-4">
                    Each strong video gets a matching guide page with notes, builds, route logic, and searchable text.
                  </div>
                  <div className="rounded-[1.2rem] border border-white/10 bg-black/25 p-4">
                    Category pages make it easier to organize leveling, PvP, delves, Mythic+, and setup content.
                  </div>
                  <div className="rounded-[1.2rem] border border-white/10 bg-black/25 p-4">
                    The homepage is responsive, interactive, and ready to turn into a production landing page.
                  </div>
                </div>
              </Card>
            </div>
          </section>
        </main>

        <footer id="community" className="mt-14 rounded-[2rem] border border-white/10 bg-zinc-950/70 p-6 backdrop-blur-xl sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
                  <GemIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Chadaver.gg</div>
                  <div className="text-sm text-zinc-400">WoW guides, videos, and creator hub.</div>
                </div>
              </div>
              <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-400">
                A dark fantasy landing page for your channel brand, built to support videos, guides, recommended gear, and future monetization paths.
              </p>

              <div className="mt-5 flex items-center gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-300 transition hover:border-violet-400/30 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <Card className="p-5 sm:p-6">
              <div className="text-xs uppercase tracking-[0.24em] text-violet-300/80">Join the community</div>
              <h3 className="mt-1 text-2xl font-semibold text-white">Get updates, guides, and creator news</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                This form is wired for interaction in the preview and ready to hook into a real email service later.
              </p>

              <form onSubmit={handleEmailSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
                <label className="sr-only" htmlFor="email-signup">Email address</label>
                <div className="flex-1">
                  <input
                    id="email-signup"
                    type="email"
                    required
                    value={email}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)}
                    placeholder="Your email address"
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-400/60"
                  />
                </div>
                <button
                  type="submit"
                  className={`${buttonBase} bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:brightness-110`}
                >
                  <MailIcon className="mr-2 h-4 w-4" />
                  Subscribe
                </button>
              </form>

              <div className="mt-3 min-h-[24px] text-sm text-violet-200">
                {submitted ? "Subscribed in preview mode — connect this to your email platform for production." : ""}
              </div>
            </Card>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <div>© 2024 Chadaver.gg. Built for champions.</div>
            <div className="flex flex-wrap gap-4">
              <a href="#about" className="hover:text-zinc-300">About</a>
              <a href="#guides" className="hover:text-zinc-300">Guides</a>
              <a href="#gear" className="hover:text-zinc-300">Gear</a>
              <a href="#community" className="hover:text-zinc-300">Community</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
