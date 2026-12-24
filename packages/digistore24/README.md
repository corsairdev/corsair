# @corsair-dev/digistore24

Look up Digistore24 orders, buyers, commissions and payouts. Refund orders, stop subscriptions, and manage products, vouchers and affiliates.

## Install

```bash
pnpm add @corsair-dev/digistore24
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getOnboardingStatus` | `digistore24.api.account.getOnboardingStatus` | `read` | See whether your vendor account has a verified email, payout method, tax details and seller contract. |
| `account.getSettings` | `digistore24.api.account.getSettings` | `read` | Get the allowed image types and other fixed values used by other calls. |
| `account.listAccess` | `digistore24.api.account.listAccess` | `read` | List which accounts can access yours, and which ones you can access. |
| `account.me` | `digistore24.api.account.me` | `read` | Get the ID, name and roles of the account the API key belongs to. |
| `account.ping` | `digistore24.api.account.ping` | `read` | Check the connection and read Digistore24's server time. |
| `account.requestFeature` | `digistore24.api.account.requestFeature` | `destructive` | Send a feature request to Digistore24's product team. At most 5 in 24 hours. |
| `addons.create` | `digistore24.api.addons.create` | `destructive` | Offer one product as an add-on of another, with its own price. |
| `addons.update` | `digistore24.api.addons.update` | `destructive` | Change an add-on's price, quantity rules or whether buyers can choose it. |
| `affiliates.getCommission` | `digistore24.api.affiliates.getCommission` | `read` | Get an affiliate's commission for some or all of your products. |
| `affiliates.getForEmail` | `digistore24.api.affiliates.getForEmail` | `read` | See which affiliate an email address is assigned to. |
| `affiliates.getReferrer` | `digistore24.api.affiliates.getReferrer` | `read` | See who referred an affiliate. |
| `affiliates.getTopList` | `digistore24.api.affiliates.getTopList` | `read` | Rank your affiliates by sales in a period. |
| `affiliates.getTrackingScript` | `digistore24.api.affiliates.getTrackingScript` | `read` | Get a script for your landing page that stores the current affiliate and campaign in form fields. |
| `affiliates.listCommissions` | `digistore24.api.affiliates.listCommissions` | `read` | List commissions earned or paid, by date, type or order. |
| `affiliates.setCommission` | `digistore24.api.affiliates.setCommission` | `destructive` | Change an affiliate's commission or approval for your products. With product_ids "all" it covers every product. |
| `affiliates.setForEmail` | `digistore24.api.affiliates.setForEmail` | `destructive` | Assign an email address to an affiliate, who then earns the commission on its orders. |
| `affiliates.setReferrer` | `digistore24.api.affiliates.setReferrer` | `destructive` | Set who referred an affiliate and what they earn for it. |
| `affiliates.validate` | `digistore24.api.affiliates.validate` | `read` | Check whether an affiliate name exists and may promote your products. |
| `buyers.get` | `digistore24.api.buyers.get` | `read` | Get one buyer's contact details. |
| `buyers.list` | `digistore24.api.buyers.list` | `read` | List your buyers with contact details. |
| `buyers.update` | `digistore24.api.buyers.update` | `destructive` | Change a buyer's contact details. A new email address changes where Digistore24 sends their order emails. |
| `buyUrls.create` | `digistore24.api.buyUrls.create` | `destructive` | Create an order link with prefilled buyer details, special prices or a voucher. Anyone with the link can buy at those terms. |
| `buyUrls.delete` | `digistore24.api.buyUrls.delete` | `destructive` | Delete a personal order link, so it stops working. |
| `buyUrls.list` | `digistore24.api.buyUrls.list` | `read` | List the personal order links you have created. |
| `conversionTools.createSocialProof` | `digistore24.api.conversionTools.createSocialProof` | `write` | Create a widget that shows recent purchases. Nothing shows until you place its code on a page. |
| `conversionTools.list` | `digistore24.api.conversionTools.list` | `read` | List conversion tools of the given types: smartupgrade, socialproof_box, socialproof_bubble, countdown. |
| `conversionTools.updateSocialProof` | `digistore24.api.conversionTools.updateSocialProof` | `destructive` | Change a social proof widget that may already be on your pages. |
| `deliveries.get` | `digistore24.api.deliveries.get` | `read` | Get one delivery with address, items and tracking. |
| `deliveries.list` | `digistore24.api.deliveries.list` | `read` | List deliveries, filtered by order, status or date. |
| `deliveries.setInProgress` | `digistore24.api.deliveries.setInProgress` | `write` | Mark a delivery as in progress, so others know it is being handled. Check is_set_in_progress in the reply. |
| `deliveries.update` | `digistore24.api.deliveries.update` | `destructive` | Change a delivery's status, quantity or tracking. notify_via_email true emails the buyer. |
| `etickets.create` | `digistore24.api.etickets.create` | `destructive` | Issue free e-tickets to a person. Digistore24 doesn't say whether it emails them. |
| `etickets.get` | `digistore24.api.etickets.get` | `read` | Get one e-ticket with its download link. |
| `etickets.getSettings` | `digistore24.api.etickets.getSettings` | `read` | List the owners, templates and places you can use for e-tickets. |
| `etickets.list` | `digistore24.api.etickets.list` | `read` | List e-tickets, filtered by order, buyer, event place or date. |
| `etickets.listLocations` | `digistore24.api.etickets.listLocations` | `read` | List event places. |
| `etickets.listTemplates` | `digistore24.api.etickets.listTemplates` | `read` | List e-ticket templates. |
| `etickets.validate` | `digistore24.api.etickets.validate` | `read` | Check whether an e-ticket is valid for a place and date. It doesn't mark the ticket as used. |
| `images.create` | `digistore24.api.images.create` | `write` | Copy an image from a public link into Digistore24. |
| `images.delete` | `digistore24.api.images.delete` | `destructive` | Delete an image. |
| `images.get` | `digistore24.api.images.get` | `read` | Get one image with its link. |
| `images.list` | `digistore24.api.images.list` | `read` | List your images of one usage type, such as product. |
| `invoices.list` | `digistore24.api.invoices.list` | `read` | List the invoices of an order with their links. |
| `invoices.resend` | `digistore24.api.invoices.resend` | `destructive` | Email all invoices of an order to the buyer again. |
| `jointVentures.create` | `digistore24.api.jointVentures.create` | `destructive` | Give a partner a share of a product's sales. |
| `jointVentures.update` | `digistore24.api.jointVentures.update` | `destructive` | Change a partner's share, rights or approval. |
| `licenses.validate` | `digistore24.api.licenses.validate` | `read` | Check a license key against an order, with its payment status. |
| `marketplace.create` | `digistore24.api.marketplace.create` | `write` | Prepare a marketplace entry for one of your products. It isn't listed until marketplace.requestApproval and Digistore24's review. |
| `marketplace.delete` | `digistore24.api.marketplace.delete` | `destructive` | Delete a marketplace entry. |
| `marketplace.get` | `digistore24.api.marketplace.get` | `read` | Get one marketplace entry with its approval status. |
| `marketplace.getStats` | `digistore24.api.marketplace.getStats` | `read` | Get sales figures of your marketplace entries. |
| `marketplace.list` | `digistore24.api.marketplace.list` | `read` | List your marketplace entries. |
| `marketplace.requestApproval` | `digistore24.api.marketplace.requestApproval` | `destructive` | Send a marketplace entry to Digistore24 for review. It is listed publicly once approved. |
| `orderForms.delete` | `digistore24.api.orderForms.delete` | `destructive` | Delete an order form. |
| `orderForms.get` | `digistore24.api.orderForms.get` | `read` | Get one order form with its settings. |
| `orderForms.getOptions` | `digistore24.api.orderForms.getOptions` | `read` | List the allowed values for order form settings. |
| `orderForms.list` | `digistore24.api.orderForms.list` | `read` | List your order forms. |
| `orderForms.listCustomRecords` | `digistore24.api.orderForms.listCustomRecords` | `read` | List what buyers entered in custom forms, for all orders or one. |
| `orderForms.update` | `digistore24.api.orderForms.update` | `destructive` | Change a live order form: texts, layout, scripts and upsells. |
| `paymentPlans.create` | `digistore24.api.paymentPlans.create` | `destructive` | Add a price to a product: one payment, instalments or a subscription. Buyers can choose it unless is_active is N. |
| `paymentPlans.delete` | `digistore24.api.paymentPlans.delete` | `destructive` | Delete a payment plan, so new buyers can't choose it. |
| `paymentPlans.list` | `digistore24.api.paymentPlans.list` | `read` | List the payment plans of a product. |
| `paymentPlans.update` | `digistore24.api.paymentPlans.update` | `destructive` | Change a payment plan's price, billing or whether buyers can choose it. |
| `payouts.getExpected` | `digistore24.api.payouts.getExpected` | `read` | See the payouts you can expect, with dates and amounts. |
| `payouts.list` | `digistore24.api.payouts.list` | `read` | List payouts made to you. |
| `productGroups.create` | `digistore24.api.productGroups.create` | `write` | Create a folder for organizing products. |
| `productGroups.delete` | `digistore24.api.productGroups.delete` | `destructive` | Delete a product folder. |
| `productGroups.get` | `digistore24.api.productGroups.get` | `read` | Get one product folder. |
| `productGroups.list` | `digistore24.api.productGroups.list` | `read` | List your product folders. |
| `productGroups.update` | `digistore24.api.productGroups.update` | `write` | Rename or reorder a product folder. |
| `products.copy` | `digistore24.api.products.copy` | `destructive` | Copy a product, with changes in data. The copy can go on sale like the original; set is_active to N to prepare it first. |
| `products.create` | `digistore24.api.products.create` | `destructive` | Create a product. It can go on sale once approved and active. Set is_active to N to prepare it first. |
| `products.delete` | `digistore24.api.products.delete` | `destructive` | Delete a product. It can no longer be sold. |
| `products.editTexts` | `digistore24.api.products.editTexts` | `write` | Change a product's names, descriptions, access instructions or notes. Price, links and whether it is on sale stay as they are. |
| `products.get` | `digistore24.api.products.get` | `read` | Get one product with its texts, links, settings and images. |
| `products.list` | `digistore24.api.products.list` | `read` | List your products. Digistore24 may return them as a list or under products. |
| `products.listAddons` | `digistore24.api.products.listAddons` | `read` | List the add-ons sold with a product. |
| `products.listDeliverableTypes` | `digistore24.api.products.listDeliverableTypes` | `read` | List the deliverable types used in a product's legal details. |
| `products.listSplitTests` | `digistore24.api.products.listSplitTests` | `read` | List the split tests of a product. |
| `products.listTypes` | `digistore24.api.products.listTypes` | `read` | List the product types you can use for a new product. |
| `products.setLegalDetails` | `digistore24.api.products.setLegalDetails` | `destructive` | Replace a product's legal details, such as manufacturer address and safety information, which buyers see. Printed books need the manufacturer's address; other goods need safety information too. |
| `products.update` | `digistore24.api.products.update` | `destructive` | Change a product's texts, links, prices, affiliate terms, approval or whether it is on sale. |
| `purchases.addBalance` | `digistore24.api.purchases.addBalance` | `destructive` | Add credit to a subscription or instalment order. The next payments are reduced by it. |
| `purchases.bill` | `digistore24.api.purchases.bill` | `destructive` | Charge a buyer for a further product, using the payment details of an earlier order. Needs the Billing on demand right. |
| `purchases.changeAddons` | `digistore24.api.purchases.changeAddons` | `destructive` | Add or remove products on a running order and charge the difference. Needs the Billing on demand right. |
| `purchases.chargeRebilling` | `digistore24.api.purchases.chargeRebilling` | `destructive` | Charge the next payment of an order now. Needs the Billing on demand right and a payment plan billed by trigger. |
| `purchases.get` | `digistore24.api.purchases.get` | `read` | Get one or more orders with payments, items, buyer and billing status. Several comma-separated IDs return an object keyed by ID. |
| `purchases.getAffiliateInvite` | `digistore24.api.purchases.getAffiliateInvite` | `read` | Get the buyer's invitation to the customer-to-affiliate program for an order. |
| `purchases.getTracking` | `digistore24.api.purchases.getTracking` | `read` | Get the affiliate and campaign tracking data of one or more orders. |
| `purchases.list` | `digistore24.api.purchases.list` | `read` | List your orders, including those you earn a commission on. Without from, only the last 24 hours. Filter by buyer, product, status or affiliate in search. |
| `purchases.listByEmail` | `digistore24.api.purchases.listByEmail` | `read` | List the orders of one buyer's email address. |
| `purchases.listDownloads` | `digistore24.api.purchases.listDownloads` | `read` | List the download links of one or more orders and how often they were used. |
| `purchases.logAccess` | `digistore24.api.purchases.logAccess` | `write` | Record that a buyer logged in and opened paid content. German refund rules rely on it, so send only real visits. |
| `purchases.refund` | `digistore24.api.purchases.refund` | `destructive` | Refund every payment of an order that may be refunded. force true tries even when the refund policy says no. |
| `purchases.refundPart` | `digistore24.api.purchases.refundPart` | `destructive` | Refund part of a payment. It counts as a discount, and the order status stays the same. |
| `purchases.resendConfirmation` | `digistore24.api.purchases.resendConfirmation` | `destructive` | Email the order confirmation to the buyer again. |
| `purchases.startRebilling` | `digistore24.api.purchases.startRebilling` | `destructive` | Resume stopped payments, so the buyer is charged again. Check modified and note in the reply. |
| `purchases.stopRebilling` | `digistore24.api.purchases.stopRebilling` | `destructive` | Stop the recurring payments of a subscription or instalment order. |
| `purchases.update` | `digistore24.api.purchases.update` | `destructive` | Change an order's tracking or custom value, unlock its invoices, or move its next payment date. |
| `purchases.upgrade` | `digistore24.api.purchases.upgrade` | `destructive` | Upgrade an order and charge the buyer without asking them. Needs the Billing on demand right. Make sure the buyer agreed first. |
| `rebilling.listStatusChanges` | `digistore24.api.rebilling.listStatusChanges` | `read` | List subscriptions whose payments started or stopped in a period. |
| `reference.listCountries` | `digistore24.api.reference.listCountries` | `read` | List the countries Digistore24 supports, with their codes. |
| `reference.listCurrencies` | `digistore24.api.reference.listCurrencies` | `read` | List currencies with their lowest and highest price, and exchange rates with convert_to. |
| `serviceProofs.answer` | `digistore24.api.serviceProofs.answer` | `destructive` | Answer a proof request: send proof that the service was delivered, or accept the refund with exec_refund. |
| `serviceProofs.get` | `digistore24.api.serviceProofs.get` | `read` | Get one request to prove a delivered service. |
| `serviceProofs.list` | `digistore24.api.serviceProofs.list` | `read` | List requests to prove that a service was delivered. |
| `shipping.create` | `digistore24.api.shipping.create` | `destructive` | Create a shipping cost rule. It changes what buyers pay unless is_active is false. |
| `shipping.delete` | `digistore24.api.shipping.delete` | `destructive` | Delete a shipping cost rule. |
| `shipping.get` | `digistore24.api.shipping.get` | `read` | Get one shipping cost rule. |
| `shipping.list` | `digistore24.api.shipping.list` | `read` | List your shipping cost rules. |
| `shipping.update` | `digistore24.api.shipping.update` | `destructive` | Change a shipping cost rule, and so what buyers pay. |
| `stats.getClicksAndEarnings` | `digistore24.api.stats.getClicksAndEarnings` | `read` | Get clicks and earnings by date and campaign key. |
| `stats.getDailyAmounts` | `digistore24.api.stats.getDailyAmounts` | `read` | Get sales amounts per day. |
| `stats.getSales` | `digistore24.api.stats.getSales` | `read` | Get sales figures by day, week, month, quarter or year. |
| `stats.getSummary` | `digistore24.api.stats.getSummary` | `read` | Get today's, this month's and this year's sales in one reply. |
| `transactions.list` | `digistore24.api.transactions.list` | `read` | List payments, refunds and chargebacks. Without from, only the last 24 hours. |
| `transactions.refund` | `digistore24.api.transactions.refund` | `destructive` | Refund one payment of an order. force true tries even when the refund policy says no. |
| `transactions.reportFraud` | `digistore24.api.transactions.reportFraud` | `destructive` | Report the buyer or the affiliate of a payment to Digistore24 as fraud. |
| `upgrades.create` | `digistore24.api.upgrades.create` | `destructive` | Create an upgrade path buyers can take from one product to another. |
| `upgrades.delete` | `digistore24.api.upgrades.delete` | `destructive` | Delete an upgrade path. |
| `upgrades.get` | `digistore24.api.upgrades.get` | `read` | Get one upgrade path. With order_ids it also says which orders can use it. |
| `upgrades.getSmart` | `digistore24.api.upgrades.getSmart` | `read` | Get one smart upgrade widget, and with purchase_id what it offers that buyer. |
| `upgrades.list` | `digistore24.api.upgrades.list` | `read` | List the upgrade paths between your products. |
| `upgrades.listSmart` | `digistore24.api.upgrades.listSmart` | `read` | List your smart upgrade widgets. |
| `upsells.createButton` | `digistore24.api.upsells.createButton` | `write` | Create a buy button for a thank-you page. Nothing shows until you place its code on a page. |
| `upsells.deleteAll` | `digistore24.api.upsells.deleteAll` | `destructive` | Remove every upsell shown after a product. |
| `upsells.get` | `digistore24.api.upsells.get` | `read` | Get the upsells shown after a product, by position. |
| `upsells.replace` | `digistore24.api.upsells.replace` | `destructive` | Replace the upsells shown after a product. Positions you leave out are removed. |
| `upsells.updateButton` | `digistore24.api.upsells.updateButton` | `destructive` | Change a buy button that may already be on your pages. |
| `vouchers.create` | `digistore24.api.vouchers.create` | `destructive` | Create a discount code buyers can use. |
| `vouchers.delete` | `digistore24.api.vouchers.delete` | `destructive` | Delete a voucher, so its code stops working. |
| `vouchers.get` | `digistore24.api.vouchers.get` | `read` | Get one voucher by its code. |
| `vouchers.list` | `digistore24.api.vouchers.list` | `read` | List your voucher codes. |
| `vouchers.update` | `digistore24.api.vouchers.update` | `destructive` | Change a voucher's discount, products, dates or remaining uses. Its code stays the same. |
| `vouchers.validate` | `digistore24.api.vouchers.validate` | `read` | Check whether a prepaid coupon code is valid and how much is left on it. |
| `webhooks.create` | `digistore24.api.webhooks.create` | `destructive` | Create or replace the IPN connection with this domain_id. Digistore24 then posts order data to ipn_url. |
| `webhooks.delete` | `digistore24.api.webhooks.delete` | `destructive` | Delete an IPN connection by its domain_id. Notifications to it stop. |
| `webhooks.get` | `digistore24.api.webhooks.get` | `read` | Get the settings of an IPN (webhook) connection made through the API. Its password is left out. |

## Auth

In the vendor view, create a full access or read only key under **Settings > Account access > API keys**.

## Webhooks

Handles 11 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/digistore24

## License

Apache-2.0
