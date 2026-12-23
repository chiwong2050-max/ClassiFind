// @ts-nocheck

// @generated v1-to-v2 server shell for a split client page

import ClientPage from "./layout.client";
// classifind-canonical-20261217: per-page canonical/title/description + standard footer.
// Undo: bash /root/bk/classifind-canonical-20261217/UNDO.sh --yes
import { headers } from "next/headers";
import { pageSeo } from "@/lib/seo-pages";
import SiteFooter from "@/components/SiteFooter";

// self-host 10 Dec 2026: render on request (client pages use browser-only APIs, as on Anything)
export const dynamic = "force-dynamic";

// Tint mobile browser UI with the site's header/brand colour (blue-600).
export const viewport = {
  themeColor: "#2563eb",
};

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const baseMetadata = {
  title: "ClassiFind Australia - Free Classifieds | Post & Browse Ads",
  description:
    "Australia's newest free classifieds platform. Post and browse classified ads completely free across Australia. Find jobs, cars, property, electronics and more.",
  keywords:
    "classifieds Australia, free ads Australia, buy sell Australia, jobs Australia, cars Australia, property Australia, electronics Australia, classified advertising",
  authors: [{ name: "ClassiFind Australia" }],
  creator: "ClassiFind Australia",
  publisher: "ClassiFind Australia",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://classifind.online"),
  alternates: {
    canonical: "https://classifind.online",
    languages: {
      "en-AU": "https://classifind.online/australia",
    },
  },
  openGraph: {
    title: "ClassiFind Australia - Free Classifieds",
    description:
      "Australia's newest free classifieds platform. Post and browse classified ads completely free.",
    url: "https://classifind.online",
    siteName: "ClassiFind Australia",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "https://classifind.online/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ClassiFind Australia - Free Classifieds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClassiFind Australia - Free Classifieds",
    description:
      "Australia's newest free classifieds platform. Post and browse classified ads completely free.",
    creator: "@ClassiFindAU",
    images: ["https://classifind.online/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    yandex: process.env.YANDEX_VERIFICATION,
    yahoo: process.env.YAHOO_VERIFICATION,
    other: {
      me: ["https://classifind.online"],
    },
  },
  category: "business",
};

async function currentPath() {
  try {
    const h = await headers();
    return h.get("x-cf-pathname") || "/";
  } catch (e) {
    return "/";
  }
}

export async function generateMetadata() {
  const seo = pageSeo(await currentPath());
  const m = {
    ...baseMetadata,
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { ...(baseMetadata.alternates || {}), canonical: seo.canonical },
    openGraph: { ...(baseMetadata.openGraph || {}), title: seo.title, description: seo.description, url: seo.canonical },
    twitter: { ...(baseMetadata.twitter || {}), title: seo.title, description: seo.description },
  };
  if (seo.noindex) {
    m.robots = { index: false, follow: true, googleBot: { index: false, follow: true } };
  }
  return m;
}

export default function Page(props) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div id="main" tabIndex={-1}>
          {<ClientPage {...props} />}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}

import './global.css';
