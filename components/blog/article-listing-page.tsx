import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BlogArticleGrid } from "@/components/blog/blog-article-grid";
import { sortArticlesNewestFirst, blogArticles } from "@/data/blog";

export function ArticleListingPage() {
  const articles = sortArticlesNewestFirst(blogArticles);

  return (
    <div className="site-page">
      <main className="site-container site-container--listing relative z-10 pb-20 pt-7 md:pt-9">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
          <Link
            href="/#home"
            className="site-breadcrumb-link"
          >
            Home
          </Link>
          <ChevronRight
            size={15}
            aria-hidden="true"
            className="text-muted"
          />
          <span aria-current="page" className="site-breadcrumb-current">
            Articles
          </span>
        </nav>

        <header className="mx-auto mb-8 mt-7 max-w-4xl text-center md:mb-9">
          <h1 className="site-section-title text-3xl sm:text-4xl lg:text-5xl">
            All{" "}
            <span className="gradient-text">
              Articles
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-secondary sm:text-base">
            Articles and ideas shared on LinkedIn.
          </p>
        </header>

        <BlogArticleGrid articles={articles} />
      </main>
    </div>
  );
}
