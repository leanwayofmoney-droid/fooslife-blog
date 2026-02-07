import Link from "next/link";
import {
  getPublishedPosts,
  getPostsByTag,
  getPostExcerpt,
} from "@/lib/notion";
import PostCard from "@/components/PostCard";
import { HeroIllustration } from "@/components/illustrations";

export const revalidate = 60;

export default async function HomePage() {
  const [allPosts, tacticsPosts, matchPosts] = await Promise.all([
    getPublishedPosts(),
    getPostsByTag("Tactics"),
    getPostsByTag("Match Report"),
  ]);

  const latestPosts = allPosts.slice(0, 3);
  const topTactics = tacticsPosts.slice(0, 3);
  const topMatches = matchPosts.slice(0, 3);

  const excerptIds = Array.from(
    new Set([
      ...latestPosts.map((p) => p.id),
      ...topTactics.map((p) => p.id),
      ...topMatches.map((p) => p.id),
    ])
  );

  const excerptEntries = await Promise.all(
    excerptIds.map(async (id) => [id, await getPostExcerpt(id)] as const)
  );
  const excerpts = Object.fromEntries(excerptEntries);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <h1>
              MASTER THE <span className="accent">TABLE</span>
            </h1>
            <p>
              Welcome to the home of competitive table football. We deliver
              professional-grade tactical breakdowns, live match analysis from
              top-tier leagues, and the strategy insights that separate
              recreational players from podium finishers. Whether you&apos;re
              drilling pull shots at your local club or studying 5-bar passing
              sequences for your next tournament — FoosLife is your edge.
            </p>
            <div className="hero-ctas">
              <Link href="/tactics" className="hero-cta hero-cta--primary">
                Explore Tactics
              </Link>
              <Link href="/matches" className="hero-cta hero-cta--secondary">
                Match Reports
              </Link>
            </div>
          </div>
          <HeroIllustration className="hero-illustration" />
        </div>
      </section>

      {/* Tactics Preview */}
      {topTactics.length > 0 && (
        <section className="home-section">
          <div className="home-section-inner">
            <span className="section-label">Strategy &amp; Technique</span>
            <h2 className="section-title">Latest Tactics</h2>
            <div className="posts-grid">
              {topTactics.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  excerpt={excerpts[post.id]}
                  variant="featured"
                />
              ))}
            </div>
            {tacticsPosts.length > 3 && (
              <div className="view-all">
                <Link href="/tactics" className="view-all-link">
                  All tactics articles &rarr;
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Matches Preview */}
      {topMatches.length > 0 && (
        <section className="home-section">
          <div className="home-section-inner">
            <span className="section-label">Competition &amp; Analysis</span>
            <h2 className="section-title">Recent Match Reports</h2>
            <div className="posts-grid">
              {topMatches.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  excerpt={excerpts[post.id]}
                  variant="featured"
                />
              ))}
            </div>
            {matchPosts.length > 3 && (
              <div className="view-all">
                <Link href="/matches" className="view-all-link">
                  All match reports &rarr;
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Latest Posts */}
      <section className="home-section">
        <div className="home-section-inner">
          <span className="section-label">Fresh off the table</span>
          <h2 className="section-title">Latest Posts</h2>

          {latestPosts.length === 0 ? (
            <p className="empty-state">No posts published yet.</p>
          ) : (
            <div className="posts-grid">
              {latestPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  excerpt={excerpts[post.id]}
                  variant="featured"
                />
              ))}
            </div>
          )}

          {allPosts.length > 3 && (
            <div className="view-all">
              <Link href="/blog" className="view-all-link">
                View all posts &rarr;
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
