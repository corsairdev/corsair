# @corsair-dev/foxyio

Manage a Foxy store: customers, transactions, refunds, subscriptions, carts, coupons and gift cards.

## Install

```bash
pnpm add @corsair-dev/foxyio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `foxyio.api.account.get` | `read` | Read which store this connection works with. related.store is the store_id the other operations need. |
| `cartCoupons.apply` | `foxyio.api.cartCoupons.apply` | `destructive` | Apply a coupon code to a cart. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription. |
| `cartCoupons.list` | `foxyio.api.cartCoupons.list` | `read` | List the coupon codes applied to a cart. |
| `cartCoupons.remove` | `foxyio.api.cartCoupons.remove` | `destructive` | Take a coupon code off a cart. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription. |
| `cartItems.add` | `foxyio.api.cartItems.add` | `destructive` | Add a product to a cart with the name and price you give. Foxy keeps no product list, so nothing checks the price. With a subscription_frequency, paying for the cart starts a subscription. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription. |
| `cartItems.addOption` | `foxyio.api.cartItems.addOption` | `destructive` | Add an option to a product in a cart. It can change the price. An ID from transactions.listItems belongs to a paid order, and is refused. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription. |
| `cartItems.delete` | `foxyio.api.cartItems.delete` | `destructive` | Take a product out of a cart. An ID from transactions.listItems belongs to a paid order, and is refused. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription. |
| `cartItems.list` | `foxyio.api.cartItems.list` | `read` | List the products in a cart. |
| `cartItems.listOptions` | `foxyio.api.cartItems.listOptions` | `read` | List the options of a product in a cart, such as size and color. |
| `cartItems.update` | `foxyio.api.cartItems.update` | `destructive` | Change a product in a cart, such as its quantity or price. An ID from transactions.listItems belongs to a paid order, and is refused. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription. |
| `carts.charge` | `foxyio.api.carts.charge` | `destructive` | Charge the default saved card of the customer for everything in the cart, right now. An item with a subscription_frequency also starts a subscription, which charges again on its own. It makes a transaction and deletes the cart, so do not use it on the template of a subscription. The cart needs a customer_id. |
| `carts.create` | `foxyio.api.carts.create` | `write` | Create an empty cart. Add products with cartItems.add, then share the link from carts.createLink or charge a saved card with carts.charge. |
| `carts.createLink` | `foxyio.api.carts.createLink` | `destructive` | Make a link that opens the cart in a browser, so that a customer can check out. Anyone who has the link can open the cart, so give it to that customer only. |
| `carts.delete` | `foxyio.api.carts.delete` | `destructive` | Delete a cart. Do not delete the template of a subscription. |
| `carts.get` | `foxyio.api.carts.get` | `read` | Read one cart. zoom=items adds its products. |
| `carts.list` | `foxyio.api.carts.list` | `read` | List the open and abandoned carts of a store. |
| `carts.update` | `foxyio.api.carts.update` | `destructive` | Change the customer or the addresses of a cart. The cart can be the template of a subscription. Then the change raises or lowers what the customer pays from the next renewal, and Foxy sends the modified webhook of the subscription. |
| `couponCodes.create` | `foxyio.api.couponCodes.create` | `destructive` | Add a code to a coupon. Customers can use it at once. |
| `couponCodes.delete` | `foxyio.api.couponCodes.delete` | `destructive` | Delete a coupon code. Customers can no longer use it. |
| `couponCodes.list` | `foxyio.api.couponCodes.list` | `read` | List the codes of a coupon and how often each was used. |
| `couponCodes.listUses` | `foxyio.api.couponCodes.listUses` | `read` | List the transactions that used a coupon code. |
| `coupons.create` | `foxyio.api.coupons.create` | `destructive` | Create a discount. It is live as soon as it has a code, or at once with customer_auto_apply. coupon_discount_details holds the steps, such as 1-10 for 10 off from one product. Without limits or restrictions, anyone with a code can use it on every product any number of times. |
| `coupons.delete` | `foxyio.api.coupons.delete` | `destructive` | Delete a coupon. Its codes stop giving the discount. |
| `coupons.get` | `foxyio.api.coupons.get` | `read` | Read one coupon with its discount and limits. |
| `coupons.list` | `foxyio.api.coupons.list` | `read` | List the coupons of a store. |
| `coupons.update` | `foxyio.api.coupons.update` | `destructive` | Change a coupon. Checkouts use the new discount and limits at once. A use limit of 0 is unlimited, and an empty restriction opens the coupon to every product or customer. To stop a coupon, delete its codes with couponCodes.delete or set an end_date. |
| `customerAddresses.create` | `foxyio.api.customerAddresses.create` | `write` | Add an address to a customer. |
| `customerAddresses.delete` | `foxyio.api.customerAddresses.delete` | `destructive` | Delete an address of a customer. |
| `customerAddresses.get` | `foxyio.api.customerAddresses.get` | `read` | Read one address of a customer. |
| `customerAddresses.list` | `foxyio.api.customerAddresses.list` | `read` | List the addresses of a customer. |
| `customerAddresses.update` | `foxyio.api.customerAddresses.update` | `write` | Change an address of a customer. Later orders can ship to it. |
| `customerAttributes.create` | `foxyio.api.customerAttributes.create` | `write` | Add an attribute to a customer that the public cannot see. Coupons can apply by themselves to customers with a matching attribute. |
| `customerAttributes.createPublic` | `foxyio.api.customerAttributes.createPublic` | `destructive` | Add an attribute to a customer that anyone can see, customers too. It cannot be made private later, only deleted. Coupons can apply by themselves to customers with a matching attribute. |
| `customerAttributes.delete` | `foxyio.api.customerAttributes.delete` | `destructive` | Delete an attribute of a customer. |
| `customerAttributes.list` | `foxyio.api.customerAttributes.list` | `read` | List the attributes of a customer. An attribute is a name with a value that you or another tool keeps on the record. |
| `customerAttributes.update` | `foxyio.api.customerAttributes.update` | `destructive` | Change the name or value of an attribute of a customer. If it is public, anyone can see the new text at once. |
| `customers.changeEmail` | `foxyio.api.customers.changeEmail` | `destructive` | Change the email address of a customer. They sign in at checkout with it, and receipts go to it. |
| `customers.create` | `foxyio.api.customers.create` | `write` | Add a customer. Foxy makes up a password, and the customer can ask for a new one at checkout. |
| `customers.delete` | `foxyio.api.customers.delete` | `destructive` | Delete a customer. Foxy does not say what happens to their subscriptions, so look at subscriptions.list first. |
| `customers.get` | `foxyio.api.customers.get` | `read` | Read one customer. Password fields are left out. |
| `customers.getPaymentMethod` | `foxyio.api.customers.getPaymentMethod` | `read` | Read the saved card of a customer: its type, last digits and expiry. |
| `customers.list` | `foxyio.api.customers.list` | `read` | List the customers of a store. |
| `customers.update` | `foxyio.api.customers.update` | `write` | Change the name or tax number of a customer. |
| `downloadables.list` | `foxyio.api.downloadables.list` | `read` | List the files a store sells as downloads. |
| `errorEntries.list` | `foxyio.api.errorEntries.list` | `read` | List the errors customers ran into at checkout, with what they sent. |
| `errorEntries.update` | `foxyio.api.errorEntries.update` | `write` | Hide an error in the Foxy admin, or show it again. |
| `giftCardCodes.create` | `foxyio.api.giftCardCodes.create` | `destructive` | Make a gift card code with a balance. It is worth money in the store at once. |
| `giftCardCodes.delete` | `foxyio.api.giftCardCodes.delete` | `destructive` | Delete a gift card code. The customer can no longer spend its balance. |
| `giftCardCodes.get` | `foxyio.api.giftCardCodes.get` | `read` | Read one gift card code with its balance. Only the last 4 characters of the code show. |
| `giftCardCodes.list` | `foxyio.api.giftCardCodes.list` | `read` | List the gift card codes of a store with their balance. Anyone who has a code can spend it, so only its last 4 characters show. Filter by code to look one up. |
| `giftCardCodes.sendEmail` | `foxyio.api.giftCardCodes.sendEmail` | `destructive` | Send the gift card email to its recipient again. It works only for codes a customer bought. Without a gift email template on the item category, Foxy answers with success but sends nothing. |
| `giftCardCodes.update` | `foxyio.api.giftCardCodes.update` | `destructive` | Change the balance, end date or owner of a gift card code. The new balance replaces the old one. |
| `giftCards.create` | `foxyio.api.giftCards.create` | `write` | Create a gift card program. Customers need a code from giftCardCodes.create to spend anything. |
| `giftCards.delete` | `foxyio.api.giftCards.delete` | `destructive` | Delete a gift card program. Foxy does not say what happens to codes with a balance, so look at giftCardCodes.list first. |
| `giftCards.get` | `foxyio.api.giftCards.get` | `read` | Read one gift card program. |
| `giftCards.list` | `foxyio.api.giftCards.list` | `read` | List the gift card programs of a store. |
| `itemCategories.get` | `foxyio.api.itemCategories.get` | `read` | Read one item category. |
| `itemCategories.list` | `foxyio.api.itemCategories.list` | `read` | List the item categories of a store. They decide shipping, tax, handling fees and which emails are sent. |
| `paymentMethods.listExpiring` | `foxyio.api.paymentMethods.listExpiring` | `read` | List the saved cards that expire soon and belong to active subscriptions. |
| `reports.create` | `foxyio.api.reports.create` | `write` | Ask Foxy to make a report over a period. It takes a while: read it again with reports.get. |
| `reports.get` | `foxyio.api.reports.get` | `read` | Read one report. When its status is ready, download_url links to the file for about 10 minutes. |
| `reports.list` | `foxyio.api.reports.list` | `read` | List the reports of a store and whether they are ready. |
| `storeAttributes.create` | `foxyio.api.storeAttributes.create` | `write` | Add an attribute to a store that the public cannot see. |
| `storeAttributes.createPublic` | `foxyio.api.storeAttributes.createPublic` | `destructive` | Add an attribute to a store that anyone can see, customers too. It cannot be made private later, only deleted. |
| `storeAttributes.delete` | `foxyio.api.storeAttributes.delete` | `destructive` | Delete an attribute of a store. |
| `storeAttributes.list` | `foxyio.api.storeAttributes.list` | `read` | List the attributes of a store. An attribute is a name with a value that you or another tool keeps on the record. |
| `storeAttributes.update` | `foxyio.api.storeAttributes.update` | `destructive` | Change the name or value of an attribute of a store. If it is public, anyone can see the new text at once. |
| `stores.get` | `foxyio.api.stores.get` | `read` | Read the settings of a store. Its passwords and keys are left out. |
| `stores.listUsers` | `foxyio.api.stores.listUsers` | `read` | List the Foxy users who can manage a store. |
| `subscriptionAttributes.create` | `foxyio.api.subscriptionAttributes.create` | `write` | Add an attribute to a subscription that the public cannot see. |
| `subscriptionAttributes.createPublic` | `foxyio.api.subscriptionAttributes.createPublic` | `destructive` | Add an attribute to a subscription that anyone can see, customers too. It cannot be made private later, only deleted. |
| `subscriptionAttributes.delete` | `foxyio.api.subscriptionAttributes.delete` | `destructive` | Delete an attribute of a subscription. |
| `subscriptionAttributes.list` | `foxyio.api.subscriptionAttributes.list` | `read` | List the attributes of a subscription. An attribute is a name with a value that you or another tool keeps on the record. |
| `subscriptionAttributes.update` | `foxyio.api.subscriptionAttributes.update` | `destructive` | Change the name or value of an attribute of a subscription. If it is public, anyone can see the new text at once. |
| `subscriptions.cancel` | `foxyio.api.subscriptions.cancel` | `destructive` | End a subscription on a day in the future. It does not run on that day or after it. |
| `subscriptions.chargePastDue` | `foxyio.api.subscriptions.chargePastDue` | `destructive` | Charge the customer the past due amount of a subscription now, on their saved card. |
| `subscriptions.get` | `foxyio.api.subscriptions.get` | `read` | Read one subscription. related.transaction_template is the cart with its products: read it with carts.get. The link that signs the customer in is left out. |
| `subscriptions.getSettings` | `foxyio.api.subscriptions.getSettings` | `read` | Read how the store handles failed renewals, reminders and past due amounts. |
| `subscriptions.keep` | `foxyio.api.subscriptions.keep` | `destructive` | Take back a cancellation that has not happened yet, so the subscription keeps charging the customer. |
| `subscriptions.list` | `foxyio.api.subscriptions.list` | `read` | List the subscriptions of a store. Filter by customer_id, is_active or next_transaction_date. |
| `subscriptions.listLogs` | `foxyio.api.subscriptions.listLogs` | `read` | List what happened to the subscriptions of a store, such as renewals and failed payments. Filter by subscription_id. |
| `subscriptions.listRevenueSnapshots` | `foxyio.api.subscriptions.listRevenueSnapshots` | `read` | List the snapshots of monthly recurring revenue. |
| `subscriptions.listUpcoming` | `foxyio.api.subscriptions.listUpcoming` | `read` | List the products that subscriptions will bill next. |
| `subscriptions.update` | `foxyio.api.subscriptions.update` | `destructive` | Change when and how often a subscription charges the customer. A nearer next_transaction_date charges them sooner. past_due_amount can be charged on the next run. Foxy refuses changes to a legacy PayPal subscription, which PayPal bills. |
| `taxes.get` | `foxyio.api.taxes.get` | `read` | Read one tax. |
| `taxes.list` | `foxyio.api.taxes.list` | `read` | List the taxes of a store. |
| `taxes.update` | `foxyio.api.taxes.update` | `destructive` | Change a tax. Checkouts and renewals use the new rate at once. |
| `transactionAttributes.create` | `foxyio.api.transactionAttributes.create` | `write` | Add an attribute to a transaction that the public cannot see. |
| `transactionAttributes.createPublic` | `foxyio.api.transactionAttributes.createPublic` | `destructive` | Add an attribute to a transaction that anyone can see, customers too. It cannot be made private later, only deleted. |
| `transactionAttributes.delete` | `foxyio.api.transactionAttributes.delete` | `destructive` | Delete an attribute of a transaction. |
| `transactionAttributes.list` | `foxyio.api.transactionAttributes.list` | `read` | List the attributes of a transaction. An attribute is a name with a value that you or another tool keeps on the record. |
| `transactionAttributes.update` | `foxyio.api.transactionAttributes.update` | `destructive` | Change the name or value of an attribute of a transaction. If it is public, anyone can see the new text at once. |
| `transactionFolders.create` | `foxyio.api.transactionFolders.create` | `write` | Create a folder for transactions. |
| `transactionFolders.delete` | `foxyio.api.transactionFolders.delete` | `destructive` | Delete a folder of transactions. |
| `transactionFolders.list` | `foxyio.api.transactionFolders.list` | `read` | List the folders that transactions are sorted into. |
| `transactionFolders.moveTransaction` | `foxyio.api.transactionFolders.moveTransaction` | `write` | Put a transaction in a folder. null takes it out. |
| `transactions.capture` | `foxyio.api.transactions.capture` | `destructive` | Capture a transaction that was only authorized. The customer is charged. It needs a store and gateway with transaction editing. transactions.get shows the new status. |
| `transactions.get` | `foxyio.api.transactions.get` | `read` | Read one transaction. The link to its receipt is left out, because anyone can open it. zoom adds related records, such as items,payments,shipments. |
| `transactions.list` | `foxyio.api.transactions.list` | `read` | List the transactions of a store. Filter by customer_id or subscription_id, or by date with transaction_date. |
| `transactions.listBillingAddresses` | `foxyio.api.transactions.listBillingAddresses` | `read` | List the billing addresses of a transaction. |
| `transactions.listCustomFields` | `foxyio.api.transactions.listCustomFields` | `read` | List what the customer filled in at checkout. |
| `transactions.listDiscounts` | `foxyio.api.transactions.listDiscounts` | `read` | List the discounts of a transaction. |
| `transactions.listItems` | `foxyio.api.transactions.listItems` | `read` | List the products bought in a transaction. They belong to a paid order, so the cartItems operations refuse their IDs. |
| `transactions.listLogs` | `foxyio.api.transactions.listLogs` | `read` | List the history of a transaction, such as refunds and errors. |
| `transactions.listPayments` | `foxyio.api.transactions.listPayments` | `read` | List the payments of a transaction with the card type and last digits. |
| `transactions.listShipments` | `foxyio.api.transactions.listShipments` | `read` | List the shipments of a transaction with their addresses and shipping cost. |
| `transactions.listTaxes` | `foxyio.api.transactions.listTaxes` | `read` | List the taxes of a transaction. |
| `transactions.refund` | `foxyio.api.transactions.refund` | `destructive` | Refund a transaction in full through the payment gateway. The money goes back to the customer. It does not work for a transaction that was only authorized. The API has no partial refund. It needs a store and gateway with transaction editing. transactions.get shows the new status. |
| `transactions.sendEmails` | `foxyio.api.transactions.sendEmails` | `destructive` | Send the emails of a transaction again, such as the receipt to the customer. |
| `transactions.update` | `foxyio.api.transactions.update` | `write` | Archive a transaction in the Foxy admin, or bring it back. |
| `transactions.void` | `foxyio.api.transactions.void` | `destructive` | Undo a captured transaction, usually on the day it was made and before the gateway settles it. It does not work for a transaction that was only authorized, so it does not release a hold. It needs a store and gateway with transaction editing. transactions.get shows the new status. |
| `webhooks.create` | `foxyio.api.webhooks.create` | `destructive` | Send the events of the store to an address of yours. Customer data goes to it from then on. |
| `webhooks.delete` | `foxyio.api.webhooks.delete` | `destructive` | Delete a webhook. |
| `webhooks.get` | `foxyio.api.webhooks.get` | `read` | Read one webhook. Its encryption key is left out, and only the host of its address shows, because the rest can hold a key. |
| `webhooks.list` | `foxyio.api.webhooks.list` | `read` | List the webhooks of a store. Their encryption keys are left out, and only the host of each address shows, because the rest can hold a key. |
| `webhooks.update` | `foxyio.api.webhooks.update` | `destructive` | Change where a webhook sends its events, or turn it on or off. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 13 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/foxyio

## License

Apache-2.0
