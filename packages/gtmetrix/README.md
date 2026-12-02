# @corsair-dev/gtmetrix

GTmetrix plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/gtmetrix
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `browsers.get` | `gtmetrix.api.browsers.get` | `read` | Get one browser and the test features it supports. |
| `browsers.list` | `gtmetrix.api.browsers.list` | `read` | List the browsers tests can run in, with the features each supports (Lighthouse, video, throttling, custom DNS). |
| `locations.get` | `gtmetrix.api.locations.get` | `read` | Get one test location. |
| `locations.list` | `gtmetrix.api.locations.list` | `read` | List test locations with their region, browsers and whether this account can use them. |
| `pages.alertConditions` | `gtmetrix.api.pages.alertConditions` | `read` | Get a page's performance alert conditions and recipients. |
| `pages.alertEvents` | `gtmetrix.api.pages.alertEvents` | `read` | List the performance alerts a page has triggered, newest first. |
| `pages.attachTags` | `gtmetrix.api.pages.attachTags` | `write` | Attach page tags to a page. |
| `pages.delete` | `gtmetrix.api.pages.delete` | `destructive` | Delete a page and its reports permanently. |
| `pages.deleteAlertConditions` | `gtmetrix.api.pages.deleteAlertConditions` | `destructive` | Remove all of a page's performance alert conditions. |
| `pages.detachTags` | `gtmetrix.api.pages.detachTags` | `write` | Detach page tags from a page. |
| `pages.get` | `gtmetrix.api.pages.get` | `read` | Get a page: URL, latest report, report count, monitoring frequency and tags. |
| `pages.latestReport` | `gtmetrix.api.pages.latestReport` | `read` | Get a page's latest report. |
| `pages.list` | `gtmetrix.api.pages.list` | `read` | List pages (URLs with at least one report), with paging, sorting and filters (url, monitored, page_tag). |
| `pages.performanceMonitor` | `gtmetrix.api.pages.performanceMonitor` | `write` | Set a page's monitoring frequency (hourly, daily, weekly, monthly) or turn it off. Scheduled tests use the account's monitoring allowance. |
| `pages.reports` | `gtmetrix.api.pages.reports` | `read` | List a page's reports, with paging, sorting and filters. |
| `pages.retest` | `gtmetrix.api.pages.retest` | `write` | Run a new test with a page's settings. Spends API credits like tests.start. |
| `pages.updateAlertConditions` | `gtmetrix.api.pages.updateAlertConditions` | `write` | Replace a page's performance alert conditions (up to 10) and, for Team organizations, the recipients. |
| `pageTags.attachPages` | `gtmetrix.api.pageTags.attachPages` | `write` | Attach a page tag to pages. |
| `pageTags.create` | `gtmetrix.api.pageTags.create` | `write` | Create a page tag (name, description, colour). |
| `pageTags.delete` | `gtmetrix.api.pageTags.delete` | `destructive` | Delete a page tag; it is detached from every page. |
| `pageTags.detachPages` | `gtmetrix.api.pageTags.detachPages` | `write` | Detach a page tag from pages. |
| `pageTags.get` | `gtmetrix.api.pageTags.get` | `read` | Get one page tag. |
| `pageTags.list` | `gtmetrix.api.pageTags.list` | `read` | List the page tags on this account. |
| `pageTags.update` | `gtmetrix.api.pageTags.update` | `write` | Change a page tag's name, description or colour. |
| `reports.delete` | `gtmetrix.api.reports.delete` | `destructive` | Delete a report permanently. |
| `reports.get` | `gtmetrix.api.reports.get` | `read` | Get a report: grade, scores, Core Web Vitals, timings, page size, and links to its files. |
| `reports.resource` | `gtmetrix.api.reports.resource` | `read` | Download a report file: screenshot, HAR, filmstrip, video, Lighthouse JSON, resource summary or PDF. report.pdf spends 0.2 credits (0.3 full). analysis-options includes the test's cookies and HTTP auth. |
| `reports.retest` | `gtmetrix.api.reports.retest` | `write` | Run a new test with a report's settings. Spends API credits like tests.start. |
| `simulatedDevices.get` | `gtmetrix.api.simulatedDevices.get` | `read` | Get one simulated device. |
| `simulatedDevices.list` | `gtmetrix.api.simulatedDevices.list` | `read` | List the phones and tablets a test can simulate (viewport, pixel ratio, user agent). |
| `status.get` | `gtmetrix.api.status.get` | `read` | Get the account's API credit balance, next refill and plan access. The API key GTmetrix returns as the record id is removed. |
| `tests.get` | `gtmetrix.api.tests.get` | `read` | Poll a test. While it runs this returns its state; once complete GTmetrix redirects to the report, which is returned instead. |
| `tests.list` | `gtmetrix.api.tests.list` | `read` | List tests from the last 24 hours, with paging, sorting and filters (state, source, created, browser, location). |
| `tests.start` | `gtmetrix.api.tests.start` | `write` | Start a page test. Spends API credits: 1 for Lighthouse, 0.7 legacy, 1.1 both, 0.6 metrics only, plus video and retention add-ons. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gtmetrix

## License

Apache-2.0
