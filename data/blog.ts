export interface BlogArticle {
  title: string;
  articleUrl: string;
  description?: string;
  category?: string;
  image?: string;
  publishedDate?: string;
  featured?: boolean;
}

// Copy this block. Paste the published LinkedIn link in articleUrl to replace Preview.
// Move blocks to reorder cards. Set featured to false to show only on /articles.
export const blogArticles: BlogArticle[] = [

  {
    title: "eds1Building a Responsive Portfolio with Next.js",
    articleUrl: "",
    description: "How CSS Grid turns a single column of project cards on mobile into a three-column gallery on desktop.",
    category: "Web Development",
    // image: "/images/articles/my-article.webp",
    // publishedDate: "2026-12-01",
    featured: true,
  },

  {
    title: "Building a Responsive Portfolio with Next.js",
    articleUrl: "",
    description: "How CSS Grid turns a single column of project cards on mobile into a three-column gallery on desktop.",
    category: "Web Development",
    // image: "/images/articles/my-article.webp",
    // publishedDate: "2026-12-01",
    featured: true,
  },

];

export function getFeaturedArticles() {
  return blogArticles.filter((article) => article.featured !== false).slice(0, 3);
}
