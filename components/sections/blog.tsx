import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogArticleGrid } from "@/components/blog/blog-article-grid";
import { SectionTitle } from "@/components/ui/section-title";
import { getFeaturedArticles } from "@/data/blog";
import { buttonClassName } from "@/components/ui/button";

export default function BlogSection() {
  const featuredArticles = getFeaturedArticles();

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="site-section"
    >
      <div className="site-container w-full">
        <header className="mb-10 text-center md:mb-12">
          <SectionTitle
            id="blog-heading"
            title="Blogs & Articles"
            align="center"
            className="text-3xl sm:text-4xl lg:text-5xl"
          />
        </header>

        <BlogArticleGrid articles={featuredArticles} />

        <div className="mt-8 flex justify-center">
          <Link
            href="/articles"
            className={buttonClassName("primary", "lg", "motion-reduce:transform-none motion-reduce:transition-none")}
          >
            See More Articles
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
