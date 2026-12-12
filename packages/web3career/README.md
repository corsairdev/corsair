# @corsair-dev/web3career

Search published Web3 jobs and retrieve their RSS feed.

## Install

```bash
pnpm add @corsair-dev/web3career
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `jobs.rss` | `web3career.api.jobs.rss` | `read` | Fetch the filtered RSS feed. Preserve the provider’s attribution links when displaying entries. |
| `jobs.search` | `web3career.api.jobs.search` | `read` | Search the latest job listings. Use apply_url unchanged for follow-link attribution. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/web3career

## License

Apache-2.0
