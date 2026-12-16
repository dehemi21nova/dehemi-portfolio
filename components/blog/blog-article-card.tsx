"use client";

import Image from "next/image";
import { CalendarDays, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { BlogArticle } from "@/data/blog";
import { buttonClassName } from "@/components/ui/button";
import { motionEaseStandard, motionTiming, motionViewport } from "@/components/ui/motion";

interface BlogArticleCardProps {
  article: BlogArticle;
  index: number;
}

export function BlogArticleCard({ article, index }: BlogArticleCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion !== false;
  const [imageFailed, setImageFailed] = useState(false);
  const articleUrl = article.articleUrl.trim();
  const parsedDate = Date.parse(article.publishedDate);
  const publishedDate = Number.isNaN(parsedDate)
    ? article.publishedDate
    : new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(
        new Date(parsedDate),
      );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={motionViewport}
      transition={{
        duration: reduceMotion ? 0 : motionTiming.entry,
        delay: reduceMotion ? 0 : index * 0.08,
        ease: motionEaseStandard,
      }}
      className="ui-card ui-card--interactive group flex h-full flex-col overflow-hidden p-0 motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="relative m-3 mb-0 aspect-video overflow-hidden rounded-[13px] bg-[var(--site-bg)]">
        {!imageFailed ? (
          <Image
            src={article.image}
            alt={`${article.title} article cover`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 450px"
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div
            role="img"
            aria-label={`${article.title} cover image unavailable`}
            className="flex h-full items-center justify-center px-6 text-center text-sm text-muted"
          >
            Article cover image unavailable
          </div>
        )}
        <span className="site-badge absolute left-3 top-3 px-3 py-1 text-xs font-medium">
          {article.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
          {article.title}
        </h3>

        <p className="mt-3 flex items-center gap-2 text-sm text-muted">
          <CalendarDays size={16} aria-hidden="true" />
          <time dateTime={article.publishedDate}>{publishedDate}</time>
        </p>

        <p className="mt-4 line-clamp-3 flex-1 text-sm leading-relaxed text-secondary sm:text-[15px]">
          {article.description}
        </p>

        {articleUrl ? (
          <a
            href={articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClassName("outline", "sm", "mt-5 w-fit motion-reduce:transition-none")}
          >
            View Article
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        ) : (
          <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--site-border-card)] px-4 py-2.5 text-sm font-medium text-muted">
            Add LinkedIn article URL
          </span>
        )}
      </div>
    </motion.article>
  );
}
