# @corsair-dev/businesscentral

Connect Business Central to Corsair with 36 operations.

## Install

```bash
pnpm add @corsair-dev/businesscentral
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `companies.list` | `businesscentral.api.companies.list` | `read` | List companies in Business Central using the documented API. |
| `customers.create` | `businesscentral.api.customers.create` | `write` | Create customers in Business Central using the documented API. |
| `customers.delete` | `businesscentral.api.customers.delete` | `destructive` | Delete customers in Business Central using the documented API. |
| `customers.get` | `businesscentral.api.customers.get` | `read` | Get customers in Business Central using the documented API. |
| `customers.list` | `businesscentral.api.customers.list` | `read` | List customers in Business Central using the documented API. |
| `customers.update` | `businesscentral.api.customers.update` | `write` | Update customers in Business Central using the documented API. |
| `items.create` | `businesscentral.api.items.create` | `write` | Create items in Business Central using the documented API. |
| `items.delete` | `businesscentral.api.items.delete` | `destructive` | Delete items in Business Central using the documented API. |
| `items.get` | `businesscentral.api.items.get` | `read` | Get items in Business Central using the documented API. |
| `items.list` | `businesscentral.api.items.list` | `read` | List items in Business Central using the documented API. |
| `items.update` | `businesscentral.api.items.update` | `write` | Update items in Business Central using the documented API. |
| `purchaseOrders.create` | `businesscentral.api.purchaseOrders.create` | `destructive` | Create purchase orders. |
| `purchaseOrders.delete` | `businesscentral.api.purchaseOrders.delete` | `destructive` | Delete purchase orders. |
| `purchaseOrders.get` | `businesscentral.api.purchaseOrders.get` | `read` | Get purchase orders in Business Central using the documented API. |
| `purchaseOrders.list` | `businesscentral.api.purchaseOrders.list` | `read` | List purchase orders. |
| `purchaseOrders.update` | `businesscentral.api.purchaseOrders.update` | `destructive` | Update purchase orders. |
| `salesInvoices.create` | `businesscentral.api.salesInvoices.create` | `write` | Create sales invoices. |
| `salesInvoices.delete` | `businesscentral.api.salesInvoices.delete` | `destructive` | Delete sales invoices. |
| `salesInvoices.get` | `businesscentral.api.salesInvoices.get` | `read` | Get sales invoices in Business Central using the documented API. |
| `salesInvoices.list` | `businesscentral.api.salesInvoices.list` | `read` | List sales invoices in Business Central using the documented API. |
| `salesInvoices.post` | `businesscentral.api.salesInvoices.post` | `destructive` | Post sales invoices in Business Central using the documented API. |
| `salesInvoices.update` | `businesscentral.api.salesInvoices.update` | `write` | Update sales invoices. |
| `salesOrders.create` | `businesscentral.api.salesOrders.create` | `write` | Create sales orders in Business Central using the documented API. |
| `salesOrders.delete` | `businesscentral.api.salesOrders.delete` | `destructive` | Delete sales orders in Business Central using the documented API. |
| `salesOrders.get` | `businesscentral.api.salesOrders.get` | `read` | Get sales orders in Business Central using the documented API. |
| `salesOrders.list` | `businesscentral.api.salesOrders.list` | `read` | List sales orders in Business Central using the documented API. |
| `salesOrders.shipAndInvoice` | `businesscentral.api.salesOrders.shipAndInvoice` | `destructive` | Shipandinvoice sales orders. |
| `salesOrders.update` | `businesscentral.api.salesOrders.update` | `write` | Update sales orders in Business Central using the documented API. |
| `subscriptions.create` | `businesscentral.api.subscriptions.create` | `write` | Create subscriptions. |
| `subscriptions.delete` | `businesscentral.api.subscriptions.delete` | `destructive` | Delete subscriptions. |
| `subscriptions.renew` | `businesscentral.api.subscriptions.renew` | `write` | Renew subscriptions in Business Central using the documented API. |
| `vendors.create` | `businesscentral.api.vendors.create` | `write` | Create vendors in Business Central using the documented API. |
| `vendors.delete` | `businesscentral.api.vendors.delete` | `destructive` | Delete vendors in Business Central using the documented API. |
| `vendors.get` | `businesscentral.api.vendors.get` | `read` | Get vendors in Business Central using the documented API. |
| `vendors.list` | `businesscentral.api.vendors.list` | `read` | List vendors in Business Central using the documented API. |
| `vendors.update` | `businesscentral.api.vendors.update` | `write` | Update vendors in Business Central using the documented API. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/businesscentral

## License

Apache-2.0
