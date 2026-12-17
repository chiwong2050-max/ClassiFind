# ClassiFind — Routes Reference

One line per route. Access levels: **Public** (anyone), **User** (signed-in), **Owner** (business owner), **Admin**.

## Web Pages

### Global
| Route | Purpose | Access |
|-------|---------|--------|
| `/` | Marketing homepage, country selector | Public |
| `/pricing` | Plan comparison (Free/Professional/VIP) | Public |
| `/lifetime-deal` | Lifetime deal landing page | Public |
| `/lifetime-deal/checkout` | Lifetime deal checkout | Public |
| `/lifetime-deal/success` | Lifetime deal success | Public |
| `/help` | Help Center / FAQ | Public |
| `/terms` | Terms of Service | Public |
| `/offline` | Offline fallback page (PWA) | Public |
| `/test-stripe` | Stripe + auth test harness | Public (dev) |
| `/account/signin` | Sign in (email + Google/Facebook) | Public |
| `/account/signup` | Sign up | Public |
| `/account/logout` | Sign out | User |

### Australia
| Route | Purpose | Access |
|-------|---------|--------|
| `/australia` | Country hub: search, categories, featured ads, cities | Public |
| `/australia/browse` | Browse/search all listings | Public |
| `/australia/search` | Search results | Public |
| `/australia/post-ad` | Post a classified ad (3-step form) | User |
| `/australia/[category]/[id]` | Listing detail page | Public |
| `/australia/[slug]` | Business homepage (also matches city slugs — see B4) | Public |
| `/australia/build-website` | Business website builder (3-step flow) | Public |
| `/australia/claim` | Claim a business (redirects to builder currently) | Public |
| `/australia/claim-business/[business_id]` | Claim specific business | Public |
| `/australia/claim/success` | Claim success page | Public |
| `/australia/website-success` | Website builder success page | Public |
| `/australia/dashboard` | Business owner dashboard | Owner |
| `/australia/business-dashboard` | Business owner dashboard (alt) | Owner |
| `/australia/business-dashboard/edit` | Edit business homepage | Owner |
| `/australia/jobs` | Jobs list | Public |
| `/australia/jobs/[id]` | Job detail | Public |
| `/australia/blog` | Blog list | Public |
| `/australia/safety` | Safety guide | Public |
| `/australia/leaderboard` | Top businesses leaderboard | Public |
| `/australia/ai-special` | AI search demo | Public |
| `/australia/special-offer` | Special offers page | Public |
| Category pages: `/australia/cars-and-vehicles`, `/electronics`, `/fashion`, `/furniture`, `/home-and-garden`, `/jobs`, `/pets`, `/real-estate`, `/services`, `/sports-and-leisure`, `/baby-and-kids`, `/books-music-and-games`, `/tickets-and-events` | Category landing pages | Public |
| `/australia/sydney/cars` | City+category example page | Public |

### Other Countries
| Route | Purpose | Access |
|-------|---------|--------|
| `/usa`, `/uk`, `/canada`, `/singapore`, `/new-zealand`, `/germany`, `/france`, `/netherlands` | Country hub pages | Public |

### Admin
| Route | Purpose | Access |
|-------|---------|--------|
| `/admin` | Admin dashboard home | Admin |
| `/admin/businesses` | Manage businesses | Admin |
| `/admin/populate` | Import/seed data tools | Admin |
| `/admin/add-demo-data` | Add demo data | Admin |
| `/admin/test-data` | Test data API | Admin |
| `/admin/easy-setup` | Guided setup | Admin |
| `/admin/setup-admin` | Create first admin | Public (one-time) |
| `/admin/automation` | Automation controls | Admin |
| `/admin/international` | International expansion tools | Admin |
| `/admin/international-automation` | Country import automation | Admin |
| `/admin/seed-countries` | Seed country data | Admin |
| `/admin/growth-strategy` | Growth strategy tools | Admin |
| `/admin/marketplace-tools` | Marketplace tools | Admin |
| `/admin/ai-marketplace-tools` | AI marketplace tools | Admin |
| `/admin/platforms-to-sell` | Sales platform tools | Admin |
| `/admin/lifetime-deal-stats` | Lifetime deal stats | Admin |
| `/admin/weekly-emails` | Weekly email tools | Admin |
| `/admin/cron-setup` | Cron job setup guide | Admin |

## API Routes

### Auth
| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| `/api/auth/token` | POST | Exchange session cookie for JWT (mobile auth) | Public |
| `/api/auth/expo-web-success` | GET | Mobile web auth success handoff | Public |

### Business Homepages
| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| `/api/homepage/create` | POST | Create business website (with bot defense) | Public |
| `/api/homepage/[slug]` | GET | Fetch business by slug | Public |
| `/api/homepage/list` | GET | List businesses (filters) | Public |
| `/api/homepage/check-slug` | POST | Check slug availability | Public |
| `/api/homepage/validate-slug` | POST | AI-validate slug quality | Public |
| `/api/homepage/custom-url` | POST | Set custom URL (premium) | Owner |

### Listings / Ads
| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| `/api/listings` | GET/POST | List/search ads; create ad (bot defense + spam checks) | Public / User |
| `/api/listings/[id]` | GET/PUT/DELETE | Listing detail, edit, delete | Public / Owner |
| `/api/listings/[id]/report` | POST | Report a listing | Public |
| `/api/favorites` | GET/POST/DELETE | Save/unsave listings | User |
| `/api/messages` | GET/POST | Buyer-seller messages | User |

### Claims
| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| `/api/claim/business` | POST | Submit business claim request | Public |

### Payments
| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| `/api/stripe-checkout-link` | POST | Create Stripe checkout session (professional/vip/lifetime) | User |
| `/api/get-subscription-status` | POST | Check Stripe subscription status | User |
| `/api/lifetime-deal/create` | POST | Create lifetime deal record | Public |
| `/api/lifetime-deal/complete` | POST | Mark lifetime deal complete | Public |
| `/api/lifetime-deal/stats` | GET | Lifetime deal stats | Public |

### Users / Profile
| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| `/api/profile` | GET/PUT | Get/update user profile | User |
| `/api/referrals` | GET/POST | Referral program | User |
| `/api/dashboard/stats` | GET | Owner dashboard stats | Owner |
| `/api/achievements/check` | POST | Check/unlock achievements | User |

### Search / Discovery
| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| `/api/ai-search` | POST | AI-powered natural language search | Public |
| `/api/ai-recommendations` | GET | Personalized recommendations | Public |
| `/api/categories/stats` | GET | Category counts | Public |
| `/api/leaderboard` | GET | Top businesses | Public |

### Analytics
| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| `/api/analytics/track-view` | POST | Record page view | Public |

### Blog
| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| `/api/blog` | GET/POST | Blog posts list/create | Public / Admin |
| `/api/blog/init` | POST | Seed initial blog posts | Admin |

### Imports / Automation
| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| `/api/import/businesses` | POST | Import businesses (Google Places) | Admin |
| `/api/import/daily` | POST | Daily import cron (secret-key auth) | Cron |
| `/api/international/import-country` | POST | Import businesses for a country (secret-key auth) | Cron |
| `/api/international/seed-countries` | POST | Seed country data | Admin |
| `/api/international/seed-new-countries` | POST | Seed new countries | Admin |
| `/api/international/country-strategy` | GET | Country strategy data | Admin |
| `/api/international/scaling-analytics` | GET | Scaling analytics | Admin |
| `/api/international/content-generator` | POST | Generate country content | Admin |
| `/api/cron/australia-daily` | GET/POST | Daily Australia cron (secret auth) | Cron |
| `/api/weekly-email/prepare` | POST | Prepare weekly stats emails | Cron |
| `/api/weekly-email/send` | POST | Send weekly stats emails | Cron |

### Admin
| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| `/api/admin/businesses` | GET | List businesses for admin | Admin |
| `/api/admin/businesses/[id]` | GET/PUT/DELETE | Manage single business | Admin |
| `/api/admin/feature` | POST | Feature/unfeature a business | Admin |
| `/api/admin/verify` | POST | Verify a business | Admin |
| `/api/admin/import-logs` | GET | View import logs | Admin |
| `/api/admin/test-data` | POST | Insert test data | Admin |
| `/api/admin/add-comprehensive-data` | POST | Bulk add data | Admin |

### SEO / PWA
| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| `/robots.txt` | GET | Robots rules | Public |
| `/sitemap.xml` | GET | Sitemap | Public |
| `/manifest` | GET | PWA manifest | Public |
| `/sw.js` | GET | Service worker | Public |

### Utilities (internal)
| Route | File | Purpose |
|-------|------|---------|
| — | `/api/utils/sql.js` | Postgres connection (tagged template) |
| — | `/api/utils/upload.js` | File upload (Anything/Uploadcare proxy) |
| — | `/api/utils/send-email.js` | Resend email sender |
| — | `/api/utils/spam-detection.js` | Spam analysis + rate limiting + sanitization |
| — | `/api/utils/bot-defense.js` | Honeypot/timing/math bot detection |
| — | `/api/utils/file-security.js` | Magic-number file validation, SVG blocking |
