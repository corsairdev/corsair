# Spreaker for Corsair

Manage Spreaker shows, upload or schedule podcast episodes, respond to listeners and review audience and advertising statistics.

## Connect

Enable Developer Tools from the Spreaker authentication guide and register your own application with its exact callback URL. Store the client ID and secret on the integration. Choose OAuth authorization code with basic, the only documented scope. It covers profile, podcast, social and campaign calls within the permissions of the connected account. Start with users.me for your user_id and organization_id. Use shows.byUser with filter editable and episodes.byShow to find IDs. For another page, repeat the same operation and identifiers with the returned next_url. Omit it on the first page.

For a private work in progress, create a draft with episodes.createDraft. Supply media_file as a Corsair file or URL. Use episodes.update to change media or chapters. Pass published_at in UTC to episodes.publish for the existing ID, or auto_published_at to episodes.schedule. episodes.upload creates a separate recorded episode and can publish immediately. Track processing with episodes.get. Statistics use inclusive dates. Audio reads may count toward metrics. Never automate listening.

Campaign management requires an eligible organization. New line items can deliver paid ads. Use the account dashboard for tracking URLs and billing settings. No verified webhook receiver is available. Use only data and media you have permission to process. Set SPREAKER_LIVE=1 and SPREAKER_ACCESS_TOKEN, SPREAKER_CLIENT_ID and SPREAKER_CLIENT_SECRET for the optional profile smoke test.

```ts
import { createCorsair } from "corsair/core"
import { spreaker } from "@corsair-dev/spreaker"

const sdk = createCorsair({
  plugins: [spreaker({authType:'oauth_2'})],
  database,
  kek: process.env.CORSAIR_KEK!
})
await sdk.spreaker.api.users.me({})
```

## Operations

| Operation | Approval level | Purpose |
|---|---|---|
| `users.get` | read | Retrieve a Single User. |
| `users.me` | read | Retrieve the Authenticated User. |
| `users.update` | destructive | Update the profile. A username change is allowed only once and contact email can change. |
| `users.followers` | read | Retrieve a User\u2019s Followers. |
| `users.following` | read | Retrieve Who a User Follows. |
| `users.follow` | destructive | Follow a user. This can notify them. |
| `users.unfollow` | write | Unfollowing a User. |
| `users.blocked` | read | Retrieve a User\u2019s Blocked Users List. |
| `users.block` | destructive | Block a user from interacting with your account. |
| `users.unblock` | destructive | Unblock a user. |
| `organizations.get` | read | Retrieve a Single Organization. |
| `shows.get` | read | Retrieve a Single Show. |
| `shows.update` | write | Edit show metadata. Changes to the episode footer apply to every episode. |
| `shows.rotatePrivateKey` | destructive | Rotate the limited show key. Old links stop working after 15 minutes or immediately with revoke_previous_key. |
| `shows.delete` | destructive | Delete the show and its episodes. |
| `shows.create` | destructive | Create a show that may appear publicly in listings. |
| `shows.byOrganization` | read | Retrieve an Organization\u2019s Shows. |
| `shows.byUser` | read | Retrieve a User\u2019s Shows. |
| `shows.favorite` | write | Favorite a show and optionally enable mobile notifications. |
| `shows.unfavorite` | write | Removing a Show from Favorites. |
| `shows.favorites` | read | Retrieve Favorited Shows. |
| `rss.get` | read | Retrieve Show RSS Metadata. |
| `rss.update` | destructive | Change the live feed. Redirect or disable RSS, add a tracking prefix or change its import lock. |
| `episodes.get` | read | Retrieve a Single Episode. |
| `episodes.update` | destructive | Update or move an episode. Can replace audio or chapters, change access, publish, schedule or share to social networks. |
| `episodes.delete` | destructive | Delete an episode from its show. |
| `episodes.download` | read | Download audio when permitted. May count toward download statistics. |
| `episodes.play` | read | Fetch playback audio. May count as a play. Live streams can exceed the transfer limit. |
| `episodes.upload` | destructive | Upload and immediately publish a new recorded episode. Use episodes.createDraft for an unpublished episode. |
| `episodes.createDraft` | write | Create an unpublished draft. Save its episode_id to attach media, edit or publish later. |
| `episodes.byUser` | read | Retrieve a User\u2019s Episodes. |
| `episodes.byShow` | read | Retrieve a Show\u2019s Episodes. |
| `episodes.like` | write | Adding an Episode to Likes. |
| `episodes.unlike` | write | Removing an Episode from Likes. |
| `episodes.checkLike` | read | Check your like. Success means liked. Spreaker returns 404 when absent. |
| `episodes.liked` | read | Retrieve Liked Episodes. |
| `episodes.likes` | read | Retrieve Users that Liked an Episode. |
| `episodes.bookmark` | write | Adding an Episode to Bookmarks. |
| `episodes.unbookmark` | write | Removing an Episode from Bookmarks. |
| `messages.list` | read | Retrieve an Episode\u2019s Messages. |
| `messages.send` | destructive | Post a public message on an episode. |
| `messages.delete` | destructive | Delete an episode message. |
| `messages.reportAbuse` | destructive | Report a message to Spreaker staff for review. |
| `chapters.list` | read | Retrieve an Episode\u2019s Chapters. |
| `chapters.create` | write | Adding a Chapter. |
| `chapters.update` | write | Updating a Chapter. |
| `chapters.delete` | destructive | Delete a Single Chapter. |
| `chapters.deleteAll` | destructive | Delete all chapters for an episode. |
| `cuepoints.list` | read | Retrieve an Episode\u2019s Cuepoints. |
| `cuepoints.replace` | destructive | Replace all ad cuepoints. An empty array removes every cuepoint. |
| `cuepoints.deleteAll` | destructive | Remove all ad cuepoints. |
| `search.findShows` | read | Searching Shows. |
| `search.userShows` | read | Searching Shows by Author. |
| `search.findEpisodes` | read | Searching Episodes. |
| `search.userEpisodes` | read | Searching Episodes by Author. |
| `search.showEpisodes` | read | Searching Episodes by Show. |
| `explore.list` | read | Retrieve a Category\u2019s items. |
| `tags.episodes` | read | Retrieve the Latest Episodes by Tag name. |
| `categories.list` | read | List of Show Categories. |
| `categories.googlePlay` | read | List of Google Play Categories. |
| `languages.list` | read | List of Show Languages. |
| `widgets.embed` | read | Fetch the public player embed HTML for a Spreaker URL. |
| `advertisers.list` | read | Retrieve the Advertiser List. |
| `advertisers.get` | read | Retrieve a Single Advertiser. |
| `advertisers.create` | write | Create an advertiser. Synchronization with the ad server is asynchronous. |
| `advertisers.update` | write | Updating an Advertiser. |
| `advertisers.delete` | destructive | Delete an Advertiser. |
| `campaigns.list` | read | Retrieve the Campaign List. |
| `campaigns.get` | read | Retrieve a Single Campaign. |
| `campaigns.create` | write | Create a campaign. Add line items to start delivery. |
| `campaigns.update` | write | Updating a Campaign. |
| `campaigns.delete` | destructive | Delete a Campaign. |
| `lineItems.list` | read | Retrieve the Line Item List. |
| `lineItems.get` | read | Retrieve a Single Line Item. |
| `lineItems.create` | destructive | Create an ad line item. Setting active can start paid delivery. |
| `lineItems.update` | destructive | Edit a line item. Can replace the creative, change pricing or targeting, or start and stop paid delivery. |
| `lineItems.clone` | write | Clone settings and targeting without copying audio. Upload the new creative separately. |
| `lineItems.delete` | destructive | Delete a Line Item. |
| `lineItems.countries` | read | Retrieve Available Targeting Countries. |
| `adStats.organization` | read | Retrieve Overall Statistics for an Organization. |
| `adStats.campaignTotals` | read | Retrieve Per-Campaign Statistics Totals for an Organization. |
| `adStats.organizationImpressions` | read | Retrieve Time-Series Statistics for an Organization. |
| `adStats.campaign` | read | Retrieve Overall Statistics for a Campaign. |
| `adStats.lineItemTotals` | read | Retrieve Per-Line-Item Statistics Totals for a Campaign. |
| `adStats.campaignImpressionTotals` | read | Retrieve Statistics Totals for a Campaign. |
| `adStats.campaignImpressions` | read | Retrieve Time-Series Statistics for a Campaign. |
| `adStats.lineItem` | read | Retrieve Overall Statistics for a Line Item. |
| `adStats.lineItemImpressionTotals` | read | Retrieve Statistics Totals for a Line Item. |
| `adStats.lineItemImpressions` | read | Retrieve Time-Series Statistics for a Line Item. |
| `statistics.organization` | read | Retrieve an Organization\u2019s Overall Statistics. |
| `statistics.show` | read | Retrieve a Show\u2019s Overall Statistics. |
| `statistics.episode` | read | Retrieve an Episode\u2019s Overall Statistics. |
| `statistics.organizationPlays` | read | Retrieve an Organization\u2019s Play Statistics. |
| `statistics.organizationPlaysCsv` | read | Download an organization\u2019s play statistics as CSV. |
| `statistics.showPlays` | read | Retrieve a Show\u2019s Play Statistics. |
| `statistics.showPlaysCsv` | read | Download a show\u2019s play statistics as CSV. |
| `statistics.userTotals` | read | Retrieve an Organization\u2019s Users\u2019 Total Play Statistics. |
| `statistics.episodeTotals` | read | Retrieve a Show\u2019s Episodes\u2019 Total Play Statistics. |
| `statistics.episodePlays` | read | Retrieve an Episode\u2019s Play Statistics. |
| `statistics.episodePlaysCsv` | read | Download an episode\u2019s play statistics as CSV. |
| `statistics.showLikes` | read | Retrieve a Show\u2019s Likes Statistics. |
| `statistics.showLikesCsv` | read | Download a show\u2019s likes statistics as CSV. |
| `statistics.episodeLikes` | read | Retrieve an Episode\u2019s Likes Statistics. |
| `statistics.episodeLikesCsv` | read | Download an episode\u2019s likes statistics as CSV. |
| `statistics.userFollowers` | read | Retrieve a User\u2019s Followers Statistics. |
| `statistics.userFollowersCsv` | read | Download a user\u2019s followers statistics as CSV. |
| `statistics.organizationSources` | read | Retrieve an Organization\u2019s Sources Statistics. |
| `statistics.organizationSourcesCsv` | read | Download an organization\u2019s sources statistics as CSV. |
| `statistics.showSources` | read | Retrieve a Show\u2019s Sources Statistics. |
| `statistics.showSourcesCsv` | read | Download a show\u2019s sources statistics as CSV. |
| `statistics.episodeSources` | read | Retrieve an Episode\u2019s Sources Statistics. |
| `statistics.episodeSourcesCsv` | read | Download an episode\u2019s sources statistics as CSV. |
| `statistics.organizationDevices` | read | Retrieve an Organization\u2019s Devices Statistics. |
| `statistics.organizationDevicesCsv` | read | Download an organization\u2019s devices statistics as CSV. |
| `statistics.showDevices` | read | Retrieve a Show\u2019s Devices Statistics. |
| `statistics.showDevicesCsv` | read | Download a show\u2019s devices statistics as CSV. |
| `statistics.episodeDevices` | read | Retrieve an Episode\u2019s Devices Statistics. |
| `statistics.episodeDevicesCsv` | read | Download an episode\u2019s devices statistics as CSV. |
| `statistics.organizationSystems` | read | Retrieve an Organization\u2019s Operating Systems Statistics. |
| `statistics.organizationSystemsCsv` | read | Download an organization\u2019s operating systems statistics as CSV. |
| `statistics.showSystems` | read | Retrieve a Show\u2019s Operating Systems Statistics. |
| `statistics.showSystemsCsv` | read | Download a show\u2019s operating systems statistics as CSV. |
| `statistics.episodeSystems` | read | Retrieve an Episode\u2019s Operating Systems Statistics. |
| `statistics.episodeSystemsCsv` | read | Download an episode\u2019s operating systems statistics as CSV. |
| `statistics.organizationGeography` | read | Retrieve an Organization\u2019s Geographic Statistics. |
| `statistics.organizationGeographyCsv` | read | Download an organization\u2019s geographic statistics as CSV. |
| `statistics.showGeography` | read | Retrieve a Show\u2019s Geographic Statistics. |
| `statistics.showGeographyCsv` | read | Download a show\u2019s geographic statistics as CSV. |
| `statistics.showListeners` | read | Retrieve a Show\u2019s Listeners Statistics. |
| `statistics.showListenersCsv` | read | Download a show\u2019s listeners statistics as CSV. |
| `users.editProfile` | write | Edit profile text or artwork without changing the username or contact email. |
| `episodes.editDetails` | write | Edit episode metadata without changing publication, access or media. |
| `episodes.publish` | destructive | Publish a draft now by supplying the current UTC timestamp. Use YYYY-MM-DD HH:MM:SS. |
| `episodes.schedule` | destructive | Schedule an episode for a future UTC timestamp. Use YYYY-MM-DD HH:MM:SS. |
| `lineItems.rename` | write | Rename a line item without changing delivery or price. |
