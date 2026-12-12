# @corsair-dev/airtop

Manage Airtop browser sessions, windows, and page extraction.

## Install

```bash
pnpm add @corsair-dev/airtop
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `extraction.paginate` | `airtop.api.extraction.paginate` | `destructive` | Collect information across pages with optional output schema and processing limits. |
| `extraction.query` | `airtop.api.extraction.query` | `destructive` | Ask Airtop to extract fields from the current page. |
| `extraction.scrape` | `airtop.api.extraction.scrape` | `destructive` | Extract the title and text content from the current page. |
| `extraction.screenshot` | `airtop.api.extraction.screenshot` | `destructive` | Capture a browser viewport screenshot with inline image data. |
| `extraction.summarize` | `airtop.api.extraction.summarize` | `destructive` | Summarize the currently displayed page with a billed Airtop AI request. |
| `sessions.create` | `airtop.api.sessions.create` | `destructive` | Start a billed browser session with a configurable inactivity timeout. |
| `sessions.get` | `airtop.api.sessions.get` | `read` | Get a browser session’s state and usage. |
| `sessions.list` | `airtop.api.sessions.list` | `read` | List browser sessions and return nextOffset, hasMore and the total count. |
| `sessions.terminate` | `airtop.api.sessions.terminate` | `destructive` | End a browser session and close its windows. |
| `windows.close` | `airtop.api.windows.close` | `destructive` | Close an open browser window. |
| `windows.create` | `airtop.api.windows.create` | `destructive` | Open a new window in a browser session, optionally preloaded with a webpage. |
| `windows.get` | `airtop.api.windows.get` | `read` | Get one window’s identifier and target metadata. |
| `windows.list` | `airtop.api.windows.list` | `read` | List the IDs of windows open in a session. |
| `windows.navigate` | `airtop.api.windows.navigate` | `destructive` | Load a webpage in a browser window with an optional wait condition. |

## Auth

Create a key in the [Airtop Developer Portal](https://portal.airtop.ai/api-keys) and provide it as the factory `key` or store it for the Airtop account. Browser sessions and extraction can consume credits. Call `sessions.terminate` once a session is finished.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/airtop

## License

Apache-2.0
