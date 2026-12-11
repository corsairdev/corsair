# @corsair-dev/myob

Manage MYOB Business and AccountRight online company files, contacts, invoices, bills, accounts, items and tax codes.

## Install

```bash
pnpm add @corsair-dev/myob
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.create` | `myob.api.accounts.create` | `write` | Create a record in accounts for an online company file. |
| `accounts.delete` | `myob.api.accounts.delete` | `destructive` | Delete a record from accounts by its UID. |
| `accounts.get` | `myob.api.accounts.get` | `read` | Retrieve one of the accounts from an online company file by its record UID. |
| `accounts.list` | `myob.api.accounts.list` | `read` | List the accounts in an online company file. Follow NextPageLink or advance $skip when the page is full. |
| `accounts.update` | `myob.api.accounts.update` | `destructive` | Replace an existing record in accounts using its current RowVersion. |
| `companyFiles.get` | `myob.api.companyFiles.get` | `read` | Retrieve the details for the selected online company file. Its UI access flags identify the file product. |
| `companyFiles.list` | `myob.api.companyFiles.list` | `read` | List the online company files available to the authorized MYOB user. Use a returned company file ID for accounting calls. |
| `customers.create` | `myob.api.customers.create` | `write` | Create a record in customers for an online company file. |
| `customers.delete` | `myob.api.customers.delete` | `destructive` | Delete a record from customers by its UID. |
| `customers.get` | `myob.api.customers.get` | `read` | Retrieve one of the customers from an online company file by its record UID. |
| `customers.list` | `myob.api.customers.list` | `read` | List the customers in an online company file. Follow NextPageLink or advance $skip when the page is full. |
| `customers.update` | `myob.api.customers.update` | `destructive` | Replace an existing record in customers using its current RowVersion. |
| `itemBills.create` | `myob.api.itemBills.create` | `destructive` | Create a record in item bills for an online company file. |
| `itemBills.delete` | `myob.api.itemBills.delete` | `destructive` | Delete a record from item bills by its UID. |
| `itemBills.get` | `myob.api.itemBills.get` | `read` | Retrieve one of the item bills from an online company file by its record UID. |
| `itemBills.list` | `myob.api.itemBills.list` | `read` | List the item bills in an online company file. Follow NextPageLink or advance $skip when the page is full. |
| `itemBills.update` | `myob.api.itemBills.update` | `destructive` | Replace an existing record in item bills using its current RowVersion. |
| `itemInvoices.create` | `myob.api.itemInvoices.create` | `destructive` | Create a record in item invoices for an online company file. |
| `itemInvoices.delete` | `myob.api.itemInvoices.delete` | `destructive` | Delete a record from item invoices by its UID. |
| `itemInvoices.get` | `myob.api.itemInvoices.get` | `read` | Retrieve one of the item invoices from an online company file by its record UID. |
| `itemInvoices.list` | `myob.api.itemInvoices.list` | `read` | List the item invoices in an online company file. Follow NextPageLink or advance $skip when the page is full. |
| `itemInvoices.update` | `myob.api.itemInvoices.update` | `destructive` | Replace an existing record in item invoices using its current RowVersion. |
| `items.create` | `myob.api.items.create` | `write` | Create a record in items for an online company file. |
| `items.delete` | `myob.api.items.delete` | `destructive` | Delete a record from items by its UID. |
| `items.get` | `myob.api.items.get` | `read` | Retrieve one of the items from an online company file by its record UID. |
| `items.list` | `myob.api.items.list` | `read` | List the items in an online company file. Follow NextPageLink or advance $skip when the page is full. |
| `items.update` | `myob.api.items.update` | `destructive` | Replace an existing record in items using its current RowVersion. |
| `serviceBills.create` | `myob.api.serviceBills.create` | `destructive` | Create a record in service bills for an online company file. |
| `serviceBills.delete` | `myob.api.serviceBills.delete` | `destructive` | Delete a record from service bills by its UID. |
| `serviceBills.get` | `myob.api.serviceBills.get` | `read` | Retrieve one of the service bills from an online company file by its record UID. |
| `serviceBills.list` | `myob.api.serviceBills.list` | `read` | List the service bills in an online company file. Follow NextPageLink or advance $skip when the page is full. |
| `serviceBills.update` | `myob.api.serviceBills.update` | `destructive` | Replace an existing record in service bills using its current RowVersion. |
| `serviceInvoices.create` | `myob.api.serviceInvoices.create` | `destructive` | Create a record in service invoices for an online company file. |
| `serviceInvoices.delete` | `myob.api.serviceInvoices.delete` | `destructive` | Delete a record from service invoices by its UID. |
| `serviceInvoices.get` | `myob.api.serviceInvoices.get` | `read` | Retrieve one of the service invoices from an online company file by its record UID. |
| `serviceInvoices.list` | `myob.api.serviceInvoices.list` | `read` | List the service invoices in an online company file. Follow NextPageLink or advance $skip when the page is full. |
| `serviceInvoices.update` | `myob.api.serviceInvoices.update` | `destructive` | Replace an existing record in service invoices using its current RowVersion. |
| `suppliers.create` | `myob.api.suppliers.create` | `write` | Create a record in suppliers for an online company file. |
| `suppliers.delete` | `myob.api.suppliers.delete` | `destructive` | Delete a record from suppliers by its UID. |
| `suppliers.get` | `myob.api.suppliers.get` | `read` | Retrieve one of the suppliers from an online company file by its record UID. |
| `suppliers.list` | `myob.api.suppliers.list` | `read` | List the suppliers in an online company file. Follow NextPageLink or advance $skip when the page is full. |
| `suppliers.update` | `myob.api.suppliers.update` | `destructive` | Replace an existing record in suppliers using its current RowVersion. |
| `taxCodes.create` | `myob.api.taxCodes.create` | `write` | Create a record in tax codes for an online company file. |
| `taxCodes.delete` | `myob.api.taxCodes.delete` | `destructive` | Delete a record from tax codes by its UID. |
| `taxCodes.get` | `myob.api.taxCodes.get` | `read` | Retrieve one of the tax codes from an online company file by its record UID. |
| `taxCodes.list` | `myob.api.taxCodes.list` | `read` | List the tax codes in an online company file. Follow NextPageLink or advance $skip when the page is full. |
| `taxCodes.update` | `myob.api.taxCodes.update` | `destructive` | Replace an existing record in tax codes using its current RowVersion. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/myob

## License

Apache-2.0
