# @corsair-dev/getxapi

Read X posts and accounts and manage GetXAPI monitoring.

## Install

```bash
pnpm add @corsair-dev/getxapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `getxapi.api.account.get` | `read` | Get your GetXAPI account details, credit balance, and usage summary via API. Free endpoint, 30 requests/min. |
| `account.listPayments` | `getxapi.api.account.listPayments` | `read` | Get your GetXAPI payment and top-up history via API. Free endpoint, 30 requests/min. |
| `articles.get` | `getxapi.api.articles.get` | `read` | Get a public article by the ID of the post that wraps it. Vendor price: $0.001 per request. |
| `communities.get` | `getxapi.api.communities.get` | `read` | Get X community details (name, banner, members, rules, admins, topic). $0.001 per call. |
| `feedback.get` | `getxapi.api.feedback.get` | `read` | One report by id: its state (new, triaged, shipped, declined) and any note from us. Free, no credits used. |
| `feedback.list` | `getxapi.api.feedback.list` | `read` | Your account's reports, newest first, optionally filtered by state. Recovers an id you did not save. Free, no credits used. |
| `feedback.send` | `getxapi.api.feedback.send` | `destructive` | Open a report with GetXAPI: a bug, a missing capability, or an idea. Tied to your account so we can follow up. Free, no credits used, 10 calls/min across the feedback endpoints and 50 new reports a day. |
| `lists.listMembers` | `getxapi.api.lists.listMembers` | `read` | Get all members of a public Twitter/X list via API. $0.001 per call, ~20 users per call. GetXAPI list members endpoint documentation. |
| `monitors.create` | `getxapi.api.monitors.create` | `destructive` | Start watching an X account and deliver new posts to an existing monitoring webhook. Uses a paid Monitoring plan slot. |
| `monitors.delete` | `getxapi.api.monitors.delete` | `destructive` | Stop watching an account and free the plan slot it occupied. This is the only way to free a slot; pausing keeps it. The webhook is not deleted. **Rate limit:** 30 requests per minute. Shared across every API key on your account. |
| `monitors.getHealth` | `getxapi.api.monitors.getHealth` | `read` | Service status plus your active and paused monitor counts and pending, delivered and failed delivery counts for the last 24 hours. **Rate limit:** 60 requests per minute. Shared across every API key on your account. |
| `monitors.list` | `getxapi.api.monitors.list` | `read` | Return every monitor on your account, active and paused. Both states hold a plan slot. Includes requested_tier and effective_tier, plus a rolling 24-hour match count. **Rate limit:** 60 requests per minute. Shared across every API key on your account. |
| `monitors.update` | `getxapi.api.monitors.update` | `destructive` | Pause, resume, change detection tier, toggle replies, or repoint a monitor at a different webhook. Resuming re-baselines, so tweets posted while paused are not replayed. At least one changeable field is required. **Rate limit:** 30 requests per minute, or 20 requests per minute when `action` is `resume`. Shared across every API key on your account. |
| `posts.get` | `getxapi.api.posts.get` | `read` | Get a single tweet with full author, media, and engagement data via API. $0.001 per call. GetXAPI tweet detail endpoint with response examples. |
| `posts.getMany` | `getxapi.api.posts.getMany` | `destructive` | Look up to 100 tweets by ID in one API call. $0.002 per request. Ids that can't be returned are listed in not_found. |
| `posts.getThread` | `getxapi.api.posts.getThread` | `read` | Resolve a linear self-thread from any tweet in the thread. $0.005 per call. GetXAPI tweet thread endpoint documentation. |
| `posts.listReplies` | `getxapi.api.posts.listReplies` | `read` | Fetch all replies to a tweet via API. $0.001 per call, ~20 replies per call. GetXAPI tweet replies endpoint documentation. |
| `posts.listReposters` | `getxapi.api.posts.listReposters` | `read` | Fetch the list of users who reposted (retweeted) a given tweet. $0.001 per call, ~20 users per call. GetXAPI tweet retweeters endpoint. |
| `posts.search` | `getxapi.api.posts.search` | `read` | Search tweets with advanced operators using GetXAPI. $0.001 per call, ~20 tweets per call — just $0.05 per 1,000 tweets. Twitter API search endpoint with code examples. |
| `posts.searchSuccessful` | `getxapi.api.posts.searchSuccessful` | `read` | Search posts using the alternative search transport. The vendor charges $0.0015 per successful call. |
| `spaces.get` | `getxapi.api.spaces.get` | `read` | Fetch X/Twitter Space metadata (title, host, state, listener counts) via API. $0.001 per call. GetXAPI Spaces info endpoint documentation. |
| `trends.list` | `getxapi.api.trends.list` | `read` | Fetch the current top X/Twitter trends for any country or city via API. $0.001 per call. GetXAPI trends endpoint documentation. |
| `trends.listLocations` | `getxapi.api.trends.listLocations` | `read` | List every location X/Twitter offers trends for, with WOEIDs, via API. $0.001 per call. GetXAPI trend locations endpoint documentation. |
| `users.checkRelationship` | `getxapi.api.users.checkRelationship` | `read` | Check whether the source account follows the target account. Vendor price: $0.001 per request. |
| `users.get` | `getxapi.api.users.get` | `read` | Get Twitter user profiles, followers, verified status via API. $0.001 per call. GetXAPI user info endpoint documentation with examples. |
| `users.getAbout` | `getxapi.api.users.getAbout` | `read` | Get Twitter account metadata including creation location and username history via API. $0.001 per call. GetXAPI user about endpoint. |
| `users.getById` | `getxapi.api.users.getById` | `read` | Look up Twitter user profiles by numeric ID via API. $0.001 per call. GetXAPI user info by ID endpoint with response examples. |
| `users.getMany` | `getxapi.api.users.getMany` | `destructive` | Look up to 100 Twitter user profiles by numeric ID in one API call. $0.001 per request. Suspended accounts are listed in unavailable, unknown ids in not_found. |
| `users.getStatus` | `getxapi.api.users.getStatus` | `read` | Check whether a Twitter account is alive, suspended, or deleted. $0.001 per call. Reliable ban/suspension check via a third-party lookup. |
| `users.listAffiliates` | `getxapi.api.users.listAffiliates` | `read` | Get affiliated accounts of a verified Twitter/X organization via API. $0.001 per call, ~20 users per call. GetXAPI affiliates endpoint with pagination. |
| `users.listExpandedPosts` | `getxapi.api.users.listExpandedPosts` | `read` | Fetch a Twitter user's recent tweets-and-replies timeline with self-thread expansion. $0.003 per call, 40 raw results per page. GetXAPI complete tweets endpoint. |
| `users.listFollowers` | `getxapi.api.users.listFollowers` | `read` | Get a Twitter user's followers list with profile details via API. $0.001 per call, ~20 users per call. GetXAPI followers endpoint docs. |
| `users.listFollowersWithMessaging` | `getxapi.api.users.listFollowersWithMessaging` | `read` | Get a Twitter user's followers list with up to ~70 results per page and canDm field. $0.001 per call. GetXAPI followers v2 endpoint docs. |
| `users.listFollowing` | `getxapi.api.users.listFollowing` | `read` | Get accounts a Twitter user is following via API. $0.001 per call, ~20 users per call. GetXAPI following endpoint documentation. |
| `users.listFollowingWithMessaging` | `getxapi.api.users.listFollowingWithMessaging` | `read` | Get accounts a Twitter user is following with up to ~70 results per page and canDm field. $0.001 per call. GetXAPI following v2 endpoint docs. |
| `users.listMedia` | `getxapi.api.users.listMedia` | `read` | Fetch tweets containing images and videos from a Twitter user via API. $0.001 per call, ~20 results per call. GetXAPI user media endpoint. |
| `users.listMentions` | `getxapi.api.users.listMentions` | `read` | Fetch recent tweets that mention a Twitter user via API. $0.001 per call, ~20 tweets per call — just $0.05 per 1,000 mentions. GetXAPI user mentions endpoint. |
| `users.listPosts` | `getxapi.api.users.listPosts` | `read` | Fetch all tweets posted by a Twitter user via API. $0.001 per call, ~20 tweets per call — just $0.05 per 1,000 tweets. GetXAPI user tweets endpoint. |
| `users.listPostsAndReplies` | `getxapi.api.users.listPostsAndReplies` | `read` | Fetch tweets and replies posted by a Twitter user via API. $0.001 per call, ~20 results per call. GetXAPI tweets and replies endpoint. |
| `users.listVerifiedFollowers` | `getxapi.api.users.listVerifiedFollowers` | `read` | Get a user's verified (blue check) followers via API. $0.001 per call, ~20 users per call. GetXAPI verified followers endpoint docs. |
| `users.search` | `getxapi.api.users.search` | `read` | Search for Twitter/X users by keyword, username, or topic. $0.001 per call, ~20 users per call. GetXAPI user search endpoint with pagination. |
| `webhooks.delete` | `getxapi.api.webhooks.delete` | `destructive` | Remove a webhook and destroy its signing secret. Accepts webhook_id in the body or as a query parameter. POST is accepted on the same route for clients that cannot send a DELETE body. **Rate limit:** 10 requests per minute, shared across the POST and DELETE verbs. Shared across every API key on your account. |
| `webhooks.list` | `getxapi.api.webhooks.list` | `read` | Return every webhook registered on your account. Signing secrets are never included. **Rate limit:** 60 requests per minute. Shared across every API key on your account. |
| `webhooks.sendTest` | `getxapi.api.webhooks.sendTest` | `destructive` | Send a real, correctly signed test payload through the live delivery path and report the HTTP status your server returned. The test payload has type 'test' and no tweet field. Not retried. **Rate limit:** 5 requests per minute. A throttled call never contacts your webhook URL. Shared across every API key on your account. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/getxapi

## License

Apache-2.0
