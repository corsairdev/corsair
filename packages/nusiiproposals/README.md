# @corsair-dev/nusiiproposals

Manage Nusii clients, proposal drafts, pricing, templates, and activity with Corsair.

## Install

```bash
pnpm add @corsair-dev/nusiiproposals
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.me` | `nusiiproposals.api.account.me` | `read` | Read the authenticated Nusii account profile |
| `clients.create` | `nusiiproposals.api.clients.create` | `write` | Create a Nusii client record |
| `clients.delete` | `nusiiproposals.api.clients.delete` | `destructive` | Delete a Nusii client record |
| `clients.get` | `nusiiproposals.api.clients.get` | `read` | Read one Nusii client |
| `clients.list` | `nusiiproposals.api.clients.list` | `read` | List and search Nusii clients |
| `clients.update` | `nusiiproposals.api.clients.update` | `write` | Update a Nusii client record |
| `currencies.list` | `nusiiproposals.api.currencies.list` | `read` | List currencies supported by the account |
| `lineItems.create` | `nusiiproposals.api.lineItems.create` | `write` | Add a priced line item to a proposal section; changes can affect financial totals |
| `lineItems.delete` | `nusiiproposals.api.lineItems.delete` | `destructive` | Delete a priced line item |
| `lineItems.get` | `nusiiproposals.api.lineItems.get` | `read` | Read one line item |
| `lineItems.update` | `nusiiproposals.api.lineItems.update` | `write` | Change line-item pricing or choice behavior; changes can affect financial totals |
| `locales.list` | `nusiiproposals.api.locales.list` | `read` | List locales supported by Nusii |
| `pdfPageSizes.list` | `nusiiproposals.api.pdfPageSizes.list` | `read` | List available proposal PDF page sizes |
| `proposalActivities.get` | `nusiiproposals.api.proposalActivities.get` | `read` | Read one proposal activity record |
| `proposalActivities.list` | `nusiiproposals.api.proposalActivities.list` | `read` | List proposal activity records |
| `proposals.archive` | `nusiiproposals.api.proposals.archive` | `write` | Archive a Nusii proposal |
| `proposals.create` | `nusiiproposals.api.proposals.create` | `write` | Create a Nusii proposal draft |
| `proposals.delete` | `nusiiproposals.api.proposals.delete` | `destructive` | Delete a proposal; Nusii rejects deletion of accepted or signed proposals |
| `proposals.get` | `nusiiproposals.api.proposals.get` | `read` | Read one proposal and its relationships |
| `proposals.list` | `nusiiproposals.api.proposals.list` | `read` | List and filter Nusii proposals |
| `proposals.send` | `nusiiproposals.api.proposals.send` | `destructive` | Send a proposal email to recipients; plan limits may block delivery |
| `proposals.taxations.create` | `nusiiproposals.api.proposals.taxations.create` | `write` | Add a tax that changes proposal financial totals |
| `proposals.taxations.delete` | `nusiiproposals.api.proposals.taxations.delete` | `destructive` | Remove a tax from proposal pricing |
| `proposals.taxations.list` | `nusiiproposals.api.proposals.taxations.list` | `read` | List taxes applied to a proposal |
| `proposals.taxations.update` | `nusiiproposals.api.proposals.taxations.update` | `write` | Change a tax that affects proposal financial totals |
| `proposals.update` | `nusiiproposals.api.proposals.update` | `write` | Edit proposal settings, including the requested payment percentage |
| `sections.create` | `nusiiproposals.api.sections.create` | `write` | Create a proposal section |
| `sections.delete` | `nusiiproposals.api.sections.delete` | `destructive` | Delete a section and any contained line items |
| `sections.get` | `nusiiproposals.api.sections.get` | `read` | Read one section and its line-item relationships |
| `sections.lineItems.list` | `nusiiproposals.api.sections.lineItems.list` | `read` | List line items belonging to a section |
| `sections.lineItems.update` | `nusiiproposals.api.sections.lineItems.update` | `write` | Change a line item through its section route; pricing changes affect financial totals |
| `sections.list` | `nusiiproposals.api.sections.list` | `read` | List reusable, proposal, or template sections |
| `sections.update` | `nusiiproposals.api.sections.update` | `write` | Edit section text, ordering, and display settings |
| `templates.get` | `nusiiproposals.api.templates.get` | `read` | Read one proposal template |
| `templates.list` | `nusiiproposals.api.templates.list` | `read` | List proposal templates |
| `themes.list` | `nusiiproposals.api.themes.list` | `read` | List available proposal themes |
| `users.list` | `nusiiproposals.api.users.list` | `read` | List Nusii account users |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/nusiiproposals

## License

Apache-2.0
