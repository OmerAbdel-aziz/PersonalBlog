export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string;
  coverImage?: string;
  author: {
    name: string;
    avatar: string;
  };
}

export type Theme = 'light' | 'dark';

export interface NavItem {
  label: string;
  path: string;
}