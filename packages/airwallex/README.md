# @corsair-dev/airwallex

Airwallex plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/airwallex
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accountCapability.apply` | `airwallex.api.accountCapability.apply` | `destructive` | Apply for Account Capabilities |
| `accountCapability.enable` | `airwallex.api.accountCapability.enable` | `destructive` | Enable an Account Capability |
| `accountCapability.listFundingLimits` | `airwallex.api.accountCapability.listFundingLimits` | `read` | List all Funding Limits |
| `accountCapability.retrieveAccountCapability` | `airwallex.api.accountCapability.retrieveAccountCapability` | `read` | Retrieve an Account Capability |
| `accountingFields.createAccountingField` | `airwallex.api.accountingFields.createAccountingField` | `write` | Create an Accounting Field |
| `accountingFields.listAccountingFields` | `airwallex.api.accountingFields.listAccountingFields` | `read` | List all Accounting Fields |
| `accountingFields.retrieveAccountingField` | `airwallex.api.accountingFields.retrieveAccountingField` | `read` | Retrieve an Accounting Field |
| `accountingFields.updateAccountingField` | `airwallex.api.accountingFields.updateAccountingField` | `destructive` | Update an Accounting Field |
| `accountingFieldValues.createAccountingFieldValue` | `airwallex.api.accountingFieldValues.createAccountingFieldValue` | `write` | Create an Accounting Field Value |
| `accountingFieldValues.listAccountingFieldValues` | `airwallex.api.accountingFieldValues.listAccountingFieldValues` | `read` | List all Accounting Field Values |
| `accountingFieldValues.retrieveAccountingFieldValue` | `airwallex.api.accountingFieldValues.retrieveAccountingFieldValue` | `read` | Retrieve an Accounting Field Value |
| `accountingFieldValues.updateAccountingFieldValue` | `airwallex.api.accountingFieldValues.updateAccountingFieldValue` | `write` | Update an Accounting Field Value |
| `accounts.accountsSubmit` | `airwallex.api.accounts.accountsSubmit` | `destructive` | Submit an Account for Activation |
| `accounts.accountsSuspend` | `airwallex.api.accounts.accountsSuspend` | `destructive` | Suspend an Account |
| `accounts.agreeTermsAndConditions` | `airwallex.api.accounts.agreeTermsAndConditions` | `destructive` | Agree To Terms and Conditions |
| `accounts.createAccount` | `airwallex.api.accounts.createAccount` | `destructive` | Create an Account |
| `accounts.createAmendment` | `airwallex.api.accounts.createAmendment` | `destructive` | Create an Account Amendment |
| `accounts.detail` | `airwallex.api.accounts.detail` | `read` | Retrieve Account Details |
| `accounts.listAccounts` | `airwallex.api.accounts.listAccounts` | `read` | List all Connected Accounts |
| `accounts.reactivate` | `airwallex.api.accounts.reactivate` | `destructive` | Reactivate an Account |
| `accounts.retrieveAccount` | `airwallex.api.accounts.retrieveAccount` | `read` | Retrieve an Account |
| `accounts.retrieveAmendment` | `airwallex.api.accounts.retrieveAmendment` | `read` | Retrieve an Account Amendment |
| `accounts.retrieveWalletInfo` | `airwallex.api.accounts.retrieveWalletInfo` | `read` | Retrieve Account Wallet Information |
| `accounts.updateAccount` | `airwallex.api.accounts.updateAccount` | `destructive` | Update a Connected Account |
| `activityLog.listSecurityAuditLogs` | `airwallex.api.activityLog.listSecurityAuditLogs` | `read` | Security Audit Logs |
| `autoPayments.createAutoPayment` | `airwallex.api.autoPayments.createAutoPayment` | `destructive` | Create an Auto Payment |
| `autoPayments.disableAutoPayments` | `airwallex.api.autoPayments.disableAutoPayments` | `destructive` | Disable an Auto Payment |
| `autoPayments.enableAutoPayments` | `airwallex.api.autoPayments.enableAutoPayments` | `destructive` | Enable an Auto Payment |
| `autoPayments.listAutoPayments` | `airwallex.api.autoPayments.listAutoPayments` | `read` | List all Auto Payments |
| `autoPayments.listTask` | `airwallex.api.autoPayments.listTask` | `read` | List all Auto Payment Tasks |
| `autoPayments.retrieveAutoPayment` | `airwallex.api.autoPayments.retrieveAutoPayment` | `read` | Retrieve an Auto Payment |
| `autoPayments.updateAutoPayment` | `airwallex.api.autoPayments.updateAutoPayment` | `destructive` | Update an Auto Payment |
| `balances.listCurrent` | `airwallex.api.balances.listCurrent` | `read` | List all Current Balances |
| `balances.listHistory` | `airwallex.api.balances.listHistory` | `read` | Retrieve the Balance History |
| `batchTransfers.addItems` | `airwallex.api.batchTransfers.addItems` | `destructive` | Add Items To a Batch |
| `batchTransfers.batchTransfersListItems` | `airwallex.api.batchTransfers.batchTransfersListItems` | `read` | List all Items Within a Batch |
| `batchTransfers.batchTransfersQuote` | `airwallex.api.batchTransfers.batchTransfersQuote` | `destructive` | Quote a Batch Transfer |
| `batchTransfers.batchTransfersSubmit` | `airwallex.api.batchTransfers.batchTransfersSubmit` | `destructive` | Submit a Batch Transfer |
| `batchTransfers.createBatchTransfer` | `airwallex.api.batchTransfers.createBatchTransfer` | `destructive` | Create a Batch Transfer |
| `batchTransfers.deleteBatchTransfer` | `airwallex.api.batchTransfers.deleteBatchTransfer` | `destructive` | Delete a Batch Transfer |
| `batchTransfers.deleteItems` | `airwallex.api.batchTransfers.deleteItems` | `destructive` | Delete Items Within a Batch |
| `batchTransfers.listBatchTransfers` | `airwallex.api.batchTransfers.listBatchTransfers` | `read` | List all Batch Transfers |
| `batchTransfers.retrieveBatchTransfer` | `airwallex.api.batchTransfers.retrieveBatchTransfer` | `read` | Retrieve a Batch Transfer |
| `beneficiaries.beneficiariesSchema` | `airwallex.api.beneficiaries.beneficiariesSchema` | `destructive` | Retrieve the Beneficiary Schema |
| `beneficiaries.beneficiariesValidate` | `airwallex.api.beneficiaries.beneficiariesValidate` | `destructive` | Validate a Beneficiary |
| `beneficiaries.createBeneficiary` | `airwallex.api.beneficiaries.createBeneficiary` | `write` | Create a Beneficiary |
| `beneficiaries.deleteBeneficiary` | `airwallex.api.beneficiaries.deleteBeneficiary` | `destructive` | Delete an Existing Beneficiary |
| `beneficiaries.generateApiSchemas` | `airwallex.api.beneficiaries.generateApiSchemas` | `destructive` | Retrieve the API Schema |
| `beneficiaries.generateFormSchemas` | `airwallex.api.beneficiaries.generateFormSchemas` | `destructive` | Retrieve the Form Schema |
| `beneficiaries.listBeneficiaries` | `airwallex.api.beneficiaries.listBeneficiaries` | `read` | List all Beneficiaries |
| `beneficiaries.listSupportedFinancialInstitutions` | `airwallex.api.beneficiaries.listSupportedFinancialInstitutions` | `read` | List all Supported Financial Institutions |
| `beneficiaries.retrieveBeneficiary` | `airwallex.api.beneficiaries.retrieveBeneficiary` | `read` | Retrieve a Beneficiary |
| `beneficiaries.updateBeneficiary` | `airwallex.api.beneficiaries.updateBeneficiary` | `write` | Update an Existing Beneficiary |
| `beneficiaries.verifyAccount` | `airwallex.api.beneficiaries.verifyAccount` | `destructive` | Verify a Beneficiary Account |
| `beneficiaryTaxProfiles.createBeneficiaryTaxProfile` | `airwallex.api.beneficiaryTaxProfiles.createBeneficiaryTaxProfile` | `destructive` | Create a Beneficiary Tax Profile |
| `beneficiaryTaxProfiles.createBeneficiaryTaxProfileAmendment` | `airwallex.api.beneficiaryTaxProfiles.createBeneficiaryTaxProfileAmendment` | `destructive` | Create a Beneficiary Tax Profile Amendment |
| `beneficiaryTaxProfiles.listBeneficiaryTaxProfiles` | `airwallex.api.beneficiaryTaxProfiles.listBeneficiaryTaxProfiles` | `read` | List all Beneficiary Tax Profiles |
| `beneficiaryTaxProfiles.listBeneficiaryTaxProfileVersions` | `airwallex.api.beneficiaryTaxProfiles.listBeneficiaryTaxProfileVersions` | `read` | List All Versions of a Beneficiary Tax Profile |
| `beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfile` | `airwallex.api.beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfile` | `read` | Retrieve a Beneficiary Tax Profile |
| `beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileAmendment` | `airwallex.api.beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileAmendment` | `read` | Retrieve a Beneficiary Tax Profile Amendment |
| `beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileVersion` | `airwallex.api.beneficiaryTaxProfiles.retrieveBeneficiaryTaxProfileVersion` | `read` | Retrieve a Beneficiary Tax Profile Version |
| `beneficiaryTaxStatements.listBeneficiaryTaxStatements` | `airwallex.api.beneficiaryTaxStatements.listBeneficiaryTaxStatements` | `read` | List all Beneficiary Tax Statements |
| `beneficiaryTaxStatements.retrieveBeneficiaryTaxStatement` | `airwallex.api.beneficiaryTaxStatements.retrieveBeneficiaryTaxStatement` | `read` | Retrieve a Beneficiary Tax Statement |
| `beneficiaryTaxStatements.submitTaxStatement` | `airwallex.api.beneficiaryTaxStatements.submitTaxStatement` | `destructive` | Submit a Beneficiary Tax Statement |
| `billingCheckouts.billingCheckoutsCancel` | `airwallex.api.billingCheckouts.billingCheckoutsCancel` | `destructive` | Cancel a Billing Checkout |
| `billingCheckouts.createBillingCheckout` | `airwallex.api.billingCheckouts.createBillingCheckout` | `destructive` | Create a Billing Checkout |
| `billingCheckouts.listBillingCheckouts` | `airwallex.api.billingCheckouts.listBillingCheckouts` | `read` | List all Billing Checkouts |
| `billingCheckouts.retrieveBillingCheckout` | `airwallex.api.billingCheckouts.retrieveBillingCheckout` | `read` | Retrieve a Billing Checkout |
| `billingCheckouts.updateBillingCheckout` | `airwallex.api.billingCheckouts.updateBillingCheckout` | `destructive` | Update a Billing Checkout |
| `billingCustomers.createBillingCustomer` | `airwallex.api.billingCustomers.createBillingCustomer` | `write` | Create a Billing Customer |
| `billingCustomers.listBillingCustomerBankTransferInstructions` | `airwallex.api.billingCustomers.listBillingCustomerBankTransferInstructions` | `read` | Retrieve Bank Transfer Instructions of a Billing Customer |
| `billingCustomers.listBillingCustomers` | `airwallex.api.billingCustomers.listBillingCustomers` | `read` | List all Billing Customers |
| `billingCustomers.retrieveBillingCustomer` | `airwallex.api.billingCustomers.retrieveBillingCustomer` | `read` | Retrieve a Billing Customer |
| `billingCustomers.updateBillingCustomer` | `airwallex.api.billingCustomers.updateBillingCustomer` | `destructive` | Update a Billing Customer |
| `billingTransactions.listBillingTransactions` | `airwallex.api.billingTransactions.listBillingTransactions` | `read` | List all Billing Transactions |
| `billingTransactions.retrieveBillingTransaction` | `airwallex.api.billingTransactions.retrieveBillingTransaction` | `read` | Retrieve a Billing Transaction |
| `bills.createBill` | `airwallex.api.bills.createBill` | `destructive` | Create a Bill |
| `bills.listBills` | `airwallex.api.bills.listBills` | `read` | List all Bills |
| `bills.markBillAsPaid` | `airwallex.api.bills.markBillAsPaid` | `destructive` | Mark Bill As Paid |
| `bills.retrieveBill` | `airwallex.api.bills.retrieveBill` | `read` | Retrieve a Bill |
| `bills.syncBills` | `airwallex.api.bills.syncBills` | `destructive` | Update Bill Sync Status |
| `borrower.createBorrower` | `airwallex.api.borrower.createBorrower` | `destructive` | Create a Borrower |
| `borrower.listBorrower` | `airwallex.api.borrower.listBorrower` | `read` | List all Borrowers for This Lender |
| `borrower.retrieveBorrower` | `airwallex.api.borrower.retrieveBorrower` | `read` | List all Borrower Details |
| `borrower.updateBorrower` | `airwallex.api.borrower.updateBorrower` | `destructive` | Update Borrower Settings |
| `businesses.listBusinesses` | `airwallex.api.businesses.listBusinesses` | `read` | List businesses |
| `businesses.retrieveBusiness` | `airwallex.api.businesses.retrieveBusiness` | `read` | Get business |
| `cardholders.createCardholder` | `airwallex.api.cardholders.createCardholder` | `destructive` | Create a Cardholder |
| `cardholders.deleteCardholder` | `airwallex.api.cardholders.deleteCardholder` | `destructive` | Delete a Cardholder |
| `cardholders.listCardholders` | `airwallex.api.cardholders.listCardholders` | `read` | List all Cardholders |
| `cardholders.retrieveCardholder` | `airwallex.api.cardholders.retrieveCardholder` | `read` | Retrieve the Cardholder Details |
| `cardholders.updateCardholder` | `airwallex.api.cardholders.updateCardholder` | `destructive` | Update a Cardholder |
| `cardProfiles.listCardProfiles` | `airwallex.api.cardProfiles.listCardProfiles` | `read` | List all Card Profiles |
| `cardProfiles.retrieveCardProfile` | `airwallex.api.cardProfiles.retrieveCardProfile` | `read` | Retrieve a Card Profile |
| `cards.createCard` | `airwallex.api.cards.createCard` | `destructive` | Create a Card |
| `cards.listCards` | `airwallex.api.cards.listCards` | `read` | List all Cards |
| `cards.listLimits` | `airwallex.api.cards.listLimits` | `read` | Retrieve Card Remaining Limits |
| `cards.retrieveCard` | `airwallex.api.cards.retrieveCard` | `read` | Retrieve a Card |
| `cards.updateCard` | `airwallex.api.cards.updateCard` | `destructive` | Update a Card |
| `cardTransactionEvents.listCardTransactionEvents` | `airwallex.api.cardTransactionEvents.listCardTransactionEvents` | `read` | List all Card Transaction Events |
| `cardTransactionEvents.retrieveCardTransactionEvent` | `airwallex.api.cardTransactionEvents.retrieveCardTransactionEvent` | `read` | Retrieve a Card Transaction Event |
| `cardTransactionLifecycles.listLifecycles` | `airwallex.api.cardTransactionLifecycles.listLifecycles` | `read` | List all Card Transaction Lifecycles |
| `cardTransactionLifecycles.retrieveLifecycles` | `airwallex.api.cardTransactionLifecycles.retrieveLifecycles` | `read` | Retrieve a Card Transaction Lifecycle |
| `cardTransactions.listCardTransactions` | `airwallex.api.cardTransactions.listCardTransactions` | `read` | List all Card Transactions |
| `cardTransactions.retrieveCardTransaction` | `airwallex.api.cardTransactions.retrieveCardTransaction` | `read` | Retrieve a Card Transaction |
| `charges.createCharge` | `airwallex.api.charges.createCharge` | `destructive` | Create a Charge |
| `charges.listCharges` | `airwallex.api.charges.listCharges` | `read` | List all Charges |
| `charges.retrieveCharge` | `airwallex.api.charges.retrieveCharge` | `read` | Retrieve a Charge |
| `config.applepayRegisteredDomainsAddItems` | `airwallex.api.config.applepayRegisteredDomainsAddItems` | `destructive` | Add Apple Pay Domains |
| `config.applepayRegisteredDomainsRemoveItems` | `airwallex.api.config.applepayRegisteredDomainsRemoveItems` | `destructive` | Remove Apple Pay Domains |
| `config.listApplepayRegisteredDomains` | `airwallex.api.config.listApplepayRegisteredDomains` | `read` | List all Apple Pay Domains |
| `config.listBanks` | `airwallex.api.config.listBanks` | `read` | List all Available Bank Names |
| `config.listConfig` | `airwallex.api.config.listConfig` | `read` | Retrieve the Issuing Config |
| `config.listConvertibleShopperCurrencies` | `airwallex.api.config.listConvertibleShopperCurrencies` | `read` | List all Convertible Shopper Currencies |
| `config.listPaymentMethodTypes` | `airwallex.api.config.listPaymentMethodTypes` | `read` | List all Available Payment Method Types |
| `config.retrieveReservePlan` | `airwallex.api.config.retrieveReservePlan` | `read` | Retrieve the Current Reserve Plan |
| `config.updateConfig` | `airwallex.api.config.updateConfig` | `destructive` | Update the Issuing Config |
| `connectedAccountTransfers.createConnectedAccountTransfer` | `airwallex.api.connectedAccountTransfers.createConnectedAccountTransfer` | `destructive` | Create a Connected Account Transfer |
| `connectedAccountTransfers.listConnectedAccountTransfers` | `airwallex.api.connectedAccountTransfers.listConnectedAccountTransfers` | `read` | List all Connected Account Transfers |
| `connectedAccountTransfers.retrieveConnectedAccountTransfer` | `airwallex.api.connectedAccountTransfers.retrieveConnectedAccountTransfer` | `read` | Retrieve a Connected Account Transfer |
| `connectedStores.listConnectedStores` | `airwallex.api.connectedStores.listConnectedStores` | `read` | List all Connected Stores |
| `connectedStores.retrieveConnectedStore` | `airwallex.api.connectedStores.retrieveConnectedStore` | `read` | Retrieve a Connected Store |
| `conversion.createConversion` | `airwallex.api.conversion.createConversion` | `destructive` | Create a Conversion |
| `conversion.listConversion` | `airwallex.api.conversion.listConversion` | `read` | List all Conversions |
| `conversion.retrieveConversion` | `airwallex.api.conversion.retrieveConversion` | `read` | Retrieve a Conversion |
| `conversionAmendments.conversionAmendmentsQuote` | `airwallex.api.conversionAmendments.conversionAmendmentsQuote` | `destructive` | Create an Amendment Quote |
| `conversionAmendments.createConversionAmendment` | `airwallex.api.conversionAmendments.createConversionAmendment` | `destructive` | Create an Amendment |
| `conversionAmendments.listConversionAmendments` | `airwallex.api.conversionAmendments.listConversionAmendments` | `read` | List all Amendments |
| `conversionAmendments.retrieveConversionAmendment` | `airwallex.api.conversionAmendments.retrieveConversionAmendment` | `read` | Retrieve an Amendment |
| `conversionQuotes.createConversionQuote` | `airwallex.api.conversionQuotes.createConversionQuote` | `destructive` | Create a Conversion Quote |
| `conversionQuotes.retrieveConversionQuote` | `airwallex.api.conversionQuotes.retrieveConversionQuote` | `read` | Retrieve a Conversion Quote |
| `coupons.createCoupon` | `airwallex.api.coupons.createCoupon` | `destructive` | Create a Coupon |
| `coupons.listCoupons` | `airwallex.api.coupons.listCoupons` | `read` | List all Coupons |
| `coupons.retrieveCoupon` | `airwallex.api.coupons.retrieveCoupon` | `read` | Retrieve a Coupon |
| `coupons.updateCoupon` | `airwallex.api.coupons.updateCoupon` | `destructive` | Update a Coupon |
| `creditBalances.retrieveCreditBalance` | `airwallex.api.creditBalances.retrieveCreditBalance` | `read` | Retrieve a Credit Balance |
| `creditGrants.createCreditGrant` | `airwallex.api.creditGrants.createCreditGrant` | `destructive` | Create a Promotional Credit Grant |
| `creditGrants.creditGrantsCancel` | `airwallex.api.creditGrants.creditGrantsCancel` | `destructive` | Cancel a Credit Grant |
| `creditGrants.listCreditGrants` | `airwallex.api.creditGrants.listCreditGrants` | `read` | List all Credit Grants |
| `creditGrants.retrieveCreditGrant` | `airwallex.api.creditGrants.retrieveCreditGrant` | `read` | Retrieve a Credit Grant |
| `creditNotes.createCreditNote` | `airwallex.api.creditNotes.createCreditNote` | `destructive` | Create a Credit Note |
| `creditNotes.creditNotesAddLineItems` | `airwallex.api.creditNotes.creditNotesAddLineItems` | `destructive` | Create Credit Note Line Items and Add Them to a Credit Note |
| `creditNotes.creditNotesDeleteLineItems` | `airwallex.api.creditNotes.creditNotesDeleteLineItems` | `destructive` | Delete Credit Note Line Items From a Credit Note |
| `creditNotes.creditNotesFinalize` | `airwallex.api.creditNotes.creditNotesFinalize` | `destructive` | Finalize a Credit Note |
| `creditNotes.creditNotesListLineItems` | `airwallex.api.creditNotes.creditNotesListLineItems` | `read` | List all Credit Note Line Items |
| `creditNotes.creditNotesPreview` | `airwallex.api.creditNotes.creditNotesPreview` | `destructive` | Preview a Credit Note |
| `creditNotes.creditNotesRetrieveLineItem` | `airwallex.api.creditNotes.creditNotesRetrieveLineItem` | `read` | Retrieve a Credit Note Line Item |
| `creditNotes.creditNotesUpdateLineItems` | `airwallex.api.creditNotes.creditNotesUpdateLineItems` | `destructive` | Update Credit Note Line Items in a Credit Note |
| `creditNotes.creditNotesVoid` | `airwallex.api.creditNotes.creditNotesVoid` | `destructive` | Void a Credit Note |
| `creditNotes.deleteCreditNote` | `airwallex.api.creditNotes.deleteCreditNote` | `destructive` | Delete a Credit Note |
| `creditNotes.listCreditNotes` | `airwallex.api.creditNotes.listCreditNotes` | `read` | List all Credit Notes |
| `creditNotes.retrieveCreditNote` | `airwallex.api.creditNotes.retrieveCreditNote` | `read` | Retrieve a Credit Note |
| `creditNotes.updateCreditNote` | `airwallex.api.creditNotes.updateCreditNote` | `destructive` | Update a Credit Note |
| `creditTransactions.createCreditTransaction` | `airwallex.api.creditTransactions.createCreditTransaction` | `destructive` | Create a Manual Balance Decrease |
| `creditTransactions.listCreditTransactions` | `airwallex.api.creditTransactions.listCreditTransactions` | `read` | List all Credit Transactions |
| `creditTransactions.retrieveCreditTransaction` | `airwallex.api.creditTransactions.retrieveCreditTransaction` | `read` | Retrieve a Credit Transaction |
| `creditUnits.createCreditUnit` | `airwallex.api.creditUnits.createCreditUnit` | `destructive` | Create a Credit Unit |
| `creditUnits.listCreditUnits` | `airwallex.api.creditUnits.listCreditUnits` | `read` | List all Credit Units |
| `creditUnits.retrieveCreditUnit` | `airwallex.api.creditUnits.retrieveCreditUnit` | `read` | Retrieve a Credit Unit |
| `creditUnits.updateCreditUnit` | `airwallex.api.creditUnits.updateCreditUnit` | `destructive` | Update a Credit Unit |
| `customerBalanceTransactions.retrieveCustomerBalanceTransaction` | `airwallex.api.customerBalanceTransactions.retrieveCustomerBalanceTransaction` | `read` | Retrieve a Customer Balance Transaction |
| `customers.createCustomer` | `airwallex.api.customers.createCustomer` | `write` | Create a Customer |
| `customers.listCustomers` | `airwallex.api.customers.listCustomers` | `read` | List all Customers |
| `customers.retrieveCustomer` | `airwallex.api.customers.retrieveCustomer` | `read` | Retrieve a Customer |
| `customers.updateCustomer` | `airwallex.api.customers.updateCustomer` | `write` | Update a Customer |
| `customsDeclarations.createCustomsDeclaration` | `airwallex.api.customsDeclarations.createCustomsDeclaration` | `destructive` | Create a Customs Declaration |
| `customsDeclarations.redeclare` | `airwallex.api.customsDeclarations.redeclare` | `destructive` | Redeclare a Customs Declaration |
| `customsDeclarations.retrieveCustomsDeclaration` | `airwallex.api.customsDeclarations.retrieveCustomsDeclaration` | `read` | Retrieve a Customs Declaration |
| `customsDeclarations.updateCustomsDeclaration` | `airwallex.api.customsDeclarations.updateCustomsDeclaration` | `destructive` | Update a Customs Declaration |
| `deposits.createDeposit` | `airwallex.api.deposits.createDeposit` | `destructive` | Create a Deposit Via Direct Debit |
| `deposits.listDeposits` | `airwallex.api.deposits.listDeposits` | `read` | List all Deposits |
| `deposits.retrieveDeposit` | `airwallex.api.deposits.retrieveDeposit` | `read` | Retrieve a Deposit |
| `directDebits.directDebitsCancel` | `airwallex.api.directDebits.directDebitsCancel` | `destructive` | Cancel a Direct Debit |
| `directDebits.listDirectDebits` | `airwallex.api.directDebits.listDirectDebits` | `read` | List all Direct Debits |
| `directDebits.retrieveDirectDebit` | `airwallex.api.directDebits.retrieveDirectDebit` | `read` | Retrieve a Direct Debit |
| `entitlements.createEntitlement` | `airwallex.api.entitlements.createEntitlement` | `destructive` | Create an Entitlement |
| `entitlements.listEntitlements` | `airwallex.api.entitlements.listEntitlements` | `read` | List all Entitlements |
| `entitlements.retrieveEntitlement` | `airwallex.api.entitlements.retrieveEntitlement` | `read` | Retrieve an Entitlement |
| `entitlements.updateEntitlement` | `airwallex.api.entitlements.updateEntitlement` | `destructive` | Update an Entitlement |
| `expenses.addExpenseLineItems` | `airwallex.api.expenses.addExpenseLineItems` | `destructive` | Add Expense Line Items |
| `expenses.deleteExpenseLineItems` | `airwallex.api.expenses.deleteExpenseLineItems` | `destructive` | Delete Expense Line Items |
| `expenses.listExpenses` | `airwallex.api.expenses.listExpenses` | `read` | List all Expenses |
| `expenses.retrieveExpense` | `airwallex.api.expenses.retrieveExpense` | `read` | Retrieve an Expense |
| `expenses.syncExpenses` | `airwallex.api.expenses.syncExpenses` | `destructive` | Update Expense Sync Status |
| `expenses.updateExpense` | `airwallex.api.expenses.updateExpense` | `destructive` | Update an Expense |
| `expenses.updateExpenseLineItems` | `airwallex.api.expenses.updateExpenseLineItems` | `destructive` | Update Expense Line Items |
| `financialReports.createFinancialReport` | `airwallex.api.financialReports.createFinancialReport` | `destructive` | Create a Financial Report |
| `financialReports.listFinancialReports` | `airwallex.api.financialReports.listFinancialReports` | `read` | List all Financial Reports |
| `financialReports.retrieveFinancialReport` | `airwallex.api.financialReports.retrieveFinancialReport` | `read` | Retrieve a Financial Report |
| `financialTransactions.listFinancialTransactions` | `airwallex.api.financialTransactions.listFinancialTransactions` | `read` | List all Financial Transactions |
| `financialTransactions.retrieveFinancialTransaction` | `airwallex.api.financialTransactions.retrieveFinancialTransaction` | `read` | Retrieve a Financial Transaction |
| `fraudFeedbackIssuing.issuingFraudFeedback` | `airwallex.api.fraudFeedbackIssuing.issuingFraudFeedback` | `destructive` | Fraud Feedback (Issuing) |
| `fundsSplitReversals.createFundsSplitReversal` | `airwallex.api.fundsSplitReversals.createFundsSplitReversal` | `destructive` | Create a Funds Split Reversal |
| `fundsSplitReversals.listFundsSplitReversals` | `airwallex.api.fundsSplitReversals.listFundsSplitReversals` | `read` | List all Funds Split Reversals |
| `fundsSplitReversals.retrieveFundsSplitReversal` | `airwallex.api.fundsSplitReversals.retrieveFundsSplitReversal` | `read` | Retrieve a Funds Split Reversal |
| `fundsSplits.createFundsSplit` | `airwallex.api.fundsSplits.createFundsSplit` | `destructive` | Create a Funds Split |
| `fundsSplits.fundsSplitsRelease` | `airwallex.api.fundsSplits.fundsSplitsRelease` | `destructive` | Release a Funds Split |
| `fundsSplits.listFundsSplits` | `airwallex.api.fundsSplits.listFundsSplits` | `read` | List all Funds Splits |
| `fundsSplits.retrieveFundsSplit` | `airwallex.api.fundsSplits.retrieveFundsSplit` | `read` | Retrieve a Funds Split |
| `generalLedgerAccounts.createGlaccount` | `airwallex.api.generalLedgerAccounts.createGlaccount` | `destructive` | Create a General Ledger Account |
| `generalLedgerAccounts.listGlaccounts` | `airwallex.api.generalLedgerAccounts.listGlaccounts` | `read` | List all General Ledger Accounts |
| `generalLedgerAccounts.retrieveGlaccount` | `airwallex.api.generalLedgerAccounts.retrieveGlaccount` | `read` | Retrieve a General Ledger Account |
| `generalLedgerAccounts.updateGlaccount` | `airwallex.api.generalLedgerAccounts.updateGlaccount` | `destructive` | Update a General Ledger Account |
| `globalAccounts.aliasesCancel` | `airwallex.api.globalAccounts.aliasesCancel` | `destructive` | Cancel an Alias for a Global Account |
| `globalAccounts.aliasesCreate` | `airwallex.api.globalAccounts.aliasesCreate` | `destructive` | Create an Alias for a Global Account |
| `globalAccounts.aliasesInitiatePort` | `airwallex.api.globalAccounts.aliasesInitiatePort` | `destructive` | Initiate an Alias Port for a Global Account |
| `globalAccounts.aliasesRequestNewVerificationCode` | `airwallex.api.globalAccounts.aliasesRequestNewVerificationCode` | `destructive` | Request New Alias Verification Code |
| `globalAccounts.aliasesSubmitVerificationCode` | `airwallex.api.globalAccounts.aliasesSubmitVerificationCode` | `destructive` | Submit Alias Verification Code |
| `globalAccounts.close` | `airwallex.api.globalAccounts.close` | `destructive` | Close a Global Account |
| `globalAccounts.createGlobalAccount` | `airwallex.api.globalAccounts.createGlobalAccount` | `destructive` | Create a Global Account |
| `globalAccounts.globalAccountListTransactions` | `airwallex.api.globalAccounts.globalAccountListTransactions` | `read` | List all Global Account Transactions |
| `globalAccounts.globalAccountRetrieveMandate` | `airwallex.api.globalAccounts.globalAccountRetrieveMandate` | `read` | Retrieve a Direct Debit Payout Mandate |
| `globalAccounts.listAliases` | `airwallex.api.globalAccounts.listAliases` | `read` | List all Aliases |
| `globalAccounts.listGlobalAccount` | `airwallex.api.globalAccounts.listGlobalAccount` | `read` | List all Global Accounts |
| `globalAccounts.listMandates` | `airwallex.api.globalAccounts.listMandates` | `read` | List all Direct Debit Payout Mandates |
| `globalAccounts.mandatesCancel` | `airwallex.api.globalAccounts.mandatesCancel` | `destructive` | Cancel a Direct Debit Payout Mandate |
| `globalAccounts.retrieveAliases` | `airwallex.api.globalAccounts.retrieveAliases` | `read` | Retrieve an Alias |
| `globalAccounts.retrieveGlobalAccount` | `airwallex.api.globalAccounts.retrieveGlobalAccount` | `read` | Retrieve a Global Account |
| `globalAccounts.updateGlobalAccount` | `airwallex.api.globalAccounts.updateGlobalAccount` | `destructive` | Update an Existing Global Account |
| `hostedFlows.createHostedFlow` | `airwallex.api.hostedFlows.createHostedFlow` | `destructive` | Create a Flow |
| `hostedFlows.hostedFlowsAuthorize` | `airwallex.api.hostedFlows.hostedFlowsAuthorize` | `destructive` | Authorize a Flow |
| `hostedFlows.retrieveHostedFlow` | `airwallex.api.hostedFlows.retrieveHostedFlow` | `read` | Retrieve a Flow |
| `invitationLinks.createInvitationLink` | `airwallex.api.invitationLinks.createInvitationLink` | `destructive` | Create an Account Invitation Link |
| `invitationLinks.retrieveInvitationLink` | `airwallex.api.invitationLinks.retrieveInvitationLink` | `read` | Retrieve an Account Invitation Link |
| `invoices.createInvoice` | `airwallex.api.invoices.createInvoice` | `destructive` | Create an Invoice |
| `invoices.deleteInvoice` | `airwallex.api.invoices.deleteInvoice` | `destructive` | Delete a Draft Invoice |
| `invoices.invoicesAddLineItems` | `airwallex.api.invoices.invoicesAddLineItems` | `destructive` | Create Invoice Line Items and Add Them to an Invoice |
| `invoices.invoicesDeleteLineItems` | `airwallex.api.invoices.invoicesDeleteLineItems` | `destructive` | Delete Invoice Line Items Within an Invoice |
| `invoices.invoicesFinalize` | `airwallex.api.invoices.invoicesFinalize` | `destructive` | Finalize an Invoice |
| `invoices.invoicesListLineItems` | `airwallex.api.invoices.invoicesListLineItems` | `read` | List all Invoice Line Items |
| `invoices.invoicesPreview` | `airwallex.api.invoices.invoicesPreview` | `destructive` | Preview an Invoice |
| `invoices.invoicesRetrieveLineItem` | `airwallex.api.invoices.invoicesRetrieveLineItem` | `read` | Retrieve an Invoice Line Item |
| `invoices.invoicesUpdateLineItems` | `airwallex.api.invoices.invoicesUpdateLineItems` | `destructive` | Update Invoice Line Items in an Invoice |
| `invoices.invoicesVoid` | `airwallex.api.invoices.invoicesVoid` | `destructive` | Void an Invoice |
| `invoices.listInvoices` | `airwallex.api.invoices.listInvoices` | `read` | List all Invoices |
| `invoices.listLineItemGroups` | `airwallex.api.invoices.listLineItemGroups` | `read` | List all Invoice Line Item Groups |
| `invoices.markAsPaid` | `airwallex.api.invoices.markAsPaid` | `destructive` | Mark an Invoice As Paid |
| `invoices.payInvoice` | `airwallex.api.invoices.payInvoice` | `destructive` | Pay an Invoice |
| `invoices.retrieveInvoice` | `airwallex.api.invoices.retrieveInvoice` | `read` | Retrieve an Invoice |
| `invoices.retrieveLineItemGroups` | `airwallex.api.invoices.retrieveLineItemGroups` | `read` | Retrieve an Invoice Line Item Group |
| `invoices.updateInvoice` | `airwallex.api.invoices.updateInvoice` | `destructive` | Update an Invoice |
| `lender.retrieveLender` | `airwallex.api.lender.retrieveLender` | `read` | List all Lender Details |
| `linkedAccounts.auth` | `airwallex.api.linkedAccounts.auth` | `destructive` | Generate a Linked Account Authentication |
| `linkedAccounts.completeAuth` | `airwallex.api.linkedAccounts.completeAuth` | `destructive` | Complete the Authentication Refresh |
| `linkedAccounts.createLinkedAccount` | `airwallex.api.linkedAccounts.createLinkedAccount` | `destructive` | Create a Linked Account |
| `linkedAccounts.linkedAccountsConfirm` | `airwallex.api.linkedAccounts.linkedAccountsConfirm` | `destructive` | Confirm a Linked Account Among Candidate Accounts |
| `linkedAccounts.linkedAccountsRefresh` | `airwallex.api.linkedAccounts.linkedAccountsRefresh` | `destructive` | Refresh a Linked Account Authentication |
| `linkedAccounts.linkedAccountsRetrieveMandate` | `airwallex.api.linkedAccounts.linkedAccountsRetrieveMandate` | `read` | Retrieve a Direct Debit Deposit Mandate |
| `linkedAccounts.linkedAccountsSuspend` | `airwallex.api.linkedAccounts.linkedAccountsSuspend` | `destructive` | Suspend a Linked Account |
| `linkedAccounts.listBalances` | `airwallex.api.linkedAccounts.listBalances` | `read` | Check Available Balances |
| `linkedAccounts.listLinkedAccounts` | `airwallex.api.linkedAccounts.listLinkedAccounts` | `read` | List all Linked Accounts |
| `linkedAccounts.retrieveLinkedAccount` | `airwallex.api.linkedAccounts.retrieveLinkedAccount` | `read` | Retrieve a Linked Account |
| `linkedAccounts.updateMandate` | `airwallex.api.linkedAccounts.updateMandate` | `destructive` | Update a Direct Debit Deposit Mandate |
| `linkedAccounts.verifyMicrodeposits` | `airwallex.api.linkedAccounts.verifyMicrodeposits` | `destructive` | Verify Linked Account with Micro-deposits |
| `merchantBrands.listMerchantBrands` | `airwallex.api.merchantBrands.listMerchantBrands` | `read` | List all Merchant Brands |
| `merchantBrands.retrieveMerchantBrand` | `airwallex.api.merchantBrands.retrieveMerchantBrand` | `read` | Retrieve a Merchant Brand |
| `meters.archive` | `airwallex.api.meters.archive` | `destructive` | Archive a Meter |
| `meters.createMeter` | `airwallex.api.meters.createMeter` | `destructive` | Create a Meter |
| `meters.listMeters` | `airwallex.api.meters.listMeters` | `read` | List all Meters |
| `meters.listSummaries` | `airwallex.api.meters.listSummaries` | `read` | Retrieve Summaries of a Meter |
| `meters.restore` | `airwallex.api.meters.restore` | `destructive` | Restore a Meter |
| `meters.retrieveMeter` | `airwallex.api.meters.retrieveMeter` | `read` | Retrieve a Meter |
| `meters.updateMeter` | `airwallex.api.meters.updateMeter` | `destructive` | Update a Meter |
| `offboardings.createOffboarding` | `airwallex.api.offboardings.createOffboarding` | `destructive` | Create an Offboarding |
| `offboardings.listOffboarding` | `airwallex.api.offboardings.listOffboarding` | `read` | List all Offboardings |
| `offboardings.retrieveOffboarding` | `airwallex.api.offboardings.retrieveOffboarding` | `read` | Retrieve an Offboarding |
| `payers.createPayer` | `airwallex.api.payers.createPayer` | `destructive` | Create a Payer |
| `payers.deletePayer` | `airwallex.api.payers.deletePayer` | `destructive` | Delete an Existing Payer |
| `payers.listPayers` | `airwallex.api.payers.listPayers` | `read` | List all Payers |
| `payers.payersSchema` | `airwallex.api.payers.payersSchema` | `destructive` | Retrieve the Payer Schema |
| `payers.payersValidate` | `airwallex.api.payers.payersValidate` | `destructive` | Validate a Payer |
| `payers.retrievePayer` | `airwallex.api.payers.retrievePayer` | `read` | Retrieve a Payer |
| `payers.updatePayer` | `airwallex.api.payers.updatePayer` | `destructive` | Update an Existing Payer |
| `paymentAttempts.listPaymentAttempts` | `airwallex.api.paymentAttempts.listPaymentAttempts` | `read` | List all Payment Attempts |
| `paymentAttempts.retrievePaymentAttempt` | `airwallex.api.paymentAttempts.retrievePaymentAttempt` | `read` | Retrieve a Payment Attempt |
| `paymentConsents.createPaymentConsent` | `airwallex.api.paymentConsents.createPaymentConsent` | `destructive` | Create a Payment Consent |
| `paymentConsents.listPaymentConsents` | `airwallex.api.paymentConsents.listPaymentConsents` | `read` | List all Payment Consents |
| `paymentConsents.paymentConsentsDisable` | `airwallex.api.paymentConsents.paymentConsentsDisable` | `destructive` | Disable a Payment Consent |
| `paymentConsents.retrievePaymentConsent` | `airwallex.api.paymentConsents.retrievePaymentConsent` | `read` | Retrieve a Payment Consent |
| `paymentConsents.updatePaymentConsent` | `airwallex.api.paymentConsents.updatePaymentConsent` | `destructive` | Update a Payment Consent |
| `paymentConsents.verify` | `airwallex.api.paymentConsents.verify` | `destructive` | Verify a Payment Consent |
| `paymentConsents.verifyContinue` | `airwallex.api.paymentConsents.verifyContinue` | `destructive` | Continue To Verify a Payment Consent |
| `paymentDisputes.accept` | `airwallex.api.paymentDisputes.accept` | `destructive` | Accept a Payment Dispute |
| `paymentDisputes.challenge` | `airwallex.api.paymentDisputes.challenge` | `destructive` | Challenge a Payment Dispute |
| `paymentDisputes.listPaymentDisputes` | `airwallex.api.paymentDisputes.listPaymentDisputes` | `read` | List all Payment Disputes |
| `paymentDisputes.listRelatedPaymentIntents` | `airwallex.api.paymentDisputes.listRelatedPaymentIntents` | `read` | List all Related Payment Intents |
| `paymentDisputes.retrievePaymentDispute` | `airwallex.api.paymentDisputes.retrievePaymentDispute` | `read` | Retrieve a Payment Dispute |
| `paymentDisputes.updatePaymentDispute` | `airwallex.api.paymentDisputes.updatePaymentDispute` | `destructive` | Update a Payment Dispute |
| `paymentIntents.capture` | `airwallex.api.paymentIntents.capture` | `destructive` | Capture a Payment Intent |
| `paymentIntents.confirmContinue` | `airwallex.api.paymentIntents.confirmContinue` | `destructive` | Continue To Confirm a Payment Intent |
| `paymentIntents.createPaymentIntent` | `airwallex.api.paymentIntents.createPaymentIntent` | `destructive` | Create a Payment Intent |
| `paymentIntents.incrementAuthorization` | `airwallex.api.paymentIntents.incrementAuthorization` | `destructive` | Increment Authorization for a Payment Intent |
| `paymentIntents.listPaymentIntents` | `airwallex.api.paymentIntents.listPaymentIntents` | `read` | List all Payment Intents |
| `paymentIntents.paymentIntentsCancel` | `airwallex.api.paymentIntents.paymentIntentsCancel` | `destructive` | Cancel a Payment Intent |
| `paymentIntents.paymentIntentsConfirm` | `airwallex.api.paymentIntents.paymentIntentsConfirm` | `destructive` | Confirm a Payment Intent |
| `paymentIntents.retrievePaymentIntent` | `airwallex.api.paymentIntents.retrievePaymentIntent` | `read` | Retrieve a Payment Intent |
| `paymentIntents.updatePaymentIntent` | `airwallex.api.paymentIntents.updatePaymentIntent` | `destructive` | Update a Payment Intent |
| `paymentLinks.createPaymentLink` | `airwallex.api.paymentLinks.createPaymentLink` | `destructive` | Create a Payment Link |
| `paymentLinks.listPaymentLinks` | `airwallex.api.paymentLinks.listPaymentLinks` | `read` | List all Payment Links |
| `paymentLinks.notifyShopper` | `airwallex.api.paymentLinks.notifyShopper` | `destructive` | Send a Payment Link |
| `paymentLinks.paymentLinksActivate` | `airwallex.api.paymentLinks.paymentLinksActivate` | `destructive` | Activate a Payment Link |
| `paymentLinks.paymentLinksDeactivate` | `airwallex.api.paymentLinks.paymentLinksDeactivate` | `destructive` | Deactivate a Payment Link |
| `paymentLinks.retrievePaymentLink` | `airwallex.api.paymentLinks.retrievePaymentLink` | `read` | Retrieve a Payment Link |
| `paymentLinks.updatePaymentLink` | `airwallex.api.paymentLinks.updatePaymentLink` | `destructive` | Update a Payment Link |
| `paymentMethods.createPaymentMethod` | `airwallex.api.paymentMethods.createPaymentMethod` | `destructive` | Create a Payment Method |
| `paymentMethods.listPaymentMethods` | `airwallex.api.paymentMethods.listPaymentMethods` | `read` | List all Payment Methods |
| `paymentMethods.paymentMethodsDisable` | `airwallex.api.paymentMethods.paymentMethodsDisable` | `destructive` | Disable a Payment Method |
| `paymentMethods.retrievePaymentMethod` | `airwallex.api.paymentMethods.retrievePaymentMethod` | `read` | Retrieve a Payment Method |
| `paymentMethods.updatePaymentMethod` | `airwallex.api.paymentMethods.updatePaymentMethod` | `destructive` | Update a Payment Method |
| `paymentSources.createPaymentSource` | `airwallex.api.paymentSources.createPaymentSource` | `destructive` | Create a Payment Source |
| `paymentSources.listPaymentSources` | `airwallex.api.paymentSources.listPaymentSources` | `read` | List all Payment Sources |
| `paymentSources.retrievePaymentSource` | `airwallex.api.paymentSources.retrievePaymentSource` | `read` | Retrieve a Payment Source |
| `platformLiquidityPrograms.createProgramSpendingAccount` | `airwallex.api.platformLiquidityPrograms.createProgramSpendingAccount` | `destructive` | Create a Program Spending Account |
| `platformLiquidityPrograms.deposit` | `airwallex.api.platformLiquidityPrograms.deposit` | `destructive` | Deposit Funds Into a Program |
| `platformLiquidityPrograms.listProgramSpendingAccounts` | `airwallex.api.platformLiquidityPrograms.listProgramSpendingAccounts` | `read` | List all Program Spending Accounts |
| `platformLiquidityPrograms.platformLiquidityProgramsListTransactions` | `airwallex.api.platformLiquidityPrograms.platformLiquidityProgramsListTransactions` | `read` | List all Program Transactions |
| `platformLiquidityPrograms.programSpendingAccountsAdjustLimits` | `airwallex.api.platformLiquidityPrograms.programSpendingAccountsAdjustLimits` | `destructive` | Adjust Program Spending Account Limits |
| `platformLiquidityPrograms.retrievePlatformLiquidityProgram` | `airwallex.api.platformLiquidityPrograms.retrievePlatformLiquidityProgram` | `read` | Retrieve a Program |
| `platformLiquidityPrograms.retrieveProgramSpendingAccounts` | `airwallex.api.platformLiquidityPrograms.retrieveProgramSpendingAccounts` | `read` | Retrieve a Program Spending Account |
| `platformLiquidityPrograms.withdraw` | `airwallex.api.platformLiquidityPrograms.withdraw` | `destructive` | Withdraw Funds From a Program |
| `platformReports.createPlatformReport` | `airwallex.api.platformReports.createPlatformReport` | `destructive` | Create a Platform Report |
| `platformReports.retrievePlatformReport` | `airwallex.api.platformReports.retrievePlatformReport` | `read` | Retrieve a Platform Report |
| `prices.createPrice` | `airwallex.api.prices.createPrice` | `write` | Create a Price |
| `prices.listPrices` | `airwallex.api.prices.listPrices` | `read` | List all Prices |
| `prices.retrievePrice` | `airwallex.api.prices.retrievePrice` | `read` | Retrieve a Price |
| `prices.updatePrice` | `airwallex.api.prices.updatePrice` | `destructive` | Update a Price |
| `products.createProduct` | `airwallex.api.products.createProduct` | `write` | Create a Product |
| `products.listProducts` | `airwallex.api.products.listProducts` | `read` | List all Products |
| `products.retrieveProduct` | `airwallex.api.products.retrieveProduct` | `read` | Retrieve a Product |
| `products.updateProduct` | `airwallex.api.products.updateProduct` | `destructive` | Update a Product |
| `pspSettlementDeposits.listPspSettlementDeposits` | `airwallex.api.pspSettlementDeposits.listPspSettlementDeposits` | `read` | List all PSP Settlement Deposits |
| `pspSettlementIntents.createPspSettlementIntent` | `airwallex.api.pspSettlementIntents.createPspSettlementIntent` | `destructive` | Create a PSP Settlement Intent |
| `pspSettlementIntents.listPspSettlementIntents` | `airwallex.api.pspSettlementIntents.listPspSettlementIntents` | `read` | List all PSP Settlement Intents |
| `pspSettlementIntents.pspSettlementIntentsCancel` | `airwallex.api.pspSettlementIntents.pspSettlementIntentsCancel` | `destructive` | Cancel a PSP Settlement Intent |
| `pspSettlementIntents.pspSettlementIntentsSubmit` | `airwallex.api.pspSettlementIntents.pspSettlementIntentsSubmit` | `destructive` | Submit a PSP Settlement Intent |
| `pspSettlementIntents.retrievePspSettlementIntent` | `airwallex.api.pspSettlementIntents.retrievePspSettlementIntent` | `read` | Retrieve a PSP Settlement Intent |
| `pspSettlementIntents.updatePspSettlementIntent` | `airwallex.api.pspSettlementIntents.updatePspSettlementIntent` | `destructive` | Update a PSP Settlement Intent |
| `pspSettlementSplits.listPspSettlementSplits` | `airwallex.api.pspSettlementSplits.listPspSettlementSplits` | `read` | List all PSP Settlement Splits |
| `pspSettlementSplits.pspSettlementSplitsCancel` | `airwallex.api.pspSettlementSplits.pspSettlementSplitsCancel` | `destructive` | Cancel a PSP Settlement Split |
| `pspSettlementSplits.pspSettlementSplitsRelease` | `airwallex.api.pspSettlementSplits.pspSettlementSplitsRelease` | `destructive` | Release a PSP Settlement Split |
| `pspSettlementSplits.retrievePspSettlementSplit` | `airwallex.api.pspSettlementSplits.retrievePspSettlementSplit` | `read` | Retrieve a PSP Settlement Split |
| `pspSettlementSplits.splitPspSettlementIntent` | `airwallex.api.pspSettlementSplits.splitPspSettlementIntent` | `destructive` | Split a PSP Settlement Intent |
| `purchaseOrders.createPurchaseOrder` | `airwallex.api.purchaseOrders.createPurchaseOrder` | `destructive` | Create a Purchase Order |
| `purchaseOrders.listPurchaseOrders` | `airwallex.api.purchaseOrders.listPurchaseOrders` | `read` | List all Purchase Orders |
| `purchaseOrders.retrievePurchaseOrder` | `airwallex.api.purchaseOrders.retrievePurchaseOrder` | `read` | Retrieve a Purchase Order |
| `purchaseOrders.syncPurchaseOrders` | `airwallex.api.purchaseOrders.syncPurchaseOrders` | `destructive` | Update Purchase Order Sync Status |
| `quotes.createQuote` | `airwallex.api.quotes.createQuote` | `destructive` | Create a Quote |
| `quotes.retrieveQuote` | `airwallex.api.quotes.retrieveQuote` | `read` | Retrieve a Quote |
| `rateCards.createRateCard` | `airwallex.api.rateCards.createRateCard` | `write` | Create a Rate Card |
| `rateCards.createRateCardVersion` | `airwallex.api.rateCards.createRateCardVersion` | `destructive` | Create a Rate Card Version |
| `rateCards.listRateCards` | `airwallex.api.rateCards.listRateCards` | `read` | List all Rate Cards |
| `rateCards.listRateCardVersionItems` | `airwallex.api.rateCards.listRateCardVersionItems` | `read` | List all Rate Card Items |
| `rateCards.listRateCardVersions` | `airwallex.api.rateCards.listRateCardVersions` | `read` | List all Rate Card Versions |
| `rateCards.retrieveRateCard` | `airwallex.api.rateCards.retrieveRateCard` | `read` | Retrieve a Rate Card |
| `rateCards.retrieveRateCardVersion` | `airwallex.api.rateCards.retrieveRateCardVersion` | `read` | Retrieve a Rate Card Version |
| `rateCards.retrieveRateCardVersionItem` | `airwallex.api.rateCards.retrieveRateCardVersionItem` | `read` | Retrieve a Rate Card Item |
| `rateCards.updateRateCard` | `airwallex.api.rateCards.updateRateCard` | `destructive` | Update a Rate Card |
| `rates.retrieveCurrent` | `airwallex.api.rates.retrieveCurrent` | `read` | Retrieve a Current Rate |
| `reconciliation.listReconciliationBalances` | `airwallex.api.reconciliation.listReconciliationBalances` | `read` | List all Balances |
| `reconciliation.listReconciliationTransactions` | `airwallex.api.reconciliation.listReconciliationTransactions` | `read` | List all Transactions |
| `reconciliation.tcBalancesRequests` | `airwallex.api.reconciliation.tcBalancesRequests` | `destructive` | Retrieve the Balances in Batch |
| `reconciliation.tcTransactionsRequests` | `airwallex.api.reconciliation.tcTransactionsRequests` | `destructive` | Retrieve the Transactions in Batch |
| `referenceData.listIndustryCategories` | `airwallex.api.referenceData.listIndustryCategories` | `read` | Industry Categories |
| `referenceData.listInvalidConversionDates` | `airwallex.api.referenceData.listInvalidConversionDates` | `read` | Invalid Conversion Dates |
| `referenceData.listSupportedCurrencies` | `airwallex.api.referenceData.listSupportedCurrencies` | `read` | Supported Currencies |
| `referenceData.retrieveExpiringQuota` | `airwallex.api.referenceData.retrieveExpiringQuota` | `read` | Retrieve the Expiring Transfer or Deposit Limit |
| `referenceData.retrieveQuota` | `airwallex.api.referenceData.retrieveQuota` | `read` | Retrieve the Transfer or Deposit Limit |
| `referenceData.uploadOrderItems` | `airwallex.api.referenceData.uploadOrderItems` | `destructive` | Increase Transfer or Deposit Limit |
| `refunds.createRefund` | `airwallex.api.refunds.createRefund` | `destructive` | Create a Refund |
| `refunds.listRefunds` | `airwallex.api.refunds.listRefunds` | `read` | List all Refunds |
| `refunds.retrieveRefund` | `airwallex.api.refunds.retrieveRefund` | `read` | Retrieve a Refund |
| `reimbursements.listReimbursementReports` | `airwallex.api.reimbursements.listReimbursementReports` | `read` | List all Reimbursement Reports |
| `reimbursements.listReimbursements` | `airwallex.api.reimbursements.listReimbursements` | `read` | List all Reimbursements |
| `reimbursements.retrieveReimbursement` | `airwallex.api.reimbursements.retrieveReimbursement` | `read` | Retrieve a Reimbursement |
| `reimbursements.retrieveReimbursementReports` | `airwallex.api.reimbursements.retrieveReimbursementReports` | `read` | Retrieve a Reimbursement Report |
| `reimbursements.retrieveTransfers` | `airwallex.api.reimbursements.retrieveTransfers` | `read` | Retrieve a Reimbursement Report Transfer |
| `reimbursements.spendReimbursementReportsMarkAsPaid` | `airwallex.api.reimbursements.spendReimbursementReportsMarkAsPaid` | `destructive` | Mark Reimbursement Report As Paid |
| `reimbursements.spendReimbursementReportsSync` | `airwallex.api.reimbursements.spendReimbursementReportsSync` | `destructive` | Update Reimbursement Report Sync Status |
| `reimbursements.spendReimbursementReportsTransfersSync` | `airwallex.api.reimbursements.spendReimbursementReportsTransfersSync` | `destructive` | Update Reimbursement Report Transfer Sync Status |
| `requestForInformationRfi.listRequestForInformationRfi` | `airwallex.api.requestForInformationRfi.listRequestForInformationRfi` | `read` | List all RFIs |
| `requestForInformationRfi.respond` | `airwallex.api.requestForInformationRfi.respond` | `destructive` | Respond to an RFI |
| `requestForInformationRfi.retrieveRequestForInformationRfi` | `airwallex.api.requestForInformationRfi.retrieveRequestForInformationRfi` | `read` | Retrieve an RFI |
| `riskReports.generateRiskReport` | `airwallex.api.riskReports.generateRiskReport` | `destructive` | Generate a risk report |
| `riskReports.retrieveRiskReport` | `airwallex.api.riskReports.retrieveRiskReport` | `read` | Retrieve a risk report |
| `scaleSettlements.settlementReportsPrepare` | `airwallex.api.scaleSettlements.settlementReportsPrepare` | `destructive` | Create a Batch Report |
| `sellers.createSeller` | `airwallex.api.sellers.createSeller` | `destructive` | Create a Seller |
| `sellers.retrieveSeller` | `airwallex.api.sellers.retrieveSeller` | `read` | Retrieve a Seller |
| `sellers.sellersDeactivate` | `airwallex.api.sellers.sellersDeactivate` | `destructive` | Deactivate a Seller |
| `settlementRecords.listSettlementRecords` | `airwallex.api.settlementRecords.listSettlementRecords` | `read` | List all Settlement Records |
| `settlements.listReport` | `airwallex.api.settlements.listReport` | `read` | Retrieve a Settlement Report |
| `settlements.listSettlement` | `airwallex.api.settlements.listSettlement` | `read` | List all Settlements |
| `settlements.retrieveSettlement` | `airwallex.api.settlements.retrieveSettlement` | `read` | Retrieve a Settlement |
| `subscriptions.createSubscription` | `airwallex.api.subscriptions.createSubscription` | `destructive` | Create a Subscription |
| `subscriptions.listSubscriptions` | `airwallex.api.subscriptions.listSubscriptions` | `read` | List all Subscriptions |
| `subscriptions.retrieveItem` | `airwallex.api.subscriptions.retrieveItem` | `read` | Retrieve a Subscription Item |
| `subscriptions.retrieveSubscription` | `airwallex.api.subscriptions.retrieveSubscription` | `read` | Retrieve a Subscription |
| `subscriptions.subscriptionsCancel` | `airwallex.api.subscriptions.subscriptionsCancel` | `destructive` | Cancel a Subscription |
| `subscriptions.subscriptionsListItems` | `airwallex.api.subscriptions.subscriptionsListItems` | `read` | List all Subscription Items |
| `subscriptions.updateSubscription` | `airwallex.api.subscriptions.updateSubscription` | `destructive` | Update a Subscription |
| `taxCodes.createTaxCode` | `airwallex.api.taxCodes.createTaxCode` | `destructive` | Create a Tax Code |
| `taxCodes.listTaxCodes` | `airwallex.api.taxCodes.listTaxCodes` | `read` | List all Tax Codes |
| `taxCodes.retrieveTaxCode` | `airwallex.api.taxCodes.retrieveTaxCode` | `read` | Retrieve a Tax Code |
| `taxCodes.updateTaxCode` | `airwallex.api.taxCodes.updateTaxCode` | `destructive` | Update a Tax Code |
| `terminals.cancelCurrentOperation` | `airwallex.api.terminals.cancelCurrentOperation` | `destructive` | Cancel Current Operation on a Terminal |
| `terminals.createTerminal` | `airwallex.api.terminals.createTerminal` | `destructive` | Create a Terminal |
| `terminals.listTerminals` | `airwallex.api.terminals.listTerminals` | `read` | List all Terminals |
| `terminals.processPaymentIntent` | `airwallex.api.terminals.processPaymentIntent` | `destructive` | Process a Payment Intent in a Terminal |
| `terminals.retrieveTerminal` | `airwallex.api.terminals.retrieveTerminal` | `read` | Retrieve a Terminal |
| `terminals.terminalsActivate` | `airwallex.api.terminals.terminalsActivate` | `destructive` | Activate a Terminal |
| `terminals.terminalsDeactivate` | `airwallex.api.terminals.terminalsDeactivate` | `destructive` | Deactivate a Terminal |
| `terminals.terminate` | `airwallex.api.terminals.terminate` | `destructive` | Terminate a Terminal |
| `terminals.updateTerminal` | `airwallex.api.terminals.updateTerminal` | `destructive` | Update a Terminal |
| `transactionDisputes.createTransactionDispute` | `airwallex.api.transactionDisputes.createTransactionDispute` | `destructive` | Create a Transaction Dispute |
| `transactionDisputes.listTransactionDisputes` | `airwallex.api.transactionDisputes.listTransactionDisputes` | `read` | List all Transaction Disputes |
| `transactionDisputes.retrieveTransactionDispute` | `airwallex.api.transactionDisputes.retrieveTransactionDispute` | `read` | Retrieve a Transaction Dispute |
| `transactionDisputes.transactionDisputesCancel` | `airwallex.api.transactionDisputes.transactionDisputesCancel` | `destructive` | Cancel a Transaction Dispute |
| `transactionDisputes.transactionDisputesSubmit` | `airwallex.api.transactionDisputes.transactionDisputesSubmit` | `destructive` | Submit a Transaction Dispute |
| `transactionDisputes.updateTransactionDispute` | `airwallex.api.transactionDisputes.updateTransactionDispute` | `destructive` | Update a Transaction Dispute |
| `transfers.confirmFunding` | `airwallex.api.transfers.confirmFunding` | `destructive` | Confirm Funding for a Transfer |
| `transfers.createTransfer` | `airwallex.api.transfers.createTransfer` | `destructive` | Create a Transfer |
| `transfers.listTransfers` | `airwallex.api.transfers.listTransfers` | `read` | List all Transfers |
| `transfers.retrieveTransfer` | `airwallex.api.transfers.retrieveTransfer` | `read` | Retrieve a Transfer |
| `transfers.transfersCancel` | `airwallex.api.transfers.transfersCancel` | `destructive` | Cancel a Transfer |
| `transfers.transfersValidate` | `airwallex.api.transfers.transfersValidate` | `destructive` | Validate a Transfer |
| `usageEvents.ingest` | `airwallex.api.usageEvents.ingest` | `destructive` | Ingest a Usage Event |
| `userFieldValues.createUserFieldValue` | `airwallex.api.userFieldValues.createUserFieldValue` | `destructive` | Create user field value |
| `userFieldValues.deleteUserFieldValue` | `airwallex.api.userFieldValues.deleteUserFieldValue` | `destructive` | Delete user field value |
| `userFieldValues.listUserFieldValues` | `airwallex.api.userFieldValues.listUserFieldValues` | `read` | List user field values |
| `userFieldValues.retrieveUserFieldValue` | `airwallex.api.userFieldValues.retrieveUserFieldValue` | `read` | Get user field value |
| `userFieldValues.updateUserFieldValue` | `airwallex.api.userFieldValues.updateUserFieldValue` | `destructive` | Update user field value |
| `users.cancelUserInvitation` | `airwallex.api.users.cancelUserInvitation` | `destructive` | Cancel invitation |
| `users.listUsers` | `airwallex.api.users.listUsers` | `read` | List users |
| `users.resendUserInvitation` | `airwallex.api.users.resendUserInvitation` | `destructive` | Re-send invitation |
| `users.retrieveUser` | `airwallex.api.users.retrieveUser` | `read` | Get user |
| `users.sendUserInvitation` | `airwallex.api.users.sendUserInvitation` | `destructive` | Send invitation |
| `users.suspendUser` | `airwallex.api.users.suspendUser` | `destructive` | Suspend user |
| `users.unsuspendUser` | `airwallex.api.users.unsuspendUser` | `destructive` | Unsuspend user |
| `users.updateUser` | `airwallex.api.users.updateUser` | `destructive` | Update user |
| `vendors.createVendor` | `airwallex.api.vendors.createVendor` | `destructive` | Create a Vendor |
| `vendors.listVendors` | `airwallex.api.vendors.listVendors` | `read` | List all Vendors |
| `vendors.retrieveVendor` | `airwallex.api.vendors.retrieveVendor` | `read` | Retrieve a Vendor |
| `vendors.syncVendors` | `airwallex.api.vendors.syncVendors` | `destructive` | Update Vendor Sync Status |
| `watchlist.createWatchlist` | `airwallex.api.watchlist.createWatchlist` | `destructive` | Add an Item to the Watchlist |
| `watchlist.listWatchlist` | `airwallex.api.watchlist.listWatchlist` | `read` | List all Items |
| `watchlist.retrieveWatchlist` | `airwallex.api.watchlist.retrieveWatchlist` | `read` | Retrieve an Item |
| `watchlist.updateWatchlist` | `airwallex.api.watchlist.updateWatchlist` | `destructive` | Update an Item |
| `webhooks.createWebhook` | `airwallex.api.webhooks.createWebhook` | `destructive` | Create a Webhook |
| `webhooks.deleteWebhook` | `airwallex.api.webhooks.deleteWebhook` | `destructive` | Delete a Webhook |
| `webhooks.listWebhooks` | `airwallex.api.webhooks.listWebhooks` | `read` | List all Webhooks |
| `webhooks.retrieveWebhook` | `airwallex.api.webhooks.retrieveWebhook` | `read` | Retrieve a Webhook |
| `webhooks.updateWebhook` | `airwallex.api.webhooks.updateWebhook` | `destructive` | Update a Webhook |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/airwallex

## License

Apache-2.0
