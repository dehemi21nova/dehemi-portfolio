export interface BlogArticle {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  publishedDate: string;
  articleUrl: string;
}

// Add published articles here and use each article's exact LinkedIn post URL.
export const blogArticles: BlogArticle[] = [];

export function sortArticlesNewestFirst(articles: readonly BlogArticle[]) {
  return [...articles].sort((left, right) => {
    const leftDate = Date.parse(left.publishedDate);
    const rightDate = Date.parse(right.publishedDate);
    const safeLeftDate = Number.isNaN(leftDate) ? 0 : leftDate;
    const safeRightDate = Number.isNaN(rightDate) ? 0 : rightDate;

    return safeRightDate - safeLeftDate;
  });
}

export function getLatestArticles(limit = 3) {
  return sortArticlesNewestFirst(blogArticles).slice(0, limit);
}
