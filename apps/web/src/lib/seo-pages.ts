// classifind-canonical-20261217: per-page SEO (self canonical, unique title/description)
// and detection of placeholder pages that must stay out of Google.
// Undo: bash /root/bk/classifind-canonical-20261217/UNDO.sh --yes
export const SITE = "https://classifind.online";

export const CITIES: Record<string, string> = {
  sydney: "Sydney", melbourne: "Melbourne", brisbane: "Brisbane", perth: "Perth",
  adelaide: "Adelaide", "gold-coast": "Gold Coast", canberra: "Canberra",
  newcastle: "Newcastle", wollongong: "Wollongong", "sunshine-coast": "Sunshine Coast",
};
export const CATS: Record<string, string> = {
  jobs: "Jobs", "cars-and-vehicles": "Cars & Vehicles", "real-estate": "Real Estate",
  electronics: "Electronics", fashion: "Fashion", "home-and-garden": "Home & Garden",
  services: "Services", "sports-and-leisure": "Sports & Leisure", pets: "Pets",
  "baby-and-kids": "Baby & Kids", furniture: "Furniture",
  "books-music-and-games": "Books, Music & Games", "tickets-and-events": "Tickets & Events",
};

const PAGES: Record<string, { title: string; description: string; noindex?: boolean }> = {
  "/": {
    title: "ClassiFind Australia - Free Classifieds | Post & Browse Ads",
    description: "Australia's newest free classifieds platform. Post and browse classified ads completely free across Australia. Find jobs, cars, property, electronics and more.",
  },
  "/australia": {
    title: "Find Local Australian Businesses & Free Classifieds | ClassiFind Australia",
    description: "Browse service providers, product sellers and free classified ads across Australia, by city and category. Post an ad for free on ClassiFind.",
  },
  "/australia/search": {
    title: "Search Free Classifieds Across Australia | ClassiFind Australia",
    description: "Search free classified ads across Australia by keyword, city and category: jobs, cars, property, electronics, furniture and more.",
  },
  "/australia/post-ad": {
    title: "Post a Free Ad | ClassiFind Australia",
    description: "Post your classified ad for free on ClassiFind Australia. Choose a category, add photos and reach buyers across Australia.",
  },
  "/australia/safety": {
    title: "Safety Guide - ClassiFind Australia",
    description: "Essential safety tips for buying and selling on ClassiFind. Protect yourself from scams, fraud and dangerous meetups when using online classifieds.",
  },
  "/australia/blog": {
    title: "ClassiFind Blog - Tips & Guides for Australian Classifieds",
    description: "Tips and guides for buying and selling safely on ClassiFind, Australia's free classifieds platform.",
  },
  "/terms": {
    title: "Terms of Service | ClassiFind Australia",
    description: "Terms of Service for ClassiFind Australia, including the business listings policy, data sources and business owner rights.",
  },
  "/privacy": {
    title: "Privacy Policy | ClassiFind Australia",
    description: "How ClassiFind Australia collects, uses and protects your data: account email, ads you post, messages, basic visit statistics, cookies, and how to ask us to remove your data.",
  },
  "/about": {
    title: "About ClassiFind | Free Classifieds & Local Business Directory",
    description: "ClassiFind is a free classifieds and local business directory for Australia. Post and browse ads at no cost, and find local service providers and product sellers by city and category.",
  },
  "/help": {
    title: "Help Center | ClassiFind Australia",
    description: "ClassiFind help: how to post, edit or delete an ad, safety tips, how to report a listing, and how to contact us.",
  },
  "/contact": {
    title: "Contact Us | ClassiFind Australia",
    description: "Contact the ClassiFind Australia team for help with your account, ads, safety or general enquiries.",
  },
  "/account/signin": {
    title: "Sign In | ClassiFind Australia",
    description: "Sign in to your ClassiFind Australia account to manage your ads and listings.",
    noindex: true,
  },
  "/account/signup": {
    title: "Create Your Free Account | ClassiFind Australia",
    description: "Create a free ClassiFind Australia account to post and manage classified ads.",
    noindex: true,
  },
};

export type PageSeo = { path: string; canonical: string; title: string; description: string; placeholder: boolean; noindex: boolean };

export function normalisePath(p: string): string {
  if (!p) return "/";
  p = p.split("?")[0].split("#")[0];
  if (p.length > 1) p = p.replace(/\/+$/, "");
  return p || "/";
}

// Placeholder pages: only URLs that still have no real page behind them stay out of Google.
// City pages (/australia/sydney), city+category (/australia/sydney/electronics),
// category pages (/australia/cars-and-vehicles) and listing pages now render real database
// content, so they are indexable again. The remaining placeholders are routes that do not
// exist: /australia/city/*, /australia/nationwide/* and the deep suburb URLs (4+ segments).
export function isPlaceholder(path: string): boolean {
  const seg = path.split("/").filter(Boolean);
  if (seg[0] !== "australia") return false;
  if (seg.length === 2 && seg[1] === "city") return true;
  if (seg.length === 3 && seg[1] === "city") return true;
  if (seg.length === 3 && seg[1] === "nationwide") return true;
  if (seg.length >= 4) return true;
  return false;
}

function titleCase(s: string) {
  return s.split("-").filter(Boolean).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

export function pageSeo(rawPath: string): PageSeo {
  const path = normalisePath(rawPath);
  const canonical = path === "/" ? SITE : SITE + path;
  const placeholder = isPlaceholder(path);
  const known = PAGES[path];
  if (known) return { path, canonical, title: known.title, description: known.description, placeholder, noindex: !!known.noindex };

  const seg = path.split("/").filter(Boolean);
  let title = "";
  let description = "";
  if (seg[0] === "australia" && seg.length === 2 && CATS[seg[1]]) {
    const c = CATS[seg[1]];
    title = `${c} - Free Classifieds in Australia | ClassiFind Australia`;
    description = `Browse free ${c.toLowerCase()} classified ads across Australia. Post your ${c.toLowerCase()} ad for free on ClassiFind.`;
  } else if (seg[0] === "australia" && seg.length === 2 && CITIES[seg[1]]) {
    const city = CITIES[seg[1]];
    title = `Free Classifieds in ${city} | ClassiFind Australia`;
    description = `Browse free classified ads in ${city}, Australia. Find jobs, cars, property, electronics and more, or post your own ad for free on ClassiFind.`;
  } else if (seg[0] === "australia" && seg.length === 3 && CITIES[seg[1]] && CATS[seg[2]]) {
    const city = CITIES[seg[1]];
    const c = CATS[seg[2]];
    title = `${c} in ${city} - Free Classifieds | ClassiFind Australia`;
    description = `Browse free ${c.toLowerCase()} classified ads in ${city}, Australia. Post your own ${c.toLowerCase()} ad for free on ClassiFind.`;
  } else if (seg[0] === "australia" && seg.length === 3 && seg[1] === "jobs" && /^\d+$/.test(seg[2])) {
    title = `Job Ad ${seg[2]} | Jobs in Australia | ClassiFind Australia`;
    description = `View this job ad on ClassiFind Australia. Free job classifieds across Sydney, Melbourne, Brisbane, Perth and more.`;
  } else if (seg[0] === "australia" && seg.length === 3 && seg[1] === "sydney" && seg[2] === "cars") {
    title = "Free Cars & Vehicles in Sydney | ClassiFind Australia";
    description = "Browse cars and vehicles ads in Sydney. 100% free - post yours today! Find cars, motorcycles, and automotive parts across Sydney suburbs.";
  } else if (seg[0] === "australia" && seg.length === 3 && CATS[seg[1]] && /^\d+$/.test(seg[2])) {
    const c = CATS[seg[1]];
    title = `${c} Ad ${seg[2]} | ClassiFind Australia`;
    description = `View this ${c.toLowerCase()} ad on ClassiFind Australia, the free classifieds platform.`;
  } else if (placeholder) {
    title = `${seg.slice(1).map(titleCase).join(" ")} | ClassiFind Australia`;
    description = "ClassiFind Australia free classifieds.";
  } else {
    const label = seg.map(titleCase).join(" - ") || "ClassiFind Australia";
    title = `${label} | ClassiFind Australia`;
    description = `${label} on ClassiFind Australia, the free classifieds platform.`;
  }
  return { path, canonical, title, description, placeholder, noindex: placeholder };
}
