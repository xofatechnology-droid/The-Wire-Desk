export interface Author {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
}

export interface Category {
  slug: string;
  name: string;
  icon: string;
  color: string;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: Author;
  /** Large image used on article pages and wide cards. */
  featuredImage: string;
  /** Small image used on cards and sidebars. Falls back to featuredImage. */
  thumbnail?: string;
  /** Optional dedicated homepage hero image. Falls back to featuredImage. */
  heroImage?: string;
  publishedAt: string;
  readingTime: number;
  /** Short relative label such as "2 hours ago" for demo cards. */
  timeAgo?: string;
  featured: boolean;
  breaking: boolean;
}
