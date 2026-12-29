# @corsair-dev/donately

Manage Donately campaigns, donations, recurring gifts, and outbound webhook subscriptions.

## Install

```bash
pnpm add @corsair-dev/donately
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `donately.api.accounts.get` | `read` | Retrieve an organization by its Donately account ID. |
| `accounts.getCurrent` | `donately.api.accounts.getCurrent` | `read` | Retrieve the organization associated with the authenticated API token. |
| `accounts.list` | `donately.api.accounts.list` | `read` | List the organizations accessible to the authenticated token. |
| `campaigns.delete` | `donately.api.campaigns.delete` | `destructive` | Permanently delete a campaign by its ID. |
| `campaigns.get` | `donately.api.campaigns.get` | `read` | Retrieve campaign details, including the fundraising goal and total raised. |
| `campaigns.list` | `donately.api.campaigns.list` | `read` | Find campaigns by publication status, campaign type, title or content. Set the connected account ID before calling this endpoint. |
| `donations.create` | `donately.api.donations.create` | `destructive` | Record a donation using the specified amount and attribution. This may initiate a payment. Set the connected account ID before calling this endpoint. |
| `donations.get` | `donately.api.donations.get` | `read` | Retrieve a donation and its related campaign and recurring gift information. |
| `donations.list` | `donately.api.donations.list` | `read` | Find donations by donor, campaign, amount, date range, and payment status. Set the connected account ID before calling this endpoint. |
| `donations.refund` | `donately.api.donations.refund` | `destructive` | Issue a donation refund through its original payment processor. |
| `donations.sendReceipt` | `donately.api.donations.sendReceipt` | `destructive` | Resend the donation receipt email to the donor. |
| `forms.delete` | `donately.api.forms.delete` | `destructive` | Permanently delete a donation form by its ID. |
| `forms.get` | `donately.api.forms.get` | `read` | Retrieve a donation form by its Donately form ID. |
| `forms.getConfig` | `donately.api.forms.getConfig` | `read` | Retrieve the configuration used to render an embeddable donation form. |
| `forms.list` | `donately.api.forms.list` | `read` | List donation forms belonging to the organization. Set the connected account ID before calling this endpoint. |
| `forms.setDefault` | `donately.api.forms.setDefault` | `destructive` | Change the default donation form for the organization. |
| `fundraisers.get` | `donately.api.fundraisers.get` | `read` | Retrieve a fundraiser, its parent campaign, and fundraising totals. |
| `fundraisers.list` | `donately.api.fundraisers.list` | `read` | List individual and team fundraisers. Filter results to one parent campaign. Set the connected account ID before calling this endpoint. |
| `people.get` | `donately.api.people.get` | `read` | Retrieve a donor or contact by their Donately person ID. |
| `people.list` | `donately.api.people.list` | `read` | Find donor and contact records by name or email. Set the connected account ID before calling this endpoint. |
| `subscriptions.chargeNow` | `donately.api.subscriptions.chargeNow` | `destructive` | Immediately charge the recurring donation payment method. |
| `subscriptions.get` | `donately.api.subscriptions.get` | `read` | Retrieve a recurring gift schedule, its current status, and its next charge date. |
| `subscriptions.list` | `donately.api.subscriptions.list` | `read` | List scheduled recurring donations for the organization. Set the connected account ID before calling this endpoint. |
| `webhooks.create` | `donately.api.webhooks.create` | `destructive` | Subscribe a URL to Donately account events. This sends future delivery payloads to that URL. Set the connected account ID before calling this endpoint. |
| `webhooks.delete` | `donately.api.webhooks.delete` | `destructive` | Remove the outgoing webhook and its delivery history. |
| `webhooks.get` | `donately.api.webhooks.get` | `read` | Inspect a webhook subscription and its delivery and failure counts. |
| `webhooks.list` | `donately.api.webhooks.list` | `read` | List outgoing event subscriptions and filter by hook, delivery status, or disabled state. Set the connected account ID before calling this endpoint. |
| `webhooks.update` | `donately.api.webhooks.update` | `destructive` | Change the URL or title of a webhook, or pause or resume its deliveries. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/donately

## License

Apache-2.0
