"use client";

import Image from "next/image";
import { CalendarDays, ExternalLink } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { useState } from "react";
import type { BlogArticle } from "@/data/blog";
import { buttonClassName } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function BlogArticleCard({ article }: { article: BlogArticle }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Card as="article" variant="interactive" className="group h-full overflow-hidden p-0">
      <a
        href={article.articleUrl || undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={article.articleUrl ? `Read ${article.title} on LinkedIn` : undefined}
        title={article.articleUrl ? "Read on LinkedIn" : undefined}
        className="flex h-full flex-col rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-400"
      >
        <div className="relative m-3 mb-0 aspect-video overflow-hidden rounded-[13px] bg-linear-to-br from-blue-500/25 to-violet-500/15">
          {article.image && !imageFailed ? (
            <Image
              src={article.image}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 450px"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <FaLinkedin size={56} aria-hidden="true" className="absolute inset-0 m-auto text-blue-400" />
          )}
          {article.category && (
            <span className="site-badge absolute left-3 top-3 px-3 py-1 text-xs font-medium">
              {article.category}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
            {article.title}
          </h3>
          {article.publishedDate && (
            <time dateTime={article.publishedDate} className="mt-3 flex items-center gap-2 text-sm text-muted">
              <CalendarDays size={16} aria-hidden="true" />
              {article.publishedDate}
            </time>
          )}
          {article.description && (
            <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-secondary sm:text-[15px]">
              {article.description}
            </p>
          )}
          <div className="mt-auto pt-5">
            <span className={buttonClassName("outline", "sm", "gap-2")}>
              <FaLinkedin size={18} aria-hidden="true" />
              {article.articleUrl ? "Read on LinkedIn" : "Preview"}
              {article.articleUrl && <ExternalLink size={16} aria-hidden="true" />}
            </span>
          </div>
        </div>
      </a>
    </Card>
  );
}
