# @corsair-dev/rizamo

Rizamo plugin for Corsair: publish, schedule and measure social media posts, with signed webhooks when they go out or fail.

## Install

```bash
pnpm add @corsair-dev/rizamo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.getTiktokCreatorInfo` | `rizamo.api.accounts.getTiktokCreatorInfo` | `read` | Read what a TikTok account allows. TikTok wants the person to choose who sees the post and whether to allow comments, Duet and Stitch before every post. |
| `accounts.list` | `rizamo.api.accounts.list` | `read` | List the connected social accounts, with the network, status and post formats of each. |
| `accounts.listDiscordChannels` | `rizamo.api.accounts.listDiscordChannels` | `read` | List a Discord account's channels and whether a post can go to each. A Discord post names one in `options.discord.channelId`. |
| `analytics.getOverview` | `rizamo.api.analytics.getOverview` | `read` | Read views, reach, engagements and followers for a period against the one before, by day and by network, with the top posts. |
| `analytics.listPosts` | `rizamo.api.analytics.listPosts` | `read` | List how each post of a period did, sorted by views, reach, engagements, engagement rate or date. |
| `media.create` | `rizamo.api.media.create` | `write` | Add an image, video or PDF to put on a post, from a public link or as an upload. Files no post uses are deleted after 7 days. |
| `media.get` | `rizamo.api.media.get` | `read` | Read a file and whether it is ready to go on a post. |
| `posts.create` | `rizamo.api.posts.create` | `destructive` | Create a post for one or more accounts: a draft, or scheduled for a time or the next free time in the queue. A scheduled post publishes on its own. An X post is paid from the prepaid balance. |
| `posts.delete` | `rizamo.api.posts.delete` | `destructive` | Delete a post, and take it off the networks that allow it. Rizamo keeps its copy for 30 days, but what left a network does not come back. |
| `posts.get` | `rizamo.api.posts.get` | `read` | Read a post with the status, link and error of each account it goes to. |
| `posts.list` | `rizamo.api.posts.list` | `read` | List posts by status, profile, account, time or text, a page at a time. |
| `posts.publish` | `rizamo.api.posts.publish` | `destructive` | Publish a post now, to every account where it is not live yet. Networks work in the background: follow it with `posts.get`. |
| `posts.update` | `rizamo.api.posts.update` | `destructive` | Change a post, schedule a draft or move a scheduled post back to draft. With `applyToPublished` it also edits posts already live. |
| `posts.validate` | `rizamo.api.posts.validate` | `read` | Check a post against the rules of every network it goes to, without creating it. |
| `profiles.getQueue` | `rizamo.api.profiles.getQueue` | `read` | Read a profile's weekly posting times, its next free ones and the posts already queued. |
| `profiles.list` | `rizamo.api.profiles.list` | `read` | List the profiles: one per brand or client, each with its own accounts, queue and time zone. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/rizamo

## License

Apache-2.0
