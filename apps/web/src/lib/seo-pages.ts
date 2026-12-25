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

// Unique city descriptions (120-155 characters) so every city page has its own
// search snippet instead of the generic "ClassiFind Australia free classifieds.".
const CITY_DESCRIPTIONS: Record<string, string> = {
  sydney:
    "Browse free classified ads in Sydney, Australia: jobs, cars, property, electronics and more. Post your own Sydney ad for free on ClassiFind.",
  melbourne:
    "Find free classifieds in Melbourne, Australia: jobs, cars, property, furniture and more. Post your Melbourne ad for free on ClassiFind.",
  brisbane:
    "Browse free classified ads in Brisbane, Australia: jobs, cars, property, electronics and more. Post your Brisbane ad for free on ClassiFind.",
  perth:
    "Find free classifieds in Perth, Australia: jobs, cars, property, furniture and more. Post your Perth ad for free on ClassiFind.",
  adelaide:
    "Browse free classified ads in Adelaide, Australia: jobs, cars, property, electronics and more. Post your Adelaide ad for free on ClassiFind.",
  "gold-coast":
    "Find free classifieds in Gold Coast, Australia: jobs, cars, property, furniture and more. Post your Gold Coast ad for free on ClassiFind.",
  canberra:
    "Browse free classified ads in Canberra, Australia: jobs, cars, property, electronics and more. Post your Canberra ad for free on ClassiFind.",
  newcastle:
    "Find free classifieds in Newcastle, Australia: jobs, cars, property, furniture and more. Post your Newcastle ad for free on ClassiFind.",
  wollongong:
    "Browse free classified ads in Wollongong, Australia: jobs, cars, property, electronics and more. Post your Wollongong ad for free on ClassiFind.",
  "sunshine-coast":
    "Find free classifieds in Sunshine Coast, Australia: jobs, cars, property, furniture and more. Post your Sunshine Coast ad for free on ClassiFind.",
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
  "/uk": {
    title: "Free Classifieds & Local Businesses in the UK | ClassiFind",
    description: "Browse free classified ads and local businesses across the United Kingdom: jobs, cars, property, trades and more. Post your ad for free on ClassiFind UK.",
  },
  "/usa": {
    title: "Free Classifieds & Local Businesses in the USA | ClassiFind",
    description: "Browse free classified ads and local businesses across the United States: jobs, cars, housing, services and more. Post your ad for free on ClassiFind USA.",
  },
  "/canada": {
    title: "Free Classifieds & Local Businesses in Canada | ClassiFind",
    description: "Browse free classified ads and local businesses across Canada: jobs, cars, real estate, home services and more. Post your ad for free on ClassiFind Canada.",
  },
  "/new-zealand": {
    title: "Free Classifieds & Local Businesses in New Zealand | ClassiFind",
    description: "Browse free classified ads and local businesses across New Zealand: jobs, cars, property, services and more. Post your ad for free on ClassiFind New Zealand.",
  },
  "/france": {
    title: "Free Classifieds & Local Businesses in France | ClassiFind",
    description: "Browse free classified ads and local businesses across France: jobs, cars, property, services and more. Post your ad for free on ClassiFind France.",
  },
  "/germany": {
    title: "Free Classifieds & Local Businesses in Germany | ClassiFind",
    description: "Browse free classified ads and local businesses across Germany: jobs, cars, property, services and more. Post your ad for free on ClassiFind Germany.",
  },
  "/netherlands": {
    title: "Free Classifieds & Local Businesses in the Netherlands | ClassiFind",
    description: "Browse free classified ads and local businesses across the Netherlands: jobs, cars, property, services and more. Post your ad for free on ClassiFind Netherlands.",
  },
  "/singapore": {
    title: "Free Classifieds & Local Businesses in Singapore | ClassiFind",
    description: "Browse free classified ads and local businesses across Singapore: jobs, cars, property, services and more. Post your ad for free on ClassiFind Singapore.",
  },
  "/australia/search": {
    title: "Search Free Classifieds Across Australia | ClassiFind Australia",
    description: "Search free classified ads across Australia by keyword, city and category: jobs, cars, property, electronics, furniture and more.",
  },
  "/australia/post-ad": {
    title: "Post a Free Ad | ClassiFind Australia",
    description: "Post your classified ad for free on ClassiFind Australia. Choose a category, add photos and reach buyers across Australia.",
  },
  "/uk/post-ad": {
    title: "Post a Free Ad | ClassiFind UK",
    description: "Post your classified ad for free on ClassiFind UK. Choose a category, add photos and your contact details, then publish it in minutes.",
  },
  "/usa/post-ad": {
    title: "Post a Free Ad | ClassiFind USA",
    description: "Post your classified ad for free on ClassiFind USA. Choose a category, add photos and your contact details, then publish it in minutes.",
  },
  "/canada/post-ad": {
    title: "Post a Free Ad | ClassiFind Canada",
    description: "Post your classified ad for free on ClassiFind Canada. Choose a category, add photos and your contact details, then publish it in minutes.",
  },
  "/new-zealand/post-ad": {
    title: "Post a Free Ad | ClassiFind New Zealand",
    description: "Post your classified ad for free on ClassiFind New Zealand. Choose a category, add photos and your contact details, then publish it in minutes.",
  },
  "/france/post-ad": {
    title: "Post a Free Ad | ClassiFind France",
    description: "Post your classified ad for free on ClassiFind France. Choose a category, add photos and your contact details, then publish it in minutes.",
  },
  "/germany/post-ad": {
    title: "Post a Free Ad | ClassiFind Germany",
    description: "Post your classified ad for free on ClassiFind Germany. Choose a category, add photos and your contact details, then publish it in minutes.",
  },
  "/netherlands/post-ad": {
    title: "Post a Free Ad | ClassiFind Netherlands",
    description: "Post your classified ad for free on ClassiFind Netherlands. Choose a category, add photos and your contact details, then publish it in minutes.",
  },
  "/singapore/post-ad": {
    title: "Post a Free Ad | ClassiFind Singapore",
    description: "Post your classified ad for free on ClassiFind Singapore. Choose a category, add photos and your contact details, then publish it in minutes.",
  },
  "/uk/build-website": {
    title: "Build a Website for Your UK Business | ClassiFind UK",
    description: "Create a professional website for your UK business with ClassiFind UK. Choose a plan, add your business details and publish in minutes.",
  },
  "/usa/build-website": {
    title: "Build a Website for Your US Business | ClassiFind USA",
    description: "Create a professional website for your US business with ClassiFind USA. Choose a plan, add your business details and publish in minutes.",
  },
  "/canada/build-website": {
    title: "Build a Website for Your Canadian Business | ClassiFind Canada",
    description: "Create a professional website for your Canadian business with ClassiFind Canada. Choose a plan, add your business details and publish in minutes.",
  },
  "/new-zealand/build-website": {
    title: "Build a Website for Your NZ Business | ClassiFind New Zealand",
    description: "Create a professional website for your New Zealand business with ClassiFind New Zealand. Choose a plan, add your details and publish in minutes.",
  },
  "/france/build-website": {
    title: "Build a Website for Your French Business | ClassiFind France",
    description: "Create a professional website for your French business with ClassiFind France. Choose a plan, add your business details and publish in minutes.",
  },
  "/germany/build-website": {
    title: "Build a Website for Your German Business | ClassiFind Germany",
    description: "Create a professional website for your German business with ClassiFind Germany. Choose a plan, add your business details and publish in minutes.",
  },
  "/netherlands/build-website": {
    title: "Build a Website for Your Dutch Business | ClassiFind Netherlands",
    description: "Create a professional website for your Dutch business with ClassiFind Netherlands. Choose a plan, add your details and publish in minutes.",
  },
  "/singapore/build-website": {
    title: "Build a Website for Your Singapore Business | ClassiFind Singapore",
    description: "Create a professional website for your Singapore business with ClassiFind Singapore. Choose a plan, add your business details and publish in minutes.",
  },
  "/australia/safety": {
    title: "Safety Guide - ClassiFind Australia",
    description: "Essential safety tips for buying and selling on ClassiFind. Protect yourself from scams, fraud and dangerous meetups when using online classifieds.",
  },
  "/uk/safety": {
    title: "Safety Guide - ClassiFind UK",
    description: "How to stay safe buying and selling on ClassiFind UK: meet in public places, watch for payment scams and report suspicious users.",
  },
  "/usa/safety": {
    title: "Safety Guide - ClassiFind USA",
    description: "How to stay safe buying and selling on ClassiFind USA: meet in public places, watch for payment scams and report suspicious users.",
  },
  "/canada/safety": {
    title: "Safety Guide - ClassiFind Canada",
    description: "How to stay safe buying and selling on ClassiFind Canada: meet in public places, watch for payment scams and report suspicious users.",
  },
  "/new-zealand/safety": {
    title: "Safety Guide - ClassiFind New Zealand",
    description: "How to stay safe buying and selling on ClassiFind New Zealand: meet in public places, watch for payment scams and report suspicious users.",
  },
  "/france/safety": {
    title: "Safety Guide - ClassiFind France",
    description: "How to stay safe buying and selling on ClassiFind France: meet in public places, watch for payment scams and report suspicious users.",
  },
  "/germany/safety": {
    title: "Safety Guide - ClassiFind Germany",
    description: "How to stay safe buying and selling on ClassiFind Germany: meet in public places, watch for payment scams and report suspicious users.",
  },
  "/netherlands/safety": {
    title: "Safety Guide - ClassiFind Netherlands",
    description: "How to stay safe buying and selling on ClassiFind Netherlands: meet in public places, watch for payment scams and report suspicious users.",
  },
  "/singapore/safety": {
    title: "Safety Guide - ClassiFind Singapore",
    description: "How to stay safe buying and selling on ClassiFind Singapore: meet in public places, watch for payment scams and report suspicious users.",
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
  "/lifetime-deal": {
    title: "Lifetime Deal | ClassiFind Australia",
    description: "Get lifetime access to ClassiFind premium business homepage features for one payment: custom URLs, unlimited photos, priority ranking and no monthly fees.",
  },
  "/about": {
    title: "About ClassiFind | Free Classifieds & Local Business Directory",
    description: "ClassiFind is a free classifieds and local business directory for Australia. Post and browse ads at no cost, and find local service providers and product sellers by city and category.",
  },
  "/help": {
    title: "Help Center | ClassiFind Australia",
    description: "ClassiFind help: how to post, edit or delete an ad, safety tips, how to report a listing, and how to contact us.",
  },
  "/faq": {
    title: "FAQ | ClassiFind",
    description: "Answers to common ClassiFind questions about free ads, editing or deleting ads, claiming a business listing, safety and support.",
  },
  "/australia/claim": {
    title: "Claim Your Business Listing | ClassiFind",
    description: "Find your business on ClassiFind and claim your free listing. Verify ownership to update your details, add photos and manage enquiries.",
  },
  "/uk/claim": {
    title: "Claim Your Business Listing | ClassiFind UK",
    description: "Find your business on ClassiFind UK and claim your free listing. Verify ownership to update your details, add photos and manage enquiries.",
  },
  "/usa/claim": {
    title: "Claim Your Business Listing | ClassiFind USA",
    description: "Find your business on ClassiFind USA and claim your free listing. Verify ownership to update your details, add photos and manage enquiries.",
  },
  "/canada/claim": {
    title: "Claim Your Business Listing | ClassiFind Canada",
    description: "Find your business on ClassiFind Canada and claim your free listing. Verify ownership to update your details, add photos and manage enquiries.",
  },
  "/new-zealand/claim": {
    title: "Claim Your Business Listing | ClassiFind New Zealand",
    description: "Find your business on ClassiFind New Zealand and claim your free listing. Verify ownership to update your details, add photos and manage enquiries.",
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

// Ad detail pages use the ad's own title in <title>. Keep the tag near 65
// characters by shortening only the ad part, never the brand suffix.
export function adTitleTag(title: string): string {
  const suffix = " | ClassiFind Australia";
  const clean = String(title || "").replace(/\s+/g, " ").trim() || "Ad";
  const max = 65 - suffix.length;
  if (clean.length <= max) return clean + suffix;
  return clean.slice(0, max - 3).trimEnd() + "..." + suffix;
}

// Reverse lookup for ad pages that only know the city name from the database.
export function citySlugForName(city: string): string | undefined {
  const wanted = String(city || "").trim().toLowerCase();
  if (!wanted) return undefined;
  return Object.keys(CITIES).find((slug) => CITIES[slug].toLowerCase() === wanted);
}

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
  // Always use the apex host (classifind.online) never www.classifind.online
  const canonical = path === "/" ? SITE : `${SITE}${path}`;
  const placeholder = isPlaceholder(path);
  const known = PAGES[path];
  if (known) return { path, canonical, title: known.title, description: known.description, placeholder, noindex: !!known.noindex };

  const seg = path.split("/").filter(Boolean);
  let title = "";
  let description = "";
  if (seg[0] === "australia" && seg.length === 2 && CATS[seg[1]]) {
    const c = CATS[seg[1]];
    title = `${c} - Free Classifieds | ClassiFind Australia`;
    description = `Browse free ${c.toLowerCase()} classified ads across Australia. Post your ${c.toLowerCase()} ad for free on ClassiFind.`;
  } else if (seg[0] === "australia" && seg.length === 2 && CITIES[seg[1]]) {
    const city = CITIES[seg[1]];
    title = `Free Classifieds in ${city}, Australia | ClassiFind`;
    description =
      CITY_DESCRIPTIONS[seg[1]] ||
      `Browse free classified ads in ${city}, Australia. Find jobs, cars, property, electronics and more, or post your own ad for free on ClassiFind.`;
  } else if (seg[0] === "australia" && seg.length === 3 && CITIES[seg[1]] && CATS[seg[2]]) {
    const city = CITIES[seg[1]];
    const c = CATS[seg[2]];
    title = `${c} in ${city} | ClassiFind Australia`;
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
