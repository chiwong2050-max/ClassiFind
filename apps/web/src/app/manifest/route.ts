// @ts-nocheck
export async function GET() {
  const manifest = {
    name: "ClassiFind Australia - Free Classifieds",
    short_name: "ClassiFind",
    description:
      "Australia's newest free classifieds platform. Post and browse classified ads completely free across Australia.",
    start_url: "/australia",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2563eb",
    orientation: "portrait",
    categories: ["business", "shopping", "productivity"],
    lang: "en-AU",
    dir: "ltr",
    icons: [
      {
        src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
        sizes: "1024x1024",
        type: "image/png",
        purpose: "any",
      },
      {
        src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable any",
      },
      {
        src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
        sizes: "384x384",
        type: "image/png",
        purpose: "maskable any",
      },
      {
        src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable any",
      },
      {
        src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
        sizes: "152x152",
        type: "image/png",
        purpose: "maskable any",
      },
      {
        src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
        sizes: "144x144",
        type: "image/png",
        purpose: "maskable any",
      },
      {
        src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
        sizes: "128x128",
        type: "image/png",
        purpose: "maskable any",
      },
      {
        src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
        sizes: "96x96",
        type: "image/png",
        purpose: "maskable any",
      },
      {
        src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
        sizes: "72x72",
        type: "image/png",
        purpose: "maskable any",
      },
    ],
    shortcuts: [
      {
        name: "Post Ad",
        url: "/australia/post-ad",
        description: "Post a new classified ad",
        icons: [
          {
            src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
            sizes: "96x96",
          },
        ],
      },
      {
        name: "Browse Jobs",
        url: "/australia/jobs",
        description: "Browse job listings",
        icons: [
          {
            src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
            sizes: "96x96",
          },
        ],
      },
      {
        name: "Browse Cars",
        url: "/australia/cars-and-vehicles",
        description: "Browse cars and vehicles",
        icons: [
          {
            src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
            sizes: "96x96",
          },
        ],
      },
      {
        name: "Safety Guide",
        url: "/australia/safety",
        description: "Safety tips for safe transactions",
        icons: [
          {
            src: `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553`,
            sizes: "96x96",
          },
        ],
      },
    ],
    // PWA specific settings
    prefer_related_applications: false,
    related_applications: [],
    scope: "/",
    id: "classifind-australia",
    // Additional PWA features
    edge_side_panel: {
      preferred_width: 400,
    },
    handle_links: "preferred",
    launch_handler: {
      client_mode: "navigate-existing",
    },
  };

  return new Response(JSON.stringify(manifest), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=86400", // Cache for 24 hours
    },
  });
}
