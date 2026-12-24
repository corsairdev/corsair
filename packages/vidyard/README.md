# Vidyard for Corsair

Manage Vidyard players, videos, chapters, captions, tags, events and folders with a Dashboard API token.

## Connect

Use a folder token for the role you want to act as. Start with roles.current and organizations.list. Use page with per_page to receive a summary alongside the records. Copy the token under Admin → Integrations → API Tokens. Keep it private. Use players.create with chapters_attributes to import a video. Only give Vidyard URLs it can fetch. Check videos.status after the import. Publishing, changing a player’s visibility, updating tag lists and adding a webhook require approval. Reads omit access codes, webhook keys and API tokens. Use PATCH to change individual fields.

Dashboard media operations take source URLs and return rendition links. No direct byte upload route. Webhook registrations use a shared value without a documented body signature, so there is no event receiver. Omits duplicate UUID variants, deprecated thumbnails, script generation without a request schema and the public oEmbed API.

To run the optional live read, set VIDYARD_API_KEY and VIDYARD_LIVE=1.

```ts
import { createCorsair } from "corsair/core"
import { vidyard } from "@corsair-dev/vidyard"

const sdk = createCorsair({
  plugins: [vidyard({key: process.env.VIDYARD_API_KEY})]
})
await sdk.vidyard.api.roles.current({})
```

## Operations

| Operation | Approval level | Purpose |
|---|---|---|
| `accessManagers.list` | read | Get a list of player access managers in your account. |
| `allotments.list` | read | Fetches allotment usage and limits for an account. |
| `attributes.createDefault` | write | Create a default attribute hidden from viewers. Use attributes.setVisibilityDefault to make it public. |
| `attributes.createForPlayer` | write | Create a player attribute hidden from viewers. Use attributes.setVisibilityForPlayer to make it public. |
| `attributes.delete` | destructive | Deletes all instances of a custom attribute. |
| `attributes.deleteDefault` | destructive | Deletes a default custom attribute value. |
| `attributes.deleteForPlayer` | destructive | Deletes a custom attribute value for specified player. |
| `attributes.listDefaults` | read | Gets one or more default attributes. |
| `attributes.listForPlayer` | read | Gets the custom attributes for the specified player. |
| `attributes.list` | read | Gets one or more custom attributes. |
| `attributes.updateDefault` | write | Update custom attribute values without changing viewer access. |
| `attributes.updateForPlayer` | write | Update custom attribute values without changing viewer access. |
| `audioTracks.create` | write | Add an audio track to a video. |
| `audioTracks.get` | read | Get an audio track's status. |
| `blockedIps.create` | destructive | Create a new blacklisted ip range. |
| `blockedIps.delete` | destructive | Delete a blacklisted ip range. |
| `blockedIps.list` | read | Get a list of blacklisted ip ranges. |
| `blockedIps.get` | read | Get a single blacklisted ip range. |
| `chapters.create` | write | Create a new chapter. |
| `chapters.delete` | destructive | Delete a single Chapter. |
| `chapters.get` | read | Get a single Chapter. |
| `chapters.update` | write | Updates a single chapter. |
| `embeds.delete` | destructive | Disable user access to player embed code and prevent playback at embedded locations. Decreases account embed allotment by 1. |
| `organizationEvents.create` | destructive | Add a default event to a organization. |
| `organizationEvents.delete` | destructive | Delete a default event from an organization. |
| `organizationEvents.list` | read | Get all events belonging to your organization, with their timing information. |
| `organizationEvents.update` | write | Edit timing and styling for the organization event. |
| `events.addToPlayer` | destructive | Add an event to a player by UUID. |
| `events.create` | destructive | Create a new event. |
| `events.delete` | destructive | Delete an event. |
| `events.duplicate` | write | Make a copy of an event. |
| `events.list` | read | Get all events belonging to your organization. |
| `events.ownerMeta` | read | Get information about events attached to chapters. |
| `events.playerEventMeta` | read | Get the event metadata for a player. |
| `events.search` | read | Search for events belonging to your organization. |
| `events.get` | read | Get a single event. |
| `events.update` | destructive | Update an event. |
| `gdprRequests.create` | destructive | Submit a GDPR request to Vidyard on behalf of an account. |
| `hubCategories.list` | read | List all categories for a hub. |
| `hubs.list` | read | List all hubs. |
| `hubs.sitemap` | read | Get the sitemap url for a given hub ID. |
| `organizations.accounts` | read | View all accounts associated with auth token. |
| `organizations.list` | read | View all organizations accessible by this user. |
| `organizations.get` | read | Get a single Organization. |
| `organizations.update` | write | Update attributes on an organization. |
| `players.advancedSearch` | read | Search for players based on player properties. |
| `players.addToCategory` | destructive | Add players to a video hub category. Visitors to a live hub can see the added videos. |
| `players.listCategory` | read | Get the list of players for a category. |
| `players.create` | destructive | Create a new player. Imports media from a URL and creates a player. Check videos.status before retrying. |
| `players.createAccessCode` | destructive | Create an Access Code for Player. |
| `players.createEmbedCodes` | read | Create a player embed code (supports email personalization). |
| `players.delete` | destructive | Delete a player. |
| `players.downloadLinks` | read | Read chapter storage locations, which may be s3 URLs. Use videos.getFiles for signed download URLs. |
| `players.duplicate` | destructive | Duplicate a player. |
| `players.embedCodes` | read | Get a player's embed codes. |
| `players.list` | read | Get a list of players. |
| `players.getDefaults` | read | Get default player options for organization with :id. |
| `players.processRecordingTranscript` | destructive | Save recording transcript and generate content for the player. |
| `players.search` | read | Search for players. |
| `players.get` | read | Get a player. |
| `players.getByUuid` | read | Get a player by UUID. |
| `players.update` | destructive | Update a player. Can change sharing, playback and release dates. |
| `players.youtubePush` | destructive | Publish to YouTube. This route is deprecated. Use videos.youtubePush instead. |
| `roles.current` | read | Get the role associated with the current auth token. |
| `roles.list` | read | A list of all roles. |
| `roles.get` | read | Get a role within the current organization by id. |
| `tags.create` | write | Add one tag. Use Player or UploaderWidget because Video can give inconsistent results. A matching tag may add the video to a hub category. |
| `tags.delete` | destructive | Delete tags. |
| `tags.getPlayerTags` | read | Get all tags for a Player. |
| `tags.getTagNames` | read | Get all distinct tag names. |
| `tags.getVideoTags` | read | Legacy video tags may be inconsistent. Use tags.getPlayerTags instead. |
| `tags.list` | read | Get one or more tags. |
| `tags.get` | read | Get a single tag. |
| `tags.updatePlayerTags` | destructive | Update the tag list. This may remove omitted tags and change which videos appear in tag-based hub categories. Use tags.create to add one tag. |
| `tags.updateVideoTags` | destructive | Update legacy video tags. This may remove omitted tags and change tag-based hub listings. Vidyard warns that results can be inconsistent. Prefer tags.updatePlayerTags. |
| `teamUsers.list` | read | Gets a list of users in your account. |
| `teams.list` | read | List teams. Pass page and per_page to continue through summary.count results. |
| `thumbnails.playerSelectedThumbnails` | read | Get a player's thumbnails. |
| `thumbnails.get` | read | Legacy thumbnail lookup. Prefer thumbnails.videoThumbnails for the video. |
| `thumbnails.showVideoSelectedThumbnail` | read | Get a video's selected thumbnail. |
| `thumbnails.select` | write | Sets the player thumbnails. |
| `thumbnails.videoThumbnails` | read | Get thumbnails for a video. |
| `users.updateProfiles` | destructive | Updates user's information. |
| `users.getProfile` | read | Gets a user. |
| `users.list` | read | Gets a list of all users for a role. |
| `users.get` | read | Gets a user. |
| `captions.content` | read | Get caption VTT content. |
| `captions.getContentStatus` | read | Check VTT processing. A complete status means captions.content is ready. |
| `captions.create` | write | Add a caption track from an SRT or VTT URL and optionally make it the default. |
| `captions.delete` | destructive | Delete a caption. |
| `captions.saveDraft` | destructive | Move a complete or published caption to draft. Viewers lose access to a published caption until you publish it again. |
| `captions.list` | read | Gets all captions for a video that satisfies the provided filtering and sorting parameters (if any). |
| `captions.publish` | destructive | Publish the draft captions to viewers. |
| `captions.get` | read | Get a caption. |
| `captions.update` | destructive | Updates a caption. |
| `videos.getFiles` | read | Get the signed file urls for a video. |
| `videos.chapters` | read | All chapters containing the video. |
| `videos.create` | destructive | Create a new video. Imports media from a URL and creates a player. Check videos.status before retrying. |
| `videos.delete` | destructive | Delete the video. Vidyard deprecates this route. Use players.delete for its associated player. |
| `videos.encodingStatus` | read | Get the encoding status for a video. |
| `videos.facebookPush` | destructive | Push a video to Facebook. |
| `videos.list` | read | Get a list of videos. |
| `videos.getStatuses` | read | Create a set of video statuses from a list of video_ids. |
| `videos.get` | read | Get a video. |
| `videos.status` | read | Get the length of a video. |
| `videos.update` | destructive | Legacy endpoint. Updates can sync to YouTube or notify an approver. A later player edit can overwrite these fields. Prefer players.update. |
| `videos.youtubePush` | destructive | Push a video to YouTube. |
| `videos.youtubePushStatus` | read | Get a videos Youtube push status. |
| `videos.youtubeRepush` | destructive | Repush a video to YouTube that has failed. |
| `webhooks.createAnalytics` | destructive | Registers an analytics webhook. |
| `webhooks.createPlayer` | destructive | Registers a webhook that listens to changes on players. |
| `webhooks.deleteAnalytics` | destructive | Deletes an analytics webhook. |
| `webhooks.deletePlayer` | destructive | Delete a webhook that listens to changes on players. |
| `videos.editDetails` | write | Edit video text and turn off YouTube sync for future changes. A later player edit may overwrite the video details. Prefer players.editDetails. |
| `players.editDetails` | write | Edit descriptive text only. |

| `attributes.setVisibilityDefault` | destructive | Change viewer access to custom attribute values. |

| `attributes.setVisibilityForPlayer` | destructive | Change viewer access to custom attribute values. |
