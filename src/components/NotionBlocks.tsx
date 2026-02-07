import { BlockObjectResponse } from "@notionhq/client/build/src/api-endpoints";
import Image from "next/image";

function RichText({ richText }: { richText: any[] }) {
  return (
    <>
      {richText.map((text: any, i: number) => {
        const {
          bold,
          italic,
          strikethrough,
          underline,
          code,
          color,
        } = text.annotations;

        let content = <>{text.plain_text}</>;

        if (code) content = <code>{content}</code>;
        if (bold) content = <strong>{content}</strong>;
        if (italic) content = <em>{content}</em>;
        if (strikethrough) content = <s>{content}</s>;
        if (underline) content = <u>{content}</u>;

        if (text.href) {
          content = (
            <a href={text.href} target="_blank" rel="noopener noreferrer">
              {content}
            </a>
          );
        }

        return (
          <span
            key={i}
            style={color !== "default" ? { color } : undefined}
          >
            {content}
          </span>
        );
      })}
    </>
  );
}

function NotionBlock({ block }: { block: BlockObjectResponse }) {
  const { type } = block;

  switch (type) {
    case "paragraph": {
      const { rich_text } = (block as any).paragraph;
      if (rich_text.length === 0) return <br />;
      return (
        <p>
          <RichText richText={rich_text} />
        </p>
      );
    }

    case "heading_1": {
      const { rich_text } = (block as any).heading_1;
      return (
        <h1>
          <RichText richText={rich_text} />
        </h1>
      );
    }

    case "heading_2": {
      const { rich_text } = (block as any).heading_2;
      return (
        <h2>
          <RichText richText={rich_text} />
        </h2>
      );
    }

    case "heading_3": {
      const { rich_text } = (block as any).heading_3;
      return (
        <h3>
          <RichText richText={rich_text} />
        </h3>
      );
    }

    case "bulleted_list_item": {
      const { rich_text } = (block as any).bulleted_list_item;
      return (
        <li>
          <RichText richText={rich_text} />
        </li>
      );
    }

    case "numbered_list_item": {
      const { rich_text } = (block as any).numbered_list_item;
      return (
        <li>
          <RichText richText={rich_text} />
        </li>
      );
    }

    case "to_do": {
      const { rich_text, checked } = (block as any).to_do;
      return (
        <div className="todo-item">
          <input type="checkbox" defaultChecked={checked} disabled />
          <RichText richText={rich_text} />
        </div>
      );
    }

    case "toggle": {
      const { rich_text } = (block as any).toggle;
      return (
        <details>
          <summary>
            <RichText richText={rich_text} />
          </summary>
        </details>
      );
    }

    case "code": {
      const { rich_text, language } = (block as any).code;
      return (
        <pre className="code-block" data-language={language}>
          <code>
            <RichText richText={rich_text} />
          </code>
        </pre>
      );
    }

    case "image": {
      const imageBlock = (block as any).image;
      const src =
        imageBlock.type === "external"
          ? imageBlock.external.url
          : imageBlock.file.url;
      const caption = imageBlock.caption?.length
        ? imageBlock.caption.map((c: any) => c.plain_text).join("")
        : "";
      return (
        <figure className="image-block">
          <Image
            src={src}
            alt={caption || "Blog image"}
            width={800}
            height={450}
            style={{ width: "100%", height: "auto" }}
          />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      );
    }

    case "quote": {
      const { rich_text } = (block as any).quote;
      return (
        <blockquote>
          <RichText richText={rich_text} />
        </blockquote>
      );
    }

    case "divider":
      return <hr />;

    case "callout": {
      const { rich_text, icon } = (block as any).callout;
      return (
        <div className="callout">
          {icon?.emoji && <span className="callout-icon">{icon.emoji}</span>}
          <div>
            <RichText richText={rich_text} />
          </div>
        </div>
      );
    }

    case "bookmark": {
      const { url } = (block as any).bookmark;
      return (
        <a href={url} target="_blank" rel="noopener noreferrer" className="bookmark">
          {url}
        </a>
      );
    }

    case "video": {
      const videoBlock = (block as any).video;
      const videoUrl =
        videoBlock.type === "external"
          ? videoBlock.external.url
          : videoBlock.file.url;
      return (
        <div className="video-block">
          <iframe
            src={videoUrl}
            allowFullScreen
            style={{ width: "100%", aspectRatio: "16/9", border: "none" }}
          />
        </div>
      );
    }

    default:
      return null;
  }
}

export default function NotionBlocks({
  blocks,
}: {
  blocks: BlockObjectResponse[];
}) {
  return (
    <div className="notion-content">
      {blocks.map((block) => (
        <NotionBlock key={block.id} block={block} />
      ))}
    </div>
  );
}
