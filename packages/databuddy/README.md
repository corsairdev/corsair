# @corsair-dev/databuddy

Databuddy plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/databuddy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alarms.create` | `databuddy.api.alarms.create` | `write` | Create alarm |
| `alarms.delete` | `databuddy.api.alarms.delete` | `destructive` | Delete alarm |
| `alarms.list` | `databuddy.api.alarms.list` | `read` | List alarms |
| `alarms.test` | `databuddy.api.alarms.test` | `destructive` | Test alarm |
| `alarms.update` | `databuddy.api.alarms.update` | `write` | Update alarm |
| `analytics.listQueryTypes` | `databuddy.api.analytics.listQueryTypes` | `read` | List available analytics query types and date presets. |
| `analytics.query` | `databuddy.api.analytics.query` | `read` | Run Databuddy analytics queries with date ranges, filters, and pagination. |
| `annotations.create` | `databuddy.api.annotations.create` | `write` | Create annotation |
| `annotations.delete` | `databuddy.api.annotations.delete` | `destructive` | Delete annotation |
| `annotations.getById` | `databuddy.api.annotations.getById` | `read` | Get annotation |
| `annotations.githubMarkers` | `databuddy.api.annotations.githubMarkers` | `read` | GitHub marker coverage |
| `annotations.list` | `databuddy.api.annotations.list` | `read` | List annotations |
| `annotations.update` | `databuddy.api.annotations.update` | `write` | Update annotation |
| `apiKeys.self` | `databuddy.api.apiKeys.self` | `read` | Describe this API key |
| `flags.create` | `databuddy.api.flags.create` | `write` | Create flag |
| `flags.delete` | `databuddy.api.flags.delete` | `destructive` | Delete flag |
| `flags.experimentResults` | `databuddy.api.flags.experimentResults` | `read` | Get flag experiment results |
| `flags.getById` | `databuddy.api.flags.getById` | `read` | Get flag by ID |
| `flags.getByKey` | `databuddy.api.flags.getByKey` | `read` | Get flag by key |
| `flags.list` | `databuddy.api.flags.list` | `read` | List flags |
| `flags.listChanges` | `databuddy.api.flags.listChanges` | `read` | List flag changes |
| `flags.stats` | `databuddy.api.flags.stats` | `read` | Get flag evaluation stats |
| `flags.update` | `databuddy.api.flags.update` | `write` | Update flag |
| `funnels.bulkAnalytics` | `databuddy.api.funnels.bulkAnalytics` | `read` | Get bulk funnel analytics |
| `funnels.create` | `databuddy.api.funnels.create` | `write` | Create funnel |
| `funnels.delete` | `databuddy.api.funnels.delete` | `destructive` | Delete funnel |
| `funnels.getAnalytics` | `databuddy.api.funnels.getAnalytics` | `read` | Get funnel analytics |
| `funnels.getAnalyticsByLink` | `databuddy.api.funnels.getAnalyticsByLink` | `read` | Get funnel analytics by link |
| `funnels.getAnalyticsByReferrer` | `databuddy.api.funnels.getAnalyticsByReferrer` | `read` | Get funnel analytics by referrer |
| `funnels.getById` | `databuddy.api.funnels.getById` | `read` | Get funnel |
| `funnels.list` | `databuddy.api.funnels.list` | `read` | List funnels |
| `funnels.update` | `databuddy.api.funnels.update` | `write` | Update funnel |
| `goals.bulkAnalytics` | `databuddy.api.goals.bulkAnalytics` | `read` | Get bulk goal analytics |
| `goals.create` | `databuddy.api.goals.create` | `write` | Create goal |
| `goals.delete` | `databuddy.api.goals.delete` | `destructive` | Delete goal |
| `goals.getAnalytics` | `databuddy.api.goals.getAnalytics` | `read` | Get goal analytics |
| `goals.getById` | `databuddy.api.goals.getById` | `read` | Get goal |
| `goals.list` | `databuddy.api.goals.list` | `read` | List goals |
| `goals.update` | `databuddy.api.goals.update` | `write` | Update goal |
| `linkFolders.create` | `databuddy.api.linkFolders.create` | `write` | Create link folder |
| `linkFolders.delete` | `databuddy.api.linkFolders.delete` | `destructive` | Delete link folder |
| `linkFolders.list` | `databuddy.api.linkFolders.list` | `read` | List link folders |
| `linkFolders.update` | `databuddy.api.linkFolders.update` | `write` | Update link folder |
| `links.clickCounts` | `databuddy.api.links.clickCounts` | `read` | Count link clicks |
| `links.conversions` | `databuddy.api.links.conversions` | `read` | Get a link's conversions |
| `links.create` | `databuddy.api.links.create` | `write` | Create link |
| `links.delete` | `databuddy.api.links.delete` | `destructive` | Delete link |
| `links.get` | `databuddy.api.links.get` | `read` | Get link |
| `links.list` | `databuddy.api.links.list` | `read` | List links |
| `links.paginated` | `databuddy.api.links.paginated` | `read` | List links (paginated) |
| `links.update` | `databuddy.api.links.update` | `write` | Update link |
| `replays.events` | `databuddy.api.replays.events` | `read` | Get a session recording |
| `replays.issues` | `databuddy.api.replays.issues` | `read` | List elements that fail to answer clicks |
| `replays.list` | `databuddy.api.replays.list` | `read` | List recorded sessions |
| `replays.recorded` | `databuddy.api.replays.recorded` | `read` | Find which sessions have a recording |
| `replays.status` | `databuddy.api.replays.status` | `read` | Check a recording for new footage |
| `sql.query` | `databuddy.api.sql.query` | `read` | Run read-only SQL on selected websites |
| `sql.schema` | `databuddy.api.sql.schema` | `read` | List the tables SQL can read |
| `statusPage.addMonitor` | `databuddy.api.statusPage.addMonitor` | `write` | Add a monitor to a status page |
| `statusPage.create` | `databuddy.api.statusPage.create` | `write` | Create status page |
| `statusPage.createAssetUploadUrl` | `databuddy.api.statusPage.createAssetUploadUrl` | `write` | Create an asset upload URL |
| `statusPage.createIncident` | `databuddy.api.statusPage.createIncident` | `destructive` | Create a new incident |
| `statusPage.customDomain` | `databuddy.api.statusPage.customDomain` | `read` | Get custom domain setup |
| `statusPage.delete` | `databuddy.api.statusPage.delete` | `destructive` | Delete status page |
| `statusPage.deleteIncident` | `databuddy.api.statusPage.deleteIncident` | `destructive` | Delete an incident |
| `statusPage.get` | `databuddy.api.statusPage.get` | `read` | Get status page details including monitors |
| `statusPage.getByDomain` | `databuddy.api.statusPage.getByDomain` | `read` | Get public status page by custom domain |
| `statusPage.getBySlug` | `databuddy.api.statusPage.getBySlug` | `read` | Get public status page |
| `statusPage.list` | `databuddy.api.statusPage.list` | `read` | List status pages for organization |
| `statusPage.listIncidents` | `databuddy.api.statusPage.listIncidents` | `read` | List incidents for a status page |
| `statusPage.listPublic` | `databuddy.api.statusPage.listPublic` | `read` | List public status pages for sitemap generation |
| `statusPage.removeMonitor` | `databuddy.api.statusPage.removeMonitor` | `write` | Remove a monitor from a status page |
| `statusPage.reorderMonitors` | `databuddy.api.statusPage.reorderMonitors` | `write` | Reorder the monitors on a status page |
| `statusPage.setCustomDomain` | `databuddy.api.statusPage.setCustomDomain` | `write` | Set or remove a status page custom domain |
| `statusPage.transfer` | `databuddy.api.statusPage.transfer` | `destructive` | Transfer status page to another organization |
| `statusPage.update` | `databuddy.api.statusPage.update` | `write` | Update status page details |
| `statusPage.updateIncident` | `databuddy.api.statusPage.updateIncident` | `destructive` | Post an update to an incident |
| `statusPage.updateMonitorSettings` | `databuddy.api.statusPage.updateMonitorSettings` | `write` | Update visibility settings for a status page monitor |
| `statusPage.verifyCustomDomain` | `databuddy.api.statusPage.verifyCustomDomain` | `write` | Verify a status page custom domain |
| `targetGroups.create` | `databuddy.api.targetGroups.create` | `write` | Create target group |
| `targetGroups.delete` | `databuddy.api.targetGroups.delete` | `destructive` | Delete target group |
| `targetGroups.list` | `databuddy.api.targetGroups.list` | `read` | List target groups |
| `targetGroups.update` | `databuddy.api.targetGroups.update` | `write` | Update target group |
| `tracker.getCurrentVersions` | `databuddy.api.tracker.getCurrentVersions` | `read` | Get current tracker versions |
| `tracker.listVersions` | `databuddy.api.tracker.listVersions` | `read` | List all tracker versions |
| `uptime.createSchedule` | `databuddy.api.uptime.createSchedule` | `write` | Create schedule |
| `uptime.deleteSchedule` | `databuddy.api.uptime.deleteSchedule` | `destructive` | Delete schedule |
| `uptime.getSchedule` | `databuddy.api.uptime.getSchedule` | `read` | Get schedule |
| `uptime.getScheduleByWebsiteId` | `databuddy.api.uptime.getScheduleByWebsiteId` | `read` | Get schedule by website |
| `uptime.listSchedules` | `databuddy.api.uptime.listSchedules` | `read` | List schedules |
| `uptime.manualCheck` | `databuddy.api.uptime.manualCheck` | `write` | Manual check |
| `uptime.pauseSchedule` | `databuddy.api.uptime.pauseSchedule` | `write` | Pause schedule |
| `uptime.resumeSchedule` | `databuddy.api.uptime.resumeSchedule` | `write` | Resume schedule |
| `uptime.transfer` | `databuddy.api.uptime.transfer` | `destructive` | Transfer monitor |
| `uptime.updateSchedule` | `databuddy.api.uptime.updateSchedule` | `write` | Update schedule |
| `websites.create` | `databuddy.api.websites.create` | `write` | Create website |
| `websites.delete` | `databuddy.api.websites.delete` | `destructive` | Delete website |
| `websites.getById` | `databuddy.api.websites.getById` | `read` | Get website |
| `websites.getPublicSummary` | `databuddy.api.websites.getPublicSummary` | `read` | Get public website summary |
| `websites.list` | `databuddy.api.websites.list` | `read` | List websites the Databuddy API key can access. |
| `websites.listManaged` | `databuddy.api.websites.listManaged` | `read` | List websites |
| `websites.listWithCharts` | `databuddy.api.websites.listWithCharts` | `read` | List websites with charts |
| `websites.setupStatus` | `databuddy.api.websites.setupStatus` | `read` | Check what each feature receives |
| `websites.togglePublic` | `databuddy.api.websites.togglePublic` | `destructive` | Toggle public |
| `websites.update` | `databuddy.api.websites.update` | `write` | Update website |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/databuddy

## License

Apache-2.0
