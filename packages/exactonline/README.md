# @corsair-dev/exactonline

Manage Exact Online contacts, accounts, items, invoices and webhook subscriptions.

## Install

```bash
pnpm add @corsair-dev/exactonline
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.create` | `exactonline.api.accounts.create` | `destructive` | Create a record in accounts within this division. Supply the required properties in the request. |
| `accounts.delete` | `exactonline.api.accounts.delete` | `destructive` | Delete the selected record from accounts in this Exact Online division. |
| `accounts.get` | `exactonline.api.accounts.get` | `read` | Retrieve one of the accounts by its resource GUID within this division. |
| `accounts.list` | `exactonline.api.accounts.list` | `read` | List accounts in the selected Exact Online division. Pass through the next page skip token to continue. |
| `accounts.update` | `exactonline.api.accounts.update` | `destructive` | Update a record in accounts by its Exact Online GUID. |
| `contacts.create` | `exactonline.api.contacts.create` | `write` | Create a record in contacts within this division. Supply the required properties in the request. |
| `contacts.delete` | `exactonline.api.contacts.delete` | `destructive` | Delete the selected record from contacts in this Exact Online division. |
| `contacts.get` | `exactonline.api.contacts.get` | `read` | Retrieve one of the contacts by its resource GUID within this division. |
| `contacts.list` | `exactonline.api.contacts.list` | `read` | List contacts in the selected Exact Online division. Pass through the next page skip token to continue. |
| `contacts.update` | `exactonline.api.contacts.update` | `write` | Update a record in contacts by its Exact Online GUID. |
| `glAccounts.create` | `exactonline.api.glAccounts.create` | `write` | Create a record in gl accounts within this division. Supply the required properties in the request. |
| `glAccounts.delete` | `exactonline.api.glAccounts.delete` | `destructive` | Delete the selected record from gl accounts in this Exact Online division. |
| `glAccounts.get` | `exactonline.api.glAccounts.get` | `read` | Retrieve one of the gl accounts by its resource GUID within this division. |
| `glAccounts.list` | `exactonline.api.glAccounts.list` | `read` | List gl accounts in the selected Exact Online division. Pass through the next page skip token to continue. |
| `glAccounts.update` | `exactonline.api.glAccounts.update` | `write` | Update a record in gl accounts by its Exact Online GUID. |
| `items.create` | `exactonline.api.items.create` | `write` | Create a record in items within this division. Supply the required properties in the request. |
| `items.delete` | `exactonline.api.items.delete` | `destructive` | Delete the selected record from items in this Exact Online division. |
| `items.get` | `exactonline.api.items.get` | `read` | Retrieve one of the items by its resource GUID within this division. |
| `items.list` | `exactonline.api.items.list` | `read` | List items in the selected Exact Online division. Pass through the next page skip token to continue. |
| `items.update` | `exactonline.api.items.update` | `write` | Update a record in items by its Exact Online GUID. |
| `salesInvoiceLines.create` | `exactonline.api.salesInvoiceLines.create` | `destructive` | Create a record in sales invoice lines within this division. Supply the required properties in the request. |
| `salesInvoiceLines.delete` | `exactonline.api.salesInvoiceLines.delete` | `destructive` | Delete the selected record from sales invoice lines in this Exact Online division. |
| `salesInvoiceLines.get` | `exactonline.api.salesInvoiceLines.get` | `read` | Retrieve one of the sales invoice lines by its resource GUID within this division. |
| `salesInvoiceLines.list` | `exactonline.api.salesInvoiceLines.list` | `read` | List sales invoice lines in the selected Exact Online division. Pass through the next page skip token to continue. |
| `salesInvoiceLines.update` | `exactonline.api.salesInvoiceLines.update` | `destructive` | Update a record in sales invoice lines by its Exact Online GUID. |
| `salesInvoices.create` | `exactonline.api.salesInvoices.create` | `destructive` | Create a record in sales invoices within this division. Supply the required properties in the request. |
| `salesInvoices.delete` | `exactonline.api.salesInvoices.delete` | `destructive` | Delete the selected record from sales invoices in this Exact Online division. |
| `salesInvoices.get` | `exactonline.api.salesInvoices.get` | `read` | Retrieve one of the sales invoices by its resource GUID within this division. |
| `salesInvoices.list` | `exactonline.api.salesInvoices.list` | `read` | List sales invoices in the selected Exact Online division. Pass through the next page skip token to continue. |
| `salesInvoices.update` | `exactonline.api.salesInvoices.update` | `destructive` | Update a record in sales invoices by its Exact Online GUID. |
| `webhookSubscriptions.create` | `exactonline.api.webhookSubscriptions.create` | `destructive` | Create a record in webhook subscriptions within this division. Supply the required properties in the request. |
| `webhookSubscriptions.delete` | `exactonline.api.webhookSubscriptions.delete` | `destructive` | Delete the selected record from webhook subscriptions in this Exact Online division. |
| `webhookSubscriptions.get` | `exactonline.api.webhookSubscriptions.get` | `read` | Retrieve one of the webhook subscriptions by its resource GUID within this division. |
| `webhookSubscriptions.list` | `exactonline.api.webhookSubscriptions.list` | `read` | List webhook subscriptions in the selected Exact Online division. Pass through the next page skip token to continue. |
| `webhookSubscriptions.update` | `exactonline.api.webhookSubscriptions.update` | `destructive` | Update a record in webhook subscriptions by its Exact Online GUID. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/exactonline

## License

Apache-2.0
