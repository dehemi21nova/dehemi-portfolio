import type { BlogArticle } from "@/data/blog";
import { BlogArticleCard } from "@/components/blog/blog-article-card";

interface BlogArticleGridProps {
  articles: readonly BlogArticle[];
}

export function BlogArticleGrid({ articles }: BlogArticleGridProps) {
  if (articles.length === 0) {
    return (
      <div className="site-empty-state">
        New articles are on the way.
      </div>
    );
  }

  return (
    <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {articles.map((article) => (
        <BlogArticleCard key={article.articleUrl || article.title} article={article} />
      ))}
    </div>
  );
}
