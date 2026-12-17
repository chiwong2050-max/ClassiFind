Self-host changes vs Anything export (10 Dec 2026):
- next.config.js: typescript.ignoreBuildErrors (export had type errors); build with --webpack (custom webpack alias).
- app/layout.tsx: export const dynamic = "force-dynamic" (client pages use browser APIs).
- app/api/utils/send-email.ts: added (missing from export), Resend HTTP API.
- utils/useUpload: also exported as named export.
- Client pages reading params: now use useParams() (Next 16 passes params as a Promise).
- app/australia/[category]/[id] moved to app/australia/[slug]/[id] (Next needs one name per level); params.category aliased.
- components/BusinessHomepage/SocialLinksSection.tsx: lucide Chrome icon -> Globe.
- components/FloatingSignupButton.tsx: sessionStorage guarded on server.
Original code: /root/backups/anything/classifind-20261210/export
