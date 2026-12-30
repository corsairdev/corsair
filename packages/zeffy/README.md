# @corsair-dev/zeffy

Look up Zeffy donations, donors and campaigns, record offline gifts and keep donor contacts current.

## Install

```bash
pnpm add @corsair-dev/zeffy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaigns.get` | `zeffy.api.campaigns.get` | `read` | Get one campaign with its rates, questions and occurrences. payments.create needs these IDs. |
| `campaigns.list` | `zeffy.api.campaigns.list` | `read` | List donation forms, events and other campaigns with their goal and amount raised. Pass next_cursor as starting_after for the next page. |
| `contacts.create` | `zeffy.api.contacts.create` | `write` | Create a contact. Give an email, or a first and last name. A contact that already has this email is refused, so use contacts.upsert to update it. The account's automations may message the contact. |
| `contacts.get` | `zeffy.api.contacts.get` | `read` | Get one contact with address and giving history. |
| `contacts.list` | `zeffy.api.contacts.list` | `read` | List donors and other contacts with their giving totals. Filter by exact email, or by when they were created or updated. Pass next_cursor as starting_after for the next page. |
| `contacts.remove` | `zeffy.api.contacts.remove` | `destructive` | Permanently delete a contact. Zeffy refuses one with an active membership or recurring donation. |
| `contacts.update` | `zeffy.api.contacts.update` | `write` | Edit a contact. Only the fields you send change, and null clears a field. This is the only way to change an email. |
| `contacts.upsert` | `zeffy.api.contacts.upsert` | `write` | Update the contact with this email, or create it. Only the fields you send change, and null clears a field. The email itself never changes here: use contacts.update for that. The account's automations may message the contact. |
| `payments.create` | `zeffy.api.payments.create` | `destructive` | Record an offline payment (cash, cheque, in kind or other). It counts toward the campaign, finds or creates the donor by email, and can email the donor a tax receipt or a confirmation. The account's automations may message the donor. A donation form takes `amount`. A ticketed campaign takes `tickets` with rate IDs from campaigns.get. Auctions aren't supported. |
| `payments.get` | `zeffy.api.payments.get` | `read` | Get one payment with its line items, refunds, dispute, tax receipt link and recurring details. |
| `payments.list` | `zeffy.api.payments.list` | `read` | List payments, newest first. Filter by donor, campaign, status, type, currency or date. Pass next_cursor as starting_after for the next page. |
| `payments.remove` | `zeffy.api.payments.remove` | `destructive` | Permanently delete a manual or imported payment and cancel its tax receipt. The contact stays, and Zeffy sends no email. Online payments are refused. |
| `users.get` | `zeffy.api.users.get` | `read` | Get one team member, removed ones included, so a campaign's creator_user_id always resolves. |
| `users.list` | `zeffy.api.users.list` | `read` | List the team members who can sign in to the Zeffy dashboard. Set status to removed for former members. |

## Auth

As the organization owner, open Settings → Integrations in Zeffy and create a key. Zeffy shows it once, and you can have up to 10, so make one for Corsair.

## Webhooks

Handles 7 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zeffy

## License

Apache-2.0
