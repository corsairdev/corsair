# @corsair-dev/expensify

Export Expensify reports and manage policies, reimbursements and expense records.

## Install

```bash
pnpm add @corsair-dev/expensify
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `cards.listDomain` | `expensify.api.cards.listDomain` | `read` | List the cards assigned to a domain. The credential holder must be authorized to access that domain. |
| `employees.update` | `expensify.api.employees.update` | `destructive` | Apply an employee feed directly from the request. Use dry-run to preview updates and pass isPartialData for a subset of employees. |
| `expenses.create` | `expensify.api.expenses.create` | `destructive` | Create expenses for the account or an approved employee. Amounts are minor currency units. |
| `exports.createReconciliation` | `expensify.api.exports.createReconciliation` | `destructive` | Create a reconciliation report for corporate card transactions in a date range. Requires access to the domain. |
| `exports.createReport` | `expensify.api.exports.createReport` | `destructive` | Generate a report file using a FreeMarker template. Optionally mark reports as exported or email recipients after generation. |
| `exports.download` | `expensify.api.exports.download` | `read` | Retrieve the exact contents of a report export by the file name returned by Expensify. |
| `policies.create` | `expensify.api.policies.create` | `destructive` | Create a new expense policy with an optional plan. |
| `policies.get` | `expensify.api.policies.get` | `read` | Retrieve specified settings for the provided policy IDs. Choose categories, report fields, tags, taxes or employees. |
| `policies.list` | `expensify.api.policies.list` | `read` | List the policies the current credentials can read, optionally filtering by administrator role or account email. |
| `policies.update` | `expensify.api.policies.update` | `destructive` | Merge or replace categories, tags and report fields on one or more policies. Supply either policyID or policyIDList. |
| `policies.updateTagApprovers` | `expensify.api.policies.updateTagApprovers` | `destructive` | Update approvers for named policy tags. Send an empty approver value to clear its assignment. |
| `reports.create` | `expensify.api.reports.create` | `destructive` | Create a report with itemized expenses on behalf of an authorized employee. Domain and policy permissions apply. |
| `reports.markReimbursed` | `expensify.api.reports.markReimbursed` | `destructive` | Mark the selected approved reports as reimbursed. This operation records a reimbursement status and can partially succeed. |
| `rules.create` | `expensify.api.rules.create` | `destructive` | Create a rule for an employee on an expense policy, including its default tag or billable setting. |
| `rules.update` | `expensify.api.rules.update` | `destructive` | Update a rule for an employee on an expense policy, including its default tag or billable setting. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/expensify

## License

Apache-2.0
