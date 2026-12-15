export interface Author {
  id: string;
  slug: string;
  name: string;
  role: string;
  beat: string;
  location: string;
  avatarColor: string;
  initials: string;
  bio: string;
  email: string;
  twitter?: string;
}

export interface Category {
  slug: string;
  name: string;
  shortName?: string;
  description: string;
  color: string;
  subtopics: string[];
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: Author;
  featuredImage: string;
  thumbnail?: string;
  heroImage?: string;
  imageCaption?: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  timeAgo: string;
  featured: boolean;
  breaking: boolean;
  trendingRank?: number;
  isTopStory?: boolean;
  isLatestSidebar?: boolean;
  heroOrder?: number;
  heroKicker?: string;
}
