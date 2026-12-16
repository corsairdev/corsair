# @corsair-dev/prospeo

Prospeo person and company enrichment, search, filter suggestions and account credits (8 operations).

## Install

```bash
pnpm add @corsair-dev/prospeo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `prospeo.api.account.get` | `read` | Read your Prospeo plan, balance and credit renewal date. |
| `companies.enrich` | `prospeo.api.companies.enrich` | `read` | Enrich a single company record. |
| `companies.enrichMany` | `prospeo.api.companies.enrichMany` | `read` | Enrich up to 50 company records synchronously. |
| `companies.search` | `prospeo.api.companies.search` | `read` | Search companies with page and filter controls. |
| `filters.suggest` | `prospeo.api.filters.suggest` | `read` | Find supported search filter values. |
| `people.enrich` | `prospeo.api.people.enrich` | `read` | Enrich a single person record. |
| `people.enrichMany` | `prospeo.api.people.enrichMany` | `read` | Enrich up to 50 person records synchronously. |
| `people.search` | `prospeo.api.people.search` | `read` | Search people with page and filter controls. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/prospeo

## License

Apache-2.0
