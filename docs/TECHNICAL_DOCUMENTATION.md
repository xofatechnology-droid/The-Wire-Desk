# The-Wire-Desk — Technical & API Documentation

This document provides the complete architectural, data-layer, API, security, and deployment reference for **The-Wire-Desk**.

---

## 1. Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js `14.2.35` (App Router, React 18.3, TypeScript 5.5) |
| **Styling** | Tailwind CSS `3.4` + `@tailwindcss/typography` |
| **Typography** | Plus Jakarta Sans (Display), DM Sans (Body), JetBrains Mono (Mono) via Google Fonts + CSS custom properties |
| **Icons** | `lucide-react` |
| **Authentication** | Custom server-side HMAC-SHA256 signed Bearer sessions + `crypto.scryptSync` salted password hashing |
| **Persistence** | Separated JSON file layers with atomic write-and-rename (`writeFileSync` → `renameSync`) |

---

## 2. Separated Three-Layer Data Architecture

All organizational metadata, editorial publishing records, and live customer PII are strictly decoupled from application source code (`app/`, `components/`, `lib/`):

```text
data/
├── info/
│   └── site.json                 # Brand identity, hex palette, bureaus, contact & social links
├── content/
│   ├── articles.json             # Published & draft editorial articles
│   ├── categories.json           # News desks, slugs, descriptions & accent colors
│   ├── authors.json              # Newsroom staff profiles & bios
│   └── media.json                # Curated photorealistic media catalog
└── customers/
    ├── .gitkeep
    └── runtime/                  # GIT-IGNORED — never committed to source control
        ├── comments.json         # Reader article comments & moderation status
        ├── subscribers.json      # Newsletter email signups
        └── inquiries.json        # Contact & advertising form submissions
```

### Key Guarantees
- **Atomic Writes**: All CMS and customer mutations write to a temporary file with random entropy (`<file>.<hex>.tmp`) and atomically `fs.renameSync` into place to prevent file corruption on concurrent writes or crashes.
- **PII Isolation**: `data/customers/runtime/` is listed in `.gitignore`. Public routes never expose raw subscriber emails, inquiry bodies, or pending comments.
- **Core Access Modules**:
  - `lib/site-info.ts` — Typed loader for `data/info/site.json`
  - `lib/data.ts` — Editorial content queries for public server/client components
  - `lib/customer-store.ts` — Server-only reader/customer store with input validation and atomic persistence

---

## 3. Application Route Map

### Public Newsroom Routes
| Route | Description |
| :--- | :--- |
| `/` | Homepage (Hero Slider, Latest News Sidebar, Category Strip, Top Stories, Business, Tech, World, Entertainment, Sports, Health & Lifestyle, Newsletter) |
| `/post/[slug]` | Single article view with reading progress bar, author card, sharing, related stories, and comments |
| `/category/[slug]` | Category desk archive (`politics`, `business`, `technology`, `health`, `world`, `sports`, `entertainment`, `lifestyle`) |
| `/author/[slug]` | Author bio and published articles archive |
| `/tag/[slug]` | Topic tag archive |
| `/latest-news` | Chronological feed of recent stories |
| `/top-stories` | Featured & Top Stories showcase |
| `/trending-news` | Ranked trending stories |
| `/search` | Full-text article search (`?q=...`) |
| `/about-us`, `/contact-us`, `/advertise` | Newsroom information and reader/advertiser intake pages |
| `/editorial-policy`, `/corrections-policy`, `/privacy-policy`, `/terms-conditions` | Standards, ethics, and legal policy pages |
| `/sitemap.xml` | Dynamically generated XML sitemap (excludes private routes) |
| `/robots.txt` | Crawler directives disallowing `/desk-portal` and `/api` |

### Private Editorial Route
| Route | Description |
| :--- | :--- |
| `/desk-portal` | Password-protected CMS (`robots: { index: false, follow: false }`). Rendered standalone without public Header/Footer via `components/SiteChrome.tsx`. Zero links exist on the public site. |

---

## 4. REST API Reference

### Authentication Endpoints (`/api/auth/*`)

| Method & Path | Access | Description |
| :--- | :--- | :--- |
| `GET /api/auth/status` | Public | Returns `{ mode: "setup" \| "login", envConfigured: boolean, emailHint: string \| null }`. Never exposes passwords or hashes. |
| `POST /api/auth/setup` | Public (One-time) | Body: `{ email, password, name? }`. Claims the initial `Super Administrator` account using `scrypt` + 16-byte random salt. Permanently returns `403` once claimed or whenever `ADMIN_PASSCODE` is set. |
| `POST /api/auth/login` | Public (Rate-limited) | Body: `{ email, password }`. Verifies credentials via timing-safe comparison and returns `{ token, user }`. Enforces rate limiting (10 failed attempts / 15 min window). |
| `POST /api/auth/demo` | Public | Issues a short-lived (2-hour) signed `Demo Preview` Bearer token (`{ token, user, previewOnly: true }`). Cannot overwrite live files or access live customer PII. |
| `GET /api/auth/me` | Bearer Token | Verifies the active `Authorization: Bearer <token>` header and returns `{ user }`, or `401` if invalid/expired/revoked. |
| `POST /api/auth/logout` | Bearer Token | Adds the token's `jti` to the server-side revocation list until expiration. |

### CMS Content & Brand Endpoints (`/api/cms/*`)

| Method & Path | Required Role | Description |
| :--- | :--- | :--- |
| `GET /api/cms/articles` | `Super Administrator` or `Demo Preview` | Returns `{ articles, categories, authors, media }` read directly from `data/content/*.json`. |
| `POST /api/cms/articles` | `Super Administrator` only (`403` for Demo) | Creates a validated article, generates a unique safe slug, validates raster image URLs, writes atomically to `data/content/articles.json`, and triggers `revalidatePath`. |
| `PUT /api/cms/articles` | `Super Administrator` only (`403` for Demo) | Updates an existing article by `id` and revalidates affected paths. |
| `DELETE /api/cms/articles?ids=a,b` | `Super Administrator` only (`403` for Demo) | Deletes one or more articles by comma-separated `ids` (or single `id`) and revalidates `/`. |
| `GET /api/cms/brand` | `Super Administrator` or `Demo Preview` | Returns `{ brand, contact }` from `data/info/site.json`. |
| `PUT /api/cms/brand` | `Super Administrator` only (`403` for Demo) | Validates site title, tagline, 6-digit hex colors, and safe raster data URLs (`png/jpeg/webp/gif/avif`, max ~2 MB, no SVG), writes atomically to `data/info/site.json`, and revalidates `/`. |

### Customer Data Endpoints (`/api/customers/*`)

| Method & Path | Access & Behavior |
| :--- | :--- |
| `GET /api/customers/comments` | Public callers and `Demo Preview` tokens receive **only approved public comments**. `Super Administrator` tokens with `?scope=admin` receive the full moderation queue (with emails stripped). |
| `POST /api/customers/comments` | Public reader comment submission (validated length & fields; saved to `data/customers/runtime/comments.json`). |
| `PATCH /api/customers/comments` | `Super Administrator` only (`403` for Demo). Toggles comment status between `Approved` and `Pending`. |
| `DELETE /api/customers/comments?id=...` | `Super Administrator` only (`403` for Demo). Deletes a comment record. |
| `GET /api/customers/subscribers` | Requires valid Bearer token. `Super Administrator` receives live records; `Demo Preview` receives synthetic preview rows (`previewOnly: true`) so live emails are never leaked. |
| `POST /api/customers/subscribers` | Public newsletter subscription intake with email validation and deduplication. |
| `DELETE /api/customers/subscribers?id=...` | `Super Administrator` only (`403` for Demo). Removes a subscriber record. |
| `GET /api/customers/inquiries` | Requires valid Bearer token. `Super Administrator` receives live contact/advertising inquiries; `Demo Preview` receives a synthetic preview entry (`previewOnly: true`). |
| `POST /api/customers/inquiries` | Public contact & advertising inquiry submission. |

### Revalidation Endpoint
- `POST /api/revalidate` — Accepts `Authorization: Bearer <REVALIDATE_SECRET>` or `x-revalidate-secret` header (never query string) using timing-safe comparison to revalidate public paths on demand.

---

## 5. Security Architecture & Safeguards

1. **Cryptographic Session Signing**:
   - Tokens use `<base64url(payload)>.<HMAC-SHA256>` signed with `SHA-256(process.env.SESSION_SECRET)` (or a 32-byte `crypto.randomBytes` ephemeral key when unset).
   - Signatures are checked with `crypto.timingSafeEqual`.
   - Every token includes a unique `jti`, `iat`, `exp` (8 hours for Admin, 2 hours for Demo Preview), and strictly validated `role`.
2. **Memory-Only Client Token Storage**:
   - The CMS client (`CmsAuthGate.tsx`) holds the Bearer token strictly in React component state (`useState`) — never in `localStorage`, `sessionStorage`, or readable cookies.
3. **Strict Role-Based Access Control (`isSuperAdmin`)**:
   - Every write route (`POST`, `PUT`, `PATCH`, `DELETE`) on `/api/cms/*` and `/api/customers/*` enforces `isSuperAdmin(user)` on the server, returning `403 Forbidden` to `Demo Preview` tokens even if invoked directly via `curl`.
   - Sensitive customer PII endpoints (`/api/customers/subscribers`, `/api/customers/inquiries`, pending comments) never return real data to `Demo Preview` sessions.
4. **Password Hygiene & Rate Limiting**:
   - First-run admin passwords are hashed with `crypto.scryptSync` and a unique 16-byte random salt.
   - `ADMIN_PASSCODE` in `process.env` always takes precedence over any claimed fallback credential.
   - Login attempts are rate-limited to 10 failed attempts per 15-minute sliding window per client IP.
5. **Input, URL & Media Hardening**:
   - Dynamic URLs pass through `sanitizeSafeUrl` (blocking `javascript:`, `vbscript:`, and untrusted `data:` schemes).
   - Uploaded logo/favicon images and article thumbnails restrict data URLs strictly to raster MIME types (`png`, `jpeg`, `jpg`, `webp`, `gif`, `avif`) and enforce size caps — SVG uploads are rejected.
   - Public frontend contains zero links to `/desk-portal`; `app/desk-portal/page.tsx` emits `noindex, nofollow` and `app/robots.ts` disallows `/desk-portal` and `/api`.

---

## 6. Environment Variables

Configure these in `.env.local` (development) or your deployment platform's Secrets manager (production):

| Variable | Required | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `ADMIN_PASSCODE` | Recommended (Prod) | *(unset → first-run setup)* | Fixed server-side administrator password for `/desk-portal`. Overrides any claimed account. |
| `ADMIN_EMAIL` | Optional | `admin@the-wire-desk.com` | Expected login email when `ADMIN_PASSCODE` is set. |
| `SESSION_SECRET` | Recommended (Prod) | Ephemeral random 32 bytes | Persistent HMAC secret so active CMS sessions survive server restarts. |
| `REVALIDATE_SECRET` | Optional | *(disabled if unset)* | Bearer/header secret authorizing `POST /api/revalidate`. |
| `NEXT_PUBLIC_SITE_URL` | Recommended (Prod) | `http://localhost:3000` | Canonical origin used in `sitemap.xml`, `robots.txt`, and metadata. |

---

## 7. Deployment Checklist

1. Set `ADMIN_PASSCODE`, `ADMIN_EMAIL`, `SESSION_SECRET`, and `NEXT_PUBLIC_SITE_URL` in your hosting environment's secret store (never commit `.env.local`).
2. Verify code quality and build locally before deploying:
   ```bash
   npm run lint
   npm run build
   ```
3. Ensure the runtime filesystem has write permissions for `data/content/`, `data/info/`, and `data/customers/runtime/` if deploying on a persistent Node.js server or container volume. *(Note: On stateless serverless platforms with ephemeral filesystems, migrate the JSON repositories in `lib/customer-store.ts` and `app/api/cms/*` to a persistent database or object store.)*
4. Confirm after deployment that:
   - `GET /robots.txt` disallows `/desk-portal` and `/api`.
   - `GET /api/cms/articles` without a token returns `401`.
   - `POST /api/cms/articles` with a `Demo Preview` token returns `403`.
