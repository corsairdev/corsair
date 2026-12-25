# @corsair-dev/partnerstack

Look up PartnerStack partners, customers, leads, deals and rewards, record sales and approve applications.

## Install

```bash
pnpm add @corsair-dev/partnerstack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actions.archive` | `partnerstack.api.actions.archive` | `destructive` | Archive an action. Rewards that came from it are archived too. |
| `actions.create` | `partnerstack.api.actions.create` | `destructive` | Record something a partner or customer did, and how many times. It can earn the partner a reward, following the triggers of the program. |
| `actions.list` | `partnerstack.api.actions.list` | `read` | List recorded actions of partners and customers, newest first. For the next page, pass the key of the last record as starting_after. |
| `applications.create` | `partnerstack.api.applications.create` | `write` | File an application to join the program on behalf of a partner. The program's own rules may reward or message the partner. |
| `applications.decide` | `partnerstack.api.applications.decide` | `destructive` | Accept or decline an application. Accepting lets the partner into the program. |
| `applications.decideMany` | `partnerstack.api.applications.decideMany` | `destructive` | Accept or decline several applications at once. Accepting lets the partners into the program. |
| `applications.list` | `partnerstack.api.applications.list` | `read` | List partner applications, newest first. Filter by status, email, group or date. For the next page, pass the key of the last record as starting_after. |
| `customers.create` | `partnerstack.api.customers.create` | `write` | Add a customer for a partner. This does not count as a signup from a link or click. The program's own rules may reward or message the partner. |
| `customers.get` | `partnerstack.api.customers.get` | `read` | Get one customer. |
| `customers.list` | `partnerstack.api.customers.list` | `read` | List customers that partners brought in, newest first. Filter by partner, group, customer key or date. For the next page, pass the key of the last record as starting_after. |
| `customers.relink` | `partnerstack.api.customers.relink` | `destructive` | Change the IDs that connect a customer to your billing system, or the person on the partner's team who gets the credit. Payments under the old ID are no longer matched. |
| `customers.remove` | `partnerstack.api.customers.remove` | `destructive` | Delete a customer. |
| `customers.update` | `partnerstack.api.customers.update` | `write` | Change a customer's name, email or custom fields. Fields you leave out stay. To change IDs or who gets the credit, use customers.relink. |
| `deals.archive` | `partnerstack.api.deals.archive` | `destructive` | Archive a deal. The API has no call to bring it back. |
| `deals.assign` | `partnerstack.api.deals.assign` | `destructive` | Give a deal to a partner, or to another one than before. |
| `deals.convert` | `partnerstack.api.deals.convert` | `destructive` | Turn a deal into a customer of the partner. The API has no call to undo it. The program's own rules may reward or message the partner. |
| `deals.create` | `partnerstack.api.deals.create` | `write` | Create a deal. With source partner it belongs to partner_key, who can see it. With source vendor it belongs to a group and has no partner yet. The program's own rules may reward or message the partner. |
| `deals.get` | `partnerstack.api.deals.get` | `read` | Get one deal by its key or your external key. |
| `deals.getFile` | `partnerstack.api.deals.getFile` | `read` | Get a download link for a file attached to a deal. |
| `deals.list` | `partnerstack.api.deals.list` | `read` | List deals, newest first. Filter by partner, group, customer, deal key or date. For the next page, pass the key of the last record as starting_after. |
| `deals.listFiles` | `partnerstack.api.deals.listFiles` | `read` | List the files attached to a deal. |
| `deals.listFormTemplates` | `partnerstack.api.deals.listFormTemplates` | `read` | Get the form fields a deal needs, for a group or partner. |
| `deals.update` | `partnerstack.api.deals.update` | `write` | Change the stage, amount or details of a deal. Fields you leave out stay. The partner can see it. To change the partner, use deals.assign. The program's own rules may reward or message the partner. |
| `formTemplates.list` | `partnerstack.api.formTemplates.list` | `read` | List the forms of the program with their fields, such as application, lead, deal and customer forms. For the next page, pass the key of the last record as starting_after. |
| `groups.list` | `partnerstack.api.groups.list` | `read` | List the partner groups of the program with their keys and slugs. For the next page, pass the key of the last record as starting_after. |
| `leads.archive` | `partnerstack.api.leads.archive` | `destructive` | Archive a lead. The API has no call to bring it back. |
| `leads.convert` | `partnerstack.api.leads.convert` | `destructive` | Turn a lead into a customer of the partner. The API has no call to undo it. The program's own rules may reward or message the partner. |
| `leads.create` | `partnerstack.api.leads.create` | `write` | Create a lead for a partner. The partner can see it. The program's own rules may reward or message the partner. |
| `leads.get` | `partnerstack.api.leads.get` | `read` | Get one lead by its key or your external key. |
| `leads.list` | `partnerstack.api.leads.list` | `read` | List leads, newest first. Filter by partner, group, lead key or date. For the next page, pass the key of the last record as starting_after. |
| `leads.listFormTemplates` | `partnerstack.api.leads.listFormTemplates` | `read` | Get the form fields a lead needs, for a group or partner. |
| `leads.reassign` | `partnerstack.api.leads.reassign` | `destructive` | Give a lead to another partner. The first partner loses it. |
| `leads.update` | `partnerstack.api.leads.update` | `write` | Change the status, amount or details of a lead. Fields you leave out stay. The partner can see it. The program's own rules may reward or message the partner. |
| `links.list` | `partnerstack.api.links.list` | `read` | List a partner's tracking links. For the next page, pass the key of the last record as starting_after. |
| `partnerships.addMember` | `partnerstack.api.partnerships.addMember` | `destructive` | Invite someone to a partner's team by email, or add them if they already have an account. They get access to the partner's data. |
| `partnerships.archive` | `partnerstack.api.partnerships.archive` | `destructive` | Remove a partner from the program. |
| `partnerships.changeProgram` | `partnerstack.api.partnerships.changeProgram` | `destructive` | Move a partner to another group or tier, or change their partner key. The group and tier decide what the partner earns and sees. A new partner key replaces the old one everywhere it is used as an identifier. |
| `partnerships.changeTags` | `partnerstack.api.partnerships.changeTags` | `write` | Add tags to a partner or take tags off. Other tags stay. The reply lists tags that were not found. |
| `partnerships.create` | `partnerstack.api.partnerships.create` | `write` | Add a partner to the program without emailing them. They stay unclaimed until they accept. Use partnerships.invite to send the email. |
| `partnerships.get` | `partnerstack.api.partnerships.get` | `read` | Get one partner by partner key, partnership key or email. |
| `partnerships.invite` | `partnerstack.api.partnerships.invite` | `destructive` | Add a partner to the program and email them to claim their account. |
| `partnerships.list` | `partnerstack.api.partnerships.list` | `read` | List the partners in your program, newest first. Find one by email, or filter by group and approval. For the next page, pass the key of the last record as starting_after. |
| `partnerships.moveToGroup` | `partnerstack.api.partnerships.moveToGroup` | `destructive` | Move several partners to another group at once. The group decides what they earn and see. |
| `partnerships.update` | `partnerstack.api.partnerships.update` | `write` | Edit a partner's custom fields or set who manages them. To change their group, tier or key, use partnerships.changeProgram. |
| `partnerTeams.get` | `partnerstack.api.partnerTeams.get` | `read` | List the people on a partner's team. |
| `productBooks.create` | `partnerstack.api.productBooks.create` | `write` | Create a product book. |
| `productBooks.get` | `partnerstack.api.productBooks.get` | `read` | Get one product book by its key or your billing ID. |
| `productBooks.list` | `partnerstack.api.productBooks.list` | `read` | List your products and plans, which PartnerStack calls product books. Search them by name or description. For the next page, pass the key of the last record as starting_after. |
| `productBooks.remove` | `partnerstack.api.productBooks.remove` | `destructive` | Delete a product book. |
| `productBooks.update` | `partnerstack.api.productBooks.update` | `write` | Rename a product book or change its description. |
| `products.create` | `partnerstack.api.products.create` | `write` | Record that a customer has a product. The program's own rules may reward or message the partner. |
| `products.get` | `partnerstack.api.products.get` | `read` | Get one customer product by its key or your subscription ID. |
| `products.list` | `partnerstack.api.products.list` | `read` | List which customer has which product, with its status. For the next page, pass the key of the last record as starting_after. |
| `products.remove` | `partnerstack.api.products.remove` | `destructive` | Delete a customer product. |
| `products.update` | `partnerstack.api.products.update` | `write` | Change the status, amount or subscription ID of a customer product. The program's own rules may reward or message the partner. |
| `reports.export` | `partnerstack.api.reports.export` | `destructive` | Export a custom report. PartnerStack emails the file to a teammate, which can take 30 minutes. A report can be exported once every two hours. Follow it with reports.getExport. |
| `reports.exportRecords` | `partnerstack.api.reports.exportRecords` | `destructive` | Export partners, customers, transactions, rewards, leads, deals and applications. PartnerStack emails the files to a teammate, who only gets records they may see. |
| `reports.get` | `partnerstack.api.reports.get` | `read` | Get the setup of one custom report. |
| `reports.getExport` | `partnerstack.api.reports.getExport` | `read` | Get an export with its download link, once the file is ready and not expired. |
| `reports.list` | `partnerstack.api.reports.list` | `read` | List the custom reports your team saved in PartnerStack. |
| `rewards.create` | `partnerstack.api.rewards.create` | `destructive` | Give a partner a reward. This is money your company owes them. |
| `rewards.list` | `partnerstack.api.rewards.list` | `read` | List rewards that partners earned, newest first. Filter by partner, customer, status, currency or date. For the next page, pass the key of the last record as starting_after. |
| `salesCycles.listStages` | `partnerstack.api.salesCycles.listStages` | `read` | List the stages that leads or deals go through. |
| `tiers.create` | `partnerstack.api.tiers.create` | `write` | Add a tier to a tier collection. |
| `tiers.createCollection` | `partnerstack.api.tiers.createCollection` | `write` | Create an empty tier collection. |
| `tiers.get` | `partnerstack.api.tiers.get` | `read` | Get one tier. |
| `tiers.getCollection` | `partnerstack.api.tiers.getCollection` | `read` | Get one tier collection with its tiers. |
| `tiers.list` | `partnerstack.api.tiers.list` | `read` | List partner tiers with their benefits and criteria. |
| `tiers.listCollections` | `partnerstack.api.tiers.listCollections` | `read` | List tier collections with their tiers. |
| `tiers.update` | `partnerstack.api.tiers.update` | `write` | Rename a tier or change its benefits and criteria. Read it first and send complete lists. |
| `transactions.create` | `partnerstack.api.transactions.create` | `destructive` | Record a payment by a customer. The partner can earn a reward from it, following the triggers of the program. Name the customer in exactly one way. |
| `transactions.list` | `partnerstack.api.transactions.list` | `read` | List customer payments, newest first. Filter by customer, product or category. For the next page, pass the key of the last record as starting_after. |
| `transactions.remove` | `partnerstack.api.transactions.remove` | `destructive` | Delete a transaction. |
| `webhooks.archive` | `partnerstack.api.webhooks.archive` | `destructive` | Stop sending events to an address. |
| `webhooks.create` | `partnerstack.api.webhooks.create` | `destructive` | Send events to an address from now on. They hold personal data of partners and customers. |
| `webhooks.get` | `partnerstack.api.webhooks.get` | `read` | Get one webhook. Only the host of its address is shown, because the rest can hold a secret. |
| `webhooks.list` | `partnerstack.api.webhooks.list` | `read` | List the addresses PartnerStack sends events to. Only the host of each address is shown, because the rest can hold a secret. For the next page, pass the key of the last record as starting_after. |
| `webhooks.update` | `partnerstack.api.webhooks.update` | `destructive` | Change the address or the events of a webhook. The new list of events replaces the old one. |

## Auth

In your PartnerStack vendor dashboard, open Settings → Integrations → PartnerStack API Keys and copy the public key and the secret key. Test keys only see test partners and customers.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/partnerstack

## License

Apache-2.0
