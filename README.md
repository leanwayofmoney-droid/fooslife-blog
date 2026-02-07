# Notion Blog

A blog built with Next.js using Notion as a CMS, deployable to Vercel.

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ installed
- A [Notion](https://notion.so) account
- A [Vercel](https://vercel.com) account (for deployment)

## Notion Setup

### 1. Create a Notion Integration

1. Go to [https://www.notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Click **"New integration"**
3. Name it (e.g., "Blog CMS") and select your workspace
4. Copy the **Internal Integration Secret** — this is your `NOTION_API_KEY`

### 2. Create a Notion Database

Create a new **full-page database** in Notion with these properties:

| Property         | Type         | Values                |
| ---------------- | ------------ | --------------------- |
| Title            | Title        | (default)             |
| Status           | Select       | `Draft`, `Ready`      |
| Published Date   | Date         | —                     |
| Slug             | Text         | URL-friendly string   |
| Tags             | Multi-select | Any tags you want     |

### 3. Connect the Integration

1. Open your database page in Notion
2. Click the **"..."** menu in the top-right
3. Go to **"Connections"** → **"Connect to"** → select your integration

### 4. Get the Database ID

Open the database as a full page. The URL looks like:

```
https://www.notion.so/your-workspace/DATABASE_ID?v=...
```

Copy the `DATABASE_ID` part (32-character hex string).

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` and fill in your values:

```
NOTION_API_KEY=secret_xxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your blog.

## Writing Posts

1. Add a new entry to your Notion database
2. Fill in the **Title**, **Slug** (e.g., `my-first-post`), **Published Date**, and **Tags**
3. Write your content in the page body using Notion's editor
4. Set **Status** to `Ready` when you want to publish
5. The blog will pick up the new post within 60 seconds (ISR revalidation)

Posts with status `Draft` will **not** appear on the blog.

## Supported Notion Blocks

- Paragraphs, headings (H1, H2, H3)
- Bulleted and numbered lists
- To-do items
- Code blocks
- Images (uploaded and external)
- Quotes and callouts
- Dividers
- Bookmarks and videos
- Toggle blocks
- Rich text formatting (bold, italic, strikethrough, underline, code, links, colors)

## Deploy to Vercel

### Via GitHub

1. Push this project to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Add environment variables:
   - `NOTION_API_KEY` — your Notion integration secret
   - `NOTION_DATABASE_ID` — your database ID
5. Click **Deploy**

### Via Vercel CLI

```bash
npm i -g vercel
vercel
```

Set the environment variables in the Vercel dashboard after deploying.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with header/footer
│   ├── page.tsx            # Homepage — lists all published posts
│   ├── globals.css         # Global styles (light/dark theme)
│   └── blog/
│       └── [slug]/
│           └── page.tsx    # Individual blog post page
├── components/
│   ├── PostCard.tsx        # Post preview card for the homepage
│   └── NotionBlocks.tsx    # Renders Notion blocks as React components
└── lib/
    └── notion.ts           # Notion API client and data fetching
```
