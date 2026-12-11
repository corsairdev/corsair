# @corsair-dev/anrok

Estimate sales tax and manage Anrok transactions, customers, exemptions, products, and filings.

## Install

```bash
pnpm add @corsair-dev/anrok
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `address.resolve` | `anrok.api.address.resolve` | `read` | Resolve a customer address to its normalized form for sales tax calculation, and compute its taxable jurisdiction(s). The address fields are provided at the top level of the request body. This endpoint uses the same address resolution that tax calculation relies on, so a successful response means the address would process on an invoice. Resolving international addresses to street-level is a premium feature. Please contact hello@anrok.com for more information to enable this on your seller account. |
| `certificateRequests.create` | `anrok.api.certificateRequests.create` | `destructive` | Creates a customer certificate request and (by default) emails it to the customer contact. The recipient can upload their certificate via the returned `requestLink`. This endpoint is a premium feature. Please contact hello@anrok.com to enable the exemption certificate portal on your seller account. |
| `certificates.archive` | `anrok.api.certificates.archive` | `destructive` | This endpoint is used to archive/invalidate a customer certificate. |
| `certificates.create` | `anrok.api.certificates.create` | `destructive` | This endpoint is used to create a new customer certificate in Anrok. |
| `certificates.get` | `anrok.api.certificates.get` | `read` | Retrieves a customer certificate by its Anrok-assigned ID. |
| `certificates.list` | `anrok.api.certificates.list` | `read` | Lists customer certificates in Anrok. Results can be filtered by customer ID or status, and are returned in pages using cursor-based pagination. |
| `customers.create` | `anrok.api.customers.create` | `write` | Creates a new customer in Anrok, given a unique external Customer ID. |
| `customers.get` | `anrok.api.customers.get` | `read` | Retrieves a customer by its ID. |
| `customers.list` | `anrok.api.customers.list` | `read` | Lists the customers on your seller account, in ascending customer ID order. |
| `filings.list` | `anrok.api.filings.list` | `read` | Lists filings in Anrok. These can be filtered by the jurisdiction ID and the filing period end date. This endpoint is a premium feature. Please contact hello@anrok.com for more information to enable this on your seller account. |
| `filings.listTransactionIds` | `anrok.api.filings.listTransactionIds` | `read` | Lists the IDs of the transactions included in a filing, ordered by the transaction's accounting date. This endpoint is a premium feature. Please contact hello@anrok.com for more information to enable this on your seller account. |
| `filings.listTransactionsWithRates` | `anrok.api.filings.listTransactionsWithRates` | `read` | Lists the transactions included in a filing, each with the conversion rate from the transaction currency to the filing currency. Rates may change until the filing has been finalized, so it's recommended to only use this endpoint after finalization. This endpoint is a premium feature. Please contact hello@anrok.com for more information to enable this on your seller account. |
| `filings.removeTransactions` | `anrok.api.filings.removeTransactions` | `destructive` | Removes the given transactions from a filing, identified by its jurisdiction ID and filing ID. Idempotent: transaction IDs that aren't currently associated with this filing (already removed, unknown, or associated with a different filing) are reported with a `notFound` error rather than failing the request, so retrying the same request is safe. A maximum of 100 transaction IDs may be removed per request. To remove more, make multiple requests. |
| `productIdMappings.add` | `anrok.api.productIdMappings.add` | `destructive` | Adds a product ID mapping for this integration. |
| `productIdMappings.list` | `anrok.api.productIdMappings.list` | `read` | Lists all Product ID mappings for this integration. |
| `products.create` | `anrok.api.products.create` | `destructive` | Creates a new product in Anrok, given a unique external ID and a product tax category (PTC) which determines the product's taxability in each jurisdiction. |
| `products.get` | `anrok.api.products.get` | `read` | Looks up a product in Anrok by its external ID. Returns the product's external ID, tax category, name, and description. |
| `products.list` | `anrok.api.products.list` | `read` | Lists the products on your seller account, in descending order of creation time. |
| `productTaxCategories.list` | `anrok.api.productTaxCategories.list` | `read` | Lists all product tax categories (PTCs) that are available on the seller account. This includes the standard PTCs that Anrok has enabled for the seller as well as any custom PTCs that have been created on the seller account. The returned IDs may be used as the `taxCategoryId` when creating a product. |
| `taxIds.validate` | `anrok.api.taxIds.validate` | `read` | This endpoint is used to assist in the collection and validation of customer tax IDs. |
| `transactions.estimate` | `anrok.api.transactions.estimate` | `read` | Given the details of an invoice, calculate sales tax without saving the transaction in Anrok. Ephemeral transactions are not used by Anrok to file sales tax returns or monitor sales thresholds. |
| `transactions.get` | `anrok.api.transactions.get` | `read` | Retrieves the latest version of a single transaction by its ID. The response includes a `version` field identifying the latest version. Voided transactions do not include the body field. |
| `transactions.list` | `anrok.api.transactions.list` | `read` | Lists transactions in Anrok. These can be filtered by the time they were last modified or by the filing they are associated with. This endpoint is a premium feature. Please contact hello@anrok.com for more information to enable this on your seller account. |
| `transactions.negate` | `anrok.api.transactions.negate` | `destructive` | Creates a new transaction that is the exact inverse of the given transaction. The sale prices and tax amounts will add up to zero. |
| `transactions.upsert` | `anrok.api.transactions.upsert` | `destructive` | Given the details of an invoice, calculate sales tax and save it as a transaction in Anrok. Saved transactions are used by Anrok to file sales tax returns and monitor sales thresholds. |
| `transactions.void` | `anrok.api.transactions.void` | `destructive` | Mark a previously-created transaction as void. It will no longer be included in returns or sales totals. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/anrok

## License

Apache-2.0
