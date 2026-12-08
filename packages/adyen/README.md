# @corsair-dev/adyen

Use Adyen Checkout and Management to manage payment flows, merchants, terminals, API credentials and webhook configurations.

## Install

```bash
pnpm add @corsair-dev/adyen
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `adyen.api.account.get` | `read` | Get API credential details. |
| `applePay.sessions.create` | `adyen.api.applePay.sessions.create` | `write` | Get an Apple Pay session. |
| `calculateTax.create` | `adyen.api.calculateTax.create` | `read` | Calculate the tax for a transaction. |
| `cardDetails.create` | `adyen.api.cardDetails.create` | `read` | Get the brands and other details of a card. |
| `companies.androidApps.create` | `adyen.api.companies.androidApps.create` | `write` | Upload Android App (POST /v3/companies/{companyId}/androidApps). |
| `companies.androidApps.get` | `adyen.api.companies.androidApps.get` | `read` | Get Android app (GET /v3/companies/{companyId}/androidApps/{id}). |
| `companies.androidApps.list` | `adyen.api.companies.androidApps.list` | `read` | Get a list of Android apps. |
| `companies.androidApps.update` | `adyen.api.companies.androidApps.update` | `write` | Reprocess Android App. |
| `companies.androidCertificates.create` | `adyen.api.companies.androidCertificates.create` | `write` | Upload Android certificate. |
| `companies.androidCertificates.list` | `adyen.api.companies.androidCertificates.list` | `read` | Get a list of Android certificates. |
| `companies.apiCredentials.create` | `adyen.api.companies.apiCredentials.create` | `destructive` | Create an API credential. |
| `companies.apiCredentials.generateApiKey` | `adyen.api.companies.apiCredentials.generateApiKey` | `destructive` | Generate new API key. |
| `companies.apiCredentials.get` | `adyen.api.companies.apiCredentials.get` | `read` | Get an API credential. |
| `companies.apiCredentials.list` | `adyen.api.companies.apiCredentials.list` | `read` | Get a list of API credentials. |
| `companies.apiCredentials.update` | `adyen.api.companies.apiCredentials.update` | `destructive` | Update an API credential. |
| `companies.apiCredentialsAllowedOrigins.create` | `adyen.api.companies.apiCredentialsAllowedOrigins.create` | `destructive` | Create an allowed origin. |
| `companies.apiCredentialsAllowedOrigins.delete` | `adyen.api.companies.apiCredentialsAllowedOrigins.delete` | `destructive` | Delete an allowed origin. |
| `companies.apiCredentialsAllowedOrigins.get` | `adyen.api.companies.apiCredentialsAllowedOrigins.get` | `read` | Get an allowed origin. |
| `companies.apiCredentialsAllowedOrigins.list` | `adyen.api.companies.apiCredentialsAllowedOrigins.list` | `read` | Get a list of allowed origins. |
| `companies.apiCredentialsGenerateClientKey.create` | `adyen.api.companies.apiCredentialsGenerateClientKey.create` | `destructive` | Generate new client key. |
| `companies.billingEntities.list` | `adyen.api.companies.billingEntities.list` | `read` | Get a list of billing entities. |
| `companies.campaignManagement.create` | `adyen.api.companies.campaignManagement.create` | `write` | Create a donation campaign. |
| `companies.campaignManagement.delete` | `adyen.api.companies.campaignManagement.delete` | `destructive` | Delete a donation campaign. |
| `companies.campaignManagement.update` | `adyen.api.companies.campaignManagement.update` | `write` | Update a donation campaign. |
| `companies.campaignManagementAccountHolders.get` | `adyen.api.companies.campaignManagementAccountHolders.get` | `read` | Get the donation campaigns for an account holder. |
| `companies.campaignManagementStatus.create` | `adyen.api.companies.campaignManagementStatus.create` | `write` | Activate or end a donation campaign. |
| `companies.clientCertificates.create` | `adyen.api.companies.clientCertificates.create` | `write` | Generate a client certificate. |
| `companies.clientCertificates.list` | `adyen.api.companies.clientCertificates.list` | `read` | Retrieve all valid client certificates for this company. |
| `companies.get` | `adyen.api.companies.get` | `read` | Get a company account. |
| `companies.list` | `adyen.api.companies.list` | `read` | Get a list of company accounts. |
| `companies.merchants.list` | `adyen.api.companies.merchants.list` | `read` | Get a list of merchant accounts. |
| `companies.nonprofits.create` | `adyen.api.companies.nonprofits.create` | `write` | Get a list of nonprofits. |
| `companies.shippingLocations.create` | `adyen.api.companies.shippingLocations.create` | `destructive` | Create a shipping location. |
| `companies.shippingLocations.list` | `adyen.api.companies.shippingLocations.list` | `read` | Get a list of shipping locations. |
| `companies.terminalActions.get` | `adyen.api.companies.terminalActions.get` | `read` | Get terminal action (GET /v3/companies/{companyId}/terminalActions/{actionId}). |
| `companies.terminalActions.list` | `adyen.api.companies.terminalActions.list` | `read` | Get a list of terminal actions. |
| `companies.terminalLogos.get` | `adyen.api.companies.terminalLogos.get` | `read` | Get the terminal logo. |
| `companies.terminalLogos.update` | `adyen.api.companies.terminalLogos.update` | `write` | Update the terminal logo. |
| `companies.terminalModels.list` | `adyen.api.companies.terminalModels.list` | `read` | Get a list of terminal models. |
| `companies.terminalOrders.create` | `adyen.api.companies.terminalOrders.create` | `destructive` | Create an order (POST /v3/companies/{companyId}/terminalOrders). |
| `companies.terminalOrders.get` | `adyen.api.companies.terminalOrders.get` | `read` | Get an order (GET /v3/companies/{companyId}/terminalOrders/{orderId}). |
| `companies.terminalOrders.list` | `adyen.api.companies.terminalOrders.list` | `read` | Get a list of orders. |
| `companies.terminalOrders.update` | `adyen.api.companies.terminalOrders.update` | `destructive` | Update an order (PATCH /v3/companies/{companyId}/terminalOrders/{orderId}). |
| `companies.terminalOrdersCancel.create` | `adyen.api.companies.terminalOrdersCancel.create` | `destructive` | Cancel an order (POST /v3/companies/{companyId}/terminalOrders/{orderId}/cancel). |
| `companies.terminalProducts.list` | `adyen.api.companies.terminalProducts.list` | `read` | Get a list of terminal products. |
| `companies.terminalSettings.get` | `adyen.api.companies.terminalSettings.get` | `destructive` | Get terminal settings. |
| `companies.terminalSettings.update` | `adyen.api.companies.terminalSettings.update` | `write` | Update terminal settings. |
| `companies.terminalThemes.create` | `adyen.api.companies.terminalThemes.create` | `write` | Create a terminal theme. |
| `companies.terminalThemes.delete` | `adyen.api.companies.terminalThemes.delete` | `destructive` | Delete a terminal theme. |
| `companies.terminalThemes.get` | `adyen.api.companies.terminalThemes.get` | `read` | Get a terminal theme. |
| `companies.terminalThemes.list` | `adyen.api.companies.terminalThemes.list` | `read` | List terminal themes. |
| `companies.terminalThemes.update` | `adyen.api.companies.terminalThemes.update` | `write` | Update the metadata of a terminal theme. |
| `companies.terminalThemesApply.create` | `adyen.api.companies.terminalThemesApply.create` | `write` | Apply a terminal theme. |
| `companies.terminalThemesAssets.create` | `adyen.api.companies.terminalThemesAssets.create` | `write` | Add an asset to a terminal theme. |
| `companies.terminalThemesAssets.delete` | `adyen.api.companies.terminalThemesAssets.delete` | `destructive` | Delete an asset from a terminal theme. |
| `companies.terminalThemesAssetsReplace.create` | `adyen.api.companies.terminalThemesAssetsReplace.create` | `write` | Replace a theme asset. |
| `companies.terminalThemesUnapply.create` | `adyen.api.companies.terminalThemesUnapply.create` | `write` | Unapply a terminal theme. |
| `companies.users.create` | `adyen.api.companies.users.create` | `destructive` | Create a new user (POST /v3/companies/{companyId}/users). |
| `companies.users.get` | `adyen.api.companies.users.get` | `read` | Get user details (GET /v3/companies/{companyId}/users/{userId}). |
| `companies.users.list` | `adyen.api.companies.users.list` | `read` | Get a list of users (GET /v3/companies/{companyId}/users). |
| `companies.users.update` | `adyen.api.companies.users.update` | `destructive` | Update user details (PATCH /v3/companies/{companyId}/users/{userId}). |
| `companies.webhooks.create` | `adyen.api.companies.webhooks.create` | `write` | Set up a webhook (POST /v3/companies/{companyId}/webhooks). |
| `companies.webhooks.delete` | `adyen.api.companies.webhooks.delete` | `destructive` | Remove a webhook (DELETE /v3/companies/{companyId}/webhooks/{webhookId}). |
| `companies.webhooks.generateHmac` | `adyen.api.companies.webhooks.generateHmac` | `destructive` | Generate an HMAC key. |
| `companies.webhooks.get` | `adyen.api.companies.webhooks.get` | `read` | Get a webhook (GET /v3/companies/{companyId}/webhooks/{webhookId}). |
| `companies.webhooks.list` | `adyen.api.companies.webhooks.list` | `read` | List all webhooks (GET /v3/companies/{companyId}/webhooks). |
| `companies.webhooks.test` | `adyen.api.companies.webhooks.test` | `destructive` | Test a webhook (POST /v3/companies/{companyId}/webhooks/{webhookId}/test). |
| `companies.webhooks.update` | `adyen.api.companies.webhooks.update` | `write` | Update a webhook (PATCH /v3/companies/{companyId}/webhooks/{webhookId}). |
| `donationCampaigns.create` | `adyen.api.donationCampaigns.create` | `read` | Get a list of donation campaigns. |
| `donations.create` | `adyen.api.donations.create` | `destructive` | Make a donation (POST /v72/donations). |
| `forward.create` | `adyen.api.forward.create` | `destructive` | Forward stored payment details. |
| `me.allowedOrigins.create` | `adyen.api.me.allowedOrigins.create` | `write` | Add allowed origin (POST /v3/me/allowedOrigins). |
| `me.allowedOrigins.delete` | `adyen.api.me.allowedOrigins.delete` | `destructive` | Remove allowed origin. |
| `me.allowedOrigins.get` | `adyen.api.me.allowedOrigins.get` | `read` | Get allowed origin details. |
| `me.allowedOrigins.list` | `adyen.api.me.allowedOrigins.list` | `read` | Get allowed origins (GET /v3/me/allowedOrigins). |
| `me.generateClientKey.create` | `adyen.api.me.generateClientKey.create` | `destructive` | Generate a client key. |
| `merchants.activate` | `adyen.api.merchants.activate` | `write` | Request to activate a merchant account. |
| `merchants.apiCredentials.create` | `adyen.api.merchants.apiCredentials.create` | `destructive` | Create an API credential. |
| `merchants.apiCredentials.generateApiKey` | `adyen.api.merchants.apiCredentials.generateApiKey` | `destructive` | Generate new API key. |
| `merchants.apiCredentials.get` | `adyen.api.merchants.apiCredentials.get` | `read` | Get an API credential. |
| `merchants.apiCredentials.list` | `adyen.api.merchants.apiCredentials.list` | `read` | Get a list of API credentials. |
| `merchants.apiCredentials.update` | `adyen.api.merchants.apiCredentials.update` | `destructive` | Update an API credential. |
| `merchants.apiCredentialsAllowedOrigins.create` | `adyen.api.merchants.apiCredentialsAllowedOrigins.create` | `destructive` | Create an allowed origin. |
| `merchants.apiCredentialsAllowedOrigins.delete` | `adyen.api.merchants.apiCredentialsAllowedOrigins.delete` | `destructive` | Delete an allowed origin. |
| `merchants.apiCredentialsAllowedOrigins.get` | `adyen.api.merchants.apiCredentialsAllowedOrigins.get` | `read` | Get an allowed origin. |
| `merchants.apiCredentialsAllowedOrigins.list` | `adyen.api.merchants.apiCredentialsAllowedOrigins.list` | `read` | Get a list of allowed origins. |
| `merchants.apiCredentialsGenerateClientKey.create` | `adyen.api.merchants.apiCredentialsGenerateClientKey.create` | `destructive` | Generate new client key. |
| `merchants.billingEntities.list` | `adyen.api.merchants.billingEntities.list` | `read` | Get a list of billing entities. |
| `merchants.create` | `adyen.api.merchants.create` | `write` | Create a merchant account. |
| `merchants.get` | `adyen.api.merchants.get` | `read` | Get a merchant account. |
| `merchants.list` | `adyen.api.merchants.list` | `read` | Get a list of merchant accounts. |
| `merchants.paymentMethodSettings.create` | `adyen.api.merchants.paymentMethodSettings.create` | `destructive` | Request a payment method. |
| `merchants.paymentMethodSettings.get` | `adyen.api.merchants.paymentMethodSettings.get` | `destructive` | Get payment method details. |
| `merchants.paymentMethodSettings.list` | `adyen.api.merchants.paymentMethodSettings.list` | `destructive` | Get all payment methods. |
| `merchants.paymentMethodSettings.update` | `adyen.api.merchants.paymentMethodSettings.update` | `destructive` | Update a payment method. |
| `merchants.paymentMethodSettingsAddApplePayDomains.create` | `adyen.api.merchants.paymentMethodSettingsAddApplePayDomains.create` | `write` | Add an Apple Pay domain. |
| `merchants.paymentMethodSettingsGetApplePayDomains.get` | `adyen.api.merchants.paymentMethodSettingsGetApplePayDomains.get` | `read` | Get Apple Pay domains. |
| `merchants.payoutSettings.create` | `adyen.api.merchants.payoutSettings.create` | `destructive` | Add a payout setting. |
| `merchants.payoutSettings.delete` | `adyen.api.merchants.payoutSettings.delete` | `destructive` | Delete a payout setting. |
| `merchants.payoutSettings.get` | `adyen.api.merchants.payoutSettings.get` | `read` | Get a payout setting. |
| `merchants.payoutSettings.list` | `adyen.api.merchants.payoutSettings.list` | `read` | Get a list of payout settings. |
| `merchants.payoutSettings.update` | `adyen.api.merchants.payoutSettings.update` | `destructive` | Update a payout setting. |
| `merchants.shippingLocations.create` | `adyen.api.merchants.shippingLocations.create` | `destructive` | Create a shipping location. |
| `merchants.shippingLocations.list` | `adyen.api.merchants.shippingLocations.list` | `read` | Get a list of shipping locations. |
| `merchants.splitConfigurations.addRule` | `adyen.api.merchants.splitConfigurations.addRule` | `write` | Create a rule (POST /v3/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}). |
| `merchants.splitConfigurations.create` | `adyen.api.merchants.splitConfigurations.create` | `write` | Create a split configuration profile. |
| `merchants.splitConfigurations.delete` | `adyen.api.merchants.splitConfigurations.delete` | `destructive` | Delete a split configuration profile. |
| `merchants.splitConfigurations.get` | `adyen.api.merchants.splitConfigurations.get` | `read` | Get a split configuration profile. |
| `merchants.splitConfigurations.list` | `adyen.api.merchants.splitConfigurations.list` | `read` | Get a list of split configuration profiles. |
| `merchants.splitConfigurations.update` | `adyen.api.merchants.splitConfigurations.update` | `write` | Update the description of the split configuration profile. |
| `merchants.splitConfigurationsRules.delete` | `adyen.api.merchants.splitConfigurationsRules.delete` | `destructive` | Delete a rule (DELETE /v3/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}/rules/{ruleId}). |
| `merchants.splitConfigurationsRules.update` | `adyen.api.merchants.splitConfigurationsRules.update` | `write` | Update the split conditions. |
| `merchants.splitConfigurationsRulesSplitLogic.update` | `adyen.api.merchants.splitConfigurationsRulesSplitLogic.update` | `write` | Update the split logic. |
| `merchants.stores.create` | `adyen.api.merchants.stores.create` | `write` | Create a store (POST /v3/merchants/{merchantId}/stores). |
| `merchants.stores.get` | `adyen.api.merchants.stores.get` | `read` | Get a store (GET /v3/merchants/{merchantId}/stores/{storeId}). |
| `merchants.stores.list` | `adyen.api.merchants.stores.list` | `read` | Get a list of stores. |
| `merchants.stores.update` | `adyen.api.merchants.stores.update` | `write` | Update a store (PATCH /v3/merchants/{merchantId}/stores/{storeId}). |
| `merchants.storesTerminalLogos.get` | `adyen.api.merchants.storesTerminalLogos.get` | `read` | Get the terminal logo. |
| `merchants.storesTerminalLogos.update` | `adyen.api.merchants.storesTerminalLogos.update` | `write` | Update the terminal logo. |
| `merchants.storesTerminalSettings.get` | `adyen.api.merchants.storesTerminalSettings.get` | `destructive` | Get terminal settings. |
| `merchants.storesTerminalSettings.update` | `adyen.api.merchants.storesTerminalSettings.update` | `write` | Update terminal settings. |
| `merchants.terminalLogos.get` | `adyen.api.merchants.terminalLogos.get` | `read` | Get the terminal logo. |
| `merchants.terminalLogos.update` | `adyen.api.merchants.terminalLogos.update` | `write` | Update the terminal logo. |
| `merchants.terminalModels.list` | `adyen.api.merchants.terminalModels.list` | `read` | Get a list of terminal models. |
| `merchants.terminalOrders.create` | `adyen.api.merchants.terminalOrders.create` | `destructive` | Create an order (POST /v3/merchants/{merchantId}/terminalOrders). |
| `merchants.terminalOrders.get` | `adyen.api.merchants.terminalOrders.get` | `read` | Get an order (GET /v3/merchants/{merchantId}/terminalOrders/{orderId}). |
| `merchants.terminalOrders.list` | `adyen.api.merchants.terminalOrders.list` | `read` | Get a list of orders. |
| `merchants.terminalOrders.update` | `adyen.api.merchants.terminalOrders.update` | `destructive` | Update an order (PATCH /v3/merchants/{merchantId}/terminalOrders/{orderId}). |
| `merchants.terminalOrdersCancel.create` | `adyen.api.merchants.terminalOrdersCancel.create` | `destructive` | Cancel an order (POST /v3/merchants/{merchantId}/terminalOrders/{orderId}/cancel). |
| `merchants.terminalProducts.list` | `adyen.api.merchants.terminalProducts.list` | `read` | Get a list of terminal products. |
| `merchants.terminalSettings.get` | `adyen.api.merchants.terminalSettings.get` | `destructive` | Get terminal settings. |
| `merchants.terminalSettings.update` | `adyen.api.merchants.terminalSettings.update` | `write` | Update terminal settings. |
| `merchants.terminalThemes.create` | `adyen.api.merchants.terminalThemes.create` | `write` | Create a terminal theme. |
| `merchants.terminalThemes.delete` | `adyen.api.merchants.terminalThemes.delete` | `destructive` | Delete a terminal theme. |
| `merchants.terminalThemes.get` | `adyen.api.merchants.terminalThemes.get` | `read` | Get a terminal theme. |
| `merchants.terminalThemes.list` | `adyen.api.merchants.terminalThemes.list` | `read` | List terminal themes. |
| `merchants.terminalThemes.update` | `adyen.api.merchants.terminalThemes.update` | `write` | Update the metadata of a terminal theme. |
| `merchants.terminalThemesApply.create` | `adyen.api.merchants.terminalThemesApply.create` | `write` | Apply a terminal theme. |
| `merchants.terminalThemesAssets.create` | `adyen.api.merchants.terminalThemesAssets.create` | `write` | Add an asset to a terminal theme. |
| `merchants.terminalThemesAssets.delete` | `adyen.api.merchants.terminalThemesAssets.delete` | `destructive` | Delete an asset from a terminal theme. |
| `merchants.terminalThemesAssetsReplace.create` | `adyen.api.merchants.terminalThemesAssetsReplace.create` | `write` | Replace a theme asset. |
| `merchants.terminalThemesUnapply.create` | `adyen.api.merchants.terminalThemesUnapply.create` | `write` | Unapply a terminal theme. |
| `merchants.users.create` | `adyen.api.merchants.users.create` | `destructive` | Create a new user (POST /v3/merchants/{merchantId}/users). |
| `merchants.users.get` | `adyen.api.merchants.users.get` | `read` | Get user details (GET /v3/merchants/{merchantId}/users/{userId}). |
| `merchants.users.list` | `adyen.api.merchants.users.list` | `read` | Get a list of users (GET /v3/merchants/{merchantId}/users). |
| `merchants.users.update` | `adyen.api.merchants.users.update` | `destructive` | Update a user (PATCH /v3/merchants/{merchantId}/users/{userId}). |
| `merchants.webhooks.create` | `adyen.api.merchants.webhooks.create` | `write` | Set up a webhook (POST /v3/merchants/{merchantId}/webhooks). |
| `merchants.webhooks.delete` | `adyen.api.merchants.webhooks.delete` | `destructive` | Remove a webhook (DELETE /v3/merchants/{merchantId}/webhooks/{webhookId}). |
| `merchants.webhooks.generateHmac` | `adyen.api.merchants.webhooks.generateHmac` | `destructive` | Generate an HMAC key. |
| `merchants.webhooks.get` | `adyen.api.merchants.webhooks.get` | `read` | Get a webhook (GET /v3/merchants/{merchantId}/webhooks/{webhookId}). |
| `merchants.webhooks.list` | `adyen.api.merchants.webhooks.list` | `read` | List all webhooks (GET /v3/merchants/{merchantId}/webhooks). |
| `merchants.webhooks.test` | `adyen.api.merchants.webhooks.test` | `destructive` | Test a webhook (POST /v3/merchants/{merchantId}/webhooks/{webhookId}/test). |
| `merchants.webhooks.update` | `adyen.api.merchants.webhooks.update` | `write` | Update a webhook (PATCH /v3/merchants/{merchantId}/webhooks/{webhookId}). |
| `orders.cancel.create` | `adyen.api.orders.cancel.create` | `destructive` | Cancel an order (POST /v72/orders/cancel). |
| `orders.create` | `adyen.api.orders.create` | `destructive` | Create an order (POST /v72/orders). |
| `paymentLinks.create` | `adyen.api.paymentLinks.create` | `write` | Create a payment link. |
| `paymentLinks.get` | `adyen.api.paymentLinks.get` | `read` | Get a payment link (GET /v72/paymentLinks/{linkId}). |
| `paymentLinks.update` | `adyen.api.paymentLinks.update` | `write` | Update the status of a payment link. |
| `paymentMethods.balance.create` | `adyen.api.paymentMethods.balance.create` | `read` | Get the balance of a gift card. |
| `paymentMethods.list` | `adyen.api.paymentMethods.list` | `read` | Get a list of available payment methods. |
| `payments.cancel` | `adyen.api.payments.cancel` | `destructive` | Cancel an authorised payment. |
| `payments.cancelByReference` | `adyen.api.payments.cancelByReference` | `destructive` | Cancel an authorised payment. |
| `payments.capture` | `adyen.api.payments.capture` | `destructive` | Capture an authorised payment. |
| `payments.create` | `adyen.api.payments.create` | `destructive` | Start a transaction (POST /v72/payments). |
| `payments.refund` | `adyen.api.payments.refund` | `destructive` | Refund a captured payment. |
| `payments.reverse` | `adyen.api.payments.reverse` | `destructive` | Refund or cancel a payment. |
| `payments.submitDetails` | `adyen.api.payments.submitDetails` | `destructive` | Submit details for a payment. |
| `payments.updateAmount` | `adyen.api.payments.updateAmount` | `destructive` | Update an authorised amount. |
| `paypal.updateOrder.create` | `adyen.api.paypal.updateOrder.create` | `write` | Updates the order for PayPal Express Checkout. |
| `sessions.create` | `adyen.api.sessions.create` | `write` | Create a payment session. |
| `sessions.get` | `adyen.api.sessions.get` | `read` | Get the result of a payment session. |
| `sessions.update` | `adyen.api.sessions.update` | `write` | Update a payment session. |
| `storedPaymentMethods.create` | `adyen.api.storedPaymentMethods.create` | `destructive` | Create a token to store payment details. |
| `storedPaymentMethods.delete` | `adyen.api.storedPaymentMethods.delete` | `destructive` | Delete a token for stored payment details. |
| `storedPaymentMethods.list` | `adyen.api.storedPaymentMethods.list` | `read` | Get tokens for stored payment details. |
| `stores.create` | `adyen.api.stores.create` | `write` | Create a store (POST /v3/stores). |
| `stores.get` | `adyen.api.stores.get` | `read` | Get a store (GET /v3/stores/{storeId}). |
| `stores.list` | `adyen.api.stores.list` | `read` | Get a list of stores. |
| `stores.terminalLogos.get` | `adyen.api.stores.terminalLogos.get` | `read` | Get the terminal logo. |
| `stores.terminalLogos.update` | `adyen.api.stores.terminalLogos.update` | `write` | Update the terminal logo. |
| `stores.terminalSettings.get` | `adyen.api.stores.terminalSettings.get` | `destructive` | Get terminal settings. |
| `stores.terminalSettings.update` | `adyen.api.stores.terminalSettings.update` | `write` | Update terminal settings. |
| `stores.terminalThemesApply.create` | `adyen.api.stores.terminalThemesApply.create` | `write` | Apply a terminal theme. |
| `stores.terminalThemesUnapply.create` | `adyen.api.stores.terminalThemesUnapply.create` | `write` | Unapply a terminal theme. |
| `stores.update` | `adyen.api.stores.update` | `write` | Update a store (PATCH /v3/stores/{storeId}). |
| `terminals.list` | `adyen.api.terminals.list` | `read` | Get a list of terminals. |
| `terminals.reassign.create` | `adyen.api.terminals.reassign.create` | `destructive` | Reassign a terminal (POST /v3/terminals/{terminalId}/reassign). |
| `terminals.scheduleActions.create` | `adyen.api.terminals.scheduleActions.create` | `write` | Create a terminal action. |
| `terminals.terminalLogos.get` | `adyen.api.terminals.terminalLogos.get` | `read` | Get the terminal logo. |
| `terminals.terminalLogos.update` | `adyen.api.terminals.terminalLogos.update` | `write` | Update the logo (PATCH /v3/terminals/{terminalId}/terminalLogos). |
| `terminals.terminalSettings.get` | `adyen.api.terminals.terminalSettings.get` | `destructive` | Get terminal settings. |
| `terminals.terminalSettings.update` | `adyen.api.terminals.terminalSettings.update` | `write` | Update terminal settings. |
| `terminals.terminalThemesApply.create` | `adyen.api.terminals.terminalThemesApply.create` | `write` | Apply a terminal theme. |
| `terminals.terminalThemesUnapply.create` | `adyen.api.terminals.terminalThemesUnapply.create` | `write` | Unapply a terminal theme. |
| `validateShopperId.create` | `adyen.api.validateShopperId.create` | `write` | Validates shopper Id. |
| `verifyShopperTaxIdentification.create` | `adyen.api.verifyShopperTaxIdentification.create` | `write` | Verify the shopper's tax identification. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/adyen

## License

Apache-2.0
