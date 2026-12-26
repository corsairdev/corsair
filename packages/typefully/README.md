# @corsair-dev/typefully

Write, schedule and publish posts and threads to X, LinkedIn, Threads, Bluesky, Mastodon and Substack Notes from Typefully drafts, and manage social sets, tags, media uploads, the posting queue, draft comments and engagements through the Typefully API v2.

## Install

```bash
pnpm add @corsair-dev/typefully
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `comments.add` | `typefully.api.comments.add` | `write` | Adds a comment to an existing comment thread on a draft and returns the whole thread. Needs WRITE access to the social set. |
| `comments.createThread` | `typefully.api.comments.createThread` | `write` | Create a new comment thread on a draft. A comment thread is the anchored discussion container; comments are the messages inside the thread. For post platforms (`x`, `linkedin`, `mastodon`, `threads`, `bluesky`, `substack`), provide `post_index` and anchor to a substring of that post's visible text using `selected_text`. Use `occurrence` to disambiguate when the same substring appears more than once; omit it to anchor on the first match. |
| `comments.delete` | `typefully.api.comments.delete` | `destructive` | Deletes a comment from a comment thread. If `comment_id` identifies the *root* (oldest) comment, the entire thread is deleted and the corresponding comment markers are removed from the text. Required permission: Authorship of the comment or WRITE access on the social set. |
| `comments.deleteThread` | `typefully.api.comments.deleteThread` | `destructive` | Deletes a comment thread with all its comments and removes its markers from the draft's text. Needs authorship of the thread or WRITE access to the social set. |
| `comments.listThreads` | `typefully.api.comments.listThreads` | `read` | Retrieve comment threads attached to a draft, ordered by creation time. Each thread includes the original `selected_text` snapshot and the full ordered list of comments. By default this endpoint returns only unresolved threads (`status=unresolved`). Use `status=resolved` to list resolved threads or `status=all` to list both unresolved and resolved threads. |
| `comments.resolveThread` | `typefully.api.comments.resolveThread` | `write` | Resolves a comment thread on a draft and removes its markers from the draft's text. Needs authorship of the thread or WRITE access to the social set. |
| `comments.update` | `typefully.api.comments.update` | `destructive` | Changes the plain text of one of your comments and returns the whole thread. Only the comment's author can edit it. |
| `drafts.create` | `typefully.api.drafts.create` | `destructive` | Creates a draft for one or more platforms (X, LinkedIn, Mastodon, Threads, Bluesky, Substack Notes, or an X Article on its own). Without `publish_at` or `plan_at` it stays a draft; `plan_at` dates it without publishing; `publish_at` schedules it or, with "now", publishes it at once. `share: true` makes a public share URL. The account's Auto-Retweet, Auto-Plug and Natural Posting Time settings apply. Scheduling and publishing need PUBLISH access. |
| `drafts.delete` | `typefully.api.drafts.delete` | `destructive` | Deletes a draft in any status (draft, error, scheduled, published, publishing); deleting a scheduled draft cancels its post. Needs WRITE access to the social set. |
| `drafts.get` | `typefully.api.drafts.get` | `read` | Returns a draft with its content for every platform, status and dates. If it has comment threads, `posts[*].text` (and an X Article's `content_markdown`) carries Typefully's comment-thread markers: keep them exactly when sending the text back with drafts.update, or pass `exclude_comment_markers=true` for display only. |
| `drafts.list` | `typefully.api.drafts.list` | `read` | Lists a social set's drafts, most recently edited first, filtered by `status` or `tag`. Statuses: 'draft' (saved), 'planned' (dated, never auto-publishes until confirmed), 'scheduled' (auto-publishes at its `scheduled_date`), 'publishing', 'published' and 'error' (publishing failed). One page per call: pass `limit` (up to 50, default 10) and `offset`, and fetch again with the next offset while the response's `next` is not null. |
| `drafts.update` | `typefully.api.drafts.update` | `destructive` | Updates a draft: only the fields sent change. `plan_at` plans it or turns a scheduled draft back into a plan, `publish_at` schedules it or, with "now", publishes it at once, and an explicit null clears the date. Text must keep the comment-thread markers from drafts.get (409 COMMENTS_MARKER_MISMATCH otherwise) unless `force_overwrite_comments` resolves those threads. Scheduled drafts, scheduling and publishing need PUBLISH access. |
| `engagements.create` | `typefully.api.engagements.create` | `destructive` | Makes another unpublished draft (`engagement_draft_id`, in any social set you can publish to) publish `offset_seconds` after this one (`draft_id`, the parent) and quote its post (`engagement_kind: quote`). If this draft already published, the engagement is scheduled for now plus the offset. Needs PUBLISH access to the engagement draft's social set. |
| `engagements.detach` | `typefully.api.engagements.detach` | `destructive` | Detaches an engagement so it no longer publishes after this draft. The engagement draft is kept: planned at its date if that is in the future, otherwise undated. |
| `engagements.getParent` | `typefully.api.engagements.getParent` | `read` | Returns the draft this engagement publishes after, with its first post per platform, even without access to the parent's social set. |
| `engagements.list` | `typefully.api.engagements.list` | `read` | Lists a draft's engagements: the drafts, in any social set, that publish a set time after this one and quote its post. |
| `engagements.update` | `typefully.api.engagements.update` | `destructive` | Changes how long after this draft an engagement publishes (`offset_seconds`). Refused once this draft has published. Needs PUBLISH access to the engagement draft's social set. |
| `linkedin.resolveOrganization` | `typefully.api.linkedin.resolveOrganization` | `read` | Resolves a LinkedIn company or school page URL into the organization's name and URN, to mention it in a LinkedIn post as `@[Company Name](urn:li:organization:123456)`. It resolves one URL; it is not a search. |
| `media.createUpload` | `typefully.api.media.createUpload` | `write` | Starts a media upload (jpg, jpeg, png, webp, gif, mp4, mov or pdf) and returns a `media_id` and a presigned `upload_url`. PUT the raw file bytes to that URL with no other headers (any header breaks the signature, 403 SignatureDoesNotMatch) within an hour, poll media.get until it is ready, then use the `media_id` in a draft. |
| `media.get` | `typefully.api.media.get` | `read` | Returns an uploaded file's processing status. Poll it after the upload until the file is ready to use in drafts; media whose file never arrives within the upload URL's hour becomes 'failed'. |
| `media.update` | `typefully.api.media.update` | `write` | Sets or clears an uploaded file's `alt_text`. Alt text is copied into a draft when the media is attached, so set it before using the media; for media already in a draft, update it here and send the draft's content again with drafts.update. |
| `queue.get` | `typefully.api.queue.get` | `read` | Returns the queue's slots between `start_date` and `end_date` (inclusive, in the social set's timezone, at most 62 days) with the scheduled and planned drafts in them. 'scheduled' drafts auto-publish at their date; 'planned' ones don't until confirmed. |
| `queue.getSchedule` | `typefully.api.queue.getSchedule` | `read` | Returns a social set's queue schedule: the weekly posting slots (day, hour and minute rules) that `next-free-slot` uses. The schedule is created with defaults on first read. |
| `queue.replaceSchedule` | `typefully.api.queue.replaceSchedule` | `destructive` | Replaces all of a social set's queue slot rules at once (`h` 0-23, `m` 0-59, `days` mon-sun, no duplicate day and time); `rules=[]` empties the schedule. Needs ADMIN access to the social set. |
| `socialSets.get` | `typefully.api.socialSets.get` | `read` | Retrieve detailed information about a social set, including every configured social media platform (X, LinkedIn, Mastodon, Threads, Bluesky) with account details and profile information. Required permission: READ access to the social set. |
| `socialSets.list` | `typefully.api.socialSets.list` | `read` | Lists the social sets (accounts) you can access, one page per call: the ones you own and the ones of teams you belong to. Pass `limit` (up to 50, default 10) and `offset`, and fetch again with the next offset while the response's `next` is not null. |
| `tags.create` | `typefully.api.tags.create` | `write` | Create a new tag for a social set. The slug is automatically generated from the tag name, which must be unique per social set. Required permission: WRITE access to the social set. |
| `tags.list` | `typefully.api.tags.list` | `read` | Lists a social set's tags, ordered by slug, one page per call. Pass `limit` (up to 50, default 10) and `offset`, and fetch again with the next offset while the response's `next` is not null. Required permission: READ access to the social set. |
| `user.get` | `typefully.api.user.get` | `read` | Returns the Typefully user the API key belongs to: id, name, email, sign-up date and the key's label. |

## Auth

Auth: an API key (`api_key`, the default) or a sign-in with Typefully through Corsair Hub (`managed`). Set `authType` on the plugin factory to pick one. A connection uses one of the two, never both.

## Webhooks

Handles 7 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/typefully

## License

Apache-2.0
