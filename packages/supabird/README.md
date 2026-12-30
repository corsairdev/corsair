# @corsair-dev/supabird

Save drafts and schedule social media posts with SupaBird, and read scheduled, published and draft posts.

## Install

```bash
pnpm add @corsair-dev/supabird
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `supabird.api.account.get` | `read` | Check the connection: the SupaBird account behind the API key. |
| `drafts.create` | `supabird.api.drafts.create` | `write` | Save a draft. Nothing is published or scheduled. |
| `drafts.list` | `supabird.api.drafts.list` | `read` | List drafts that are not scheduled. |
| `drafts.schedule` | `supabird.api.drafts.schedule` | `destructive` | Schedule an existing draft to be published publicly, on the networks saved with it unless networks is given. A long call returns a job_id for jobs.get. |
| `jobs.get` | `supabird.api.jobs.get` | `read` | Check a job that a scheduling call returned. Jobs are kept for one hour. |
| `posts.get` | `supabird.api.posts.get` | `read` | Get one post with its status and its public URL on every network. |
| `posts.listPublished` | `supabird.api.posts.listPublished` | `read` | List published posts with their public URLs. |
| `posts.listScheduled` | `supabird.api.posts.listScheduled` | `read` | List posts waiting to be published. |
| `posts.schedule` | `supabird.api.posts.schedule` | `destructive` | Schedule a new post to be published publicly at a time or the next free slot. Use drafts.create unless the user asked to schedule. A long call returns a job_id for jobs.get. |
| `posts.unschedule` | `supabird.api.posts.unschedule` | `write` | Cancel a scheduled post. A post that has not gone out moves back to drafts; a scheduled repost is cancelled. |
| `socialSets.list` | `supabird.api.socialSets.list` | `read` | List social sets and the social accounts connected to each. |

## Auth

In SupaBird, open Profile > API & Apps and create an API key. API calls need a Pro or trial account.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/supabird

## License

Apache-2.0
