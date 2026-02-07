import type { Metadata } from "next";
import { getPostsByTag, getPostExcerpt } from "@/lib/notion";
import PostCard from "@/components/PostCard";
import { MatchesIllustration } from "@/components/illustrations";

export const metadata: Metadata = {
  title: "Match Reports & Analysis",
  description:
    "In-depth match reports and analysis from professional foosball leagues, national championships, and international tournaments. Set-by-set breakdowns of the biggest games.",
};

export const revalidate = 60;

export default async function MatchesPage() {
  const posts = await getPostsByTag("Match Report");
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
              Competition &amp; Analysis
            </span>
            <h1>Match Reports &amp; Analysis</h1>
            <p>
              Every competitive match tells a story — of momentum swings,
              clutch shots under pressure, and tactical adjustments that turn
              a set on its head. Our match reports deliver set-by-set
              breakdowns from the Pro Tafelvoetbal League, national
              championships, ITSF World Series events, and regional
              tournaments. We go beyond the final score to analyze the
              decisions that shaped the outcome.
            </p>
          </div>
          <MatchesIllustration />
        </div>
      </section>

      <div className="container container--wide">
        <section className="featured-section">
          <p className="post-count">
            {posts.length} {posts.length === 1 ? "report" : "reports"}
          </p>

          {posts.length === 0 ? (
            <p className="empty-state">
              No match reports yet. Check back soon!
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
