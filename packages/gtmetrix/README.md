# @corsair-dev/gtmetrix

GTmetrix plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/gtmetrix
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `browsers.get` | `gtmetrix.api.browsers.get` | `read` | Get one GTmetrix browser. Page URLs and report files are not stored. |
| `browsers.list` | `gtmetrix.api.browsers.list` | `read` | List GTmetrix browsers. Page URLs and report files are not stored. |
| `locations.get` | `gtmetrix.api.locations.get` | `read` | Get one GTmetrix test location. Page URLs and report files are not stored. |
| `locations.list` | `gtmetrix.api.locations.list` | `read` | List GTmetrix test locations. Page URLs and report files are not stored. |
| `pages.delete` | `gtmetrix.api.pages.delete` | `destructive` | Delete a GTmetrix page. |
| `pages.get` | `gtmetrix.api.pages.get` | `read` | Get one GTmetrix page. Page URLs and report files are not stored. |
| `pages.latestReport` | `gtmetrix.api.pages.latestReport` | `read` | Get the latest report for a GTmetrix page. Page URLs and report files are not stored. |
| `pages.list` | `gtmetrix.api.pages.list` | `read` | List GTmetrix pages. Page URLs and report files are not stored. |
| `pages.reports` | `gtmetrix.api.pages.reports` | `read` | List reports for a GTmetrix page. Page URLs and report files are not stored. |
| `pages.retest` | `gtmetrix.api.pages.retest` | `write` | Retest a GTmetrix page. Page URLs and report files are not stored. |
| `reports.delete` | `gtmetrix.api.reports.delete` | `destructive` | Delete a GTmetrix report. |
| `reports.get` | `gtmetrix.api.reports.get` | `read` | Get one GTmetrix report. Page URLs and report files are not stored. |
| `reports.resource` | `gtmetrix.api.reports.resource` | `read` | Fetch a GTmetrix report file and discard the bytes. Page URLs and report files are not stored. |
| `reports.retest` | `gtmetrix.api.reports.retest` | `write` | Retest a GTmetrix report. Page URLs and report files are not stored. |
| `simulatedDevices.get` | `gtmetrix.api.simulatedDevices.get` | `read` | Get one GTmetrix simulated device. Page URLs and report files are not stored. |
| `simulatedDevices.list` | `gtmetrix.api.simulatedDevices.list` | `read` | List GTmetrix simulated devices. Page URLs and report files are not stored. |
| `status.get` | `gtmetrix.api.status.get` | `read` | Get the GTmetrix account status. Page URLs and report files are not stored. |
| `tests.get` | `gtmetrix.api.tests.get` | `read` | Get one GTmetrix test. Page URLs and report files are not stored. |
| `tests.list` | `gtmetrix.api.tests.list` | `read` | List recent GTmetrix tests. Page URLs and report files are not stored. |
| `tests.start` | `gtmetrix.api.tests.start` | `write` | Start a GTmetrix test. The page URL is sent to the API and is not stored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use. The key is the HTTP Basic username and the password is empty.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gtmetrix

## License

Apache-2.0
