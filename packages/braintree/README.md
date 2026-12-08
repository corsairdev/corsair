# @corsair-dev/braintree

Manage Braintree payments and customers through the Braintree GraphQL API.

## Install

```bash
pnpm add @corsair-dev/braintree
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessTokens.create` | `braintree.api.accessTokens.create` | `destructive` | Create a PayPal access token that can be used to make additional API calls or initialize a client. |
| `applePay.createWebSession` | `braintree.api.applePay.createWebSession` | `destructive` | Creates an Apple Pay web session for domain validation. |
| `applePay.listDomains` | `braintree.api.applePay.listDomains` | `read` | Retrieves a list of domains registered with Apple for Apple Pay. |
| `applePay.registerDomains` | `braintree.api.applePay.registerDomains` | `destructive` | Registers one or more domains for Apple Pay. |
| `applePay.tokenizeCard` | `braintree.api.applePay.tokenizeCard` | `destructive` | Tokenize Apple Pay card fields and return a payload that includes a single-use payment method. |
| `applePay.unregisterDomain` | `braintree.api.applePay.unregisterDomain` | `destructive` | Unregisters a domain from Apple Pay. |
| `bankAccounts.charge` | `braintree.api.bankAccounts.charge` | `destructive` | Charge a US bank account and return a payload that includes details of the resulting transaction. See https://developers.braintreepayments.com/guides/ach/configuration for information on eligibility and setup. |
| `bankAccounts.refund` | `braintree.api.bankAccounts.refund` | `destructive` | Create a detached refund (unassociated with any previous Braintree payment) to a US Bank Account and return a payload that includes details of the refund. We have previously referred to this as issuing a "detached credit," and it is disallowed by default. See the [documentation](https://articles.braintreepayments.com/control-panel/transactions/refunds-voids-credits#detached-credits) for more information regarding eligibility and configuration. |
| `bankAccounts.tokenize` | `braintree.api.bankAccounts.tokenize` | `destructive` | Tokenize US bank account fields and return a payload that includes a single-use payment method. |
| `bankAccounts.vault` | `braintree.api.bankAccounts.vault` | `destructive` | Vault payment information from a single-use US bank account payment method and return a payload that includes a new multi-use payment method. |
| `bankAccounts.verify` | `braintree.api.bankAccounts.verify` | `destructive` | Run a verification on a multi-use US bank account payment method. When using an OAuth Access Token to call this mutation, it must include the MULTI_USE_PAYMENT_METHOD_UPDATE scope. |
| `cards.authorize` | `braintree.api.cards.authorize` | `destructive` | Authorize a credit card of any origin and return a payload that includes details of the resulting transaction. |
| `cards.charge` | `braintree.api.cards.charge` | `destructive` | Charge a credit card of any origin and return a payload that includes details of the resulting transaction. |
| `cards.refund` | `braintree.api.cards.refund` | `destructive` | Create a detached refund (unassociated with any previous Braintree payment) to a credit card and return a payload that includes details of the refund. We have previously referred to this as issuing a "detached credit," and it is disallowed by default. See the [documentation](https://articles.braintreepayments.com/control-panel/transactions/refunds-voids-credits#detached-credits) for more information regarding eligibility and configuration. |
| `cards.tokenize` | `braintree.api.cards.tokenize` | `destructive` | Tokenize credit card fields and return a payload that includes a single-use payment method. |
| `cards.updateBillingAddress` | `braintree.api.cards.updateBillingAddress` | `destructive` | Set a new billing address for a multi-use credit card payment method. By default, this mutation will also verify the card with the new billing address before updating. |
| `cards.updateCardholderName` | `braintree.api.cards.updateCardholderName` | `destructive` | Set a new cardholder name for a multi-use credit card payment method. By default, this mutation will also verify the card with the new cardholder name before updating. |
| `cards.updateExpirationDate` | `braintree.api.cards.updateExpirationDate` | `destructive` | Set a new expiration date for a multi-use credit card payment method. By default, this mutation will also verify the card with the new expiration date before updating. |
| `cards.vault` | `braintree.api.cards.vault` | `destructive` | Vault payment information from a single-use credit card and return a payload that includes a new multi-use payment method. By default, this mutation will also verify the card before vaulting. |
| `cards.verify` | `braintree.api.cards.verify` | `destructive` | Run a verification on a credit card payment method. When using an OAuth Access Token to call this mutation, it must include the MULTI_USE_PAYMENT_METHOD_UPDATE scope for a multi-use payment method or the STANDALONE_VERIFICATIONS scope for a single-use payment method. |
| `clientTokens.create` | `braintree.api.clientTokens.create` | `destructive` | Create a client token that can be used to initialize a client in order to tokenize payment information. |
| `customers.create` | `braintree.api.customers.create` | `write` | Create a customer for storing individual customer information and/or grouping transactions and multi-use payment methods. |
| `customers.delete` | `braintree.api.customers.delete` | `destructive` | Delete a customer, breaking association between any of the customer's transactions. Will not delete if the customer has existing payment methods. |
| `customers.list` | `braintree.api.customers.list` | `read` | A paginated list of customers that match the CustomerSearchInput. |
| `customers.update` | `braintree.api.customers.update` | `write` | Update a customer's information. |
| `disputes.accept` | `braintree.api.disputes.accept` | `destructive` | Accepts a dispute and returns a payload that includes the dispute that was accepted. Only disputes with a status of OPEN can be accepted. |
| `disputes.addFileEvidence` | `braintree.api.disputes.addFileEvidence` | `destructive` | Uploads an evidence file and associates it with a dispute. **Note:**: file upload requires a special request format. See the ['Uploading Files' integration guide](https://graphql.braintreepayments.com/integration_guides/uploading_files) for instructions on how to perform this mutation. |
| `disputes.addTextEvidence` | `braintree.api.disputes.addTextEvidence` | `destructive` | Creates text evidence to a dispute and returns a payload that includes the evidence that was created. Only disputes with a status of OPEN can have text evidence created for them. |
| `disputes.deleteEvidence` | `braintree.api.disputes.deleteEvidence` | `destructive` | Deletes evidence from a dispute. |
| `disputes.finalize` | `braintree.api.disputes.finalize` | `destructive` | Finalizes a dispute and returns a payload that includes the dispute that was finalized. Only disputes with a status of OPEN can be finalized. |
| `disputes.list` | `braintree.api.disputes.list` | `read` | A paginated list of disputes that match the DisputeSearchInput. |
| `disputes.submitFeedback` | `braintree.api.disputes.submitFeedback` | `destructive` | Submit feedback of a dispute. |
| `gateway.confirmMicroTransferAmounts` | `braintree.api.gateway.confirmMicroTransferAmounts` | `destructive` | Confirm micro-transfer amounts initiated by vaultUsBankAccount or verifyUsBankAccount, completing the verification process for a US Bank Account via micro-transfer. |
| `gateway.createBillingAgreementJwt` | `braintree.api.gateway.createBillingAgreementJwt` | `destructive` | Exchanges a Payment Method JWT for a Billing Agreement JWT for the View/Edit Funding Instrument workflow. |
| `gateway.createLocalPaymentContext` | `braintree.api.gateway.createLocalPaymentContext` | `destructive` | Creates a local payment context. Your account must be enabled to use this feature. |
| `gateway.createNonInstantLocalPaymentContext` | `braintree.api.gateway.createNonInstantLocalPaymentContext` | `destructive` | Creates a non-instant local payment context. Your account must be enabled to use this feature. |
| `gateway.createOfflineDeclinedTransaction` | `braintree.api.gateway.createOfflineDeclinedTransaction` | `destructive` | Create an EMV chip declined transaction and return a payload that includes details of the created transaction. |
| `gateway.createVenmoPaymentContext` | `braintree.api.gateway.createVenmoPaymentContext` | `destructive` | Create a Venmo payment context. |
| `gateway.generateEditFundingInstrumentUrl` | `braintree.api.gateway.generateEditFundingInstrumentUrl` | `destructive` | Generates an edit funding instrument URL. |
| `gateway.getClientConfiguration` | `braintree.api.gateway.getClientConfiguration` | `read` | The client-side environment and payment method configuration. |
| `gateway.getViewer` | `braintree.api.gateway.getViewer` | `read` | The currently authenticated viewer. |
| `gateway.partialCaptureTransaction` | `braintree.api.gateway.partialCaptureTransaction` | `destructive` | Partially capture funds from a transaction that was successfully authorized and return a payload that includes a new transaction with information about the capture. This is available for [Venmo](https://developers.braintreepayments.com/guides/venmo/submit-for-partial-settlement) and [PayPal](https://articles.braintreepayments.com/guides/payment-methods/paypal/processing#multiple-partial-settlements) transactions. |
| `gateway.performThreeDSecureLookup` | `braintree.api.gateway.performThreeDSecureLookup` | `destructive` | Attempt to perform 3D Secure Authentication on credit card payment method. This may consume the payment method and return a new single-use payment method. |
| `gateway.ping` | `braintree.api.gateway.ping` | `read` | Returns the literal string 'pong'. |
| `locations.create` | `braintree.api.locations.create` | `write` | Creates a new In-Store Location to associate Readers. |
| `locations.delete` | `braintree.api.locations.delete` | `destructive` | Delete an In-Store Location. |
| `locations.list` | `braintree.api.locations.list` | `read` | Retrieve a paginated list of all in-store locations. |
| `locations.search` | `braintree.api.locations.search` | `read` | A paginated list of in-store locations that match the InStoreLocationSearchInput. |
| `locations.update` | `braintree.api.locations.update` | `write` | Updates an In-Store Location. |
| `nodes.get` | `braintree.api.nodes.get` | `read` | Fetch any object that extends the Node interface using its ID. |
| `nodes.resolveLegacyIds` | `braintree.api.nodes.resolveLegacyIds` | `read` | Get GraphQL IDs from a list of legacy IDs and their types. Does not verify existence except for payment methods; if a payment method cannot be resolved, `null` is returned at that position in the list. Already-global IDs are returned as-is. Min: 1 Max: 50 IDs. When calling this query with an OAuth access token, include a find scope (an `OAuthScope` ending in `_FIND`). Converting `PAYMENT_METHOD` IDs requires `MULTI_USE_PAYMENT_METHOD_FIND`; use this scope if your integration supports every `LegacyIdType`. |
| `paymentMethods.authorize` | `braintree.api.paymentMethods.authorize` | `destructive` | Authorize an eligible payment method and return a payload that includes details of the resulting transaction. |
| `paymentMethods.charge` | `braintree.api.paymentMethods.charge` | `destructive` | Charge any payment method and return a payload that includes details of the resulting transaction. When using an OAuth Access Token to call this mutation, it must include the TRANSACTION_SALE and TRANSACTION_MANAGE_SETTLEMENT scopes. |
| `paymentMethods.delete` | `braintree.api.paymentMethods.delete` | `destructive` | Delete a multi-use payment method from the vault. |
| `paymentMethods.tokenizeCustomActionsPaymentMethod` | `braintree.api.paymentMethods.tokenizeCustomActionsPaymentMethod` | `destructive` | Tokenize Custom Actions fields and return a payload that includes a single-use payment method. |
| `paymentMethods.tokenizeCvv` | `braintree.api.paymentMethods.tokenizeCvv` | `destructive` | Tokenize a credit card's CVV and return a payload that includes a single-use payment method. |
| `paymentMethods.tokenizeEmvCard` | `braintree.api.paymentMethods.tokenizeEmvCard` | `destructive` | Tokenize EMV credit card fields and return a payload that includes a single-use payment method. |
| `paymentMethods.tokenizeMagstripeCard` | `braintree.api.paymentMethods.tokenizeMagstripeCard` | `destructive` | Tokenize magstripe credit card fields and return a payload that includes a single-use payment method. |
| `paymentMethods.tokenizeNetworkToken` | `braintree.api.paymentMethods.tokenizeNetworkToken` | `destructive` | Tokenize a network tokenized payment instrument and return a payload that includes a single-use payment method. |
| `paymentMethods.vault` | `braintree.api.paymentMethods.vault` | `destructive` | Vault payment information from a single-use payment method and return a payload that includes a new multi-use payment method. When vaulting a credit card, by default, this mutation will also verify that card before vaulting. When using an OAuth Access Token to call this mutation, it must include the CUSTOMER_CREATE and MULTI_USE_PAYMENT_METHOD_CREATE scopes. |
| `paymentMethods.verify` | `braintree.api.paymentMethods.verify` | `destructive` | Run a verification on a multi-use payment method. When using an OAuth Access Token to call this mutation, it must include the MULTI_USE_PAYMENT_METHOD_UPDATE scope. |
| `payments.authorizeInStoreCreditCard` | `braintree.api.payments.authorizeInStoreCreditCard` | `destructive` | Authorize an in-store credit card and return a payload that includes details of the resulting transaction. |
| `payments.chargeInStoreCreditCard` | `braintree.api.payments.chargeInStoreCreditCard` | `destructive` | Charge an in-store credit card and return a payload that includes details of the resulting transaction. |
| `payments.list` | `braintree.api.payments.list` | `read` | A paginated list of all types of Payment that match the PaymentSearchInput. |
| `payments.updateCustomFields` | `braintree.api.payments.updateCustomFields` | `destructive` | Update custom fields on a transaction or refund. Custom fields are [defined in the Control Panel](https://articles.braintreepayments.com/control-panel/custom-fields#store-and-pass-back-fields). |
| `payments.updateEmvCaptureData` | `braintree.api.payments.updateEmvCaptureData` | `destructive` | Updates EMV data necessary to capture an EMV contact transaction. |
| `paypalBillingAgreement.get` | `braintree.api.paypalBillingAgreement.get` | `read` | Returns the details of the billing agreement. |
| `paypalBillingAgreements.create` | `braintree.api.paypalBillingAgreements.create` | `destructive` | Set up a PayPal Billing Agreement Token for approval by a PayPal user. |
| `paypalBillingAgreements.tokenize` | `braintree.api.paypalBillingAgreements.tokenize` | `destructive` | Tokenize PayPal account and return a payload that includes a single-use payment method. |
| `paypalBillingAgreements.vault` | `braintree.api.paypalBillingAgreements.vault` | `destructive` | Vault an existing PayPal Billing Agreement that was not created through Braintree. Only use this mutation if you need to import PayPal Billing Agreements from an existing PayPal integration into your Braintree account. |
| `paypalOrder.get` | `braintree.api.paypalOrder.get` | `read` | Returns the details of the PayPal order. |
| `paypalPayments.authorize` | `braintree.api.paypalPayments.authorize` | `destructive` | Authorize an eligible PayPal account and return a payload that includes details of the resulting transaction. |
| `paypalPayments.charge` | `braintree.api.paypalPayments.charge` | `destructive` | Charge a PayPal account and return a payload that includes details of the resulting transaction. |
| `paypalPayments.create` | `braintree.api.paypalPayments.create` | `destructive` | Set up a PayPal One-Time Payment for approval by a PayPal user. See [documentation](https://developer.paypal.com/braintree/docs/guides/paypal/checkout-with-paypal) for more information. Your account must be enabled for this feature. |
| `paypalPayments.tokenize` | `braintree.api.paypalPayments.tokenize` | `destructive` | Tokenize PayPal One-Time Payment and return a payload that includes a single-use payment method. |
| `paypalPayments.update` | `braintree.api.paypalPayments.update` | `destructive` | Update a PayPal one-time payment with revised amount, line items, and shipping details. |
| `pingInStoreReader.list` | `braintree.api.pingInStoreReader.list` | `read` | Triggers a beep on a connected Reader and returns the Reader information or an error if unable to ping the device. |
| `readers.list` | `braintree.api.readers.list` | `read` | A paginated list of in-store readers that match the InStoreReaderSearchInput. |
| `readers.pair` | `braintree.api.readers.pair` | `destructive` | Pairs a Reader to an account and In-Store Location. |
| `readers.requestAmountPrompt` | `braintree.api.readers.requestAmountPrompt` | `destructive` | Request an in-store reader to display an amount prompt. Only supported on payment application versions >= 5.2.0. |
| `readers.requestAuthorize` | `braintree.api.readers.requestAuthorize` | `destructive` | Request an in-store reader to begin the authorize flow. Only supported on payment application versions >= 5.1.0. |
| `readers.requestCancel` | `braintree.api.readers.requestCancel` | `destructive` | Request an in-store reader to cancel the charge flow. |
| `readers.requestCharge` | `braintree.api.readers.requestCharge` | `destructive` | Request an in-store reader to begin the charge flow. |
| `readers.requestConfirmationPrompt` | `braintree.api.readers.requestConfirmationPrompt` | `destructive` | Request an in-store reader to display a confirmation prompt. Only supported on payment application versions >= 3.3.0. |
| `readers.requestFirmwareUpdate` | `braintree.api.readers.requestFirmwareUpdate` | `destructive` | Request an in-store reader to update to the latest version of software. |
| `readers.requestItemDisplay` | `braintree.api.readers.requestItemDisplay` | `destructive` | Request an in-store reader to display line items. |
| `readers.requestMultiChoiceSingleSelectPrompt` | `braintree.api.readers.requestMultiChoiceSingleSelectPrompt` | `destructive` | Request an in-store reader to display a multi-choice single-select prompt. Only supported on payment application versions >= 5.4.0. |
| `readers.requestNonPciCardData` | `braintree.api.readers.requestNonPciCardData` | `destructive` | Request an in-store reader to collect non [PCI-scoped](https://www.braintreepayments.com/blog/understanding-pci-dss-compliance) card data. Only supported on payment application versions >= 5.2.0. |
| `readers.requestPrint` | `braintree.api.readers.requestPrint` | `destructive` | Request an in-store reader to print content. Only supported on the Verifone V400m device using payment application version >= 5.5.0. |
| `readers.requestRefund` | `braintree.api.readers.requestRefund` | `destructive` | Request an in-store reader to start an unreferenced refund flow. |
| `readers.requestSignaturePrompt` | `braintree.api.readers.requestSignaturePrompt` | `destructive` | Request an in-store reader to display a signature prompt. Only supported on payment application versions >= 3.3.0. |
| `readers.requestTextDisplay` | `braintree.api.readers.requestTextDisplay` | `destructive` | Request an in-store reader to display text. |
| `readers.requestTextPrompt` | `braintree.api.readers.requestTextPrompt` | `destructive` | Request an in-store reader to display a text prompt. Only supported on payment application versions >= 5.2.0. |
| `readers.requestVault` | `braintree.api.readers.requestVault` | `destructive` | Request an in-store reader to vault a payment method. |
| `readers.update` | `braintree.api.readers.update` | `destructive` | Updates an In-Store Reader. |
| `refunds.list` | `braintree.api.refunds.list` | `read` | A paginated list of refunds that match the RefundSearchInput. |
| `refunds.refundInStoreCreditCard` | `braintree.api.refunds.refundInStoreCreditCard` | `destructive` | Create a detached refund (unassociated with any previous Braintree payment) to an in-store credit card and return a payload that includes details of the refund. |
| `refunds.reverse` | `braintree.api.refunds.reverse` | `destructive` | Reverse a refund and return a payload that includes voided refund. |
| `reports.get` | `braintree.api.reports.get` | `read` | A collection of the available reports. Each field on the `Report` type is a different report that can be queried with its own input parameters. |
| `roles.list` | `braintree.api.roles.list` | `read` | A paginated list of roles that match the RoleSearchInput. |
| `sandbox.settleTransaction` | `braintree.api.sandbox.settleTransaction` | `destructive` | Force a transaction to settle in the sandbox environment. Generates an error elsewhere. |
| `subscriptionAddOnTemplates.create` | `braintree.api.subscriptionAddOnTemplates.create` | `destructive` | Creates a new recurring billing subscription plan add-on template. |
| `subscriptionAddOnTemplates.delete` | `braintree.api.subscriptionAddOnTemplates.delete` | `destructive` | Deletes an existing recurring billing subscription plan add-on template. |
| `subscriptionAddOnTemplates.update` | `braintree.api.subscriptionAddOnTemplates.update` | `destructive` | Updates an existing recurring billing subscription plan add-on template. |
| `subscriptionDiscountTemplates.create` | `braintree.api.subscriptionDiscountTemplates.create` | `destructive` | Creates a new recurring billing subscription plan discount template. |
| `subscriptionDiscountTemplates.delete` | `braintree.api.subscriptionDiscountTemplates.delete` | `destructive` | Deletes an existing recurring billing subscription plan discount template. |
| `subscriptionDiscountTemplates.update` | `braintree.api.subscriptionDiscountTemplates.update` | `destructive` | Updates an existing recurring billing subscription plan discount template. |
| `subscriptionPlans.create` | `braintree.api.subscriptionPlans.create` | `destructive` | Creates a new recurring billing subscription plan template that subscriptions can be based upon. |
| `subscriptionPlans.delete` | `braintree.api.subscriptionPlans.delete` | `destructive` | Deletes a recurring billing subscription plan permanently. After deletion, querying the plan by Node ID will return a NOT_FOUND error. Note: This mutation is different from canceling a subscription: - DELETE plan: Removes the plan definition entirely (requires no active, past due, or pending subscriptions) - CANCEL subscription: Sets individual subscription to CANCELED status (can be reactivated). |
| `subscriptionPlans.list` | `braintree.api.subscriptionPlans.list` | `read` | Retrieve all recurring billing subscription plans. |
| `subscriptionPlans.listAddOns` | `braintree.api.subscriptionPlans.listAddOns` | `read` | Retrieve all recurring billing subscription plan add-ons. |
| `subscriptionPlans.listDiscounts` | `braintree.api.subscriptionPlans.listDiscounts` | `read` | Retrieve all recurring billing subscription plan discounts. |
| `subscriptionPlans.update` | `braintree.api.subscriptionPlans.update` | `destructive` | Updates an existing recurring billing subscription plan's metadata or default billing settings. |
| `subscriptions.cancel` | `braintree.api.subscriptions.cancel` | `destructive` | Cancels a recurring billing subscription. Returns the subscription with Canceled status. |
| `subscriptions.charge` | `braintree.api.subscriptions.charge` | `destructive` | Manually retry charging a past due subscription. Creates a new transaction for the subscription's current balance or a specified amount. See [managing subscriptions](https://developer.paypal.com/braintree/docs/guides/recurring-billing/manage) for details. |
| `subscriptions.create` | `braintree.api.subscriptions.create` | `destructive` | Creates a new recurring billing subscription. |
| `subscriptions.list` | `braintree.api.subscriptions.list` | `read` | A paginated list of recurring billing subscriptions that match the RecurringBillingSubscriptionSearchInput. |
| `subscriptions.update` | `braintree.api.subscriptions.update` | `destructive` | Updates an existing recurring billing subscription. |
| `transactions.capture` | `braintree.api.transactions.capture` | `destructive` | Capture an authorized transaction and return a payload that includes details of the transaction. |
| `transactions.createPackageTracking` | `braintree.api.transactions.createPackageTracking` | `destructive` | Creates a package tracker record for Pay with PayPal transactions. Your account must be enabled to use this feature. |
| `transactions.createRiskContext` | `braintree.api.transactions.createRiskContext` | `destructive` | Create a transaction context for risk assessment purposes. |
| `transactions.evaluateRisk` | `braintree.api.transactions.evaluateRisk` | `destructive` | Evaluates the risk of a transaction and return a payload that includes details of the risk evaluation. |
| `transactions.list` | `braintree.api.transactions.list` | `read` | A paginated list of transactions that match the TransactionSearchInput. |
| `transactions.quoteExchangeRate` | `braintree.api.transactions.quoteExchangeRate` | `read` | Generate a customized currency exchange rate quote for items on a merchant's page. This allows merchants to advertise products in their customer's currency. Your account must be enabled to use this feature. |
| `transactions.refund` | `braintree.api.transactions.refund` | `destructive` | Refund a settled transaction and return a payload that includes details of the refund. |
| `transactions.reverse` | `braintree.api.transactions.reverse` | `destructive` | Reverse a transaction and return a payload that includes either the voided transaction or a refund. When using an OAuth Access Token to call this mutation, it must include the TRANSACTION_REFUND and TRANSACTION_VOID scopes. |
| `transactions.reverseEmvTransaction` | `braintree.api.transactions.reverseEmvTransaction` | `destructive` | Reverse an EMV card declined transaction and return a payload that includes the voided transaction. |
| `transactions.submitFeedback` | `braintree.api.transactions.submitFeedback` | `destructive` | Submit feedback of a transaction. |
| `transactions.updateAmount` | `braintree.api.transactions.updateAmount` | `destructive` | Updates the authorization amount of the transaction. |
| `transactions.void` | `braintree.api.transactions.void` | `destructive` | Void a transaction and return a payload that includes details of the voided transaction. |
| `venmoPayments.authorize` | `braintree.api.venmoPayments.authorize` | `destructive` | Authorize an eligible Venmo account and return a payload that includes details of the resulting transaction. |
| `venmoPayments.charge` | `braintree.api.venmoPayments.charge` | `destructive` | Charge a Venmo account and return a payload that includes details of the resulting transaction. See https://articles.braintreepayments.com/guides/payment-methods/venmo for information on eligibility and setup. |
| `verifications.list` | `braintree.api.verifications.list` | `read` | A paginated list of verifications that match the VerificationSearchInput. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/braintree

## License

Apache-2.0
