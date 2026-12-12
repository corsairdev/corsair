# @corsair-dev/tremendous

Send and manage Tremendous rewards, review orders, check balances, and manage campaigns and webhooks.

## Install

```bash
pnpm add @corsair-dev/tremendous
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `balanceTransactions.list` | `tremendous.api.balanceTransactions.list` | `read` | Fetch a list of all balance transactions on your account. |
| `campaigns.create` | `tremendous.api.campaigns.create` | `destructive` | Create campaign. Use the Tremendous identifier for the resource you want to act on. |
| `campaigns.get` | `tremendous.api.campaigns.get` | `read` | Retrieve a campaign, identified by the given `id` in the URL. |
| `campaigns.list` | `tremendous.api.campaigns.list` | `read` | Retrieve a list of all campaigns created in your account. |
| `campaigns.update` | `tremendous.api.campaigns.update` | `destructive` | Update campaign. Use the Tremendous identifier for the resource you want to act on. |
| `connectedOrganizationMembers.create` | `tremendous.api.connectedOrganizationMembers.create` | `destructive` | Create a connected organization member. |
| `connectedOrganizationMembers.createSession` | `tremendous.api.connectedOrganizationMembers.createSession` | `destructive` | Create a connected organization member session. |
| `connectedOrganizationMembers.delete` | `tremendous.api.connectedOrganizationMembers.delete` | `destructive` | Removes a connected organization member. If the member has completed registration and has an associated Tremendous member, that membership is also revoked. The connected organization itself is not affected. |
| `connectedOrganizationMembers.get` | `tremendous.api.connectedOrganizationMembers.get` | `read` | Retrieve the connected organization member, identified by the given `id` in the URL. |
| `connectedOrganizationMembers.list` | `tremendous.api.connectedOrganizationMembers.list` | `read` | Retrieve a list of connected organization members. |
| `connectedOrganizations.create` | `tremendous.api.connectedOrganizations.create` | `destructive` | Create a connected organization. Optionally pass `currency_code` to set the connected organization's balance currency. Supported values are `USD`, `EUR`, `GBP`, and `CAD`. If omitted, the balance currency defaults to `USD`. Optionally pass a `kyb_prefill` object to forward KYB (Know Your Business) details you have already collected for the end client. When provided, these values prefill the end client's onboarding form; the end client still reviews, edits where needed, and submits the form. Every `kyb_prefill` field is optional, but any value provided is validated. Malformed KYB details (for example an unsupported `country_code` or a malformed `website_url`) return a `400`. |
| `connectedOrganizations.delete` | `tremendous.api.connectedOrganizations.delete` | `destructive` | Deletes a connected organization and revokes the associated OAuth connection. The underlying Tremendous organization is not affected and remains accessible. |
| `connectedOrganizations.get` | `tremendous.api.connectedOrganizations.get` | `read` | Retrieve the connected organization, identified by the given `id` in the URL. |
| `connectedOrganizations.list` | `tremendous.api.connectedOrganizations.list` | `read` | Retrieve a list of connected organizations. |
| `exchangeRates.list` | `tremendous.api.exchangeRates.list` | `read` | Retrieve a list of exchange rates. |
| `fields.create` | `tremendous.api.fields.create` | `write` | Create a custom field to be associated with rewards. Custom fields can be used for reporting and analytics purposes. |
| `fields.list` | `tremendous.api.fields.list` | `read` | For reporting and analytics purposes, custom fields can be associated with rewards generated through the API. Custom fields must be first added by members of your admin team through the Tremendous Dashboard. |
| `fraudReviews.block` | `tremendous.api.fraudReviews.block` | `destructive` | Completes the fraud review identified by the given `id` in the URL, and blocks the reward. The reward is canceled and the amount refunded. |
| `fraudReviews.get` | `tremendous.api.fraudReviews.get` | `read` | Retrieve the details of a fraud review, identified by the given `id` in the URL. Returns additional details regarding the fraud review beyond what's provided in the List fraud reviews endpoint, including reward details, recipient geolocation, etc. |
| `fraudReviews.list` | `tremendous.api.fraudReviews.list` | `read` | Retrieve a paginated list of all fraud reviews. List can be filtered by status, created or redeemed at dates. |
| `fraudReviews.release` | `tremendous.api.fraudReviews.release` | `destructive` | Completes the fraud review identified by the given `id` in the URL, and releases the associated reward to the recipient. |
| `fraudRules.configure` | `tremendous.api.fraudRules.configure` | `destructive` | Configure a fraud rule of the type passed in the URL. If a rule of the same type already exists, it will be overwritten. |
| `fraudRules.delete` | `tremendous.api.fraudRules.delete` | `destructive` | Deletes the rule of the type passed in the URL. |
| `fraudRules.list` | `tremendous.api.fraudRules.list` | `read` | List active fraud rules associated with the organization tied to your API key. |
| `fraudRules.updateList` | `tremendous.api.fraudRules.updateList` | `destructive` | Use this endpoint to modify a list associated with an already-configured rule. Add and remove operations supported. For example, to append new IPs to the `review_ip` rule, a valid JSON body would be: ```json { "operation": "add", "config": { "ips": ["123.123.123.123"] } } ```. |
| `fundingSources.get` | `tremendous.api.fundingSources.get` | `read` | Retrieve a funding source, identified by the given `id` in the URL. You can also use the following special keywords (case-insensitive): - `BALANCE` retrieves the organization's balance funding source. - `INVOICE` retrieves the organization's active commercial invoice funding source. Note: Commercial invoicing is only available to select Enterprise clients with an existing commercial invoicing setup. If your organization already uses commercial invoicing and you have questions, contact your Customer Success Manager. |
| `fundingSources.list` | `tremendous.api.fundingSources.list` | `read` | Retrieve a list of all funding sources in your organization's account. |
| `invoices.create` | `tremendous.api.invoices.create` | `destructive` | Creating an invoice is the way for your organization to fund your account's balance. 1. Create an invoice 2. Pay the invoice 3. Funds get added to your account's balance. |
| `invoices.delete` | `tremendous.api.invoices.delete` | `destructive` | Removes an invoice. This has no further consequences but is a rather cosmetic operation. |
| `invoices.downloadCsv` | `tremendous.api.invoices.downloadCsv` | `read` | Generates a CSV version for an invoice listing the associated rewards and orders. Downloads are limited to 25 MiB. |
| `invoices.downloadPdf` | `tremendous.api.invoices.downloadPdf` | `read` | Generates a PDF version for an invoice. Downloads are limited to 25 MiB. |
| `invoices.get` | `tremendous.api.invoices.get` | `read` | Retrieve an invoice, identified by the given `id` in the URL. |
| `invoices.list` | `tremendous.api.invoices.list` | `read` | Fetch a list of all invoices on your account. |
| `members.create` | `tremendous.api.members.create` | `destructive` | Each organization has one or more users that can access and manage that organization. These users are called members. Members can take actions via the Tremendous web dashboard directly. These actions include adding funding sources to the organization, creating Campaigns, and more. ### Permissions Members can have a role that determine their permissions within the organization. Check the Roles API for the available roles. To create members of a sub-organization, use an API key for that organization. You can create one in the Tremendous dashboard. ### Inviting new members After creating a member, an automatic invite is sent to the email address. If the user is not registered yet, that person will then need to sign up for a Tremendous account. |
| `members.delete` | `tremendous.api.members.delete` | `destructive` | Removes an existing member from the organization, identified by the given `id` in the URL. The member loses access to the organization and a `MEMBERS.DELETED` webhook event is emitted. Admins can't be removed through the API. Remove an Admin in the Tremendous dashboard instead. |
| `members.get` | `tremendous.api.members.get` | `read` | Retrieve member. Use the Tremendous identifier for the resource you want to act on. |
| `members.list` | `tremendous.api.members.list` | `read` | To list members of a sub-organization, use an API key for that organization. You can create one in the Tremendous dashboard. |
| `members.update` | `tremendous.api.members.update` | `destructive` | Updates the role of an existing member, identified by the given `id` in the URL. Check the Roles API for the roles available within the organization. |
| `orders.approve` | `tremendous.api.orders.approve` | `destructive` | Approves an order that is pending review, identified by the given `id` in the URL. Approvals is a feature that requires orders to be approved by an organization admin before they are sent out. To enable approvals for your organization, please enable 'Allow approvals via API' via the organization''s 'Order Approvals' settings from the Tremendous dashboard. |
| `orders.create` | `tremendous.api.orders.create` | `destructive` | Create and fund an order for a single reward. Use a stable external_id to retry the same order without issuing another reward. Check orders.get if a card payment outcome is pending. |
| `orders.get` | `tremendous.api.orders.get` | `read` | Retrieve the order, identified by the given `id` in the URL. |
| `orders.list` | `tremendous.api.orders.list` | `read` | Retrieve a list of orders. |
| `orders.reject` | `tremendous.api.orders.reject` | `destructive` | Rejects an order that is pending review, identified by the given `id` in the URL. Approvals is a feature that requires orders to be approved by an organization admin before they are sent out. To enable approvals for your organization, please enable 'Allow approvals via API' via the organization''s 'Order Approvals' settings from the Tremendous dashboard. |
| `organizations.create` | `tremendous.api.organizations.create` | `destructive` | Organizations are a way to separate different parts of your business within the same Tremendous account. You can assign users in your Tremendous team as members to any organization. Users can be members of multiple organizations at once. API keys belong to a single organization. The API key used in a request determines on behalf of which organization the request is carried out. Important note: When creating an organization, you are required to either pass `with_api_key` or `copy_settings[user]` in the request body as `true`. This ensures that your new Organization can either be accessed via the API or the Dashboard. |
| `organizations.list` | `tremendous.api.organizations.list` | `read` | The returned list only includes the organization to which the API key belongs to, that is used for the request. |
| `products.get` | `tremendous.api.products.get` | `read` | Retrieve a product, identified by the given `id` in the URL. |
| `products.list` | `tremendous.api.products.list` | `read` | Retrieve a list of available products. |
| `reports.create` | `tremendous.api.reports.create` | `destructive` | Creating a report allows your organization to programmatically retrieve information that's available in our dashboard UI. This request creates a new report object with a unique ID, and kicks off an async report generation. To retrieve a completed report, either poll `/api/v2/reports/{id}` or listen for REPORTS webhook event. Pass `timezone` to interpret date filters and render timestamps in a specific time zone. Reports created through the API default to UTC and never use your organization's dashboard time zone. |
| `reports.get` | `tremendous.api.reports.get` | `read` | Check an asynchronous report by ID. Once Tremendous makes the report available, download its file and return its contents. |
| `rewards.cancel` | `tremendous.api.rewards.cancel` | `destructive` | Cancels a reward, identified by the given `id` in the URL. Only non-expired rewards with a delivery failure can be canceled. Rewards that have already been redeemed cannot be canceled: the request fails with a `422` error and the reward is left unchanged. |
| `rewards.generateLink` | `tremendous.api.rewards.generateLink` | `destructive` | Generate a redemption link for the reward identified by the `id` in the URL. |
| `rewards.get` | `tremendous.api.rewards.get` | `read` | Retrieve the reward, identified by the given `id` in the URL. |
| `rewards.list` | `tremendous.api.rewards.list` | `read` | Lists created rewards. Use custom_fields to filter rewards by the labels configured in Tremendous. |
| `rewards.resend` | `tremendous.api.rewards.resend` | `destructive` | Resends a reward, identified by the given `id` in the URL, to its recipient. Only rewards with a previous delivery failure can be resent. |
| `roles.list` | `tremendous.api.roles.list` | `read` | List all available roles in the organization. |
| `topups.create` | `tremendous.api.topups.create` | `destructive` | Create a topup. Use the Tremendous identifier for the resource you want to act on. |
| `topups.get` | `tremendous.api.topups.get` | `read` | Retrieve a topup, identified by the given `id` in the URL. |
| `topups.list` | `tremendous.api.topups.list` | `read` | Retrieve a list of all topup requests. |
| `webhooks.create` | `tremendous.api.webhooks.create` | `destructive` | Tremendous uses webhooks as a notification system for various events that happen in your account. Every organization can define a single webhook endpoint where we send requests to, whenever an event happens. This endpoint allows you to setup that endpoint. The URL of the endpoint can be changed by making a request to this endpoint again with the new URL. |
| `webhooks.delete` | `tremendous.api.webhooks.delete` | `destructive` | Delete webhook. Use the Tremendous identifier for the resource you want to act on. |
| `webhooks.get` | `tremendous.api.webhooks.get` | `read` | Retrieve webhook. Use the Tremendous identifier for the resource you want to act on. |
| `webhooks.list` | `tremendous.api.webhooks.list` | `read` | Every organization can only have one webhook. This endpoint shows the details about that webhook. |
| `webhooks.listEvents` | `tremendous.api.webhooks.listEvents` | `read` | Lists all event types that can be sent to the configured webhook endpoint. |
| `webhooks.simulate` | `tremendous.api.webhooks.simulate` | `destructive` | Making a request to this endpoint will cause our system to trigger a webhook for the specified event. This can be very useful when testing the setup that processes webhooks on your end. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 36 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tremendous

## License

Apache-2.0
