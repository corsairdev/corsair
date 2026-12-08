# @corsair-dev/chartmogul

Read ChartMogul metrics and manage customers and billing data through 79 operations.

## Install

```bash
pnpm add @corsair-dev/chartmogul
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.ping` | `chartmogul.api.account.ping` | `read` | Check API credentials. ChartMogul GET /v1/ping. |
| `contacts.create` | `chartmogul.api.contacts.create` | `write` | Create a Contact. ChartMogul POST /v1/contacts. |
| `contacts.delete` | `chartmogul.api.contacts.delete` | `destructive` | Delete a Contact. ChartMogul DELETE /v1/contacts/{contact_uuid}. |
| `contacts.get` | `chartmogul.api.contacts.get` | `read` | Retrieve a Contact. ChartMogul GET /v1/contacts/{contact_uuid}. |
| `contacts.list` | `chartmogul.api.contacts.list` | `read` | List Contacts. ChartMogul GET /v1/contacts. |
| `contacts.merge` | `chartmogul.api.contacts.merge` | `destructive` | Merge Contacts. ChartMogul POST /v1/contacts/{contact_uuid_into}/merge/{contact_uuid_from}. |
| `contacts.update` | `chartmogul.api.contacts.update` | `write` | Update a Contact. ChartMogul PATCH /v1/contacts/{contact_uuid}. |
| `customers.addContact` | `chartmogul.api.customers.addContact` | `write` | Add a Contact to Customer. ChartMogul POST /v1/customers/{customer_uuid}/contacts. |
| `customers.attributes` | `chartmogul.api.customers.attributes` | `write` | Add Custom Attributes to a Customer. ChartMogul POST /v1/customers/{customer_uuid}/attributes/custom. |
| `customers.create` | `chartmogul.api.customers.create` | `write` | Create a Customer. ChartMogul POST /v1/customers. |
| `customers.delete` | `chartmogul.api.customers.delete` | `destructive` | Delete a Customer. ChartMogul DELETE /v1/customers/{customer_uuid}. |
| `customers.findByEmail` | `chartmogul.api.customers.findByEmail` | `read` | List Customers by Email. ChartMogul GET /v1/customers/search. |
| `customers.get` | `chartmogul.api.customers.get` | `read` | Retrieve a Customer. ChartMogul GET /v1/customers/{customer_uuid}. |
| `customers.list` | `chartmogul.api.customers.list` | `read` | List Customers. ChartMogul GET /v1/customers. |
| `customers.listActivities` | `chartmogul.api.customers.listActivities` | `read` | List Customer Activities. ChartMogul GET /v1/customers/{customer_uuid}/activities. |
| `customers.listInvoices` | `chartmogul.api.customers.listInvoices` | `read` | List Customer’s Invoices. ChartMogul GET /v1/import/customers/{customer_uuid}/invoices. |
| `customers.merge` | `chartmogul.api.customers.merge` | `destructive` | Merge Customers. ChartMogul POST /v1/customers/merges. |
| `customers.tags` | `chartmogul.api.customers.tags` | `write` | Add Tags to a Customer. ChartMogul POST /v1/customers/{customer_uuid}/attributes/tags. |
| `customers.unmerge` | `chartmogul.api.customers.unmerge` | `destructive` | Unmerge Customers. ChartMogul POST /v1/customers/unmerges. |
| `customers.update` | `chartmogul.api.customers.update` | `write` | Update a Customer. ChartMogul PATCH /v1/customers/{customer_uuid}. |
| `invoices.create` | `chartmogul.api.invoices.create` | `write` | Import Invoices. ChartMogul POST /v1/import/customers/{customer_uuid}/invoices. |
| `invoices.createById` | `chartmogul.api.invoices.createById` | `write` | Import Invoices by External ID. ChartMogul POST /v1/import/invoices. |
| `invoices.delete` | `chartmogul.api.invoices.delete` | `destructive` | Delete an Invoice. ChartMogul DELETE /v1/invoices/{invoice_uuid}. |
| `invoices.deleteAll` | `chartmogul.api.invoices.deleteAll` | `destructive` | Delete All Customer’s Invoices. ChartMogul DELETE /v1/data_sources/{data_source_uuid}/customers/{customer_uuid}/invoices. |
| `invoices.disable` | `chartmogul.api.invoices.disable` | `destructive` | Disable an Invoice. ChartMogul PATCH /v1/invoices/{invoice_uuid}/disabled_state. |
| `invoices.get` | `chartmogul.api.invoices.get` | `read` | Retrieve an Invoice. ChartMogul GET /v1/invoices/{invoice_uuid}. |
| `invoices.list` | `chartmogul.api.invoices.list` | `read` | List Invoices. ChartMogul GET /v1/invoices. |
| `invoices.update` | `chartmogul.api.invoices.update` | `write` | Update an Invoice. ChartMogul PATCH /v1/invoices/{invoice_uuid}. |
| `invoices.updateStatus` | `chartmogul.api.invoices.updateStatus` | `write` | Update an Invoice Status. ChartMogul PUT /v1/data_sources/{data_source_uuid}/invoices/{invoice_external_id}/status. |
| `metrics.getActiveAccounts` | `chartmogul.api.metrics.getActiveAccounts` | `read` | Active Accounts. ChartMogul GET /v2/metrics/active_accounts. |
| `metrics.getActiveUsers` | `chartmogul.api.metrics.getActiveUsers` | `read` | Active Users. ChartMogul GET /v2/metrics/active_users. |
| `metrics.getAllSubscriberChurn` | `chartmogul.api.metrics.getAllSubscriberChurn` | `read` | All Subscriber Churn Rate. ChartMogul GET /v2/metrics/all_subscriber_churn. |
| `metrics.getArr` | `chartmogul.api.metrics.getArr` | `read` | ARR. ChartMogul GET /v2/metrics/arr. |
| `metrics.getCmrr` | `chartmogul.api.metrics.getCmrr` | `read` | CMRR. ChartMogul GET /v2/metrics/cmrr. |
| `metrics.getFreeSubscribers` | `chartmogul.api.metrics.getFreeSubscribers` | `read` | Free Subscribers. ChartMogul GET /v2/metrics/free_subscribers. |
| `metrics.getGrossMrrChurn` | `chartmogul.api.metrics.getGrossMrrChurn` | `read` | Gross MRR Churn Rate. ChartMogul GET /v2/metrics/gross_mrr_churn. |
| `metrics.getGrossMrrRetention` | `chartmogul.api.metrics.getGrossMrrRetention` | `read` | Gross MRR Retention. ChartMogul GET /v2/metrics/gross_mrr_retention. |
| `metrics.getMrr` | `chartmogul.api.metrics.getMrr` | `read` | MRR. ChartMogul GET /v2/metrics/mrr. |
| `metrics.getMrrMovements` | `chartmogul.api.metrics.getMrrMovements` | `read` | MRR Movements. ChartMogul GET /v2/metrics/mrr_movements. |
| `metrics.getNetMrrChurn` | `chartmogul.api.metrics.getNetMrrChurn` | `read` | Net MRR Churn Rate. ChartMogul GET /v2/metrics/net_mrr_churn. |
| `metrics.getNetMrrMovements` | `chartmogul.api.metrics.getNetMrrMovements` | `read` | Net MRR Movements. ChartMogul GET /v2/metrics/net_mrr_movements. |
| `metrics.getNetMrrRetention` | `chartmogul.api.metrics.getNetMrrRetention` | `read` | Net MRR Retention. ChartMogul GET /v2/metrics/net_mrr_retention. |
| `metrics.getPaidSubscriberChurn` | `chartmogul.api.metrics.getPaidSubscriberChurn` | `read` | Paid Subscriber Churn Rate. ChartMogul GET /v2/metrics/paid_subscriber_churn. |
| `opportunities.create` | `chartmogul.api.opportunities.create` | `write` | Create an Opportunity. ChartMogul POST /v1/opportunities. |
| `opportunities.delete` | `chartmogul.api.opportunities.delete` | `destructive` | Delete an Opportunity. ChartMogul DELETE /v1/opportunities/{opportunity_uuid}. |
| `opportunities.get` | `chartmogul.api.opportunities.get` | `read` | Retrieve an Opportunity. ChartMogul GET /v1/opportunities/{opportunity_uuid}. |
| `opportunities.list` | `chartmogul.api.opportunities.list` | `read` | List Opportunities. ChartMogul GET /v1/opportunities. |
| `opportunities.update` | `chartmogul.api.opportunities.update` | `write` | Update an Opportunity. ChartMogul PATCH /v1/opportunities/{opportunity_uuid}. |
| `planGroups.create` | `chartmogul.api.planGroups.create` | `write` | Create a Plan Group. ChartMogul POST /v1/plan_groups. |
| `planGroups.delete` | `chartmogul.api.planGroups.delete` | `destructive` | Delete a Plan Group. ChartMogul DELETE /v1/plan_groups/{plan_group_uuid}. |
| `planGroups.get` | `chartmogul.api.planGroups.get` | `read` | Retrieve a Plan Group. ChartMogul GET /v1/plan_groups/{plan_group_uuid}. |
| `planGroups.list` | `chartmogul.api.planGroups.list` | `read` | List Plan Groups. ChartMogul GET /v1/plan_groups. |
| `planGroups.listPlans` | `chartmogul.api.planGroups.listPlans` | `read` | List Plans in a Plan Group. ChartMogul GET /v1/plan_groups/{plan_group_uuid}/plans. |
| `planGroups.update` | `chartmogul.api.planGroups.update` | `write` | Update a Plan Group. ChartMogul PATCH /v1/plan_groups/{plan_group_uuid}. |
| `plans.create` | `chartmogul.api.plans.create` | `write` | Create a Plan. ChartMogul POST /v1/plans. |
| `plans.delete` | `chartmogul.api.plans.delete` | `destructive` | Delete a Plan. ChartMogul DELETE /v1/plans/{plan_uuid}. |
| `plans.get` | `chartmogul.api.plans.get` | `read` | Retrieve a Plan. ChartMogul GET /v1/plans/{plan_uuid}. |
| `plans.list` | `chartmogul.api.plans.list` | `read` | List Plans. ChartMogul GET /v1/plans. |
| `plans.update` | `chartmogul.api.plans.update` | `write` | Update a Plan. ChartMogul PATCH /v1/plans/{plan_uuid}. |
| `sources.create` | `chartmogul.api.sources.create` | `write` | Create a Source. ChartMogul POST /v1/data_sources. |
| `sources.delete` | `chartmogul.api.sources.delete` | `destructive` | Delete a Source. ChartMogul DELETE /v1/data_sources/{data_source_uuid}. |
| `sources.get` | `chartmogul.api.sources.get` | `read` | Retrieve a Source. ChartMogul GET /v1/data_sources/{data_source_uuid}. |
| `sources.importCsv` | `chartmogul.api.sources.importCsv` | `write` | Import CSV into a Source. ChartMogul POST /v1/data_sources/{data_source_uuid}/uploads/. |
| `sources.list` | `chartmogul.api.sources.list` | `read` | List Sources. ChartMogul GET /v1/data_sources. |
| `subscriptions.attributes` | `chartmogul.api.subscriptions.attributes` | `write` | Add Custom Attributes to a Subscription. ChartMogul POST /v1/subscriptions/{subscription_uuid}/attributes/custom. |
| `subscriptions.connect` | `chartmogul.api.subscriptions.connect` | `destructive` | Connect Subscriptions. ChartMogul POST /v1/customers/{customer_uuid}/connect_subscriptions. |
| `subscriptions.disconnect` | `chartmogul.api.subscriptions.disconnect` | `write` | Disconnect Subscriptions. ChartMogul POST /v1/customers/{customer_uuid}/disconnect_subscriptions. |
| `subscriptions.list` | `chartmogul.api.subscriptions.list` | `read` | List Customer Subscriptions. ChartMogul GET /v1/customers/{customer_uuid}/subscriptions. |
| `tasks.create` | `chartmogul.api.tasks.create` | `write` | Create a Task. ChartMogul POST /v1/tasks. |
| `tasks.delete` | `chartmogul.api.tasks.delete` | `destructive` | Delete a Task. ChartMogul DELETE /v1/tasks/{task_uuid}. |
| `tasks.get` | `chartmogul.api.tasks.get` | `read` | Retrieve a Task. ChartMogul GET /v1/tasks/{task_uuid}. |
| `tasks.list` | `chartmogul.api.tasks.list` | `read` | List Tasks. ChartMogul GET /v1/tasks. |
| `tasks.update` | `chartmogul.api.tasks.update` | `write` | Update a Task. ChartMogul PATCH /v1/tasks/{task_uuid}. |
| `transactions.create` | `chartmogul.api.transactions.create` | `write` | Create a Transaction. ChartMogul POST /v1/import/invoices/{invoice_uuid}/transactions. |
| `transactions.createById` | `chartmogul.api.transactions.createById` | `write` | Create a Transaction by External ID. ChartMogul POST /v1/import/transactions. |
| `transactions.delete` | `chartmogul.api.transactions.delete` | `destructive` | Delete a Transaction. ChartMogul DELETE /v1/transactions/{transaction_uuid}. |
| `transactions.disable` | `chartmogul.api.transactions.disable` | `destructive` | Disable a Transaction. ChartMogul PATCH /v1/transactions/{transaction_uuid}/disabled_state. |
| `transactions.get` | `chartmogul.api.transactions.get` | `read` | Retrieve a Transaction. ChartMogul GET /v1/transactions/{transaction_uuid}. |
| `transactions.update` | `chartmogul.api.transactions.update` | `write` | Update a Transaction. ChartMogul PATCH /v1/transactions/{transaction_uuid}. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/chartmogul

## License

Apache-2.0
