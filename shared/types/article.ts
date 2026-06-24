import type { CategoryItem } from "./category";
import type { TagItem } from "./tag";

export interface ArticlePageItem {
  id: number;
  title: string;
  intro: string;
  view_count: number;
  created_at: string;

  category: CategoryItem;
  tags: TagItem;
}

export interface ArticleDetailResult {
  id: number;
  title: string;
  content: string;
  view_count: number;
  created_at: string;

  seo_title: string;
  seo_keywords: string;
  seo_description: string;

  category: CategoryItem;
}
