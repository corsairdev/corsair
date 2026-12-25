# @corsair-dev/appcues

Publish Appcues flows, checklists, banners and surveys, manage segments, and look up what your users did.

## Install

```bash
pnpm add @corsair-dev/appcues
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `banners.get` | `appcues.api.banners.get` | `read` | Get one Banner with its status and settings. |
| `banners.list` | `appcues.api.banners.list` | `read` | List Banners, drafts and published ones. |
| `banners.publish` | `appcues.api.banners.publish` | `destructive` | Publish a Banner, so users who match its targeting see it. If it is live and has edits that aren't live yet, this may put them live, so check it in Appcues first. |
| `banners.unpublish` | `appcues.api.banners.unpublish` | `destructive` | Unpublish a Banner, so users stop seeing it. Unpublishing one that is not live is harmless. |
| `checklists.get` | `appcues.api.checklists.get` | `read` | Get one Checklist with its status and settings. |
| `checklists.list` | `appcues.api.checklists.list` | `read` | List Checklists, drafts and published ones. |
| `checklists.publish` | `appcues.api.checklists.publish` | `destructive` | Publish a Checklist, so users who match its targeting see it. If it is live and has edits that aren't live yet, this may put them live, so check it in Appcues first. |
| `checklists.unpublish` | `appcues.api.checklists.unpublish` | `destructive` | Unpublish a Checklist, so users stop seeing it. Unpublishing one that is not live is harmless. |
| `embeds.get` | `appcues.api.embeds.get` | `read` | Get one embed with its status and settings. |
| `embeds.list` | `appcues.api.embeds.list` | `read` | List Embeds, drafts and published ones. |
| `embeds.publish` | `appcues.api.embeds.publish` | `destructive` | Publish an embed, so users who match its targeting see it. If it is live and has edits that aren't live yet, this may put them live, so check it in Appcues first. |
| `embeds.unpublish` | `appcues.api.embeds.unpublish` | `destructive` | Unpublish an embed, so users stop seeing it. Unpublishing one that is not live is harmless. |
| `exports.emailEvents` | `appcues.api.exports.emailEvents` | `destructive` | Export the events of a period and email a link to the file. The link works for a week. |
| `exports.events` | `appcues.api.exports.events` | `write` | Export the events of a period to a file. No email is sent. Keep the period under a month and leave out appcues:page_view and appcues:profile_update unless you need them. Runs in the background: get the file from jobs.get with the returned job_id. |
| `filteringRules.get` | `appcues.api.filteringRules.get` | `read` | Get the list of profile properties, events and group properties that Appcues may store or must drop. An account without rules answers not found. |
| `filteringRules.replace` | `appcues.api.filteringRules.replace` | `destructive` | Replace all ingestion filtering rules of the account. Rules you leave out are gone, so read filteringRules.get first. With allow, Appcues drops everything that is not listed. |
| `flows.get` | `appcues.api.flows.get` | `read` | Get one classic Flow with its status and settings. |
| `flows.list` | `appcues.api.flows.list` | `read` | List classic Flows, drafts and published ones. Flows made in the new builder are in flowsV2.list. |
| `flows.publish` | `appcues.api.flows.publish` | `destructive` | Publish a classic Flow, so users who match its targeting see it. If it is live and has edits that aren't live yet, this may put them live, so check it in Appcues first. |
| `flows.unpublish` | `appcues.api.flows.unpublish` | `destructive` | Unpublish a classic Flow, so users stop seeing it. Unpublishing one that is not live is harmless. |
| `flowsV2.get` | `appcues.api.flowsV2.get` | `read` | Get one Flow 2.0 with its status and settings. |
| `flowsV2.list` | `appcues.api.flowsV2.list` | `read` | List Flows 2.0, drafts and published ones. Classic Flows are in flows.list. |
| `flowsV2.publish` | `appcues.api.flowsV2.publish` | `destructive` | Publish a Flow 2.0, so users who match its targeting see it. If it is live and has edits that aren't live yet, this may put them live, so check it in Appcues first. |
| `flowsV2.unpublish` | `appcues.api.flowsV2.unpublish` | `destructive` | Unpublish a Flow 2.0, so users stop seeing it. Unpublishing one that is not live is harmless. |
| `groups.addUsers` | `appcues.api.groups.addUsers` | `write` | Put users in a group. This updates each user's profile at once. The account's workflows and live experiences may react, and can message the user. |
| `groups.getProfile` | `appcues.api.groups.getProfile` | `read` | Get every property Appcues holds about one group, such as a customer company. |
| `groups.updateProfile` | `appcues.api.groups.updateProfile` | `write` | Set properties on a group's profile. A property that exists is overwritten. They count for targeting at once. An ID that doesn't exist yet creates a new group. The account's workflows and live experiences may react, and can message the user. |
| `imports.events` | `appcues.api.imports.events` | `destructive` | Record many events at once. Details go in attributes, or straight in the row. Appcues has no call to take events back. The account's workflows and live experiences may react, and can message the user. Runs in the background: check jobs.get with the returned job_id. One call takes up to 20 MB. |
| `imports.groups` | `appcues.api.imports.groups` | `destructive` | Set properties on many groups at once, one row per group. A property that exists is overwritten, and Appcues can't bring the old value back. IDs that don't exist yet create new groups. The account's workflows and live experiences may react, and can message the user. Runs in the background: check jobs.get with the returned job_id. One call takes up to 20 MB. |
| `imports.profiles` | `appcues.api.imports.profiles` | `destructive` | Set properties on many users at once, one row per user. A property that exists is overwritten, and Appcues can't bring the old value back. IDs that don't exist yet create new users. The account's workflows and live experiences may react, and can message the user. Runs in the background: check jobs.get with the returned job_id. One call takes up to 20 MB. |
| `jobs.get` | `appcues.api.jobs.get` | `read` | See whether a background job is IN_PROGRESS, COMPLETED or FAILED, and what it did. A finished export has its file here. |
| `jobs.list` | `appcues.api.jobs.list` | `read` | List recent imports, exports and other background jobs with their status. |
| `launchpads.get` | `appcues.api.launchpads.get` | `read` | Get one Launchpad with its status and settings. |
| `launchpads.list` | `appcues.api.launchpads.list` | `read` | List Launchpads, drafts and published ones. |
| `launchpads.publish` | `appcues.api.launchpads.publish` | `destructive` | Publish a Launchpad, so users who match its targeting see it. If it is live and has edits that aren't live yet, this may put them live, so check it in Appcues first. |
| `launchpads.unpublish` | `appcues.api.launchpads.unpublish` | `destructive` | Unpublish a Launchpad, so users stop seeing it. Unpublishing one that is not live is harmless. |
| `mobile.get` | `appcues.api.mobile.get` | `read` | Get one mobile experience with its status and settings. |
| `mobile.list` | `appcues.api.mobile.list` | `read` | List mobile experiences, drafts and published ones. |
| `mobile.publish` | `appcues.api.mobile.publish` | `destructive` | Publish a mobile experience, so users who match its targeting see it. If it is live and has edits that aren't live yet, this may put them live, so check it in Appcues first. |
| `mobile.unpublish` | `appcues.api.mobile.unpublish` | `destructive` | Unpublish a mobile experience, so users stop seeing it. Unpublishing one that is not live is harmless. |
| `nps.get` | `appcues.api.nps.get` | `read` | Get one NPS 2.0 survey with its status and settings. |
| `nps.list` | `appcues.api.nps.list` | `read` | List NPS 2.0 surveys, drafts and published ones. |
| `nps.publish` | `appcues.api.nps.publish` | `destructive` | Publish an NPS 2.0 survey, so users who match its targeting see it. If it is live and has edits that aren't live yet, this may put them live, so check it in Appcues first. |
| `nps.unpublish` | `appcues.api.nps.unpublish` | `destructive` | Unpublish an NPS 2.0 survey, so users stop seeing it. Unpublishing one that is not live is harmless. |
| `pins.get` | `appcues.api.pins.get` | `read` | Get one Pin with its status and settings. |
| `pins.list` | `appcues.api.pins.list` | `read` | List Pins, drafts and published ones. |
| `pins.publish` | `appcues.api.pins.publish` | `destructive` | Publish a Pin, so users who match its targeting see it. If it is live and has edits that aren't live yet, this may put them live, so check it in Appcues first. |
| `pins.unpublish` | `appcues.api.pins.unpublish` | `destructive` | Unpublish a Pin, so users stop seeing it. Unpublishing one that is not live is harmless. |
| `screenshots.get` | `appcues.api.screenshots.get` | `read` | Download screenshots of the steps of a flow or other experience as a ZIP file. Only drafts have them. |
| `sdkKeys.create` | `appcues.api.sdkKeys.create` | `destructive` | Create a key that signs end users in to the Appcues SDK. The reply is the only place this plugin shows the key. An account can have five. |
| `sdkKeys.list` | `appcues.api.sdkKeys.list` | `read` | List the keys that sign end users in to the Appcues SDK. The keys themselves are left out. |
| `sdkKeys.remove` | `appcues.api.sdkKeys.remove` | `destructive` | Delete an SDK key. Apps that still sign users in with it are refused. |
| `sdkKeys.update` | `appcues.api.sdkKeys.update` | `write` | Change the tag of an SDK key. |
| `security.disableEnforcement` | `appcues.api.security.disableEnforcement` | `destructive` | Accept SDK requests that carry no signature again. |
| `security.disableSecureIngest` | `appcues.api.security.disableSecureIngest` | `destructive` | Turn off secure data ingest for the account. Appcues doesn't say what this does to apps that already send data, so ask your developers first. |
| `security.enableEnforcement` | `appcues.api.security.enableEnforcement` | `destructive` | Require every SDK request to carry a valid SDK key signature. Apps that send none stop working with Appcues. |
| `security.enableSecureIngest` | `appcues.api.security.enableSecureIngest` | `destructive` | Turn on secure data ingest for the account. Appcues doesn't say what this does to apps that already send data, so ask your developers first. |
| `segments.addUsers` | `appcues.api.segments.addUsers` | `write` | Add users to a segment by ID. Users who are already in it are left alone. Live experiences that target the segment can start showing to them. Runs in the background: check jobs.get with the returned job_id. |
| `segments.create` | `appcues.api.segments.create` | `write` | Create an empty segment. Fill it with segments.addUsers. |
| `segments.emailMembers` | `appcues.api.segments.emailMembers` | `destructive` | Export the members of a segment and email a link to the file. |
| `segments.exportMembers` | `appcues.api.segments.exportMembers` | `write` | Export the members of a segment to a file. No email is sent. Runs in the background: get the file from jobs.get with the returned job_id. |
| `segments.get` | `appcues.api.segments.get` | `read` | Get one segment. Its members come from segments.exportMembers. |
| `segments.list` | `appcues.api.segments.list` | `read` | List user segments with their names and descriptions. |
| `segments.remove` | `appcues.api.segments.remove` | `destructive` | Permanently delete a segment. Check first which experiences target it. |
| `segments.removeUsers` | `appcues.api.segments.removeUsers` | `write` | Take users out of a segment that were added by ID. Users who match the segment by its rules stay in it. Runs in the background: check jobs.get with the returned job_id. |
| `segments.update` | `appcues.api.segments.update` | `write` | Rename a segment or change its description. Who is in it stays the same. |
| `tags.get` | `appcues.api.tags.get` | `read` | Get one tag. |
| `tags.list` | `appcues.api.tags.list` | `read` | List the tags used on experiences. |
| `users.deleteProfile` | `appcues.api.users.deleteProfile` | `destructive` | Permanently delete a user's profile. The user can then see one-time flows and dismissed banners again, and their checklists start over. Their past activity stays in analytics. Runs in the background. |
| `users.getProfile` | `appcues.api.users.getProfile` | `read` | Get every property Appcues holds about one end user. |
| `users.listEvents` | `appcues.api.users.listEvents` | `read` | List what one user did most recently, survey scores and feedback included. |
| `users.requestGdprDeletion` | `appcues.api.users.requestGdprDeletion` | `destructive` | Schedule users for GDPR deletion. This is permanent, and Appcues gives no job to follow it. |
| `users.trackEvent` | `appcues.api.users.trackEvent` | `destructive` | Record an event for a user. It counts for targeting at once and shows in analytics after a few minutes. Appcues has no call to take an event back. The account's workflows and live experiences may react, and can message the user. |
| `users.updateProfile` | `appcues.api.users.updateProfile` | `write` | Set properties on a user's profile. A property that exists is overwritten. They count for targeting at once. An ID that doesn't exist yet creates a new user. The account's workflows and live experiences may react, and can message the user. |

## Auth

Create an API key and secret in Appcues Studio under Settings → API Keys. The account ID is on the Studio account page. Accounts hosted in the EU also set `region` to `eu`.

## Webhooks

Handles 15 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/appcues

## License

Apache-2.0
