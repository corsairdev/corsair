# @corsair-dev/ablefy

Sell digital products with ablefy: read orders, customers, access, invoices and deals, refund and cancel, start checkouts, and manage products, pricing plans, affiliates and funnels.

## Install

```bash
pnpm add @corsair-dev/ablefy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `access.list` | `ablefy.api.access.list` | `read` | List who has access to which product now, one record for each purchase line. A person can have a GRANT and a REVOKE for the same product: one GRANT is enough for access. |
| `account.get` | `ablefy.api.account.get` | `read` | Check the saved sign-in and see which kind it is. For the Partner API the details name its permissions in scope. |
| `checkout.start` | `ablefy.api.checkout.start` | `destructive` | Start a checkout and get the link to send the buyer to. It works for 15 minutes. It ends the open checkout of this application for the same seller, also when another buyer is in it. |
| `classic.cancelOrder` | `ablefy.api.classic.cancelOrder` | `destructive` | Cancel an order by its token. The customer can get an email. |
| `classic.createFreeOrder` | `ablefy.api.classic.createFreeOrder` | `destructive` | Give someone access to a product with a free order. ablefy can email them. |
| `classic.createFunnel` | `ablefy.api.classic.createFunnel` | `write` | Create a sales funnel with its first page or link. Buyers see it once a product uses it: classic.createProductFunnel. |
| `classic.createFunnelNode` | `ablefy.api.classic.createFunnelNode` | `destructive` | Add a page or link after another node, for buyers who said yes or no there. Buyers see it at once when the funnel is in use. |
| `classic.createProduct` | `ablefy.api.classic.createProduct` | `write` | Create a product that is private and not active. Put it on sale with classic.updateProduct. |
| `classic.createProductFunnel` | `ablefy.api.classic.createProductFunnel` | `destructive` | Use a funnel for a product, so its buyers go through it. |
| `classic.createWebhookEndpoint` | `ablefy.api.classic.createWebhookEndpoint` | `destructive` | Send events of the seller account to an address. They can hold customer data and are not signed. |
| `classic.deleteFunnel` | `ablefy.api.classic.deleteFunnel` | `destructive` | Delete a sales funnel. |
| `classic.deleteFunnelNode` | `ablefy.api.classic.deleteFunnelNode` | `destructive` | Delete a funnel node. |
| `classic.deletePricingPlan` | `ablefy.api.classic.deletePricingPlan` | `destructive` | Delete a pricing plan. |
| `classic.deleteProductFunnel` | `ablefy.api.classic.deleteProductFunnel` | `destructive` | Stop using a funnel for a product. |
| `classic.deleteWebhookEndpoint` | `ablefy.api.classic.deleteWebhookEndpoint` | `destructive` | Delete a webhook endpoint of the seller account. |
| `classic.enrollPublisher` | `ablefy.api.classic.enrollPublisher` | `destructive` | Add a publisher to an affiliate program, so they can earn commission. |
| `classic.getFunnel` | `ablefy.api.classic.getFunnel` | `read` | Get one sales funnel. |
| `classic.getFunnelNode` | `ablefy.api.classic.getFunnelNode` | `read` | Get one funnel node. |
| `classic.getOrder` | `ablefy.api.classic.getOrder` | `read` | Get one order by its id or token. |
| `classic.getPayment` | `ablefy.api.classic.getPayment` | `read` | Get one payment. |
| `classic.getPricingPlan` | `ablefy.api.classic.getPricingPlan` | `read` | Get one pricing plan with its prices, intervals and splitting type. |
| `classic.getProduct` | `ablefy.api.classic.getProduct` | `read` | Get one product with its pricing plans and authors. |
| `classic.getProductFunnel` | `ablefy.api.classic.getProductFunnel` | `read` | Get one link between a product and a funnel. |
| `classic.getTransfer` | `ablefy.api.classic.getTransfer` | `read` | Get one transfer of money by its id. |
| `classic.getWebhookEndpoint` | `ablefy.api.classic.getWebhookEndpoint` | `read` | Get one webhook endpoint of the seller account. |
| `classic.listAffiliateRedirections` | `ablefy.api.classic.listAffiliateRedirections` | `read` | List affiliate redirections. |
| `classic.listFunnelNodes` | `ablefy.api.classic.listFunnelNodes` | `read` | List funnel nodes, the pages and links of funnels. |
| `classic.listFunnels` | `ablefy.api.classic.listFunnels` | `read` | List sales funnels. |
| `classic.listInvoices` | `ablefy.api.classic.listInvoices` | `read` | List invoices, page by page. |
| `classic.listPricingPlans` | `ablefy.api.classic.listPricingPlans` | `read` | List pricing plans. |
| `classic.listProductFunnels` | `ablefy.api.classic.listProductFunnels` | `read` | List which product uses which funnel. |
| `classic.listProducts` | `ablefy.api.classic.listProducts` | `read` | List products. |
| `classic.listPublishers` | `ablefy.api.classic.listPublishers` | `read` | List publishers, the affiliates who promote your products. |
| `classic.listTickets` | `ablefy.api.classic.listTickets` | `read` | List the tickets sold for an event, oldest change first. For the next page send the highest updated_at as last_updated_date, until a page has fewer than count. |
| `classic.listWebhookEndpoints` | `ablefy.api.classic.listWebhookEndpoints` | `read` | List the webhook endpoints of the seller account. |
| `classic.refundPayment` | `ablefy.api.classic.refundPayment` | `destructive` | Pay a payment back. Give the whole amount to refund all of it. |
| `classic.unenrollPublisher` | `ablefy.api.classic.unenrollPublisher` | `destructive` | Take a publisher out of an affiliate program. |
| `classic.updateFunnel` | `ablefy.api.classic.updateFunnel` | `destructive` | Change a sales funnel, which buyers may be going through now. |
| `classic.updateFunnelNode` | `ablefy.api.classic.updateFunnelNode` | `destructive` | Change a funnel node, which buyers may see now. |
| `classic.updateProduct` | `ablefy.api.classic.updateProduct` | `destructive` | Change a product, also whether it is on sale. ablefy sets active, private, performance_period and form to their defaults when they are missing, so give all four: read them first with classic.getProduct. |
| `classic.updateProductFunnel` | `ablefy.api.classic.updateProductFunnel` | `destructive` | Change which product uses which funnel. |
| `classic.updateWebhookEndpoint` | `ablefy.api.classic.updateWebhookEndpoint` | `destructive` | Change a webhook endpoint of the seller account. ablefy does not say what happens to values that are left out, so read it first and send all of them. Replies show url only as far as the host, so send the address from your own records. |
| `customers.get` | `ablefy.api.customers.get` | `read` | Get one customer. Someone without an active order today is not found: use orders.list with payer_id for past orders. |
| `customers.list` | `ablefy.api.customers.list` | `read` | List customers who have an active order. |
| `deals.get` | `ablefy.api.deals.get` | `read` | Get one deal. |
| `deals.list` | `ablefy.api.deals.list` | `read` | List deals of the sales team in every state, newest first. |
| `deals.startChange` | `ablefy.api.deals.startChange` | `write` | Get a link, good for 15 minutes, with which a member of the sales team changes a deal. |
| `deals.startCreation` | `ablefy.api.deals.startCreation` | `write` | Get a link, good for 15 minutes, with which a member of the sales team makes a deal. Nothing is sold until they save it and the buyer pays. |
| `invoices.get` | `ablefy.api.invoices.get` | `read` | Get one invoice with its lines and the invoices issued for it. |
| `invoices.list` | `ablefy.api.invoices.list` | `read` | List issued invoices, newest first. Reversals and corrected invoices are in the list too, unless you ask for form regular. |
| `orderItems.get` | `ablefy.api.orderItems.get` | `read` | Get one order item. |
| `orderItems.getDelivered` | `ablefy.api.orderItems.getDelivered` | `read` | Get one delivered item with the end of its download links or its event ticket. Find the id with orderItems.list and include sellable_items. |
| `orderItems.list` | `ablefy.api.orderItems.list` | `read` | List the items of orders with their pricing plan and tax details, whatever the state of the order. |
| `orderItems.renewDownloadLinks` | `ablefy.api.orderItems.renewDownloadLinks` | `destructive` | Make the download links of a delivered item work for 24 to 72 hours from now. It replaces the old end, also a later one, and does not look at whether the order is paid. Every call emails the customer and the seller. |
| `orders.cancel` | `ablefy.api.orders.cancel` | `destructive` | Stop future payments on an order. ablefy emails the customer. During a minimum term the cancellation is only scheduled, and a paid order or an instalment plan with a payment stays as it is: compare payment_state in the reply. It pays nothing back. |
| `orders.get` | `ablefy.api.orders.get` | `read` | Get one order with its amounts, payments, access dates and next payment date. |
| `orders.list` | `ablefy.api.orders.list` | `read` | List orders, newest first. Unpaid and abandoned checkouts are in the list too: ask for payment_state paying and paid to get active orders only. |
| `orders.refund` | `ablefy.api.orders.refund` | `destructive` | Pay one payment of an order back, in full or in part. Only payments of the last 180 days. ablefy emails the customer and the seller. A pending status is confirmed later, so do not send it again. It does not cancel a subscription: use orders.cancel for that. |
| `products.get` | `ablefy.api.products.get` | `read` | Get one product. |
| `products.list` | `ablefy.api.products.list` | `read` | List products, newest first, with prices and checkout links. Archived products are in the list too: use ready_for_sale to get the ones customers can buy. |
| `salesTeam.getMember` | `ablefy.api.salesTeam.getMember` | `read` | Get one member of the sales teams. |
| `salesTeam.listCommissions` | `ablefy.api.salesTeam.listCommissions` | `read` | List commissions, one row for each member and movement of money. Refunds are negative rows, so add up amount for a balance. The bonus is already in amount. |
| `salesTeam.listInvites` | `ablefy.api.salesTeam.listInvites` | `read` | List invites to the sales teams with their status. |
| `salesTeam.listMembers` | `ablefy.api.salesTeam.listMembers` | `read` | List the members of the sales teams. |
| `seller.get` | `ablefy.api.seller.get` | `read` | Get the seller this sign-in acts for: id, name and email. |
| `seller.getMemberUsage` | `ablefy.api.seller.getMemberUsage` | `read` | Get how many members the seller has and how many the plan allows. counted is false when ablefy does not count this seller. |
| `seller.getPlan` | `ablefy.api.seller.getPlan` | `read` | Get the ablefy plan of the seller. A seller without a plan has the state no_active_subscription. |
| `webhookEndpoints.create` | `ablefy.api.webhookEndpoints.create` | `destructive` | Send events to an address, starting now. Events can hold customer data and are not signed, so use an address that is hard to guess. A second call makes a second endpoint. |
| `webhookEndpoints.delete` | `ablefy.api.webhookEndpoints.delete` | `destructive` | Delete a webhook endpoint. Deliveries that were not sent yet are dropped. |
| `webhookEndpoints.get` | `ablefy.api.webhookEndpoints.get` | `read` | Get one webhook endpoint and whether it is active. |
| `webhookEndpoints.list` | `ablefy.api.webhookEndpoints.list` | `read` | List the webhook endpoints this application made for the seller. |
| `webhookEndpoints.pause` | `ablefy.api.webhookEndpoints.pause` | `destructive` | Stop new events for an endpoint. Events that happen while it is paused are never sent. |
| `webhookEndpoints.resume` | `ablefy.api.webhookEndpoints.resume` | `destructive` | Send new events to an endpoint again. Events from the pause are not sent. |
| `webhookEndpoints.update` | `ablefy.api.webhookEndpoints.update` | `destructive` | Change a webhook endpoint. Values you leave out stay. event_ids and whitelist_product_ids replace the whole list. Replies show url only as far as the host. |

## Auth

Ask ablefy for Partner API credentials at https://developer.ablefy.io/get-access and save the client ID and secret, or copy the API key and secret of your seller account.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ablefy

## License

Apache-2.0
