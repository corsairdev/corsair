# @corsair-dev/predictleads

PredictLeads company intelligence, jobs, news, financing, technologies and followed companies (35 operations).

## Install

```bash
pnpm add @corsair-dev/predictleads
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getUsage` | `predictleads.api.account.getUsage` | `read` | Get API access information. |
| `account.listUsageLogs` | `predictleads.api.account.listUsageLogs` | `read` | Returns a paginated list of API access log entries for the current subscription. |
| `companies.discover` | `predictleads.api.companies.discover` | `read` | Returns a list of companies filtered by their location and size, ordered by last updated date.<br>**NOTE**: This endpoint returns an estimated count of all results. |
| `companies.follow` | `predictleads.api.companies.follow` | `write` | Follow the company from PredictLeads. |
| `companies.get` | `predictleads.api.companies.get` | `read` | Get Company from PredictLeads. |
| `companies.unfollow` | `predictleads.api.companies.unfollow` | `destructive` | Unfollow the company. |
| `connections.discoverPortfolio` | `predictleads.api.connections.discoverPortfolio` | `read` | Discover Portfolio Companies. |
| `connections.discoverPublic` | `predictleads.api.connections.discoverPublic` | `read` | Discover Public Companies Connections. |
| `connections.listForCompany` | `predictleads.api.connections.listForCompany` | `read` | Returns a list of company's Connections. |
| `extendedCompanies.discover` | `predictleads.api.extendedCompanies.discover` | `read` | Discover Extended Companies. |
| `extendedCompanies.get` | `predictleads.api.extendedCompanies.get` | `read` | Get Extended Company. |
| `extendedTechnologyDetections.get` | `predictleads.api.extendedTechnologyDetections.get` | `read` | Get a single Extended Technology Detection by ID. |
| `financingEvents.discover` | `predictleads.api.financingEvents.discover` | `read` | Discover Financing Events. |
| `financingEvents.listForCompany` | `predictleads.api.financingEvents.listForCompany` | `read` | Get Financing Events. |
| `followings.list` | `predictleads.api.followings.list` | `read` | Get followed companies. |
| `githubRepositories.discover` | `predictleads.api.githubRepositories.discover` | `read` | Discover Github Repositories. |
| `githubRepositories.listForCompany` | `predictleads.api.githubRepositories.listForCompany` | `read` | Get Github Repositories. |
| `jobOpenings.discover` | `predictleads.api.jobOpenings.discover` | `read` | Discover Job Openings. |
| `jobOpenings.get` | `predictleads.api.jobOpenings.get` | `read` | Get a single Job Opening by ID. |
| `jobOpenings.listForCompany` | `predictleads.api.jobOpenings.listForCompany` | `read` | Returns a list of company's Job Openings. |
| `newsEvents.discover` | `predictleads.api.newsEvents.discover` | `read` | Discover News Events. |
| `newsEvents.get` | `predictleads.api.newsEvents.get` | `read` | Get a single News Event by ID. |
| `newsEvents.listForCompany` | `predictleads.api.newsEvents.listForCompany` | `read` | Returns a list of company's News Events. |
| `products.discover` | `predictleads.api.products.discover` | `read` | Returns a list of Products, optionally filtered by categories, subcategories, and company IDs or domains, ordered by last seen date. |
| `products.get` | `predictleads.api.products.get` | `read` | Get a single Product by ID. |
| `products.listForCompany` | `predictleads.api.products.listForCompany` | `read` | Returns a list of company's Products. |
| `secFilings.get` | `predictleads.api.secFilings.get` | `read` | Get a single SEC Filing by ID. |
| `secFilings.listForCompany` | `predictleads.api.secFilings.listForCompany` | `read` | Returns a list of company's SEC Filings, ordered by the `filed_at`, descending. |
| `similarCompanies.listForCompany` | `predictleads.api.similarCompanies.listForCompany` | `read` | Get Similar Companies. |
| `startupPlatformPosts.discover` | `predictleads.api.startupPlatformPosts.discover` | `read` | Discover Startup Platform Posts. |
| `subpages.listForCompany` | `predictleads.api.subpages.listForCompany` | `read` | Returns a list of company's Subpages. |
| `technologies.discoverCompanies` | `predictleads.api.technologies.discoverCompanies` | `read` | Discover Companies using a Technology. |
| `technologies.get` | `predictleads.api.technologies.get` | `read` | Get a single Technology by ID or fuzzy name. |
| `technologies.list` | `predictleads.api.technologies.list` | `read` | Get all tracked Technologies. |
| `technologyDetections.listForCompany` | `predictleads.api.technologyDetections.listForCompany` | `read` | Get Technology Detections. |

## Auth

Auth: an API key and token (`api_key`, the default) or a sign-in with PredictLeads through Corsair Hub (`managed`). Set `authType` on the plugin factory to pick one. A connection uses one of the two, never both.

## Webhooks

Handles 7 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/predictleads

## License

Apache-2.0
