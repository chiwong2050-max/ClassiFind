// @ts-nocheck
"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});


export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#2563eb" },
    { media: "(prefers-color-scheme: dark)", color: "#1e40af" },
  ],
};

export default function RootLayout({ children }) {
  // NOTE: this component renders inside the app root layout (<html>/<body> in
  // layout.tsx). It must NOT render its own <html>/<head>/<body>, otherwise the
  // browser strips the nested tags and React throws hydration error #418.
  // React 19 hoists <meta>/<link> rendered here into <head>.
  return (
    <>
        {/* PWA Meta Tags */}
        <link rel="manifest" href="/manifest" />
        <meta name="application-name" content="ClassiFind Australia" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="ClassiFind" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#2563eb" />

        {/* Apple Touch Icons */}
        <link
          rel="apple-touch-icon"
          href="/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553"
        />
        <link
          rel="apple-touch-icon"
          sizes="152x152"
          href="/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553"
        />

        {/* Favicon */}
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553"
        />
        <link
          rel="shortcut icon"
          href="/anything-uploads/103feec2-fd01-42dc-9d7d-676fec44f553"
        />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "ClassiFind Australia",
              alternateName: "ClassiFind",
              description:
                "Australia's newest free classifieds platform. Post and browse classified ads completely free across Australia.",
              url: "https://classifind.online",
              sameAs: [
                "https://www.facebook.com/ClassiFindAustralia",
                "https://twitter.com/ClassiFindAU",
                "https://www.instagram.com/classifindaustralia",
              ],
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate:
                    "https://classifind.online/australia/search?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
              publisher: {
                "@type": "Organization",
                name: "ClassiFind Australia",
                url: "https://classifind.online",
                logo: {
                  "@type": "ImageObject",
                  url: "https://classifind.online/icons/icon-512x512.png",
                },
              },
            }),
          }}
        />

        {/* PWA Service Worker Registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('SW registered: ', registration);
                    }, function(registrationError) {
                      console.log('SW registration failed: ', registrationError);
                    });
                });
              }
            `,
          }}
        />

        {/* Google Analytics 4 with Enhanced Tracking */}
        {process.env.GOOGLE_ANALYTICS_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.GOOGLE_ANALYTICS_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  
                  // Configure GA4 with enhanced ecommerce and custom events
                  gtag('config', '${process.env.GOOGLE_ANALYTICS_ID}', {
                    page_title: 'ClassiFind Australia',
                    country: 'Australia',
                    platform: 'web',
                    content_group1: 'Classifieds',
                    content_group2: 'Free Platform',
                    send_page_view: true,
                    enhanced_conversions: true,
                    // Custom dimensions for growth tracking
                    custom_map: {
                      'custom_parameter_1': 'australia_region',
                      'custom_parameter_2': 'listing_category', 
                      'custom_parameter_3': 'user_type'
                    }
                  });

                  // Enhanced Growth Tracking Functions
                  window.trackListingPosted = function(category, location, price) {
                    gtag('event', 'ad_posted', {
                      event_category: 'user_engagement',
                      event_label: category,
                      value: 1,
                      listing_category: category,
                      listing_location: location,
                      listing_price_range: price,
                      custom_parameter_2: category
                    });
                  };

                  window.trackAISearch = function(query, category, results_count) {
                    gtag('event', 'ai_search_used', {
                      event_category: 'ai_features',
                      event_label: 'search_query',
                      search_term: query,
                      category: category,
                      results_found: results_count,
                      value: 1
                    });
                  };

                  window.trackSocialShare = function(platform, content_type, content_id) {
                    gtag('event', 'share_clicked', {
                      event_category: 'social_sharing',
                      event_label: platform,
                      content_type: content_type,
                      content_id: content_id,
                      value: 1
                    });
                  };

                  window.trackReferralGenerated = function(referral_code) {
                    gtag('event', 'referral_generated', {
                      event_category: 'growth',
                      event_label: 'referral_link_created',
                      referral_code: referral_code,
                      value: 5
                    });
                  };

                  window.trackReferralCompleted = function(referral_code, referee_email) {
                    gtag('event', 'referral_completed', {
                      event_category: 'growth',
                      event_label: 'friend_signed_up',
                      referral_code: referral_code,
                      value: 10
                    });
                  };

                  window.trackAutoTweet = function(listing_id, listing_category) {
                    gtag('event', 'auto_tweet_sent', {
                      event_category: 'social_automation',
                      event_label: 'classifind_au_account',
                      listing_id: listing_id,
                      listing_category: listing_category,
                      value: 3
                    });
                  };

                  window.trackFavoriteAdded = function(listing_id, category) {
                    gtag('event', 'favorite_added', {
                      event_category: 'user_engagement',
                      event_label: 'listing_favorited',
                      listing_id: listing_id,
                      category: category,
                      value: 2
                    });
                  };

                  window.trackBlogPostView = function(post_slug, category) {
                    gtag('event', 'blog_post_viewed', {
                      event_category: 'content_engagement',
                      event_label: post_slug,
                      article_category: category,
                      value: 1
                    });
                  };

                  window.trackCategoryBrowse = function(category, location) {
                    gtag('event', 'category_browsed', {
                      event_category: 'navigation',
                      event_label: category,
                      location: location,
                      custom_parameter_2: category,
                      value: 1
                    });
                  };

                  window.trackListingView = function(listing_id, category, location, price) {
                    gtag('event', 'listing_viewed', {
                      event_category: 'user_engagement',
                      event_label: 'listing_detail_view',
                      listing_id: listing_id,
                      listing_category: category,
                      listing_location: location,
                      listing_price: price,
                      value: 1
                    });
                  };

                  // Page view tracking with enhanced data
                  gtag('event', 'page_view', {
                    page_title: document.title,
                    page_location: window.location.href,
                    platform: 'ClassiFind_Australia',
                    country: 'Australia'
                  });
                `,
              }}
            />
          </>
        )}

        {/* Google AdSense (replace with your AdSense ID) */}
        {process.env.GOOGLE_ADSENSE_ID && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.GOOGLE_ADSENSE_ID}`}
            crossOrigin="anonymous"
          />
        )}
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>

        {/* Install PWA Prompt */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              let deferredPrompt;
              window.addEventListener('beforeinstallprompt', (e) => {
                e.preventDefault();
                deferredPrompt = e;
                // Show install button/banner if needed
                const installBanner = document.getElementById('install-banner');
                if (installBanner) {
                  installBanner.style.display = 'block';
                }
              });

              window.addEventListener('appinstalled', () => {
                console.log('ClassiFind PWA was installed');
                deferredPrompt = null;
              });
            `,
          }}
        />
    </>
  );
}