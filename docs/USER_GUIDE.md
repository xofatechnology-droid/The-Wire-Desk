# The-Wire-Desk — User & Editorial Guide

Welcome to **The-Wire-Desk** (*Real News. Clearer View.*). This guide walks editors, newsroom managers, and site administrators through every feature of the public website and the private Content Management System (CMS).

---

## Table of Contents

1. [Public Website Overview](#1-public-website-overview)
2. [Accessing the Private CMS](#2-accessing-the-private-cms)
3. [Signing In & Using Demo Preview](#3-signing-in--using-demo-preview)
4. [Managing Articles & Top Stories](#4-managing-articles--top-stories)
5. [Categories & Media Library](#5-categories--media-library)
6. [Updating Brand Settings](#6-updating-brand-settings)
7. [Managing Reader & Customer Data](#7-managing-reader--customer-data)
8. [Best Practices & Troubleshooting](#8-best-practices--troubleshooting)

---

## 1. Public Website Overview

Visitors to The-Wire-Desk experience a fast, clean digital newsroom with zero administrative clutter:

- **Top Utility Bar & Sticky Navigation**: Displays the live date/time, regional weather indicator, quick links (About Us, Contact, Advertise), social media channels, and category dropdown menus across **Politics, Business, Technology, Health, World, Entertainment, Sports, and Lifestyle**.
- **Hero Slider & Latest News Sidebar**: Showcases breaking and flagship stories with full-bleed photorealistic photography alongside a chronological Latest News feed.
- **Category Icon Strip**: One-click access to each news desk with visual category cues.
- **Editorial Sections**: Curated grids for Top Stories, Business, Technology, World, Entertainment, Sports, and Health & Lifestyle.
- **Article Pages**: Each story includes category breadcrumbs, author profile and byline, publish/update dates, a top reading progress bar, social share buttons, related stories, a trending sidebar, and a reader comments section.
- **Search & Discovery**: Visitors can search headlines, summaries, and tags from the header search bar or visit `/search`, `/latest-news`, `/top-stories`, and `/trending-news`.
- **Reader Engagement**: Readers can subscribe to the newsletter, submit comments on articles, or reach the newsroom via `/contact-us` and `/advertise`.

---

## 2. Accessing the Private CMS

For security and editorial cleanliness, **no links to the CMS appear anywhere on the public website**, and search engines are instructed not to index it.

To open the editorial portal, navigate directly to:

```text
https://<your-site-domain>/desk-portal
```

*(Locally during development: `http://localhost:3000/desk-portal`)*

> **Tip:** Bookmark `/desk-portal` in your browser for quick daily access.

---

## 3. Signing In & Using Demo Preview

When you visit `/desk-portal`, you will see one of two screens depending on your server configuration, plus a **Demo Login** option:

### Option A: First-Run Admin Setup (Default on Fresh Deployments)
If `ADMIN_PASSCODE` has not been configured in environment secrets and no admin account has been claimed yet:
1. Enter your **Display Name** (e.g., `Managing Editor`).
2. Enter your **Admin Email**.
3. Choose a strong **Password** (minimum 8 characters) and confirm it.
4. Click **Create Admin & Enter Portal**.

Once claimed, the setup screen locks permanently and future visits show the standard **Editorial Desk Sign In** form.

### Option B: Fixed Environment Passcode (`ADMIN_PASSCODE`)
If your operations team configured `ADMIN_PASSCODE` (and optionally `ADMIN_EMAIL`) in environment secrets:
1. Enter the configured admin email (defaults to `admin@the-wire-desk.com` if `ADMIN_EMAIL` is unset).
2. Enter the configured passcode and click **Sign In to Portal**.

### Option C: Demo Login (Preview Admin)
Want to explore the dashboard or demonstrate the CMS to stakeholders before setting up credentials?
1. Click **Demo Login (Preview Admin)** below the sign-in form.
2. You will immediately enter the full CMS workspace in **Demo Preview (Sandbox) Mode**, indicated by an amber banner at the top of the screen.
3. While in Demo Preview:
   - You can browse all tabs, open article modals, test editing/creating/deleting articles, and preview brand changes locally in your browser.
   - **Live site files are never modified** — refreshing or signing out resets your sandbox changes.
   - **Real customer records stay private** — Subscribers and Inquiries display safe sample entries instead of live reader emails or messages.
4. Click **Sign In as Admin** in the top banner at any time to switch to full administrator access.

### Signing Out
Click your profile badge in the top-right corner of the CMS header and choose **Sign Out**. Your session token is immediately revoked on the server and cleared from memory.

---

## 4. Managing Articles & Top Stories

The **Articles** tab (and the **Top Stories** filtered view) is your primary publishing workspace.

### Finding & Filtering Articles
- **Search bar**: Filter instantly by headline, category, or author name.
- **Category dropdown**: Narrow the list to a single news desk (e.g., Politics, Business, Tech).
- **Status dropdown**: Switch between `All Status`, `Published`, and `Draft`.
- **Pagination**: Browse 8 articles per page using the numbered pagination bar at the bottom.

### Creating a New Article
1. Click **+ Add New Article** in the top-right toolbar.
2. Fill in the editorial fields:
   - **Title** *(required)*: Concise, authoritative headline.
   - **Category & Author**: Choose the appropriate desk and byline.
   - **Status**: Choose **Published** to go live immediately or **Draft** to hold for review.
   - **Top Story toggle**: Check **Feature as Top Story** to highlight the article in Top Stories placements.
   - **Featured Image / Thumbnail**: Choose an image from the Media Library or paste a safe `https://` or `/images/...` path.
   - **Excerpt**: Short 1–2 sentence summary shown on homepage cards and previews.
   - **Article Body**: Full story text (HTML paragraphs supported).
3. Click **Publish Article** (or **Save Draft**). Changes save directly to `data/content/articles.json`.

### Previewing, Editing & Deleting Articles
Each row in the articles table provides three action icons:
- **Eye icon (Preview)**: Opens a quick editorial preview modal showing the image, category, metadata, and excerpt.
- **Pencil icon (Edit)**: Opens the article editor pre-filled with the story's current fields.
- **Trash icon (Delete)**: Permanently deletes the article.

### Bulk Actions & CSV Export
- **Bulk Delete**: Select multiple rows using the checkboxes on the left (or select all visible rows using the header checkbox), then click **Delete (N)** in the toolbar.
- **Export CSV**: Click **Export** to download the currently filtered article list as `the-wire-desk-articles.csv` for editorial reporting or archival.

---

## 5. Categories & Media Library

- **Categories Tab**: View all configured editorial desks, their URL slugs, color codes, descriptions, and article counts.
- **Media Library Tab**: Browse curated photorealistic news photography stored in the media catalog (`data/content/media.json`), copy image paths, or use them directly in the article editor.

> **Image Upload Guidelines:** For security, only raster image formats (**PNG, JPEG, WebP, GIF, AVIF**) up to **2 MB** are accepted for uploaded logos and favicons. SVG uploads are blocked to prevent script injection.

---

## 6. Updating Brand Settings

The **Brand Settings** panel sits conveniently on the right side of the CMS workspace so you can manage site identity at a glance:

1. **Logo & Favicon**:
   - Click **Change Logo** (or **Change** under Favicon) to upload a PNG, JPEG, WebP, GIF, or AVIF image (recommended favicon: `512×512px PNG`, max 2 MB).
   - Click **Remove** to revert to the built-in The-Wire-Desk vector mark.
2. **Site Identity**:
   - Edit **Site Title** (default: `The-Wire-Desk`).
   - Edit **Tagline** (default: `Real News. Clearer View.`).
3. **Brand Colors**:
   - Update **Primary Color** (default `#E30613`) and **Secondary Color** (default `#111827`) using the color swatch picker or 6-digit hex code.
4. Click **Save Changes** to write updates to `data/info/site.json`.
5. Click **View Site** at the top of the panel to inspect the public website in a new tab.

---

## 7. Managing Reader & Customer Data

Reader-submitted records are stored separately from editorial articles and core code, and appear under the **Customer Data (Isolated)** section of the left sidebar:

- **Comments**:
  - Review reader comments across articles.
  - Toggle any comment between **Approved** (visible on the public article page) and **Pending** (hidden from public view).
  - Delete spam or policy-violating comments permanently.
- **Subscribers**:
  - View the active newsletter mailing list with subscription timestamps.
  - Remove unsubscribed or invalid email entries as needed.
- **Inquiries**:
  - Review incoming messages submitted through **Contact Us** (`/contact-us`) and **Advertise With Us** (`/advertise`), tagged by inquiry type and category.
  - The bell notification badge in the top header displays the current count of inquiries.

---

## 8. Best Practices & Troubleshooting

| Question / Issue | Resolution |
| :--- | :--- |
| **"Your session expired or was revoked. Please sign in again."** | For security, sessions are stored strictly in browser memory (never `localStorage`) and expire after 8 hours (2 hours in Demo Preview) or when the server restarts. Sign in again at `/desk-portal`. |
| **Too many failed login attempts** | The login endpoint enforces rate limiting (10 attempts per 15-minute window). Wait for the retry timer before trying again. |
| **My changes in Demo Preview disappeared after refreshing** | This is expected behavior. Demo Preview is a read-only sandbox that never writes to live site files. Sign in as a Super Administrator to save permanent changes. |
| **Why can't I upload an `.svg` logo?** | SVG files can contain executable scripts. Convert your logo to a crisp transparent **PNG** or **WebP** (up to 2 MB) before uploading. |
| **How do I lock the CMS to a permanent password before going live?** | Set `ADMIN_PASSCODE`, `ADMIN_EMAIL`, and `SESSION_SECRET` in your hosting environment's Secrets settings and restart the server. |
