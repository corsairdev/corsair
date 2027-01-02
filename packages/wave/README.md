# @corsair-dev/wave

Connect Wave businesses to automate accounting, invoicing, estimates and customer records.

## Install

```bash
pnpm add @corsair-dev/wave
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.archive` | `wave.api.accounts.archive` | `destructive` | Archive an account. Runs the documented Wave GraphQL mutation. |
| `accounts.create` | `wave.api.accounts.create` | `write` | Create an account. Runs the documented Wave GraphQL mutation. |
| `accounts.get` | `wave.api.accounts.get` | `read` | Get an account of the business. Runs the documented Wave GraphQL query. |
| `accounts.list` | `wave.api.accounts.list` | `read` | Chart of Accounts for the business. Runs the documented Wave GraphQL query. |
| `accounts.listSubtypes` | `wave.api.accounts.listSubtypes` | `read` | List subtypes of accounts. Runs the documented Wave GraphQL query. |
| `accounts.listTypes` | `wave.api.accounts.listTypes` | `read` | List types of accounts. Runs the documented Wave GraphQL query. |
| `accounts.update` | `wave.api.accounts.update` | `write` | Patch an account. Runs the documented Wave GraphQL mutation. |
| `applications.getCurrent` | `wave.api.applications.getCurrent` | `read` | Get the current OAuth application. Runs the documented Wave GraphQL query. |
| `businesses.get` | `wave.api.businesses.get` | `read` | Get a business. Runs the documented Wave GraphQL query. |
| `businesses.list` | `wave.api.businesses.list` | `read` | List businesses. Runs the documented Wave GraphQL query. |
| `countries.get` | `wave.api.countries.get` | `read` | Get a country. Runs the documented Wave GraphQL query. |
| `countries.list` | `wave.api.countries.list` | `read` | List countries. Runs the documented Wave GraphQL query. |
| `currencies.get` | `wave.api.currencies.get` | `read` | Get a currency. Runs the documented Wave GraphQL query. |
| `currencies.list` | `wave.api.currencies.list` | `read` | List currencies. Runs the documented Wave GraphQL query. |
| `customers.create` | `wave.api.customers.create` | `write` | Create a customer. Runs the documented Wave GraphQL mutation. |
| `customers.delete` | `wave.api.customers.delete` | `destructive` | Delete customer. Runs the documented Wave GraphQL mutation. |
| `customers.get` | `wave.api.customers.get` | `read` | Get a customer of the business. Runs the documented Wave GraphQL query. |
| `customers.list` | `wave.api.customers.list` | `read` | List of customers for the business. Runs the documented Wave GraphQL query. |
| `customers.update` | `wave.api.customers.update` | `write` | Patch a customer. Runs the documented Wave GraphQL mutation. |
| `estimatePayments.delete` | `wave.api.estimatePayments.delete` | `destructive` | Delete estimate manual payment. Runs the documented Wave GraphQL mutation. |
| `estimatePayments.get` | `wave.api.estimatePayments.get` | `read` | Get Estimate payment or refund Runs the documented Wave GraphQL query. |
| `estimatePayments.record` | `wave.api.estimatePayments.record` | `destructive` | Create manual payment for an estimate deposit. Runs the documented Wave GraphQL mutation. |
| `estimatePayments.sendReceipt` | `wave.api.estimatePayments.sendReceipt` | `destructive` | Send a receipt for an estimate deposit payment. Runs the documented Wave GraphQL mutation. |
| `estimatePayments.update` | `wave.api.estimatePayments.update` | `destructive` | Update manual payment for an estimate deposit. Runs the documented Wave GraphQL mutation. |
| `estimates.approve` | `wave.api.estimates.approve` | `destructive` | Approve an estimate. Runs the documented Wave GraphQL mutation. |
| `estimates.clone` | `wave.api.estimates.clone` | `write` | Clone an estimate. Runs the documented Wave GraphQL mutation. |
| `estimates.convertToInvoice` | `wave.api.estimates.convertToInvoice` | `destructive` | Convert an estimate into an invoice. Runs the documented Wave GraphQL mutation. |
| `estimates.create` | `wave.api.estimates.create` | `destructive` | Create an estimate. Runs the documented Wave GraphQL mutation. |
| `estimates.delete` | `wave.api.estimates.delete` | `destructive` | Delete an estimate. Runs the documented Wave GraphQL mutation. |
| `estimates.get` | `wave.api.estimates.get` | `read` | Get a single estimate for a business. Runs the documented Wave GraphQL query. |
| `estimates.list` | `wave.api.estimates.list` | `read` | List of estimates for the business. Runs the documented Wave GraphQL query. |
| `estimates.markAccepted` | `wave.api.estimates.markAccepted` | `destructive` | Mark the estimate as accepted. Runs the documented Wave GraphQL mutation. |
| `estimates.markSent` | `wave.api.estimates.markSent` | `destructive` | Mark the estimate as sent. Runs the documented Wave GraphQL mutation. |
| `estimates.notifyAcceptance` | `wave.api.estimates.notifyAcceptance` | `destructive` | Notify customer Runs the documented Wave GraphQL mutation. |
| `estimates.resetAcceptance` | `wave.api.estimates.resetAcceptance` | `destructive` | Reset the estimate acceptance. Runs the documented Wave GraphQL mutation. |
| `estimates.send` | `wave.api.estimates.send` | `destructive` | Send an estimate. Runs the documented Wave GraphQL mutation. |
| `estimates.update` | `wave.api.estimates.update` | `destructive` | Update an estimate. Runs the documented Wave GraphQL mutation. |
| `invoiceEstimateSettings.get` | `wave.api.invoiceEstimateSettings.get` | `read` | Invoice and estimate settings for the business. Runs the documented Wave GraphQL query. |
| `invoicePayments.delete` | `wave.api.invoicePayments.delete` | `destructive` | Delete invoice manual payment. Runs the documented Wave GraphQL mutation. |
| `invoicePayments.get` | `wave.api.invoicePayments.get` | `read` | Invoice payments Runs the documented Wave GraphQL query. |
| `invoicePayments.record` | `wave.api.invoicePayments.record` | `destructive` | Record manual payment. Runs the documented Wave GraphQL mutation. |
| `invoicePayments.sendReceipt` | `wave.api.invoicePayments.sendReceipt` | `destructive` | Send Invoice Payment Receipt. Runs the documented Wave GraphQL mutation. |
| `invoicePayments.update` | `wave.api.invoicePayments.update` | `destructive` | Update Invoice Payment. Runs the documented Wave GraphQL mutation. |
| `invoices.approve` | `wave.api.invoices.approve` | `destructive` | Approve an invoice. Runs the documented Wave GraphQL mutation. |
| `invoices.clone` | `wave.api.invoices.clone` | `write` | Clones an invoice. Runs the documented Wave GraphQL mutation. |
| `invoices.create` | `wave.api.invoices.create` | `destructive` | Create an invoice. Runs the documented Wave GraphQL mutation. |
| `invoices.delete` | `wave.api.invoices.delete` | `destructive` | Delete an invoice. Runs the documented Wave GraphQL mutation. |
| `invoices.get` | `wave.api.invoices.get` | `read` | Get an invoice of the business. Runs the documented Wave GraphQL query. |
| `invoices.list` | `wave.api.invoices.list` | `read` | List of invoices for the business. Runs the documented Wave GraphQL query. |
| `invoices.markSent` | `wave.api.invoices.markSent` | `destructive` | Mark the invoice as sent. Runs the documented Wave GraphQL mutation. |
| `invoices.send` | `wave.api.invoices.send` | `destructive` | Send an invoice. Requires `Business.emailSendEnabled` to be true. Runs the documented Wave GraphQL mutation. |
| `invoices.update` | `wave.api.invoices.update` | `destructive` | Change an invoice: `input` takes its `id` and only the fields to change. `items` replaces every line item, so send them all. Runs the documented Wave GraphQL mutation. |
| `moneyTransactions.create` | `wave.api.moneyTransactions.create` | `destructive` | Create money transaction. Requires `isClassicAccounting` to be `false`. Runs the documented Wave GraphQL mutation. |
| `moneyTransactions.createMany` | `wave.api.moneyTransactions.createMany` | `destructive` | Bulk create money transactions. Requires `isClassicAccounting` to be `false`. Runs the documented Wave GraphQL mutation. |
| `products.archive` | `wave.api.products.archive` | `destructive` | Archive a product. Runs the documented Wave GraphQL mutation. |
| `products.create` | `wave.api.products.create` | `write` | Create a product. Runs the documented Wave GraphQL mutation. |
| `products.get` | `wave.api.products.get` | `read` | Get a product (or service) of the business. Runs the documented Wave GraphQL query. |
| `products.list` | `wave.api.products.list` | `read` | List of products (and services) for the business. Runs the documented Wave GraphQL query. |
| `products.update` | `wave.api.products.update` | `write` | Patch a product. Runs the documented Wave GraphQL mutation. |
| `provinces.get` | `wave.api.provinces.get` | `read` | Get a province. Runs the documented Wave GraphQL query. |
| `salesTaxes.archive` | `wave.api.salesTaxes.archive` | `destructive` | Archive a sales tax. Runs the documented Wave GraphQL mutation. |
| `salesTaxes.create` | `wave.api.salesTaxes.create` | `write` | Create a sales tax. Runs the documented Wave GraphQL mutation. |
| `salesTaxes.get` | `wave.api.salesTaxes.get` | `read` | Get a sales tax of the business. Runs the documented Wave GraphQL query. |
| `salesTaxes.list` | `wave.api.salesTaxes.list` | `read` | List of sales taxes for the business. Runs the documented Wave GraphQL query. |
| `salesTaxes.update` | `wave.api.salesTaxes.update` | `write` | Update a sales tax. Runs the documented Wave GraphQL mutation. |
| `users.getCurrent` | `wave.api.users.getCurrent` | `read` | The currently authenticated user. Runs the documented Wave GraphQL query. |
| `vendors.get` | `wave.api.vendors.get` | `read` | Get a vendor of the business. Runs the documented Wave GraphQL query. |
| `vendors.list` | `wave.api.vendors.list` | `read` | List of vendors for the business. Runs the documented Wave GraphQL query. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 17 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/wave

## License

Apache-2.0
