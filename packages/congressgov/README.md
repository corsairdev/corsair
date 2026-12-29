# @corsair-dev/congressgov

Track U.S. bills and resolutions, their sponsors, committee activity, amendments and published text on Congress.gov.

## Install

```bash
pnpm add @corsair-dev/congressgov
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bills.actions` | `congressgov.api.bills.actions` | `read` | Follow legislative actions in the bill history. |
| `bills.amendments` | `congressgov.api.bills.amendments` | `read` | List amendments and their latest actions. |
| `bills.byCongress` | `congressgov.api.bills.byCongress` | `read` | Browse legislation from one Congress. |
| `bills.byType` | `congressgov.api.bills.byType` | `read` | List a single type of bill or resolution in a Congress. |
| `bills.committees` | `congressgov.api.bills.committees` | `read` | Read committee referrals and activity dates. |
| `bills.cosponsors` | `congressgov.api.bills.cosponsors` | `read` | Read cosponsors and sponsorship or withdrawal dates. |
| `bills.get` | `congressgov.api.bills.get` | `read` | Read a bill, its latest action and sponsors. |
| `bills.list` | `congressgov.api.bills.list` | `read` | List bills and resolutions across Congresses. |
| `bills.related` | `congressgov.api.bills.related` | `read` | Identify related legislation and the basis for each match. |
| `bills.subjects` | `congressgov.api.bills.subjects` | `read` | Read the policy area and legislative subjects assigned by CRS. |
| `bills.summaries` | `congressgov.api.bills.summaries` | `read` | Read CRS summaries and their corresponding legislative stages. |
| `bills.textVersions` | `congressgov.api.bills.textVersions` | `read` | Find published bill text versions and document links. |
| `bills.titles` | `congressgov.api.bills.titles` | `read` | Compare short, official and popular titles. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/congressgov

## License

Apache-2.0
