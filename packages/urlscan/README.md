# @corsair-dev/urlscan

Check historical malicious verdicts for observed URLs, hosts, domains and IPs. Review existing scan results, saved searches, subscriptions and incident history.

## Install

```bash
pnpm add @corsair-dev/urlscan
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.quotas` | `urlscan.api.account.quotas` | `read` | Review usage and remaining quota |
| `incidents.get` | `urlscan.api.incidents.get` | `read` | Read incident dates |
| `incidents.history` | `urlscan.api.incidents.history` | `read` | List incident state intervals |
| `malicious.domain` | `urlscan.api.malicious.domain` | `read` | Check malicious scan counts for a domain |
| `malicious.hostname` | `urlscan.api.malicious.hostname` | `read` | Check malicious scan counts for a hostname |
| `malicious.ip` | `urlscan.api.malicious.ip` | `read` | Check malicious scan counts for a ip |
| `malicious.url` | `urlscan.api.malicious.url` | `read` | Check malicious scan counts for a url |
| `results.byDomain` | `urlscan.api.results.byDomain` | `read` | Review completed scans for a page domain |
| `results.get` | `urlscan.api.results.get` | `read` | Read verdicts for an existing scan |
| `results.similar` | `urlscan.api.results.similar` | `read` | Review similar existing scans with Pro |
| `searches.list` | `urlscan.api.searches.list` | `read` | Review saved search names |
| `subscriptions.list` | `urlscan.api.subscriptions.list` | `read` | Review subscription status |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/urlscan

## License

Apache-2.0
