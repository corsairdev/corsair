# @corsair-dev/postgridverify

Verify, standardize and complete addresses with PostGrid Verify.

## Install

```bash
pnpm add @corsair-dev/postgridverify
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.complete` | `postgridverify.api.addresses.complete` | `read` | Resolve a partial street or a preview into full United States or Canadian addresses. |
| `addresses.parse` | `postgridverify.api.addresses.parse` | `read` | Split an unstructured postal address into address components. |
| `addresses.preview` | `postgridverify.api.addresses.preview` | `read` | List address autocomplete previews for a partial United States or Canadian street. |
| `addresses.suggest` | `postgridverify.api.addresses.suggest` | `read` | Suggest deliverable alternatives for a United States or Canadian address. |
| `addresses.verify` | `postgridverify.api.addresses.verify` | `read` | Standardize and verify one United States or Canadian address. |
| `addresses.verifyBatch` | `postgridverify.api.addresses.verifyBatch` | `read` | Verify up to 2,000 United States or Canadian addresses in input order. |
| `bulkLists.get` | `postgridverify.api.bulkLists.get` | `read` | Retrieve processing status, result availability, and job metadata for one bulk verification list. |
| `bulkLists.list` | `postgridverify.api.bulkLists.list` | `read` | List bulk verification jobs and their current processing status. |
| `bulkLists.upload` | `postgridverify.api.bulkLists.upload` | `destructive` | Submit a billable CSV verification job with mappings for the address columns. |
| `international.complete` | `postgridverify.api.international.complete` | `read` | Resolve an international address preview ID into a complete address. |
| `international.preview` | `postgridverify.api.international.preview` | `read` | Preview international addresses by partial street, or expand a building with its container ID and advanced mode. |
| `international.verify` | `postgridverify.api.international.verify` | `read` | Standardize and verify one international address. |
| `international.verifyBatch` | `postgridverify.api.international.verifyBatch` | `read` | Verify a batch of international addresses in input order. |
| `postalCodes.listCities` | `postgridverify.api.postalCodes.listCities` | `read` | Look up cities, states, or provinces associated with a postal or ZIP code. |
| `postalCodes.listZipCodes` | `postgridverify.api.postalCodes.listZipCodes` | `read` | Look up ZIP or postal codes for a city and state or province. |
| `usage.get` | `postgridverify.api.usage.get` | `read` | Get lookups used, account limits, and plan details. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/postgridverify

## License

Apache-2.0
