import Link from "next/link";
import Image from "next/image";
import { Post } from "@/lib/notion";

interface PostCardProps {
  post: Post;
  excerpt?: string;
  variant?: "featured" | "archive";
}

function getTagClass(tag: string): string {
  const lower = tag.toLowerCase();
  if (lower === "tactics" || lower === "strategy") return "tag--tactics";
  if (lower === "match report" || lower === "competition") return "tag--match";
  if (lower === "gear" || lower === "equipment") return "tag--gear";
  if (lower === "culture" || lower === "community") return "tag--culture";
  return "";
}

function getCardAccent(tags: string[]): string {
  for (const tag of tags) {
    const lower = tag.toLowerCase();
    if (lower === "tactics" || lower === "strategy") return "post-card--tactics";
    if (lower === "match report" || lower === "competition") return "post-card--match";
    if (lower === "gear" || lower === "equipment") return "post-card--gear";
    if (lower === "culture" || lower === "community") return "post-card--culture";
  }
  return "";
}

export default function PostCard({
  post,
  excerpt,
  variant = "archive",
}: PostCardProps) {
  return (
    <article className={`post-card post-card--${variant} ${getCardAccent(post.tags)}`}>
      <Link href={`/blog/${post.slug}`}>
        <div className="post-card__image">
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
            />
          ) : (
            <div className="post-card__placeholder" />
          )}
        </div>
        <div className="post-card__body">
          <h2>{post.title}</h2>
          {post.publishedDate && (
            <time dateTime={post.publishedDate}>
              {new Date(post.publishedDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          )}
          {post.tags.length > 0 && (
            <div className="tags">
              {post.tags.map((tag) => (
                <span key={tag} className={`tag ${getTagClass(tag)}`}>
                  {tag}
                </span>
              ))}
            </div>
          )}
          {excerpt && <p className="post-card__excerpt">{excerpt}</p>}
          <span className="post-card__read-more">Read more &rarr;</span>
        </div>
      </Link>
    </article>
  );
}
