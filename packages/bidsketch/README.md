# @corsair-dev/bidsketch

Manage Bidsketch clients, proposals, templates, sections, fees and webhook subscriptions.

## Install

```bash
pnpm add @corsair-dev/bidsketch
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `clients.create` | `bidsketch.api.clients.create` | `write` | Will create a client using the provided data. |
| `clients.delete` | `bidsketch.api.clients.delete` | `destructive` | Will delete a client and return 204 No Content. |
| `clients.get` | `bidsketch.api.clients.get` | `read` | Will get the client whose id is 1. |
| `clients.list` | `bidsketch.api.clients.list` | `read` | Will return all the clients on the account. |
| `clients.update` | `bidsketch.api.clients.update` | `write` | Will update a client using the provided data. |
| `fees.create` | `bidsketch.api.fees.create` | `write` | Will create a fee with the provided data. |
| `fees.delete` | `bidsketch.api.fees.delete` | `destructive` | Will delete that fee for the selected Bidsketch fees. |
| `fees.get` | `bidsketch.api.fees.get` | `read` | To get a single fee for the selected Bidsketch fees. |
| `fees.list` | `bidsketch.api.fees.list` | `read` | Will list all the fees saved to the account. |
| `fees.update` | `bidsketch.api.fees.update` | `write` | Will update a fee with the provided data. |
| `proposalFees.create` | `bidsketch.api.proposalFees.create` | `write` | Will create a proposal fee with the provided data. |
| `proposalFees.delete` | `bidsketch.api.proposalFees.delete` | `destructive` | Will delete that proposal fee. |
| `proposalFees.get` | `bidsketch.api.proposalFees.get` | `read` | To get a single fee for a proposal. |
| `proposalFees.list` | `bidsketch.api.proposalFees.list` | `read` | Will list all the fees for a proposal. |
| `proposalFees.update` | `bidsketch.api.proposalFees.update` | `write` | Will update a proposal fee with the provided data. |
| `proposals.create` | `bidsketch.api.proposals.create` | `write` | Will create a proposal with the provided data. |
| `proposals.createFromTemplate` | `bidsketch.api.proposals.createFromTemplate` | `write` | Will create a proposal using an existing template with the provided data. |
| `proposals.delete` | `bidsketch.api.proposals.delete` | `destructive` | Will delete a proposal, all it's content, and return 204 No Content. |
| `proposals.get` | `bidsketch.api.proposals.get` | `read` | Will get the proposal that has an id of 1. |
| `proposals.getContent` | `bidsketch.api.proposals.getContent` | `read` | Will get a proposal with all its content. |
| `proposals.getStats` | `bidsketch.api.proposals.getStats` | `read` | Will return proposal statistics for the account. |
| `proposals.list` | `bidsketch.api.proposals.list` | `read` | Will return all the proposals for the account. |
| `proposals.listForClient` | `bidsketch.api.proposals.listForClient` | `read` | Will get a collection of all the proposals for a single client. |
| `proposals.update` | `bidsketch.api.proposals.update` | `write` | Will update a specific proposal with the provided data. |
| `proposalSections.create` | `bidsketch.api.proposalSections.create` | `write` | Will create a proposal section with the provided data. |
| `proposalSections.delete` | `bidsketch.api.proposalSections.delete` | `destructive` | Will delete that proposal section. |
| `proposalSections.get` | `bidsketch.api.proposalSections.get` | `read` | Will fetch a single proposal section. |
| `proposalSections.list` | `bidsketch.api.proposalSections.list` | `read` | Will get a collection of sections for a proposal. |
| `proposalSections.listClosing` | `bidsketch.api.proposalSections.listClosing` | `read` | Will list closing sections. |
| `proposalSections.listOpening` | `bidsketch.api.proposalSections.listOpening` | `read` | Will list opening sections. |
| `proposalSections.update` | `bidsketch.api.proposalSections.update` | `write` | Will update a proposal section with the provided data. |
| `sections.create` | `bidsketch.api.sections.create` | `write` | Will create a new section with the provided data. |
| `sections.delete` | `bidsketch.api.sections.delete` | `destructive` | Will delete a section for the selected Bidsketch sections. |
| `sections.get` | `bidsketch.api.sections.get` | `read` | Will fetch a section for the selected Bidsketch sections. |
| `sections.list` | `bidsketch.api.sections.list` | `read` | Will list all the sections saved to the account. |
| `sections.update` | `bidsketch.api.sections.update` | `write` | Will update a section with the provided data. |
| `templates.get` | `bidsketch.api.templates.get` | `read` | Will get a single template. |
| `templates.list` | `bidsketch.api.templates.list` | `read` | Will list all the templates saved for the account. |
| `webhooks.create` | `bidsketch.api.webhooks.create` | `destructive` | Will create a webhook using the provided data. |
| `webhooks.delete` | `bidsketch.api.webhooks.delete` | `destructive` | Will delete a webhook and return 204 No Content. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bidsketch

## License

Apache-2.0
