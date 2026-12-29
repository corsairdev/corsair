# @corsair-dev/zohocampaigns

Zoho Campaigns API integration for Corsair.

## Install

```bash
pnpm add @corsair-dev/zohocampaigns
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaigns.clone` | `zohocampaigns.api.campaigns.clone` | `write` | Create a new draft from an existing campaign. |
| `campaigns.create` | `zohocampaigns.api.campaigns.create` | `write` | Create a campaign draft with a sender and target audience. Supply at least one mailing list in list_details or one segment in segments. |
| `campaigns.delete` | `zohocampaigns.api.campaigns.delete` | `destructive` | Delete an existing campaign. |
| `campaigns.get` | `zohocampaigns.api.campaigns.get` | `read` | Get the details and status of a campaign. |
| `campaigns.list` | `zohocampaigns.api.campaigns.list` | `read` | List recent campaigns, optionally filtered by status. |
| `campaigns.listSent` | `zohocampaigns.api.campaigns.listSent` | `read` | List the most recently sent campaigns. |
| `campaigns.send` | `zohocampaigns.api.campaigns.send` | `destructive` | Send a campaign now, or schedule it with all four scheduledate, schedulehour, scheduleminute, and am_pm fields. |
| `contacts.markDoNotMail` | `zohocampaigns.api.contacts.markDoNotMail` | `write` | Put a contact on the do-not-mail registry. |
| `contacts.subscribe` | `zohocampaigns.api.contacts.subscribe` | `destructive` | Subscribe or update a contact on a mailing list. |
| `contacts.unsubscribe` | `zohocampaigns.api.contacts.unsubscribe` | `write` | Unsubscribe a contact from a mailing list. |
| `coupons.get` | `zohocampaigns.api.coupons.get` | `read` | Get the details for a campaign coupon. |
| `coupons.markUsed` | `zohocampaigns.api.coupons.markUsed` | `destructive` | Mark an existing campaign coupon as used. |
| `fields.create` | `zohocampaigns.api.fields.create` | `write` | Create a custom contact field. |
| `fields.list` | `zohocampaigns.api.fields.list` | `read` | List fields available on contacts. |
| `lists.addContacts` | `zohocampaigns.api.lists.addContacts` | `destructive` | Add contacts to an existing mailing list in bulk. |
| `lists.countSubscribers` | `zohocampaigns.api.lists.countSubscribers` | `read` | Count mailing list subscribers by status. |
| `lists.createWithContacts` | `zohocampaigns.api.lists.createWithContacts` | `destructive` | Create a mailing list and add its first contacts. |
| `lists.delete` | `zohocampaigns.api.lists.delete` | `destructive` | Delete a mailing list and optionally delete its contacts. |
| `lists.getDetails` | `zohocampaigns.api.lists.getDetails` | `read` | Get contact and campaign details for a mailing list. |
| `lists.list` | `zohocampaigns.api.lists.list` | `read` | List mailing lists with pagination. |
| `lists.listSubscribers` | `zohocampaigns.api.lists.listSubscribers` | `read` | List the subscribers on a mailing list. |
| `lists.update` | `zohocampaigns.api.lists.update` | `write` | Rename a mailing list and set its signup form availability. |
| `mergeTags.create` | `zohocampaigns.api.mergeTags.create` | `write` | Create a custom merge tag for campaign content. |
| `reports.get` | `zohocampaigns.api.reports.get` | `read` | Get the report for a campaign. |
| `reports.getLast` | `zohocampaigns.api.reports.getLast` | `read` | Get the most recent campaign report. |
| `reports.listRecipients` | `zohocampaigns.api.reports.listRecipients` | `read` | List campaign recipients for a selected delivery or engagement action. |
| `segments.get` | `zohocampaigns.api.segments.get` | `read` | Get details for a mailing list segment. |
| `segments.listContacts` | `zohocampaigns.api.segments.listContacts` | `read` | List contacts in a mailing list segment. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohocampaigns

## License

Apache-2.0
