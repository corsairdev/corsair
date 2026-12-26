# Corsair Website

https://www.corsair.dev

Landing page heavily inspired by twenty.com. Blog posts live in the site's own database.

## Setup

```bash
cp .env.example .env
pnpm install
pnpm dev
```

## Blog

Posts are rows in `blog_post`, their images rows in `blog_image` (`src/db/blog-schema.ts`). There is no pull request and no deploy for a post: it is live a few seconds after it is published.

The Corsair team has two ways to write, with the same three steps, for a new post and for one that is live:

| | In the browser: the Blog tab of the team's GTM app | In a terminal: the team's `blog` command |
| --- | --- | --- |
| Start | **New post**, a post in the list, or **Open a Markdown file** | `blog get <post>`, or a new `.md` file |
| 1. Draft | **Save draft** | `blog push post.md` |
| 2. Look | **Preview** | the link that `blog push` prints |
| 3. Live | **Publish** | `blog publish post.md` |

`blog` is one of the team's own tools and is not in this repo. It only sends the file and its pictures to the API below, and `blog help` explains it.

A draft of a live post waits next to it (`draft`). Readers see the old text until it is published. A preview link works for an hour, for anyone who has it.

### The file

```markdown
---
description: One or two sentences, at most 300 characters.
metaTitle: Oura MCP for Claude
metaDescription: About 155 characters.
keywords: [oura mcp, oura claude]
coverImage: ./cover.png
shareImage: ./share.png # 1200 x 630, coverImage is used without one
faqs:
  - question: Is it free?
    answer: Yes.
---
# How to connect Oura to Claude

The first paragraph.

## A heading

![What the picture shows](./setup.png "An optional caption")
```

A post needs a `description`, a title and some text. The rest can be left out. The file's name is the post's address, unless it has a `slug`. All fields are in `postInput` (`src/lib/blog-publish.ts`).

A post can hold H2 and H3 headings, paragraphs, lists, quotes, links, code blocks (```` ```toml title="config.toml" ````), tables and images; anything else is refused with a message that names it.

`updatedAt` is the "Updated" date that readers and search engines see. An edit keeps it, unless you tick the box in the browser or add `--updated` in the terminal.

If someone else changed the post in the meantime, the save is refused, so nobody's text is lost. A trigger keeps the old text in `blog_post_version` on every change, a draft that was replaced or removed too, and refuses to delete a published post or change its slug. **History** in the browser puts an old text back.

### The API

Both ways use `src/app/api/blog`, with `BLOG_PUBLISH_TOKEN` as a bearer token. An edit made straight in the database shows on the site within a day.
