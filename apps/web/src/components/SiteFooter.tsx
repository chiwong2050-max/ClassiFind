// classifind-canonical-20261217: standard site footer on every page (Cards gallery,
// What we can't list, Terms, sister apps). Links already shown in a page's own footer
// are hidden by the small inline script, so nothing is duplicated.
// Sister apps (3-5 same-topic apps) are loaded server-side from the funnel feed at
// https://tezza.dev/network.json (rebuilt daily at 07:10 AEDT), cached in memory for
// 12 hours. If the feed is unavailable the previous hardcoded links are shown, so the
// strip is never empty. Undo: bash /root/bk/classifind-canonical-20261217/UNDO.sh --yes
import Link from "next/link";

const HOST = "classifind.online";
const FEED_URL = "https://tezza.dev/network.json";

type Sister = { d: string; n: string; p: string };

// Task-blocked domains (AdSense review / parked / coming-soon) must never be linked,
// even if they somehow appear in the feed.
const BANNED = new Set([
  "listenaudio.app",
  "localaus.xyz",
  "ausstay.app",
  "aussiefinder.app",
  "localaus.app",
  "neighborlocal.com",
  "localeventfinder.com",
  "tezza.dev",
]);

// Previous hardcoded links, used only if the feed is unavailable.
const FALLBACK_SISTERS: Sister[] = [
  { d: "listnear.app", n: "ListNear Classifieds", p: "Free local classifieds across the United States." },
  { d: "dealpass.app", n: "DealPass Local Deals", p: "Free local deals from nearby businesses, shown on your phone." },
  { d: "localusa.app", n: "LocalUSA", p: "Free local guide to places, events and community across the USA." },
  { d: "aussieloo.com", n: "AussieLoo", p: "Find public toilets near you in Australia." },
];

const FRESH_MS = 12 * 60 * 60 * 1000; // pick up the daily feed rebuild at most twice a day
const RETRY_MS = 10 * 60 * 1000; // wait before retrying when the feed is unavailable

let cachedSisters: Sister[] | null = null;
let cachedAt = 0;
let nextRetryAt = 0;

async function getSisters(): Promise<Sister[]> {
  const now = Date.now();
  if (cachedSisters && now - cachedAt < FRESH_MS) return cachedSisters;
  if (now < nextRetryAt) return cachedSisters ?? FALLBACK_SISTERS;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    let res: Response;
    try {
      res = await fetch(FEED_URL, {
        next: { revalidate: 43200 },
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }
    if (!res.ok) throw new Error(`feed ${res.status}`);
    const data: any = await res.json();
    const excluded = new Set<string>([...BANNED, ...Object.keys(data?.excluded ?? {})]);
    const key = data?.sites?.[HOST] ? HOST : data?.aliases?.[HOST];
    const raw = key ? data.sites?.[key]?.sisters : null;
    if (!Array.isArray(raw)) throw new Error("feed missing sisters");
    const byHost = new Map<string, Sister>();
    for (const s of raw) {
      const d = typeof s?.d === "string" ? s.d.trim().toLowerCase() : "";
      const n = typeof s?.n === "string" ? s.n.trim() : "";
      const p = typeof s?.p === "string" ? s.p.trim() : "";
      if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d) || !n || !p) continue;
      if (d === HOST || d === `www.${HOST}` || excluded.has(d) || byHost.has(d)) continue;
      byHost.set(d, { d, n, p });
      if (byHost.size >= 5) break;
    }
    const sisters = [...byHost.values()];
    if (!sisters.length) throw new Error("feed returned no usable sisters");
    cachedSisters = sisters;
    cachedAt = now;
    return sisters;
  } catch {
    nextRetryAt = now + RETRY_MS;
    return cachedSisters ?? FALLBACK_SISTERS;
  }
}

const DEDUPE = `(function(){function run(){var f=document.getElementById('cf-site-footer');if(!f)return;var footers=[].slice.call(document.querySelectorAll('footer'));var links=[].slice.call(f.querySelectorAll('a[data-cf-dedupe]'));links.forEach(function(a){var h=(a.getAttribute('href')||'').replace(/\\/$/,'');var dup=false;document.querySelectorAll('a[href]').forEach(function(o){if(o===a||f.contains(o)||o.hasAttribute('data-cn-fb'))return;var oh=(o.getAttribute('href')||'').replace(/^https?:\\/\\/(www\\.)?classifind\\.online/,'').replace(/\\/$/,'');if(oh===h)dup=true;});a.style.display=dup?'none':'';var sep=a.nextElementSibling;if(sep&&sep.hasAttribute('data-cf-sep'))sep.style.display=dup?'none':'';});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,1500);setTimeout(run,4000);})();`;

export default async function SiteFooter() {
  const sisters = await getSisters();
  const item = "hover:text-blue-700 underline-offset-2 hover:underline";
  return (
    <footer id="cf-site-footer" className="border-t border-gray-200 bg-white text-sm text-gray-600 mt-8">
      <div className="max-w-6xl mx-auto px-4 py-5 text-center space-y-2">
        <nav aria-label="Site links" className="flex flex-wrap justify-center gap-x-2 gap-y-1">
          <a href="/cards/" data-cf-dedupe="1" className={item}>Free Cards</a>
          <span data-cf-sep="1" aria-hidden="true">·</span>
          <a href="/listing-policy/" data-cf-dedupe="1" className={item}>What we can&apos;t list</a>
          <span data-cf-sep="1" aria-hidden="true">·</span>
          <Link href="/australia" data-cf-dedupe="1" className={item}>Browse Australia</Link>
          <span data-cf-sep="1" aria-hidden="true">·</span>
          <Link href="/australia/browse" data-cf-dedupe="1" className={item}>Browse businesses</Link>
          <span data-cf-sep="1" aria-hidden="true">·</span>
          <Link href="/australia/safety" data-cf-dedupe="1" className={item}>Safety Guide</Link>
          <span data-cf-sep="1" aria-hidden="true">·</span>
          <Link href="/australia/blog" data-cf-dedupe="1" className={item}>Blog</Link>
          <span data-cf-sep="1" aria-hidden="true">·</span>
          <Link href="/terms" data-cf-dedupe="1" className={item}>Terms</Link>
          <span data-cf-sep="1" aria-hidden="true">·</span>
          <a href="/help" data-cf-dedupe="1" className={item}>Help Centre</a>
          <span data-cf-sep="1" aria-hidden="true">·</span>
          <a href="/faq" data-cf-dedupe="1" className={item}>FAQ</a>
          <span data-cf-sep="1" aria-hidden="true">·</span>
          <a href="/about" data-cf-dedupe="1" className={item}>About</a>
          <span data-cf-sep="1" aria-hidden="true">·</span>
          <a href="/privacy" data-cf-dedupe="1" className={item}>Privacy</a>
          <span data-cf-sep="1" aria-hidden="true">·</span>
          <a href="/contact" data-cf-dedupe="1" className={item}>Contact</a>
        </nav>
        {sisters.length > 0 && (
          <p className="flex flex-wrap justify-center gap-x-2 gap-y-1">
            <span>More helpful apps from us:</span>
            {sisters.map((s, i) => (
              <span key={s.d}>
                <a
                  href={`https://${s.d}/?utm_source=${HOST}`}
                  className={item}
                  rel="noopener"
                >
                  <span className="font-medium text-gray-800">{s.n}</span> — {s.p}
                </a>
                {i < sisters.length - 1 ? <span aria-hidden="true"> ·</span> : null}
              </span>
            ))}
          </p>
        )}
        <p className="text-xs text-gray-400">© {new Date().getFullYear()} ClassiFind.online</p>
      </div>
      <script dangerouslySetInnerHTML={{ __html: DEDUPE }} />
    </footer>
  );
}
