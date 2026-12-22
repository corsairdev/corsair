# @corsair-dev/unbounce

Explore landing pages, domains and page groups, inspect form fields, and manage leads and deletion requests.

## Install

```bash
pnpm add @corsair-dev/unbounce
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `unbounce.api.accounts.get` | `read` | Read a single account |
| `accounts.list` | `unbounce.api.accounts.list` | `read` | List accounts accessible to the authenticated user |
| `deletions.create` | `unbounce.api.deletions.create` | `destructive` | As account owner, request permanent deletion of selected leads or all leads in a page or date range using OAuth |
| `deletions.get` | `unbounce.api.deletions.get` | `read` | Read the status and result of a lead deletion request |
| `domains.get` | `unbounce.api.domains.get` | `read` | Get one registered custom domain |
| `domains.list` | `unbounce.api.domains.list` | `read` | List custom domains for a client |
| `leads.create` | `unbounce.api.leads.create` | `destructive` | Create a lead from a form submission and optionally record a conversion |
| `leads.delete` | `unbounce.api.leads.delete` | `destructive` | Permanently delete a single lead as account owner using OAuth |
| `leads.get` | `unbounce.api.leads.get` | `read` | Read a lead by ID without a page ID |
| `leads.getForPage` | `unbounce.api.leads.getForPage` | `read` | Retrieve a lead from a specific landing page |
| `leads.list` | `unbounce.api.leads.list` | `read` | List leads for a page, popup or sticky bar by creation date |
| `pageGroups.list` | `unbounce.api.pageGroups.list` | `read` | List page groups belonging to a client |
| `pages.get` | `unbounce.api.pages.get` | `read` | Get one landing page and current test results |
| `pages.list` | `unbounce.api.pages.list` | `read` | List accessible pages by role and optionally include test statistics |
| `pages.listForAccount` | `unbounce.api.pages.listForAccount` | `read` | List landing pages in an account |
| `pages.listForDomain` | `unbounce.api.pages.listForDomain` | `read` | List landing pages for a domain |
| `pages.listForGroup` | `unbounce.api.pages.listForGroup` | `read` | List landing pages in a page group |
| `pages.listFormFields` | `unbounce.api.pages.listFormFields` | `read` | List fields across variants, optionally including subpages |
| `pages.listForSubAccount` | `unbounce.api.pages.listForSubAccount` | `read` | List landing pages belonging to a client |
| `subAccounts.get` | `unbounce.api.subAccounts.get` | `read` | Read one client and its domain count |
| `subAccounts.list` | `unbounce.api.subAccounts.list` | `read` | List clients belonging to an account |
| `users.get` | `unbounce.api.users.get` | `read` | Read a user by ID |
| `users.me` | `unbounce.api.users.me` | `read` | Retrieve the authenticated user |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/unbounce

## License

Apache-2.0
