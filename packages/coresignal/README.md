# @corsair-dev/coresignal

Search and collect Coresignal company, employee, job, and social post data.

## Install

```bash
pnpm add @corsair-dev/coresignal
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bulkRequests.download` | `coresignal.api.bulkRequests.download` | `destructive` | Download a completed bulk export in JSON.gz format. Files are available for 30 days after job submission. |
| `bulkRequests.listFiles` | `coresignal.api.bulkRequests.listFiles` | `read` | List the files produced by a bulk export. A pending request can return an empty file list. |
| `companies.enrich` | `coresignal.api.companies.enrich` | `read` | Collect a company record from its website or professional-profile URL. A full record costs 20 credits. |
| `companies.get` | `coresignal.api.companies.get` | `read` | Collect one company record by Coresignal ID. A full record costs 20 credits. |
| `companies.getBySlug` | `coresignal.api.companies.getBySlug` | `read` | Collect one company record by profile shorthand name. A full record costs 20 credits. |
| `companies.preview` | `coresignal.api.companies.preview` | `read` | Preview up to 20 matching company records per page for 20 credits. Set snapshot on page 1 and pass the returned snapshotToken as snapshot_token on later pages. |
| `companies.previewByFilters` | `coresignal.api.companies.previewByFilters` | `read` | Preview up to 20 matching company records per page for 20 credits. Set snapshot on page 1 and pass the returned snapshotToken as snapshot_token on later pages. |
| `companies.search` | `coresignal.api.companies.search` | `read` | Find company IDs using Elasticsearch Query DSL. Search is free. Pass nextCursor as after to advance to the next page. |
| `companies.searchByFilters` | `coresignal.api.companies.searchByFilters` | `read` | Find company IDs using named filters. Search is free. Pass nextCursor as after to advance to the next page. |
| `companies.searchSemantically` | `coresignal.api.companies.searchSemantically` | `read` | Find company IDs using semantic matching. Search is free. Pass nextCursor as after to advance to the next page. |
| `companies.startByIds` | `coresignal.api.companies.startByIds` | `destructive` | Start a paid export of company records. Each request can collect up to 100 records at up to 20 credits apiece, for a maximum of 2000 credits. Poll bulkRequests.listFiles for completion. |
| `companies.startByQuery` | `coresignal.api.companies.startByQuery` | `destructive` | Start a paid export of company records. Each request can collect up to 100 records at up to 20 credits apiece, for a maximum of 2000 credits. Poll bulkRequests.listFiles for completion. |
| `companyPosts.get` | `coresignal.api.companyPosts.get` | `read` | Collect one company post record by Coresignal ID. A full record costs 1 credits. |
| `companyPosts.search` | `coresignal.api.companyPosts.search` | `read` | Find company post IDs using Elasticsearch Query DSL. Search is free. Pass nextCursor as after to advance to the next page. |
| `companyPosts.searchByFilters` | `coresignal.api.companyPosts.searchByFilters` | `read` | Find company post IDs using named filters. Search is free. Pass nextCursor as after to advance to the next page. |
| `contacts.enrich` | `coresignal.api.contacts.enrich` | `read` | Find a verified work email by Coresignal member ID. A successful lookup costs 10 credits. |
| `employeePosts.get` | `coresignal.api.employeePosts.get` | `read` | Collect one employee post record by Coresignal ID. A full record costs 1 credits. |
| `employeePosts.search` | `coresignal.api.employeePosts.search` | `read` | Find employee post IDs using Elasticsearch Query DSL. Search is free. Pass nextCursor as after to advance to the next page. |
| `employeePosts.searchByFilters` | `coresignal.api.employeePosts.searchByFilters` | `read` | Find employee post IDs using named filters. Search is free. Pass nextCursor as after to advance to the next page. |
| `employees.enrich` | `coresignal.api.employees.enrich` | `read` | Collect a employee record from its professional-profile URL. A full record costs 20 credits. |
| `employees.fetchLiveProfile` | `coresignal.api.employees.fetchLiveProfile` | `read` | Fetch an employee profile by professional-network URL. A successful lookup costs 12 credits. Set max_age to zero to request fresh data. |
| `employees.get` | `coresignal.api.employees.get` | `read` | Collect one employee record by Coresignal ID. A full record costs 20 credits. |
| `employees.getBySlug` | `coresignal.api.employees.getBySlug` | `read` | Collect one employee record by profile shorthand name. A full record costs 20 credits. |
| `employees.preview` | `coresignal.api.employees.preview` | `read` | Preview up to 20 matching employee records per page for 20 credits. Set snapshot on page 1 and pass the returned snapshotToken as snapshot_token on later pages. |
| `employees.previewByFilters` | `coresignal.api.employees.previewByFilters` | `read` | Preview up to 20 matching employee records per page for 20 credits. Set snapshot on page 1 and pass the returned snapshotToken as snapshot_token on later pages. |
| `employees.search` | `coresignal.api.employees.search` | `read` | Find employee IDs using Elasticsearch Query DSL. Search is free. Pass nextCursor as after to advance to the next page. |
| `employees.searchByFilters` | `coresignal.api.employees.searchByFilters` | `read` | Find employee IDs using named filters. Search is free. Pass nextCursor as after to advance to the next page. |
| `employees.searchSemantically` | `coresignal.api.employees.searchSemantically` | `read` | Find employee IDs using semantic matching. Search is free. Pass nextCursor as after to advance to the next page. |
| `employees.startByIds` | `coresignal.api.employees.startByIds` | `destructive` | Start a paid export of employee records. Each request can collect up to 100 records at up to 20 credits apiece, for a maximum of 2000 credits. Poll bulkRequests.listFiles for completion. |
| `employees.startByQuery` | `coresignal.api.employees.startByQuery` | `destructive` | Start a paid export of employee records. Each request can collect up to 100 records at up to 20 credits apiece, for a maximum of 2000 credits. Poll bulkRequests.listFiles for completion. |
| `headcounts.get` | `coresignal.api.headcounts.get` | `read` | Collect one historical company headcount record by Coresignal ID. A full record costs 10 credits. |
| `headcounts.getBySlug` | `coresignal.api.headcounts.getBySlug` | `read` | Collect one historical company headcount record by profile shorthand name. A full record costs 10 credits. |
| `jobs.get` | `coresignal.api.jobs.get` | `read` | Collect one job record by Coresignal ID. A full record costs 1 credits. |
| `jobs.preview` | `coresignal.api.jobs.preview` | `read` | Preview up to 20 matching job records per page for 20 credits. Set snapshot on page 1 and pass the returned snapshotToken as snapshot_token on later pages. |
| `jobs.search` | `coresignal.api.jobs.search` | `read` | Find job IDs using Elasticsearch Query DSL. Search is free. Pass nextCursor as after to advance to the next page. |
| `jobs.searchSemantically` | `coresignal.api.jobs.searchSemantically` | `read` | Find job IDs using semantic matching. Search is free. Pass nextCursor as after to advance to the next page. |
| `jobs.startByIds` | `coresignal.api.jobs.startByIds` | `destructive` | Start a paid export of job records. Each request can collect up to 100 records at up to 1 credits apiece, for a maximum of 100 credits. Poll bulkRequests.listFiles for completion. |
| `jobs.startByQuery` | `coresignal.api.jobs.startByQuery` | `destructive` | Start a paid export of job records. Each request can collect up to 100 records at up to 1 credits apiece, for a maximum of 100 credits. Poll bulkRequests.listFiles for completion. |
| `subscriptions.delete` | `coresignal.api.subscriptions.delete` | `destructive` | Permanently delete a webhook subscription and stop its notifications. |
| `subscriptions.get` | `coresignal.api.subscriptions.get` | `read` | Read an existing webhook subscription, including its status and expiry date. |
| `subscriptions.list` | `coresignal.api.subscriptions.list` | `read` | List webhook subscriptions. Use page to retrieve another page and set expired to include expired subscriptions. |
| `subscriptions.renew` | `coresignal.api.subscriptions.renew` | `destructive` | Renew a webhook subscription for another 91 days, subject to the one-year renewal limit. |
| `subscriptions.update` | `coresignal.api.subscriptions.update` | `destructive` | Add or remove tracked profile IDs on an existing ID-list subscription. Added profiles can generate future notifications. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/coresignal

## License

Apache-2.0
