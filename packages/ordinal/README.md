# @corsair-dev/ordinal

Manage social publishing workflows in Ordinal.

## Install

```bash
pnpm add @corsair-dev/ordinal
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `amplifyEngagers.list` | `ordinal.api.amplifyEngagers.list` | `read` | List people who completed likes, comments, reposts, or posts on a published Amplify link, with links to each action and stats for reposts and posts. Returns 400 for a link that is not published yet. |
| `amplifyLinks.downloadAsset` | `ordinal.api.amplifyLinks.downloadAsset` | `read` | Download one media asset attached to an Amplify link. Use the asset ID from amplifyLinks.get. |
| `amplifyLinks.get` | `ordinal.api.amplifyLinks.get` | `read` | Get an Amplify link with its actions, target posts, variant copy, and media IDs. Use amplifyLinks.downloadAsset to retrieve media. |
| `amplifyLinks.list` | `ordinal.api.amplifyLinks.list` | `read` | List Amplify links in the workspace, newest first. Returns summaries; get a link by ID for its actions, post copy, and media. |
| `analytics.getCpm` | `ordinal.api.analytics.getCpm` | `read` | Retrieve the current CPM (Cost Per Mille) values used for EMV (Earned Media Value) calculations across all platforms. CPM values represent the cost per 1,000 impressions for each social media platform. |
| `analytics.updateCpm` | `ordinal.api.analytics.updateCpm` | `destructive` | Update the CPM (Cost Per Mille) values used for EMV (Earned Media Value) calculations. You can update one or more platform CPM values in a single request. Only provide the platforms you want to update. |
| `approvals.create` | `ordinal.api.approvals.create` | `destructive` | Create one or more approval requests for a post |
| `approvals.delete` | `ordinal.api.approvals.delete` | `destructive` | Delete an approval request |
| `approvals.list` | `ordinal.api.approvals.list` | `read` | List all approval requests across the workspace in one paginated stream. Use for incremental sync by external integrations instead of polling each post individually. Supports keyset pagination and filters by status, post, approver, requester, and date range. Approvals on archived posts are included; filter client-side with post.archivedAt. Soft-deleted approvals are omitted from results. |
| `approvals.listByPost` | `ordinal.api.approvals.listByPost` | `read` | List all approval requests for a specific post |
| `comments.create` | `ordinal.api.comments.create` | `destructive` | Add a comment to a post. Supports @mentions using the format @Display Name. Tagged users must be workspace members. The commenter and any tagged users are automatically subscribed to the post. |
| `comments.delete` | `ordinal.api.comments.delete` | `destructive` | Delete a comment from a post. Only the author of the comment can delete it. |
| `comments.list` | `ordinal.api.comments.list` | `read` | List all comments on a post, ordered by creation time (oldest first) |
| `engagementProfiles.list` | `ordinal.api.engagementProfiles.list` | `read` | List all engagement-only profiles in the workspace. Engagement profiles can only be used for team engagements. |
| `engagements.create` | `ordinal.api.engagements.create` | `destructive` | Add engagements (likes, comments, reposts) to a post. Engagements will be executed automatically when the post is published. |
| `engagements.delete` | `ordinal.api.engagements.delete` | `destructive` | Remove a team engagement from a post |
| `engagements.list` | `ordinal.api.engagements.list` | `read` | List all engagements (likes, comments, reposts) configured for a specific post |
| `engagements.update` | `ordinal.api.engagements.update` | `destructive` | Update an existing engagement's copy, delay, profile, or reaction type. |
| `ideas.addToCalendar` | `ordinal.api.ideas.addToCalendar` | `destructive` | Convert an idea to a calendar post by assigning it a publish date. The idea becomes a regular post that can be scheduled. |
| `ideas.archive` | `ordinal.api.ideas.archive` | `destructive` | Archive an idea by ID. The idea is moved to Trash and will be permanently deleted after 30 days. Use the unarchive endpoint to restore it. |
| `ideas.create` | `ordinal.api.ideas.create` | `write` | Create a new idea in the workspace. At least one channel (linkedIn, x, or tikTok) is required. |
| `ideas.get` | `ordinal.api.ideas.get` | `read` | Get a single idea by ID. |
| `ideas.list` | `ordinal.api.ideas.list` | `read` | List all ideas in the workspace with pagination and filtering. Archived ideas are excluded from results. |
| `ideas.unarchive` | `ordinal.api.ideas.unarchive` | `write` | Restore an archived idea from Trash. The idea will no longer be scheduled for permanent deletion. |
| `ideas.update` | `ordinal.api.ideas.update` | `write` | Update an existing idea by ID. All fields are optional - only include the fields you want to update. Archived ideas cannot be updated; unarchive them first. |
| `inlineComments.list` | `ordinal.api.inlineComments.list` | `read` | Returns inline comments (text-anchored comments) from all channels on a post. Optionally filter by channel or resolution status. |
| `instagramLocations.search` | `ordinal.api.instagramLocations.search` | `read` | Search for locations to tag in Instagram posts. Requires at least one Instagram profile connected to the workspace. |
| `invites.create` | `ordinal.api.invites.create` | `destructive` | Invite a user to the workspace by email. If the user already has an Ordinal account, they will be added to the workspace immediately. Otherwise, an invite email will be sent. |
| `invites.delete` | `ordinal.api.invites.delete` | `destructive` | Delete a pending invite. This will prevent the invited user from joining the workspace using this invite. |
| `invites.list` | `ordinal.api.invites.list` | `read` | List all pending invites for the workspace |
| `labels.create` | `ordinal.api.labels.create` | `write` | Create a new label in the workspace |
| `labels.delete` | `ordinal.api.labels.delete` | `destructive` | Delete a label from the workspace |
| `labels.list` | `ordinal.api.labels.list` | `read` | List all labels in the workspace |
| `linkedinAnalytics.listFollowers` | `ordinal.api.linkedinAnalytics.listFollowers` | `read` | Retrieve follower count history for a LinkedIn profile |
| `linkedinAnalytics.listPosts` | `ordinal.api.linkedinAnalytics.listPosts` | `read` | Retrieve post analytics for a LinkedIn profile within a date range. When a post was published from Ordinal, the response includes an ordinalPost object with the linked post's id, title, labels, and campaign. |
| `linkedinLeads.listByPost` | `ordinal.api.linkedinLeads.listByPost` | `read` | Returns leads (reactions, comments, reshares) for a specific LinkedIn post. Supports filtering by engagement type and minimum follower count. |
| `linkedinLeads.listPosts` | `ordinal.api.linkedinLeads.listPosts` | `read` | Returns all LinkedIn posts for a profile with scraped lead counts (reactions, comments, reshares). Supports pagination and filtering by date range. Requires leads scraping to be enabled for the profile. |
| `linkedinMentions.get` | `ordinal.api.linkedinMentions.get` | `read` | Look up the mention format for a LinkedIn user or organization by their username to use in posts or comments. |
| `linkedinProfiles.get` | `ordinal.api.linkedinProfiles.get` | `read` | Look up a LinkedIn user or organization by their URN (e.g. urn:li:person:xyz or urn:li:organization:xyz) to get the username, name, and profile picture. |
| `posts.archive` | `ordinal.api.posts.archive` | `destructive` | Archive a post by ID. The post is moved to Trash and will be permanently deleted after 30 days. Use the unarchive endpoint to restore it. |
| `posts.create` | `ordinal.api.posts.create` | `destructive` | Create a new post in the workspace. At least one channel (linkedIn, x, instagram, or tikTok) is required. |
| `posts.get` | `ordinal.api.posts.get` | `read` | Get a specific post by ID |
| `posts.list` | `ordinal.api.posts.list` | `read` | List all posts in the workspace with pagination and filtering. Archived posts are excluded from results. |
| `posts.schedule` | `ordinal.api.posts.schedule` | `destructive` | Schedule a post for publishing, or reschedule an already scheduled post to a new time. The post must have at least one channel with a connected profile. Archived posts cannot be scheduled; unarchive them first. |
| `posts.unarchive` | `ordinal.api.posts.unarchive` | `destructive` | Restore an archived post from Trash. The post will no longer be scheduled for permanent deletion. |
| `posts.unschedule` | `ordinal.api.posts.unschedule` | `destructive` | Cancel a scheduled post. The post status will be changed to Finalized and any pending scheduled publishes will be cancelled. |
| `posts.update` | `ordinal.api.posts.update` | `destructive` | Update an existing post by ID. All fields are optional - only include the fields you want to update. Archived posts cannot be updated; unarchive them first. |
| `postVersions.get` | `ordinal.api.postVersions.get` | `read` | Read the plain-text copy of a single saved draft version for one channel's editor. Get version IDs from GET /posts/{id}/versions. |
| `postVersions.list` | `ordinal.api.postVersions.list` | `read` | List saved draft versions for a post's channel editors, newest first. Each channel with an editor is returned as its own entry with its own versions array, nextCursor, and optional error. |
| `schedulingProfiles.list` | `ordinal.api.schedulingProfiles.list` | `read` | List all scheduling profiles in the workspace. Scheduling profiles support scheduling, team engagements, and analytics capabilities. |
| `slackBoosts.create` | `ordinal.api.slackBoosts.create` | `destructive` | Create a slack boost for a post. When the post publishes, Ordinal sends a notification to the selected Slack channel. Each post can have at most one slack boost. Use a slackWebhookId from a connected Slack marketing boost channel. |
| `slackBoosts.delete` | `ordinal.api.slackBoosts.delete` | `destructive` | Delete a slack boost. The Slack notification will no longer be sent when the post is published. |
| `slackBoosts.get` | `ordinal.api.slackBoosts.get` | `read` | Get a slack boost by ID for the current workspace. |
| `slackBoosts.list` | `ordinal.api.slackBoosts.list` | `read` | List all slack boosts for a specific post in the current workspace. |
| `slackBoosts.update` | `ordinal.api.slackBoosts.update` | `destructive` | Update an existing slack boost. Only include fields you want to change. Set copy to null to clear the custom message. |
| `slackChannels.list` | `ordinal.api.slackChannels.list` | `read` | List all Slack webhooks (connected marketing boost channels) for the current workspace. Use an id from this list as slackWebhookId when creating a slack boost. |
| `subscribers.create` | `ordinal.api.subscribers.create` | `destructive` | Add one or more subscribers to a post |
| `subscribers.delete` | `ordinal.api.subscribers.delete` | `destructive` | Remove a subscriber from a post |
| `subscribers.list` | `ordinal.api.subscribers.list` | `read` | List all subscribers for a specific post |
| `uploads.createFromUrl` | `ordinal.api.uploads.createFromUrl` | `destructive` | Uploads a file by downloading it from the provided URL. The file will be processed asynchronously. Poll the GET endpoint to check when it's ready, then use the returned assetId in post creation. |
| `uploads.get` | `ordinal.api.uploads.get` | `read` | Returns the current status and metadata of an upload. Poll this endpoint until status is 'ready', then use the returned assetId when creating posts. |
| `users.list` | `ordinal.api.users.list` | `read` | List all users in the workspace |
| `webhooks.create` | `ordinal.api.webhooks.create` | `destructive` | Create a webhook for the current workspace. The webhook will receive events for the specified topics. The signing secret is included in this response and omitted from later reads. |
| `webhooks.delete` | `ordinal.api.webhooks.delete` | `destructive` | Delete a webhook from the current workspace. The webhook will no longer receive events. |
| `webhooks.get` | `ordinal.api.webhooks.get` | `read` | Get a webhook by ID for the current workspace. |
| `webhooks.list` | `ordinal.api.webhooks.list` | `read` | List all webhooks for the current workspace. |
| `webhooks.update` | `ordinal.api.webhooks.update` | `destructive` | Update an existing webhook for the current workspace. All fields are optional—only include the fields you want to update. |
| `workspace.get` | `ordinal.api.workspace.get` | `read` | Get details about the current workspace |
| `xAnalytics.listFollowers` | `ordinal.api.xAnalytics.listFollowers` | `read` | Retrieve follower count history for an X profile |
| `xAnalytics.listPosts` | `ordinal.api.xAnalytics.listPosts` | `read` | Retrieve post analytics for an X profile within a date range. When a post was published from Ordinal, the response includes an ordinalPost object with the linked post's id, title, labels, and campaign. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 24 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ordinal

## License

Apache-2.0
