# @corsair-dev/triplewhale

Read Triple Whale metrics and customer journeys, run analytics queries and import sales, subscription and advertising data.

## Install

```bash
pnpm add @corsair-dev/triplewhale
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.validate` | `triplewhale.api.account.validate` | `read` | Validate Your Triple Whale API Key |
| `compliance.requestDeletion` | `triplewhale.api.compliance.requestDeletion` | `destructive` | Create Compliance Data Deletion Request |
| `imports.bulkCreateOrderRecords` | `triplewhale.api.imports.bulkCreateOrderRecords` | `destructive` | Bulk Create Order Records |
| `imports.createAdRecord` | `triplewhale.api.imports.createAdRecord` | `write` | Create Ad Record |
| `imports.createCustomerRecord` | `triplewhale.api.imports.createCustomerRecord` | `write` | Create Customer Record |
| `imports.createEmailSmsRecord` | `triplewhale.api.imports.createEmailSmsRecord` | `write` | Create Email/SMS Record |
| `imports.createOrderRecord` | `triplewhale.api.imports.createOrderRecord` | `write` | Create Order Record |
| `imports.createPpsRecord` | `triplewhale.api.imports.createPpsRecord` | `write` | Create Post-Purchase Survey (PPS) Record |
| `imports.createProductRecord` | `triplewhale.api.imports.createProductRecord` | `write` | Create Product Record |
| `imports.createShippingRecord` | `triplewhale.api.imports.createShippingRecord` | `write` | Create Shipping Record |
| `imports.createSubscriptionRecord` | `triplewhale.api.imports.createSubscriptionRecord` | `destructive` | Create Subscription Record |
| `imports.enrichOrdersData` | `triplewhale.api.imports.enrichOrdersData` | `write` | Enrich Orders Data |
| `imports.enrichPixelWithOfflineEvents` | `triplewhale.api.imports.enrichPixelWithOfflineEvents` | `destructive` | Enrich Pixel With Offline Events |
| `imports.enrichProductsData` | `triplewhale.api.imports.enrichProductsData` | `write` | Enrich Products Data |
| `reports.customerJourneys` | `triplewhale.api.reports.customerJourneys` | `read` | Get Customer Journey Attribution Data |
| `reports.query` | `triplewhale.api.reports.query` | `read` | Execute Custom SQL Query |
| `reports.summary` | `triplewhale.api.reports.summary` | `read` | Get Summary Page Data |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/triplewhale

## License

Apache-2.0
