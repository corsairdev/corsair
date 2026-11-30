# @corsair-dev/databuddy

Databuddy plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/databuddy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alarms.create` | `databuddy.api.alarms.create` | `write` | Creates a new alarm with destinations. |
| `alarms.delete` | `databuddy.api.alarms.delete` | `destructive` | Deletes an alarm and all its destinations. |
| `alarms.list` | `databuddy.api.alarms.list` | `read` | Returns alarms for the organization. |
| `alarms.test` | `databuddy.api.alarms.test` | `destructive` | Sends a test notification to all configured channels. |
| `alarms.update` | `databuddy.api.alarms.update` | `write` | Updates an existing alarm and its destinations. |
| `analytics.compile` | `databuddy.api.analytics.compile` | `read` | Validate and compile one analytics query without running it, returning the SQL it would run. API key scope: read:data. |
| `analytics.listQueryTypes` | `databuddy.api.analytics.listQueryTypes` | `read` | List the analytics query types (summary_metrics, top_pages, …), their allowed filters and the date presets. |
| `analytics.listWebsites` | `databuddy.api.analytics.listWebsites` | `read` | List the websites this API key can query, with their IDs for analytics.query. API key scope: read:data. |
| `analytics.query` | `databuddy.api.analytics.query` | `read` | Run one analytics report, or a batch of up to 25, for a website, link, uptime monitor or organization, with a date range or preset, filters, granularity, sorting and page/limit pagination. Check each parameter’s success field: one can fail while the others succeed. API key scope: read:data. |
| `annotations.create` | `databuddy.api.annotations.create` | `write` | Creates a new annotation. Requires website update permission. |
| `annotations.delete` | `databuddy.api.annotations.delete` | `destructive` | Soft-deletes an annotation. Requires website delete permission. |
| `annotations.getById` | `databuddy.api.annotations.getById` | `read` | Returns a single annotation added in Databuddy by id. GitHub markers have no saved copy, so their ids are refused with a bad request. Requires website read permission. |
| `annotations.githubMarkers` | `databuddy.api.annotations.githubMarkers` | `read` | Returns how far a website's GitHub chart markers reach, the production environments its linked repository deploys to, and the website's choice of environments and releases. Requires website read permission. |
| `annotations.list` | `databuddy.api.annotations.list` | `read` | Returns a website's annotations on a chart type, newest first, with the successful production deploys and published releases of its linked GitHub repository from the last 365 days, as far back as GitHub could be read (annotations.githubMarkers says how far). from, to and sources narrow the list; limit keeps the newest. GitHub markers are read-only. Requires website read permission. |
| `annotations.update` | `databuddy.api.annotations.update` | `write` | Updates an annotation. Members can update their own annotations; owners, admins and API keys can update any. |
| `apiKeys.revokeSelf` | `databuddy.api.apiKeys.revokeSelf` | `destructive` | Permanently revokes the API key sending the request, so an agent can discard a key it no longer needs or suspects has leaked. Any valid key can call this, whatever its scopes. This cannot be undone. The key that sends the request stops working at once, for every caller. |
| `apiKeys.self` | `databuddy.api.apiKeys.self` | `read` | Returns the API key sending the request: its name, organization, scopes, website access, expiry and rate limit. Never returns the secret. Any valid key can call this, whatever its scopes. |
| `apiKeys.verify` | `databuddy.api.apiKeys.verify` | `read` | Validates an API key (from header or body) and optionally checks scopes. Can be used without auth to test a key. |
| `autocomplete.get` | `databuddy.api.autocomplete.get` | `read` | Returns autocomplete suggestions for analytics filters. |
| `events.group` | `databuddy.api.events.group` | `write` | Set traits on an account such as a company or workspace (Basket /group). API key scope: track:events. |
| `events.identify` | `databuddy.api.events.identify` | `write` | Link a visitor to your own user ID and set the profile’s traits (Basket /identify). API key scope: track:events. |
| `events.track` | `databuddy.api.events.track` | `write` | Record custom events through the Basket API (basket.databuddy.cc/track), one or many in one request. Events that fail validation come back in rejected; the others are stored. API key scope: track:events. |
| `flags.create` | `databuddy.api.flags.create` | `write` | Creates a new feature flag. Requires feature flags plan and scope update permission. |
| `flags.delete` | `databuddy.api.flags.delete` | `destructive` | Soft-deletes a flag (archives it). Requires scope delete permission. |
| `flags.experimentResults` | `databuddy.api.flags.experimentResults` | `read` | Compares goal conversion across a flag's variants for visitors the random split assigned, against the control arm, since the versions or their split last changed. With several variants, significance uses Holm's correction. Boolean flags have no random split and are never significant. Requires website read permission. |
| `flags.getById` | `databuddy.api.flags.getById` | `read` | Returns a single flag by id. Requires scope read permission. |
| `flags.getByKey` | `databuddy.api.flags.getByKey` | `read` | Returns a single active flag by key. Requires scope read permission. |
| `flags.list` | `databuddy.api.flags.list` | `read` | Returns all flags for a website or organization. Requires scope read permission. |
| `flags.listChanges` | `databuddy.api.flags.listChanges` | `read` | Returns a flag's latest 50 configuration changes, newest first, with who made each one and the flag's settings before and after. Requires scope read permission. |
| `flags.stats` | `databuddy.api.flags.stats` | `read` | Returns recent feature flag evaluation stats for a website. Requires scope read permission. |
| `flags.update` | `databuddy.api.flags.update` | `write` | Updates an existing flag. Requires scope update permission. |
| `funnels.bulkAnalytics` | `databuddy.api.funnels.bulkAnalytics` | `read` | Returns conversion analytics for several funnels over one period. A funnel that can't be measured reports why instead of failing the rest. Requires website read permission. |
| `funnels.create` | `databuddy.api.funnels.create` | `write` | Creates a new funnel. Requires funnels feature and website update permission. |
| `funnels.delete` | `databuddy.api.funnels.delete` | `destructive` | Soft-deletes a funnel. Requires website delete permission. |
| `funnels.getAnalytics` | `databuddy.api.funnels.getAnalytics` | `read` | Returns funnel conversion analytics. Requires website read permission. |
| `funnels.getAnalyticsByLink` | `databuddy.api.funnels.getAnalyticsByLink` | `read` | Returns funnel analytics for the visitors who arrived through one of the organization's short links: those whose landing page carried the source, medium and campaign UTMs the link's destination sets. A link whose destination sets none has no visitors to follow. Requires website read permission. |
| `funnels.getAnalyticsByReferrer` | `databuddy.api.funnels.getAnalyticsByReferrer` | `read` | Returns funnel analytics broken down by referrer. Requires website read permission. |
| `funnels.getById` | `databuddy.api.funnels.getById` | `read` | Returns a single funnel by id; website is resolved from the funnel. Requires website read permission. |
| `funnels.list` | `databuddy.api.funnels.list` | `read` | Returns all funnels for a website. Requires website read permission. |
| `funnels.update` | `databuddy.api.funnels.update` | `write` | Updates an existing funnel. Requires website update permission. |
| `goals.bulkAnalytics` | `databuddy.api.goals.bulkAnalytics` | `read` | Returns conversion analytics for multiple goals. Requires website read permission. |
| `goals.create` | `databuddy.api.goals.create` | `write` | Creates a new conversion goal. Requires goals feature and website update permission. |
| `goals.delete` | `databuddy.api.goals.delete` | `destructive` | Soft-deletes a goal. Requires website delete permission. |
| `goals.getAnalytics` | `databuddy.api.goals.getAnalytics` | `read` | Returns conversion analytics for a single goal. Requires website read permission. |
| `goals.getById` | `databuddy.api.goals.getById` | `read` | Returns a single goal by id; website is resolved from the goal. Requires website read permission. |
| `goals.list` | `databuddy.api.goals.list` | `read` | Returns all goals for a website. Requires website read permission. |
| `goals.update` | `databuddy.api.goals.update` | `write` | Updates an existing goal. Requires website update permission. |
| `linkFolders.create` | `databuddy.api.linkFolders.create` | `write` | Creates a folder used to organize short links. Requires write:links scope. API key scope: write:links. |
| `linkFolders.delete` | `databuddy.api.linkFolders.delete` | `destructive` | Deletes a link folder and moves contained links to Unfiled. Requires write:links scope. API key scope: write:links. |
| `linkFolders.list` | `databuddy.api.linkFolders.list` | `read` | Returns folders used to organize short links inside an organization. Requires read:links scope. API key scope: read:links. |
| `linkFolders.update` | `databuddy.api.linkFolders.update` | `write` | Updates a link folder. Requires write:links scope. API key scope: write:links. |
| `links.clickCounts` | `databuddy.api.links.clickCounts` | `read` | Returns lifetime clicks and clicks in the last 7 days for up to 100 of the organization's links in one call. Links that aren't the organization's are left out. Requires read:links scope. API key scope: read:links. |
| `links.conversions` | `databuddy.api.links.conversions` | `read` | For one short link and range: the visitors who arrived on the organization's website through it, matched on exactly the UTMs its destination sets (a visit carrying any UTM the link leaves unset doesn't match), and how many of them reached each active goal and each step of the most recently changed funnels. sameUtms lists the organization's other links to that website with the same UTMs, whose visitors can't be told apart and are counted here too. For revenue from the same visitors, read revenue_overview filtered by arrived_via_link with this link's ID. Status untagged means the destination sets no UTMs; elsewhere means it isn't one of the organization's websites. Requires read:links scope and website read permission. API key scope: read:links. |
| `links.create` | `databuddy.api.links.create` | `write` | Creates a new short link. To file it, pass folderId for an existing folder, or folder ({ name, slug? }) to use the folder with that slug and create it if missing; the slug defaults to one derived from name. Requires write:links scope. API key scope: write:links. |
| `links.delete` | `databuddy.api.links.delete` | `destructive` | Deletes a link by id. Requires write:links scope. API key scope: write:links. |
| `links.get` | `databuddy.api.links.get` | `read` | Returns a single link by id; the organization is resolved from the link. Requires read:links scope. API key scope: read:links. |
| `links.list` | `databuddy.api.links.list` | `read` | Returns up to the 1000 most recent links for the organization. Optional organizationId defaults to the active organization from the session. Use the paginated endpoint for larger organizations. Requires read:links scope. API key scope: read:links. |
| `links.paginated` | `databuddy.api.links.paginated` | `read` | Returns a page of links for the organization with server-side search, sort, type filter, and offset pagination. Set includeTotal only when an exact filtered count is needed. Requires read:links scope. API key scope: read:links. |
| `links.update` | `databuddy.api.links.update` | `write` | Updates an existing link. Requires write:links scope. API key scope: write:links. |
| `organizations.clearExpiredInvitations` | `databuddy.api.organizations.clearExpiredInvitations` | `write` | Deletes expired and accepted invitations for an organization. |
| `organizations.getBillingContext` | `databuddy.api.organizations.getBillingContext` | `read` | Returns billing context for the requested website or active organization, with a free-tier fallback. |
| `organizations.getEmailNotificationSettings` | `databuddy.api.organizations.getEmailNotificationSettings` | `read` | Returns email notification settings for an organization. |
| `organizations.getPendingInvitations` | `databuddy.api.organizations.getPendingInvitations` | `read` | Returns pending invitations for an organization. |
| `organizations.getPlanUsage` | `databuddy.api.organizations.getPlanUsage` | `read` | Returns the organization's usage against its plan limits: counted resources and projected monthly uptime checks. Null when billing is off. |
| `organizations.updateAvatarSeed` | `databuddy.api.organizations.updateAvatarSeed` | `write` | Updates organization avatar seed. Requires org update permission. |
| `organizations.updateEmailNotificationSettings` | `databuddy.api.organizations.updateEmailNotificationSettings` | `write` | Updates email notification settings for an organization. Requires org update permission. |
| `replays.events` | `databuddy.api.replays.events` | `read` | Returns a page of download URLs for a session's recording. With allParts, pages run through the whole recording in playback order, with the session metadata on the first page: pass nextCursor as cursor until it is null. Without it, a page covers one part: select partId from parts and pass nextCursor as cursor within that part; metadataOnly returns status without download URLs. Requires website read permission and replay enabled. API key scope: read:data. |
| `replays.issues` | `databuddy.api.replays.issues` | `read` | Groups the last week's unanswered clicks in processed recordings by page and element, most widespread first. Requires website read permission and replay enabled for the website. API key scope: read:data. |
| `replays.list` | `databuddy.api.replays.list` | `read` | Lists recordings by identified-user email, profile id, current traits, recording start time, and behavior. Requires website read permission (read:data for API keys) and replay enabled. Check hasMore and truncated before treating results as exhaustive. API key scope: read:data. |
| `replays.recorded` | `databuddy.api.replays.recorded` | `read` | Returns the given session ids that have a processed recording, so other pages can link to the replay. Empty when session replay is off for the website. Requires website read permission. API key scope: read:data. |
| `replays.status` | `databuddy.api.replays.status` | `read` | Returns a session recording's parts and how it ended, without download URLs or session metadata, so a viewer can tell when more footage has arrived. Requires website read permission and replay enabled. API key scope: read:data. |
| `sql.query` | `databuddy.api.sql.query` | `read` | Runs one read-only ClickHouse SELECT or WITH query over the selected websites. Pass websiteId or websiteIds. All sites must belong to one organization and the caller needs read permission for each (read:data for API keys). Returns up to limit rows (default 10000, at most 50000); truncated is true when the query had more. Queries stop after 20 seconds, 5 GB read, or a 10 MB result. GET /sql/schema lists the tables and columns. API key scope: read:data. |
| `sql.schema` | `databuddy.api.sql.schema` | `read` | Lists the analytics tables and columns POST /sql/query can read, with column types and the counting rules for each table. |
| `statusPage.addMonitor` | `databuddy.api.statusPage.addMonitor` | `write` | Adds a monitor to a status page. Requires write:status_pages scope. API key scope: write:status_pages. |
| `statusPage.create` | `databuddy.api.statusPage.create` | `write` | Creates a status page. Requires write:status_pages scope. API key scope: write:status_pages. |
| `statusPage.createAssetUploadUrl` | `databuddy.api.statusPage.createAssetUploadUrl` | `write` | Returns a short-lived presigned URL for uploading a status page logo or favicon. Requires write:status_pages scope. API key scope: write:status_pages. |
| `statusPage.createIncident` | `databuddy.api.statusPage.createIncident` | `destructive` | Creates a new status page incident. Requires write:status_pages scope. Publishes the incident on the public status page. API key scope: write:status_pages. |
| `statusPage.customDomain` | `databuddy.api.statusPage.customDomain` | `read` | Returns the custom domain, the DNS records it needs, and whether each one is in place. Requires read:status_pages scope. API key scope: read:status_pages. |
| `statusPage.delete` | `databuddy.api.statusPage.delete` | `destructive` | Deletes a status page. Requires write:status_pages scope. API key scope: write:status_pages. |
| `statusPage.deleteIncident` | `databuddy.api.statusPage.deleteIncident` | `destructive` | Deletes a status page incident. Requires write:status_pages scope. API key scope: write:status_pages. |
| `statusPage.get` | `databuddy.api.statusPage.get` | `read` | Returns status page details including monitors. Requires read:status_pages scope. API key scope: read:status_pages. |
| `statusPage.getByDomain` | `databuddy.api.statusPage.getByDomain` | `read` | Get public status page by custom domain. |
| `statusPage.getBySlug` | `databuddy.api.statusPage.getBySlug` | `read` | Get public status page. |
| `statusPage.list` | `databuddy.api.statusPage.list` | `read` | Lists status pages for an organization. Requires read:status_pages scope. API key scope: read:status_pages. |
| `statusPage.listIncidents` | `databuddy.api.statusPage.listIncidents` | `read` | Lists incidents for a status page. Requires read:status_pages scope. API key scope: read:status_pages. |
| `statusPage.listPublic` | `databuddy.api.statusPage.listPublic` | `read` | List public status pages for sitemap generation. |
| `statusPage.removeMonitor` | `databuddy.api.statusPage.removeMonitor` | `write` | Removes a monitor from a status page. Requires write:status_pages scope. API key scope: write:status_pages. |
| `statusPage.reorderMonitors` | `databuddy.api.statusPage.reorderMonitors` | `write` | Sets the display order of every monitor on a status page. Requires write:status_pages scope. API key scope: write:status_pages. |
| `statusPage.setCustomDomain` | `databuddy.api.statusPage.setCustomDomain` | `write` | Sets the hostname a status page should be served on, or removes it when null. The domain serves the page only after verifyCustomDomain reports it active. Requires write:status_pages scope. API key scope: write:status_pages. |
| `statusPage.transfer` | `databuddy.api.statusPage.transfer` | `destructive` | Transfers a status page to another organization. Requires write:status_pages scope on source and target. API key scope: write:status_pages. |
| `statusPage.update` | `databuddy.api.statusPage.update` | `write` | Updates status page details. Requires write:status_pages scope. API key scope: write:status_pages. |
| `statusPage.updateIncident` | `databuddy.api.statusPage.updateIncident` | `destructive` | Posts an update to a status page incident. Requires write:status_pages scope. Publishes the update on the public status page. API key scope: write:status_pages. |
| `statusPage.updateMonitorSettings` | `databuddy.api.statusPage.updateMonitorSettings` | `write` | Updates visibility settings for a status page monitor. Requires write:status_pages scope. API key scope: write:status_pages. |
| `statusPage.verifyCustomDomain` | `databuddy.api.statusPage.verifyCustomDomain` | `read` | Checks the ownership TXT record and connects the custom domain. It goes live once its DNS points at Databuddy; until then the status is connecting. Requires write:status_pages scope. API key scope: write:status_pages. |
| `targetGroups.create` | `databuddy.api.targetGroups.create` | `write` | Creates a new target group. Requires feature flag update permission. |
| `targetGroups.delete` | `databuddy.api.targetGroups.delete` | `destructive` | Soft-deletes a target group. Requires feature flag delete permission. |
| `targetGroups.list` | `databuddy.api.targetGroups.list` | `read` | Returns all target groups for a website. Requires feature flag read permission. |
| `targetGroups.update` | `databuddy.api.targetGroups.update` | `write` | Updates an existing target group. Requires feature flag update permission. |
| `tracker.getCurrentVersions` | `databuddy.api.tracker.getCurrentVersions` | `read` | Returns the current tracker script versions with SRI hashes. |
| `tracker.listVersions` | `databuddy.api.tracker.listVersions` | `read` | Returns all tracker script versions. |
| `uptime.createSchedule` | `databuddy.api.uptime.createSchedule` | `write` | Creates an uptime monitor. Requires write:monitors scope. API key scope: write:monitors. |
| `uptime.deleteSchedule` | `databuddy.api.uptime.deleteSchedule` | `destructive` | Deletes an uptime schedule. Requires write:monitors scope. API key scope: write:monitors. |
| `uptime.getSchedule` | `databuddy.api.uptime.getSchedule` | `read` | Returns schedule with BullMQ scheduler status. Requires read:monitors scope. API key scope: read:monitors. |
| `uptime.getScheduleByWebsiteId` | `databuddy.api.uptime.getScheduleByWebsiteId` | `read` | Returns uptime schedule for a website with BullMQ scheduler status. Requires read:monitors scope. API key scope: read:monitors. |
| `uptime.listSchedules` | `databuddy.api.uptime.listSchedules` | `read` | Returns uptime schedules for one organization or all accessible organizations. Requires read:monitors scope. API key scope: read:monitors. |
| `uptime.manualCheck` | `databuddy.api.uptime.manualCheck` | `write` | Triggers an immediate uptime check for a monitor. Monitor must not be paused. Requires write:monitors scope. API key scope: write:monitors. |
| `uptime.pauseSchedule` | `databuddy.api.uptime.pauseSchedule` | `write` | Pauses an uptime schedule. Requires write:monitors scope. API key scope: write:monitors. |
| `uptime.resumeSchedule` | `databuddy.api.uptime.resumeSchedule` | `write` | Resumes an uptime schedule. Requires write:monitors scope. API key scope: write:monitors. |
| `uptime.transfer` | `databuddy.api.uptime.transfer` | `destructive` | Transfers an uptime monitor to another organization. Requires write:monitors scope on source and target. API key scope: write:monitors. |
| `uptime.updateSchedule` | `databuddy.api.uptime.updateSchedule` | `write` | Updates an uptime schedule. Requires write:monitors scope. API key scope: write:monitors. |
| `visitorData.delete` | `databuddy.api.visitorData.delete` | `destructive` | Erases everything stored about one visitor of a website: events, identity, traits, and replays. While earlier deletions are still being applied, answers 429 with Retry-After and records nothing; send the same request again then. Requires visitor data delete permission (delete:visitor_data or manage:websites for API keys). API key scope: delete:visitor_data. |
| `visitorData.deleteGroup` | `databuddy.api.visitorData.deleteGroup` | `destructive` | Erases what was recorded for one group of a website, such as a deleted customer organization: page views, custom events, and outgoing link clicks whose group_<type> property is the key, the group's traits, and the account labels and review derived from them. The people in the group are not erased; delete each one's visitor data separately. An event carrying the key is erased whole, including any other group properties it has. While earlier deletions are still being applied, answers 429 with Retry-After and records nothing; send the same request again then. Requires visitor data delete permission (delete:visitor_data or manage:websites for API keys). API key scope: delete:visitor_data. |
| `visitorData.deletionStatus` | `databuddy.api.visitorData.deletionStatus` | `read` | Reports whether a visitor data deletion has finished. Completed means the reapply window closed and nothing the request covers remains. Requires visitor data delete permission (delete:visitor_data or manage:websites for API keys). API key scope: delete:visitor_data. |
| `visitorData.export` | `databuddy.api.visitorData.export` | `read` | Exports everything stored about one visitor of a website, for an access or portability request. Requires website delete permission. API key scope: manage:websites. |
| `visitorData.groupDeletionStatus` | `databuddy.api.visitorData.groupDeletionStatus` | `read` | Reports whether a group data deletion has finished. Completed means the reapply window closed and nothing the request covers remains. Requires visitor data delete permission (delete:visitor_data or manage:websites for API keys). API key scope: delete:visitor_data. |
| `websites.agentInstallProgress` | `databuddy.api.websites.agentInstallProgress` | `read` | Reads the latest install report a coding agent posted for a website, or for one setup session when setupSession is given. Requires website read permission. |
| `websites.checkAgentSetup` | `databuddy.api.websites.checkAgentSetup` | `read` | Requests the website's homepage and llms.txt as GPTBot and reports whether each request was recorded through @databuddy/sdk/agents or a Vercel log drain, the HTTP status each request got, and which bot protection blocked it. Also reports the homepage status for a regular browser, so a bot rule can be told apart from a site that is down. Requires website read permission. |
| `websites.checkAiRobots` | `databuddy.api.websites.checkAiRobots` | `read` | Reads the website's robots.txt and reports, for each AI crawler user agent, whether it is allowed, partly blocked, or blocked, and since when a blocked crawler has been blocked. Requires website read permission. |
| `websites.create` | `databuddy.api.websites.create` | `write` | Creates a website. Requires organization create permission. |
| `websites.delete` | `databuddy.api.websites.delete` | `destructive` | Deletes a website. Requires delete permission. |
| `websites.exportDownload` | `databuddy.api.websites.exportDownload` | `read` | Downloads analytics export. Requires read permission. |
| `websites.getById` | `databuddy.api.websites.getById` | `read` | Returns a website by id. Requires website read permission. |
| `websites.getPublicSummary` | `databuddy.api.websites.getPublicSummary` | `read` | Returns minimal public-overview metadata for a website (id, domain, name, status, reporting timezone). Public websites only. |
| `websites.isTrackingSetup` | `databuddy.api.websites.isTrackingSetup` | `read` | Checks if tracking is set up for a website. Requires website read permission. |
| `websites.list` | `databuddy.api.websites.list` | `read` | Returns websites for the active organization. |
| `websites.listWithCharts` | `databuddy.api.websites.listWithCharts` | `read` | Returns websites with chart data and active users. |
| `websites.setupStatus` | `databuddy.api.websites.setupStatus` | `read` | What a website sent for each feature over the last 30 days: page views and how many came from identified visitors, Web Vitals, errors, custom events from browsers and from servers, outgoing link clicks, AI crawler reads reported by its server, payments and how many carry a visitor, session recordings, and accounts sent with group(). Requires website read permission. |
| `websites.togglePublic` | `databuddy.api.websites.togglePublic` | `destructive` | Toggles website public/private. Requires update permission. Making a website public lets anyone read its overview analytics. |
| `websites.trackingRequests` | `databuddy.api.websites.trackingRequests` | `read` | What a website sent over the last 7 days: events counted, and event requests turned away (one request can carry several events), grouped by why: bots, excluded by its own rules, from another domain, outside its IP allowlist, unreadable data with the most common field problem, or other. Requires website read permission. |
| `websites.transfer` | `databuddy.api.websites.transfer` | `destructive` | Transfers a website to another organization. |
| `websites.transferToOrganization` | `databuddy.api.websites.transferToOrganization` | `destructive` | Transfers website to target organization. |
| `websites.update` | `databuddy.api.websites.update` | `write` | Updates a website. Requires update permission. |
| `websites.updateSettings` | `databuddy.api.websites.updateSettings` | `write` | Updates website settings. Requires update permission. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/databuddy

## License

Apache-2.0
