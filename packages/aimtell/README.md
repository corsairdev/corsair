# @corsair-dev/aimtell

Manage Aimtell web push campaigns, audience segments, sites and reporting.

## Install

```bash
pnpm add @corsair-dev/aimtell
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aliasLogs.list` | `aimtell.api.aliasLogs.list` | `read` | Fetches the Alias Log. |
| `analytics.getAll` | `aimtell.api.analytics.getAll` | `read` | Shows a report of specific metrics over time. |
| `analytics.getBySite` | `aimtell.api.analytics.getBySite` | `read` | Shows a report of specific metrics over time. |
| `apiCampaigns.getDailyResults` | `aimtell.api.apiCampaigns.getDailyResults` | `read` | Fetches API Campaign Results (by Day). |
| `apiCampaigns.list` | `aimtell.api.apiCampaigns.list` | `read` | Fetches the most recent API push campaigns for a site, newest first. A campaign is listed once Send Push Notification has processed it successfully. Requests that fail during processing are not listed. Up to the most recent 120,000 campaigns per site are retained. |
| `attributeLogs.list` | `aimtell.api.attributeLogs.list` | `read` | Fetches Attributes Logs. |
| `eventLogs.list` | `aimtell.api.eventLogs.list` | `read` | Fetches the Event Log. |
| `manualCampaigns.create` | `aimtell.api.manualCampaigns.create` | `destructive` | Create a draft or schedule a manual push campaign. A scheduled campaign sends to the chosen audience. |
| `manualCampaigns.delete` | `aimtell.api.manualCampaigns.delete` | `destructive` | Delete a specific Campaign. |
| `manualCampaigns.get` | `aimtell.api.manualCampaigns.get` | `read` | Fetches a specific MANUAL Campaign. |
| `manualCampaigns.getDailyResults` | `aimtell.api.manualCampaigns.getDailyResults` | `read` | Fetches Manual Campaign Results (by Day) Revenue for Monetized Campaigns is Included in Results. |
| `manualCampaigns.list` | `aimtell.api.manualCampaigns.list` | `read` | Enables you to fetch all MANUAL campaigns. |
| `manualCampaigns.listClicks` | `aimtell.api.manualCampaigns.listClicks` | `read` | Enables you to fetch all clicks from a MANUAL campaign, broken down on a subscriber level. |
| `manualCampaigns.listShares` | `aimtell.api.manualCampaigns.listShares` | `read` | Returns every site the manual campaign is shared with, along with the copied campaign ID on each site. Returns an empty array if the campaign is not shared. |
| `manualCampaigns.share` | `aimtell.api.manualCampaigns.share` | `destructive` | Shares this manual campaign with one or more additional sites. The campaign must target exactly one segment, and that segment must already be shared with every site listed here (see Share Segment). Edits to this campaign automatically propagate to the shared copies. To stop sharing with a site, delete the copied campaign on that site. |
| `manualCampaigns.update` | `aimtell.api.manualCampaigns.update` | `destructive` | Update or schedule a manual push campaign. For A/B campaigns include version_b when updating settings shared between variants. |
| `notificationLogs.list` | `aimtell.api.notificationLogs.list` | `read` | Fetches the most recent notification logs for a site. Note: this is a sample of notification logs; this will not return a comprehensive log of all notifications to all subscribers. Only recent notifications are retained, and on high volume sites that window can be short. |
| `notifications.send` | `aimtell.api.notifications.send` | `destructive` | Queue a web push to a specific segment, subscriber list or tracked alias. A successful response returns the queued request ID. |
| `pageviewLogs.list` | `aimtell.api.pageviewLogs.list` | `read` | Fetches Pageview Logs. |
| `pixels.create` | `aimtell.api.pixels.create` | `write` | Creates a cross domain tracking pixel. |
| `pixels.delete` | `aimtell.api.pixels.delete` | `destructive` | Deletes a cross domain tracking pixel by ID. |
| `pixels.get` | `aimtell.api.pixels.get` | `read` | Fetches a cross domain tracking pixel by ID. |
| `pixels.list` | `aimtell.api.pixels.list` | `read` | Fetches the cross domain tracking pixels for a website. |
| `pixels.update` | `aimtell.api.pixels.update` | `write` | Updates a cross domain tracking pixel by ID. |
| `promptConditions.create` | `aimtell.api.promptConditions.create` | `destructive` | Creates opt-in prompt condition Note: If autoPrompt is set to true, seconds_delay, scroll_delay, and pages_delay should be set to NULL. If autoPrompt is set to false, provide a value for only one of the delay options, setting the other two to NULL (e.g. seconds_delay = 5, scroll_delay = NULL, pages_delay = NULL) If values are set for multiple delay options, they will be evaluated in the following order: autoPrompt, scroll_delay, seconds_delay, pages_delay. |
| `promptConditions.delete` | `aimtell.api.promptConditions.delete` | `destructive` | Deletes opt-in prompt condition by ID. |
| `promptConditions.get` | `aimtell.api.promptConditions.get` | `read` | Fetches opt-in prompt condition by ID. |
| `promptConditions.getDefault` | `aimtell.api.promptConditions.getDefault` | `read` | Fetches the default opt-in prompt conditions for a website. |
| `promptConditions.list` | `aimtell.api.promptConditions.list` | `read` | Fetches all opt-in prompt conditions for a website. |
| `promptConditions.update` | `aimtell.api.promptConditions.update` | `destructive` | Updates opt-in prompt condition by ID Note: If autoPrompt is set to true, seconds_delay, scroll_delay, and pages_delay should be set to NULL. If autoPrompt is set to false, provide a value for only one of the delay options, setting the other two to NULL (e.g. seconds_delay = 5, scroll_delay = NULL, pages_delay = NULL) If values are set for multiple delay options, they will be evaluated in the following order: autoPrompt, scroll_delay, seconds_delay, pages_delay. When updating the default prompt condition, priority should be set to 0 and page should be set to *. |
| `prompts.create` | `aimtell.api.prompts.create` | `write` | Create a named browser opt-in prompt for a website. |
| `prompts.delete` | `aimtell.api.prompts.delete` | `destructive` | Deletes an opt-in prompt. |
| `prompts.get` | `aimtell.api.prompts.get` | `read` | Fetches an opt-in prompt by ID. |
| `prompts.list` | `aimtell.api.prompts.list` | `read` | Fetches all opt-in prompts for a website. |
| `prompts.update` | `aimtell.api.prompts.update` | `write` | Updates an opt-in prompt. |
| `rssCampaigns.create` | `aimtell.api.rssCampaigns.create` | `write` | Create a named RSS notification draft for a website. |
| `rssCampaigns.delete` | `aimtell.api.rssCampaigns.delete` | `destructive` | Delete a specific RSS Campaign. |
| `rssCampaigns.get` | `aimtell.api.rssCampaigns.get` | `read` | Fetches a Specific RSS Campaign. |
| `rssCampaigns.getDailyResults` | `aimtell.api.rssCampaigns.getDailyResults` | `read` | Fetches RSS Campaign Results (by Day). |
| `rssCampaigns.list` | `aimtell.api.rssCampaigns.list` | `read` | Fetches All RSS Campaigns. |
| `rssCampaigns.listShares` | `aimtell.api.rssCampaigns.listShares` | `read` | Returns every site the RSS campaign is shared with, along with the copied campaign ID on each site. Returns an empty array if the campaign is not shared. |
| `rssCampaigns.share` | `aimtell.api.rssCampaigns.share` | `destructive` | Shares this RSS campaign with one or more additional sites. The campaign must target exactly one segment, and that segment must already be shared with every site listed here (see Share Segment). Edits to this campaign automatically propagate to the shared copies. To stop sharing with a site, delete the copied campaign on that site. |
| `rssCampaigns.update` | `aimtell.api.rssCampaigns.update` | `destructive` | Update a RSS Campaign. |
| `segments.create` | `aimtell.api.segments.create` | `write` | Create a NEW Segment. |
| `segments.delete` | `aimtell.api.segments.delete` | `destructive` | Delete a specific Segment. |
| `segments.get` | `aimtell.api.segments.get` | `read` | Fetches a specific Segment. |
| `segments.getDailyCounts` | `aimtell.api.segments.getDailyCounts` | `read` | Fetches a specific Segment. |
| `segments.list` | `aimtell.api.segments.list` | `read` | Fetches all Segments for account. |
| `segments.listShares` | `aimtell.api.segments.listShares` | `read` | Returns every site this segment is shared with. Returns an empty array if the segment is not shared. |
| `segments.share` | `aimtell.api.segments.share` | `destructive` | Shares this segment with one or more additional sites, creating a matching segment on each. Sharing a segment is a prerequisite for sharing any campaign that targets it. Segments using the following conditions cannot be shared: Exists In Segment, Does Not Exist In Segment, Manual Campaign Clicked, Triggered Campaign Clicked, RSS Campaign Clicked. Returns the full shared group, including sites shared previously. |
| `segments.update` | `aimtell.api.segments.update` | `write` | Update a Specific Segment. |
| `subscribers.list` | `aimtell.api.subscribers.list` | `read` | Fetches subscribers for a given site. Optionally filter by segment or a specific subscriber. |
| `subscribers.track` | `aimtell.api.subscribers.track` | `destructive` | Record a custom event, attributes, or both for a subscriber matched by ID or a tracked alias. A custom event can trigger notifications. |
| `triggeredCampaigns.create` | `aimtell.api.triggeredCampaigns.create` | `write` | Create the draft record for a push notification triggered by a subscriber event. |
| `triggeredCampaigns.delete` | `aimtell.api.triggeredCampaigns.delete` | `destructive` | Delete a specific Event Triggered Campaign. |
| `triggeredCampaigns.get` | `aimtell.api.triggeredCampaigns.get` | `read` | Fetches Event Triggered Campaign. |
| `triggeredCampaigns.getDailyResults` | `aimtell.api.triggeredCampaigns.getDailyResults` | `read` | Fetches Event Campaign Results (by Day) Revenue for Monetized Campaigns is Included in Results. |
| `triggeredCampaigns.list` | `aimtell.api.triggeredCampaigns.list` | `read` | Fetches All Event Triggered Campaigns. |
| `triggeredCampaigns.listShares` | `aimtell.api.triggeredCampaigns.listShares` | `read` | Returns every site the triggered campaign is shared with, along with the copied campaign ID on each site. Returns an empty array if the campaign is not shared. |
| `triggeredCampaigns.share` | `aimtell.api.triggeredCampaigns.share` | `destructive` | Shares this triggered campaign with one or more additional sites. The campaign must target exactly one segment, and that segment must already be shared with every site listed here (see Share Segment). Edits to this campaign automatically propagate to the shared copies. To stop sharing with a site, delete the copied campaign on that site. |
| `triggeredCampaigns.update` | `aimtell.api.triggeredCampaigns.update` | `destructive` | Update an Event Triggered Campaign. |
| `users.getCurrent` | `aimtell.api.users.getCurrent` | `read` | Read the authenticated Aimtell profile and its account settings. |
| `users.updateCurrent` | `aimtell.api.users.updateCurrent` | `write` | Update the authenticated profile name or time zone. |
| `websiteCode.get` | `aimtell.api.websiteCode.get` | `read` | Returns Aimtell push & website tracking code. |
| `websiteKeys.list` | `aimtell.api.websiteKeys.list` | `read` | List the configuration and activation status of website keys. Private key material is omitted. |
| `websitePermissions.grant` | `aimtell.api.websitePermissions.grant` | `destructive` | Grants access to a site to a registered user by email address. |
| `websitePermissions.list` | `aimtell.api.websitePermissions.list` | `read` | Returns a list of users that have access to a site. |
| `websitePermissions.revoke` | `aimtell.api.websitePermissions.revoke` | `destructive` | Removes access to a site to a registered user by uid. |
| `websites.create` | `aimtell.api.websites.create` | `write` | Add a Website to Account. |
| `websites.delete` | `aimtell.api.websites.delete` | `destructive` | Delete a specific Website. |
| `websites.get` | `aimtell.api.websites.get` | `read` | Returns information about a website. |
| `websites.list` | `aimtell.api.websites.list` | `read` | Grabs all active websites for account. |
| `websites.update` | `aimtell.api.websites.update` | `write` | Update a Website's Name or Icon. |
| `websiteSettings.get` | `aimtell.api.websiteSettings.get` | `read` | Get a Website's Tracking Settings. |
| `websiteSettings.update` | `aimtell.api.websiteSettings.update` | `destructive` | Set the website tracking, collection, retention and notification frequency settings. |
| `websiteVariables.delete` | `aimtell.api.websiteVariables.delete` | `destructive` | Deletes a Custom Variable for a Website by Name. |
| `websiteVariables.list` | `aimtell.api.websiteVariables.list` | `read` | Gets a Website's Custom Variables. |
| `websiteVariables.upsert` | `aimtell.api.websiteVariables.upsert` | `destructive` | Creates or Updates a Custom Variable for a Website. |
| `welcomeCampaigns.get` | `aimtell.api.welcomeCampaigns.get` | `read` | Fetches the Welcome Campaign for a specific website. |
| `welcomeCampaigns.getDailyResults` | `aimtell.api.welcomeCampaigns.getDailyResults` | `read` | Fetches Welcome Campaign Results (by Day). |
| `welcomeCampaigns.upsert` | `aimtell.api.welcomeCampaigns.upsert` | `destructive` | Update a Welcome Campaign for a Specific Website. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/aimtell

## License

Apache-2.0
