import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts } from "@/lib/notion";
import PostCard from "@/components/PostCard";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "All FoosLife articles — foosball tactics, match reports, gear reviews, and table football culture.",
};

export default async function BlogArchivePage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const allPosts = await getPublishedPosts();

  // Collect all unique tags
  const allTags = Array.from(
    new Set(allPosts.flatMap((p) => p.tags))
  ).sort();

  // Filter by tag if provided
  const posts = tag
    ? allPosts.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
      )
    : allPosts;

  return (
    <div className="container container--wide">
      <section className="page-header">
        <h1>Blog</h1>
        <p>All our foosball articles, tips, and stories.</p>
      </section>

      {/* Tag filter bar */}
      {allTags.length > 0 && (
        <div className="tag-filter">
          <Link
            href="/blog"
            className={!tag ? "active" : ""}
          >
            All
          </Link>
          {allTags.map((t) => (
            <Link
              key={t}
              href={`/blog?tag=${encodeURIComponent(t)}`}
              className={tag?.toLowerCase() === t.toLowerCase() ? "active" : ""}
            >
              {t}
            </Link>
          ))}
        </div>
      )}

      <p className="post-count">
        {posts.length} {posts.length === 1 ? "article" : "articles"}
        {tag ? ` tagged "${tag}"` : ""}
      </p>

      {posts.length === 0 ? (
        <p className="empty-state">No posts found.</p>
      ) : (
        <div className="posts-grid" style={{ marginBottom: "3rem" }}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} variant="archive" />
          ))}
        </div>
      )}
    </div>
  );
}
