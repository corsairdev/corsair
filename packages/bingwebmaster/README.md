# @corsair-dev/bingwebmaster

Read Bing Webmaster analytics and crawl information and submit sites, URLs, and sitemaps with 39 operations.

## Install

```bash
pnpm add @corsair-dev/bingwebmaster
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.listPageQueries` | `bingwebmaster.api.analytics.listPageQueries` | `read` | Get Page Query Stats through the Bing Webmaster JSON API. |
| `analytics.listPages` | `bingwebmaster.api.analytics.listPages` | `read` | Get Page Stats through the Bing Webmaster JSON API. |
| `analytics.listQueries` | `bingwebmaster.api.analytics.listQueries` | `read` | Get Query Stats through the Bing Webmaster JSON API. |
| `analytics.listQueryPageDetails` | `bingwebmaster.api.analytics.listQueryPageDetails` | `read` | Get Query Page Detail Stats through the Bing Webmaster JSON API. |
| `analytics.listQueryPages` | `bingwebmaster.api.analytics.listQueryPages` | `read` | Get Query Page Stats through the Bing Webmaster JSON API. |
| `analytics.listQueryTraffic` | `bingwebmaster.api.analytics.listQueryTraffic` | `read` | Get Query Traffic Stats through the Bing Webmaster JSON API. |
| `analytics.listRankAndTraffic` | `bingwebmaster.api.analytics.listRankAndTraffic` | `read` | Get Rank And Traffic Stats through the Bing Webmaster JSON API. |
| `blockedUrls.create` | `bingwebmaster.api.blockedUrls.create` | `destructive` | Add Blocked Url through the Bing Webmaster JSON API. |
| `blockedUrls.delete` | `bingwebmaster.api.blockedUrls.delete` | `destructive` | Remove Blocked Url through the Bing Webmaster JSON API. |
| `content.getSubmissionQuota` | `bingwebmaster.api.content.getSubmissionQuota` | `read` | Get Content Submission Quota through the Bing Webmaster JSON API. |
| `content.submit` | `bingwebmaster.api.content.submit` | `destructive` | Submit Content through the Bing Webmaster JSON API. |
| `crawlIssues.list` | `bingwebmaster.api.crawlIssues.list` | `read` | Get Crawl Issues through the Bing Webmaster JSON API. |
| `crawlSettings.update` | `bingwebmaster.api.crawlSettings.update` | `write` | Save Crawl Settings through the Bing Webmaster JSON API. |
| `crawlStats.list` | `bingwebmaster.api.crawlStats.list` | `read` | Get Crawl Stats through the Bing Webmaster JSON API. |
| `deepLinks.get` | `bingwebmaster.api.deepLinks.get` | `read` | Get Deep Link through the Bing Webmaster JSON API. |
| `deepLinks.list` | `bingwebmaster.api.deepLinks.list` | `read` | Get Deep Link Algo Urls through the Bing Webmaster JSON API. |
| `feeds.delete` | `bingwebmaster.api.feeds.delete` | `destructive` | Remove Feed through the Bing Webmaster JSON API. |
| `feeds.get` | `bingwebmaster.api.feeds.get` | `read` | Get Feed Details through the Bing Webmaster JSON API. |
| `feeds.list` | `bingwebmaster.api.feeds.list` | `read` | Get Feeds through the Bing Webmaster JSON API. |
| `feeds.submit` | `bingwebmaster.api.feeds.submit` | `destructive` | Submit Feed through the Bing Webmaster JSON API. |
| `links.listCounts` | `bingwebmaster.api.links.listCounts` | `read` | Get Link Counts through the Bing Webmaster JSON API. |
| `links.listForUrl` | `bingwebmaster.api.links.listForUrl` | `read` | Get Url Links through the Bing Webmaster JSON API. |
| `queryParameters.create` | `bingwebmaster.api.queryParameters.create` | `write` | Add Query Parameter through the Bing Webmaster JSON API. |
| `queryParameters.delete` | `bingwebmaster.api.queryParameters.delete` | `destructive` | Remove Query Parameter through the Bing Webmaster JSON API. |
| `queryParameters.list` | `bingwebmaster.api.queryParameters.list` | `read` | Get Query Parameters through the Bing Webmaster JSON API. |
| `queryParameters.update` | `bingwebmaster.api.queryParameters.update` | `write` | Enable Disable Query Parameter through the Bing Webmaster JSON API. |
| `siteRoles.grant` | `bingwebmaster.api.siteRoles.grant` | `destructive` | Add Site Roles through the Bing Webmaster JSON API. |
| `siteRoles.list` | `bingwebmaster.api.siteRoles.list` | `read` | Get Site Roles through the Bing Webmaster JSON API. |
| `siteRoles.revoke` | `bingwebmaster.api.siteRoles.revoke` | `destructive` | Remove Site Role through the Bing Webmaster JSON API. |
| `sites.create` | `bingwebmaster.api.sites.create` | `write` | Add Site through the Bing Webmaster JSON API. |
| `sites.delete` | `bingwebmaster.api.sites.delete` | `destructive` | Remove Site through the Bing Webmaster JSON API. |
| `sites.list` | `bingwebmaster.api.sites.list` | `read` | Get User Sites through the Bing Webmaster JSON API. |
| `urls.get` | `bingwebmaster.api.urls.get` | `read` | Get Url Info through the Bing Webmaster JSON API. |
| `urls.getSubmissionQuota` | `bingwebmaster.api.urls.getSubmissionQuota` | `read` | Get Url Submission Quota through the Bing Webmaster JSON API. |
| `urls.getTraffic` | `bingwebmaster.api.urls.getTraffic` | `read` | Get Url Traffic Info through the Bing Webmaster JSON API. |
| `urls.listChildren` | `bingwebmaster.api.urls.listChildren` | `read` | Get Children Url Info through the Bing Webmaster JSON API. |
| `urls.listChildTraffic` | `bingwebmaster.api.urls.listChildTraffic` | `read` | Get Children Url Traffic Info through the Bing Webmaster JSON API. |
| `urls.submit` | `bingwebmaster.api.urls.submit` | `destructive` | Submit Url through the Bing Webmaster JSON API. |
| `urls.submitMany` | `bingwebmaster.api.urls.submitMany` | `destructive` | Submit Url Batch through the Bing Webmaster JSON API. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bingwebmaster

## License

Apache-2.0
