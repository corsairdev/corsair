# Buzzsprout for Corsair

Prepare private podcast episodes, attach media, publish, edit transcripts and review download statistics in Buzzsprout.

## Connect

Copy the API token under Profile → API. For OAuth use a registered Buzzsprout REST app with the api scope and the exact redirect URL. Team operations only accept an API token. MCP credentials cannot access the REST API. Use podcasts.list to get podcast_id. Create a draft with episodes.createDraft, then pass its ID as episode_id to uploads.attach. This replaces existing media, can incur overage charges and starts encoding. Check episodes.get for duration and media_type before publishing. A replacement can show the previous duration while processing. Schedule with an explicit time zone. On a failed completion check the episode before retrying. Use stats.episode with the podcast-local date and pagination.next_page. Replacing chapters erases custom images and changes their IDs.

Buzzsprout supports polling only. Media transfers use the single-file protocol up to 256 MiB. Larger multipart sessions and external MCP tools are omitted. OAuth app approval and refresh rotation have not been verified live.

To run the optional live read, set BUZZSPROUT_API_KEY and BUZZSPROUT_LIVE=1.

```ts
import { createCorsair } from "corsair/core"
import { buzzsprout } from "@corsair-dev/buzzsprout"

const sdk = createCorsair({
  plugins: [buzzsprout({key: process.env.BUZZSPROUT_API_KEY})]
})
await sdk.buzzsprout.api.podcasts.list({})
```

## Operations

| Operation | Approval level | Purpose |
|---|---|---|
| `podcasts.list` | read | List all accessible podcasts. |
| `podcasts.get` | read | Get a podcast and its feed address. |
| `podcasts.update` | write | Edit show metadata as an admin or owner. |
| `episodes.list` | read | List podcast episodes. |
| `episodes.get` | read | Check episode metadata and processing duration. |
| `episodes.createDraft` | write | Create a private episode without media. |
| `episodes.update` | write | Edit episode metadata or artwork without changing publication. |
| `episodes.setPublication` | destructive | Publish immediately, schedule for published_at or make private. |
| `contributors.list` | read | List contributors. |
| `contributors.create` | write | Create contributor. |
| `contributors.update` | write | Edit contributor. |
| `contributors.delete` | destructive | Delete the contributor and remove their credit from every episode. |
| `contributors.get` | read | Read one contributor. |
| `contributors.assign` | write | Credit the contributor on this episode. Remove the credit with contributors.unassign. |
| `contributors.unassign` | destructive | Remove from the episode without deleting the record. |
| `affiliations.list` | read | List brand affiliations. |
| `affiliations.create` | write | Create brand affiliation. |
| `affiliations.update` | write | Edit brand affiliation. |
| `affiliations.delete` | destructive | Delete the brand affiliation and remove its sponsor link from every episode. |
| `affiliations.get` | read | Read one brand affiliation. |
| `affiliations.assign` | destructive | Add to episode credits or sponsor links in RSS. |
| `affiliations.unassign` | destructive | Remove from the episode without deleting the record. |
| `feedVerifications.list` | read | List feed verifications. |
| `feedVerifications.create` | destructive | Create or replace the feed verification value. |
| `feedVerifications.update` | destructive | Edit feed verification. |
| `feedVerifications.delete` | destructive | Delete the feed verification. |
| `insertionPoints.list` | read | List insertion points. |
| `insertionPoints.create` | destructive | Create insertion point. |
| `insertionPoints.update` | destructive | Update the mid-roll time or eligibility. Omitting eligible sets it back to true. |
| `insertionPoints.delete` | destructive | Delete the insertion point. |
| `podrolls.list` | read | List podrolls. |
| `podrolls.create` | write | Create podroll. |
| `podrolls.update` | write | Edit podroll. |
| `podrolls.delete` | destructive | Delete the podroll. |
| `chapters.list` | read | List non-ad chapters. |
| `chapters.replace` | destructive | Remove and recreate all non-ad chapters, losing images and changing IDs. |
| `fanMail.list` | read | List unblocked fan mail. |
| `fanMail.getAndRead` | write | Fetch a message and mark the thread as read. |
| `fanMail.setPublished` | destructive | Publish or unpublish a listener message. |
| `fanMail.markRead` | write | Mark the thread read. |
| `fanMail.block` | destructive | Block the sender. There is no API undo. |
| `listings.list` | read | List available directories and submission status. |
| `listings.submitAll` | destructive | Submit to all remaining eligible directories. Submission accepts Amazon Music and iHeartRadio terms where applicable. Confirm the podcaster agrees. Check listings.list for completion. |
| `soundbites.get` | read | Check rendering progress. |
| `soundbites.render` | destructive | Replace the episode clip and start rendering. Check soundbites.get. |
| `soundbites.delete` | destructive | Delete the soundbite. |
| `stats.daily` | read | Count downloads by episode for the local date. |
| `stats.episode` | read | List episode downloads for a local date. |
| `team.list` | read | List team entries with an API token. |
| `team.invite` | destructive | Grant podcast access and send an invitation or notification. |
| `team.update` | destructive | Change a team role by entry ID. |
| `team.remove` | destructive | Remove podcast access by entry ID. |
| `transcripts.getSegments` | read | Read high-fidelity transcript segments. |
| `transcripts.replaceSegments` | destructive | Replace the complete high-fidelity transcript. Convert legacy types first. |
| `transcripts.get` | read | Get the public transcript and its download URL. |
| `transcripts.upload` | destructive | Publish or replace the custom transcript. |
| `transcripts.delete` | destructive | Delete the custom transcript. |
| `uploads.abort` | destructive | Abort an unfinished upload. |
| `uploads.attach` | destructive | Replace media and start encoding. Overage charges may apply. Check episodes.get after a failure and use uploads.abort with the recovery ID only for unfinished uploads. |
