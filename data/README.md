# Separated Data Architecture

All business information, editorial content, and customer data are strictly separated from core application code (`app/`, `components/`, `lib/`):

- `data/info/` — Organization identity, branding defaults, bureau addresses, contact details, social links, and static page metadata (`site.json`).
- `data/content/` — Editorial publishing catalog (`articles.json`, `categories.json`, `authors.json`, `media.json`, `cms-seed.json`).
- `data/customers/` — Reader and customer submissions (`runtime/subscribers.json`, `runtime/comments.json`, `runtime/inquiries.json`). The `runtime/` directory is git-ignored so live customer PII is never committed to source control.
