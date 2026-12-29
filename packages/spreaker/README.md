# @corsair-dev/spreaker

Manage Spreaker shows, upload or schedule podcast episodes, respond to listeners and review audience and advertising statistics.

## Install

```bash
pnpm add @corsair-dev/spreaker
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `adStats.campaign` | `spreaker.api.adStats.campaign` | `read` | Retrieve Overall Statistics for a Campaign. |
| `adStats.campaignImpressions` | `spreaker.api.adStats.campaignImpressions` | `read` | Retrieve Time-Series Statistics for a Campaign. |
| `adStats.campaignImpressionTotals` | `spreaker.api.adStats.campaignImpressionTotals` | `read` | Retrieve Statistics Totals for a Campaign. |
| `adStats.campaignTotals` | `spreaker.api.adStats.campaignTotals` | `read` | Retrieve Per-Campaign Statistics Totals for an Organization. |
| `adStats.lineItem` | `spreaker.api.adStats.lineItem` | `read` | Retrieve Overall Statistics for a Line Item. |
| `adStats.lineItemImpressions` | `spreaker.api.adStats.lineItemImpressions` | `read` | Retrieve Time-Series Statistics for a Line Item. |
| `adStats.lineItemImpressionTotals` | `spreaker.api.adStats.lineItemImpressionTotals` | `read` | Retrieve Statistics Totals for a Line Item. |
| `adStats.lineItemTotals` | `spreaker.api.adStats.lineItemTotals` | `read` | Retrieve Per-Line-Item Statistics Totals for a Campaign. |
| `adStats.organization` | `spreaker.api.adStats.organization` | `read` | Retrieve Overall Statistics for an Organization. |
| `adStats.organizationImpressions` | `spreaker.api.adStats.organizationImpressions` | `read` | Retrieve Time-Series Statistics for an Organization. |
| `advertisers.create` | `spreaker.api.advertisers.create` | `write` | Create an advertiser. Synchronization with the ad server is asynchronous. |
| `advertisers.delete` | `spreaker.api.advertisers.delete` | `destructive` | Delete an Advertiser. |
| `advertisers.get` | `spreaker.api.advertisers.get` | `read` | Retrieve a Single Advertiser. |
| `advertisers.list` | `spreaker.api.advertisers.list` | `read` | Retrieve the Advertiser List. |
| `advertisers.update` | `spreaker.api.advertisers.update` | `write` | Updating an Advertiser. |
| `campaigns.create` | `spreaker.api.campaigns.create` | `write` | Create a campaign. Add line items to start delivery. |
| `campaigns.delete` | `spreaker.api.campaigns.delete` | `destructive` | Permanently delete a campaign and all of its line items. This cannot be undone. |
| `campaigns.get` | `spreaker.api.campaigns.get` | `read` | Retrieve a Single Campaign. |
| `campaigns.list` | `spreaker.api.campaigns.list` | `read` | Retrieve the Campaign List. |
| `campaigns.update` | `spreaker.api.campaigns.update` | `write` | Updating a Campaign. |
| `categories.list` | `spreaker.api.categories.list` | `read` | List of Show Categories. |
| `chapters.create` | `spreaker.api.chapters.create` | `write` | Adding a Chapter. |
| `chapters.delete` | `spreaker.api.chapters.delete` | `destructive` | Delete a Single Chapter. |
| `chapters.deleteAll` | `spreaker.api.chapters.deleteAll` | `destructive` | Delete all chapters for an episode. |
| `chapters.list` | `spreaker.api.chapters.list` | `read` | Retrieve an Episode’s Chapters. |
| `chapters.update` | `spreaker.api.chapters.update` | `write` | Updating a Chapter. |
| `cuepoints.deleteAll` | `spreaker.api.cuepoints.deleteAll` | `destructive` | Remove all ad cuepoints. |
| `cuepoints.list` | `spreaker.api.cuepoints.list` | `read` | Retrieve an Episode’s Cuepoints. |
| `cuepoints.replace` | `spreaker.api.cuepoints.replace` | `destructive` | Replace all ad cuepoints. An empty array removes every cuepoint. |
| `episodes.bookmark` | `spreaker.api.episodes.bookmark` | `write` | Adding an Episode to Bookmarks. |
| `episodes.byShow` | `spreaker.api.episodes.byShow` | `read` | Retrieve a Show’s Episodes. Only published ones by default. Pass filter editable to include your drafts, scheduled and private episodes. |
| `episodes.byUser` | `spreaker.api.episodes.byUser` | `read` | Retrieve a User’s Episodes. Only published ones by default. Pass filter editable to include your drafts, scheduled and private episodes. |
| `episodes.checkLike` | `spreaker.api.episodes.checkLike` | `read` | Check your like. Success means liked. Spreaker returns 404 when absent. |
| `episodes.createDraft` | `spreaker.api.episodes.createDraft` | `write` | Create an unpublished draft. Save its episode_id to attach media, edit or publish later. |
| `episodes.delete` | `spreaker.api.episodes.delete` | `destructive` | Delete an episode from its show. |
| `episodes.download` | `spreaker.api.episodes.download` | `read` | Download audio when permitted. May count toward download statistics. |
| `episodes.editDetails` | `spreaker.api.episodes.editDetails` | `write` | Edit episode metadata without changing publication, access or media. |
| `episodes.get` | `spreaker.api.episodes.get` | `read` | Retrieve a Single Episode. |
| `episodes.like` | `spreaker.api.episodes.like` | `write` | Adding an Episode to Likes. |
| `episodes.liked` | `spreaker.api.episodes.liked` | `read` | Retrieve Liked Episodes. |
| `episodes.likes` | `spreaker.api.episodes.likes` | `read` | Retrieve Users that Liked an Episode. |
| `episodes.play` | `spreaker.api.episodes.play` | `read` | Fetch playback audio. May count as a play. Live streams can exceed the transfer limit. |
| `episodes.publish` | `spreaker.api.episodes.publish` | `destructive` | Publish a draft now by supplying the current UTC timestamp. Use YYYY-MM-DD HH:MM:SS. |
| `episodes.schedule` | `spreaker.api.episodes.schedule` | `destructive` | Schedule an episode for a future UTC timestamp. Use YYYY-MM-DD HH:MM:SS. |
| `episodes.unbookmark` | `spreaker.api.episodes.unbookmark` | `write` | Removing an Episode from Bookmarks. |
| `episodes.unlike` | `spreaker.api.episodes.unlike` | `write` | Removing an Episode from Likes. |
| `episodes.update` | `spreaker.api.episodes.update` | `destructive` | Update or move an episode. Can replace audio or chapters, change access, publish, schedule or share to social networks. |
| `episodes.upload` | `spreaker.api.episodes.upload` | `destructive` | Upload and immediately publish a new recorded episode. Use episodes.createDraft for an unpublished episode. |
| `explore.list` | `spreaker.api.explore.list` | `read` | Retrieve a Category’s items. |
| `languages.list` | `spreaker.api.languages.list` | `read` | List of Show Languages. |
| `lineItems.clone` | `spreaker.api.lineItems.clone` | `write` | Clone settings and targeting without copying audio. Upload the new creative separately. |
| `lineItems.countries` | `spreaker.api.lineItems.countries` | `read` | Retrieve Available Targeting Countries. |
| `lineItems.create` | `spreaker.api.lineItems.create` | `destructive` | Create an ad line item. Setting active can start paid delivery. |
| `lineItems.delete` | `spreaker.api.lineItems.delete` | `destructive` | Delete a Line Item. |
| `lineItems.get` | `spreaker.api.lineItems.get` | `read` | Retrieve a Single Line Item. |
| `lineItems.list` | `spreaker.api.lineItems.list` | `read` | Retrieve the Line Item List. |
| `lineItems.rename` | `spreaker.api.lineItems.rename` | `write` | Rename a line item without changing delivery or price. |
| `lineItems.update` | `spreaker.api.lineItems.update` | `destructive` | Edit a line item. Can replace the creative, change pricing or targeting, or start and stop paid delivery. |
| `messages.delete` | `spreaker.api.messages.delete` | `destructive` | Delete an episode message. |
| `messages.list` | `spreaker.api.messages.list` | `read` | Retrieve an Episode’s Messages. |
| `messages.reportAbuse` | `spreaker.api.messages.reportAbuse` | `destructive` | Report a message to Spreaker staff for review. |
| `messages.send` | `spreaker.api.messages.send` | `destructive` | Post a public message on an episode. |
| `organizations.get` | `spreaker.api.organizations.get` | `read` | Retrieve a Single Organization. |
| `rss.get` | `spreaker.api.rss.get` | `read` | Retrieve Show RSS Metadata. |
| `rss.update` | `spreaker.api.rss.update` | `destructive` | Change the live feed. Redirect or disable RSS, add a tracking prefix or change its import lock. |
| `search.findEpisodes` | `spreaker.api.search.findEpisodes` | `read` | Searching Episodes. |
| `search.findShows` | `spreaker.api.search.findShows` | `read` | Searching Shows. |
| `search.showEpisodes` | `spreaker.api.search.showEpisodes` | `read` | Searching Episodes by Show. |
| `search.userEpisodes` | `spreaker.api.search.userEpisodes` | `read` | Searching Episodes by Author. |
| `search.userShows` | `spreaker.api.search.userShows` | `read` | Searching Shows by Author. |
| `shows.byOrganization` | `spreaker.api.shows.byOrganization` | `read` | Retrieve an Organization’s Shows. |
| `shows.byUser` | `spreaker.api.shows.byUser` | `read` | Retrieve a User’s Shows. Only publicly listenable shows by default. Pass filter editable to include private shows you own. |
| `shows.create` | `spreaker.api.shows.create` | `destructive` | Create a show that may appear publicly in listings. |
| `shows.delete` | `spreaker.api.shows.delete` | `destructive` | Permanently delete a show. It must have no episodes, so delete those first. |
| `shows.favorite` | `spreaker.api.shows.favorite` | `write` | Favorite a show and optionally enable mobile notifications. |
| `shows.favorites` | `spreaker.api.shows.favorites` | `read` | Retrieve Favorited Shows. |
| `shows.get` | `spreaker.api.shows.get` | `read` | Retrieve a Single Show. Pass export show_visibility to include the private key and link of a LIMITED show you can edit. |
| `shows.rotatePrivateKey` | `spreaker.api.shows.rotatePrivateKey` | `destructive` | Rotate the private key of a LIMITED show and return the new site_limited_key and site_limited_url. Old links stop working after 15 minutes, or immediately with revoke_previous_key. |
| `shows.unfavorite` | `spreaker.api.shows.unfavorite` | `write` | Removing a Show from Favorites. |
| `shows.update` | `spreaker.api.shows.update` | `write` | Edit show metadata. Changes to the episode footer apply to every episode. |
| `statistics.episode` | `spreaker.api.statistics.episode` | `read` | Retrieve an Episode’s Overall Statistics. |
| `statistics.episodeDevices` | `spreaker.api.statistics.episodeDevices` | `read` | Retrieve an Episode’s Devices Statistics. |
| `statistics.episodeDevicesCsv` | `spreaker.api.statistics.episodeDevicesCsv` | `read` | Download an episode’s devices statistics as CSV. |
| `statistics.episodeLikes` | `spreaker.api.statistics.episodeLikes` | `read` | Retrieve an Episode’s Likes Statistics. |
| `statistics.episodeLikesCsv` | `spreaker.api.statistics.episodeLikesCsv` | `read` | Download an episode’s likes statistics as CSV. |
| `statistics.episodePlays` | `spreaker.api.statistics.episodePlays` | `read` | Retrieve an Episode’s Play Statistics. |
| `statistics.episodePlaysCsv` | `spreaker.api.statistics.episodePlaysCsv` | `read` | Download an episode’s play statistics as CSV. |
| `statistics.episodeSources` | `spreaker.api.statistics.episodeSources` | `read` | Retrieve an Episode’s Sources Statistics. |
| `statistics.episodeSourcesCsv` | `spreaker.api.statistics.episodeSourcesCsv` | `read` | Download an episode’s sources statistics as CSV. |
| `statistics.episodeSystems` | `spreaker.api.statistics.episodeSystems` | `read` | Retrieve an Episode’s Operating Systems Statistics. |
| `statistics.episodeSystemsCsv` | `spreaker.api.statistics.episodeSystemsCsv` | `read` | Download an episode’s operating systems statistics as CSV. |
| `statistics.episodeTotals` | `spreaker.api.statistics.episodeTotals` | `read` | Retrieve a Show’s Episodes’ Total Play Statistics. |
| `statistics.organization` | `spreaker.api.statistics.organization` | `read` | Retrieve an Organization’s Overall Statistics. |
| `statistics.organizationDevices` | `spreaker.api.statistics.organizationDevices` | `read` | Retrieve an Organization’s Devices Statistics. |
| `statistics.organizationDevicesCsv` | `spreaker.api.statistics.organizationDevicesCsv` | `read` | Download an organization’s devices statistics as CSV. |
| `statistics.organizationGeography` | `spreaker.api.statistics.organizationGeography` | `read` | Retrieve an Organization’s Geographic Statistics. |
| `statistics.organizationGeographyCsv` | `spreaker.api.statistics.organizationGeographyCsv` | `read` | Download an organization’s geographic statistics as CSV. |
| `statistics.organizationPlays` | `spreaker.api.statistics.organizationPlays` | `read` | Retrieve an Organization’s Play Statistics. |
| `statistics.organizationPlaysCsv` | `spreaker.api.statistics.organizationPlaysCsv` | `read` | Download an organization’s play statistics as CSV. |
| `statistics.organizationSources` | `spreaker.api.statistics.organizationSources` | `read` | Retrieve an Organization’s Sources Statistics. |
| `statistics.organizationSourcesCsv` | `spreaker.api.statistics.organizationSourcesCsv` | `read` | Download an organization’s sources statistics as CSV. |
| `statistics.organizationSystems` | `spreaker.api.statistics.organizationSystems` | `read` | Retrieve an Organization’s Operating Systems Statistics. |
| `statistics.organizationSystemsCsv` | `spreaker.api.statistics.organizationSystemsCsv` | `read` | Download an organization’s operating systems statistics as CSV. |
| `statistics.show` | `spreaker.api.statistics.show` | `read` | Retrieve a Show’s Overall Statistics. |
| `statistics.showDevices` | `spreaker.api.statistics.showDevices` | `read` | Retrieve a Show’s Devices Statistics. |
| `statistics.showDevicesCsv` | `spreaker.api.statistics.showDevicesCsv` | `read` | Download a show’s devices statistics as CSV. |
| `statistics.showGeography` | `spreaker.api.statistics.showGeography` | `read` | Retrieve a Show’s Geographic Statistics. |
| `statistics.showGeographyCsv` | `spreaker.api.statistics.showGeographyCsv` | `read` | Download a show’s geographic statistics as CSV. |
| `statistics.showLikes` | `spreaker.api.statistics.showLikes` | `read` | Retrieve a Show’s Likes Statistics. |
| `statistics.showLikesCsv` | `spreaker.api.statistics.showLikesCsv` | `read` | Download a show’s likes statistics as CSV. |
| `statistics.showListeners` | `spreaker.api.statistics.showListeners` | `read` | Retrieve a Show’s Listeners Statistics. |
| `statistics.showListenersCsv` | `spreaker.api.statistics.showListenersCsv` | `read` | Download a show’s listeners statistics as CSV. |
| `statistics.showPlays` | `spreaker.api.statistics.showPlays` | `read` | Retrieve a Show’s Play Statistics. |
| `statistics.showPlaysCsv` | `spreaker.api.statistics.showPlaysCsv` | `read` | Download a show’s play statistics as CSV. |
| `statistics.showSources` | `spreaker.api.statistics.showSources` | `read` | Retrieve a Show’s Sources Statistics. |
| `statistics.showSourcesCsv` | `spreaker.api.statistics.showSourcesCsv` | `read` | Download a show’s sources statistics as CSV. |
| `statistics.showSystems` | `spreaker.api.statistics.showSystems` | `read` | Retrieve a Show’s Operating Systems Statistics. |
| `statistics.showSystemsCsv` | `spreaker.api.statistics.showSystemsCsv` | `read` | Download a show’s operating systems statistics as CSV. |
| `statistics.userFollowers` | `spreaker.api.statistics.userFollowers` | `read` | Retrieve a User’s Followers Statistics. |
| `statistics.userFollowersCsv` | `spreaker.api.statistics.userFollowersCsv` | `read` | Download a user’s followers statistics as CSV. |
| `statistics.userTotals` | `spreaker.api.statistics.userTotals` | `read` | Retrieve an Organization’s Users’ Total Play Statistics. |
| `tags.episodes` | `spreaker.api.tags.episodes` | `read` | Retrieve the Latest Episodes by Tag name. |
| `users.block` | `spreaker.api.users.block` | `destructive` | Block a user from interacting with your account. |
| `users.blocked` | `spreaker.api.users.blocked` | `read` | Retrieve a User’s Blocked Users List. |
| `users.editProfile` | `spreaker.api.users.editProfile` | `write` | Edit profile text or artwork without changing the username or contact email. |
| `users.follow` | `spreaker.api.users.follow` | `destructive` | Follow a user. This can notify them. |
| `users.followers` | `spreaker.api.users.followers` | `read` | Retrieve a User’s Followers. |
| `users.following` | `spreaker.api.users.following` | `read` | Retrieve Who a User Follows. |
| `users.get` | `spreaker.api.users.get` | `read` | Retrieve a Single User. |
| `users.me` | `spreaker.api.users.me` | `read` | Retrieve the Authenticated User. |
| `users.unblock` | `spreaker.api.users.unblock` | `destructive` | Unblock a user. |
| `users.unfollow` | `spreaker.api.users.unfollow` | `write` | Unfollowing a User. |
| `users.update` | `spreaker.api.users.update` | `destructive` | Update the profile. A username change is allowed only once and contact email can change. |
| `widgets.embed` | `spreaker.api.widgets.embed` | `read` | Fetch the public player embed HTML for a Spreaker URL. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/spreaker

## License

Apache-2.0
