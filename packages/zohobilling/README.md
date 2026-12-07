# @corsair-dev/zohobilling

Zoho Billing API integration for Corsair.

## Install

```bash
pnpm add @corsair-dev/zohobilling
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addOns.addComment` | `zohobilling.api.addOns.addComment` | `write` | Add a comment in Zoho Billing. |
| `addOns.create` | `zohobilling.api.addOns.create` | `write` | Create an addon in Zoho Billing. |
| `addOns.delete` | `zohobilling.api.addOns.delete` | `destructive` | Delete an addon in Zoho Billing. |
| `addOns.deleteComment` | `zohobilling.api.addOns.deleteComment` | `destructive` | Delete a comment in Zoho Billing. |
| `addOns.get` | `zohobilling.api.addOns.get` | `read` | Retrieve an addon in Zoho Billing. |
| `addOns.list` | `zohobilling.api.addOns.list` | `read` | List all addons in Zoho Billing. |
| `addOns.listComments` | `zohobilling.api.addOns.listComments` | `read` | List addon comments. |
| `addOns.markAsActive` | `zohobilling.api.addOns.markAsActive` | `write` | Mark as active in Zoho Billing. |
| `addOns.markAsInactive` | `zohobilling.api.addOns.markAsInactive` | `write` | Mark as inactive in Zoho Billing. |
| `addOns.update` | `zohobilling.api.addOns.update` | `write` | Update an addon in Zoho Billing. |
| `bankAccounts.getBankAccount` | `zohobilling.api.bankAccounts.getBankAccount` | `read` | Retrieve a bank account information. |
| `cards.delete` | `zohobilling.api.cards.delete` | `destructive` | Delete a credit card. |
| `cards.get` | `zohobilling.api.cards.get` | `read` | Retrieve a credit card information. |
| `cards.list` | `zohobilling.api.cards.list` | `read` | List all Active Credit Cards of a Customer. |
| `contactPersons.createContactPerson` | `zohobilling.api.contactPersons.createContactPerson` | `write` | Create a contact person. |
| `contactPersons.deleteContactPerson` | `zohobilling.api.contactPersons.deleteContactPerson` | `destructive` | Delete a contact person. |
| `contactPersons.getContactPerson` | `zohobilling.api.contactPersons.getContactPerson` | `read` | Retrieve a contact person. |
| `contactPersons.listContactPersons` | `zohobilling.api.contactPersons.listContactPersons` | `read` | List of all contact persons. |
| `contactPersons.updateContactPerson` | `zohobilling.api.contactPersons.updateContactPerson` | `write` | Update a contact person. |
| `coupons.bulkMarkSetsAsActive` | `zohobilling.api.coupons.bulkMarkSetsAsActive` | `write` | Bulk mark coupon sets as active. |
| `coupons.bulkMarkSetsAsInactive` | `zohobilling.api.coupons.bulkMarkSetsAsInactive` | `write` | Bulk mark coupon sets as inactive. |
| `coupons.create` | `zohobilling.api.coupons.create` | `write` | Create an coupon in Zoho Billing. |
| `coupons.delete` | `zohobilling.api.coupons.delete` | `destructive` | Delete a coupon in Zoho Billing. |
| `coupons.get` | `zohobilling.api.coupons.get` | `read` | Retrieve a coupon in Zoho Billing. |
| `coupons.list` | `zohobilling.api.coupons.list` | `read` | List all coupons in Zoho Billing. |
| `coupons.markAsActive` | `zohobilling.api.coupons.markAsActive` | `write` | Mark as active in Zoho Billing. |
| `coupons.markAsInactive` | `zohobilling.api.coupons.markAsInactive` | `write` | Mark as inactive in Zoho Billing. |
| `coupons.markSetAsActive` | `zohobilling.api.coupons.markSetAsActive` | `write` | Mark coupon set as active. |
| `coupons.markSetAsInactive` | `zohobilling.api.coupons.markSetAsInactive` | `write` | Mark coupon set as inactive. |
| `coupons.update` | `zohobilling.api.coupons.update` | `write` | Update a coupon in Zoho Billing. |
| `creditNotes.applyCreditNoteToInvoices` | `zohobilling.api.creditNotes.applyCreditNoteToInvoices` | `destructive` | Apply Credits to Multiple Invoices. |
| `creditNotes.convertCreditNoteToOpen` | `zohobilling.api.creditNotes.convertCreditNoteToOpen` | `destructive` | Open a voided credit note. |
| `creditNotes.createCreditNote` | `zohobilling.api.creditNotes.createCreditNote` | `destructive` | Create a credit note. |
| `creditNotes.deleteCreditNote` | `zohobilling.api.creditNotes.deleteCreditNote` | `destructive` | Delete a credit note. |
| `creditNotes.emailCreditNote` | `zohobilling.api.creditNotes.emailCreditNote` | `destructive` | Email a credit note. |
| `creditNotes.getCreditNote` | `zohobilling.api.creditNotes.getCreditNote` | `read` | Retreive a credit note. |
| `creditNotes.voidCreditNote` | `zohobilling.api.creditNotes.voidCreditNote` | `destructive` | Void a credit note in Zoho Billing. |
| `customers.create` | `zohobilling.api.customers.create` | `write` | Create a customer in Zoho Billing. |
| `customers.delete` | `zohobilling.api.customers.delete` | `destructive` | Delete a customer in Zoho Billing. |
| `customers.get` | `zohobilling.api.customers.get` | `read` | Retrieve a customer. |
| `customers.getByReference` | `zohobilling.api.customers.getByReference` | `read` | Retrieve a customer Using CRM Reference. |
| `customers.list` | `zohobilling.api.customers.list` | `read` | List all customers in Zoho Billing. |
| `customers.listTransactions` | `zohobilling.api.customers.listTransactions` | `read` | List of transactions. |
| `customers.markAsActive` | `zohobilling.api.customers.markAsActive` | `write` | Mark as active in Zoho Billing. |
| `customers.markAsInactive` | `zohobilling.api.customers.markAsInactive` | `write` | Mark as inactive in Zoho Billing. |
| `customers.update` | `zohobilling.api.customers.update` | `write` | Update a customer in Zoho Billing. |
| `customModules.createCustomModule` | `zohobilling.api.customModules.createCustomModule` | `write` | Create a custom module. |
| `customModules.createCustomModuleRecord` | `zohobilling.api.customModules.createCustomModuleRecord` | `write` | Create a custom module record. |
| `customModules.deleteCustomModule` | `zohobilling.api.customModules.deleteCustomModule` | `destructive` | Delete a custom module. |
| `customModules.deleteCustomModuleRecord` | `zohobilling.api.customModules.deleteCustomModuleRecord` | `destructive` | Delete a custom module record. |
| `customModules.deleteMultipleCustomModuleRecords` | `zohobilling.api.customModules.deleteMultipleCustomModuleRecords` | `destructive` | Delete custom module records. |
| `customModules.getCustomModule` | `zohobilling.api.customModules.getCustomModule` | `read` | Get a custom module. |
| `customModules.getCustomModuleRecord` | `zohobilling.api.customModules.getCustomModuleRecord` | `read` | Get a custom module record. |
| `customModules.listCustomModuleRecords` | `zohobilling.api.customModules.listCustomModuleRecords` | `read` | List custom module records. |
| `customModules.listCustomModules` | `zohobilling.api.customModules.listCustomModules` | `read` | List custom modules. |
| `customModules.updateCustomModule` | `zohobilling.api.customModules.updateCustomModule` | `write` | Update a custom module. |
| `customModules.updateCustomModuleRecord` | `zohobilling.api.customModules.updateCustomModuleRecord` | `write` | Update a custom module record. |
| `customModules.updateMultipleCustomModuleRecords` | `zohobilling.api.customModules.updateMultipleCustomModuleRecords` | `write` | Bulk update custom module records. |
| `events.get` | `zohobilling.api.events.get` | `read` | Retrieve an event in Zoho Billing. |
| `events.list` | `zohobilling.api.events.list` | `read` | List of events in Zoho Billing. |
| `expenses.create` | `zohobilling.api.expenses.create` | `write` | Create an Expense in Zoho Billing. |
| `expenses.delete` | `zohobilling.api.expenses.delete` | `destructive` | Delete an Expense in Zoho Billing. |
| `expenses.get` | `zohobilling.api.expenses.get` | `read` | Retrieve an Expense. |
| `expenses.list` | `zohobilling.api.expenses.list` | `read` | List Expenses in Zoho Billing. |
| `expenses.update` | `zohobilling.api.expenses.update` | `write` | Update an Expense in Zoho Billing. |
| `hostedPages.createHostedPageInvoicePayment` | `zohobilling.api.hostedPages.createHostedPageInvoicePayment` | `write` | Record a Invoice Payment. |
| `hostedPages.createHostedPageSubscription` | `zohobilling.api.hostedPages.createHostedPageSubscription` | `write` | Create a subscription. |
| `hostedPages.createHostedPageToAddPaymentMethod` | `zohobilling.api.hostedPages.createHostedPageToAddPaymentMethod` | `write` | Associate a Payment method for a customer. |
| `hostedPages.createHostedPageToBuyOneTimeAddon` | `zohobilling.api.hostedPages.createHostedPageToBuyOneTimeAddon` | `write` | Buy one-time addon for a subscription. |
| `hostedPages.createHostedPageToUpdateCard` | `zohobilling.api.hostedPages.createHostedPageToUpdateCard` | `write` | Update card for a subscription. |
| `hostedPages.createHostedPageToUpdatePaymentMethod` | `zohobilling.api.hostedPages.createHostedPageToUpdatePaymentMethod` | `write` | Update customer payment details. |
| `hostedPages.createHostedPageToUpdateSubscription` | `zohobilling.api.hostedPages.createHostedPageToUpdateSubscription` | `write` | Update a subscription. |
| `hostedPages.getHostedPage` | `zohobilling.api.hostedPages.getHostedPage` | `read` | Retrieve a hosted page. |
| `hostedPages.listHostedPages` | `zohobilling.api.hostedPages.listHostedPages` | `read` | List of HostedPages. |
| `integration.importCustomerUsingCrmAccountId` | `zohobilling.api.integration.importCustomerUsingCrmAccountId` | `write` | Import a customer using the CRM account ID. |
| `integration.importCustomerUsingCrmContactId` | `zohobilling.api.integration.importCustomerUsingCrmContactId` | `write` | Import a customer using the CRM contact ID. |
| `invoices.addAttachmentTo` | `zohobilling.api.invoices.addAttachmentTo` | `write` | Add attachment to an invoice. |
| `invoices.addUsageChargesTo` | `zohobilling.api.invoices.addUsageChargesTo` | `destructive` | Add items to a pending invoice. |
| `invoices.applyCreditsTo` | `zohobilling.api.invoices.applyCreditsTo` | `write` | Apply Multiple Credits to Invoice. |
| `invoices.cancelWriteOff` | `zohobilling.api.invoices.cancelWriteOff` | `destructive` | Cancel write off in Zoho Billing. |
| `invoices.collectPayment` | `zohobilling.api.invoices.collectPayment` | `destructive` | Collect charge via bank account / credit card. |
| `invoices.convertToOpen` | `zohobilling.api.invoices.convertToOpen` | `write` | Convert to open in Zoho Billing. |
| `invoices.create` | `zohobilling.api.invoices.create` | `destructive` | Create an invoice in Zoho Billing. |
| `invoices.delete` | `zohobilling.api.invoices.delete` | `destructive` | Delete an invoice in Zoho Billing. |
| `invoices.deleteLineItemFrom` | `zohobilling.api.invoices.deleteLineItemFrom` | `destructive` | Delete items from a pending invoice. |
| `invoices.email` | `zohobilling.api.invoices.email` | `destructive` | Email an invoice in Zoho Billing. |
| `invoices.get` | `zohobilling.api.invoices.get` | `read` | Retrieve an invoice. |
| `invoices.list` | `zohobilling.api.invoices.list` | `read` | List all invoices in Zoho Billing. |
| `invoices.markAsVoid` | `zohobilling.api.invoices.markAsVoid` | `destructive` | Void an invoice in Zoho Billing. |
| `invoices.update` | `zohobilling.api.invoices.update` | `destructive` | Update an invoice in Zoho Billing. |
| `invoices.updateAddress` | `zohobilling.api.invoices.updateAddress` | `write` | Update address in Zoho Billing. |
| `invoices.updateCustomFieldsIn` | `zohobilling.api.invoices.updateCustomFieldsIn` | `write` | Update custom field in existing invoices. |
| `invoices.writeOff` | `zohobilling.api.invoices.writeOff` | `destructive` | Write off an invoice. |
| `items.create` | `zohobilling.api.items.create` | `write` | Create an Item in Zoho Billing. |
| `items.delete` | `zohobilling.api.items.delete` | `destructive` | Delete an item in Zoho Billing. |
| `items.get` | `zohobilling.api.items.get` | `read` | Retrieve an item in Zoho Billing. |
| `items.list` | `zohobilling.api.items.list` | `read` | List items in Zoho Billing. |
| `items.listDetails` | `zohobilling.api.items.listDetails` | `read` | Bulk fetch item details. |
| `items.markAsActive` | `zohobilling.api.items.markAsActive` | `write` | Mark as active in Zoho Billing. |
| `items.markAsInactive` | `zohobilling.api.items.markAsInactive` | `write` | Mark as inactive in Zoho Billing. |
| `items.update` | `zohobilling.api.items.update` | `write` | Update an item in Zoho Billing. |
| `organizations.create` | `zohobilling.api.organizations.create` | `write` | Create an organization. |
| `organizations.get` | `zohobilling.api.organizations.get` | `read` | Get an organization. |
| `organizations.list` | `zohobilling.api.organizations.list` | `read` | List organizations in Zoho Billing. |
| `organizations.update` | `zohobilling.api.organizations.update` | `write` | Update an organization. |
| `paymentLinks.cancelPaymentLink` | `zohobilling.api.paymentLinks.cancelPaymentLink` | `destructive` | Cancel a payment link. |
| `paymentLinks.createPaymentLink` | `zohobilling.api.paymentLinks.createPaymentLink` | `write` | Create a payment link. |
| `paymentLinks.deletePaymentLink` | `zohobilling.api.paymentLinks.deletePaymentLink` | `destructive` | Delete a Payment Link. |
| `paymentLinks.getPaymentLink` | `zohobilling.api.paymentLinks.getPaymentLink` | `read` | Retrieve a Payment link. |
| `paymentLinks.listPaymentLinks` | `zohobilling.api.paymentLinks.listPaymentLinks` | `read` | List payment links in Zoho Billing. |
| `paymentLinks.updatePaymentLink` | `zohobilling.api.paymentLinks.updatePaymentLink` | `write` | Update a Payment Link. |
| `payments.create` | `zohobilling.api.payments.create` | `destructive` | Create a payment in Zoho Billing. |
| `payments.delete` | `zohobilling.api.payments.delete` | `destructive` | Delete a payment in Zoho Billing. |
| `payments.get` | `zohobilling.api.payments.get` | `read` | Retrieve a payment in Zoho Billing. |
| `payments.list` | `zohobilling.api.payments.list` | `read` | List payments in Zoho Billing. |
| `payments.update` | `zohobilling.api.payments.update` | `destructive` | Update a payment in Zoho Billing. |
| `plans.addComment` | `zohobilling.api.plans.addComment` | `write` | Add a comment in Zoho Billing. |
| `plans.create` | `zohobilling.api.plans.create` | `write` | Create a plan in Zoho Billing. |
| `plans.delete` | `zohobilling.api.plans.delete` | `destructive` | Delete a plan in Zoho Billing. |
| `plans.deleteComment` | `zohobilling.api.plans.deleteComment` | `destructive` | Delete a comment in Zoho Billing. |
| `plans.get` | `zohobilling.api.plans.get` | `read` | Retrieve a plan in Zoho Billing. |
| `plans.list` | `zohobilling.api.plans.list` | `read` | List all plans in Zoho Billing. |
| `plans.listComments` | `zohobilling.api.plans.listComments` | `read` | List plan comments in Zoho Billing. |
| `plans.markAsActive` | `zohobilling.api.plans.markAsActive` | `write` | Mark as active in Zoho Billing. |
| `plans.markAsFree` | `zohobilling.api.plans.markAsFree` | `write` | Mark as free in Zoho Billing. |
| `plans.markAsInactive` | `zohobilling.api.plans.markAsInactive` | `write` | Mark as inactive in Zoho Billing. |
| `plans.markAsNonFree` | `zohobilling.api.plans.markAsNonFree` | `write` | Mark as non-free in Zoho Billing. |
| `plans.update` | `zohobilling.api.plans.update` | `write` | Update a plan in Zoho Billing. |
| `priceBooks.createPriceList` | `zohobilling.api.priceBooks.createPriceList` | `write` | Create a pricebook in Zoho Billing. |
| `priceBooks.deletePriceList` | `zohobilling.api.priceBooks.deletePriceList` | `destructive` | Delete a pricebook in Zoho Billing. |
| `priceBooks.deletePriceListItem` | `zohobilling.api.priceBooks.deletePriceListItem` | `destructive` | Delete a pricebook item. |
| `priceBooks.deletePriceListLineItem` | `zohobilling.api.priceBooks.deletePriceListLineItem` | `destructive` | Delete a pricebook line item. |
| `priceBooks.getPriceList` | `zohobilling.api.priceBooks.getPriceList` | `read` | Retrieve a pricebook. |
| `priceBooks.listPriceLists` | `zohobilling.api.priceBooks.listPriceLists` | `read` | List pricebooks in Zoho Billing. |
| `priceBooks.updatePriceListItem` | `zohobilling.api.priceBooks.updatePriceListItem` | `write` | Update a pricebook item. |
| `priceBooks.updatePriceListLineItem` | `zohobilling.api.priceBooks.updatePriceListLineItem` | `write` | Update a pricebook line item. |
| `products.create` | `zohobilling.api.products.create` | `write` | Create a product in Zoho Billing. |
| `products.delete` | `zohobilling.api.products.delete` | `destructive` | Delete a product in Zoho Billing. |
| `products.get` | `zohobilling.api.products.get` | `read` | Retrieve a product in Zoho Billing. |
| `products.list` | `zohobilling.api.products.list` | `read` | List of all products. |
| `products.markAsActive` | `zohobilling.api.products.markAsActive` | `write` | Mark as active in Zoho Billing. |
| `products.markAsInactive` | `zohobilling.api.products.markAsInactive` | `write` | Mark as inactive in Zoho Billing. |
| `products.update` | `zohobilling.api.products.update` | `write` | Update a product in Zoho Billing. |
| `products.updateEmailTemplates` | `zohobilling.api.products.updateEmailTemplates` | `destructive` | Update email templates. |
| `projects.assignUsersTo` | `zohobilling.api.projects.assignUsersTo` | `write` | Assign users in Zoho Billing. |
| `projects.clone` | `zohobilling.api.projects.clone` | `write` | Clone a project in Zoho Billing. |
| `projects.create` | `zohobilling.api.projects.create` | `write` | Create a project in Zoho Billing. |
| `projects.createTaskIn` | `zohobilling.api.projects.createTaskIn` | `write` | Add a project task in Zoho Billing. |
| `projects.delete` | `zohobilling.api.projects.delete` | `destructive` | Delete project in Zoho Billing. |
| `projects.deleteComment` | `zohobilling.api.projects.deleteComment` | `destructive` | Delete comment in Zoho Billing. |
| `projects.deleteTask` | `zohobilling.api.projects.deleteTask` | `destructive` | Delete a project Task. |
| `projects.get` | `zohobilling.api.projects.get` | `read` | Get a project in Zoho Billing. |
| `projects.getTask` | `zohobilling.api.projects.getTask` | `read` | Get a project task in Zoho Billing. |
| `projects.getUser` | `zohobilling.api.projects.getUser` | `read` | Get a User in Zoho Billing. |
| `projects.inviteUserTo` | `zohobilling.api.projects.inviteUserTo` | `write` | Invite user in Zoho Billing. |
| `projects.list` | `zohobilling.api.projects.list` | `read` | List projects in Zoho Billing. |
| `projects.listComments` | `zohobilling.api.projects.listComments` | `read` | List comments in Zoho Billing. |
| `projects.listInvoices` | `zohobilling.api.projects.listInvoices` | `read` | List invoices in Zoho Billing. |
| `projects.listTasks` | `zohobilling.api.projects.listTasks` | `read` | List project tasks in Zoho Billing. |
| `projects.listUsers` | `zohobilling.api.projects.listUsers` | `read` | List Users in Zoho Billing. |
| `projects.markAsActive` | `zohobilling.api.projects.markAsActive` | `write` | Activate a project in Zoho Billing. |
| `projects.markAsInactive` | `zohobilling.api.projects.markAsInactive` | `write` | Deactivate a project. |
| `projects.postCommentOn` | `zohobilling.api.projects.postCommentOn` | `write` | Post comment in Zoho Billing. |
| `projects.removeUserFrom` | `zohobilling.api.projects.removeUserFrom` | `destructive` | Delete user in Zoho Billing. |
| `projects.update` | `zohobilling.api.projects.update` | `write` | Update a project in Zoho Billing. |
| `projects.updateTask` | `zohobilling.api.projects.updateTask` | `write` | Update a project task. |
| `projects.updateUser` | `zohobilling.api.projects.updateUser` | `write` | Update user in Zoho Billing. |
| `quotes.addCommentTo` | `zohobilling.api.quotes.addCommentTo` | `write` | Add Comments in Zoho Billing. |
| `quotes.create` | `zohobilling.api.quotes.create` | `write` | Create a Quote in Zoho Billing. |
| `quotes.delete` | `zohobilling.api.quotes.delete` | `destructive` | Delete a Quote in Zoho Billing. |
| `quotes.deleteComment` | `zohobilling.api.quotes.deleteComment` | `destructive` | Delete a comment in Zoho Billing. |
| `quotes.email` | `zohobilling.api.quotes.email` | `destructive` | Email a quote in Zoho Billing. |
| `quotes.emailMultiple` | `zohobilling.api.quotes.emailMultiple` | `destructive` | Email multiple quotes. |
| `quotes.exportAndPrint` | `zohobilling.api.quotes.exportAndPrint` | `read` | Bulk print Quotes in Zoho Billing. |
| `quotes.exportAsPdf` | `zohobilling.api.quotes.exportAsPdf` | `read` | Bulk export quotes in Zoho Billing. |
| `quotes.get` | `zohobilling.api.quotes.get` | `read` | Retrieve a Quote in Zoho Billing. |
| `quotes.getEmailContent` | `zohobilling.api.quotes.getEmailContent` | `read` | Get quote email content. |
| `quotes.list` | `zohobilling.api.quotes.list` | `read` | List Quotes in Zoho Billing. |
| `quotes.listComments` | `zohobilling.api.quotes.listComments` | `read` | List quote comments & history. |
| `quotes.listTemplates` | `zohobilling.api.quotes.listTemplates` | `read` | List quote templates. |
| `quotes.markAsAccepted` | `zohobilling.api.quotes.markAsAccepted` | `write` | Mark a Quote as accepted. |
| `quotes.markAsDeclined` | `zohobilling.api.quotes.markAsDeclined` | `write` | Mark a Quote as declined. |
| `quotes.markAsSent` | `zohobilling.api.quotes.markAsSent` | `write` | Mark a Quote as sent. |
| `quotes.update` | `zohobilling.api.quotes.update` | `write` | Update a Quote in Zoho Billing. |
| `quotes.updateComment` | `zohobilling.api.quotes.updateComment` | `write` | Update comment in Zoho Billing. |
| `quotes.updateTemplate` | `zohobilling.api.quotes.updateTemplate` | `write` | Update quote template. |
| `recurringExpenses.createRecurringExpense` | `zohobilling.api.recurringExpenses.createRecurringExpense` | `write` | Create a recurring expense. |
| `recurringExpenses.deleteRecurringExpense` | `zohobilling.api.recurringExpenses.deleteRecurringExpense` | `destructive` | Delete a recurring expense. |
| `recurringExpenses.getRecurringExpense` | `zohobilling.api.recurringExpenses.getRecurringExpense` | `read` | Retrieve a recurring expense. |
| `recurringExpenses.listChildExpensesRecurringExpense` | `zohobilling.api.recurringExpenses.listChildExpensesRecurringExpense` | `read` | List child expenses created. |
| `recurringExpenses.listRecurringExpenseHistory` | `zohobilling.api.recurringExpenses.listRecurringExpenseHistory` | `read` | List recurring expense history. |
| `recurringExpenses.listRecurringExpenses` | `zohobilling.api.recurringExpenses.listRecurringExpenses` | `read` | List recurring expenses. |
| `recurringExpenses.resumeRecurringExpense` | `zohobilling.api.recurringExpenses.resumeRecurringExpense` | `write` | Resume a recurring Expense. |
| `recurringExpenses.stopRecurringExpense` | `zohobilling.api.recurringExpenses.stopRecurringExpense` | `write` | Stop a recurring expense. |
| `recurringExpenses.updateRecurringExpense` | `zohobilling.api.recurringExpenses.updateRecurringExpense` | `write` | Update a recurring expense. |
| `refunds.get` | `zohobilling.api.refunds.get` | `read` | Retrieve refund details. |
| `refunds.refundCreditNote` | `zohobilling.api.refunds.refundCreditNote` | `destructive` | Refund a credit note. |
| `refunds.refundPayment` | `zohobilling.api.refunds.refundPayment` | `destructive` | Refund a payment in Zoho Billing. |
| `reportingTags.createReportingTag` | `zohobilling.api.reportingTags.createReportingTag` | `write` | Create Reporting Tag. |
| `reportingTags.deleteReportingTag` | `zohobilling.api.reportingTags.deleteReportingTag` | `destructive` | Delete a reporting tag. |
| `reportingTags.listReportingTagOptions` | `zohobilling.api.reportingTags.listReportingTagOptions` | `read` | Get all Options in Zoho Billing. |
| `reportingTags.listReportingTagOptionsWithCriteria` | `zohobilling.api.reportingTags.listReportingTagOptionsWithCriteria` | `read` | Get Reporting Tags Options Detail Page. |
| `reportingTags.listReportingTags` | `zohobilling.api.reportingTags.listReportingTags` | `read` | List of all Reporting Tags. |
| `reportingTags.markReportingTagAsActive` | `zohobilling.api.reportingTags.markReportingTagAsActive` | `write` | Mark Reporting Tag as active. |
| `reportingTags.markReportingTagAsInactive` | `zohobilling.api.reportingTags.markReportingTagAsInactive` | `write` | Mark Reporting Tag as inactive. |
| `reportingTags.markReportingTagOptionAsActive` | `zohobilling.api.reportingTags.markReportingTagOptionAsActive` | `write` | Mark an option as active. |
| `reportingTags.markReportingTagOptionAsDefault` | `zohobilling.api.reportingTags.markReportingTagOptionAsDefault` | `write` | Mark an option as default for a reporting tag. |
| `reportingTags.markReportingTagOptionAsInactive` | `zohobilling.api.reportingTags.markReportingTagOptionAsInactive` | `write` | Mark an option as inactive. |
| `reportingTags.reorderReportingTags` | `zohobilling.api.reportingTags.reorderReportingTags` | `write` | Reorder Reporting Tags. |
| `reportingTags.updateReportingTag` | `zohobilling.api.reportingTags.updateReportingTag` | `write` | Update Reporting Tag. |
| `reportingTags.updateReportingTagCriteria` | `zohobilling.api.reportingTags.updateReportingTagCriteria` | `write` | Update Reporting Tag - Visibility Conditions. |
| `reportingTags.updateReportingTagOptions` | `zohobilling.api.reportingTags.updateReportingTagOptions` | `write` | Update Reporting Tag Options. |
| `settings.getChurnMessagePreferences` | `zohobilling.api.settings.getChurnMessagePreferences` | `read` | Retrieve Churn Message preferences. |
| `settings.listTaxAuthorities` | `zohobilling.api.settings.listTaxAuthorities` | `read` | Retrieve list of tax Authorities. |
| `settings.listTaxes` | `zohobilling.api.settings.listTaxes` | `read` | Retrieve list of taxes. |
| `settings.listTaxExemptions` | `zohobilling.api.settings.listTaxExemptions` | `read` | Retrieve list of tax Exemptions. |
| `subscriptions.addChargeTo` | `zohobilling.api.subscriptions.addChargeTo` | `destructive` | Add Charge in Zoho Billing. |
| `subscriptions.addContactPersonTo` | `zohobilling.api.subscriptions.addContactPersonTo` | `destructive` | Add contact person in Zoho Billing. |
| `subscriptions.addNotes` | `zohobilling.api.subscriptions.addNotes` | `destructive` | Add a note in Zoho Billing. |
| `subscriptions.applyCouponTo` | `zohobilling.api.subscriptions.applyCouponTo` | `destructive` | Associate a coupon in Zoho Billing. |
| `subscriptions.buyOneTimeAddon` | `zohobilling.api.subscriptions.buyOneTimeAddon` | `destructive` | Buy one-time addon in Zoho Billing. |
| `subscriptions.cancel` | `zohobilling.api.subscriptions.cancel` | `destructive` | Cancel a subscription. |
| `subscriptions.create` | `zohobilling.api.subscriptions.create` | `destructive` | Create a subscription. |
| `subscriptions.delete` | `zohobilling.api.subscriptions.delete` | `destructive` | Delete a subscription. |
| `subscriptions.deleteManyScheduledChanges` | `zohobilling.api.subscriptions.deleteManyScheduledChanges` | `destructive` | Delete Scheduled Changes. |
| `subscriptions.deleteNotes` | `zohobilling.api.subscriptions.deleteNotes` | `destructive` | Delete a note in Zoho Billing. |
| `subscriptions.disableMeteredBilling` | `zohobilling.api.subscriptions.disableMeteredBilling` | `destructive` | Disable Metered Billing. |
| `subscriptions.enableMeteredBilling` | `zohobilling.api.subscriptions.enableMeteredBilling` | `destructive` | Enable Metered Billing. |
| `subscriptions.extendBillingCycle` | `zohobilling.api.subscriptions.extendBillingCycle` | `destructive` | Extend Billing Cycles. |
| `subscriptions.get` | `zohobilling.api.subscriptions.get` | `read` | Retrieve a subscription. |
| `subscriptions.getCustomFields` | `zohobilling.api.subscriptions.getCustomFields` | `read` | Get Custom Fields in Zoho Billing. |
| `subscriptions.list` | `zohobilling.api.subscriptions.list` | `read` | List all subscriptions. |
| `subscriptions.listNotes` | `zohobilling.api.subscriptions.listNotes` | `read` | List Notes in Zoho Billing. |
| `subscriptions.listRecentActivities` | `zohobilling.api.subscriptions.listRecentActivities` | `read` | Subscription Activities. |
| `subscriptions.pause` | `zohobilling.api.subscriptions.pause` | `destructive` | Pause a Subscription. |
| `subscriptions.postponeRenewal` | `zohobilling.api.subscriptions.postponeRenewal` | `destructive` | Postpone renewal in Zoho Billing. |
| `subscriptions.reactivate` | `zohobilling.api.subscriptions.reactivate` | `destructive` | Reactivate subscription. |
| `subscriptions.removeCard` | `zohobilling.api.subscriptions.removeCard` | `destructive` | Remove Card in Zoho Billing. |
| `subscriptions.removeCouponFrom` | `zohobilling.api.subscriptions.removeCouponFrom` | `destructive` | Remove a coupon in Zoho Billing. |
| `subscriptions.resume` | `zohobilling.api.subscriptions.resume` | `destructive` | Resume a Subscription. |
| `subscriptions.setAutoCollectMode` | `zohobilling.api.subscriptions.setAutoCollectMode` | `destructive` | Change to Online/Offline mode. |
| `subscriptions.update` | `zohobilling.api.subscriptions.update` | `destructive` | Update a subscription. |
| `subscriptions.updateCard` | `zohobilling.api.subscriptions.updateCard` | `destructive` | Update Card in Zoho Billing. |
| `subscriptions.updateCustomFieldsIn` | `zohobilling.api.subscriptions.updateCustomFieldsIn` | `destructive` | Update Custom Fields. |
| `subscriptions.updatePlanDescriptionIn` | `zohobilling.api.subscriptions.updatePlanDescriptionIn` | `destructive` | Add/Edit description for a item in line items list. |
| `subscriptions.updateReference` | `zohobilling.api.subscriptions.updateReference` | `destructive` | Update Reference in Zoho Billing. |
| `subscriptions.updateSalesperson` | `zohobilling.api.subscriptions.updateSalesperson` | `destructive` | Update Sales Person. |
| `subscriptions.viewScheduledChanges` | `zohobilling.api.subscriptions.viewScheduledChanges` | `read` | View Scheduled Changes. |
| `tasks.add` | `zohobilling.api.tasks.add` | `write` | Add a task in Zoho Billing. |
| `tasks.addAttachmentTo` | `zohobilling.api.tasks.addAttachmentTo` | `write` | Add attachment to task. |
| `tasks.addCommentTo` | `zohobilling.api.tasks.addCommentTo` | `write` | Add comment to task. |
| `tasks.delete` | `zohobilling.api.tasks.delete` | `destructive` | Delete a tasks in Zoho Billing. |
| `tasks.deleteComment` | `zohobilling.api.tasks.deleteComment` | `destructive` | Delete comment of task. |
| `tasks.deleteDocument` | `zohobilling.api.tasks.deleteDocument` | `destructive` | Delete document of task. |
| `tasks.deleteManyMultiple` | `zohobilling.api.tasks.deleteManyMultiple` | `destructive` | Delete tasks in Zoho Billing. |
| `tasks.get` | `zohobilling.api.tasks.get` | `read` | Get a task in Zoho Billing. |
| `tasks.getDocument` | `zohobilling.api.tasks.getDocument` | `read` | Get document of task. |
| `tasks.list` | `zohobilling.api.tasks.list` | `read` | List tasks in Zoho Billing. |
| `tasks.listComments` | `zohobilling.api.tasks.listComments` | `read` | List comments of task. |
| `tasks.markAsCompleted` | `zohobilling.api.tasks.markAsCompleted` | `write` | Mark task as completed. |
| `tasks.markAsOngoing` | `zohobilling.api.tasks.markAsOngoing` | `write` | Mark task as ongoing. |
| `tasks.markAsOpen` | `zohobilling.api.tasks.markAsOpen` | `write` | Mark task as open in Zoho Billing. |
| `tasks.update` | `zohobilling.api.tasks.update` | `write` | Update a tasks in Zoho Billing. |
| `tasks.updateCompletionPercentage` | `zohobilling.api.tasks.updateCompletionPercentage` | `write` | Update completed percentage. |
| `tasks.updateMultiple` | `zohobilling.api.tasks.updateMultiple` | `write` | Update tasks in Zoho Billing. |
| `timeEntries.deleteManyMultipleTimeEntries` | `zohobilling.api.timeEntries.deleteManyMultipleTimeEntries` | `destructive` | Delete time entries. |
| `timeEntries.deleteTimeEntry` | `zohobilling.api.timeEntries.deleteTimeEntry` | `destructive` | Delete time entry in Zoho Billing. |
| `timeEntries.getCurrentRunningTimer` | `zohobilling.api.timeEntries.getCurrentRunningTimer` | `read` | Get timer in Zoho Billing. |
| `timeEntries.getTimeEntry` | `zohobilling.api.timeEntries.getTimeEntry` | `read` | Get a time entry in Zoho Billing. |
| `timeEntries.listTimeEntries` | `zohobilling.api.timeEntries.listTimeEntries` | `read` | List time entries in Zoho Billing. |
| `timeEntries.logTimeEntry` | `zohobilling.api.timeEntries.logTimeEntry` | `write` | Log time entries in Zoho Billing. |
| `timeEntries.startTimeEntryTimer` | `zohobilling.api.timeEntries.startTimeEntryTimer` | `write` | Start timer in Zoho Billing. |
| `timeEntries.stopTimeEntryTimer` | `zohobilling.api.timeEntries.stopTimeEntryTimer` | `write` | Stop timer in Zoho Billing. |
| `timeEntries.updateTimeEntry` | `zohobilling.api.timeEntries.updateTimeEntry` | `write` | Update time entry in Zoho Billing. |
| `unbilledCharges.convertUnbilledChargeToInvoice` | `zohobilling.api.unbilledCharges.convertUnbilledChargeToInvoice` | `destructive` | Convert unbilled charge to invoice. |
| `unbilledCharges.deleteUnbilledCharge` | `zohobilling.api.unbilledCharges.deleteUnbilledCharge` | `destructive` | Delete unbilled charge. |
| `unbilledCharges.getUnbilledCharge` | `zohobilling.api.unbilledCharges.getUnbilledCharge` | `read` | Retrieve an unbilled charge. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohobilling

## License

Apache-2.0
