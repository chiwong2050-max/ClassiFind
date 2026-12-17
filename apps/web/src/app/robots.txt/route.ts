// @ts-nocheck
export async function GET() {
  const robotsTxt = `# https://www.robotstxt.org/robotstxt.html
User-agent: *
Allow: /

# Allow all major search engine crawlers
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Slurp
Allow: /

User-agent: DuckDuckBot
Allow: /

User-agent: Baiduspider
Allow: /

User-agent: YandexBot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: Twitterbot
Allow: /

# Disallow admin and sensitive areas
Disallow: /api/
Disallow: /account/
Disallow: /_next/
Disallow: /static/
Disallow: /.well-known/

# Allow specific API endpoints for crawling
Allow: /api/listings/*/public

# Crawl-delay for all bots (1 second)
Crawl-delay: 1

# Sitemap location
Sitemap: https://classifind.online/sitemap.xml

# Host directive
Host: https://classifind.online

# Clean-param for better crawling
Clean-param: utm_source&utm_medium&utm_campaign&utm_term&utm_content&gclid&fbclid

# Priority crawling paths
Allow: /australia
Allow: /australia/jobs
Allow: /australia/cars-and-vehicles  
Allow: /australia/real-estate
Allow: /australia/electronics
Allow: /australia/home-and-garden
Allow: /australia/fashion
Allow: /australia/services
Allow: /australia/sports-and-leisure
Allow: /australia/search
`;

  return new Response(robotsTxt, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
