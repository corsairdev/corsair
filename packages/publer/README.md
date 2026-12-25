# @corsair-dev/publer

Schedule and publish social media posts with Publer, manage drafts, media and labels, and read analytics.

## Install

```bash
pnpm add @corsair-dev/publer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `publer.api.accounts.get` | `read` | Get one connected social media account. |
| `accounts.list` | `publer.api.accounts.list` | `read` | List the social media accounts connected to the workspace. |
| `analytics.export` | `publer.api.analytics.export` | `write` | Make a CSV or PDF file of the analytics. Runs in the background: check jobs.get with the returned job_id. The job result holds the file. |
| `analytics.getBestTimes` | `publer.api.analytics.getBestTimes` | `read` | See which days and hours work best for an account. |
| `analytics.getChartData` | `publer.api.analytics.getChartData` | `read` | Get the numbers of charts for a period, next to the period before it. Name an account, or leave it out for the whole workspace. |
| `analytics.listCharts` | `publer.api.analytics.listCharts` | `read` | List the charts that exist, for one type of account or all. analytics.getChartData takes their IDs. |
| `analytics.listHashtagPosts` | `publer.api.analytics.listHashtagPosts` | `read` | Get up to six best posts for one hashtag. Name an account, or leave it out for the whole workspace. |
| `analytics.listHashtags` | `publer.api.analytics.listHashtags` | `read` | List hashtags with the results of the posts that used them, 10 a page. Name an account, or leave it out for the whole workspace. |
| `analytics.listMembers` | `publer.api.analytics.listMembers` | `read` | Compare the posts and results of workspace members in a period. |
| `analytics.listPostInsights` | `publer.api.analytics.listPostInsights` | `read` | List published posts of a period with their reach, engagement and clicks, 10 a page. Name an account, or leave it out for the whole workspace. |
| `competitors.getAnalytics` | `publer.api.competitors.getAnalytics` | `read` | Compare the followers, engagement and posts of competitors. |
| `competitors.list` | `publer.api.competitors.list` | `read` | List the competitors you follow for an account. |
| `jobs.get` | `publer.api.jobs.get` | `read` | See how a background job went. Its result comes back once: after the first complete reply, Publer removes the job. complete doesn't mean that every post was made. Empty failures means they were. No payload on the first complete reply means that some or all were not, so check posts.list. |
| `labels.list` | `publer.api.labels.list` | `read` | List every label in the workspace. |
| `labels.listByType` | `publer.api.labels.listByType` | `read` | List the labels in use on posts, media or time slots. |
| `labels.remove` | `publer.api.labels.remove` | `destructive` | Delete a label and take it off everything it is on. |
| `labels.update` | `publer.api.labels.update` | `write` | Rename a label or change its color. A new name also reaches the time slots and recycling rules that use the label. |
| `links.preview` | `publer.api.links.preview` | `read` | Get the title, description and images of a web page, to use in a link post. |
| `locations.searchFacebook` | `publer.api.locations.searchFacebook` | `read` | Find a place to tag in a Facebook post. |
| `locations.searchInstagram` | `publer.api.locations.searchInstagram` | `read` | Find a place to tag in a Instagram post. |
| `locations.searchThreads` | `publer.api.locations.searchThreads` | `read` | Find a place to tag in a Threads post. |
| `media.createFolder` | `publer.api.media.createFolder` | `write` | Create a folder in the media library. |
| `media.get` | `publer.api.media.get` | `read` | Get one media item and the networks it fits. |
| `media.importFromUrl` | `publer.api.media.importFromUrl` | `write` | Import files from public links to use in posts. Runs in the background: check jobs.get with the returned job_id. The job result holds the media IDs. |
| `media.list` | `publer.api.media.list` | `read` | List the media library, 20 items a page. Only items saved to the library are here. Without folder_id you get the items that are in no folder. |
| `media.listFolders` | `publer.api.media.listFolders` | `read` | List the folders of the media library, or the folders inside one. |
| `media.moveToFolder` | `publer.api.media.moveToFolder` | `write` | Move media items into a folder, or out of all folders if you leave out the folder ID. The reply lists what was moved: items you may not change are skipped. |
| `media.removeFolder` | `publer.api.media.removeFolder` | `destructive` | Delete an empty folder of the media library. |
| `media.update` | `publer.api.media.update` | `write` | Change the name, caption, folder, labels or favorite mark of a media item. A labels list replaces the old one. |
| `media.updateFolder` | `publer.api.media.updateFolder` | `write` | Rename a folder or move it into another one. |
| `media.upload` | `publer.api.media.upload` | `write` | Upload a file to use in posts. Use the returned ID in the media list of a post. |
| `posts.changeState` | `publer.api.posts.changeState` | `destructive` | Turn a draft into a scheduled post, which then goes out on its own, or move a scheduled post back to draft. Publer doesn't say what happens to a draft without a date or with a past one, so read scheduled_at with posts.get first. |
| `posts.get` | `publer.api.posts.get` | `read` | Get one post with its media, link, labels and repeat settings. |
| `posts.list` | `publer.api.posts.list` | `read` | List posts. Filter by state, account, date, type, author or text. Send from and to together. Pages count from 0 up to total_pages - 1. |
| `posts.publish` | `publer.api.posts.publish` | `destructive` | Publish posts on social media right now. For a later time use posts.schedule. Every post of a call goes to the same accounts, so use one call per set of accounts. Runs in the background: check jobs.get with the returned job_id. |
| `posts.publishNow` | `publer.api.posts.publishNow` | `destructive` | Publish a draft, scheduled or failed post right now. Runs in the background: check jobs.get with the returned job_id. |
| `posts.remove` | `publer.api.posts.remove` | `destructive` | Delete posts from Publer by ID, such as drafts and scheduled posts. To take a published post off the social network, use posts.removePublished. |
| `posts.removePublished` | `publer.api.posts.removePublished` | `destructive` | Take a published post off the social network. It stays in Publer as deleted. TikTok does not allow this, and Instagram only for accounts connected through Facebook. Runs in the background: check jobs.get with the returned job_id. |
| `posts.reschedule` | `publer.api.posts.reschedule` | `destructive` | Move a post to another time. |
| `posts.saveDrafts` | `publer.api.posts.saveDrafts` | `write` | Save draft posts for accounts. Nothing is published, even with a date. Every post of a call goes to the same accounts, so use one call per set of accounts. Runs in the background: check jobs.get with the returned job_id. |
| `posts.saveIdeas` | `publer.api.posts.saveIdeas` | `write` | Save ideas that belong to no account yet. Nothing is published. Runs in the background: check jobs.get with the returned job_id. |
| `posts.schedule` | `publer.api.posts.schedule` | `destructive` | Schedule posts to go out on their own. An account without scheduled_at gets the next free slot of its posting schedule, inside range if you set one. Every post of a call goes to the same accounts, so use one call per set of accounts. Runs in the background: check jobs.get with the returned job_id. |
| `posts.scheduleRecurring` | `publer.api.posts.scheduleRecurring` | `destructive` | Schedule a post that repeats every day, week, month or year, until its end date. One post per call. Weekdays count from 0 for Monday to 6 for Sunday, so check the dates with posts.list afterwards. Runs in the background: check jobs.get with the returned job_id. |
| `posts.update` | `publer.api.posts.update` | `destructive` | Change the content of a post. Fields you leave out stay, but a list you send (media, labels, options) replaces the whole list. On a published post the change is live at once, as far as the network allows it. The creator of the post, the workspace owner and members with access to post actions can change it. On a recurring post the change reaches every upcoming one. If the workspace approves posts, the post goes back for approval and the approvers are notified. |
| `sounds.get` | `publer.api.sounds.get` | `read` | Get one Instagram sound, for example for a new download link after the old one expired. |
| `sounds.list` | `publer.api.sounds.list` | `read` | Find sounds for an Instagram Reel: trending ones, or a search. There is one page of results. |
| `users.me` | `publer.api.users.me` | `read` | See whose API key this is. |
| `workspaces.get` | `publer.api.workspaces.get` | `read` | Get one workspace. |
| `workspaces.list` | `publer.api.workspaces.list` | `read` | List the workspaces of this key with their members and plan. |
| `workspaces.listMediaOptions` | `publer.api.workspaces.listMediaOptions` | `read` | List the albums and watermarks that accounts can use. |
| `workspaces.listSignatures` | `publer.api.workspaces.listSignatures` | `read` | List the saved signatures of accounts, to use in posts. |

## Auth

In Publer, open Settings → Access & Login → API Keys and create a key with the workspaces, accounts, posts, media and analytics scopes. The API needs the Business plan.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/publer

## License

Apache-2.0
