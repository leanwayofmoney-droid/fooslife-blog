import type { Metadata } from "next";
import { getPostsByTag, getPostExcerpt } from "@/lib/notion";
import PostCard from "@/components/PostCard";
import { TacticsIllustration } from "@/components/illustrations";

export const metadata: Metadata = {
  title: "Tactics & Strategy",
  description:
    "Professional foosball tactics, shot breakdowns, 5-bar passing systems, defensive formations, and training drills from top-level competitive players.",
};

export const revalidate = 60;

export default async function TacticsPage() {
  const posts = await getPostsByTag("Tactics");
  const excerpts = await Promise.all(
    posts.map(async (post) => ({
      id: post.id,
      excerpt: await getPostExcerpt(post.id),
    }))
  );
  const excerptMap = Object.fromEntries(
    excerpts.map((e) => [e.id, e.excerpt])
  );

  return (
    <>
      <section className="category-header">
        <div className="category-header-inner">
          <div>
            <span className="section-label section-label--light">
              Strategy &amp; Technique
            </span>
            <h1>Tactics &amp; Strategy</h1>
            <p>
              The difference between a good player and a great one is
              understanding the &quot;why&quot; behind every shot. Our tactics
              library covers pull shot mechanics, push kick variations, 5-bar
              passing series, defensive lane coverage, goalie strategies, and
              advanced positional concepts used by ITSF-ranked professionals.
              Each article includes practice drills so you can take theory
              straight to the table.
            </p>
          </div>
          <TacticsIllustration />
        </div>
      </section>

      <div className="container container--wide">
        <section className="featured-section">
          <p className="post-count">
            {posts.length} {posts.length === 1 ? "article" : "articles"}
          </p>

          {posts.length === 0 ? (
            <p className="empty-state">
              No tactics articles yet. Check back soon!
            </p>
          ) : (
            <div className="posts-grid">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  excerpt={excerptMap[post.id]}
                  variant="featured"
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
