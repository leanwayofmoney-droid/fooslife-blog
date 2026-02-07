import { Client } from "@notionhq/client";
import {
  PageObjectResponse,
  BlockObjectResponse,
} from "@notionhq/client/build/src/api-endpoints";

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const databaseId = process.env.NOTION_DATABASE_ID!;

export interface Post {
  id: string;
  title: string;
  slug: string;
  publishedDate: string;
  tags: string[];
  status: string;
  coverImage: string | null;
}

function extractPost(page: PageObjectResponse): Post {
  const props = page.properties;

  const title =
    props.Naam?.type === "title"
      ? props.Naam.title.map((t) => t.plain_text).join("")
      : "";

  const slug =
    props.Slug?.type === "rich_text"
      ? props.Slug.rich_text.map((t) => t.plain_text).join("")
      : "";

  const publishedDate =
    props["Published Date"]?.type === "date"
      ? (props["Published Date"].date?.start ?? "")
      : "";

  const tags =
    props.Tags?.type === "multi_select"
      ? props.Tags.multi_select.map((t) => t.name)
      : [];

  const status =
    props.status?.type === "select" ? (props.status.select?.name ?? "") : "";

  let coverImage: string | null = null;
  if (page.cover) {
    if (page.cover.type === "external") {
      coverImage = page.cover.external.url;
    } else if (page.cover.type === "file") {
      coverImage = page.cover.file.url;
    }
  }

  return {
    id: page.id,
    title,
    slug,
    publishedDate,
    tags,
    status,
    coverImage,
  };
}

export async function getPublishedPosts(): Promise<Post[]> {
  const response = await notion.databases.query({
    database_id: databaseId,
    filter: {
      property: "status",
      select: {
        equals: "Ready",
      },
    },
    sorts: [
      {
        property: "Published Date",
        direction: "descending",
      },
    ],
  });

  return response.results
    .filter((page): page is PageObjectResponse => "properties" in page)
    .map(extractPost);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const response = await notion.databases.query({
    database_id: databaseId,
    filter: {
      and: [
        {
          property: "Slug",
          rich_text: {
            equals: slug,
          },
        },
        {
          property: "status",
          select: {
            equals: "Ready",
          },
        },
      ],
    },
  });

  const page = response.results[0];
  if (!page || !("properties" in page)) return null;

  return extractPost(page as PageObjectResponse);
}

export async function getPostBlocks(
  pageId: string
): Promise<BlockObjectResponse[]> {
  const blocks: BlockObjectResponse[] = [];
  let cursor: string | undefined;

  do {
    const response = await notion.blocks.children.list({
      block_id: pageId,
      start_cursor: cursor,
      page_size: 100,
    });

    blocks.push(
      ...response.results.filter(
        (block): block is BlockObjectResponse => "type" in block
      )
    );

    cursor = response.has_more ? response.next_cursor ?? undefined : undefined;
  } while (cursor);

  return blocks;
}

export async function getPostsByTag(tag: string): Promise<Post[]> {
  try {
    const response = await notion.databases.query({
      database_id: databaseId,
      filter: {
        and: [
          {
            property: "status",
            select: { equals: "Ready" },
          },
          {
            property: "Tags",
            multi_select: { contains: tag },
          },
        ],
      },
      sorts: [
        {
          property: "Published Date",
          direction: "descending",
        },
      ],
    });

    return response.results
      .filter((page): page is PageObjectResponse => "properties" in page)
      .map(extractPost);
  } catch {
    // Fallback to client-side filtering if Tags property is not available
    const posts = await getPublishedPosts();
    return posts.filter((post) =>
      post.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
    );
  }
}

export async function getPostExcerpt(pageId: string): Promise<string> {
  const response = await notion.blocks.children.list({
    block_id: pageId,
    page_size: 10,
  });

  for (const block of response.results) {
    if (!("type" in block)) continue;
    if (block.type === "paragraph" && block.paragraph.rich_text.length > 0) {
      const text = block.paragraph.rich_text
        .map((t) => t.plain_text)
        .join("");
      if (text.trim().length > 0) {
        return text.length > 160 ? text.slice(0, 157) + "..." : text;
      }
    }
  }

  return "";
}
