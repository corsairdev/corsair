# @corsair-dev/stripe

Stripe plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/stripe
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `stripe.api.account.get` | `read` | Retrieve account. Retrieves the details of an account. |
| `accountLinks.create` | `stripe.api.accountLinks.create` | `write` | Create an account link. Creates an AccountLink object that includes a single-use Stripe URL that the platform can redirect their user to in order to take them through the Connect Onboarding flow. |
| `accounts.create` | `stripe.api.accounts.create` | `destructive` | Create an account. With Connect, you can create Stripe accounts for your users. To do this, you’ll first need to register your platform. |
| `accounts.createExternalAccount` | `stripe.api.accounts.createExternalAccount` | `write` | Create an external account. Create an external account for a given account. |
| `accounts.createLoginLink` | `stripe.api.accounts.createLoginLink` | `write` | Create a login link. Creates a login link for a connected account to access the Express Dashboard. |
| `accounts.createPerson` | `stripe.api.accounts.createPerson` | `write` | Create a person. Creates a new person. |
| `accounts.delete` | `stripe.api.accounts.delete` | `destructive` | Delete an account. With Connect, you can delete accounts you manage. |
| `accounts.deleteExternalAccount` | `stripe.api.accounts.deleteExternalAccount` | `destructive` | Delete an external account. Delete a specified external account for a given account. |
| `accounts.deletePerson` | `stripe.api.accounts.deletePerson` | `destructive` | Delete a person. Deletes an existing person’s relationship to the account’s legal entity. Any person with a relationship for an account can be deleted through the API, except if the person is the representative. If your integration is using the executive parameter, you cannot delete the only verified executive on file. |
| `accounts.get` | `stripe.api.accounts.get` | `read` | Retrieve account. Retrieves the details of an account. |
| `accounts.getCapability` | `stripe.api.accounts.getCapability` | `read` | Retrieve an Account Capability. Retrieves information about the specified Account Capability. |
| `accounts.getExternalAccount` | `stripe.api.accounts.getExternalAccount` | `read` | Retrieve an external account. Retrieve a specified external account for a given account. |
| `accounts.getPerson` | `stripe.api.accounts.getPerson` | `read` | Retrieve a person. Retrieves an existing person. |
| `accounts.list` | `stripe.api.accounts.list` | `read` | List all connected accounts. Returns a list of accounts connected to your platform via Connect. If you’re not a platform, the list is empty. |
| `accounts.listCapabilities` | `stripe.api.accounts.listCapabilities` | `read` | List all account capabilities. Returns a list of capabilities associated with the account. The capabilities are returned sorted by creation date, with the most recent capability appearing first. |
| `accounts.listExternalAccounts` | `stripe.api.accounts.listExternalAccounts` | `read` | List all external accounts. List external accounts for an account. |
| `accounts.listPersons` | `stripe.api.accounts.listPersons` | `read` | List all persons. Returns a list of people associated with the account’s legal entity. The people are returned sorted by creation date, with the most recent people appearing first. |
| `accounts.reject` | `stripe.api.accounts.reject` | `destructive` | Reject an account. With Connect, you can reject accounts that you have flagged as suspicious. |
| `accounts.unreject` | `stripe.api.accounts.unreject` | `write` | Unreject an account. With Connect, you can unreject accounts that you have previously rejected. |
| `accounts.update` | `stripe.api.accounts.update` | `write` | Update an account. Updates a connected account by setting the values of the parameters passed. Any parameters not provided are left unchanged. |
| `accounts.updateCapability` | `stripe.api.accounts.updateCapability` | `write` | Update an Account Capability. Updates an existing Account Capability. Request or remove a capability by updating its requested parameter. |
| `accounts.updateExternalAccount` | `stripe.api.accounts.updateExternalAccount` | `write` | Update a bank account. Updates the metadata, account holder name, account holder type of a bank account belonging to a connected account and optionally sets it as the default for its currency. Other bank account details are not editable by design. |
| `accounts.updatePerson` | `stripe.api.accounts.updatePerson` | `write` | Update a person. Updates an existing person. |
| `accountSessions.create` | `stripe.api.accountSessions.create` | `write` | Create an Account Session. Creates an AccountSession object that includes a single-use token that the platform can use on their front-end to grant client-side API access. |
| `applePay.domains.create` | `stripe.api.applePay.domains.create` | `write` | Create an apple pay domain. |
| `applePay.domains.delete` | `stripe.api.applePay.domains.delete` | `destructive` | Delete an apple pay domain. |
| `applePay.domains.get` | `stripe.api.applePay.domains.get` | `read` | Retrieve an apple pay domain. |
| `applePay.domains.list` | `stripe.api.applePay.domains.list` | `read` | List apple pay domains. |
| `applicationFees.createRefund` | `stripe.api.applicationFees.createRefund` | `write` | Create an application fee refund. Refunds an application fee that has previously been collected but not yet refunded. Funds will be refunded to the Stripe account from which the fee was originally collected. |
| `applicationFees.get` | `stripe.api.applicationFees.get` | `read` | Retrieve an application fee. Retrieves the details of an application fee that your account has collected. The same information is returned when refunding the application fee. |
| `applicationFees.getRefund` | `stripe.api.applicationFees.getRefund` | `read` | Retrieve an application fee refund. By default, you can see the 10 most recent refunds stored directly on the application fee object, but you can also retrieve details about a specific refund stored on the application fee. |
| `applicationFees.list` | `stripe.api.applicationFees.list` | `read` | List all application fees. Returns a list of application fees you’ve previously collected. The application fees are returned in sorted order, with the most recent fees appearing first. |
| `applicationFees.listRefunds` | `stripe.api.applicationFees.listRefunds` | `read` | List all application fee refunds. You can see a list of the refunds belonging to a specific application fee. Note that the 10 most recent refunds are always available by default on the application fee object. If you need more than those 10, you can use this API method and the limit and starting_after parameters to page through additional refunds. |
| `applicationFees.updateRefund` | `stripe.api.applicationFees.updateRefund` | `write` | Update an application fee refund. Updates the specified application fee refund by setting the values of the parameters passed. Any parameters not provided will be left unchanged. |
| `apps.installs.create` | `stripe.api.apps.installs.create` | `write` | Create an app install. Creates an app install. An account installs its own private app with its own key; public and testing installs are made from the Dashboard. An app developer acting on a connected account through Stripe-Account installs or reinstalls its app there, and an embedding platform can do the same once the app’s developer approves its request to embed the app and the platform has accepted the Embedding Platform Terms and Conditions in the Dashboard. For a... |
| `apps.installs.get` | `stripe.api.apps.installs.get` | `read` | Retrieve an app install. Retrieves an app install. The installing account, the app’s developer (with the keys of the account that owns the app or of the app’s managed sandbox), and the embedding platform that created the install can retrieve it. |
| `apps.installs.list` | `stripe.api.apps.installs.list` | `read` | List all app installs. Returns a list of app installs. An app developer filtering by its own app with its own key sees that app’s installs across the accounts that installed it. An app developer acting on a connected account through Stripe-Account and filtering by its app sees that account’s installs of the app, and an embedding platform acting on a connected account sees only the installs it created there. Other callers see the installs on their own account. A live key... |
| `apps.installs.uninstall` | `stripe.api.apps.installs.uninstall` | `write` | Uninstall an app install. Uninstalls an app from the account that installed it. |
| `apps.installs.update` | `stripe.api.apps.installs.update` | `write` | Update an app install. Reauthorizes an app install. The installer grants the permissions, content security policy entries, and endpoints that the version being installed requests. An account reauthorizes its own installs on any channel with its own key, which grants all of that access, so only give app_install_write to keys that may approve an app’s access. App developers and embedding platforms reauthorize installs on connected accounts through Stripe-Account. An app... |
| `apps.secrets.create` | `stripe.api.apps.secrets.create` | `write` | Set a Secret. Create or replace a secret in the secret store. |
| `apps.secrets.deleteWhere` | `stripe.api.apps.secrets.deleteWhere` | `destructive` | Delete a Secret. Deletes a secret from the secret store by name and scope. |
| `apps.secrets.find` | `stripe.api.apps.secrets.find` | `read` | Find a Secret. Finds a secret in the secret store by name and scope. |
| `apps.secrets.list` | `stripe.api.apps.secrets.list` | `read` | List secrets. List all secrets stored on the given scope. |
| `balance.get` | `stripe.api.balance.get` | `read` | Retrieve the current account balance |
| `balanceSettings.get` | `stripe.api.balanceSettings.get` | `read` | Retrieve balance settings. Retrieves balance settings for a given connected account. Related guide: Making API calls for connected accounts |
| `balanceSettings.update` | `stripe.api.balanceSettings.update` | `write` | Update balance settings. Updates balance settings for a given connected account. Related guide: Making API calls for connected accounts |
| `balanceTransactions.get` | `stripe.api.balanceTransactions.get` | `read` | Retrieve a balance transaction. Retrieves the balance transaction with the given ID. |
| `balanceTransactions.list` | `stripe.api.balanceTransactions.list` | `read` | List all balance transactions. Returns a list of transactions that have contributed to the Stripe account balance (for example, charges, transfers, and so on). The transactions return in sorted order, with the most recent transactions appearing first. |
| `billing.alerts.activate` | `stripe.api.billing.alerts.activate` | `write` | Activate a billing alert. Reactivates this alert, allowing it to trigger again. |
| `billing.alerts.archive` | `stripe.api.billing.alerts.archive` | `destructive` | Archive a billing alert. Archives this alert, removing it from the list view and APIs. This is non-reversible. |
| `billing.alerts.create` | `stripe.api.billing.alerts.create` | `write` | Create a billing alert. Creates a billing alert |
| `billing.alerts.deactivate` | `stripe.api.billing.alerts.deactivate` | `destructive` | Deactivate a billing alert. Deactivates this alert, preventing it from triggering. |
| `billing.alerts.get` | `stripe.api.billing.alerts.get` | `read` | Retrieve a billing alert. Retrieves a billing alert given an ID |
| `billing.alerts.list` | `stripe.api.billing.alerts.list` | `read` | List billing alerts. Lists billing active and inactive alerts |
| `billing.creditBalanceSummary.get` | `stripe.api.billing.creditBalanceSummary.get` | `read` | Retrieve the credit balance summary for a customer. Retrieves the credit balance summary for a customer. |
| `billing.creditBalanceTransactions.get` | `stripe.api.billing.creditBalanceTransactions.get` | `read` | Retrieve a credit balance transaction. Retrieves a credit balance transaction. |
| `billing.creditBalanceTransactions.list` | `stripe.api.billing.creditBalanceTransactions.list` | `read` | List credit balance transactions. Retrieve a list of credit balance transactions. |
| `billing.creditGrants.create` | `stripe.api.billing.creditGrants.create` | `write` | Create a credit grant. Creates a credit grant. |
| `billing.creditGrants.expire` | `stripe.api.billing.creditGrants.expire` | `destructive` | Expire a credit grant. Expires a credit grant. |
| `billing.creditGrants.get` | `stripe.api.billing.creditGrants.get` | `read` | Retrieve a credit grant. Retrieves a credit grant. |
| `billing.creditGrants.list` | `stripe.api.billing.creditGrants.list` | `read` | List credit grants. Retrieve a list of credit grants. |
| `billing.creditGrants.update` | `stripe.api.billing.creditGrants.update` | `write` | Update a credit grant. Updates a credit grant. |
| `billing.creditGrants.voidGrant` | `stripe.api.billing.creditGrants.voidGrant` | `write` | Void a credit grant. Voids a credit grant. |
| `billing.feedbackOptions.create` | `stripe.api.billing.feedbackOptions.create` | `write` | Create a feedback option. Creates a new feedback option. |
| `billing.feedbackOptions.deactivate` | `stripe.api.billing.feedbackOptions.deactivate` | `destructive` | Deactivate a feedback option. Deactivates a feedback option. Deactivated feedback options cannot be used in portal configurations. |
| `billing.feedbackOptions.get` | `stripe.api.billing.feedbackOptions.get` | `read` | Retrieve a feedback option. Retrieves a feedback option object given an ID. |
| `billing.feedbackOptions.list` | `stripe.api.billing.feedbackOptions.list` | `read` | List all feedback options. Returns a list of your feedback options. |
| `billing.feedbackOptions.update` | `stripe.api.billing.feedbackOptions.update` | `write` | Update a feedback option. Updates the description of an existing feedback option. |
| `billing.meterEventAdjustments.create` | `stripe.api.billing.meterEventAdjustments.create` | `write` | Create a billing meter event adjustment. Creates a billing meter event adjustment. |
| `billing.meterEvents.create` | `stripe.api.billing.meterEvents.create` | `write` | Create a billing meter event. Creates a billing meter event. |
| `billing.meters.create` | `stripe.api.billing.meters.create` | `write` | Create a billing meter. Creates a billing meter. |
| `billing.meters.deactivate` | `stripe.api.billing.meters.deactivate` | `destructive` | Deactivate a billing meter. When a meter is deactivated, no more meter events will be accepted for this meter. You can’t attach a deactivated meter to a price. |
| `billing.meters.get` | `stripe.api.billing.meters.get` | `read` | Retrieve a billing meter. Retrieves a billing meter given an ID. |
| `billing.meters.list` | `stripe.api.billing.meters.list` | `read` | List billing meters. Retrieve a list of billing meters. |
| `billing.meters.listEventSummaries` | `stripe.api.billing.meters.listEventSummaries` | `read` | List billing meter event summaries. Retrieve a list of billing meter event summaries. |
| `billing.meters.reactivate` | `stripe.api.billing.meters.reactivate` | `write` | Reactivate a billing meter. When a meter is reactivated, events for this meter can be accepted and you can attach the meter to a price. |
| `billing.meters.update` | `stripe.api.billing.meters.update` | `write` | Update a billing meter. Updates a billing meter. |
| `billingPortal.configurations.create` | `stripe.api.billingPortal.configurations.create` | `write` | Create a portal configuration. Creates a configuration that describes the functionality and behavior of a PortalSession |
| `billingPortal.configurations.get` | `stripe.api.billingPortal.configurations.get` | `read` | Retrieve a portal configuration. Retrieves a configuration that describes the functionality of the customer portal. |
| `billingPortal.configurations.list` | `stripe.api.billingPortal.configurations.list` | `read` | List portal configurations. Returns a list of configurations that describe the functionality of the customer portal. |
| `billingPortal.configurations.update` | `stripe.api.billingPortal.configurations.update` | `write` | Update a portal configuration. Updates a configuration that describes the functionality of the customer portal. |
| `billingPortal.sessions.create` | `stripe.api.billingPortal.sessions.create` | `write` | Create a portal session. Creates a session of the customer portal. |
| `charges.capture` | `stripe.api.charges.capture` | `destructive` | Capture a charge. This method is deprecated and will be removed soon. If your integration uses it, you need to update it to use a different payment flow, such as the Payment Intents API. |
| `charges.create` | `stripe.api.charges.create` | `write` | Create a new Stripe charge |
| `charges.get` | `stripe.api.charges.get` | `read` | Retrieve a Stripe charge by ID |
| `charges.getRefund` | `stripe.api.charges.getRefund` | `read` | Retrieves the details of an existing refund. |
| `charges.list` | `stripe.api.charges.list` | `read` | List Stripe charges with optional filters |
| `charges.listRefunds` | `stripe.api.charges.listRefunds` | `read` | List all refunds. You can see a list of the refunds belonging to a specific charge. Note that the 10 most recent refunds are always available by default on the charge object. If you need more than those 10, you can use this API method and the limit and starting_after parameters to page through additional refunds. |
| `charges.search` | `stripe.api.charges.search` | `read` | Search charges. Search for charges you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India. |
| `charges.update` | `stripe.api.charges.update` | `write` | Update a Stripe charge |
| `checkout.sessions.create` | `stripe.api.checkout.sessions.create` | `write` | Create a Checkout Session. Creates a Checkout Session object. |
| `checkout.sessions.expire` | `stripe.api.checkout.sessions.expire` | `destructive` | Expire a Checkout Session. A Checkout Session can be expired when it is in one of these statuses: open |
| `checkout.sessions.get` | `stripe.api.checkout.sessions.get` | `read` | Retrieve a Checkout Session. Retrieves a Checkout Session object. |
| `checkout.sessions.list` | `stripe.api.checkout.sessions.list` | `read` | List all Checkout Sessions. Returns a list of Checkout Sessions. |
| `checkout.sessions.listLineItems` | `stripe.api.checkout.sessions.listLineItems` | `read` | Retrieve a Checkout Session's line items. When retrieving a Checkout Session, there is an includable line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items. |
| `checkout.sessions.update` | `stripe.api.checkout.sessions.update` | `write` | Update a Checkout Session. Updates a Checkout Session object. |
| `climate.orders.cancel` | `stripe.api.climate.orders.cancel` | `destructive` | Cancel an order. Cancels a Climate order. You can cancel an order within 24 hours of creation. Stripe refunds the reservation amount_subtotal, but not the amount_fees for user-triggered cancellations. Frontier might cancel reservations if suppliers fail to deliver. If Frontier cancels the reservation, Stripe provides 90 days advance notice and refunds the amount_total. |
| `climate.orders.create` | `stripe.api.climate.orders.create` | `destructive` | Create an order. Creates a Climate order object for a given Climate product. The order will be processed immediately after creation and payment will be deducted your Stripe balance. |
| `climate.orders.get` | `stripe.api.climate.orders.get` | `read` | Retrieve an order. Retrieves the details of a Climate order object with the given ID. |
| `climate.orders.list` | `stripe.api.climate.orders.list` | `read` | List orders. Lists all Climate order objects. The orders are returned sorted by creation date, with the most recently created orders appearing first. |
| `climate.orders.update` | `stripe.api.climate.orders.update` | `write` | Update an order. Updates the specified order by setting the values of the parameters passed. |
| `climate.products.get` | `stripe.api.climate.products.get` | `read` | Retrieve a product. Retrieves the details of a Climate product with the given ID. |
| `climate.products.list` | `stripe.api.climate.products.list` | `read` | List products. Lists all available Climate product objects. |
| `climate.suppliers.get` | `stripe.api.climate.suppliers.get` | `read` | Retrieve a supplier. Retrieves a Climate supplier object. |
| `climate.suppliers.list` | `stripe.api.climate.suppliers.list` | `read` | List suppliers. Lists all available Climate supplier objects. |
| `confirmationTokens.get` | `stripe.api.confirmationTokens.get` | `read` | Retrieve a ConfirmationToken. Retrieves an existing ConfirmationToken object |
| `countrySpecs.get` | `stripe.api.countrySpecs.get` | `read` | Retrieve a Country Spec. Returns a Country Spec for a given Country code. |
| `countrySpecs.list` | `stripe.api.countrySpecs.list` | `read` | List Country Specs. Lists all Country Spec objects available in the API. |
| `coupons.create` | `stripe.api.coupons.create` | `write` | Create a new Stripe coupon |
| `coupons.delete` | `stripe.api.coupons.delete` | `destructive` | Delete a coupon. You can delete coupons via the coupon management page of the Stripe dashboard. However, deleting a coupon does not affect any customers who have already applied the coupon; it means that new customers can’t redeem the coupon. You can also delete coupons via the API. |
| `coupons.get` | `stripe.api.coupons.get` | `read` | Retrieve a coupon. Retrieves the coupon with the given ID. |
| `coupons.list` | `stripe.api.coupons.list` | `read` | List Stripe coupons |
| `coupons.update` | `stripe.api.coupons.update` | `write` | Update a coupon. Updates the metadata of a coupon. Other coupon details (currency, duration, amount_off) are, by design, not editable. |
| `creditNotes.create` | `stripe.api.creditNotes.create` | `destructive` | Create a credit note. Issue a credit note to adjust the amount of a finalized invoice. A credit note will first reduce the invoice’s amount_remaining (and amount_due), but not below zero. This amount is indicated by the credit note’s pre_payment_amount. The excess amount is indicated by post_payment_amount, and it can result in any combination of the following: |
| `creditNotes.get` | `stripe.api.creditNotes.get` | `read` | Retrieve a credit note. Retrieves the credit note object with the given identifier. |
| `creditNotes.list` | `stripe.api.creditNotes.list` | `read` | List all credit notes. Returns a list of credit notes. |
| `creditNotes.listLines` | `stripe.api.creditNotes.listLines` | `read` | Retrieve a credit note's line items. When retrieving a credit note, you’ll get a lines property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items. |
| `creditNotes.preview` | `stripe.api.creditNotes.preview` | `read` | Preview a credit note. Get a preview of a credit note without creating it. |
| `creditNotes.previewLines` | `stripe.api.creditNotes.previewLines` | `read` | Retrieve a credit note preview's line items. When retrieving a credit note preview, you’ll get a lines property containing the first handful of those items. This URL you can retrieve the full (paginated) list of line items. |
| `creditNotes.update` | `stripe.api.creditNotes.update` | `write` | Update a credit note. Updates an existing credit note. |
| `creditNotes.voidCreditNote` | `stripe.api.creditNotes.voidCreditNote` | `write` | Void a credit note. Marks a credit note as void. Learn more about voiding credit notes. |
| `customers.create` | `stripe.api.customers.create` | `write` | Create a new Stripe customer |
| `customers.createBalanceTransaction` | `stripe.api.customers.createBalanceTransaction` | `write` | Create a customer balance transaction. Creates an immutable transaction that updates the customer’s credit balance. |
| `customers.createFundingInstructions` | `stripe.api.customers.createFundingInstructions` | `write` | Create or retrieve funding instructions for a customer cash balance. Retrieve funding instructions for a customer cash balance. If funding instructions do not yet exist for the customer, new funding instructions will be created. If funding instructions have already been created for a given customer, the same funding instructions will be retrieved. In other words, we will return the same funding instructions each time. |
| `customers.createSource` | `stripe.api.customers.createSource` | `write` | Create a card. When you create a new credit card, you must specify a customer or recipient on which to create it. |
| `customers.createTaxId` | `stripe.api.customers.createTaxId` | `write` | Create a Customer tax ID. Creates a new tax_id object for a customer. |
| `customers.delete` | `stripe.api.customers.delete` | `destructive` | Delete a Stripe customer |
| `customers.deleteDiscount` | `stripe.api.customers.deleteDiscount` | `destructive` | Delete a customer discount. Removes the currently applied discount on a customer. |
| `customers.deleteSource` | `stripe.api.customers.deleteSource` | `destructive` | Delete a customer source. Delete a specified source for a given customer. |
| `customers.deleteTaxId` | `stripe.api.customers.deleteTaxId` | `destructive` | Delete a Customer tax ID. Deletes an existing tax_id object. |
| `customers.get` | `stripe.api.customers.get` | `read` | Retrieve a Stripe customer by ID |
| `customers.getBalanceTransaction` | `stripe.api.customers.getBalanceTransaction` | `read` | Retrieve a customer balance transaction. Retrieves a specific customer balance transaction that updated the customer’s balances. |
| `customers.getCashBalance` | `stripe.api.customers.getCashBalance` | `read` | Retrieve a cash balance. Retrieves a customer’s cash balance. |
| `customers.getCashBalanceTransaction` | `stripe.api.customers.getCashBalanceTransaction` | `read` | Retrieve a cash balance transaction. Retrieves a specific cash balance transaction, which updated the customer’s cash balance. |
| `customers.getPaymentMethod` | `stripe.api.customers.getPaymentMethod` | `read` | Retrieve a Customer's PaymentMethod. Retrieves a PaymentMethod object for a given Customer. |
| `customers.getSource` | `stripe.api.customers.getSource` | `read` | Retrieve a specified source for a given customer. |
| `customers.getTaxId` | `stripe.api.customers.getTaxId` | `read` | Retrieve a Customer tax ID. Retrieves the tax_id object with the given identifier. |
| `customers.list` | `stripe.api.customers.list` | `read` | List Stripe customers with optional filters |
| `customers.listBalanceTransactions` | `stripe.api.customers.listBalanceTransactions` | `read` | List customer balance transactions. Returns a list of transactions that updated the customer’s balances. |
| `customers.listCashBalanceTransactions` | `stripe.api.customers.listCashBalanceTransactions` | `read` | List cash balance transactions. Returns a list of transactions that modified the customer’s cash balance. |
| `customers.listPaymentMethods` | `stripe.api.customers.listPaymentMethods` | `read` | List a Customer's PaymentMethods. Returns a list of PaymentMethods for a given Customer |
| `customers.listSources` | `stripe.api.customers.listSources` | `read` | List sources for a specified customer. |
| `customers.listTaxIds` | `stripe.api.customers.listTaxIds` | `read` | List all Customer tax IDs. Returns a list of tax IDs for a customer. |
| `customers.search` | `stripe.api.customers.search` | `read` | Search customers. Search for customers you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India. |
| `customers.update` | `stripe.api.customers.update` | `write` | Update a customer. Updates the specified customer by setting the values of the parameters passed. Any parameters not provided are left unchanged. For example, if you pass the source parameter, that becomes the customer’s active source (such as a card) to be used for all charges in the future. When you update a customer to a new valid card source by passing the source parameter: for each of the customer’s current subscriptions, if the subscription bills automatically and... |
| `customers.updateBalanceTransaction` | `stripe.api.customers.updateBalanceTransaction` | `write` | Update a customer credit balance transaction. Most credit balance transaction fields are immutable, but you may update its description and metadata. |
| `customers.updateCashBalance` | `stripe.api.customers.updateCashBalance` | `write` | Update a cash balance's settings. Changes the settings on a customer’s cash balance. |
| `customers.updateSource` | `stripe.api.customers.updateSource` | `write` | Update a card. Update a specified source for a given customer. |
| `customers.verify` | `stripe.api.customers.verify` | `write` | Verify a bank account. Verify a specified bank account for a given customer. |
| `customerSessions.create` | `stripe.api.customerSessions.create` | `write` | Create a Customer Session. Creates a Customer Session object that includes a single-use client secret that you can use on your front-end to grant client-side API access for certain customer resources. |
| `disputes.close` | `stripe.api.disputes.close` | `destructive` | Close a dispute. Closing the dispute for a charge indicates that you do not have any evidence to submit and are essentially dismissing the dispute (accepting it), acknowledging it as lost. |
| `disputes.get` | `stripe.api.disputes.get` | `read` | Retrieve a dispute. Retrieves the dispute with the given ID. |
| `disputes.list` | `stripe.api.disputes.list` | `read` | List all disputes. Returns a list of your disputes. |
| `disputes.update` | `stripe.api.disputes.update` | `write` | Update a dispute. When you get a dispute, contacting your customer is always the best first step. If that doesn’t work, you can submit evidence to help us resolve the dispute in your favor. You can do this in your dashboard, but if you prefer, you can use the API to submit evidence programmatically. |
| `entitlements.activeEntitlements.get` | `stripe.api.entitlements.activeEntitlements.get` | `read` | Retrieve an active entitlement. |
| `entitlements.activeEntitlements.list` | `stripe.api.entitlements.activeEntitlements.list` | `read` | List all active entitlements. Retrieve a list of active entitlements for a customer |
| `entitlements.features.create` | `stripe.api.entitlements.features.create` | `write` | Create a feature. Creates a feature |
| `entitlements.features.get` | `stripe.api.entitlements.features.get` | `read` | Retrieve a feature. Retrieves a feature |
| `entitlements.features.list` | `stripe.api.entitlements.features.list` | `read` | List all features. Retrieve a list of features |
| `entitlements.features.update` | `stripe.api.entitlements.features.update` | `destructive` | Updates a feature. Update a feature’s metadata or permanently deactivate it. |
| `ephemeralKeys.create` | `stripe.api.ephemeralKeys.create` | `write` | Create an ephemeral key. Creates a short-lived API key for a given resource. |
| `ephemeralKeys.delete` | `stripe.api.ephemeralKeys.delete` | `destructive` | Immediately invalidate an ephemeral key. Invalidates a short-lived API key for a given resource. |
| `events.get` | `stripe.api.events.get` | `read` | Retrieve an event. Retrieves the details of an event if it was created in the last 30 days. Supply the unique identifier of the event, which you might have received in a webhook. |
| `events.list` | `stripe.api.events.list` | `read` | List all events. List events, going back up to 30 days. Each event data is rendered according to Stripe API version at its creation time, specified in event object api_version attribute (not according to your current Stripe API version or Stripe-Version header). The list includes only events for the account that makes the request. A platform’s list doesn’t include events from its connected accounts. To list a connected account’s events, make the request as the connected... |
| `exchangeRates.get` | `stripe.api.exchangeRates.get` | `read` | Retrieve an exchange rate. [Deprecated] The ExchangeRate APIs are deprecated. Please use the FX Quotes API instead. |
| `exchangeRates.list` | `stripe.api.exchangeRates.list` | `read` | List all exchange rates. [Deprecated] The ExchangeRate APIs are deprecated. Please use the FX Quotes API instead. |
| `fileLinks.create` | `stripe.api.fileLinks.create` | `write` | Create a file link. Creates a new file link object. |
| `fileLinks.get` | `stripe.api.fileLinks.get` | `read` | Retrieve a file link. Retrieves the file link with the given ID. |
| `fileLinks.list` | `stripe.api.fileLinks.list` | `read` | List all file links. Returns a list of file links. |
| `fileLinks.update` | `stripe.api.fileLinks.update` | `write` | Update a file link. Updates an existing file link object. Expired links can no longer be updated. |
| `files.create` | `stripe.api.files.create` | `write` | Create a file. To upload a file to Stripe, you need to send a request of type multipart/form-data. Include the file you want to upload in the request, and the parameters for creating a file. |
| `files.get` | `stripe.api.files.get` | `read` | Retrieve a file. Retrieves the details of an existing file object. After you supply a unique file ID, Stripe returns the corresponding file object. Learn how to access file contents. |
| `files.list` | `stripe.api.files.list` | `read` | List all files. Returns a list of the files that your account has access to. Stripe sorts and returns the files by their creation dates, placing the most recently created files at the top. |
| `financialConnections.accounts.disconnect` | `stripe.api.financialConnections.accounts.disconnect` | `destructive` | Disconnect an Account. Disables your access to a Financial Connections Account. You will no longer be able to access data associated with the account (e.g. balances, transactions). |
| `financialConnections.accounts.get` | `stripe.api.financialConnections.accounts.get` | `read` | Retrieve an Account. Retrieves the details of a Financial Connections Account. |
| `financialConnections.accounts.list` | `stripe.api.financialConnections.accounts.list` | `read` | List Accounts. Returns a list of Financial Connections Account objects. |
| `financialConnections.accounts.listOwners` | `stripe.api.financialConnections.accounts.listOwners` | `read` | List Account Owners. Lists all owners for a given Account |
| `financialConnections.accounts.refresh` | `stripe.api.financialConnections.accounts.refresh` | `write` | Refresh Account data. Refreshes the data associated with a Financial Connections Account. |
| `financialConnections.accounts.subscribe` | `stripe.api.financialConnections.accounts.subscribe` | `write` | Subscribe to data refreshes for an Account. Subscribes to periodic refreshes of data associated with a Financial Connections Account. When the account status is active, data is typically refreshed once a day. |
| `financialConnections.accounts.unsubscribe` | `stripe.api.financialConnections.accounts.unsubscribe` | `write` | Unsubscribe from data refreshes for an Account. Unsubscribes from periodic refreshes of data associated with a Financial Connections Account. |
| `financialConnections.sessions.create` | `stripe.api.financialConnections.sessions.create` | `write` | Create a Session. To launch the Financial Connections authorization flow, create a Session. The session’s client_secret can be used to launch the flow using Stripe.js. |
| `financialConnections.sessions.get` | `stripe.api.financialConnections.sessions.get` | `read` | Retrieve a Session. Retrieves the details of a Financial Connections Session |
| `financialConnections.transactions.get` | `stripe.api.financialConnections.transactions.get` | `read` | Retrieve a Transaction. Retrieves the details of a Financial Connections Transaction |
| `financialConnections.transactions.list` | `stripe.api.financialConnections.transactions.list` | `read` | List Transactions. Returns a list of Financial Connections Transaction objects. |
| `forwarding.requests.create` | `stripe.api.forwarding.requests.create` | `write` | Create a ForwardingRequest. Creates a ForwardingRequest object. |
| `forwarding.requests.get` | `stripe.api.forwarding.requests.get` | `read` | Retrieve a ForwardingRequest. Retrieves a ForwardingRequest object. |
| `forwarding.requests.list` | `stripe.api.forwarding.requests.list` | `read` | List all ForwardingRequests. Lists all ForwardingRequest objects. |
| `identity.verificationReports.get` | `stripe.api.identity.verificationReports.get` | `read` | Retrieve a VerificationReport. Retrieves an existing VerificationReport |
| `identity.verificationReports.list` | `stripe.api.identity.verificationReports.list` | `read` | List VerificationReports. List all verification reports. |
| `identity.verificationSessions.cancel` | `stripe.api.identity.verificationSessions.cancel` | `destructive` | Cancel a VerificationSession. A VerificationSession object can be canceled when it is in requires_input status. |
| `identity.verificationSessions.create` | `stripe.api.identity.verificationSessions.create` | `write` | Create a VerificationSession. Creates a VerificationSession object. |
| `identity.verificationSessions.get` | `stripe.api.identity.verificationSessions.get` | `read` | Retrieve a VerificationSession. Retrieves the details of a VerificationSession that was previously created. |
| `identity.verificationSessions.list` | `stripe.api.identity.verificationSessions.list` | `read` | List VerificationSessions. Returns a list of VerificationSessions |
| `identity.verificationSessions.redact` | `stripe.api.identity.verificationSessions.redact` | `destructive` | Redact a VerificationSession. Redact a VerificationSession to remove all collected information from Stripe. This will redact the VerificationSession and all objects related to it, including VerificationReports, Events, request logs, etc. |
| `identity.verificationSessions.update` | `stripe.api.identity.verificationSessions.update` | `write` | Update a VerificationSession. Updates a VerificationSession object. |
| `invoiceitems.create` | `stripe.api.invoiceitems.create` | `write` | Create an invoice item. Creates an item to be added to a draft invoice (up to 250 items per invoice). If no invoice is specified, the item will be on the next invoice created for the customer specified. |
| `invoiceitems.delete` | `stripe.api.invoiceitems.delete` | `destructive` | Delete an invoice item. Deletes an invoice item, removing it from an invoice. Deleting invoice items is only possible when they’re not attached to invoices, or if it’s attached to a draft invoice. |
| `invoiceitems.get` | `stripe.api.invoiceitems.get` | `read` | Retrieve an invoice item. Retrieves the invoice item with the given ID. |
| `invoiceitems.list` | `stripe.api.invoiceitems.list` | `read` | List all invoice items. Returns a list of your invoice items. Invoice items are returned sorted by creation date, with the most recently created invoice items appearing first. |
| `invoiceitems.update` | `stripe.api.invoiceitems.update` | `write` | Update an invoice item. Updates the amount or description of an invoice item on an upcoming invoice. Updating an invoice item is only possible before the invoice it’s attached to is closed. |
| `invoicePayments.get` | `stripe.api.invoicePayments.get` | `read` | Retrieve an InvoicePayment. Retrieves the invoice payment with the given ID. |
| `invoicePayments.list` | `stripe.api.invoicePayments.list` | `read` | List all payments for an invoice. When retrieving an invoice, there is an includable payments property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of payments. |
| `invoiceRenderingTemplates.archive` | `stripe.api.invoiceRenderingTemplates.archive` | `write` | Archive an invoice rendering template. Updates the status of an invoice rendering template to ‘archived’ so no new Stripe objects (customers, invoices, etc.) can reference it. The template can also no longer be updated. However, if the template is already set on a Stripe object, it will continue to be applied on invoices generated by it. |
| `invoiceRenderingTemplates.get` | `stripe.api.invoiceRenderingTemplates.get` | `read` | Retrieve an invoice rendering template. Retrieves an invoice rendering template with the given ID. It by default returns the latest version of the template. Optionally, specify a version to see previous versions. |
| `invoiceRenderingTemplates.list` | `stripe.api.invoiceRenderingTemplates.list` | `read` | List all invoice rendering templates. List all templates, ordered by creation date, with the most recently created template appearing first. |
| `invoiceRenderingTemplates.unarchive` | `stripe.api.invoiceRenderingTemplates.unarchive` | `write` | Unarchive an invoice rendering template. Unarchive an invoice rendering template so it can be used on new Stripe objects again. |
| `invoices.addLines` | `stripe.api.invoices.addLines` | `write` | Bulk add invoice line items. Adds multiple line items to an invoice. This is only possible when an invoice is still a draft. |
| `invoices.attachPayment` | `stripe.api.invoices.attachPayment` | `destructive` | Attach a payment to an Invoice. Attaches a PaymentIntent or an Out of Band Payment to the invoice, adding it to the list of payments. |
| `invoices.create` | `stripe.api.invoices.create` | `write` | Create an invoice. This endpoint creates a draft invoice for a given customer. The invoice remains a draft until you finalize the invoice, which allows you to pay or send the invoice to your customers. |
| `invoices.createPreview` | `stripe.api.invoices.createPreview` | `write` | Create a preview invoice. At any time, you can preview the upcoming invoice for a subscription or subscription schedule. This will show you all the charges that are pending, including subscription renewal charges, invoice item charges, etc. It will also show you any discounts that are applicable to the invoice. |
| `invoices.delete` | `stripe.api.invoices.delete` | `destructive` | Delete a draft invoice. Permanently deletes a one-off invoice draft. This cannot be undone. Attempts to delete invoices that are no longer in a draft state will fail; once an invoice has been finalized or if an invoice is for a subscription, it must be voided. |
| `invoices.finalizeInvoice` | `stripe.api.invoices.finalizeInvoice` | `destructive` | Finalize an invoice. Stripe automatically finalizes drafts before sending and attempting payment on invoices. However, if you’d like to finalize a draft invoice manually, you can do so using this method. |
| `invoices.get` | `stripe.api.invoices.get` | `read` | Retrieve an invoice. Retrieves the invoice with the given ID. |
| `invoices.list` | `stripe.api.invoices.list` | `read` | List all invoices. You can list all invoices, or list the invoices for a specific customer. The invoices are returned sorted by creation date, with the most recently created invoices appearing first. |
| `invoices.listLines` | `stripe.api.invoices.listLines` | `read` | Retrieve an invoice's line items. When retrieving an invoice, you’ll get a lines property containing the total count of line items and the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items. |
| `invoices.markUncollectible` | `stripe.api.invoices.markUncollectible` | `destructive` | Mark an invoice as uncollectible. Marking an invoice as uncollectible is useful for keeping track of bad debts that can be written off for accounting purposes. |
| `invoices.pay` | `stripe.api.invoices.pay` | `destructive` | Pay an invoice. Stripe automatically creates and then attempts to collect payment on invoices for customers on subscriptions according to your subscriptions settings. However, if you’d like to attempt payment on an invoice out of the normal collection schedule or for some other reason, you can do so. |
| `invoices.removeLines` | `stripe.api.invoices.removeLines` | `write` | Bulk remove invoice line items. Removes multiple line items from an invoice. This is only possible when an invoice is still a draft. |
| `invoices.search` | `stripe.api.invoices.search` | `read` | Search invoices. Search for invoices you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India. |
| `invoices.sendInvoice` | `stripe.api.invoices.sendInvoice` | `destructive` | Send an invoice for manual payment. Stripe will automatically send invoices to customers according to your subscriptions settings. However, if you’d like to manually send an invoice to your customer out of the normal schedule, you can do so. When sending invoices that have already been paid, there will be no reference to the payment in the email. |
| `invoices.update` | `stripe.api.invoices.update` | `write` | Update an invoice. Draft invoices are fully editable. Once an invoice is finalized, you can no longer change most of its details, including monetary values and collection_method. For most invoices, this also includes description. |
| `invoices.updateLine` | `stripe.api.invoices.updateLine` | `write` | Update an invoice's line item. Updates an invoice’s line item. Some fields, such as tax_amounts, only live on the invoice line item, so they can only be updated through this endpoint. Other fields, such as amount, live on both the invoice item and the invoice line item, so updates on this endpoint will propagate to the invoice item as well. Updating an invoice’s line item is only possible before the invoice is finalized. |
| `invoices.updateLines` | `stripe.api.invoices.updateLines` | `write` | Bulk update invoice line items. Updates multiple line items on an invoice. This is only possible when an invoice is still a draft. |
| `invoices.voidInvoice` | `stripe.api.invoices.voidInvoice` | `destructive` | Void an invoice. Mark a finalized invoice as void. This cannot be undone. Voiding an invoice is similar to deletion, however it only applies to finalized invoices and maintains a papertrail where the invoice can still be found. |
| `issuing.authorizations.get` | `stripe.api.issuing.authorizations.get` | `read` | Retrieve an authorization. Retrieves an Issuing Authorization object. |
| `issuing.authorizations.list` | `stripe.api.issuing.authorizations.list` | `read` | List all authorizations. Returns a list of Issuing Authorization objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first. |
| `issuing.authorizations.update` | `stripe.api.issuing.authorizations.update` | `write` | Update an authorization. Updates the specified Issuing Authorization object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. |
| `issuing.cardholders.create` | `stripe.api.issuing.cardholders.create` | `write` | Create a cardholder. Creates a new Issuing Cardholder object that can be issued cards. |
| `issuing.cardholders.get` | `stripe.api.issuing.cardholders.get` | `read` | Retrieve a cardholder. Retrieves an Issuing Cardholder object. |
| `issuing.cardholders.list` | `stripe.api.issuing.cardholders.list` | `read` | List all cardholders. Returns a list of Issuing Cardholder objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first. |
| `issuing.cardholders.update` | `stripe.api.issuing.cardholders.update` | `write` | Update a cardholder. Updates the specified Issuing Cardholder object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. |
| `issuing.cards.create` | `stripe.api.issuing.cards.create` | `destructive` | Create a card. Creates an Issuing Card object. |
| `issuing.cards.get` | `stripe.api.issuing.cards.get` | `read` | Retrieve a card. Retrieves an Issuing Card object. |
| `issuing.cards.list` | `stripe.api.issuing.cards.list` | `read` | List all cards. Returns a list of Issuing Card objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first. |
| `issuing.cards.update` | `stripe.api.issuing.cards.update` | `write` | Update a card. Updates the specified Issuing Card object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. |
| `issuing.disputes.create` | `stripe.api.issuing.disputes.create` | `write` | Create a dispute. Creates an Issuing Dispute object. Individual pieces of evidence within the evidence object are optional at this point. Stripe only validates that required evidence is present during submission. Refer to Dispute reasons and evidence for more details about evidence requirements. |
| `issuing.disputes.get` | `stripe.api.issuing.disputes.get` | `read` | Retrieve a dispute. Retrieves an Issuing Dispute object. |
| `issuing.disputes.list` | `stripe.api.issuing.disputes.list` | `read` | List all disputes. Returns a list of Issuing Dispute objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first. |
| `issuing.disputes.submit` | `stripe.api.issuing.disputes.submit` | `write` | Submit a dispute. Submits an Issuing Dispute to the card network. Stripe validates that all evidence fields required for the dispute’s reason are present. For more details, see Dispute reasons and evidence. |
| `issuing.disputes.update` | `stripe.api.issuing.disputes.update` | `write` | Update a dispute. Updates the specified Issuing Dispute object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. Properties on the evidence object can be unset by passing in an empty string. |
| `issuing.personalizationDesigns.create` | `stripe.api.issuing.personalizationDesigns.create` | `write` | Create a personalization design. Creates a personalization design object. |
| `issuing.personalizationDesigns.get` | `stripe.api.issuing.personalizationDesigns.get` | `read` | Retrieve a personalization design. Retrieves a personalization design object. |
| `issuing.personalizationDesigns.list` | `stripe.api.issuing.personalizationDesigns.list` | `read` | List all personalization designs. Returns a list of personalization design objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first. |
| `issuing.personalizationDesigns.update` | `stripe.api.issuing.personalizationDesigns.update` | `write` | Update a personalization design. Updates a card personalization object. |
| `issuing.physicalBundles.get` | `stripe.api.issuing.physicalBundles.get` | `read` | Retrieve a physical bundle. Retrieves a physical bundle object. |
| `issuing.physicalBundles.list` | `stripe.api.issuing.physicalBundles.list` | `read` | List all physical bundles. Returns a list of physical bundle objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first. |
| `issuing.tokens.get` | `stripe.api.issuing.tokens.get` | `read` | Retrieve an issuing token. Retrieves an Issuing Token object. |
| `issuing.tokens.list` | `stripe.api.issuing.tokens.list` | `read` | List all issuing tokens for card. Lists all Issuing Token objects for a given card. |
| `issuing.tokens.update` | `stripe.api.issuing.tokens.update` | `write` | Update a token status. Attempts to update the specified Issuing Token object to the status specified. |
| `issuing.transactions.get` | `stripe.api.issuing.transactions.get` | `read` | Retrieve a transaction. Retrieves an Issuing Transaction object. |
| `issuing.transactions.list` | `stripe.api.issuing.transactions.list` | `read` | List all transactions. Returns a list of Issuing Transaction objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first. |
| `issuing.transactions.update` | `stripe.api.issuing.transactions.update` | `write` | Update a transaction. Updates the specified Issuing Transaction object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. |
| `mandates.get` | `stripe.api.mandates.get` | `read` | Retrieve a Mandate. Retrieves a Mandate object. |
| `paymentAttemptRecords.get` | `stripe.api.paymentAttemptRecords.get` | `read` | Retrieve a Payment Attempt Record. Retrieves a Payment Attempt Record with the given ID |
| `paymentAttemptRecords.list` | `stripe.api.paymentAttemptRecords.list` | `read` | List Payment Attempt Records. List all the Payment Attempt Records attached to the specified Payment Record. |
| `paymentIntents.applyCustomerBalance` | `stripe.api.paymentIntents.applyCustomerBalance` | `destructive` | Reconcile a customer_balance PaymentIntent. Manually reconcile the remaining amount for a customer_balance PaymentIntent. |
| `paymentIntents.cancel` | `stripe.api.paymentIntents.cancel` | `destructive` | Cancel a PaymentIntent. You can cancel a PaymentIntent object when it’s in one of these statuses: requires_payment_method, requires_capture, requires_confirmation, requires_action or, in rare cases, processing. |
| `paymentIntents.capture` | `stripe.api.paymentIntents.capture` | `destructive` | Capture a PaymentIntent. Capture the funds of an existing uncaptured PaymentIntent when its status is requires_capture. |
| `paymentIntents.confirm` | `stripe.api.paymentIntents.confirm` | `destructive` | Confirm a PaymentIntent. Confirm that your customer intends to pay with current or provided payment method. Upon confirmation, the PaymentIntent will attempt to initiate a payment. |
| `paymentIntents.create` | `stripe.api.paymentIntents.create` | `write` | Create a new Stripe payment intent |
| `paymentIntents.get` | `stripe.api.paymentIntents.get` | `read` | Retrieve a Stripe payment intent by ID |
| `paymentIntents.incrementAuthorization` | `stripe.api.paymentIntents.incrementAuthorization` | `destructive` | Increment an authorization. Perform an incremental authorization on an eligible PaymentIntent. To be eligible, the PaymentIntent’s status must be requires_capture and incremental_authorization_supported must be true. |
| `paymentIntents.list` | `stripe.api.paymentIntents.list` | `read` | List Stripe payment intents with optional filters |
| `paymentIntents.listAmountDetailsLineItems` | `stripe.api.paymentIntents.listAmountDetailsLineItems` | `read` | List all PaymentIntent LineItems. Lists all LineItems of a given PaymentIntent. |
| `paymentIntents.search` | `stripe.api.paymentIntents.search` | `read` | Search PaymentIntents. Search for PaymentIntents you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India. |
| `paymentIntents.update` | `stripe.api.paymentIntents.update` | `write` | Update a Stripe payment intent |
| `paymentIntents.verifyMicrodeposits` | `stripe.api.paymentIntents.verifyMicrodeposits` | `destructive` | Verify microdeposits on a PaymentIntent. Verifies microdeposits on a PaymentIntent object. |
| `paymentLinks.create` | `stripe.api.paymentLinks.create` | `write` | Create a payment link. Creates a payment link. |
| `paymentLinks.get` | `stripe.api.paymentLinks.get` | `read` | Retrieve payment link. Retrieve a payment link. |
| `paymentLinks.list` | `stripe.api.paymentLinks.list` | `read` | List all payment links. Returns a list of your payment links. |
| `paymentLinks.listLineItems` | `stripe.api.paymentLinks.listLineItems` | `read` | Retrieve a payment link's line items. When retrieving a payment link, there is an includable line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items. |
| `paymentLinks.update` | `stripe.api.paymentLinks.update` | `write` | Update a payment link. Updates a payment link. |
| `paymentMethodConfigurations.create` | `stripe.api.paymentMethodConfigurations.create` | `write` | Create a payment method configuration. Creates a payment method configuration |
| `paymentMethodConfigurations.get` | `stripe.api.paymentMethodConfigurations.get` | `read` | Retrieve payment method configuration. |
| `paymentMethodConfigurations.list` | `stripe.api.paymentMethodConfigurations.list` | `read` | List payment method configurations. |
| `paymentMethodConfigurations.update` | `stripe.api.paymentMethodConfigurations.update` | `write` | Update payment method configuration. |
| `paymentMethodDomains.create` | `stripe.api.paymentMethodDomains.create` | `write` | Create a payment method domain. Creates a payment method domain. |
| `paymentMethodDomains.get` | `stripe.api.paymentMethodDomains.get` | `read` | Retrieve a payment method domain. Retrieves the details of an existing payment method domain. |
| `paymentMethodDomains.list` | `stripe.api.paymentMethodDomains.list` | `read` | List payment method domains. Lists the details of existing payment method domains. |
| `paymentMethodDomains.update` | `stripe.api.paymentMethodDomains.update` | `write` | Update a payment method domain. Updates an existing payment method domain. |
| `paymentMethodDomains.validate` | `stripe.api.paymentMethodDomains.validate` | `write` | Validate an existing payment method domain. Some payment methods might require additional steps to register a domain. If the requirements weren’t satisfied when the domain was created, the payment method will be inactive on the domain. The payment method doesn’t appear in Elements or Embedded Checkout for this domain until it is active. |
| `paymentMethods.attach` | `stripe.api.paymentMethods.attach` | `write` | Attach a PaymentMethod to a Customer. Attaches a PaymentMethod object to a Customer. |
| `paymentMethods.create` | `stripe.api.paymentMethods.create` | `write` | Create a PaymentMethod. Creates a PaymentMethod object. Read the Stripe.js reference to learn how to create PaymentMethods via Stripe.js. |
| `paymentMethods.detach` | `stripe.api.paymentMethods.detach` | `destructive` | Detach a PaymentMethod from a Customer. Detaches a PaymentMethod object from a Customer. Detachment is permanent and irreversible — once detached, a PaymentMethod can no longer be used for payments or re-attached to a Customer. |
| `paymentMethods.get` | `stripe.api.paymentMethods.get` | `read` | Retrieve a PaymentMethod. Retrieves a PaymentMethod object attached to the StripeAccount. To retrieve a payment method attached to a Customer, you should use Retrieve a Customer’s PaymentMethods |
| `paymentMethods.list` | `stripe.api.paymentMethods.list` | `read` | List PaymentMethods. Returns a list of all PaymentMethods. |
| `paymentMethods.update` | `stripe.api.paymentMethods.update` | `write` | Update a PaymentMethod. Updates a PaymentMethod object. A PaymentMethod must be attached to a customer to be updated. |
| `paymentRecords.get` | `stripe.api.paymentRecords.get` | `read` | Retrieve a Payment Record. Retrieves a Payment Record with the given ID |
| `paymentRecords.list` | `stripe.api.paymentRecords.list` | `read` | List Payment Records. List all the Payment Records for a given merchant. |
| `paymentRecords.reportPayment` | `stripe.api.paymentRecords.reportPayment` | `write` | Report a payment. Report a new Payment Record. You may report a Payment Record as it is initialized and later report updates through the other report_* methods, or report Payment Records in a terminal state directly, through this method. |
| `paymentRecords.reportPaymentAttempt` | `stripe.api.paymentRecords.reportPaymentAttempt` | `write` | Report a payment attempt. Report a new payment attempt on the specified Payment Record. A new payment attempt can only be specified if all other payment attempts are canceled or failed. |
| `paymentRecords.reportPaymentAttemptCanceled` | `stripe.api.paymentRecords.reportPaymentAttemptCanceled` | `write` | Report payment attempt canceled. Report that the most recent payment attempt on the specified Payment Record was canceled. |
| `paymentRecords.reportPaymentAttemptFailed` | `stripe.api.paymentRecords.reportPaymentAttemptFailed` | `write` | Report payment attempt failed. Report that the most recent payment attempt on the specified Payment Record failed or errored. |
| `paymentRecords.reportPaymentAttemptGuaranteed` | `stripe.api.paymentRecords.reportPaymentAttemptGuaranteed` | `write` | Report payment attempt guaranteed. Report that the most recent payment attempt on the specified Payment Record was guaranteed. |
| `paymentRecords.reportPaymentAttemptInformational` | `stripe.api.paymentRecords.reportPaymentAttemptInformational` | `write` | Report payment attempt informational. Report informational updates on the specified Payment Record. |
| `paymentRecords.reportRefund` | `stripe.api.paymentRecords.reportRefund` | `write` | Report a refund. Report that the most recent payment attempt on the specified Payment Record was refunded. |
| `payouts.cancel` | `stripe.api.payouts.cancel` | `destructive` | Cancel a payout. You can cancel a previously created payout if its status is pending. Stripe refunds the funds to your available balance. You can’t cancel automatic Stripe payouts. |
| `payouts.create` | `stripe.api.payouts.create` | `destructive` | Create a payout. To send funds to your own bank account, create a new payout object. Your Stripe balance must cover the payout amount. If it doesn’t, you receive an “Insufficient Funds” error. |
| `payouts.get` | `stripe.api.payouts.get` | `read` | Retrieve a payout. Retrieves the details of an existing payout. Supply the unique payout ID from either a payout creation request or the payout list. Stripe returns the corresponding payout information. |
| `payouts.list` | `stripe.api.payouts.list` | `read` | List all payouts. Returns a list of existing payouts sent to third-party bank accounts or payouts that Stripe sent to you. The payouts return in sorted order, with the most recently created payouts appearing first. |
| `payouts.reverse` | `stripe.api.payouts.reverse` | `destructive` | Reverse a payout. Reverses a payout by debiting the destination bank account. At this time, you can only reverse payouts for connected accounts to US and Canadian bank accounts. If the payout is manual and in the pending status, use /v1/payouts/:id/cancel instead. |
| `payouts.update` | `stripe.api.payouts.update` | `write` | Update a payout. Updates the specified payout by setting the values of the parameters you pass. We don’t change parameters that you don’t provide. This request only accepts the metadata as arguments. |
| `plans.create` | `stripe.api.plans.create` | `write` | Create a plan. You can now model subscriptions more flexibly using the Prices API. It replaces the Plans API and is backwards compatible to simplify your migration. |
| `plans.delete` | `stripe.api.plans.delete` | `destructive` | Delete a plan. Deleting plans means new subscribers can’t be added. Existing subscribers aren’t affected. |
| `plans.get` | `stripe.api.plans.get` | `read` | Retrieve a plan. Retrieves the plan with the given ID. |
| `plans.list` | `stripe.api.plans.list` | `read` | List all plans. Returns a list of your plans. |
| `plans.update` | `stripe.api.plans.update` | `write` | Update a plan. Updates the specified plan by setting the values of the parameters passed. Any parameters not provided are left unchanged. By design, you cannot change a plan’s ID, amount, currency, or billing cycle. |
| `prices.create` | `stripe.api.prices.create` | `write` | Create a new Stripe price |
| `prices.get` | `stripe.api.prices.get` | `read` | Retrieve a price. Retrieves the price with the given ID. |
| `prices.list` | `stripe.api.prices.list` | `read` | List Stripe prices |
| `prices.search` | `stripe.api.prices.search` | `read` | Search prices. Search for prices you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India. |
| `prices.update` | `stripe.api.prices.update` | `write` | Update a price. Updates the specified price by setting the values of the parameters passed. Any parameters not provided are left unchanged. |
| `productCatalog.trialOffers.create` | `stripe.api.productCatalog.trialOffers.create` | `write` | Create a trial offer. Creates a trial offer. |
| `productCatalog.trialOffers.get` | `stripe.api.productCatalog.trialOffers.get` | `read` | Retrieve a trial offer. Retrieves the trial offer with the given ID. |
| `productCatalog.trialOffers.list` | `stripe.api.productCatalog.trialOffers.list` | `read` | List trial offers. Returns a list of trial offers. |
| `productCatalog.trialOffers.update` | `stripe.api.productCatalog.trialOffers.update` | `write` | Update a trial offer. Updates the specified trial offer by setting the values of the parameters passed. Any parameters not provided are left unchanged. |
| `products.create` | `stripe.api.products.create` | `write` | Create a product. Creates a new product object. |
| `products.createFeature` | `stripe.api.products.createFeature` | `write` | Attach a feature to a product. Creates a product_feature, which represents a feature attachment to a product |
| `products.delete` | `stripe.api.products.delete` | `destructive` | Delete a product. Delete a product. Deleting a product is only possible if it has no prices associated with it. Additionally, deleting a product with type=good is only possible if it has no SKUs associated with it. |
| `products.deleteFeature` | `stripe.api.products.deleteFeature` | `destructive` | Remove a feature from a product. Deletes the feature attachment to a product |
| `products.get` | `stripe.api.products.get` | `read` | Retrieve a product. Retrieves the details of an existing product. Supply the unique product ID from either a product creation request or the product list, and Stripe will return the corresponding product information. |
| `products.getFeature` | `stripe.api.products.getFeature` | `read` | Retrieve a product_feature. Retrieves a product_feature, which represents a feature attachment to a product |
| `products.list` | `stripe.api.products.list` | `read` | List all products. Returns a list of your products. The products are returned sorted by creation date, with the most recently created products appearing first. |
| `products.listFeatures` | `stripe.api.products.listFeatures` | `read` | List all features attached to a product. Retrieve a list of features for a product |
| `products.search` | `stripe.api.products.search` | `read` | Search products. Search for products you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India. |
| `products.update` | `stripe.api.products.update` | `write` | Update a product. Updates the specific product by setting the values of the parameters passed. Any parameters not provided will be left unchanged. |
| `promotionCodes.create` | `stripe.api.promotionCodes.create` | `write` | Create a promotion code. A promotion code points to an underlying promotion. You can optionally restrict the code to a specific customer, redemption limit, and expiration date. |
| `promotionCodes.get` | `stripe.api.promotionCodes.get` | `read` | Retrieve a promotion code. Retrieves the promotion code with the given ID. In order to retrieve a promotion code by the customer-facing code use list with the desired code. |
| `promotionCodes.list` | `stripe.api.promotionCodes.list` | `read` | List all promotion codes. Returns a list of your promotion codes. |
| `promotionCodes.update` | `stripe.api.promotionCodes.update` | `write` | Update a promotion code. Updates the specified promotion code by setting the values of the parameters passed. Most fields are, by design, not editable. |
| `quotes.accept` | `stripe.api.quotes.accept` | `write` | Accept a quote. Accepts the specified quote. |
| `quotes.cancel` | `stripe.api.quotes.cancel` | `destructive` | Cancel a quote. Cancels the quote. |
| `quotes.create` | `stripe.api.quotes.create` | `write` | Create a quote. A quote models prices and services for a customer. Default options for header, description, footer, and expires_at can be set in the dashboard via the quote template. |
| `quotes.finalizeQuote` | `stripe.api.quotes.finalizeQuote` | `write` | Finalize a quote. Finalizes the quote. |
| `quotes.get` | `stripe.api.quotes.get` | `read` | Retrieve a quote. Retrieves the quote with the given ID. |
| `quotes.list` | `stripe.api.quotes.list` | `read` | List all quotes. Returns a list of your quotes. |
| `quotes.listComputedUpfrontLineItems` | `stripe.api.quotes.listComputedUpfrontLineItems` | `read` | Retrieve a quote's upfront line items. When retrieving a quote, there is an includable computed.upfront.line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of upfront line items. |
| `quotes.listLineItems` | `stripe.api.quotes.listLineItems` | `read` | Retrieve a quote's line items. When retrieving a quote, there is an includable line_items property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items. |
| `quotes.pdf` | `stripe.api.quotes.pdf` | `read` | Download quote PDF. Download the PDF for a finalized quote. Explanation for special handling can be found here |
| `quotes.update` | `stripe.api.quotes.update` | `write` | Update a quote. A quote models prices and services for a customer. |
| `radar.earlyFraudWarnings.get` | `stripe.api.radar.earlyFraudWarnings.get` | `read` | Retrieve an early fraud warning. Retrieves the details of an early fraud warning that has previously been created. |
| `radar.earlyFraudWarnings.list` | `stripe.api.radar.earlyFraudWarnings.list` | `read` | List all early fraud warnings. Returns a list of early fraud warnings. |
| `radar.paymentEvaluations.create` | `stripe.api.radar.paymentEvaluations.create` | `write` | Create a Payment Evaluation. Request a Radar API fraud risk score from Stripe for a payment before sending it for external processor authorization. |
| `radar.valueListItems.create` | `stripe.api.radar.valueListItems.create` | `write` | Create a value list item. Creates a new ValueListItem object, which is added to the specified parent value list. |
| `radar.valueListItems.delete` | `stripe.api.radar.valueListItems.delete` | `destructive` | Delete a value list item. Deletes a ValueListItem object, removing it from its parent value list. |
| `radar.valueListItems.get` | `stripe.api.radar.valueListItems.get` | `read` | Retrieve a value list item. Retrieves a ValueListItem object. |
| `radar.valueListItems.list` | `stripe.api.radar.valueListItems.list` | `read` | List all value list items. Returns a list of ValueListItem objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first. |
| `radar.valueLists.create` | `stripe.api.radar.valueLists.create` | `write` | Create a value list. Creates a new ValueList object, which can then be referenced in rules. |
| `radar.valueLists.delete` | `stripe.api.radar.valueLists.delete` | `destructive` | Delete a value list. Deletes a ValueList object, also deleting any items contained within the value list. To be deleted, a value list must not be referenced in any rules. |
| `radar.valueLists.get` | `stripe.api.radar.valueLists.get` | `read` | Retrieve a value list. Retrieves a ValueList object. |
| `radar.valueLists.list` | `stripe.api.radar.valueLists.list` | `read` | List all value lists. Returns a list of ValueList objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first. |
| `radar.valueLists.update` | `stripe.api.radar.valueLists.update` | `write` | Update a value list. Updates a ValueList object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. Note that item_type is immutable. |
| `refunds.cancel` | `stripe.api.refunds.cancel` | `destructive` | Cancel a refund. Cancels a refund with a status of requires_action. |
| `refunds.create` | `stripe.api.refunds.create` | `destructive` | Create a refund. When you create a new refund, you must specify a Charge or a PaymentIntent object on which to create it. |
| `refunds.get` | `stripe.api.refunds.get` | `read` | Retrieve a refund. Retrieves the details of an existing refund. |
| `refunds.list` | `stripe.api.refunds.list` | `read` | List all refunds. Returns a list of all refunds you created. We return the refunds in sorted order, with the most recent refunds appearing first. The 10 most recent refunds are always available by default on the Charge object. |
| `refunds.update` | `stripe.api.refunds.update` | `write` | Update a refund. Updates the refund that you specify by setting the values of the passed parameters. Any parameters that you don’t provide remain unchanged. |
| `reporting.reportRuns.create` | `stripe.api.reporting.reportRuns.create` | `write` | Create a Report Run. Creates a new object and begin running the report. (Certain report types require a live-mode API key.) |
| `reporting.reportRuns.get` | `stripe.api.reporting.reportRuns.get` | `read` | Retrieve a Report Run. Retrieves the details of an existing Report Run. |
| `reporting.reportRuns.list` | `stripe.api.reporting.reportRuns.list` | `read` | List all Report Runs. Returns a list of Report Runs, with the most recent appearing first. |
| `reporting.reportTypes.get` | `stripe.api.reporting.reportTypes.get` | `read` | Retrieve a Report Type. Retrieves the details of a Report Type. (Certain report types require a live-mode API key.) |
| `reporting.reportTypes.list` | `stripe.api.reporting.reportTypes.list` | `read` | List all Report Types. Returns a full list of Report Types. |
| `reviews.approve` | `stripe.api.reviews.approve` | `destructive` | Approve a review. Approves a Review object, closing it and removing it from the list of reviews. |
| `reviews.get` | `stripe.api.reviews.get` | `read` | Retrieve a review. Retrieves a Review object. |
| `reviews.list` | `stripe.api.reviews.list` | `read` | List all open reviews. Returns a list of Review objects that have open set to true. The objects are sorted in descending order by creation date, with the most recently created object appearing first. |
| `setupAttempts.list` | `stripe.api.setupAttempts.list` | `read` | List all SetupAttempts. Returns a list of SetupAttempts that associate with a provided SetupIntent. |
| `setupIntents.cancel` | `stripe.api.setupIntents.cancel` | `destructive` | Cancel a SetupIntent. You can cancel a SetupIntent object when it’s in one of these statuses: requires_payment_method, requires_confirmation, or requires_action. |
| `setupIntents.confirm` | `stripe.api.setupIntents.confirm` | `destructive` | Confirm a SetupIntent. Confirm that your customer intends to set up the current or provided payment method. For example, you would confirm a SetupIntent when a customer hits the “Save” button on a payment method management page on your website. |
| `setupIntents.create` | `stripe.api.setupIntents.create` | `write` | Create a SetupIntent. Creates a SetupIntent object. |
| `setupIntents.get` | `stripe.api.setupIntents.get` | `read` | Retrieve a SetupIntent. Retrieves the details of a SetupIntent that has previously been created. |
| `setupIntents.list` | `stripe.api.setupIntents.list` | `read` | List all SetupIntents. Returns a list of SetupIntents. |
| `setupIntents.update` | `stripe.api.setupIntents.update` | `write` | Update a SetupIntent. Updates a SetupIntent object. |
| `setupIntents.verifyMicrodeposits` | `stripe.api.setupIntents.verifyMicrodeposits` | `destructive` | Verify microdeposits on a SetupIntent. Verifies microdeposits on a SetupIntent object. |
| `shippingRates.create` | `stripe.api.shippingRates.create` | `write` | Create a shipping rate. Creates a new shipping rate object. |
| `shippingRates.get` | `stripe.api.shippingRates.get` | `read` | Retrieve a shipping rate. Returns the shipping rate object with the given ID. |
| `shippingRates.list` | `stripe.api.shippingRates.list` | `read` | List all shipping rates. Returns a list of your shipping rates. |
| `shippingRates.update` | `stripe.api.shippingRates.update` | `write` | Update a shipping rate. Updates an existing shipping rate object. |
| `sigma.scheduledQueryRuns.get` | `stripe.api.sigma.scheduledQueryRuns.get` | `read` | Retrieve a scheduled query run. Retrieves the details of a scheduled query run. |
| `sigma.scheduledQueryRuns.list` | `stripe.api.sigma.scheduledQueryRuns.list` | `read` | List all scheduled query runs. Returns a list of scheduled query runs. |
| `sources.create` | `stripe.api.sources.create` | `write` | Create a new Stripe source |
| `sources.get` | `stripe.api.sources.get` | `read` | Retrieve a Stripe source by ID |
| `sources.sourceTransactions` | `stripe.api.sources.sourceTransactions` | `read` | List source transactions for a given source. |
| `sources.update` | `stripe.api.sources.update` | `write` | Update a source. Updates the specified source by setting the values of the parameters passed. Any parameters not provided will be left unchanged. |
| `sources.verify` | `stripe.api.sources.verify` | `write` | Verify a given source. |
| `subscriptionItems.create` | `stripe.api.subscriptionItems.create` | `write` | Create a subscription item. Adds a new item to an existing subscription. No existing items will be changed or replaced. |
| `subscriptionItems.delete` | `stripe.api.subscriptionItems.delete` | `destructive` | Delete a subscription item. Deletes an item from the subscription. Removing a subscription item from a subscription will not cancel the subscription. |
| `subscriptionItems.get` | `stripe.api.subscriptionItems.get` | `read` | Retrieve a subscription item. Retrieves the subscription item with the given ID. |
| `subscriptionItems.list` | `stripe.api.subscriptionItems.list` | `read` | List all subscription items. Returns a list of your subscription items for a given subscription. |
| `subscriptionItems.update` | `stripe.api.subscriptionItems.update` | `write` | Update a subscription item. Updates the plan or quantity of an item on a current subscription. |
| `subscriptions.cancel` | `stripe.api.subscriptions.cancel` | `destructive` | Cancel a subscription. Cancels a customer’s subscription immediately. The customer won’t be charged again for the subscription. After it’s canceled, the subscription is largely immutable. You can still update its metadata and cancellation_details. |
| `subscriptions.create` | `stripe.api.subscriptions.create` | `write` | Create a subscription. Creates a new subscription on an existing customer. Each customer can have up to 500 active or scheduled subscriptions. |
| `subscriptions.deleteDiscount` | `stripe.api.subscriptions.deleteDiscount` | `destructive` | Delete a subscription discount. Removes the currently applied discount on a subscription. |
| `subscriptions.get` | `stripe.api.subscriptions.get` | `read` | Retrieve a subscription. Retrieves the subscription with the given ID. |
| `subscriptions.list` | `stripe.api.subscriptions.list` | `read` | List subscriptions. By default, returns a list of subscriptions that have not been canceled. In order to list canceled subscriptions, specify status=canceled. |
| `subscriptions.migrate` | `stripe.api.subscriptions.migrate` | `write` | Migrate a subscription. Upgrade the billing_mode of an existing subscription. |
| `subscriptions.pause` | `stripe.api.subscriptions.pause` | `write` | Pause a subscription. Pauses a subscription by transitioning it to the paused status. A paused subscription does not generate invoices and will not advance to new billing periods. The subscription can be resumed later using the resume endpoint. Cannot pause subscriptions with attached schedules. |
| `subscriptions.resume` | `stripe.api.subscriptions.resume` | `write` | Resume a subscription. Initiates resumption of a paused subscription, optionally resetting the billing cycle anchor and creating prorations. Resume is only available for subscriptions that use charge_automatically collection. If Stripe doesn’t generate a resumption invoice, the subscription becomes active immediately. When a resumption invoice is generated, Stripe finalizes it immediately. If the invoice is paid or marked uncollectible, the subscription becomes active. If... |
| `subscriptions.search` | `stripe.api.subscriptions.search` | `read` | Search subscriptions. Search for subscriptions you’ve previously created using Stripe’s Search Query Language. Don’t use search in read-after-write flows where strict consistency is necessary. Under normal operating conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up to an hour behind during outages. Search functionality is not available to merchants in India. |
| `subscriptions.update` | `stripe.api.subscriptions.update` | `write` | Update a subscription. Updates an existing subscription to match the specified parameters. When changing prices or quantities, we optionally prorate the price we charge next month to make up for any price changes. To preview how the proration is calculated, use the create preview endpoint. |
| `subscriptionSchedules.cancel` | `stripe.api.subscriptionSchedules.cancel` | `destructive` | Cancel a schedule. Cancels a subscription schedule and its associated subscription immediately (if the subscription schedule has an active subscription). A subscription schedule can only be canceled if its status is not_started or active. |
| `subscriptionSchedules.create` | `stripe.api.subscriptionSchedules.create` | `write` | Create a schedule. Creates a new subscription schedule object. Each customer can have up to 500 active or scheduled subscriptions. |
| `subscriptionSchedules.get` | `stripe.api.subscriptionSchedules.get` | `read` | Retrieve a schedule. Retrieves the details of an existing subscription schedule. You only need to supply the unique subscription schedule identifier that was returned upon subscription schedule creation. |
| `subscriptionSchedules.list` | `stripe.api.subscriptionSchedules.list` | `read` | List all schedules. Retrieves the list of your subscription schedules. |
| `subscriptionSchedules.release` | `stripe.api.subscriptionSchedules.release` | `destructive` | Release a schedule. Releases the subscription schedule immediately, which will stop scheduling of its phases, but leave any existing subscription in place. A schedule can only be released if its status is not_started or active. If the subscription schedule is currently associated with a subscription, releasing it will remove its subscription property and set the subscription’s ID to the released_subscription property. |
| `subscriptionSchedules.update` | `stripe.api.subscriptionSchedules.update` | `write` | Update a schedule. Updates an existing subscription schedule. |
| `tax.associations.find` | `stripe.api.tax.associations.find` | `read` | Find a Tax Association. Finds a tax association object by PaymentIntent id. |
| `tax.calculations.create` | `stripe.api.tax.calculations.create` | `write` | Create a Calculation. Calculates tax based on the input and returns a Tax Calculation object. |
| `tax.calculations.get` | `stripe.api.tax.calculations.get` | `read` | Retrieve a Calculation. Retrieves a Tax Calculation object, if the calculation hasn’t expired. |
| `tax.calculations.listLineItems` | `stripe.api.tax.calculations.listLineItems` | `read` | Retrieve a Calculation's line items. Retrieves the line items of a tax calculation as a collection, if the calculation hasn’t expired. |
| `tax.locations.create` | `stripe.api.tax.locations.create` | `write` | Create a tax location. Create a tax location to use in calculating taxes for a service, ticket, or other type of product. The resulting object contains the ID, address, type, and description of the tax location. |
| `tax.locations.get` | `stripe.api.tax.locations.get` | `read` | Retrieve a tax location. Fetch the details of a specific tax location using its unique identifier. Use a tax location to calculate taxes based on the location of the end product, such as a performance, instead of the customer address. For more details, check the integration guide. |
| `tax.locations.list` | `stripe.api.tax.locations.list` | `read` | List tax locations. Retrieve a list of all tax locations. Tax locations can represent the venues for services, tickets, or other product types. |
| `tax.registrations.create` | `stripe.api.tax.registrations.create` | `write` | Create a registration. Creates a new Tax Registration object. |
| `tax.registrations.get` | `stripe.api.tax.registrations.get` | `read` | Retrieve a registration. Returns a Tax Registration object. |
| `tax.registrations.list` | `stripe.api.tax.registrations.list` | `read` | List registrations. Returns a list of Tax Registration objects. |
| `tax.registrations.update` | `stripe.api.tax.registrations.update` | `write` | Update a registration. Updates an existing Tax Registration object. |
| `tax.settings.get` | `stripe.api.tax.settings.get` | `read` | Retrieve settings. Retrieves Tax Settings for a merchant. |
| `tax.settings.update` | `stripe.api.tax.settings.update` | `write` | Update settings. Updates Tax Settings parameters used in tax calculations. All parameters are editable but none can be removed once set. Check the returned Tax Settings object and validate that its status is active. |
| `tax.transactions.createFromCalculation` | `stripe.api.tax.transactions.createFromCalculation` | `write` | Create a Transaction from a Calculation. Creates a Tax Transaction from a calculation, if that calculation hasn’t expired. Calculations expire after 90 days. |
| `tax.transactions.createReversal` | `stripe.api.tax.transactions.createReversal` | `write` | Create a reversal Transaction. Partially or fully reverses a previously created Transaction. |
| `tax.transactions.get` | `stripe.api.tax.transactions.get` | `read` | Retrieve a Transaction. Retrieves a Tax Transaction object. |
| `tax.transactions.listLineItems` | `stripe.api.tax.transactions.listLineItems` | `read` | Retrieve a Transaction's line items. Retrieves the line items of a committed standalone transaction as a collection. |
| `taxCodes.get` | `stripe.api.taxCodes.get` | `read` | Retrieve a tax code. Retrieves the details of an existing tax code. Supply the unique tax code ID and Stripe will return the corresponding tax code information. |
| `taxCodes.list` | `stripe.api.taxCodes.list` | `read` | List all tax codes. A list of all tax codes available to add to Products in order to allow specific tax calculations. |
| `taxIds.create` | `stripe.api.taxIds.create` | `write` | Create a tax ID. Creates a new account or customer tax_id object. |
| `taxIds.delete` | `stripe.api.taxIds.delete` | `destructive` | Delete a tax ID. Deletes an existing account or customer tax_id object. |
| `taxIds.get` | `stripe.api.taxIds.get` | `read` | Retrieve a tax ID. Retrieves an account or customer tax_id object. |
| `taxIds.list` | `stripe.api.taxIds.list` | `read` | List all tax IDs. Returns a list of tax IDs. |
| `taxRates.create` | `stripe.api.taxRates.create` | `write` | Create a tax rate. Creates a new tax rate. |
| `taxRates.get` | `stripe.api.taxRates.get` | `read` | Retrieve a tax rate. Retrieves a tax rate with the given ID |
| `taxRates.list` | `stripe.api.taxRates.list` | `read` | List all tax rates. Returns a list of your tax rates. Tax rates are returned sorted by creation date, with the most recently created tax rates appearing first. |
| `taxRates.update` | `stripe.api.taxRates.update` | `write` | Update a tax rate. Updates an existing tax rate. |
| `terminal.configurations.create` | `stripe.api.terminal.configurations.create` | `write` | Create a Configuration. Creates a new Configuration object. |
| `terminal.configurations.delete` | `stripe.api.terminal.configurations.delete` | `destructive` | Delete a Configuration. Deletes a Configuration object. |
| `terminal.configurations.get` | `stripe.api.terminal.configurations.get` | `read` | Retrieve a Configuration. Retrieves a Configuration object. |
| `terminal.configurations.list` | `stripe.api.terminal.configurations.list` | `read` | List all Configurations. Returns a list of Configuration objects. |
| `terminal.configurations.update` | `stripe.api.terminal.configurations.update` | `write` | Update a Configuration. Updates a new Configuration object. |
| `terminal.connectionTokens.create` | `stripe.api.terminal.connectionTokens.create` | `write` | Create a Connection Token. To connect to a reader the Stripe Terminal SDK needs to retrieve a short-lived connection token from Stripe, proxied through your server. On your backend, add an endpoint that creates and returns a connection token. |
| `terminal.locations.create` | `stripe.api.terminal.locations.create` | `write` | Create a Location. Creates a new Location object. For further details, including which address fields are required in each country, see the Manage locations guide. |
| `terminal.locations.delete` | `stripe.api.terminal.locations.delete` | `destructive` | Delete a Location. Deletes a Location object. |
| `terminal.locations.get` | `stripe.api.terminal.locations.get` | `read` | Retrieve a Location. Retrieves a Location object. |
| `terminal.locations.list` | `stripe.api.terminal.locations.list` | `read` | List all Locations. Returns a list of Location objects. |
| `terminal.locations.update` | `stripe.api.terminal.locations.update` | `write` | Update a Location. Updates a Location object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. |
| `terminal.onboardingLinks.create` | `stripe.api.terminal.onboardingLinks.create` | `write` | Create an Onboarding Link. Creates a new OnboardingLink object that contains a redirect_url used for onboarding onto Tap to Pay on iPhone. |
| `terminal.readers.cancelAction` | `stripe.api.terminal.readers.cancelAction` | `destructive` | Cancel the current reader action. Cancels the current reader action. See Programmatic Cancellation for more details. |
| `terminal.readers.collectInputs` | `stripe.api.terminal.readers.collectInputs` | `write` | Collect inputs using a Reader. Initiates an input collection flow on a Reader to display input forms and collect information from your customers. |
| `terminal.readers.collectPaymentMethod` | `stripe.api.terminal.readers.collectPaymentMethod` | `write` | Hand off a PaymentIntent to a Reader and collect card details. Initiates a payment flow on a Reader and updates the PaymentIntent with card details before manual confirmation. See Collecting a Payment method for more details. |
| `terminal.readers.confirmPaymentIntent` | `stripe.api.terminal.readers.confirmPaymentIntent` | `write` | Confirm a PaymentIntent on the Reader. Finalizes a payment on a Reader. See Confirming a Payment for more details. |
| `terminal.readers.create` | `stripe.api.terminal.readers.create` | `write` | Create a Reader. Creates a new Reader object. |
| `terminal.readers.delete` | `stripe.api.terminal.readers.delete` | `destructive` | Delete a Reader. Deletes a Reader object. |
| `terminal.readers.get` | `stripe.api.terminal.readers.get` | `read` | Retrieve a Reader. Retrieves a Reader object. |
| `terminal.readers.list` | `stripe.api.terminal.readers.list` | `read` | List all Readers. Returns a list of Reader objects. |
| `terminal.readers.processPaymentIntent` | `stripe.api.terminal.readers.processPaymentIntent` | `write` | Hand-off a PaymentIntent to a Reader. Initiates a payment flow on a Reader. See process the payment for more details. |
| `terminal.readers.processSetupIntent` | `stripe.api.terminal.readers.processSetupIntent` | `write` | Hand-off a SetupIntent to a Reader. Initiates a SetupIntent flow on a Reader. See Save directly without charging for more details. |
| `terminal.readers.refundPayment` | `stripe.api.terminal.readers.refundPayment` | `write` | Refund a Charge or a PaymentIntent in-person. Initiates an in-person refund on a Reader. See Refund an Interac Payment for more details. |
| `terminal.readers.setReaderDisplay` | `stripe.api.terminal.readers.setReaderDisplay` | `write` | Set reader display. Sets the reader display to show cart details. |
| `terminal.readers.update` | `stripe.api.terminal.readers.update` | `write` | Update a Reader. Updates a Reader object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. |
| `testHelpers.confirmationTokens.create` | `stripe.api.testHelpers.confirmationTokens.create` | `write` | Create a test Confirmation Token. Creates a test mode Confirmation Token server side for your integration tests. |
| `testHelpers.customers.fundCashBalance` | `stripe.api.testHelpers.customers.fundCashBalance` | `write` | Fund a cash balance in sandbox. Create a test incoming bank transfer |
| `testHelpers.issuing.authorizations.capture` | `stripe.api.testHelpers.issuing.authorizations.capture` | `destructive` | Capture a test-mode authorization. |
| `testHelpers.issuing.authorizations.create` | `stripe.api.testHelpers.issuing.authorizations.create` | `write` | Create a test-mode authorization. |
| `testHelpers.issuing.authorizations.expire` | `stripe.api.testHelpers.issuing.authorizations.expire` | `destructive` | Expire a test-mode authorization. |
| `testHelpers.issuing.authorizations.finalizeAmount` | `stripe.api.testHelpers.issuing.authorizations.finalizeAmount` | `write` | Finalize a test-mode authorization's amount. Finalize the amount on an Authorization prior to capture, when the initial authorization was for an estimated amount. |
| `testHelpers.issuing.authorizations.increment` | `stripe.api.testHelpers.issuing.authorizations.increment` | `write` | Increment a test-mode authorization. |
| `testHelpers.issuing.authorizations.respond` | `stripe.api.testHelpers.issuing.authorizations.respond` | `write` | Respond to fraud challenge. Respond to a fraud challenge on a testmode Issuing authorization, simulating either a confirmation of fraud or a correction of legitimacy. |
| `testHelpers.issuing.authorizations.reverse` | `stripe.api.testHelpers.issuing.authorizations.reverse` | `destructive` | Reverse a test-mode authorization. |
| `testHelpers.issuing.cards.deliverCard` | `stripe.api.testHelpers.issuing.cards.deliverCard` | `write` | Deliver a testmode card. Updates the shipping status of the specified Issuing Card object to delivered. |
| `testHelpers.issuing.cards.failCard` | `stripe.api.testHelpers.issuing.cards.failCard` | `write` | Fail a testmode card. Updates the shipping status of the specified Issuing Card object to failure. |
| `testHelpers.issuing.cards.returnCard` | `stripe.api.testHelpers.issuing.cards.returnCard` | `write` | Return a testmode card. Updates the shipping status of the specified Issuing Card object to returned. |
| `testHelpers.issuing.cards.shipCard` | `stripe.api.testHelpers.issuing.cards.shipCard` | `write` | Ship a testmode card. Updates the shipping status of the specified Issuing Card object to shipped. |
| `testHelpers.issuing.cards.submitCard` | `stripe.api.testHelpers.issuing.cards.submitCard` | `write` | Submit a testmode card. Updates the shipping status of the specified Issuing Card object to submitted. This method requires Stripe Version ‘2024-09-30.acacia’ or later. |
| `testHelpers.issuing.personalizationDesigns.activate` | `stripe.api.testHelpers.issuing.personalizationDesigns.activate` | `write` | Activate a testmode personalization design. Updates the status of the specified testmode personalization design object to active. |
| `testHelpers.issuing.personalizationDesigns.deactivate` | `stripe.api.testHelpers.issuing.personalizationDesigns.deactivate` | `destructive` | Deactivate a testmode personalization design. Updates the status of the specified testmode personalization design object to inactive. |
| `testHelpers.issuing.personalizationDesigns.reject` | `stripe.api.testHelpers.issuing.personalizationDesigns.reject` | `destructive` | Reject a testmode personalization design. Updates the status of the specified testmode personalization design object to rejected. |
| `testHelpers.issuing.transactions.createForceCapture` | `stripe.api.testHelpers.issuing.transactions.createForceCapture` | `write` | Create a test-mode force capture. Allows the user to capture an arbitrary amount, also known as a forced capture. |
| `testHelpers.issuing.transactions.createUnlinkedRefund` | `stripe.api.testHelpers.issuing.transactions.createUnlinkedRefund` | `write` | Create a test-mode unlinked refund. Allows the user to refund an arbitrary amount, also known as a unlinked refund. |
| `testHelpers.issuing.transactions.refund` | `stripe.api.testHelpers.issuing.transactions.refund` | `destructive` | Refund a test-mode transaction. |
| `testHelpers.refunds.expire` | `stripe.api.testHelpers.refunds.expire` | `destructive` | Expire a pending refund. Expire a refund with a status of requires_action. |
| `testHelpers.terminal.readers.presentPaymentMethod` | `stripe.api.testHelpers.terminal.readers.presentPaymentMethod` | `write` | Simulate presenting a payment method. Presents a payment method on a simulated reader. Can be used to simulate accepting a payment, saving a card or refunding a transaction. |
| `testHelpers.terminal.readers.succeedInputCollection` | `stripe.api.testHelpers.terminal.readers.succeedInputCollection` | `write` | Simulate a successful input collection. Use this endpoint to trigger a successful input collection on a simulated reader. |
| `testHelpers.terminal.readers.timeoutInputCollection` | `stripe.api.testHelpers.terminal.readers.timeoutInputCollection` | `write` | Simulate an input collection timeout. Use this endpoint to complete an input collection with a timeout error on a simulated reader. |
| `testHelpers.testClocks.advance` | `stripe.api.testHelpers.testClocks.advance` | `write` | Advance a test clock. Starts advancing a test clock to a specified time in the future. Advancement is done when status changes to Ready. |
| `testHelpers.testClocks.create` | `stripe.api.testHelpers.testClocks.create` | `write` | Create a test clock. Creates a new test clock that can be attached to new customers and quotes. |
| `testHelpers.testClocks.delete` | `stripe.api.testHelpers.testClocks.delete` | `destructive` | Delete a test clock. Deletes a test clock. |
| `testHelpers.testClocks.get` | `stripe.api.testHelpers.testClocks.get` | `read` | Retrieve a test clock. Retrieves a test clock. |
| `testHelpers.testClocks.list` | `stripe.api.testHelpers.testClocks.list` | `read` | List all test clocks. Returns a list of your test clocks. |
| `testHelpers.treasury.inboundTransfers.fail` | `stripe.api.testHelpers.treasury.inboundTransfers.fail` | `destructive` | Test helper: Fail an InboundTransfer. Transitions a test InboundTransfer to the failed status. The InboundTransfer must already be in the processing state. |
| `testHelpers.treasury.inboundTransfers.returnInboundTransfer` | `stripe.api.testHelpers.treasury.inboundTransfers.returnInboundTransfer` | `write` | Test helper: Return an InboundTransfer. Marks the test InboundTransfer object as returned and links the InboundTransfer to a ReceivedDebit. The InboundTransfer must already be in the succeeded state. |
| `testHelpers.treasury.inboundTransfers.succeed` | `stripe.api.testHelpers.treasury.inboundTransfers.succeed` | `write` | Test helper: Succeed an InboundTransfer. Transitions a test InboundTransfer to the succeeded status. The InboundTransfer must already be in the processing state. |
| `testHelpers.treasury.outboundPayments.fail` | `stripe.api.testHelpers.treasury.outboundPayments.fail` | `destructive` | Test helper: Fail an OutboundPayment. Transitions a test OutboundPayment to the failed status. The OutboundPayment must already be in the processing state. |
| `testHelpers.treasury.outboundPayments.post` | `stripe.api.testHelpers.treasury.outboundPayments.post` | `destructive` | Test helper: Post an OutboundPayment. Transitions a test OutboundPayment to the posted status. The OutboundPayment must already be in the processing state. |
| `testHelpers.treasury.outboundPayments.returnOutboundPayment` | `stripe.api.testHelpers.treasury.outboundPayments.returnOutboundPayment` | `destructive` | Test helper: Return an OutboundPayment. Transitions a test OutboundPayment to the returned status. The OutboundPayment must already be in the posted state. |
| `testHelpers.treasury.outboundPayments.update` | `stripe.api.testHelpers.treasury.outboundPayments.update` | `write` | Test helper: Update an OutboundPayment. Updates a test OutboundPayment with tracking details. The OutboundPayment must not be cancelable, and can’t be in the canceled or failed states. |
| `testHelpers.treasury.outboundTransfers.fail` | `stripe.api.testHelpers.treasury.outboundTransfers.fail` | `destructive` | Test helper: Fail an OutboundTransfer. Transitions a test OutboundTransfer to the failed status. The OutboundTransfer must already be in the processing state. |
| `testHelpers.treasury.outboundTransfers.post` | `stripe.api.testHelpers.treasury.outboundTransfers.post` | `destructive` | Test helper: Post an OutboundTransfer. Transitions a test OutboundTransfer to the posted status. The OutboundTransfer must already be in the processing state. |
| `testHelpers.treasury.outboundTransfers.returnOutboundTransfer` | `stripe.api.testHelpers.treasury.outboundTransfers.returnOutboundTransfer` | `destructive` | Test helper: Return an OutboundTransfer. Transitions a test OutboundTransfer to the returned status. The OutboundTransfer must already be in the posted state. |
| `testHelpers.treasury.outboundTransfers.update` | `stripe.api.testHelpers.treasury.outboundTransfers.update` | `write` | Test helper: Update an OutboundTransfer. Updates a test OutboundTransfer with tracking details. The OutboundTransfer must not be cancelable, and can’t be in the canceled or failed states. |
| `testHelpers.treasury.receivedCredits.create` | `stripe.api.testHelpers.treasury.receivedCredits.create` | `write` | Test helper: Create a ReceivedCredit. Simulates a test ReceivedCredit initiated by a third party. In live mode, you can’t directly create ReceivedCredit objects initiated by third parties. |
| `testHelpers.treasury.receivedDebits.create` | `stripe.api.testHelpers.treasury.receivedDebits.create` | `write` | Test helper: Create a ReceivedDebit. Simulates a test ReceivedDebit initiated by a third party. In live mode, you can’t directly create ReceivedDebit objects initiated by third parties. |
| `threeDSecure.authentications.cancel` | `stripe.api.threeDSecure.authentications.cancel` | `destructive` | Cancel a 3DS Authentication. This endpoint cancels a 3DS Authentication. You can cancel a 3DS Authentication object when it’s in a non-final status: requires_submission or requires_challenge. |
| `threeDSecure.authentications.create` | `stripe.api.threeDSecure.authentications.create` | `write` | Create a 3DS Authentication. This endpoint creates a 3DS Authentication. Refer to the Create a 3DS Authentication object section of the Standalone 3DS guide for more information. |
| `threeDSecure.authentications.get` | `stripe.api.threeDSecure.authentications.get` | `read` | Retrieve a 3DS Authentication. This endpoint retrieves a 3DS Authentication. |
| `threeDSecure.authentications.list` | `stripe.api.threeDSecure.authentications.list` | `read` | List all 3D Secure Authentications. Returns a list of 3D Secure Authentications. |
| `threeDSecure.authentications.submit` | `stripe.api.threeDSecure.authentications.submit` | `write` | Submit a 3DS Authentication. This endpoint submits a 3DS Authentication. You can submit a 3DS Authentication object when it has status requires_submission. Refer to the Submit the 3DS Authentication object section of the Standalone 3DS guide for more information. |
| `tokens.create` | `stripe.api.tokens.create` | `write` | Create a Stripe token |
| `tokens.get` | `stripe.api.tokens.get` | `read` | Retrieve a token. Retrieves the token with the given ID. |
| `topups.cancel` | `stripe.api.topups.cancel` | `destructive` | Cancel a top-up. Cancels a top-up. Only pending top-ups can be canceled. |
| `topups.create` | `stripe.api.topups.create` | `destructive` | Create a top-up. Top up the balance of an account |
| `topups.get` | `stripe.api.topups.get` | `read` | Retrieve a top-up. Retrieves the details of a top-up that has previously been created. Supply the unique top-up ID that was returned from your previous request, and Stripe will return the corresponding top-up information. |
| `topups.list` | `stripe.api.topups.list` | `read` | List all top-ups. Returns a list of top-ups. |
| `topups.update` | `stripe.api.topups.update` | `write` | Update a top-up. Updates the metadata of a top-up. Other top-up details are not editable by design. |
| `transfers.create` | `stripe.api.transfers.create` | `destructive` | Create a transfer. To send funds from your Stripe account to a connected account, you create a new transfer object. Your Stripe balance must be able to cover the transfer amount, or you’ll receive an “Insufficient Funds” error. |
| `transfers.createReversal` | `stripe.api.transfers.createReversal` | `write` | Create a transfer reversal. When you create a new reversal, you must specify a transfer to create it on. |
| `transfers.get` | `stripe.api.transfers.get` | `read` | Retrieve a transfer. Retrieves the details of an existing transfer. Supply the unique transfer ID from either a transfer creation request or the transfer list, and Stripe will return the corresponding transfer information. |
| `transfers.getReversal` | `stripe.api.transfers.getReversal` | `read` | Retrieve a reversal. By default, you can see the 10 most recent reversals stored directly on the transfer object, but you can also retrieve details about a specific reversal stored on the transfer. |
| `transfers.list` | `stripe.api.transfers.list` | `read` | List all transfers. Returns a list of existing transfers sent to connected accounts. The transfers are returned in sorted order, with the most recently created transfers appearing first. |
| `transfers.listReversals` | `stripe.api.transfers.listReversals` | `read` | List all reversals. You can see a list of the reversals belonging to a specific transfer. Note that the 10 most recent reversals are always available by default on the transfer object. If you need more than those 10, you can use this API method and the limit and starting_after parameters to page through additional reversals. |
| `transfers.update` | `stripe.api.transfers.update` | `write` | Update a transfer. Updates the specified transfer by setting the values of the parameters passed. Any parameters not provided will be left unchanged. |
| `transfers.updateReversal` | `stripe.api.transfers.updateReversal` | `write` | Update a reversal. Updates the specified reversal by setting the values of the parameters passed. Any parameters not provided will be left unchanged. |
| `treasury.creditReversals.create` | `stripe.api.treasury.creditReversals.create` | `write` | Create a CreditReversal. Reverses a ReceivedCredit and creates a CreditReversal object. |
| `treasury.creditReversals.get` | `stripe.api.treasury.creditReversals.get` | `read` | Retrieve a CreditReversal. Retrieves the details of an existing CreditReversal by passing the unique CreditReversal ID from either the CreditReversal creation request or CreditReversal list |
| `treasury.creditReversals.list` | `stripe.api.treasury.creditReversals.list` | `read` | List all CreditReversals. Returns a list of CreditReversals. |
| `treasury.debitReversals.create` | `stripe.api.treasury.debitReversals.create` | `write` | Create a DebitReversal. Reverses a ReceivedDebit and creates a DebitReversal object. |
| `treasury.debitReversals.get` | `stripe.api.treasury.debitReversals.get` | `read` | Retrieve a DebitReversal. Retrieves a DebitReversal object. |
| `treasury.debitReversals.list` | `stripe.api.treasury.debitReversals.list` | `read` | List all DebitReversals. Returns a list of DebitReversals. |
| `treasury.financialAccounts.close` | `stripe.api.treasury.financialAccounts.close` | `destructive` | Close a FinancialAccount. Closes a FinancialAccount. A FinancialAccount can only be closed if it has a zero balance, has no pending InboundTransfers, and has canceled all attached Issuing cards. |
| `treasury.financialAccounts.create` | `stripe.api.treasury.financialAccounts.create` | `write` | Create a FinancialAccount. Creates a new FinancialAccount. Each connected account can have up to three FinancialAccounts by default. |
| `treasury.financialAccounts.get` | `stripe.api.treasury.financialAccounts.get` | `read` | Retrieve a FinancialAccount. Retrieves the details of a FinancialAccount. |
| `treasury.financialAccounts.getFeatures` | `stripe.api.treasury.financialAccounts.getFeatures` | `read` | Retrieve FinancialAccount Features. Retrieves Features information associated with the FinancialAccount. |
| `treasury.financialAccounts.list` | `stripe.api.treasury.financialAccounts.list` | `read` | List all FinancialAccounts. Returns a list of FinancialAccounts. |
| `treasury.financialAccounts.update` | `stripe.api.treasury.financialAccounts.update` | `write` | Update a FinancialAccount. Updates the details of a FinancialAccount. |
| `treasury.financialAccounts.updateFeatures` | `stripe.api.treasury.financialAccounts.updateFeatures` | `write` | Update FinancialAccount Features. Updates the Features associated with a FinancialAccount. |
| `treasury.inboundTransfers.cancel` | `stripe.api.treasury.inboundTransfers.cancel` | `destructive` | Cancel an InboundTransfer. Cancels an InboundTransfer. |
| `treasury.inboundTransfers.create` | `stripe.api.treasury.inboundTransfers.create` | `destructive` | Create an InboundTransfer. Creates an InboundTransfer. |
| `treasury.inboundTransfers.get` | `stripe.api.treasury.inboundTransfers.get` | `read` | Retrieve an InboundTransfer. Retrieves the details of an existing InboundTransfer. |
| `treasury.inboundTransfers.list` | `stripe.api.treasury.inboundTransfers.list` | `read` | List all InboundTransfers. Returns a list of InboundTransfers sent from the specified FinancialAccount. |
| `treasury.outboundPayments.cancel` | `stripe.api.treasury.outboundPayments.cancel` | `destructive` | Cancel an OutboundPayment. |
| `treasury.outboundPayments.create` | `stripe.api.treasury.outboundPayments.create` | `destructive` | Create an OutboundPayment. Creates an OutboundPayment. |
| `treasury.outboundPayments.get` | `stripe.api.treasury.outboundPayments.get` | `read` | Retrieve an OutboundPayment. Retrieves the details of an existing OutboundPayment by passing the unique OutboundPayment ID from either the OutboundPayment creation request or OutboundPayment list. |
| `treasury.outboundPayments.list` | `stripe.api.treasury.outboundPayments.list` | `read` | List all OutboundPayments. Returns a list of OutboundPayments sent from the specified FinancialAccount. |
| `treasury.outboundTransfers.cancel` | `stripe.api.treasury.outboundTransfers.cancel` | `destructive` | Cancel an OutboundTransfer. An OutboundTransfer can be canceled if the funds have not yet been paid out. |
| `treasury.outboundTransfers.create` | `stripe.api.treasury.outboundTransfers.create` | `destructive` | Create an OutboundTransfer. Creates an OutboundTransfer. |
| `treasury.outboundTransfers.get` | `stripe.api.treasury.outboundTransfers.get` | `read` | Retrieve an OutboundTransfer. Retrieves the details of an existing OutboundTransfer by passing the unique OutboundTransfer ID from either the OutboundTransfer creation request or OutboundTransfer list. |
| `treasury.outboundTransfers.list` | `stripe.api.treasury.outboundTransfers.list` | `read` | List all OutboundTransfers. Returns a list of OutboundTransfers sent from the specified FinancialAccount. |
| `treasury.receivedCredits.get` | `stripe.api.treasury.receivedCredits.get` | `read` | Retrieve a ReceivedCredit. Retrieves the details of an existing ReceivedCredit by passing the unique ReceivedCredit ID from the ReceivedCredit list. |
| `treasury.receivedCredits.list` | `stripe.api.treasury.receivedCredits.list` | `read` | List all ReceivedCredits. Returns a list of ReceivedCredits. |
| `treasury.receivedDebits.get` | `stripe.api.treasury.receivedDebits.get` | `read` | Retrieve a ReceivedDebit. Retrieves the details of an existing ReceivedDebit by passing the unique ReceivedDebit ID from the ReceivedDebit list |
| `treasury.receivedDebits.list` | `stripe.api.treasury.receivedDebits.list` | `read` | List all ReceivedDebits. Returns a list of ReceivedDebits. |
| `treasury.transactionEntries.get` | `stripe.api.treasury.transactionEntries.get` | `read` | Retrieve a TransactionEntry. Retrieves a TransactionEntry object. |
| `treasury.transactionEntries.list` | `stripe.api.treasury.transactionEntries.list` | `read` | List all TransactionEntries. Retrieves a list of TransactionEntry objects. |
| `treasury.transactions.get` | `stripe.api.treasury.transactions.get` | `read` | Retrieve a Transaction. Retrieves the details of an existing Transaction. |
| `treasury.transactions.list` | `stripe.api.treasury.transactions.list` | `read` | List all Transactions. Retrieves a list of Transaction objects. |
| `webhookEndpoints.create` | `stripe.api.webhookEndpoints.create` | `write` | Create a webhook endpoint. A webhook endpoint must have a url and a list of enabled_events. You may optionally specify the Boolean connect parameter. If set to true, then a Connect webhook endpoint that notifies the specified url about events from all connected accounts is created; otherwise an account webhook endpoint that notifies the specified url only about events from your account is created. You can also create webhook endpoints in the webhooks settings section of... |
| `webhookEndpoints.delete` | `stripe.api.webhookEndpoints.delete` | `destructive` | Delete a webhook endpoint. You can also delete webhook endpoints via the webhook endpoint management page of the Stripe dashboard. |
| `webhookEndpoints.get` | `stripe.api.webhookEndpoints.get` | `read` | Retrieve a webhook endpoint. Retrieves the webhook endpoint with the given ID. |
| `webhookEndpoints.list` | `stripe.api.webhookEndpoints.list` | `read` | List all webhook endpoints. Returns a list of your webhook endpoints. |
| `webhookEndpoints.update` | `stripe.api.webhookEndpoints.update` | `write` | Update a webhook endpoint. Updates the webhook endpoint. You may edit the url, the list of enabled_events, and the status of your endpoint. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 11 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/stripe

## License

Apache-2.0
