# @corsair-dev/hitpay

Manage HitPay payment requests, refunds, subscriptions, payouts, bank transfers, bills and products.

## Install

```bash
pnpm add @corsair-dev/hitpay
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getStatus` | `hitpay.api.account.getStatus` | `read` | Get the account status. The operation is scoped to the business authenticated by the API key. |
| `balances.emailTransactionsExport` | `hitpay.api.balances.emailTransactionsExport` | `destructive` | Export Balance Breakdown and the exported file will be included in attachment of sending email to the business's admin email. Currenly, we only support `Adyen` provider. |
| `balances.list` | `hitpay.api.balances.list` | `read` | Get Balances. The operation is scoped to the business authenticated by the API key. |
| `balances.listTransactions` | `hitpay.api.balances.listTransactions` | `read` | Get Balance Transactions and it's only applicable for Singapore merchants with Cards (by Adyen) Balance. |
| `beneficiaries.create` | `hitpay.api.beneficiaries.create` | `destructive` | A beneficiary is a person or business receiving the funds. HitPay currently supports local beneficiaries, enabling payouts within the same country and region. |
| `beneficiaries.delete` | `hitpay.api.beneficiaries.delete` | `destructive` | Permanently removes the specified beneficiary from the business account. |
| `beneficiaries.get` | `hitpay.api.beneficiaries.get` | `read` | Get a beneficiary by ID. The operation is scoped to the business authenticated by the API key. |
| `beneficiaries.getSchema` | `hitpay.api.beneficiaries.getSchema` | `read` | This API returns a dynamic schema that depends on the values of certain parameters. The schema contains the fields and validation rules for each payment scenario. A payment scenario is a combination of these parameters:country, transfer_method,transfer_type, currency, holder_type and bank_swift_code. To get the final schema, you need to submit the field values and re-render the form multiple times until all the fields are completed. For example, if you submit only the country parameter, the API will return a schema with the fields for country and transfer_method. If you submit the country and transfer_method parameters, the API will return a schema with the fields for country, transfer_method, currency, and so on. |
| `beneficiaries.list` | `hitpay.api.beneficiaries.list` | `read` | Get list of beneficiaries. The operation is scoped to the business authenticated by the API key. |
| `beneficiaries.update` | `hitpay.api.beneficiaries.update` | `destructive` | we only accept to update nickname, remark and is_favourite fields. |
| `billFiles.upload` | `hitpay.api.billFiles.upload` | `write` | Upload the invoice of a bill you are about to create: a PDF, JPG or PNG up to 10 MB. Pass the returned `id` in the bill's `attachments`. A file can be attached to one bill only, and a file no bill is created with within 24 hours is deleted. |
| `bills.cancel` | `hitpay.api.bills.cancel` | `destructive` | Cancel a bill nobody has acted on yet: status `pending`, not funded and with no transfer. Use it to undo a wrong bill, or when the invoice is voided in your system. The bill and its invoice file are kept, and the bills it was flagged as a duplicate of are checked again. A bill awaiting approval, approved, scheduled, in compliance screening or with a transfer returns 409; cancel it in the dashboard. |
| `bills.create` | `hitpay.api.bills.create` | `destructive` | Create a bill from its data, with its invoice file uploaded first through `POST /v1/files`. The data is used as sent; the file is not read. The bill is created `pending` with source `api`, and no approval rule runs. A person sends it for approval in the dashboard, at `dashboard_url`, and the approval rules apply to that person. Paying and scheduling also happen in the dashboard. The response flags a bill that matches another bill of the business, such as the same invoice sent twice, in `is_duplicated` and `duplicates`. Send an `Idempotency-Key` header to retry safely. |
| `bills.get` | `hitpay.api.bills.get` | `read` | Get a single bill. The operation is scoped to the business authenticated by the API key. |
| `bills.list` | `hitpay.api.bills.list` | `read` | The business's bills, newest first. Without `statuses`, cancelled bills and bills still being read from a file are left out. |
| `bills.update` | `hitpay.api.bills.update` | `destructive` | Replace the data of a bill nobody has acted on yet: status `pending`, not funded and with no transfer. Any other bill returns 409; edit it in the dashboard. The invoice file cannot be changed. Send every field. `invoice_number`, `invoice_date`, `due_date`, `category_id` and `description` accept `null` to clear them. |
| `charges.get` | `hitpay.api.charges.get` | `read` | Get charge details. The operation is scoped to the business authenticated by the API key. |
| `charges.list` | `hitpay.api.charges.list` | `read` | Get all charges. The operation is scoped to the business authenticated by the API key. |
| `charges.listPaymentAttempts` | `hitpay.api.charges.listPaymentAttempts` | `read` | List the attempts made to pay the charge, newest first, including declined card payments. The list is not paginated and returns the 100 most recent attempts. A declined card does not change the charge, which stays `requires_payment_method`. Take the charge ID from the `payments` array of `GET /v1/payment-requests/{request_id}`, which lists unpaid charges too. |
| `charges.listSucceededForExport` | `hitpay.api.charges.listSucceededForExport` | `read` | Returns succeeded charges as JSON, 100 per page, newest first. This endpoint does not return a CSV file; to get a CSV export, use the Charges export in the dashboard, which emails you a CSV. |
| `charges.printReceipt` | `hitpay.api.charges.printReceipt` | `destructive` | Print out charge and refund receipts. Applicable for Singapore merchants who use an All-in-One Terminal only. |
| `coupons.create` | `hitpay.api.coupons.create` | `destructive` | Create a coupon code customers can use at checkout. Amounts are sent in major currency units and returned in minor units (cents). |
| `coupons.delete` | `hitpay.api.coupons.delete` | `destructive` | Delete a coupon. Customers can no longer use its code. |
| `coupons.get` | `hitpay.api.coupons.get` | `read` | Get a coupon, including the categories or products it applies to. |
| `coupons.list` | `hitpay.api.coupons.list` | `read` | List the business's coupons, newest first. Uses page-number pagination. List items don't include `applies_to_ids`; get a single coupon for those. |
| `coupons.update` | `hitpay.api.coupons.update` | `destructive` | Replace a coupon's settings. This is a full update: send every required field, even the ones that don't change (sending only some fields returns 422). Omitting `starts_at`, `ends_at`, `coupons_left` or `banner_text` keeps their current values. For `coupon_type` 2 or 3, `applies_to_ids` replaces the current list. |
| `coupons.updateFields` | `hitpay.api.coupons.updateFields` | `destructive` | Same as `PUT /v1/coupons/{coupon_id}`. Despite the method, this is not a partial update: every required field must be sent. |
| `customers.create` | `hitpay.api.customers.create` | `write` | This endpoint allows you to create a customer. The customer will be created with the provided details and will be returned in the response. |
| `customers.delete` | `hitpay.api.customers.delete` | `destructive` | This endpoint allows you to delete a customer. |
| `customers.get` | `hitpay.api.customers.get` | `read` | A customer is a person or a company that is registered with HitPay. This endpoint allows you to retrieve a customer's details. |
| `customers.list` | `hitpay.api.customers.list` | `read` | This endpoint allows you to retrieve all customers. |
| `customers.update` | `hitpay.api.customers.update` | `destructive` | This endpoint allows you to update a customer's details. |
| `invoices.create` | `hitpay.api.invoices.create` | `destructive` | Create the invoice. The operation is scoped to the business authenticated by the API key. |
| `invoices.delete` | `hitpay.api.invoices.delete` | `destructive` | Delete Invoice. The operation is scoped to the business authenticated by the API key. |
| `invoices.list` | `hitpay.api.invoices.list` | `read` | Get the invoice and filter. |
| `invoices.update` | `hitpay.api.invoices.update` | `destructive` | Update the invoice. The operation is scoped to the business authenticated by the API key. |
| `locations.create` | `hitpay.api.locations.create` | `write` | Create a new location for the authenticated business. The business is resolved from the API key or OAuth bearer token. Newly created locations are active by default. |
| `locations.delete` | `hitpay.api.locations.delete` | `destructive` | Permanently delete a location. The location must be inactive before deletion — call `PATCH /v1/locations/{location}` with `{"active": false}` first. Deletion is blocked if the location is still active, or if it is the last remaining location. |
| `locations.get` | `hitpay.api.locations.get` | `read` | Retrieve a single location by ID for the authenticated business. Returns `404` if the location does not exist or belongs to another business. |
| `locations.list` | `hitpay.api.locations.list` | `read` | Returns a paginated list of locations for the authenticated business. The business is resolved from the API key (`X-BUSINESS-API-KEY`) or OAuth bearer token. Cashiers and managers only see locations assigned to them. |
| `locations.setActive` | `hitpay.api.locations.setActive` | `destructive` | Activate or deactivate a location. A location must be deactivated before it can be deleted. Deactivation is blocked if: - the location is the only active location, or - the location is set as the main or back-order location. |
| `locations.update` | `hitpay.api.locations.update` | `destructive` | Update an existing location's address fields. All fields are required. |
| `notifications.list` | `hitpay.api.notifications.list` | `read` | Use this API to get the notification setting. |
| `notifications.update` | `hitpay.api.notifications.update` | `destructive` | Use this API to update the notification setting. |
| `orders.create` | `hitpay.api.orders.create` | `destructive` | Create Order with the given data. The order will be created with a `draft` status. |
| `orders.delete` | `hitpay.api.orders.delete` | `destructive` | Delete Order. The operation is scoped to the business authenticated by the API key. |
| `orders.get` | `hitpay.api.orders.get` | `read` | Get the order details. The operation is scoped to the business authenticated by the API key. |
| `orders.list` | `hitpay.api.orders.list` | `read` | Get and filter the orders. |
| `orders.update` | `hitpay.api.orders.update` | `destructive` | Update the order. The operation is scoped to the business authenticated by the API key. |
| `paymentAttempts.get` | `hitpay.api.paymentAttempts.get` | `read` | Get one payment attempt by its ID. |
| `paymentRequests.create` | `hitpay.api.paymentRequests.create` | `destructive` | This endpoint creates a new payment request. This is the first step of the payment flow, once you have all the details from the user and are ready to collect payment use this API to create a payment request. Since this is a server-to-server communication, if you have a mobile or Web client that communicates with your REST API, you must have a new endpoint E.g. /create-order, or reuse an existing endpoint. This endpoint will be responsible for making the payment request API call to HitPay. |
| `paymentRequests.delete` | `hitpay.api.paymentRequests.delete` | `destructive` | This endpoint is to delete a specific payment request. Note: We don't allow to delete the completed payment request. |
| `paymentRequests.get` | `hitpay.api.paymentRequests.get` | `read` | This endpoint is to get the status of a specific payment request. |
| `paymentRequests.list` | `hitpay.api.paymentRequests.list` | `read` | Get all payment requests. |
| `paymentRequests.update` | `hitpay.api.paymentRequests.update` | `destructive` | This endpoint is to update the payment request. |
| `payouts.get` | `hitpay.api.payouts.get` | `read` | Retrieve a single payout by ID. Returns 404 if the ID is not a payout for this business. |
| `payouts.list` | `hitpay.api.payouts.list` | `read` | List payouts of the business's available balance to its linked bank account, newest first. This is settlement to your own bank account, not send-money transfers to third parties. |
| `payouts.listCharges` | `hitpay.api.payouts.listCharges` | `read` | List charges settled by this payout. Response shape matches `GET /v1/charges`. You can also pass `payout_id` as a query parameter on `GET /v1/charges`. |
| `payouts.mock` | `hitpay.api.payouts.mock` | `destructive` | Mocks a payout of the available balance so you can test `payout.created` webhooks and list charges on a payout. This is not a production payout. Sandbox only. Returns 404 in production. |
| `plans.create` | `hitpay.api.plans.create` | `destructive` | A subscription plan consists of basic information like plan name, amount, and frequency. An example of a subscription plan could be “Spotify Premium Membership” which is SGD 9.90 monthly. |
| `plans.delete` | `hitpay.api.plans.delete` | `destructive` | Delete the Subscription plan. |
| `plans.get` | `hitpay.api.plans.get` | `read` | Use this API to get the subscription plan details, if you need to make any changes use the Update a Subscription Plan API. |
| `plans.list` | `hitpay.api.plans.list` | `read` | Use this API to get all subscription plans details. |
| `plans.update` | `hitpay.api.plans.update` | `destructive` | Use this API to update the subscription plan, changes made to the plan will not affect current subscription. If you would like to make changes to the current subscriptions use the Update Recurring Billing API. |
| `productCategories.list` | `hitpay.api.productCategories.list` | `read` | Use this API to get all product category. |
| `products.create` | `hitpay.api.products.create` | `write` | This endpoint allows you to create a product. |
| `products.delete` | `hitpay.api.products.delete` | `destructive` | This endpoint allows you to delete a product. |
| `products.get` | `hitpay.api.products.get` | `read` | This endpoint allows you to get a product detail. |
| `products.list` | `hitpay.api.products.list` | `read` | This endpoint allows you to retrieve all products. You can also filter the products by name, category, and status. |
| `products.update` | `hitpay.api.products.update` | `destructive` | This endpoint allows you to update the product. |
| `readers.cancel` | `hitpay.api.readers.cancel` | `destructive` | Cancel the terminal reader. The operation is scoped to the business authenticated by the API key. |
| `readers.list` | `hitpay.api.readers.list` | `read` | Get all card readers. The operation is scoped to the business authenticated by the API key. |
| `refunds.create` | `hitpay.api.refunds.create` | `destructive` | The API to refund the charge. |
| `refunds.get` | `hitpay.api.refunds.get` | `read` | Get the refund detail. The operation is scoped to the business authenticated by the API key. |
| `remitters.create` | `hitpay.api.remitters.create` | `destructive` | Create new remitter. The operation is scoped to the business authenticated by the API key. |
| `remitters.delete` | `hitpay.api.remitters.delete` | `destructive` | Delete remitter. The operation is scoped to the business authenticated by the API key. |
| `remitters.get` | `hitpay.api.remitters.get` | `read` | Get remitter detail. The operation is scoped to the business authenticated by the API key. |
| `remitters.list` | `hitpay.api.remitters.list` | `read` | Get list of remitters. The operation is scoped to the business authenticated by the API key. |
| `staff.get` | `hitpay.api.staff.get` | `read` | Get Staff Detail. The operation is scoped to the business authenticated by the API key. |
| `staff.list` | `hitpay.api.staff.list` | `read` | Get All Staffs. The operation is scoped to the business authenticated by the API key. |
| `staticQr.create` | `hitpay.api.staticQr.create` | `destructive` | This endpoint allows you to create static QR. |
| `staticQr.delete` | `hitpay.api.staticQr.delete` | `destructive` | This endpoint allows you to delete the static QR. |
| `staticQr.get` | `hitpay.api.staticQr.get` | `read` | This endpoint allows you to get a static QR details. |
| `staticQr.list` | `hitpay.api.staticQr.list` | `read` | This endpoint allows you to get all static QR codes. The static QR codes are the QR codes that you can use to receive payments. |
| `staticQr.update` | `hitpay.api.staticQr.update` | `destructive` | This endpoint allows you to update a static QR. |
| `subscriptions.chargeSavedMethod` | `hitpay.api.subscriptions.chargeSavedMethod` | `destructive` | Once the card is saved you can charged the card anytime using the charge API. |
| `subscriptions.create` | `hitpay.api.subscriptions.create` | `destructive` | Once your customer has decided to start the subscription this endpoint will create the recurring billing request. Since this is a server-to-server communication, if you have a mobile or Web client that communicates with your REST API, you must have a new endpoint E.g. /create-subscription or reuse an existing endpoint. This endpoint will be responsible for making the recurring billing API call to HitPay. |
| `subscriptions.delete` | `hitpay.api.subscriptions.delete` | `destructive` | Use this API to cancel the recurring billing subscription. |
| `subscriptions.get` | `hitpay.api.subscriptions.get` | `read` | Use this API to get the detail of recurring billing with a saved card. If the card is saved the response will have the card details (The last 4 digits and card brand). You can use the card details to display it to the users so they are aware of which card is saved and give them the option to change the card by navigating to the “url”. |
| `subscriptions.list` | `hitpay.api.subscriptions.list` | `read` | Use this API to get the a list of all recurring billings. |
| `subscriptions.update` | `hitpay.api.subscriptions.update` | `destructive` | Use this API to update the recurring billing, any changes made to the cycle will only be effective at the end of the current cycle. |
| `transfers.create` | `hitpay.api.transfers.create` | `destructive` | Create a new transfer. The operation is scoped to the business authenticated by the API key. |
| `transfers.estimate` | `hitpay.api.transfers.estimate` | `read` | Estimates transfer amounts and fees without initiating a transfer. |
| `transfers.get` | `hitpay.api.transfers.get` | `read` | Get transfer by ID. The operation is scoped to the business authenticated by the API key. |
| `transfers.list` | `hitpay.api.transfers.list` | `read` | Get list of transfers. The operation is scoped to the business authenticated by the API key. |
| `vendors.addPaymentMethod` | `hitpay.api.vendors.addPaymentMethod` | `destructive` | Send the fields the payment method schema lists. The first payment method of a vendor becomes its primary one. Send an `Idempotency-Key` header to retry safely. |
| `vendors.create` | `hitpay.api.vendors.create` | `destructive` | Create a Bill Pay vendor. Send an `Idempotency-Key` header to retry safely. |
| `vendors.get` | `hitpay.api.vendors.get` | `read` | Get a single vendor. The operation is scoped to the business authenticated by the API key. |
| `vendors.getPaymentMethodSchema` | `hitpay.api.vendors.getPaymentMethodSchema` | `read` | The fields a vendor payment method needs for a country, currency and transfer method. Send the values you have so far; the response lists every remaining field to collect, with its label, type and validation rules — the same shape as `POST /v1/beneficiaries/schema`. |
| `vendors.list` | `hitpay.api.vendors.list` | `read` | List the business's Bill Pay vendors, newest first. The business is resolved from the API key (`X-BUSINESS-API-KEY`) or OAuth bearer token. Needs a business with Bill Pay enabled. |
| `vendors.listPaymentMethods` | `hitpay.api.vendors.listPaymentMethods` | `read` | A vendor's payment methods. Account numbers are cut to their last 4 characters. |
| `vendors.removePaymentMethod` | `hitpay.api.vendors.removePaymentMethod` | `destructive` | The vendor's primary payment method, and one an open bill pays to, cannot be removed. |
| `vendors.update` | `hitpay.api.vendors.update` | `destructive` | Send only the fields to change. Set `status` to `archived` to archive the vendor, or to `active` to restore it. |
| `virtualAccounts.create` | `hitpay.api.virtualAccounts.create` | `destructive` | Create a virtual account for the business in the bank country given by `bank_country`. HitPay picks the bank that serves that location. The locations a business can request depend on the business's own country: \| Business country \| `bank_country` \| Currencies received \| \|---\|---\|---\| \| `sg` \| `sg` \| SGD, USD, EUR, GBP, CAD, CHF, CNH, CNY, HKD, NOK, NZD, SEK \| \| `sg` \| `ph` \| PHP \| \| `sg` \| `gb` \| GBP, EUR \| \| `sg` \| `dk` \| EUR \| \| `sg` \| `lu` \| EUR \| \| `ph` \| `ph` \| PHP \| \| `au` \| `au` \| AUD \| The payment provider serving the location must have completed onboarding for the business, or the request returns 400. For `sg` and `ph` the business enables it under Settings > Payment Methods. HitPay sets up the provider for `gb`, `dk`, `lu` and `au`. A business can hold one virtual account per location. If one already exists, the request returns 409 Conflict. The business must have payments enabled. Migration note: `bank_country` is required. A request without it used to create the default virtual account for the business's country. It now returns 422. To keep the old behaviour, send the business's own country, for example `{"bank_country": "sg"}` for a Singapore business. |
| `virtualAccounts.get` | `hitpay.api.virtualAccounts.get` | `read` | Retrieve detailed information about a specific virtual account. |
| `virtualAccounts.list` | `hitpay.api.virtualAccounts.list` | `read` | Retrieve the list of virtual accounts for a business. Results are paginated using cursor-based pagination and ordered by creation date (newest first). |
| `webhookSubscriptions.create` | `hitpay.api.webhookSubscriptions.create` | `destructive` | This endpoint allows you to create a webhook event. The webhook event will listen to the event types that you specify and send a POST request to the URL that you specify. |
| `webhookSubscriptions.delete` | `hitpay.api.webhookSubscriptions.delete` | `destructive` | This endpoint allows you to delete a webhook event. You can use the `webhook_event_id` to delete the webhook event. |
| `webhookSubscriptions.get` | `hitpay.api.webhookSubscriptions.get` | `read` | This endpoint allows you to get a webhook event's details. You can use the `webhook_event_id` to get the webhook event's details. |
| `webhookSubscriptions.list` | `hitpay.api.webhookSubscriptions.list` | `read` | This endpoint allows you to get all webhook events. The webhook event will listen to the event types that you specify and send a POST request to the URL that you specify. |
| `webhookSubscriptions.update` | `hitpay.api.webhookSubscriptions.update` | `destructive` | This endpoint allows you to update a webhook event. You can use the `webhook_event_id` to update the webhook event's details. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 19 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hitpay

## License

Apache-2.0
