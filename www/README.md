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
- `shell`: the header, the menus, the row of tabs, the footer and the frame of a page.
- `kit`: small parts that pages are made of. Look here before you write a new one.
- `drawing`: the pen drawings, and the brush that colours them.
- `home`, `pricing`, `products`, `integrations`, `use-cases`, `developers` and so on: what only those pages use.

The numbers of the plans are in `src/lib/plans.ts`, and nowhere else.

Look at a change to the styles in a production build too, because the dev server loads stylesheets in another order. `pnpm build && pnpm check:styles` reads the size of the headings and texts in Chrome, on a desktop and on a phone.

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
