import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  getPostBySlug,
  getPostBlocks,
  getPublishedPosts,
} from "@/lib/notion";
import NotionBlocks from "@/components/NotionBlocks";
import PostCard from "@/components/PostCard";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: `${post.title} — Professional foosball insights on FoosLife`,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const [blocks, allPosts] = await Promise.all([
    getPostBlocks(post.id),
    getPublishedPosts(),
  ]);

  // Find related posts: same tags, different post, max 3
  const related = allPosts
    .filter(
      (p) =>
        p.id !== post.id &&
        p.tags.some((t) => post.tags.includes(t))
    )
    .slice(0, 3);

  const primaryTag = post.tags[0];

  return (
    <article className="container blog-post">
      {/* Breadcrumbs */}
      <nav className="breadcrumbs">
        <Link href="/">Home</Link>
        <span className="separator">/</span>
        <Link href="/blog">Blog</Link>
        <span className="separator">/</span>
        <span>{post.title}</span>
      </nav>

      {post.coverImage && (
        <div className="post-cover">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(max-width: 720px) 100vw, 720px"
            priority
          />
        </div>
      )}

      <header className="post-header">
        {primaryTag && (
          <span className="post-category-badge">{primaryTag}</span>
        )}
        <h1>{post.title}</h1>
        <div className="post-meta">
          {post.publishedDate && (
            <time dateTime={post.publishedDate}>
              {new Date(post.publishedDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          )}
          {post.tags.length > 1 && (
            <div className="tags">
              {post.tags.slice(1).map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      <NotionBlocks blocks={blocks} />

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="related-posts">
          <h2>Related Articles</h2>
          <div className="posts-grid">
            {related.map((p) => (
              <PostCard key={p.id} post={p} variant="archive" />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
