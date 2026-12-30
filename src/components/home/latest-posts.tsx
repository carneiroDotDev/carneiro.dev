import { formatDate, getBlogPosts } from "@/app/blog/utils";
import Link from "next/link";
import React from "react";

export default function LatestPosts() {
  const latestPosts = getBlogPosts();
  return (
    <>
      <h1 className="inline-block font-bold font-title tracking-tight text-4xl md:text-5xl mb-2 md:mb-4 text-gray-900 dark:text-gray-100">
        {"What I'm playing with:"}
      </h1>
      {latestPosts
        .sort((a, b) => {
          if (
            new Date(a.metaData.publishedAt) > new Date(b.metaData.publishedAt)
          ) {
            return -1;
          }
          return 1;
        })
        .map((post) => {
          const formattedDate = formatDate(post.metaData.publishedAt);
          return (
            <article key={post.slug} className="text-wrap max-w-md my-6 group">
              <Link href={`/blog/${post.metaData.category}/${post.slug}`}>
                <div className="bg-card text-card-foreground rounded-lg border border-border p-6 hover:border-foreground/25 hover:shadow-sm transition-[border-color,box-shadow] duration-200">
                  <h2 className="font-semibold py-2 mb-3 text-xl leading-7 text-foreground group-hover:underline underline-offset-4 decoration-foreground/40">
                    {post.metaData.title}
                  </h2>
                  <p className="text-md leading-7 my-4 text-muted-foreground font-normal">
                    {post.metaData.summary}
                  </p>
                  <p className="text-sm font-mono tabular-nums text-muted-foreground mt-4">
                    {formattedDate}
                  </p>
                </div>
              </Link>
            </article>
          );
        })}
    </>
  );
}
