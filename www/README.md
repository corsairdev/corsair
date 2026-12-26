# Corsair Website

https://www.corsair.dev

Blog posts live in the site's own database.

## Setup

```bash
cp .env.example .env
pnpm install
pnpm dev
```

## Where things are

The parts of the site are in `src/components/site`, one folder for each area:

- `styles`: the tokens and the styles every page shares. `styles/index.css` joins them into one stylesheet, in one order. A page's own stylesheet comes after them.
- `shell`: the header, the menus, the URL card, the footer and the frame of a page.
- `kit`: small parts that pages are made of. Look here before you write a new one.
- `drawing`: the pen drawings, and the brush that colours them.
- `home`, `pricing`, `products`, `integrations`, `use-cases`, `developers` and so on: what only those pages use.

The numbers of the plans are in `src/lib/plans.ts`, and nowhere else.

Look at a change to the styles in a production build too, because the dev server loads stylesheets in another order. `pnpm build && pnpm check:styles` reads the size of 48 headings and texts in Chrome, on a desktop and on a phone.

## Blog

Posts are rows in `blog_post`, their images rows in `blog_image` (`src/db/blog-schema.ts`). A trigger keeps the old row in `blog_post_version` on every change, and refuses to delete a published post or change its slug.

The Corsair team writes, changes and publishes posts in the browser, in the Blog tab of the team's GTM app. It needs no token and no copy of this repo, and shows the last 50 earlier texts of a post with a button to put one back. The steps below do the same from a terminal, for an agent or a script.

### Set up once

1. Install Node 22 and pnpm 10.
2. Get the code:

   ```bash
   git clone https://github.com/corsairdev/corsair.git
   cd corsair && pnpm install && cd www
   ```

3. Ask a maintainer for the publish token. Don't put it in a file in this repo or in a chat.

Then, in each new terminal, run this in `www/`, paste the token and press Enter. It isn't shown, and stays out of your shell history:

```bash
read -rs BLOG_PUBLISH_TOKEN && export BLOG_PUBLISH_TOKEN
```

### Publish a post

1. Write it in Markdown, with its images next to it, in a folder outside the repo:

```markdown
---
slug: oura-mcp
title: How to connect Oura to Claude
description: One or two sentences, at most 300 characters.
metaTitle: Oura MCP for Claude
metaDescription: About 155 characters.
keywords: [oura mcp, oura claude]
shareImage: ./share.png # 1200 x 630, coverImage is used without one
faqs:
  - question: Is it free?
    answer: Yes.
---

The first paragraph.

## A heading

![What the picture shows](./setup.png "An optional caption")
```

2. Put it live. This prints the address:

   ```bash
   pnpm blog:publish path/to/post.md
   ```

3. Open the address and check the cover, the images, the links and the questions.

The post is live a few seconds later. `status: draft` saves it without showing it: it has no address yet, and the Blog tab has a preview of it. To put a draft live, change that line to `status: published` and run `pnpm blog:update path/to/post.md`.

### Change a post

1. Get the post as it is now. The slug is the last part of its address, and this saves `oura-mcp.md`:

   ```bash
   pnpm blog:pull oura-mcp
   ```

2. Edit the file. Leave `version` and `slug` as they are.
3. Put the change live, then check the page:

   ```bash
   pnpm blog:update oura-mcp.md
   ```

`blog:publish` never replaces a post, and `blog:update` only changes the one it was pulled from. The `version` field at the top of the file says which post and which edit that is; both commands keep it up to date. If someone else changed the post in the meantime, the update is refused: move your file away and pull it again. `blog:pull` never overwrites a file.

`updatedAt` is the "Updated" date that readers and search engines see. A pulled post names its date, so a small fix leaves it as it is. After a real change to the text, delete that line, and the post is dated the moment you save it. A date can also be written there.

A post can hold H2 and H3 headings, paragraphs, lists, quotes, links, code blocks (```` ```toml title="config.toml" ````), tables and images; anything else is refused with a message that names it.

To undo a change, open the post's History in the Blog tab. With access to the database, this does the same. Another column, like `share_image` or `faqs`, goes in `SET` the same way:

```sql
UPDATE blog_post p SET title = v.title, description = v.description, body = v.body, updated_at = v.updated_at
FROM (
  SELECT (jsonb_populate_record(NULL::blog_post, post)).*
  FROM blog_post_version WHERE id = 123
) v
WHERE p.slug = v.slug;
```

The first version of each of the 105 posts that came from Sanity is its original Sanity record, kept for reference. This statement doesn't match it.

An edit made in the database shows on the site within a day. Update a published post to show it now.

`BLOG_PUBLISH_TOKEN` is set on the site too. `BLOG_SITE_URL` publishes to another address, such as a preview.

## Sanity (the blog's old home)

The site no longer reads Sanity. The Studio at `/studio` and the project stay until the move is proven, and are then removed.

### First-time Sanity setup

1. Create a project at [sanity.io/manage](https://www.sanity.io/manage)
2. Copy the **Project ID** into `.env` as `NEXT_PUBLIC_SANITY_PROJECT_ID`
3. Create an API token with **Editor** permissions at Project → API → Tokens
4. Add the token to `.env` as `SANITY_API_WRITE_TOKEN`
5. Add CORS origins in Project → API → CORS:
   - `http://localhost:3000`
   - `https://corsair.dev` (production)
6. Deploy the schema:
   ```bash
   pnpm sanity:schema
   ```
7. Migrate seed articles (optional):
   ```bash
   pnpm blog:migrate
   ```
8. Open Studio locally: [http://localhost:3000/studio](http://localhost:3000/studio)

### Inviting editors (e.g. SEO manager)

1. Go to [sanity.io/manage](https://www.sanity.io/manage) → your project → **Members**
2. Invite them with the **Editor** role
3. Share the Studio URL: `https://corsair.dev/studio`

### On-demand revalidation

When a post is published in Sanity, the site should refresh without a full redeploy.

1. Generate a secret and set `SANITY_REVALIDATE_SECRET` in `.env` and production
2. In Sanity Manage → API → Webhooks, create a webhook:
   - **URL:** `https://corsair.dev/api/revalidate`
   - **Dataset:** production
   - **Trigger on:** Create, Update, Delete
   - **Filter:** `_type == "post"`
   - **Secret:** same value as `SANITY_REVALIDATE_SECRET`

### Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start Next.js dev server |
| `pnpm sanity:schema` | Deploy schema types to Sanity |
| `pnpm sanity:deploy` | Deploy hosted Studio to `corsair-www.sanity.studio` |
| `pnpm blog:migrate` | Import markdown seed articles into Sanity |

### Content model

Posts use Portable Text (`body`) with:

- Headings (H2, H3), paragraphs, lists, blockquotes
- Links, bold, italic, inline code
- Inline images with alt text and optional captions

Seed markdown for migration lives in `scripts/seed-data/`.
