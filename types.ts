export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string; // HTML string for rich text
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export interface SEOKeyword {
  keyword: string;
  difficulty: string;
  volume: string;
}

export interface SEOPageData {
  keywords: SEOKeyword[];
  homepageTitle: string;
  homepageDesc: string;
  clusters: Record<string, string[]>;
}

export interface ExpansionPlanItem {
  week: string;
  topics: string[];
}
