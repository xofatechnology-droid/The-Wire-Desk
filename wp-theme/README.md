# The-Wire-Desk — Premium WordPress News Theme

**Version:** 1.0.0  
**Author:** XOFA Technology  
**Category:** News, Magazine, Journalism, Digital Media

A premium, production-ready WordPress theme for online news and media websites. Built with a modern 3D aesthetic, animated hero slider, editorial layout, strong typography, and responsive design.

---

## Table of Contents

1. [Features](#features)
2. [Installation](#installation)
3. [Initial Setup](#initial-setup)
4. [Managing Content](#managing-content)
5. [Hero Slider Setup](#hero-slider-setup)
6. [Navigation Menus](#navigation-menus)
7. [Widgets & Sidebars](#widgets--sidebars)
8. [Customizer Options](#customizer-options)
9. [Adding Pages](#adding-pages)
10. [Customization](#customization)
11. [Technical Details](#technical-details)
12. [Browser Support](#browser-support)

---

## Features

- **Premium 3D Hero Slider** — Animated featured news slider with navigation arrows and slide indicators
- **Latest News Sidebar** — Sticky sidebar with recent articles and category labels
- **Category Icon Navigation** — Horizontal category navigation with emoji icons and hover animations
- **Editorial Homepage Sections** — Top Stories, Business, Technology, World, Entertainment, Sports, Health & Lifestyle
- **Single Article Template** — Premium article design with author info, reading progress, social share, related stories
- **Category & Archive Pages** — Dynamic category and tag archives with pagination
- **Author Archive Pages** — Author profiles with post listings
- **Search Results Page** — Functional search with results display
- **404 Error Page** — Custom 404 page with homepage CTA
- **Premium Footer** — Multi-column footer with logo, links, categories, contact, and newsletter
- **Responsive Design** — Mobile-first, works on desktop, tablet, and mobile
- **WordPress Customizer** — Brand colors, tagline, contact info, social links, homepage settings
- **SEO Ready** — JSON-LD NewsArticle schema, semantic HTML, proper heading hierarchy
- **Performance** — Lazy loading, optimized images, minimal JavaScript, reduced-motion support
- **Accessibility** — Skip links, ARIA labels, semantic HTML, keyboard navigation

---

## Installation

### Method 1: Upload via WordPress Admin

1. Log in to your WordPress admin dashboard (`/wp-admin`)
2. Go to **Appearance → Themes → Add New → Upload Theme**
3. Select the `the-wire-desk.zip` file (or the theme folder)
4. Click **Install Now**, then **Activate**

### Method 2: Manual FTP Upload

1. Extract the theme folder to your computer
2. Upload the `wp-theme` folder contents to `/wp-content/themes/the-wire-desk/`
3. Go to **Appearance → Themes** in WordPress admin
4. Find "The-Wire-Desk" and click **Activate**

---

## Initial Setup

### 1. Create Categories

Go to **Posts → Categories** and create the following categories:

| Category | Slug |
|----------|------|
| Politics | politics |
| Business | business |
| Technology | technology |
| Health | health |
| World | world |
| Sports | sports |
| Entertainment | entertainment |
| Lifestyle | lifestyle |

### 2. Create Navigation Menu

Go to **Appearance → Menus**:

1. Create a new menu named "Primary Navigation"
2. Add your categories, pages, and custom links
3. Check **Primary Navigation** under Menu Settings
4. Save the menu

### 3. Set Homepage

Go to **Settings → Reading**:

1. Select **A static page** (or **Your latest posts**)
2. If using a static page, create a Home page first and select it
3. Save changes

### 4. Configure Widgets

Go to **Appearance → Widgets**:

- **Homepage Sidebar** — Add Trending News, Newsletter, or custom widgets
- **Sidebar** — Add widgets for post/page sidebars
- **Footer Columns 1-4** — Add footer widgets (logo, links, categories, contact, newsletter)

### 5. Customize Branding

Go to **Appearance → Customize → Brand Identity**:

- Set your tagline (default: "Real News. Clearer View.")
- Choose primary color (default: #E50914)
- Choose accent color (default: #155EEF)
- Upload your logo (recommended: 48×48px or larger)

---

## Managing Content

### Adding News Articles

1. Go to **Posts → Add New**
2. Enter your article title and content
3. Select a category (Politics, Business, Technology, etc.)
4. Set a **Featured Image** (recommended: 1200×600px or larger)
5. Write an excerpt (used in hero slider and card previews)
6. Click **Publish**

### Featured Articles (Hero Slider)

To feature an article in the hero slider:

1. Edit the post
2. In the **Wire Desk Options** meta box (sidebar), check **Featured in Hero Slider**
3. Update/Publish

The hero slider will automatically display up to 4 featured posts (configurable in Customizer).

### Breaking News

To mark an article as breaking news:

1. Edit the post
2. In the **Wire Desk Options** meta box, check **Breaking News Ticker**
3. Update/Publish

---

## Hero Slider Setup

The hero slider is on the homepage and displays featured posts automatically.

**To configure:**
- Go to **Appearance → Customize → Homepage Settings**
- Adjust **Number of Hero Slider Slides** (default: 4, max: 10)

**Requirements for good slider display:**
- Each featured post should have a featured image
- Each featured post should have an excerpt
- Posts are ordered by date (newest first)

---

## Navigation Menus

The theme supports two menu locations:

| Menu Location | Description |
|--------------|-------------|
| Primary Navigation | Main header navigation (with dropdowns) |
| Footer Navigation | Footer menu links |

**To set up:**
1. Go to **Appearance → Menus**
2. Create or select a menu
3. Add pages, categories, or custom links
4. Check the appropriate menu location
5. Save

### Dropdown Menus

To create a dropdown in the primary navigation:
1. Drag a menu item slightly to the right beneath a parent item
2. The theme automatically creates a styled dropdown

---

## Widgets & Sidebars

### Registered Widget Areas

| Widget Area | Location |
|-------------|----------|
| Homepage Sidebar | Homepage right column |
| Sidebar | Post and page sidebars |
| Footer Column 1-4 | Footer columns |

**Default widgets included when no widgets are assigned:**
- Trending News (most commented posts)
- Newsletter subscription form

---

## Adding Pages

The theme includes templates for all standard pages. Create pages via **Pages → Add New**:

### Recommended Pages

| Page | Slug | Template |
|------|------|----------|
| About Us | about-us | Default page |
| Contact Us | contact-us | Default page |
| Advertise With Us | advertise | Default page |
| Privacy Policy | privacy-policy | Default page |
| Terms and Conditions | terms-conditions | Default page |
| Editorial Policy | editorial-policy | Default page |
| Corrections Policy | corrections-policy | Default page |
| Latest News | latest-news | Default page |
| Trending News | trending-news | Default page |

---

## Customization

### Customizer Options

Go to **Appearance → Customize**:

**Brand Identity:**
- Tagline
- Primary Color (default: #E50914)
- Accent Color (default: #155EEF)

**Contact Information:**
- Phone Number
- Email Address
- Office Address

**Social Media Links:**
- Facebook, Twitter/X, Instagram, LinkedIn, YouTube

**Homepage Settings:**
- Number of Hero Slider Slides
- Number of Featured Posts

### CSS Customization

The theme uses CSS custom properties for easy customization. Add custom CSS via **Appearance → Customize → Additional CSS**.

Key variables:
```css
:root {
  --twd-primary-red: #E50914;
  --twd-dark-navy: #111827;
  --twd-black: #090D18;
  --twd-accent-blue: #155EEF;
  --twd-light-grey: #F3F4F6;
}
```

---

## Technical Details

### Theme Structure

```
wp-theme/
├── 404.php              # 404 error template
├── archive.php          # Archive template
├── author.php           # Author archive template
├── category.php         # Category archive template
├── footer.php           # Footer template
├── functions.php        # Theme functions & setup
├── header.php           # Header template
├── index.php            # Homepage template
├── page.php             # Page template
├── search.php           # Search results template
├── single.php           # Single post template
├── style.css            # Theme styles & metadata
├── screenshot.svg       # Theme preview image
├── css/                 # Additional stylesheets
├── js/                  # JavaScript (animations, interactions)
├── images/              # Placeholder images & logo
├── inc/                 # Included files
│   ├── customizer.php   # Customizer CSS output
│   ├── theme-setup.php  # Theme setup, nav walkers, customizer settings
│   └── theme-functions.php # Helper functions, AJAX, meta boxes
├── languages/           # Translation files
└── template-parts/      # Reusable template parts
```

### Image Sizes

| Size | Dimensions | Usage |
|------|-----------|-------|
| twd-hero | 1200×600 | Hero slider |
| twd-featured | 600×400 | Featured story |
| twd-story | 400×300 | Story cards |
| twd-category | 300×200 | Category listings |
| twd-trending | 80×64 | Trending sidebar |
| twd-author-avatar | 40×40 | Author avatars |

### SEO Features

- JSON-LD NewsArticle schema on single posts
- Semantic HTML5 markup
- Proper heading hierarchy (H1 → H2 → H3)
- Meta descriptions from post excerpts
- Open Graph ready (via title-tag support)
- Breadcrumb navigation

---

## Browser Support

| Browser | Version |
|---------|---------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |

The theme respects `prefers-reduced-motion` for users who prefer minimal animation.

---

## Support

For support or custom feature extensions, contact **XOFA Technology**:
- Email: hello@xofa-technology.com
- Website: https://xofa-technology.com

---

## License

GPL-2.0-or-later

---

*Built for premium digital journalism — The-Wire-Desk delivers Real News with a Clearer View.*