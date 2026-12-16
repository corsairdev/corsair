# @corsair-dev/darkeye

DarkEye plugin for Corsair - check a domain against ransomware leak sites and breach, lead and stealer data with HaveIBeenRansom and Breach House

## Install

```bash
pnpm add @corsair-dev/darkeye
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `breachhouse.search` | `darkeye.api.breachhouse.search` | `read` | Breach House: free-text search across ransomware victims, breaches, leads and stealer logs, answered per source with a total and results |
| `haveibeenransom.domainLookup` | `darkeye.api.haveibeenransom.domainLookup` | `read` | HaveIBeenRansom: list the ransomware leaks and data breaches that cite a domain, one page (20 sources) at a time, optionally limited to one dataset |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/darkeye

## License

Apache-2.0
