// classifind-canonical-20261217: standard site footer on every page (Cards gallery,
// What we can't list, Terms, related apps). Links already shown in a page's own footer
// are hidden by the small inline script, so nothing is duplicated.
// Undo: bash /root/bk/classifind-canonical-20261217/UNDO.sh --yes
import Link from "next/link";

const RELATED = [
  { href: "https://listnear.app", label: "ListNear Classifieds" },
  { href: "https://dealpass.app", label: "DealPass Local Deals" },
  { href: "https://localusa.app", label: "LocalUSA" },
  { href: "https://aussieloo.com", label: "AussieLoo" },
];

const DEDUPE = `(function(){function run(){var f=document.getElementById('cf-site-footer');if(!f)return;var footers=[].slice.call(document.querySelectorAll('footer'));var links=[].slice.call(f.querySelectorAll('a[data-cf-dedupe]'));links.forEach(function(a){var h=(a.getAttribute('href')||'').replace(/\\/$/,'');var dup=false;document.querySelectorAll('a[href]').forEach(function(o){if(o===a||f.contains(o)||o.hasAttribute('data-cn-fb'))return;var oh=(o.getAttribute('href')||'').replace(/^https?:\\/\\/(www\\.)?classifind\\.online/,'').replace(/\\/$/,'');if(oh===h)dup=true;});a.style.display=dup?'none':'';var sep=a.nextElementSibling;if(sep&&sep.hasAttribute('data-cf-sep'))sep.style.display=dup?'none':'';});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,1500);setTimeout(run,4000);})();`;

export default function SiteFooter() {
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
        <p className="flex flex-wrap justify-center gap-x-2 gap-y-1">
          <span>Related free apps:</span>
          {RELATED.map((r, i) => (
            <span key={r.href}>
              <a href={r.href} className={item} rel="noopener">{r.label}</a>
              {i < RELATED.length - 1 ? <span aria-hidden="true"> ·</span> : null}
            </span>
          ))}
        </p>
        <p className="text-xs text-gray-400">© {new Date().getFullYear()} ClassiFind.online</p>
      </div>
      <script dangerouslySetInnerHTML={{ __html: DEDUPE }} />
    </footer>
  );
}
