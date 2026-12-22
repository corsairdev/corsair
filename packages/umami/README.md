# @corsair-dev/umami

Analyse website traffic, events and sessions in Umami Cloud and manage websites, funnels, goals and reports.

## Install

```bash
pnpm add @corsair-dev/umami
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.teams` | `umami.api.account.teams` | `read` | List my team memberships. |
| `account.websites` | `umami.api.account.websites` | `read` | List my websites. |
| `analytics.attribution` | `umami.api.analytics.attribution` | `read` | Get website attribution. |
| `analytics.breakdown` | `umami.api.analytics.breakdown` | `read` | Get website breakdown. |
| `analytics.expandedMetrics` | `umami.api.analytics.expandedMetrics` | `read` | Get detailed website metrics. |
| `analytics.heatmaps` | `umami.api.analytics.heatmaps` | `read` | Get website heatmaps. |
| `analytics.journeys` | `umami.api.analytics.journeys` | `read` | Get website journeys. |
| `analytics.metrics` | `umami.api.analytics.metrics` | `read` | Get ranked website metrics. |
| `analytics.pageviews` | `umami.api.analytics.pageviews` | `read` | Get pageviews and sessions over time. |
| `analytics.retention` | `umami.api.analytics.retention` | `read` | Get website retention. |
| `analytics.stats` | `umami.api.analytics.stats` | `read` | Get website summary statistics. |
| `analytics.utmMetrics` | `umami.api.analytics.utmMetrics` | `read` | Get website utm metrics. |
| `analytics.values` | `umami.api.analytics.values` | `read` | List website filter values. |
| `annotations.create` | `umami.api.annotations.create` | `write` | Create a website annotation. |
| `annotations.get` | `umami.api.annotations.get` | `read` | Get a website annotation. |
| `annotations.list` | `umami.api.annotations.list` | `read` | List website annotations. |
| `annotations.remove` | `umami.api.annotations.remove` | `destructive` | Delete a website annotation. |
| `annotations.update` | `umami.api.annotations.update` | `write` | Update a website annotation. |
| `boards.clone` | `umami.api.boards.clone` | `write` | Clone a board. |
| `boards.create` | `umami.api.boards.create` | `write` | Create a board. |
| `boards.get` | `umami.api.boards.get` | `read` | Get a board. |
| `boards.list` | `umami.api.boards.list` | `read` | List my boards. |
| `boards.remove` | `umami.api.boards.remove` | `destructive` | Delete a board. |
| `boards.update` | `umami.api.boards.update` | `write` | Update a board. |
| `eventData.arraySeries` | `umami.api.eventData.arraySeries` | `read` | Get event array values over time. |
| `eventData.dateSeries` | `umami.api.eventData.dateSeries` | `read` | Get the distribution of event date values. |
| `eventData.events` | `umami.api.eventData.events` | `read` | Summarize properties by event. |
| `eventData.fields` | `umami.api.eventData.fields` | `read` | List event property fields. |
| `eventData.get` | `umami.api.eventData.get` | `read` | Get an event's custom properties. |
| `eventData.list` | `umami.api.eventData.list` | `read` | List events with custom properties. |
| `eventData.numericSeries` | `umami.api.eventData.numericSeries` | `read` | Get numeric event properties over time. |
| `eventData.numericStats` | `umami.api.eventData.numericStats` | `read` | Get numeric event property statistics. |
| `eventData.pivot` | `umami.api.eventData.pivot` | `read` | List event properties in table form. |
| `eventData.properties` | `umami.api.eventData.properties` | `read` | List event property usage. |
| `eventData.propertySeries` | `umami.api.eventData.propertySeries` | `read` | Get event property values over time. |
| `eventData.stats` | `umami.api.eventData.stats` | `read` | Get event property totals. |
| `eventData.values` | `umami.api.eventData.values` | `read` | List event property values. |
| `events.list` | `umami.api.events.list` | `read` | List tracked events. |
| `events.series` | `umami.api.events.series` | `read` | Get custom event counts over time. |
| `events.stats` | `umami.api.events.stats` | `read` | Get website event statistics. |
| `funnels.create` | `umami.api.funnels.create` | `write` | Create website funnel. |
| `funnels.get` | `umami.api.funnels.get` | `read` | Get website funnel. |
| `funnels.list` | `umami.api.funnels.list` | `read` | Get website funnels. |
| `funnels.remove` | `umami.api.funnels.remove` | `destructive` | Delete website funnel. |
| `funnels.savedStats` | `umami.api.funnels.savedStats` | `read` | Get website saved funnel stats. |
| `funnels.stats` | `umami.api.funnels.stats` | `read` | Get website funnel stats. |
| `funnels.update` | `umami.api.funnels.update` | `write` | Update website funnel. |
| `goals.create` | `umami.api.goals.create` | `write` | Create website goal. |
| `goals.get` | `umami.api.goals.get` | `read` | Get website goal. |
| `goals.list` | `umami.api.goals.list` | `read` | Get website goals. |
| `goals.remove` | `umami.api.goals.remove` | `destructive` | Delete website goal. |
| `goals.savedStats` | `umami.api.goals.savedStats` | `read` | Get website saved goal stats. |
| `goals.stats` | `umami.api.goals.stats` | `read` | Get website goal stats. |
| `goals.update` | `umami.api.goals.update` | `write` | Update website goal. |
| `links.charts` | `umami.api.links.charts` | `read` | Get visitor charts for links. |
| `links.get` | `umami.api.links.get` | `read` | Get a tracked link. |
| `links.list` | `umami.api.links.list` | `read` | List my links. |
| `performance.chart` | `umami.api.performance.chart` | `read` | Get website performance chart. |
| `performance.metrics` | `umami.api.performance.metrics` | `read` | Get website performance metrics. |
| `performance.stats` | `umami.api.performance.stats` | `read` | Get website performance stats. |
| `pixels.charts` | `umami.api.pixels.charts` | `read` | Get visitor charts for tracking pixels. |
| `pixels.get` | `umami.api.pixels.get` | `read` | Get a tracking pixel. |
| `pixels.list` | `umami.api.pixels.list` | `read` | List my tracking pixels. |
| `revenue.chart` | `umami.api.revenue.chart` | `read` | Get website revenue over time. |
| `revenue.metrics` | `umami.api.revenue.metrics` | `read` | Get website revenue by dimension. |
| `revenue.sessions` | `umami.api.revenue.sessions` | `read` | List sessions with revenue. |
| `revenue.stats` | `umami.api.revenue.stats` | `read` | Get website revenue totals. |
| `segments.create` | `umami.api.segments.create` | `write` | Create a website segment or cohort. |
| `segments.get` | `umami.api.segments.get` | `read` | Get a website segment or cohort. |
| `segments.list` | `umami.api.segments.list` | `read` | List website segments and cohorts. |
| `segments.remove` | `umami.api.segments.remove` | `destructive` | Delete a website segment or cohort. |
| `segments.update` | `umami.api.segments.update` | `write` | Update a website segment or cohort. |
| `sessionData.arraySeries` | `umami.api.sessionData.arraySeries` | `read` | Get session array values over time. |
| `sessionData.dateSeries` | `umami.api.sessionData.dateSeries` | `read` | Get the distribution of session date values. |
| `sessionData.numericSeries` | `umami.api.sessionData.numericSeries` | `read` | Get numeric session properties over time. |
| `sessionData.numericStats` | `umami.api.sessionData.numericStats` | `read` | Get numeric session property statistics. |
| `sessionData.pivot` | `umami.api.sessionData.pivot` | `read` | List session properties in table form. |
| `sessionData.properties` | `umami.api.sessionData.properties` | `read` | List session property usage. |
| `sessionData.propertySeries` | `umami.api.sessionData.propertySeries` | `read` | Get session property values over time. |
| `sessionData.stats` | `umami.api.sessionData.stats` | `read` | Get activity by session property. |
| `sessionData.values` | `umami.api.sessionData.values` | `read` | List session property values. |
| `sessions.activity` | `umami.api.sessions.activity` | `read` | Get a visitor's session activity. |
| `sessions.get` | `umami.api.sessions.get` | `read` | Get a visitor session. |
| `sessions.list` | `umami.api.sessions.list` | `read` | List visitor sessions. |
| `sessions.properties` | `umami.api.sessions.properties` | `read` | Get a session's custom properties. |
| `sessions.stats` | `umami.api.sessions.stats` | `read` | Get visitor session statistics. |
| `sessions.weekly` | `umami.api.sessions.weekly` | `read` | Get traffic by weekday and hour. |
| `teams.boards` | `umami.api.teams.boards` | `read` | List a team's boards. |
| `teams.get` | `umami.api.teams.get` | `read` | Get a team. |
| `teams.links` | `umami.api.teams.links` | `read` | List a team's links. |
| `teams.list` | `umami.api.teams.list` | `read` | List my teams. |
| `teams.pixels` | `umami.api.teams.pixels` | `read` | List a team's tracking pixels. |
| `teams.websites` | `umami.api.teams.websites` | `read` | List a team's websites. |
| `websites.active` | `umami.api.websites.active` | `read` | Get active website visitors. |
| `websites.charts` | `umami.api.websites.charts` | `read` | Get visitor charts for websites. |
| `websites.create` | `umami.api.websites.create` | `write` | Create a website. |
| `websites.dateRange` | `umami.api.websites.dateRange` | `read` | Get the website's available date range. |
| `websites.get` | `umami.api.websites.get` | `read` | Get a website. |
| `websites.list` | `umami.api.websites.list` | `read` | List websites. |
| `websites.realtime` | `umami.api.websites.realtime` | `read` | Get real-time website activity. |
| `websites.remove` | `umami.api.websites.remove` | `destructive` | Delete a website. |
| `websites.update` | `umami.api.websites.update` | `write` | Update a website. |

## Auth

Store an Umami API key for each tenant or account before its first call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/umami

## License

Apache-2.0
