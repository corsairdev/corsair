# @corsair-dev/idealpostcodes

Find, verify, and cleanse addresses and validate email addresses and phone numbers.

## Install

```bash
pnpm add @corsair-dev/idealpostcodes
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.autocomplete` | `idealpostcodes.api.addresses.autocomplete` | `read` | Returns address suggestions for a partial address, ordered by relevance. Use it to power real-time address autofill. |
| `addresses.cleanse` | `idealpostcodes.api.addresses.cleanse` | `read` | Returns the closest matching address for a freeform address input, with Match Level indicators describing how closely each element of the suggested address matches the input. The more impaired the input address, the harder it is to cleanse. |
| `addresses.getByUdprn` | `idealpostcodes.api.addresses.getByUdprn` | `read` | Returns the full address for a Unique Delivery Point Reference Number (UDPRN). |
| `addresses.getByUmprn` | `idealpostcodes.api.addresses.getByUmprn` | `read` | Returns the address for a multiple occupancy household, identified by its UMPRN (Multiple Residence Unique ID). |
| `addresses.resolve` | `idealpostcodes.api.addresses.resolve` | `read` | Returns the complete address for an autocomplete suggestion, identified by its address ID. |
| `addresses.search` | `idealpostcodes.api.addresses.search` | `read` | Returns a list of UK addresses matching the query, ordered by relevance score. `limit` defaults to 10 and caps at 100. `page` defaults to 0. |
| `configs.create` | `idealpostcodes.api.configs.create` | `write` | Creates a named configuration on a key and returns it. |
| `configs.delete` | `idealpostcodes.api.configs.delete` | `destructive` | Permanently deletes a configuration object. |
| `configs.get` | `idealpostcodes.api.configs.get` | `read` | Returns a configuration by name. This request needs no `user_token`, so a browser integration can read its own configuration at runtime. |
| `configs.list` | `idealpostcodes.api.configs.list` | `read` | Returns every configuration stored against a key, oldest first. |
| `configs.update` | `idealpostcodes.api.configs.update` | `write` | Replaces a configuration's payload and returns the updated configuration. The name is fixed at creation. |
| `emails.validate` | `idealpostcodes.api.emails.validate` | `read` | Validates an email address and reports whether it is deliverable. |
| `keys.availability` | `idealpostcodes.api.keys.availability` | `read` | Returns public information on an API Key: whether it can be used right now (`available`), the search contexts the key is licensed for (`contexts`) and the context that best matches the caller's IP address (`context`). |
| `keys.details` | `idealpostcodes.api.keys.details` | `read` | Returns private data on a key: remaining lookups, licensed datasets, usage limits, notification settings and the search contexts the key can serve. |
| `keys.downloadLogs` | `idealpostcodes.api.keys.downloadLogs` | `read` | Returns a CSV of the paid lookups made on a key, with the information recorded against each one. |
| `keys.update` | `idealpostcodes.api.keys.update` | `write` | Updates a key's settings and returns its private details. Only the fields you send change. A key on an unlimited plan ignores changes to `datasets`, `daily_limit` and `monthly_limit`. Datasets set by your plan cannot be changed here: sending one with a different value returns a 400. |
| `keys.usage` | `idealpostcodes.api.keys.usage` | `read` | Reports the number of lookups a key consumed over a date range, as a total and a daily breakdown. |
| `phones.validate` | `idealpostcodes.api.phones.validate` | `read` | Phone Number Validation. |
| `places.resolve` | `idealpostcodes.api.places.resolve` | `read` | Returns the full place for a place ID taken from a `/places` suggestion. |
| `places.search` | `idealpostcodes.api.places.search` | `read` | Returns place suggestions for a query, ranked by relevance. Places cover countries, administrative areas, capitals and other administrative seats. |
| `postcodes.lookup` | `idealpostcodes.api.postcodes.lookup` | `read` | Returns one page of addresses for a postcode. Increment the zero-based page to see more results. Postcode searches are space and case insensitive. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/idealpostcodes

## License

Apache-2.0
