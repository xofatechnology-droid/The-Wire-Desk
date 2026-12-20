# The-Wire-Desk — Digital Newsroom & Editorial Platform

**Tagline:** *Real News. Clearer View.*

The-Wire-Desk is a modern, full-stack digital journalism and media publishing platform built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**. It combines a high-impact public newsroom with a private, password-protected Content Management System (`/desk-portal`) and a strict three-layer data architecture that keeps organization info, editorial content, and customer records completely separated from core application code.

---

## Documentation Suite

| Document | Audience | Contents |
| :--- | :--- | :--- |
| **[User & Editorial Guide](./docs/USER_GUIDE.md)** | Editors, Newsroom Managers, Administrators | Step-by-step instructions for browsing the site, accessing `/desk-portal`, using **Demo Preview**, publishing articles, managing brand identity, and moderating customer records. |
| **[Technical & API Documentation](./docs/TECHNICAL_DOCUMENTATION.md)** | Engineers, DevOps, Security Reviewers | System architecture, separated data layers, complete route map, REST API specification, authentication & security model, and production deployment guide. |
| **[Data Architecture Notes](./data/README.md)** | Developers & Operations | Folder layout and retention/git-ignore rules for `data/info/`, `data/content/`, and `data/customers/`. |
| **[WordPress Theme Guide](./wp-theme/README.md)** | WordPress Administrators | Installation, customizer options, and setup guide for the companion WordPress theme in `/wp-theme`. |

---

## Key Capabilities

### Public Newsroom Frontend
- **Editorial Hero Slider & Latest News Sidebar** with photorealistic news photography, smooth slide transitions, and real-time timestamps.
- **Category Icon Navigation & Section Hubs** covering Politics, Business, Technology, Health, World, Sports, Entertainment, and Lifestyle.
- **Article Reading Experience** featuring reading progress bar, author bylines, social sharing, related stories, trending sidebar, and moderated reader comments.
- **Full Editorial & Legal Pages**: Latest News, Top Stories, Trending News, Search, Author & Tag Archives, About Us, Contact Us, Advertise, Editorial Policy, Corrections Policy, Privacy Policy, and Terms & Conditions.
- **SEO & Discovery**: Dynamic Open Graph & Twitter metadata, JSON-LD structured data, dynamic `sitemap.xml`, and `robots.txt`.

### Private Editorial CMS (`/desk-portal`)
- **Hidden & Unindexed**: Zero links on the public website; excluded from search engines via `robots: noindex, nofollow` and `robots.txt`.
- **Two Access Modes**:
  - **Administrator Access** (`Super Administrator`): First-run password claim or `ADMIN_PASSCODE` environment variable for full read/write publishing and customer data management.
  - **Demo Login (Preview Admin)** (`Demo Preview`): One-click sandbox preview allowing stakeholders to explore the entire CMS UI without modifying live files or exposing real customer PII.
- **Full Content & Brand Control**: Create/edit/preview/delete articles, toggle Top Stories, filter & export CSV, upload safe raster logos/favicons, and update brand title, tagline, and colors.
- **Isolated Customer Data Console**: Moderate reader comments, manage newsletter subscribers, and review contact & advertising inquiries.

### Three-Layer Separated Data Architecture
All non-code data lives cleanly outside `app/`, `components/`, and `lib/`:
- `data/info/site.json` — Brand identity, colors, bureau offices, contact details, and social channels.
- `data/content/*.json` — Editorial catalog (`articles.json`, `categories.json`, `authors.json`, `media.json`).
- `data/customers/runtime/*.json` — Live reader subscribers, comments, and inquiries (strictly git-ignored).

---

## Quick Start

### Prerequisites
- **Node.js 18.18+** (or Node.js 20 LTS)
- **npm** or **Bun**

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
```bash
cp .env.example .env.local
```
Edit `.env.local` as needed (see `.env.example` for descriptions):
- Leave `ADMIN_PASSCODE` blank to use the one-time **First-Run Admin Setup** screen at `/desk-portal`, or set `ADMIN_PASSCODE` and `ADMIN_EMAIL` to enforce fixed server-side credentials.
- Set `SESSION_SECRET` in production so signed sessions remain valid across server restarts.

### 3. Run Locally
```bash
npm run dev
```
- **Public Website:** `http://localhost:3000`
- **Private Editorial CMS:** `http://localhost:3000/desk-portal`

### 4. Production Build & Lint
```bash
npm run lint
npm run build
npm run start
```

---

## Repository Layout

```text
├── app/                     # Next.js App Router pages & REST API routes
│   ├── api/
│   │   ├── auth/            # Authentication & Demo Preview endpoints
│   │   ├── cms/             # Authenticated editorial & brand CRUD routes
│   │   ├── customers/       # Isolated reader comment, subscriber & inquiry routes
│   │   └── revalidate/      # On-demand cache revalidation endpoint
│   ├── desk-portal/         # Private, unindexed CMS portal
│   └── ...                  # Public newsroom, archive, article & legal pages
├── components/              # Modular React UI components
│   └── cms/                 # Private CMS auth gate & dashboard workspace
├── data/                    # Separated data layers (info, content, customers)
├── docs/                    # User Guide & Technical Documentation
├── lib/                     # Auth engine, data loaders, customer store, SEO & helpers
├── public/                  # Static media & photorealistic editorial images
└── wp-theme/                # Companion WordPress theme package
```
