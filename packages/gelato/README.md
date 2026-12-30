# @corsair-dev/gelato

Find Gelato products and prices, quote shipping, create drafts and submit print orders.

## Install

```bash
pnpm add @corsair-dev/gelato
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `catalogs.get` | `gelato.api.catalogs.get` | `read` | Inspect supported attributes and values for a catalog. |
| `catalogs.list` | `gelato.api.catalogs.list` | `read` | List available print catalogs. |
| `orders.cancel` | `gelato.api.orders.cancel` | `destructive` | Cancel an order and stop its production. Gelato refuses once an item is printed. |
| `orders.checkArtwork` | `gelato.api.orders.checkArtwork` | `read` | Check whether artwork files can be printed on a product, without creating an order. |
| `orders.createDraft` | `gelato.api.orders.createDraft` | `write` | Save an editable draft with public artwork URLs. This does not submit it for production. |
| `orders.deleteDraft` | `gelato.api.orders.deleteDraft` | `destructive` | Delete a draft. An order that was submitted cannot be deleted, only canceled. |
| `orders.get` | `gelato.api.orders.get` | `read` | Get print order status and item references. |
| `orders.getShippingAddress` | `gelato.api.orders.getShippingAddress` | `read` | Get the delivery address of an order. |
| `orders.quote` | `gelato.api.orders.quote` | `read` | Quote print and shipping prices without submitting an order. A shipping price of null means Gelato cannot send it there now: shipmentMethodUid says why, such as api_out_of_stock. |
| `orders.resolve` | `gelato.api.orders.resolve` | `destructive` | Send a refused order again after you fixed its address, artwork or shipping method. It goes to production and is charged. |
| `orders.search` | `gelato.api.orders.search` | `read` | Search orders by reference, type, store or destination. |
| `orders.submit` | `gelato.api.orders.submit` | `destructive` | Convert a draft to a live print order. Charges production, shipping and applicable taxes. |
| `orders.updateDraft` | `gelato.api.orders.updateDraft` | `write` | Replace a whole draft with a new one. It stays a draft and is not submitted. Its items get new IDs. |
| `orders.updateDraftItems` | `gelato.api.orders.updateDraftItems` | `write` | Change items of a draft, such as a quantity or the artwork. Items you leave out are removed, so send the id alone of those that stay as they are. It stays a draft. |
| `orders.updateShippingAddress` | `gelato.api.orders.updateShippingAddress` | `destructive` | Change where an order is delivered, also after it was submitted and paid, until an item is printed. Send the whole address. The country cannot change. |
| `products.availability` | `gelato.api.products.availability` | `read` | Check regional inventory for up to 250 products. |
| `products.cover` | `gelato.api.products.cover` | `read` | Calculate multipage cover dimensions for a page count. |
| `products.get` | `gelato.api.products.get` | `read` | Get a product and its attributes. |
| `products.prices` | `gelato.api.products.prices` | `read` | List quantity prices. Include pageCount for multipage products. |
| `products.search` | `gelato.api.products.search` | `read` | Find products by catalog attributes with limit and offset. |
| `shipping.methods` | `gelato.api.shipping.methods` | `read` | List international shipping methods. |
| `stores.createProduct` | `gelato.api.stores.createProduct` | `write` | Create an empty store product, with no variants. For one with variants and artwork, use stores.createProductFromTemplate. |
| `stores.createProductFromTemplate` | `gelato.api.stores.createProductFromTemplate` | `write` | Create a store product with variants and artwork from a Gelato template. publishProduct true puts it on sale in the live store. false keeps it for review until stores.publishProduct. |
| `stores.deleteProduct` | `gelato.api.stores.deleteProduct` | `destructive` | Delete a store product and its variants, in Gelato and in the connected online store. The delete can be queued, so stores.getProduct may still find it for a while. |
| `stores.disconnectProduct` | `gelato.api.stores.disconnectProduct` | `destructive` | Disconnect every variant of a store product from Gelato. The product stays on sale, but orders for it are not printed until its variants are connected again in Gelato. |
| `stores.getProduct` | `gelato.api.stores.getProduct` | `read` | Get a store product with its variants. externalId is the store's own product or variant ID, productUid the Gelato product a variant prints on, and connectionStatus whether it is connected. |
| `stores.list` | `gelato.api.stores.list` | `read` | List the online stores connected to the Gelato account. Each id is the storeId other calls take. |
| `stores.listProducts` | `gelato.api.stores.listProducts` | `read` | List the products of a connected store, up to 100 at a time. Gelato gives no total: raise offset until fewer than limit come back. |
| `stores.publishProduct` | `gelato.api.stores.publishProduct` | `write` | Put a store product on sale in the live store, or send its changes there. It can take a while: read stores.getProduct until status is active, publishing_error or review_failed. |
| `stores.updateProduct` | `gelato.api.stores.updateProduct` | `write` | Replace the details of a store product. Gelato clears every field you leave out, so read it with stores.getProduct and send back what should stay. What it returns empty or not at all goes back empty. Without its externalId the product loses its link to the online store. The store shows the change after stores.publishProduct. |
| `stores.validateProduct` | `gelato.api.stores.validateProduct` | `read` | Check a product and its variants for a store before you create or publish it. Saves nothing. No errors does not prove the prices: only Etsy and TikTok stores check them. |
| `templates.get` | `gelato.api.templates.get` | `read` | Get a product template with its variants and the names of their image placeholders, which stores.createProductFromTemplate needs. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gelato

## License

Apache-2.0
