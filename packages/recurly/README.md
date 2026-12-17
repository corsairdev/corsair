# @corsair-dev/recurly

Recurly plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/recurly
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.createAccount` | `recurly.api.account.createAccount` | `destructive` | Create an account |
| `account.deactivateAccount` | `recurly.api.account.deactivateAccount` | `destructive` | Deactivate an account |
| `account.getAccount` | `recurly.api.account.getAccount` | `read` | Fetch an account |
| `account.getAccountBalance` | `recurly.api.account.getAccountBalance` | `read` | Fetch an account's balance and past due status |
| `account.listAccountExternalInvoices` | `recurly.api.account.listAccountExternalInvoices` | `read` | List the external invoices on an account |
| `account.listAccountExternalSubscriptions` | `recurly.api.account.listAccountExternalSubscriptions` | `read` | List an account's external subscriptions |
| `account.listAccounts` | `recurly.api.account.listAccounts` | `read` | List a site's accounts |
| `account.listChildAccounts` | `recurly.api.account.listChildAccounts` | `read` | List an account's child accounts |
| `account.listEntitlements` | `recurly.api.account.listEntitlements` | `read` | List entitlements granted to an account |
| `account.listInvoiceTemplateAccounts` | `recurly.api.account.listInvoiceTemplateAccounts` | `read` | List an invoice template's associated accounts |
| `account.reactivateAccount` | `recurly.api.account.reactivateAccount` | `destructive` | Reactivate an inactive account |
| `account.redactAccount` | `recurly.api.account.redactAccount` | `destructive` | Redact an account (GDPR Right to Erasure) |
| `account.updateAccount` | `recurly.api.account.updateAccount` | `write` | Update an account |
| `accountAcquisitionInfo.getAccountAcquisition` | `recurly.api.accountAcquisitionInfo.getAccountAcquisition` | `read` | Fetch an account's acquisition data |
| `accountAcquisitionInfo.listAccountAcquisition` | `recurly.api.accountAcquisitionInfo.listAccountAcquisition` | `read` | List a site's account acquisition data |
| `accountAcquisitionInfo.removeAccountAcquisition` | `recurly.api.accountAcquisitionInfo.removeAccountAcquisition` | `destructive` | Remove an account's acquisition data |
| `accountAcquisitionInfo.updateAccountAcquisition` | `recurly.api.accountAcquisitionInfo.updateAccountAcquisition` | `destructive` | Update an account's acquisition data |
| `accountNote.createAccountNote` | `recurly.api.accountNote.createAccountNote` | `write` | Create an account note |
| `accountNote.getAccountNote` | `recurly.api.accountNote.getAccountNote` | `read` | Fetch an account note |
| `accountNote.listAccountNotes` | `recurly.api.accountNote.listAccountNotes` | `read` | List an account's notes |
| `accountNote.removeAccountNote` | `recurly.api.accountNote.removeAccountNote` | `destructive` | Delete an account note |
| `addOn.createPlanAddOn` | `recurly.api.addOn.createPlanAddOn` | `destructive` | Create an add-on |
| `addOn.getAddOn` | `recurly.api.addOn.getAddOn` | `read` | Fetch an add-on |
| `addOn.getPlanAddOn` | `recurly.api.addOn.getPlanAddOn` | `read` | Fetch a plan's add-on |
| `addOn.listAddOns` | `recurly.api.addOn.listAddOns` | `read` | List a site's add-ons |
| `addOn.listPlanAddOns` | `recurly.api.addOn.listPlanAddOns` | `read` | List a plan's add-ons |
| `addOn.removePlanAddOn` | `recurly.api.addOn.removePlanAddOn` | `destructive` | Remove an add-on |
| `addOn.updatePlanAddOn` | `recurly.api.addOn.updatePlanAddOn` | `destructive` | Update an add-on |
| `automatedExports.getExportDates` | `recurly.api.automatedExports.getExportDates` | `read` | List the dates that have an available export to download. |
| `billingInfo.getBillingInfo` | `recurly.api.billingInfo.getBillingInfo` | `read` | Fetch an account's billing information |
| `billingInfo.removeBillingInfo` | `recurly.api.billingInfo.removeBillingInfo` | `destructive` | Remove an account's billing information |
| `billingInfo.updateBillingInfo` | `recurly.api.billingInfo.updateBillingInfo` | `destructive` | Set an account's billing information |
| `billingInfo.verifyBillingInfo` | `recurly.api.billingInfo.verifyBillingInfo` | `destructive` | Verify an account's credit card billing information |
| `billingInfos.createBillingInfo` | `recurly.api.billingInfos.createBillingInfo` | `destructive` | Add new billing information on an account |
| `billingInfos.getABillingInfo` | `recurly.api.billingInfos.getABillingInfo` | `read` | Fetch a billing info |
| `billingInfos.listBillingInfos` | `recurly.api.billingInfos.listBillingInfos` | `read` | Get the list of billing information associated with an account |
| `billingInfos.removeABillingInfo` | `recurly.api.billingInfos.removeABillingInfo` | `destructive` | Remove an account's billing information |
| `billingInfos.updateABillingInfo` | `recurly.api.billingInfos.updateABillingInfo` | `destructive` | Update an account's billing information |
| `billingInfos.verifyBillingInfos` | `recurly.api.billingInfos.verifyBillingInfos` | `destructive` | Verify a billing information's credit card |
| `businessEntities.getBusinessEntity` | `recurly.api.businessEntities.getBusinessEntity` | `read` | Fetch a business entity |
| `businessEntities.listBusinessEntities` | `recurly.api.businessEntities.listBusinessEntities` | `read` | List business entities |
| `coupon.createCoupon` | `recurly.api.coupon.createCoupon` | `write` | Create a new coupon |
| `coupon.deactivateCoupon` | `recurly.api.coupon.deactivateCoupon` | `destructive` | Expire a coupon |
| `coupon.getCoupon` | `recurly.api.coupon.getCoupon` | `read` | Fetch a coupon |
| `coupon.listCoupons` | `recurly.api.coupon.listCoupons` | `read` | List a site's coupons |
| `coupon.restoreCoupon` | `recurly.api.coupon.restoreCoupon` | `destructive` | Restore an inactive coupon |
| `coupon.updateCoupon` | `recurly.api.coupon.updateCoupon` | `destructive` | Update an active coupon |
| `couponRedemption.createCouponRedemption` | `recurly.api.couponRedemption.createCouponRedemption` | `destructive` | Generate an active coupon redemption on an account or subscription |
| `couponRedemption.getCouponRedemption` | `recurly.api.couponRedemption.getCouponRedemption` | `read` | Show the coupon redemption |
| `couponRedemption.getSubscriptionCouponRedemption` | `recurly.api.couponRedemption.getSubscriptionCouponRedemption` | `read` | Show the coupon redemption for a subscription |
| `couponRedemption.listAccountCouponRedemptions` | `recurly.api.couponRedemption.listAccountCouponRedemptions` | `read` | List the coupon redemptions for an account |
| `couponRedemption.listActiveCouponRedemptions` | `recurly.api.couponRedemption.listActiveCouponRedemptions` | `read` | List the coupon redemptions that are active on an account |
| `couponRedemption.listInvoiceCouponRedemptions` | `recurly.api.couponRedemption.listInvoiceCouponRedemptions` | `read` | List the coupon redemptions applied to an invoice |
| `couponRedemption.listSubscriptionCouponRedemptions` | `recurly.api.couponRedemption.listSubscriptionCouponRedemptions` | `read` | List the coupon redemptions for a subscription |
| `couponRedemption.removeCouponRedemption` | `recurly.api.couponRedemption.removeCouponRedemption` | `destructive` | Delete the active coupon redemption from an account |
| `couponRedemption.removeCouponRedemptionById` | `recurly.api.couponRedemption.removeCouponRedemptionById` | `destructive` | Delete the coupon redemption |
| `couponRedemption.removeSubscriptionCouponRedemption` | `recurly.api.couponRedemption.removeSubscriptionCouponRedemption` | `destructive` | Delete the coupon redemption from a subscription |
| `creditPayment.getCreditPayment` | `recurly.api.creditPayment.getCreditPayment` | `read` | Fetch a credit payment |
| `creditPayment.listAccountCreditPayments` | `recurly.api.creditPayment.listAccountCreditPayments` | `read` | List an account's credit payments |
| `creditPayment.listCreditPayments` | `recurly.api.creditPayment.listCreditPayments` | `read` | List a site's credit payments |
| `customFieldDefinition.getCustomFieldDefinition` | `recurly.api.customFieldDefinition.getCustomFieldDefinition` | `read` | Fetch an custom field definition |
| `customFieldDefinition.listCustomFieldDefinitions` | `recurly.api.customFieldDefinition.listCustomFieldDefinitions` | `read` | List a site's custom field definitions |
| `dunningCampaigns.createDunningCampaign` | `recurly.api.dunningCampaigns.createDunningCampaign` | `destructive` | Create a new dunning campaign |
| `dunningCampaigns.deactivateDunningCampaign` | `recurly.api.dunningCampaigns.deactivateDunningCampaign` | `destructive` | Deactivate a dunning campaign |
| `dunningCampaigns.getDunningCampaign` | `recurly.api.dunningCampaigns.getDunningCampaign` | `read` | Fetch a dunning campaign |
| `dunningCampaigns.listDunningCampaignEmailTemplates` | `recurly.api.dunningCampaigns.listDunningCampaignEmailTemplates` | `read` | List the custom email templates assignable to a dunning campaign interval |
| `dunningCampaigns.listDunningCampaigns` | `recurly.api.dunningCampaigns.listDunningCampaigns` | `read` | List the dunning campaigns for a site |
| `dunningCampaigns.putDunningCampaignBulkUpdate` | `recurly.api.dunningCampaigns.putDunningCampaignBulkUpdate` | `destructive` | Assign a dunning campaign to multiple plans |
| `dunningCampaigns.updateDunningCampaign` | `recurly.api.dunningCampaigns.updateDunningCampaign` | `destructive` | Update a dunning campaign |
| `externalAccount.createAccountExternalAccount` | `recurly.api.externalAccount.createAccountExternalAccount` | `destructive` | Create an external account |
| `externalAccount.deleteAccountExternalAccount` | `recurly.api.externalAccount.deleteAccountExternalAccount` | `destructive` | Delete an external account for an account |
| `externalAccount.getAccountExternalAccount` | `recurly.api.externalAccount.getAccountExternalAccount` | `read` | Get an external account for an account |
| `externalAccount.listAccountExternalAccount` | `recurly.api.externalAccount.listAccountExternalAccount` | `read` | List external accounts for an account |
| `externalAccount.updateAccountExternalAccount` | `recurly.api.externalAccount.updateAccountExternalAccount` | `destructive` | Update an external account |
| `externalInvoice.createExternalInvoice` | `recurly.api.externalInvoice.createExternalInvoice` | `destructive` | Create an external invoice |
| `externalInvoice.listExternalInvoices` | `recurly.api.externalInvoice.listExternalInvoices` | `read` | List the external invoices on a site |
| `externalInvoice.showExternalInvoice` | `recurly.api.externalInvoice.showExternalInvoice` | `read` | Fetch an external invoice |
| `externalPaymentPhase.getExternalSubscriptionExternalPaymentPhase` | `recurly.api.externalPaymentPhase.getExternalSubscriptionExternalPaymentPhase` | `read` | Fetch an external payment phase |
| `externalProduct.createExternalProduct` | `recurly.api.externalProduct.createExternalProduct` | `write` | Create an external product |
| `externalProduct.deactivateExternalProducts` | `recurly.api.externalProduct.deactivateExternalProducts` | `destructive` | Deactivate an external product |
| `externalProduct.getExternalProduct` | `recurly.api.externalProduct.getExternalProduct` | `read` | Fetch an external product |
| `externalProduct.listExternalProducts` | `recurly.api.externalProduct.listExternalProducts` | `read` | List a site's external products |
| `externalProduct.updateExternalProduct` | `recurly.api.externalProduct.updateExternalProduct` | `destructive` | Update an external product |
| `externalProductReference.createExternalProductExternalProductReference` | `recurly.api.externalProductReference.createExternalProductExternalProductReference` | `destructive` | Create an external product reference on an external product |
| `externalProductReference.deactivateExternalProductExternalProductReference` | `recurly.api.externalProductReference.deactivateExternalProductExternalProductReference` | `destructive` | Deactivate an external product reference |
| `externalProductReference.getExternalProductExternalProductReference` | `recurly.api.externalProductReference.getExternalProductExternalProductReference` | `read` | Fetch an external product reference |
| `externalProductReference.listExternalProductExternalProductReferences` | `recurly.api.externalProductReference.listExternalProductExternalProductReferences` | `read` | List the external product references for an external product |
| `externalSubscription.createExternalSubscription` | `recurly.api.externalSubscription.createExternalSubscription` | `destructive` | Create an external subscription |
| `externalSubscription.getExternalSubscription` | `recurly.api.externalSubscription.getExternalSubscription` | `read` | Fetch an external subscription |
| `externalSubscription.listExternalSubscriptionExternalInvoices` | `recurly.api.externalSubscription.listExternalSubscriptionExternalInvoices` | `read` | List the external invoices on an external subscription |
| `externalSubscription.listExternalSubscriptionExternalPaymentPhases` | `recurly.api.externalSubscription.listExternalSubscriptionExternalPaymentPhases` | `read` | List the external payment phases on an external subscription |
| `externalSubscription.listExternalSubscriptions` | `recurly.api.externalSubscription.listExternalSubscriptions` | `read` | List the external subscriptions on a site |
| `externalSubscription.putExternalSubscription` | `recurly.api.externalSubscription.putExternalSubscription` | `destructive` | Update an external subscription |
| `generalLedgerAccount.createGeneralLedgerAccount` | `recurly.api.generalLedgerAccount.createGeneralLedgerAccount` | `destructive` | Create a new general ledger account |
| `generalLedgerAccount.getGeneralLedgerAccount` | `recurly.api.generalLedgerAccount.getGeneralLedgerAccount` | `read` | Fetch a general ledger account |
| `generalLedgerAccount.listGeneralLedgerAccounts` | `recurly.api.generalLedgerAccount.listGeneralLedgerAccounts` | `read` | List a site's general ledger accounts |
| `generalLedgerAccount.updateGeneralLedgerAccount` | `recurly.api.generalLedgerAccount.updateGeneralLedgerAccount` | `destructive` | Update a general ledger account |
| `giftCards.createGiftCard` | `recurly.api.giftCards.createGiftCard` | `destructive` | Create gift card |
| `giftCards.getGiftCard` | `recurly.api.giftCards.getGiftCard` | `read` | Fetch a gift card |
| `giftCards.listGiftCards` | `recurly.api.giftCards.listGiftCards` | `read` | List gift cards |
| `giftCards.previewGiftCard` | `recurly.api.giftCards.previewGiftCard` | `read` | Preview gift card |
| `giftCards.redeemGiftCard` | `recurly.api.giftCards.redeemGiftCard` | `destructive` | Redeem gift card |
| `invoice.applyCreditBalance` | `recurly.api.invoice.applyCreditBalance` | `destructive` | Apply available credit to a pending or past due charge invoice |
| `invoice.collectInvoice` | `recurly.api.invoice.collectInvoice` | `destructive` | Collect a pending or past due, automatic invoice |
| `invoice.createInvoice` | `recurly.api.invoice.createInvoice` | `destructive` | Create an invoice for pending line items |
| `invoice.getInvoice` | `recurly.api.invoice.getInvoice` | `read` | Fetch an invoice |
| `invoice.listAccountInvoices` | `recurly.api.invoice.listAccountInvoices` | `read` | List an account's invoices |
| `invoice.listBusinessEntityInvoices` | `recurly.api.invoice.listBusinessEntityInvoices` | `read` | List a business entity's invoices |
| `invoice.listInvoices` | `recurly.api.invoice.listInvoices` | `read` | List a site's invoices |
| `invoice.listRelatedInvoices` | `recurly.api.invoice.listRelatedInvoices` | `read` | List an invoice's related credit or charge invoices |
| `invoice.listSubscriptionInvoices` | `recurly.api.invoice.listSubscriptionInvoices` | `read` | List a subscription's invoices |
| `invoice.markInvoiceFailed` | `recurly.api.invoice.markInvoiceFailed` | `destructive` | Mark an open invoice as failed |
| `invoice.markInvoiceSuccessful` | `recurly.api.invoice.markInvoiceSuccessful` | `destructive` | Mark an open invoice as successful |
| `invoice.previewInvoice` | `recurly.api.invoice.previewInvoice` | `read` | Preview new invoice for pending line items |
| `invoice.recordExternalTransaction` | `recurly.api.invoice.recordExternalTransaction` | `destructive` | Record an external payment for a manual invoices. |
| `invoice.refundInvoice` | `recurly.api.invoice.refundInvoice` | `destructive` | Refund an invoice |
| `invoice.reopenInvoice` | `recurly.api.invoice.reopenInvoice` | `destructive` | Reopen a closed, manual invoice |
| `invoice.updateInvoice` | `recurly.api.invoice.updateInvoice` | `destructive` | Update an invoice |
| `invoice.voidInvoice` | `recurly.api.invoice.voidInvoice` | `destructive` | Void a credit invoice. |
| `invoiceTemplates.getInvoiceTemplate` | `recurly.api.invoiceTemplates.getInvoiceTemplate` | `read` | Fetch an invoice template |
| `invoiceTemplates.listInvoiceTemplates` | `recurly.api.invoiceTemplates.listInvoiceTemplates` | `read` | Show the invoice templates for a site |
| `item.createItem` | `recurly.api.item.createItem` | `write` | Create a new item |
| `item.deactivateItem` | `recurly.api.item.deactivateItem` | `destructive` | Deactivate an item |
| `item.getItem` | `recurly.api.item.getItem` | `read` | Fetch an item |
| `item.listItems` | `recurly.api.item.listItems` | `read` | List a site's items |
| `item.reactivateItem` | `recurly.api.item.reactivateItem` | `destructive` | Reactivate an inactive item |
| `item.updateItem` | `recurly.api.item.updateItem` | `destructive` | Update an active item |
| `lineItem.createLineItem` | `recurly.api.lineItem.createLineItem` | `destructive` | Create a new line item for the account |
| `lineItem.getLineItem` | `recurly.api.lineItem.getLineItem` | `read` | Fetch a line item |
| `lineItem.listAccountLineItems` | `recurly.api.lineItem.listAccountLineItems` | `read` | List an account's line items |
| `lineItem.listInvoiceLineItems` | `recurly.api.lineItem.listInvoiceLineItems` | `read` | List an invoice's line items |
| `lineItem.listLineItems` | `recurly.api.lineItem.listLineItems` | `read` | List a site's line items |
| `lineItem.listSubscriptionLineItems` | `recurly.api.lineItem.listSubscriptionLineItems` | `read` | List a subscription's line items |
| `lineItem.removeLineItem` | `recurly.api.lineItem.removeLineItem` | `destructive` | Delete an uninvoiced line item |
| `measuredUnit.createMeasuredUnit` | `recurly.api.measuredUnit.createMeasuredUnit` | `write` | Create a new measured unit |
| `measuredUnit.getMeasuredUnit` | `recurly.api.measuredUnit.getMeasuredUnit` | `read` | Fetch a measured unit |
| `measuredUnit.listMeasuredUnit` | `recurly.api.measuredUnit.listMeasuredUnit` | `read` | List a site's measured units |
| `measuredUnit.removeMeasuredUnit` | `recurly.api.measuredUnit.removeMeasuredUnit` | `destructive` | Remove a measured unit |
| `measuredUnit.updateMeasuredUnit` | `recurly.api.measuredUnit.updateMeasuredUnit` | `destructive` | Update a measured unit |
| `performanceObligations.getPerformanceObligation` | `recurly.api.performanceObligations.getPerformanceObligation` | `read` | Get a single Performance Obligation. |
| `performanceObligations.getPerformanceObligations` | `recurly.api.performanceObligations.getPerformanceObligations` | `read` | Get a site's Performance Obligations |
| `plan.createPlan` | `recurly.api.plan.createPlan` | `write` | Create a plan |
| `plan.getPlan` | `recurly.api.plan.getPlan` | `read` | Fetch a plan |
| `plan.listPlans` | `recurly.api.plan.listPlans` | `read` | List a site's plans |
| `plan.removePlan` | `recurly.api.plan.removePlan` | `destructive` | Remove a plan |
| `plan.updatePlan` | `recurly.api.plan.updatePlan` | `destructive` | Update a plan |
| `priceSegment.getPriceSegment` | `recurly.api.priceSegment.getPriceSegment` | `read` | Fetch a price segment |
| `priceSegment.listPriceSegments` | `recurly.api.priceSegment.listPriceSegments` | `read` | List a site's price segments |
| `purchase.cancelPurchase` | `recurly.api.purchase.cancelPurchase` | `destructive` | Cancel Purchase |
| `purchase.createAuthorizePurchase` | `recurly.api.purchase.createAuthorizePurchase` | `destructive` | Authorize a purchase |
| `purchase.createCapturePurchase` | `recurly.api.purchase.createCapturePurchase` | `destructive` | Capture a purchase |
| `purchase.createPendingPurchase` | `recurly.api.purchase.createPendingPurchase` | `destructive` | Create a pending purchase |
| `purchase.createPurchase` | `recurly.api.purchase.createPurchase` | `destructive` | Create a new purchase |
| `purchase.previewPurchase` | `recurly.api.purchase.previewPurchase` | `read` | Preview a new purchase |
| `revenueRecovery.createInvoiceRetry` | `recurly.api.revenueRecovery.createInvoiceRetry` | `destructive` | Create an invoice for revenue recovery |
| `shippingAddress.createShippingAddress` | `recurly.api.shippingAddress.createShippingAddress` | `write` | Create a new shipping address for the account |
| `shippingAddress.getShippingAddress` | `recurly.api.shippingAddress.getShippingAddress` | `read` | Fetch an account's shipping address |
| `shippingAddress.listShippingAddresses` | `recurly.api.shippingAddress.listShippingAddresses` | `read` | Fetch a list of an account's shipping addresses |
| `shippingAddress.removeShippingAddress` | `recurly.api.shippingAddress.removeShippingAddress` | `destructive` | Remove an account's shipping address |
| `shippingAddress.updateShippingAddress` | `recurly.api.shippingAddress.updateShippingAddress` | `write` | Update an account's shipping address |
| `shippingMethod.createShippingMethod` | `recurly.api.shippingMethod.createShippingMethod` | `write` | Create a new shipping method |
| `shippingMethod.deactivateShippingMethod` | `recurly.api.shippingMethod.deactivateShippingMethod` | `destructive` | Deactivate a shipping method |
| `shippingMethod.getShippingMethod` | `recurly.api.shippingMethod.getShippingMethod` | `read` | Fetch a shipping method |
| `shippingMethod.listShippingMethods` | `recurly.api.shippingMethod.listShippingMethods` | `read` | List a site's shipping methods |
| `shippingMethod.updateShippingMethod` | `recurly.api.shippingMethod.updateShippingMethod` | `destructive` | Update an active Shipping Method |
| `site.getSite` | `recurly.api.site.getSite` | `read` | Fetch a site |
| `site.listSites` | `recurly.api.site.listSites` | `read` | List sites |
| `subscription.cancelSubscription` | `recurly.api.subscription.cancelSubscription` | `destructive` | Cancel a subscription |
| `subscription.convertTrial` | `recurly.api.subscription.convertTrial` | `destructive` | Convert trial subscription |
| `subscription.createSubscription` | `recurly.api.subscription.createSubscription` | `destructive` | Create a new subscription |
| `subscription.getPreviewRenewal` | `recurly.api.subscription.getPreviewRenewal` | `read` | Fetch a preview of a subscription's renewal invoice(s) |
| `subscription.getSubscription` | `recurly.api.subscription.getSubscription` | `read` | Fetch a subscription |
| `subscription.listAccountSubscriptions` | `recurly.api.subscription.listAccountSubscriptions` | `read` | List an account's subscriptions |
| `subscription.listSubscriptions` | `recurly.api.subscription.listSubscriptions` | `read` | List a site's subscriptions |
| `subscription.pauseSubscription` | `recurly.api.subscription.pauseSubscription` | `destructive` | Pause subscription |
| `subscription.reactivateSubscription` | `recurly.api.subscription.reactivateSubscription` | `destructive` | Reactivate a canceled subscription |
| `subscription.resumeSubscription` | `recurly.api.subscription.resumeSubscription` | `destructive` | Resume subscription |
| `subscription.terminateSubscription` | `recurly.api.subscription.terminateSubscription` | `destructive` | Terminate a subscription |
| `subscription.updateSubscription` | `recurly.api.subscription.updateSubscription` | `destructive` | Update a subscription |
| `subscriptionChange.createSubscriptionChange` | `recurly.api.subscriptionChange.createSubscriptionChange` | `destructive` | Create a new subscription change |
| `subscriptionChange.getSubscriptionChange` | `recurly.api.subscriptionChange.getSubscriptionChange` | `read` | Fetch a subscription's pending change |
| `subscriptionChange.previewSubscriptionChange` | `recurly.api.subscriptionChange.previewSubscriptionChange` | `read` | Preview a new subscription change |
| `subscriptionChange.removeSubscriptionChange` | `recurly.api.subscriptionChange.removeSubscriptionChange` | `destructive` | Delete the pending subscription change |
| `transaction.getTransaction` | `recurly.api.transaction.getTransaction` | `read` | Fetch a transaction |
| `transaction.listAccountTransactions` | `recurly.api.transaction.listAccountTransactions` | `read` | List an account's transactions |
| `transaction.listTransactions` | `recurly.api.transaction.listTransactions` | `read` | List a site's transactions |
| `uniqueCouponCode.deactivateUniqueCouponCode` | `recurly.api.uniqueCouponCode.deactivateUniqueCouponCode` | `destructive` | Deactivate a unique coupon code |
| `uniqueCouponCode.generateUniqueCouponCodes` | `recurly.api.uniqueCouponCode.generateUniqueCouponCodes` | `destructive` | Generate unique coupon codes |
| `uniqueCouponCode.generateUniqueCouponCodesSync` | `recurly.api.uniqueCouponCode.generateUniqueCouponCodesSync` | `destructive` | Generate unique coupon codes synchronously |
| `uniqueCouponCode.getUniqueCouponCode` | `recurly.api.uniqueCouponCode.getUniqueCouponCode` | `read` | Fetch a unique coupon code |
| `uniqueCouponCode.listUniqueCouponCodes` | `recurly.api.uniqueCouponCode.listUniqueCouponCodes` | `read` | List unique coupon codes associated with a bulk coupon |
| `uniqueCouponCode.reactivateUniqueCouponCode` | `recurly.api.uniqueCouponCode.reactivateUniqueCouponCode` | `destructive` | Restore a unique coupon code |
| `usage.createUsage` | `recurly.api.usage.createUsage` | `destructive` | Log a usage record on this subscription add-on |
| `usage.getUsage` | `recurly.api.usage.getUsage` | `read` | Get a usage record |
| `usage.listUsage` | `recurly.api.usage.listUsage` | `read` | List a subscription add-on's usage records |
| `usage.removeUsage` | `recurly.api.usage.removeUsage` | `destructive` | Delete a usage record. |
| `usage.updateUsage` | `recurly.api.usage.updateUsage` | `destructive` | Update a usage record |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/recurly

## License

Apache-2.0
