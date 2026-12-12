# @corsair-dev/twitterdata

Read public X profiles, posts, analytics and TwitterData account credits.

## Install

```bash
pnpm add @corsair-dev/twitterdata
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getCredits` | `twitterdata.api.account.getCredits` | `read` | Returns the credits currently available to the account that owns the API key. This request costs 0 credits. |
| `analytics.getMindshare` | `twitterdata.api.analytics.getMindshare` | `destructive` | Get mindshare time series for an X user. Category breakdown costs 5 credits per returned item (category points). Mindshare costs 100 base credits. |
| `analytics.getOverview` | `twitterdata.api.analytics.getOverview` | `destructive` | Get analytics overview for an X user. Account resolution costs 100 base credits. Follower geo costs 100 base credits. Sentiment costs 100 base credits. Smart followers costs 100 base credits plus 10 credits per returned item (smart followers). |
| `analytics.getSentiment` | `twitterdata.api.analytics.getSentiment` | `read` | Get aggregate sentiment for an X user. Sentiment costs 100 base credits. |
| `analytics.listRankings` | `twitterdata.api.analytics.listRankings` | `destructive` | Rank X users by analytics signals. Ranked users costs 100 base credits plus 20 credits per returned item (ranked users). Up to 2100 credits for a page of 100. |
| `posts.getMany` | `twitterdata.api.posts.getMany` | `destructive` | Get tweets by ID. Tweets costs 5 credits per requested item (tweet ids) plus 10 credits per returned item (tweets) plus 15 credit minimum. Up to 1,500 credits for 100 requested IDs if all are returned. |
| `posts.listReplies` | `twitterdata.api.posts.listReplies` | `destructive` | Get replies to a tweet. Tweets costs 100 base credits plus 15 credits per returned item (tweets). Up to 1600 credits for a page of 100. |
| `posts.search` | `twitterdata.api.posts.search` | `read` | Search tweets. Tweets costs 100 base credits. Up to 100 credits for a page of 100. |
| `users.get` | `twitterdata.api.users.get` | `read` | Get an X user profile. Profile costs 100 base credits. |
| `users.listFollowers` | `twitterdata.api.users.listFollowers` | `destructive` | Get followers of an X user. Users costs 100 base credits plus 3 credits per returned item (users). Up to 400 credits for a page of 100. |
| `users.listFollowing` | `twitterdata.api.users.listFollowing` | `destructive` | Get users followed by an X user. Users costs 100 base credits plus 3 credits per returned item (users). Up to 400 credits for a page of 100. |
| `users.listPosts` | `twitterdata.api.users.listPosts` | `destructive` | Get tweets published by an X user. Tweets costs 100 base credits plus 15 credits per returned item (tweets). Up to 1600 credits for a page of 100. |
| `users.listReplies` | `twitterdata.api.users.listReplies` | `destructive` | Get replies published by an X user. Tweets costs 100 base credits plus 15 credits per returned item (tweets). Up to 1600 credits for a page of 100. |
| `users.search` | `twitterdata.api.users.search` | `destructive` | Search X users. Users costs 100 base credits plus 18 credits per returned item (users). Up to 1900 credits for a page of 100. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/twitterdata

## License

Apache-2.0
