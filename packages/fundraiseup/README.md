# @corsair-dev/fundraiseup

Read Fundraise Up donations, recurring plans and supporters, take donations and manage campaigns and designations.

## Install

```bash
pnpm add @corsair-dev/fundraiseup
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaigns.archive` | `fundraiseup.api.campaigns.archive` | `destructive` | Archive a campaign. It stops taking donations, loses its end date and can't be updated until you unarchive it. |
| `campaigns.assignDesignations` | `fundraiseup.api.campaigns.assignDesignations` | `destructive` | Offer designations in a campaign for the frequencies you name. Donors see the change at checkout. The reply has a result for each item. |
| `campaigns.create` | `fundraiseup.api.campaigns.create` | `destructive` | Create a campaign that donors can give to. Anything you leave out takes the dashboard defaults, and one invalid value means nothing is created. |
| `campaigns.disable` | `fundraiseup.api.campaigns.disable` | `destructive` | Stop a campaign from taking donations and remove its end date. |
| `campaigns.enable` | `fundraiseup.api.campaigns.enable` | `destructive` | Open a campaign to donations. An archived campaign also leaves the archive. |
| `campaigns.get` | `fundraiseup.api.campaigns.get` | `read` | Get a Checkout Modal or Campaign Page campaign with its settings, content, frequencies and media. Other types answer 422. |
| `campaigns.list` | `fundraiseup.api.campaigns.list` | `read` | List campaigns with their type and status. Returns regular campaigns unless types names others. Pass the last ID as starting_after for the next page. |
| `campaigns.unarchive` | `fundraiseup.api.campaigns.unarchive` | `write` | Return a campaign from the archive. It stays closed to donations until campaigns.enable. |
| `campaigns.unassignDesignations` | `fundraiseup.api.campaigns.unassignDesignations` | `destructive` | Stop offering designations in a campaign. Donors see the change at checkout. The reply has a result for each item. |
| `campaigns.update` | `fundraiseup.api.campaigns.update` | `destructive` | Change a campaign donors may be using now: settings, content, frequencies, formats or end date. Fields you leave out stay, null clears a field, and an empty list empties it. |
| `campaigns.updateDetails` | `fundraiseup.api.campaigns.updateDetails` | `write` | Rename a campaign or change its export code. Nothing else about the campaign changes. |
| `designationConfigurations.get` | `fundraiseup.api.designationConfigurations.get` | `read` | Get one campaign and designation pairing. |
| `designationConfigurations.list` | `fundraiseup.api.designationConfigurations.list` | `read` | List which designations each campaign offers, and for one-time or recurring gifts. Pass the last ID as starting_after for the next page. |
| `designationGroups.assignDesignations` | `fundraiseup.api.designationGroups.assignDesignations` | `destructive` | Put designations into a group. Campaigns that offer the group show them to donors. The reply has a result for each item. |
| `designationGroups.get` | `fundraiseup.api.designationGroups.get` | `read` | Get one designation group with everything inside it. |
| `designationGroups.list` | `fundraiseup.api.designationGroups.list` | `read` | List designation groups with the designations and groups inside them. Pass the last ID as starting_after for the next page. |
| `designationGroups.unassignDesignations` | `fundraiseup.api.designationGroups.unassignDesignations` | `destructive` | Take designations out of a group. Campaigns that offer the group stop showing them. The reply has a result for each item. |
| `designations.create` | `fundraiseup.api.designations.create` | `write` | Create a designation with a name and an optional code. Donors see it only after a campaign offers it. |
| `designations.createMany` | `fundraiseup.api.designations.createMany` | `write` | Create up to 100 designations. Each item gets its own result, so check for errors when status is partial. |
| `designations.get` | `fundraiseup.api.designations.get` | `read` | Get one designation. |
| `designations.list` | `fundraiseup.api.designations.list` | `read` | List designations (the funds and programs a gift can go to), including those from a parent account. Pass the last ID as starting_after for the next page. |
| `designations.remove` | `fundraiseup.api.designations.remove` | `destructive` | Delete a designation. Fundraise Up refuses the default one and any in use by donations, plans, campaigns or gift catalogs. |
| `designations.removeMany` | `fundraiseup.api.designations.removeMany` | `destructive` | Delete up to 100 designations. Each item gets its own result, and any in use are refused. |
| `designations.update` | `fundraiseup.api.designations.update` | `write` | Rename a designation or change its code. Null clears the code. |
| `designations.updateMany` | `fundraiseup.api.designations.updateMany` | `write` | Rename or recode up to 100 designations. Each item gets its own result, so check for errors when status is partial. |
| `donations.create` | `fundraiseup.api.donations.create` | `destructive` | Charge a donation, or start a recurring plan when you pass recurring_plan. The payment method is a Stripe PaymentMethod ID from the same Stripe account. Fundraise Up emails the supporter a receipt, following the campaign's email settings. skip_thank_you_email stops it only for the first installment of a recurring plan, and a one-time donation that sends it is refused. The account's automations may message the supporter. |
| `donations.get` | `fundraiseup.api.donations.get` | `read` | Get one donation in full. |
| `donations.getFee` | `fundraiseup.api.donations.getFee` | `read` | Work out the processing fee for an amount before charging it. Needs the Donations write permission. |
| `donations.list` | `fundraiseup.api.donations.list` | `read` | List donations with their supporter, campaign, designation, payment, fees and answers. Pass the last ID as starting_after for the next page. |
| `donations.update` | `fundraiseup.api.donations.update` | `destructive` | Change a donation made through the API within the last 24 hours. Its receipt changes too, and on a recurring plan so do all future installments. No email is sent. |
| `donorLinks.createForPlan` | `fundraiseup.api.donorLinks.createForPlan` | `destructive` | Create a link that lets a supporter change one recurring plan without a login. Anyone with the link gets in, so send it only to that supporter. Live data only. |
| `donorLinks.createForSupporter` | `fundraiseup.api.donorLinks.createForSupporter` | `destructive` | Create a link that opens a supporter's Donor Portal without a login. Anyone with the link gets in, so send it only to that supporter. Live data only. |
| `donorLinks.createUpgrade` | `fundraiseup.api.donorLinks.createUpgrade` | `destructive` | Create a permanent link where a supporter can turn a one-time donation into a recurring plan without a login. Send it only to that supporter. |
| `events.list` | `fundraiseup.api.events.list` | `read` | List what changed in the account: donations, plans, payment attempts, tributes and supporters. Pass up to 10 types. The IDs are in payments[]. Pass the last ID as starting_after for the next page. |
| `fundraisers.create` | `fundraiseup.api.fundraisers.create` | `destructive` | Publish a supporter-led fundraising page for a campaign. Set status to paused to keep it from taking donations. |
| `fundraisers.get` | `fundraiseup.api.fundraisers.get` | `read` | Get one fundraising page. Pass version 2 for team, member and offline totals. |
| `fundraisers.list` | `fundraiseup.api.fundraisers.list` | `read` | List fundraising pages with their goal and amounts raised. Pass version 2 for team, member and offline totals. Pass the last ID as starting_after for the next page. |
| `fundraisers.update` | `fundraiseup.api.fundraisers.update` | `destructive` | Change a fundraising page people can see: its title, text, goal, image, campaign or status. A parent account can't edit a subaccount's page. |
| `recurringPlans.get` | `fundraiseup.api.recurringPlans.get` | `read` | Get one recurring plan in full. |
| `recurringPlans.list` | `fundraiseup.api.recurringPlans.list` | `read` | List recurring plans with their amount, frequency, status and next installment. Pass the last ID as starting_after for the next page. |
| `subaccounts.create` | `fundraiseup.api.subaccounts.create` | `destructive` | Create a subaccount that takes donations with the parent's payment methods. Its country and currency come from the parent. |
| `subaccounts.get` | `fundraiseup.api.subaccounts.get` | `read` | Get one subaccount. |
| `subaccounts.list` | `fundraiseup.api.subaccounts.list` | `read` | List the subaccounts of this account. Closed ones are left out. Pass the last ID as starting_after for the next page. |
| `subaccounts.update` | `fundraiseup.api.subaccounts.update` | `destructive` | Change a subaccount, including whether its donor emails follow the parent's sender, design and texts. |
| `subaccounts.updateDetails` | `fundraiseup.api.subaccounts.updateDetails` | `write` | Rename a subaccount or change its export code. Null clears the code. |
| `supporters.get` | `fundraiseup.api.supporters.get` | `read` | Get one supporter with their latest contact details. |
| `supporters.list` | `fundraiseup.api.supporters.list` | `read` | List supporters with their latest contact details. Pass the last ID as starting_after for the next page. |

## Auth

As an Organization Administrator, open Settings → API keys in the Fundraise Up dashboard, click Create API key and tick the live or test permissions you need. Always include Campaigns — Read for live data, because Corsair checks the key with it. Fundraise Up shows the key once.

## Webhooks

Handles 15 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fundraiseup

## License

Apache-2.0
