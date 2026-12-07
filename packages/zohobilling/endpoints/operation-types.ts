// Generated from ZohoBilling's OpenAPI spec (https://www.zoho.com/billing/api/v1/openapi-all.zip,
// fetched 2026-12-08); zohobilling-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type ZohoBillingJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoBillingJsonValue[]
	| { [key: string]: ZohoBillingJsonValue | undefined };

export const ZOHOBILLING_OPERATION_IDS = [
	'addOns.addComment',
	'addOns.create',
	'addOns.delete',
	'addOns.deleteComment',
	'addOns.get',
	'addOns.list',
	'addOns.listComments',
	'addOns.markAsActive',
	'addOns.markAsInactive',
	'addOns.update',
	'bankAccounts.getBankAccount',
	'cards.delete',
	'cards.get',
	'cards.list',
	'contactPersons.createContactPerson',
	'contactPersons.deleteContactPerson',
	'contactPersons.getContactPerson',
	'contactPersons.listContactPersons',
	'contactPersons.updateContactPerson',
	'coupons.bulkMarkSetsAsActive',
	'coupons.bulkMarkSetsAsInactive',
	'coupons.create',
	'coupons.delete',
	'coupons.get',
	'coupons.list',
	'coupons.markAsActive',
	'coupons.markAsInactive',
	'coupons.markSetAsActive',
	'coupons.markSetAsInactive',
	'coupons.update',
	'creditNotes.applyCreditNoteToInvoices',
	'creditNotes.convertCreditNoteToOpen',
	'creditNotes.createCreditNote',
	'creditNotes.deleteCreditNote',
	'creditNotes.emailCreditNote',
	'creditNotes.getCreditNote',
	'creditNotes.voidCreditNote',
	'customModules.createCustomModule',
	'customModules.createCustomModuleRecord',
	'customModules.deleteCustomModule',
	'customModules.deleteCustomModuleRecord',
	'customModules.deleteMultipleCustomModuleRecords',
	'customModules.getCustomModule',
	'customModules.getCustomModuleRecord',
	'customModules.listCustomModuleRecords',
	'customModules.listCustomModules',
	'customModules.updateCustomModule',
	'customModules.updateCustomModuleRecord',
	'customModules.updateMultipleCustomModuleRecords',
	'customers.create',
	'customers.delete',
	'customers.get',
	'customers.getByReference',
	'customers.list',
	'customers.listTransactions',
	'customers.markAsActive',
	'customers.markAsInactive',
	'customers.update',
	'events.get',
	'events.list',
	'expenses.create',
	'expenses.delete',
	'expenses.get',
	'expenses.list',
	'expenses.update',
	'hostedPages.createHostedPageInvoicePayment',
	'hostedPages.createHostedPageSubscription',
	'hostedPages.createHostedPageToAddPaymentMethod',
	'hostedPages.createHostedPageToBuyOneTimeAddon',
	'hostedPages.createHostedPageToUpdateCard',
	'hostedPages.createHostedPageToUpdatePaymentMethod',
	'hostedPages.createHostedPageToUpdateSubscription',
	'hostedPages.getHostedPage',
	'hostedPages.listHostedPages',
	'integration.importCustomerUsingCrmAccountId',
	'integration.importCustomerUsingCrmContactId',
	'invoices.addAttachmentTo',
	'invoices.addUsageChargesTo',
	'invoices.applyCreditsTo',
	'invoices.cancelWriteOff',
	'invoices.collectPayment',
	'invoices.convertToOpen',
	'invoices.create',
	'invoices.delete',
	'invoices.deleteLineItemFrom',
	'invoices.email',
	'invoices.get',
	'invoices.list',
	'invoices.markAsVoid',
	'invoices.update',
	'invoices.updateAddress',
	'invoices.updateCustomFieldsIn',
	'invoices.writeOff',
	'items.create',
	'items.delete',
	'items.get',
	'items.list',
	'items.listDetails',
	'items.markAsActive',
	'items.markAsInactive',
	'items.update',
	'organizations.create',
	'organizations.get',
	'organizations.list',
	'organizations.update',
	'paymentLinks.cancelPaymentLink',
	'paymentLinks.createPaymentLink',
	'paymentLinks.deletePaymentLink',
	'paymentLinks.getPaymentLink',
	'paymentLinks.listPaymentLinks',
	'paymentLinks.updatePaymentLink',
	'payments.create',
	'payments.delete',
	'payments.get',
	'payments.list',
	'payments.update',
	'plans.addComment',
	'plans.create',
	'plans.delete',
	'plans.deleteComment',
	'plans.get',
	'plans.list',
	'plans.listComments',
	'plans.markAsActive',
	'plans.markAsFree',
	'plans.markAsInactive',
	'plans.markAsNonFree',
	'plans.update',
	'priceBooks.createPriceList',
	'priceBooks.deletePriceList',
	'priceBooks.deletePriceListItem',
	'priceBooks.deletePriceListLineItem',
	'priceBooks.getPriceList',
	'priceBooks.listPriceLists',
	'priceBooks.updatePriceListItem',
	'priceBooks.updatePriceListLineItem',
	'products.create',
	'products.delete',
	'products.get',
	'products.list',
	'products.markAsActive',
	'products.markAsInactive',
	'products.update',
	'products.updateEmailTemplates',
	'projects.assignUsersTo',
	'projects.clone',
	'projects.create',
	'projects.createTaskIn',
	'projects.delete',
	'projects.deleteComment',
	'projects.deleteTask',
	'projects.get',
	'projects.getTask',
	'projects.getUser',
	'projects.inviteUserTo',
	'projects.list',
	'projects.listComments',
	'projects.listInvoices',
	'projects.listTasks',
	'projects.listUsers',
	'projects.markAsActive',
	'projects.markAsInactive',
	'projects.postCommentOn',
	'projects.removeUserFrom',
	'projects.update',
	'projects.updateTask',
	'projects.updateUser',
	'quotes.addCommentTo',
	'quotes.create',
	'quotes.delete',
	'quotes.deleteComment',
	'quotes.email',
	'quotes.emailMultiple',
	'quotes.exportAndPrint',
	'quotes.exportAsPdf',
	'quotes.get',
	'quotes.getEmailContent',
	'quotes.list',
	'quotes.listComments',
	'quotes.listTemplates',
	'quotes.markAsAccepted',
	'quotes.markAsDeclined',
	'quotes.markAsSent',
	'quotes.update',
	'quotes.updateComment',
	'quotes.updateTemplate',
	'recurringExpenses.createRecurringExpense',
	'recurringExpenses.deleteRecurringExpense',
	'recurringExpenses.getRecurringExpense',
	'recurringExpenses.listChildExpensesRecurringExpense',
	'recurringExpenses.listRecurringExpenseHistory',
	'recurringExpenses.listRecurringExpenses',
	'recurringExpenses.resumeRecurringExpense',
	'recurringExpenses.stopRecurringExpense',
	'recurringExpenses.updateRecurringExpense',
	'refunds.get',
	'refunds.refundCreditNote',
	'refunds.refundPayment',
	'reportingTags.createReportingTag',
	'reportingTags.deleteReportingTag',
	'reportingTags.listReportingTagOptionsWithCriteria',
	'reportingTags.listReportingTags',
	'reportingTags.markReportingTagAsActive',
	'reportingTags.markReportingTagAsInactive',
	'reportingTags.markReportingTagOptionAsDefault',
	'reportingTags.reorderReportingTags',
	'reportingTags.updateReportingTag',
	'reportingTags.updateReportingTagCriteria',
	'reportingTags.updateReportingTagOptions',
	'settings.getChurnMessagePreferences',
	'settings.listTaxAuthorities',
	'settings.listTaxExemptions',
	'settings.listTaxes',
	'subscriptions.addChargeTo',
	'subscriptions.addContactPersonTo',
	'subscriptions.addNotes',
	'subscriptions.applyCouponTo',
	'subscriptions.buyOneTimeAddon',
	'subscriptions.cancel',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.deleteManyScheduledChanges',
	'subscriptions.deleteNotes',
	'subscriptions.disableMeteredBilling',
	'subscriptions.enableMeteredBilling',
	'subscriptions.extendBillingCycle',
	'subscriptions.get',
	'subscriptions.getCustomFields',
	'subscriptions.list',
	'subscriptions.listNotes',
	'subscriptions.listRecentActivities',
	'subscriptions.pause',
	'subscriptions.postponeRenewal',
	'subscriptions.reactivate',
	'subscriptions.removeCard',
	'subscriptions.removeCouponFrom',
	'subscriptions.resume',
	'subscriptions.setAutoCollectMode',
	'subscriptions.update',
	'subscriptions.updateCard',
	'subscriptions.updateCustomFieldsIn',
	'subscriptions.updatePlanDescriptionIn',
	'subscriptions.updateReference',
	'subscriptions.updateSalesperson',
	'subscriptions.viewScheduledChanges',
	'tasks.add',
	'tasks.addAttachmentTo',
	'tasks.addCommentTo',
	'tasks.delete',
	'tasks.deleteComment',
	'tasks.deleteDocument',
	'tasks.deleteManyMultiple',
	'tasks.get',
	'tasks.getDocument',
	'tasks.list',
	'tasks.listComments',
	'tasks.markAsCompleted',
	'tasks.markAsOngoing',
	'tasks.markAsOpen',
	'tasks.update',
	'tasks.updateCompletionPercentage',
	'tasks.updateMultiple',
	'timeEntries.deleteManyMultipleTimeEntries',
	'timeEntries.deleteTimeEntry',
	'timeEntries.getCurrentRunningTimer',
	'timeEntries.getTimeEntry',
	'timeEntries.listTimeEntries',
	'timeEntries.logTimeEntry',
	'timeEntries.startTimeEntryTimer',
	'timeEntries.stopTimeEntryTimer',
	'timeEntries.updateTimeEntry',
	'unbilledCharges.convertUnbilledChargeToInvoice',
	'unbilledCharges.deleteUnbilledCharge',
	'unbilledCharges.getUnbilledCharge',
] as const;

export type ZohoBillingOperationId = (typeof ZOHOBILLING_OPERATION_IDS)[number];

/** Unique string of your choice which lets you identify this addon. */
export type ZohoBillingAddonsAddonCodeInput = string;

/** If the addon is to be associated with all plans, applicable_to_all_plans is set to <code>true</code>; otherwise, it is set to <code>false</code>. */
export type ZohoBillingAddonsApplicableToAllPlansInput = boolean;

/** Custom fields for a Addon. */
export type ZohoBillingAddonsCustomFieldsInput = Array<{
	label?: ZohoBillingAddonsLabelInput;
	value?: ZohoBillingAddonsValueInput;
}>;

/** Short description regarding the addon. */
export type ZohoBillingAddonsDescriptionInput = string;

/** Upper limit of the addon range. */
export type ZohoBillingAddonsEndQuantityInput = number;

/** HSN or SAC code for Goods/Services addon */
export type ZohoBillingAddonsHsnOrSacInput = string;

/** The billing frequency of the addon only if type is recurring and the values can be <code>monthly</code> or <code>yearly</code>. */
export type ZohoBillingAddonsIntervalUnitInput = string;

/** Tax preference for addon */
export type ZohoBillingAddonsItemTaxPreferencesInput = Array<{
	tax_specification?: ZohoBillingAddonsTaxSpecificationInput;
	tax_name?: ZohoBillingAddonsTaxNameInput;
	tax_percentage?: ZohoBillingAddonsTaxPercentageInput;
	tax_id?: ZohoBillingAddonsTaxIdInput;
}>;

/** Label of the Custom Field */
export type ZohoBillingAddonsLabelInput = string;

/** Name of your choice to be displayed in the interface and invoices. */
export type ZohoBillingAddonsNameInput = string;

/** The plan code of the plan to which the addon is to be applied. */
export type ZohoBillingAddonsPlanCodeInput = string;

/** Per unit cost of the addon for the selected range. For the "package" pricing scheme, this would be the price of the specified quantity of addons. */
export type ZohoBillingAddonsPriceInput = number;

/** Pricing type of the addon can be changed and the values are <code>unit</code>, <code>volume</code>, <code>tier</code> or <code>package</code>. To know more about pricing schemes click <a href="/billing/help/product-catalog/subscription-items/addons.html#pricing-schemes">here.</a> */
export type ZohoBillingAddonsPricingSchemeInput = string;

/** Product ID to which you want to associate this addon with. */
export type ZohoBillingAddonsProductIdInput = string;

/** Product type for UK Edition. */
export type ZohoBillingAddonsProductTypeInput = string;

/** Add SAT Item Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingAddonsSatItemKeyCodeInput = string;

/** Lower limit of the addon range. */
export type ZohoBillingAddonsStartQuantityInput = number;

/** Long Description regarding the plan. */
export type ZohoBillingAddonsStoreMarkupDescriptionInput = string;

/** ID of the Tag */
export type ZohoBillingAddonsTagIdInput = string;

/** Id of the Tag Option */
export type ZohoBillingAddonsTagOptionIdInput = string;

/** List of tags to be associated with the addon. You can create your own tags and associate them with the addon. This will help you to easily identify and filter addons based on the tags associated with them. */
export type ZohoBillingAddonsTagsInput = Array<{
	tag_id?: ZohoBillingAddonsTagIdInput;
	tag_option_id?: ZohoBillingAddonsTagOptionIdInput;
}>;

/** Unique code of the tax exemption. */
export type ZohoBillingAddonsTaxExemptionCodeInput = string;

/** Unique ID of the tax exemption. */
export type ZohoBillingAddonsTaxExemptionIdInput = string;

/** Tax ID to which you would like to associate with this addon. */
export type ZohoBillingAddonsTaxIdInput = string;

/** Name of the tax to which subscription is associated. */
export type ZohoBillingAddonsTaxNameInput = string;

/** Percentage of tax applied to the plan/addon */
export type ZohoBillingAddonsTaxPercentageInput = number;

/** Tax specification for the addon. It can be either <code>inter</code> or <code>intra</code>. */
export type ZohoBillingAddonsTaxSpecificationInput = string;

/** Indicates type of the addon. This could be either <code>recurring</code> or <code>one_time</code>. */
export type ZohoBillingAddonsTypeInput = string;

/** A name of your choice to refer to one unit of the addon. <code>Max-length [20]</code> */
export type ZohoBillingAddonsUnitNameInput = string;

/** Add Unit Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingAddonsUnitkeyCodeInput = string;

/** Value of the Custom Field */
export type ZohoBillingAddonsValueInput = string;

/** Time at which the contact person was created. */
export type ZohoBillingContactPersonsCreatedTimeInput = string;

/** Email ID of the contact person to whom notifications regarding the subscription needs to be sent. */
export type ZohoBillingContactPersonsEmailInput = string;

/** Customer's fax number. */
export type ZohoBillingContactPersonsFaxInput = string;

/** First name of the contact person. */
export type ZohoBillingContactPersonsFirstNameInput = string;

/** Last name of the contact person. */
export type ZohoBillingContactPersonsLastNameInput = string;

/** Mobile number of the contact person. */
export type ZohoBillingContactPersonsMobileInput = string;

/** Landline or fixed line number of the contact person. */
export type ZohoBillingContactPersonsPhoneInput = string;

/** Time at which the contact person details were last updated. */
export type ZohoBillingContactPersonsUpdatedTimeInput = string;

/** The addon code of the addon to which the coupon is to be applied. */
export type ZohoBillingCouponsAddonCodeInput = string;

/** The coupon can be applied to all one-time addons,all recurring addons,all addons, selected addons or none of the existing addons. The values can be <code>all_addons</code>, <code>all_recurring</code>,<code>all_onetime</code>, <code>none</code> or <code>select</code>. */
export type ZohoBillingCouponsApplyToAddonsInput = string;

/** The coupon can be applied to all existing plans, selected plans or none of the existing plans. The values can be <code>all</code>, <code>none</code> or <code>select</code>. */
export type ZohoBillingCouponsApplyToPlansInput = string;

/** Unique string of your choice which lets you identify this coupon. */
export type ZohoBillingCouponsCouponCodeInput = string;

/** A small description about the coupon. */
export type ZohoBillingCouponsDescriptionInput = string;

/** Percentage off or Flat rate discounts can be offered. The value can either be <code>flat</code> or <code>percentage</code>. */
export type ZohoBillingCouponsDiscountByInput = string;

/** Represents the coupon discount value, applied as either a percentage or a flat amount based on discount_by, and deducted from the total price of applicable plans/addons.For percentage discounts, the value should include the % symbol (e.g., 10%).For example,on Rs.1000,a 10% discount results in… */
export type ZohoBillingCouponsDiscountValueInput = number;

/** This indicates the number of times the coupon has to applied to the invoices generated for a particular subscription. */
export type ZohoBillingCouponsDurationInput = number;

/** Date on which the coupon expires. The coupon cannot be applied to new subscriptions after this date. However, coupons with <code>type</code>=<code>forever</code> already applied to subscriptions can still be redeemed. */
export type ZohoBillingCouponsExpiryAtInput = string;

/** Maximum number of subscriptions the coupon can be used for. The status of the coupon will be changed to <code>maxed_out</code> once this limit is reached. */
export type ZohoBillingCouponsMaxRedemptionInput = number;

/** Name of the coupon to be displayed in the interface and invoices. */
export type ZohoBillingCouponsNameInput = string;

/** The plan code of the plan to which the coupon is to be applied. */
export type ZohoBillingCouponsPlanCodeInput = string;

/** The Product ID of the product for which the coupon has to be created. */
export type ZohoBillingCouponsProductIdInput = string;

/** This indicates whether the coupon is to be applied only once, particular number of times or every time an invoice is raised for the subscription. It can either be <code>one_time</code>, <code>duration</code>, <code>forever</code>. */
export type ZohoBillingCouponsTypeInput = 'one_time' | 'duration' | 'forever';

/** Unique ID to denote the account. */
export type ZohoBillingCreditNotesAccountIdInput = string;

/** The body of the email. */
export type ZohoBillingCreditNotesBodyInput = string;

/** The email IDs that have to be copied when the credit note is to be mailed. */
export type ZohoBillingCreditNotesCcMailIdsInput = Array<string>;

/** Choose CFDI Reference Type. Allowed values:</br><code>return_of_merchandise</code>, <code>substitution_previous_cfdi</code>, <code>transfer_of_goods</code>, <code>invoice_generated_from_order</code>, <code>cfdi_for_advance</code>. */
export type ZohoBillingCreditNotesCfdiReferenceTypeInput = string;

/** Choose CFDI Usage. Allowed values:</br><code>acquisition_of_merchandise</code>, <code>return_discount_bonus</code>, <code>general_expense</code>, <code>buildings</code>, <code>furniture_office_equipment</code>, <code>transport_equipment</code>, <code>computer_equipmentdye_molds_tools</code>,… */
export type ZohoBillingCreditNotesCfdiUsageInput = string;

/** Unique code for the creditnote line item. */
export type ZohoBillingCreditNotesCodeInput = string;

/** Unique number generated (starts with CN) which will be displayed in the interface and credit notes. */
export type ZohoBillingCreditNotesCreditnoteNumberInput = string;

/** Customer ID of the customer for whom the credit note is raised. */
export type ZohoBillingCreditNotesCustomerIdInput = string;

/** The date on which credit note is raised. */
export type ZohoBillingCreditNotesDateInput = string;

/** A small description about the item. */
export type ZohoBillingCreditNotesDescriptionInput = string;

/** Exchange rate for the currency associated with the customer. */
export type ZohoBillingCreditNotesExchangeRateInput = string;

/** Set to true if you need to provide your own credit note number. */
export type ZohoBillingCreditNotesIgnoreAutoNumberGenerationInput = boolean;

/** Invoice ID of the required invoice. */
export type ZohoBillingCreditNotesInvoiceIdInput = string;

/** Custom fields for a item. */
export type ZohoBillingCreditNotesItemCustomFieldsInput = Array<{
	label?: ZohoBillingCreditNotesLabelInput;
	value?: ZohoBillingCreditNotesValueInput;
}>;

/** Label of the Custom Field */
export type ZohoBillingCreditNotesLabelInput = string;

/** A short note for the credit note. */
export type ZohoBillingCreditNotesNotesInput = string;

/** The price of the item included. */
export type ZohoBillingCreditNotesPriceInput = number;

/** Quantity of the item included. */
export type ZohoBillingCreditNotesQuantityInput = number;

/** Reference number generated for the payment. A string of your choice can also be used as the reference number. */
export type ZohoBillingCreditNotesReferenceNumberInput = string;

/** Add SAT Item Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingCreditNotesSatItemKeyCodeInput = string;

/** The subject of the email. */
export type ZohoBillingCreditNotesSubjectInput = string;

/** ID of the Tag */
export type ZohoBillingCreditNotesTagIdInput = string;

/** Id of the Tag Option */
export type ZohoBillingCreditNotesTagOptionIdInput = string;

/** List of tags associated with the item. */
export type ZohoBillingCreditNotesTagsInput = Array<{
	tag_id?: ZohoBillingCreditNotesTagIdInput;
	tag_option_id?: ZohoBillingCreditNotesTagOptionIdInput;
}>;

/** Unique code of the tax exemption. */
export type ZohoBillingCreditNotesTaxExemptionCodeInput = string;

/** Unique ID of the tax exemption. */
export type ZohoBillingCreditNotesTaxExemptionIdInput = string;

/** Unique to denote the tax associate dto the creditnote */
export type ZohoBillingCreditNotesTaxIdInput = string;

/** VAT treatment for the invoice .Choose whether the contact falls under: </br><code>home_country_mexico</code>,<code>border_region_mexico</code>,<code>non_mexico</code> supported only for <b>MX</b>. */
export type ZohoBillingCreditNotesTaxTreatmentInput = string;

/** ID of the TDS tax. */
export type ZohoBillingCreditNotesTdsTaxIdInput = string;

/** Unique ID of the creditnote template */
export type ZohoBillingCreditNotesTemplateIdInput = string;

/** Terms & condition to be displayed in the credit note. */
export type ZohoBillingCreditNotesTermsInput = string;

/** The email IDs to which the credit note is to be mailed. */
export type ZohoBillingCreditNotesToMailIdsInput = Array<string>;

/** Add SAT Unit Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingCreditNotesUnitkeyCodeInput = string;

/** Value of the Custom Field */
export type ZohoBillingCreditNotesValueInput = string;

/** Value of the custom Field */
export type ZohoBillingCustomModulesCfDebtAmountInput = number;

/** Reeccord IDs */
export type ZohoBillingCustomModulesModuleRecordIdsInput = string;

/** Name of the record */
export type ZohoBillingCustomModulesRecordNameInput = string;

/** Set to true if ACH payment is supported for the customer. */
export type ZohoBillingCustomersAchSupportedInput = boolean;

/** Attention of the customer's billing address. */
export type ZohoBillingCustomersAttentionInput = string;

/** Customer's billing address object. It contains <code>attention</code>,<code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code>,<code>country</code>, <code>state_code</code> and <code>fax</code>. */
export type ZohoBillingCustomersBillingAddressInput = {
	attention?: ZohoBillingCustomersAttentionInput;
	street?: ZohoBillingCustomersStreetInput;
	city?: ZohoBillingCustomersCityInput;
	state?: ZohoBillingCustomersStateInput;
	zip?: ZohoBillingCustomersZipInput;
	country?: ZohoBillingCustomersCountryInput;
	state_code?: ZohoBillingCustomersStateCodeInput;
	fax?: ZohoBillingCustomersFaxInput;
};

/** City of the customer's billing address. */
export type ZohoBillingCustomersCityInput = string;

/** Registered name of the company the customer represents. */
export type ZohoBillingCustomersCompanyNameInput = string;

/** Country of the customer's billing address. */
export type ZohoBillingCustomersCountryInput = string;

/** Unique Id used to denote the credit note template. */
export type ZohoBillingCustomersCreditnoteTemplateIdInput = string;

/** Currency code of the currency in which the customer wants to pay. If currency_code is not specified here, the currency chosen in your Zoho Billing organization will be used for billing. */
export type ZohoBillingCustomersCurrencyCodeInput = string;

/** Data type of the custom field. */
export type ZohoBillingCustomersDataTypeInput = string;

/** Customer's department. */
export type ZohoBillingCustomersDepartmentInput = string;

/** Customer's designation. */
export type ZohoBillingCustomersDesignationInput = string;

/** Name of the customer which will be displayed in the interface and invoices. */
export type ZohoBillingCustomersDisplayNameInput = string;

/** Email address of the customer. */
export type ZohoBillingCustomersEmailInput = string;

/** Facebook profile of the customer. */
export type ZohoBillingCustomersFacebookInput = string;

/** Fax number for the customer's billing address. */
export type ZohoBillingCustomersFaxInput = string;

/** First name of the customer. */
export type ZohoBillingCustomersFirstNameInput = string;

/** GSTIN Number for the customer. */
export type ZohoBillingCustomersGstNoInput = string;

/** GST Treatment for the customer.<br>Allowed values for <strong><code>gst_treatment</code></strong> : <br><code>business_gst</code>, <code>business_none</code>, <code>consumer</code>, <code>overseas</code><br> <code>business_gst</code> - For a GST Registered business owner.… */
export type ZohoBillingCustomersGstTreatmentInput = string;

/** Index of the custom field. It can hold any value from 1 to 10. */
export type ZohoBillingCustomersIndexInput = number;

/** Unique Id used to denote the invoice template. */
export type ZohoBillingCustomersInvoiceTemplateIdInput = string;

/** Is Client portal enabled for the customer. */
export type ZohoBillingCustomersIsPortalEnabledInput = boolean;

/** Set to true if customer's transactions must be tax inclusive. */
export type ZohoBillingCustomersIsTaxableInput = string;

/** Boolean to check if tax is registered. */
export type ZohoBillingCustomersIsTdsRegisteredInput = boolean;

/** Label of the custom field. */
export type ZohoBillingCustomersLabelInput = string;

/** Last name of the customer. */
export type ZohoBillingCustomersLastNameInput = string;

/** Customer's mobile phone number. */
export type ZohoBillingCustomersMobileInput = string;

/** A short note about the customer. */
export type ZohoBillingCustomersNotesInput = string;

/** Net payment term for the customer. */
export type ZohoBillingCustomersPaymentTermsInput = number;

/** Text field of payment terms. */
export type ZohoBillingCustomersPaymentTermsLabelInput = string;

/** Customer's landline or fixed-line number. */
export type ZohoBillingCustomersPhoneInput = string;

/** Customer's place of contact. */
export type ZohoBillingCustomersPlaceOfContactInput = string;

/** Salutation of the customer. */
export type ZohoBillingCustomersSalutationInput = string;

/** Customer's shipping address object. It contains <code>attention</code>,<code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code>,<code>country</code>, <code>state_code</code> and <code>fax</code>. */
export type ZohoBillingCustomersShippingAddressInput = {
	/** Attention of the customer's shipping address. */
	attention?: string;
	/** Name of the street of the customer's shipping address. */
	street?: string;
	/** Name of the city of the customer's shipping address. */
	city?: string;
	/** Name of the state of the customer's shipping address. */
	state?: string;
	/** Zip code of the customer's shipping address. */
	zip?: string;
	/** Country name of the customer's shipping address. */
	country?: string;
	/** State Code of the customer's shipping address. Find their region's code <a href="#state-codes">here</a> */
	state_code?: string;
	/** Fax number of the customer's shipping address. */
	fax?: string;
};

/** Skype ID of the customer */
export type ZohoBillingCustomersSkypeInput = string;

/** State of the customer's billing address. */
export type ZohoBillingCustomersStateInput = string;

/** State Code of the Customer's billing address. Find their region's code <a href="#state-codes">here</a> */
export type ZohoBillingCustomersStateCodeInput = string;

/** Street of the customer's billing address. */
export type ZohoBillingCustomersStreetInput = string;

/** ID of the Tag */
export type ZohoBillingCustomersTagIdInput = string;

/** Id of the Tag Option */
export type ZohoBillingCustomersTagOptionIdInput = string;

/** List of tags associated with the customer. A tag is a label that you can associate with customers to easily identify and categorize them. For example, you can create tags such as <code>High Value</code>, <code>Newsletter Subscriber</code>, <code>Trial</code> etc and associate them with customers… */
export type ZohoBillingCustomersTagsInput = Array<{
	tag_id?: ZohoBillingCustomersTagIdInput;
	tag_option_id?: ZohoBillingCustomersTagOptionIdInput;
}>;

/** Unique ID of the tax authority. Tax authority depends on the location of the customer. For example, if the customer is located in NY, then the tax authority is NY tax authority. */
export type ZohoBillingCustomersTaxAuthorityIdInput = string;

/** Unique name of the tax authority. Either tax_authority_id or tax_authority_name can be given. */
export type ZohoBillingCustomersTaxAuthorityNameInput = string;

/** Unique code of the tax exemption. */
export type ZohoBillingCustomersTaxExemptionCodeInput = string;

/** Unique ID of the tax exemption. */
export type ZohoBillingCustomersTaxExemptionIdInput = string;

/** Unique ID of the tax or tax group that can be collected from the contact. Tax can be given only if <code>is_taxable</code> is <code>true</code>. */
export type ZohoBillingCustomersTaxIdInput = string;

/** 12 digit Tax Registration number of a contact with Tax treatment as </br> <code>home_country_mexico</code>, <code>border_region_mexico</code>, <code>non_mexico</code>.</br> Consumers generic RFC: <code>XAXX010101000</code>, Overseas generic RFC: <code>XEXX010101000</code> */
export type ZohoBillingCustomersTaxRegNoInput = string;

/** Tax Regime of the contact.Allowed Values: <code>general_legal_person</code>, <code>legal_entities_non_profit</code>, <code>resident_abroad</code>, <code>production_cooperative_societies</code>, <code>agricultural_livestock</code>, <code>optional_group_of_companies</code>,… */
export type ZohoBillingCustomersTaxRegimeInput = string;

/** VAT treatment of the contact.Allowed Values:</br> <code>home_country_mexico</code> (A business that is located within MX)</br><code>border_region_mexico</code> (A business that is located in the northern and southern border regions in MX)</br><code>non_mexico</code> (A business that is located… */
export type ZohoBillingCustomersTaxTreatmentInput = string;

/** ID of the TDS tax. */
export type ZohoBillingCustomersTdsTaxIdInput = string;

/** Twitter profile of the customer. */
export type ZohoBillingCustomersTwitterInput = string;

/** Value of the custom field. */
export type ZohoBillingCustomersValueInput = string;

/** VAT Registration number of a contact with length should be between 2 and 12 characters. */
export type ZohoBillingCustomersVatRegNoInput = string;

/** VAT treatment of the contact.Allowed Values: <br/><code>uk</code> (A business that is located in the UK.),<br/><code>eu_vat_registered</code> (A business that is reg for VAT and trade goods between Northern Ireland and EU. This node is available only for organizations enabled for NI protocal in… */
export type ZohoBillingCustomersVatTreatmentInput = string;

/** Customer's website if any. */
export type ZohoBillingCustomersWebsiteInput = string;

/** Zip code of the customer's billing address. */
export type ZohoBillingCustomersZipInput = string;

/** ID of the expense account. */
export type ZohoBillingExpensesAccountIdInput = string;

/** This is the ID of the tax applied in case this is an EU - goods expense and acquisition VAT needs to be reported. */
export type ZohoBillingExpensesAcquisitionVatIdInput = string;

/** Total expense value */
export type ZohoBillingExpensesAmountInput = number;

/** To specify if tax can be reclaimed for this mileage expense. */
export type ZohoBillingExpensesCanReclaimVatOnMileageInput = string;

/** Unique ID of the currency */
export type ZohoBillingExpensesCurrencyIdInput = string;

/** Custom fields for an expense. */
export type ZohoBillingExpensesCustomFieldsInput = Array<{
	customfield_id?: ZohoBillingExpensesCustomfieldIdInput;
	value?: ZohoBillingExpensesValueInput;
}>;

/** ID of the expense account. */
export type ZohoBillingExpensesCustomerIdInput = string;

/** ID of the Custom Field */
export type ZohoBillingExpensesCustomfieldIdInput = string;

/** Date of the expense */
export type ZohoBillingExpensesDateInput = string;

/** Description of the expense. <code>Maximum length [100]</code> */
export type ZohoBillingExpensesDescriptionInput = string;

/** Place where the goods/services are supplied to. (If not given, organisation's home state will be taken) */
export type ZohoBillingExpensesDestinationOfSupplyInput = string;

/** Distance travelled for a particular mileage expense where <code>mileage_type</code> is <code>manual</code> */
export type ZohoBillingExpensesDistanceInput = string;

/** ID of the employee who has submitted this mileage expense. */
export type ZohoBillingExpensesEmployeeIdInput = string;

/** End reading of odometer when creating a mileage expense where <code>mileage_type</code> is <code>odometer</code>. */
export type ZohoBillingExpensesEndReadingInput = number;

/** Engine capacity range for a particular mileage expense. Allowed Values: <code>less_than_1400cc</code>, <code>between_1400cc_and_1600cc</code>, <code>between_1600cc_and_2000cc</code> and <code>more_than_2000cc</code> */
export type ZohoBillingExpensesEngineCapacityRangeInput = string;

/** Foreign currency exchange rate */
export type ZohoBillingExpensesExchangeRateInput = number;

/** Fuel type for a particular mileage expense. Allowed Values: <code>petrol</code>, <code>lpg</code> and <code>diesel</code> */
export type ZohoBillingExpensesFuelTypeInput = string;

/** 15 digit GST identification number of the vendor. */
export type ZohoBillingExpensesGstNoInput = string;

/** Add HSN/SAC code for your goods/services */
export type ZohoBillingExpensesHsnOrSacInput = string;

/** Check if an expense is billable */
export type ZohoBillingExpensesIsBillableInput = boolean;

/** Check if amount is inclusive of tax */
export type ZohoBillingExpensesIsInclusiveTaxInput = boolean;

/** Order of the items */
export type ZohoBillingExpensesItemOrderInput = string;

/** ID of the items in the expense */
export type ZohoBillingExpensesLineItemIdInput = string;

/** Line items for the expense. */
export type ZohoBillingExpensesLineItemsInput = Array<{
	line_item_id?: ZohoBillingExpensesLineItemIdInput;
	account_id?: ZohoBillingExpensesAccountIdInput;
	description?: ZohoBillingExpensesDescriptionInput;
	amount?: ZohoBillingExpensesAmountInput;
	tax_id?: ZohoBillingExpensesTaxIdInput;
	item_order?: ZohoBillingExpensesItemOrderInput;
	product_type?: ZohoBillingExpensesProductTypeInput;
	acquisition_vat_id?: ZohoBillingExpensesAcquisitionVatIdInput;
	reverse_charge_vat_id?: ZohoBillingExpensesReverseChargeVatIdInput;
	reverse_charge_tax_id?: ZohoBillingExpensesReverseChargeTaxIdInput;
	tax_exemption_code?: ZohoBillingExpensesTaxExemptionCodeInput;
	tax_exemption_id?: ZohoBillingExpensesTaxExemptionIdInput;
}>;

/** Mileage rate for a particular mileage expense. */
export type ZohoBillingExpensesMileageRateInput = number;

/** Milage expense type */
export type ZohoBillingExpensesMileageTypeInput = string;

/** Unit of the distance travelled. Allowed Values: <code>km</code> and <code>mile</code> */
export type ZohoBillingExpensesMileageUnitInput = string;

/** Type of the expense. This denotes whether the expense is to be treated as a goods or service purchase. Allowed Values: <code>goods</code> and <code>service</code>. */
export type ZohoBillingExpensesProductTypeInput = string;

/** ID of the project associated with the customer. */
export type ZohoBillingExpensesProjectIdInput = string;

/** Reference number of the expense. <code>Maximum length [100]</code> */
export type ZohoBillingExpensesReferenceNumberInput = string;

/** ID of the reverse charge tax */
export type ZohoBillingExpensesReverseChargeTaxIdInput = string;

/** This is the ID of the tax applied in case this is a non UK - service expense and reverse charge VAT needs to be reported. */
export type ZohoBillingExpensesReverseChargeVatIdInput = string;

/** Place from where the goods/services are supplied. (If not given, <code>place of contact</code> given for the contact will be taken) */
export type ZohoBillingExpensesSourceOfSupplyInput = string;

/** Start reading of odometer when creating a mileage expense where <code>mileage_type</code> is <code>odometer</code>. */
export type ZohoBillingExpensesStartReadingInput = number;

/** total expense amount */
export type ZohoBillingExpensesTaxAmountInput = number;

/** Enter tax exemption code */
export type ZohoBillingExpensesTaxExemptionCodeInput = string;

/** Enter tax exemption ID */
export type ZohoBillingExpensesTaxExemptionIdInput = string;

/** Tax ID applied */
export type ZohoBillingExpensesTaxIdInput = string;

/** List of taxes applied to the expense */
export type ZohoBillingExpensesTaxesInput = Array<{
	tax_id?: ZohoBillingExpensesTaxIdInput;
	tax_amount?: ZohoBillingExpensesTaxAmountInput;
}>;

/** Value of the Custom Field */
export type ZohoBillingExpensesValueInput = string;

/** VAT treatment for the expense. VAT treatment denotes the location of the vendor, if the vendor resides in UK then the VAT treatment is <code>uk</code>. If the vendor is in an EU country & VAT registered, you are resides in Northen Ireland and purchasing Goods then his VAT treatment is… */
export type ZohoBillingExpensesVatTreatmentInput = string;

/** Vehicle type for a particular mileage expense. Allowed Values: <code>car</code>, <code>van</code>, <code>motorcycle</code> and <code>bike</code> */
export type ZohoBillingExpensesVehicleTypeInput = string;

/** Bank account number associated to the customer for ACH payments. */
export type ZohoBillingHostedPagesAccountIdEditInput = string;

/** Addon code of the addon. */
export type ZohoBillingHostedPagesAddonCodeInput = string;

/** Description of the addon exclusive to this subscription. This will be displayed in place of the addon name in invoices generated for this subscription. */
export type ZohoBillingHostedPagesAddonDescriptionInput = string;

/** Attention of the customer's billing address. */
export type ZohoBillingHostedPagesAttentionInput = string;

/** Customer's billing address object. It contains <code>attention</code>, <code>street</code>, <code>city</code>, <code>state</code>, <code>zip</code>, <code>country</code> and <code>fax</code>. */
export type ZohoBillingHostedPagesBillingAddressInput = {
	attention?: ZohoBillingHostedPagesAttentionInput;
	street?: ZohoBillingHostedPagesStreetInput;
	city?: ZohoBillingHostedPagesCityInput;
	state?: ZohoBillingHostedPagesStateInput;
	country?: ZohoBillingHostedPagesCountryInput;
	zip?: ZohoBillingHostedPagesZipInput;
	fax?: ZohoBillingHostedPagesFaxInput;
};

/** ID of the respective billing address */
export type ZohoBillingHostedPagesBillingAddressIdInput = string;

/** <code>billing_cycles</code> specified at the time of creation of the plan would be the default value. If this needs to be overridden for this particular subscription, a value can be provided here. */
export type ZohoBillingHostedPagesBillingCyclesInput = number;

/** branch under which this transaction will fall under */
export type ZohoBillingHostedPagesBranchIdInput = string;

/** If set to "true", a separate invoice will be raised for the setup fee as soon as the subscription's trial period starts. Set the value as "false", or remove this optional argument if you want the setup fee to be billed at the end of the trial period, along with the other subscription related… */
export type ZohoBillingHostedPagesCanChargeSetupFeeImmediatelyInput = boolean;

/** Card number associated to the customer. */
export type ZohoBillingHostedPagesCardIdEditInput = string;

/** Choose CFDI Usage. Allowed values:</br><code>acquisition_of_merchandise</code>, <code>return_discount_bonus</code>, <code>general_expense</code>, <code>buildings</code>, <code>furniture_office_equipment</code>, <code>transport_equipment</code>, <code>computer_equipmentdye_molds_tools</code>,… */
export type ZohoBillingHostedPagesCfdiUsageInput = string;

/** City of the customer's billing address. */
export type ZohoBillingHostedPagesCityInput = string;

/** Registered name of the company the customer represents. */
export type ZohoBillingHostedPagesCompanyNameInput = string;

/** Contact person ID of the customer's contact person. */
export type ZohoBillingHostedPagesContactpersonIdInput = string;

/** Country name. */
export type ZohoBillingHostedPagesCountryInput = string;

/** Two letter country code of a contact with VAT treatment as <code>eu_vat_registered</code>. (This node is only available for EU VAT registered customers.) */
export type ZohoBillingHostedPagesCountryCodeInput = string;

/** The coupon code of the coupon which is to be applied to the subscription. */
export type ZohoBillingHostedPagesCouponCodeInput = string;

/** Unique Id used to denote the credit note template. */
export type ZohoBillingHostedPagesCreditnoteTemplateIdInput = string;

/** Currency code of the currency in which the customer wants to pay. If <code>currency_code</code> is not specified here, the currency chosen in your Zoho Billing organization will be used for billing. <code>currency_id</code> and <code>currency_symbol</code> are set automatically in accordance to… */
export type ZohoBillingHostedPagesCurrencyCodeInput = string;

/** This will be name which will be displayed in the interface and invoices. */
export type ZohoBillingHostedPagesDisplayNameInput = string;

/** Email address of the customer. */
export type ZohoBillingHostedPagesEmailInput = string;

/** This will be the exchange rate provided for the organization's currency and the customer's currency. The subscription fee would be the multiplicative product of the original price and the exchange rate. */
export type ZohoBillingHostedPagesExchangeRateInput = number;

/** This is set to true if the respective plan's setup fee needs to be excluded for this subscription. */
export type ZohoBillingHostedPagesExcludeSetupFeeInput = boolean;

/** This is set to true if the respective plan's trial period needs to be excluded for this subscription. */
export type ZohoBillingHostedPagesExcludeTrialInput = boolean;

/** Fax number of the customer's billing address. */
export type ZohoBillingHostedPagesFaxInput = string;

/** First name of the customer. */
export type ZohoBillingHostedPagesFirstNameInput = string;

/** GSTIN Number for the customer. */
export type ZohoBillingHostedPagesGstNoInput = string;

/** GST Treatment for the customer.<br>Allowed values for <strong><code>gst_treatment</code></strong> : <br><code>business_gst</code>, <code>business_none</code>, <code>consumer</code>, <code>overseas</code><br> <code>business_gst</code> - For a GST Registered business owner.… */
export type ZohoBillingHostedPagesGstTreatmentInput = string;

/** Unique ID generated for an invoice. */
export type ZohoBillingHostedPagesInvoiceIdInput = string;

/** Unique Id used to denote the invoice template. */
export type ZohoBillingHostedPagesInvoiceTemplateIdInput = string;

/** Set to true if customer's transactions must be tax inclusive. */
export type ZohoBillingHostedPagesIsTaxableInput = string;

/** Custom fields for a item. */
export type ZohoBillingHostedPagesItemCustomFieldsInput = Array<{
	label?: ZohoBillingHostedPagesLabelInput;
	value?: ZohoBillingHostedPagesValueInput;
}>;

/** Label of the Custom Field */
export type ZohoBillingHostedPagesLabelInput = string;

/** Last name of the customer. */
export type ZohoBillingHostedPagesLastNameInput = string;

/** Payment gateway through which payment needs to be made. */
export type ZohoBillingHostedPagesPaymentGatewayInput = string;

/** List of payment gateways configured for the customer. */
export type ZohoBillingHostedPagesPaymentGatewaysInput = Array<{
	payment_gateway?: ZohoBillingHostedPagesPaymentGatewayInput;
}>;

/** Payment Due details for the invoices. */
export type ZohoBillingHostedPagesPaymentTermsInput = number;

/** Label for the paymet due details. */
export type ZohoBillingHostedPagesPaymentTermsLabelInput = string;

/** PayPal account number associated to the customer. */
export type ZohoBillingHostedPagesPaypalIdEditInput = string;

/** Place of Contact for the customer's subscription */
export type ZohoBillingHostedPagesPlaceOfContactInput = string;

/** Place of Supply for the customer's subscription. */
export type ZohoBillingHostedPagesPlaceOfSupplyInput = string;

/** Plan code of the plan that is to be subscribed to the customer. */
export type ZohoBillingHostedPagesPlanCodeInput = string;

/** Description of the plan exclusive to this subscription. This will be displayed in place of the plan name in invoices generated for this subscription. */
export type ZohoBillingHostedPagesPlanDescriptionInput = string;

/** Price of a plan for a particular subscription. If a value is provided here, the plan's price for this subscription will be changed to the given value. If no value is provided, the plan's price would be the same as what it was when it was created. */
export type ZohoBillingHostedPagesPriceInput = number;

/** Product type for UK Edition. */
export type ZohoBillingHostedPagesProductTypeInput = string;

/** Required quantity of the chosen plan. */
export type ZohoBillingHostedPagesQuantityInput = number;

/** It specifies the url to which the customer will be redirected after successful transaction. */
export type ZohoBillingHostedPagesRedirectUrlInput = string;

/** A string of your choice is required to easily identify and keep track of your subscriptions. */
export type ZohoBillingHostedPagesReferenceIdInput = string;

/** Name of tha sales person assigned for the subscription. */
export type ZohoBillingHostedPagesSalespersonNameInput = string;

/** Salutation of the customer. */
export type ZohoBillingHostedPagesSalutationInput = string;

/** Setup fee for the plan. */
export type ZohoBillingHostedPagesSetupFeeInput = number;

/** Unique code of the tax exemption that must be applied to setup fee. */
export type ZohoBillingHostedPagesSetupFeeTaxExemptionCodeInput = string;

/** Unique Tax Exemption ID that must be applied to setup fee. */
export type ZohoBillingHostedPagesSetupFeeTaxExemptionIdInput = string;

/** Unique ID for tax of setup fee. <code>setup_fee_tax_id</code> must be empty for applying tax Exemption. */
export type ZohoBillingHostedPagesSetupFeeTaxIdInput = string;

/** Customer's shipping address object. It contains <code>attention</code>, <code>street</code>, <code>city</code>, <code>state</code>, <code>zip</code>, <code>country</code> and <code>fax</code>. */
export type ZohoBillingHostedPagesShippingAddressInput = {
	/** Attention of the customer's shipping address. */
	attention?: string;
	/** Street of the customer's shipping address. */
	street?: string;
	/** City of the customer's shipping address. */
	city?: string;
	/** State of the customer's shipping address. */
	state?: string;
	/** Country name. */
	country?: string;
	/** Zip code of the customer's shipping address. */
	zip?: string;
	/** Fax number of the customer's shipping address. */
	fax?: string;
};

/** ID of the respective Shipping address */
export type ZohoBillingHostedPagesShippingAddressIdInput = string;

/** Generally the subscription will start on the day it is created. But, the date can also be a future or past date depending upon your usecase. For future dates, the subscription status would be Future till the starts_at date. And for past dates, the subscription status can be Trial, Live or… */
export type ZohoBillingHostedPagesStartsAtInput = string;

/** State of the customer's billing address. */
export type ZohoBillingHostedPagesStateInput = string;

/** Street of the customer's billing address. */
export type ZohoBillingHostedPagesStreetInput = string;

/** Unique ID generated for a subscription. */
export type ZohoBillingHostedPagesSubscriptionIdInput = string;

/** ID of the Tag */
export type ZohoBillingHostedPagesTagIdInput = string;

/** Id of the Tag Option */
export type ZohoBillingHostedPagesTagOptionIdInput = string;

/** List of tags to be associated for the addon. Each object contains <code>tag_id</code> and <code>tag_option_id</code>. */
export type ZohoBillingHostedPagesTagsInput = Array<{
	tag_id?: ZohoBillingHostedPagesTagIdInput;
	tag_option_id?: ZohoBillingHostedPagesTagOptionIdInput;
}>;

/** Unique ID of the tax authority. Tax authority depends on the location of the customer. For example, if the customer is located in NY, then the tax authority is NY tax authority. */
export type ZohoBillingHostedPagesTaxAuthorityIdInput = string;

/** Unique name of the tax authority. */
export type ZohoBillingHostedPagesTaxAuthorityNameInput = string;

/** Unique code of the tax exemption. */
export type ZohoBillingHostedPagesTaxExemptionCodeInput = string;

/** Unique ID of the tax exemption. */
export type ZohoBillingHostedPagesTaxExemptionIdInput = string;

/** Unique ID of the tax or tax group that can be collected from the contact. Tax can be given only if <code>is_taxable</code> is <code>true</code>. */
export type ZohoBillingHostedPagesTaxIdInput = string;

/** Unique Id used to denote the invoice template. */
export type ZohoBillingHostedPagesTemplateIdInput = string;

/** Number of free trial days granted to a customer subscribed to this plan. Trial days for the subscription mentioned here will override the number of trial days provided at the time plan creation. This will be applicable even if exclude_trial=true. */
export type ZohoBillingHostedPagesTrialDaysInput = number;

/** Value of the Custom Field */
export type ZohoBillingHostedPagesValueInput = string;

/** VAT Registration number of a contact with VAT treatment as <code>eu_vat_registered</code>. Length should be between 2 and 12 characters. (This node is only available for EU VAT registered customers.) */
export type ZohoBillingHostedPagesVatRegNoInput = string;

/** VAT treatment for the credit-note. VAT treatment denotes the location of the customer, if the customer resides in UK then the VAT treatment is `uk`. If the customer is in a EU country & if he is VAT registered then his VAT treatment is `eu_vat_registered`, if he resides in EU & if he is not VAT… */
export type ZohoBillingHostedPagesVatTreatmentInput = string;

/** Zip code of the customer's billing address. */
export type ZohoBillingHostedPagesZipInput = string;

/** Unique ID of the bank account. If you are collecting charge via credit card, use <code>card_id</code> (Card ID of the card associated with the transaction) */
export type ZohoBillingInvoicesAccountIdInput = string;

/** Paypal payment method. Allowed Values: <code>standard</code> and <code>adaptive</code> */
export type ZohoBillingInvoicesAdditionalField1Input = string;

/** Adjustments made to the invoice. */
export type ZohoBillingInvoicesAdjustmentInput = number;

/** Customize the adjustment description. E.g. Rounding off. */
export type ZohoBillingInvoicesAdjustmentDescriptionInput = string;

/** Boolean to check if partial payments are allowed for the contact */
export type ZohoBillingInvoicesAllowPartialPaymentsInput = boolean;

/** Exemption certificate number of the customer. <code>Maximum length [25]</code> */
export type ZohoBillingInvoicesAvataxExemptNoInput = string;

/** A tax code is a unique label used to group Items (products, services, or charges) together. <code>Maximum length [25]</code> */
export type ZohoBillingInvoicesAvataxTaxCodeInput = string;

/** Used to group like customers for exemption purposes. It is a custom value that links customers to a tax rule. Select from Avalara [standard codes][1] or enter a custom code. <code>Maximum length [25]</code> */
export type ZohoBillingInvoicesAvataxUseCodeInput = string;

/** Unique identifier of the billing address to be used for this invoice. If omitted, the customer's default billing address will be used. */
export type ZohoBillingInvoicesBillingAddressIdInput = string;

/** The body of the email. */
export type ZohoBillingInvoicesBodyInput = string;

/** Card ID of the card associated with the transaction. If you are collecting charge via bank account, use <code>account_id</code> (Unique ID of the bank account) */
export type ZohoBillingInvoicesCardIdInput = string;

/** The email IDs that have to be copied when the credit note is to be mailed. */
export type ZohoBillingInvoicesCcMailIdsInput = Array<string>;

/** Choose CFDI Usage. Allowed values:</br><code>acquisition_of_merchandise</code>, <code>return_discount_bonus</code>, <code>general_expense</code>, <code>buildings</code>, <code>furniture_office_equipment</code>, <code>transport_equipment</code>, <code>computer_equipmentdye_molds_tools</code>,… */
export type ZohoBillingInvoicesCfdiUsageInput = string;

/** Name of the city of the customer's billing address. */
export type ZohoBillingInvoicesCityInput = string;

/** Boolean check to see if a payment gateway has been configured */
export type ZohoBillingInvoicesConfiguredInput = boolean;

/** The IDs of the contact person associated with the contact. */
export type ZohoBillingInvoicesContactPersonsInput = Array<{
	/** Numeric ID of the contact person. */
	contactperson_id?: number;
}>;

/** Name of the country of the customer's billing address. */
export type ZohoBillingInvoicesCountryInput = string;

/** Unique ID denoting the credit note. */
export type ZohoBillingInvoicesCreditnoteIdInput = string;

/** Currency ID of the currency */
export type ZohoBillingInvoicesCurrencyIdInput = string;

/** Customized email content */
export type ZohoBillingInvoicesCustomBodyInput = string;

/** Additional fields for the invoices. */
export type ZohoBillingInvoicesCustomFieldsInput = Array<string>;

/** Customized Subject line */
export type ZohoBillingInvoicesCustomSubjectInput = string;

/** Customer ID of the customer to whom the invoice is raised. */
export type ZohoBillingInvoicesCustomerIdInput = string;

/** Date on which the invoice is paid. */
export type ZohoBillingInvoicesDateInput = string;

/** Small description of the payment made for the invoice. */
export type ZohoBillingInvoicesDescriptionInput = string;

/** Discount applied to the invoice. It can be either in % or in amount like 10% or 200.For percentage discounts, the value should include the % symbol (e.g., 10%).For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. <code>Maximum length [100]</code> */
export type ZohoBillingInvoicesDiscountInput = number;

/** Type of discount. Allowed values: <code>entity_level</code> and <code>item_level</code>. */
export type ZohoBillingInvoicesDiscountTypeInput = string;

/** Date on which the invoice is due. If the invoice is not fully paid on or before this date, the status of the invoice will be changed to <code>overdue</code>. If the invoice is only partially paid, its status will be <code>partially_paid</code>. */
export type ZohoBillingInvoicesDueDateInput = string;

/** Exchange-Rate for the currency. */
export type ZohoBillingInvoicesExchangeRateInput = number;

/** Unique ID of the expenses associated */
export type ZohoBillingInvoicesExpenseIdInput = string;

/** Customer's fax number. */
export type ZohoBillingInvoicesFaxInput = string;

/** Name of the payment gateway associated with the invoice. E.g. paypal, stripe.Allowed Values: <code>paypal</code>, <code>authorize_net</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code> and <code>braintree</code> */
export type ZohoBillingInvoicesGatewayNameInput = string;

/** 15 digit GST identification number of the customer. */
export type ZohoBillingInvoicesGstNoInput = string;

/** Choose whether the contact is GST registered/unregistered/consumer/overseas. Allowed values are <code> business_gst </code> , <code> business_none </code> , <code> overseas </code> , <code> consumer </code>. */
export type ZohoBillingInvoicesGstTreatmentInput = string;

/** HSN or SAC code for Goods/Services */
export type ZohoBillingInvoicesHsnOrSacInput = string;

/** Unique ID (starts with INV) of an invoice. */
export type ZohoBillingInvoicesInvoiceNumberInput = string;

/** ID of the invoice from which the invoice is created. */
export type ZohoBillingInvoicesInvoicedEstimateIdInput = string;

/** Check if discount is exclusive of tax */
export type ZohoBillingInvoicesIsDiscountBeforeTaxInput = boolean;

/** To check if discount is inclusive of tax */
export type ZohoBillingInvoicesIsInclusiveTaxInput = boolean;

/** The ID of the item included in the invoice. */
export type ZohoBillingInvoicesItemIdInput = string;

/** The order of the line item_order */
export type ZohoBillingInvoicesItemOrderInput = number;

/** Cost of an item included in the invoice. This would be the product of quantity of the item included and the price of that item. */
export type ZohoBillingInvoicesItemTotalInput = number;

/** Label of the Custom Field */
export type ZohoBillingInvoicesLabelInput = string;

/** Name of the item included in the invoice. */
export type ZohoBillingInvoicesNameInput = string;

/** The notes added below expressing gratitude or for conveying some information. */
export type ZohoBillingInvoicesNotesInput = string;

/** Payment gateways integrated and supported */
export type ZohoBillingInvoicesPaymentGatewaysInput = Array<{
	configured?: ZohoBillingInvoicesConfiguredInput;
	additional_field1?: ZohoBillingInvoicesAdditionalField1Input;
	gateway_name?: ZohoBillingInvoicesGatewayNameInput;
}>;

/** Payment options available for payment */
export type ZohoBillingInvoicesPaymentOptionsInput = {
	payment_gateways?: ZohoBillingInvoicesPaymentGatewaysInput;
};

/** Payment terms in days e.g. 15, 30, 60. Invoice due date will be calculated based on this. <code>Maximum length [100]</code> */
export type ZohoBillingInvoicesPaymentTermsInput = number;

/** Used to override the default payment terms label. Default value for 15 days is "Net 15 Days". <code>Maximum length [100]</code> */
export type ZohoBillingInvoicesPaymentTermsLabelInput = string;

/** Place where the goods/services are supplied to. (If not given, <code>place of contact</code> given for the contact will be taken) */
export type ZohoBillingInvoicesPlaceOfSupplyInput = string;

/** Price of the item included in the invoice. */
export type ZohoBillingInvoicesPriceInput = string;

/** Product type for UK Edition. */
export type ZohoBillingInvoicesProductTypeInput = string;

/** Unique ID of the projet associated to an invoice */
export type ZohoBillingInvoicesProjectIdInput = string;

/** Quantity of the item included in the invoice. */
export type ZohoBillingInvoicesQuantityInput = number;

/** Rate of the line item. */
export type ZohoBillingInvoicesRateInput = number;

/** Reason for updating a sent invoice. */
export type ZohoBillingInvoicesReasonInput = string;

/** Reference number of the invoice for which payment is made. */
export type ZohoBillingInvoicesReferenceNumberInput = string;

/** Name of the sales person associated with the invoice for offline payments. */
export type ZohoBillingInvoicesSalespersonNameInput = string;

/** Add SAT Item Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingInvoicesSatItemKeyCodeInput = string;

/** Customer's shipping address object. It contains <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code> and <code>country</code>. */
export type ZohoBillingInvoicesShippingAddressInput = {
	/** Name of the street of the customer's shipping address. */
	street?: string;
	/** Name of the city of the customer's shipping address. */
	city?: string;
	/** Name of the state of the customer's shipping address. */
	state?: string;
	/** Zip code of the customer's shipping address. */
	zip?: string;
	/** Country code of the customer's shipping address. */
	country?: string;
	/** Zip code of the customer's shipping address. */
	fax?: string;
};

/** Unique identifier of the shipping address to be used for this invoice. If omitted, the customer's default shipping address will be used. */
export type ZohoBillingInvoicesShippingAddressIdInput = string;

/** Shipping charges applied to the invoice. <code>Maximum length [100]</code> */
export type ZohoBillingInvoicesShippingChargeInput = string;

/** GSTIN of the shipping party, when it differs from the billed customer. Used for e-Way Bill and e-Invoice compliance. Max-length [15]. */
export type ZohoBillingInvoicesShippingGstNoInput = string;

/** Legal name of the shipping party, when it differs from the billed customer. Used for e-Invoice compliance. Max-length [100]. */
export type ZohoBillingInvoicesShippingLegalNameInput = string;

/** Trade name of the shipping party, when it differs from the billed customer. Used for e-Way Bill and e-Invoice compliance. Max-length [100]. */
export type ZohoBillingInvoicesShippingTraderNameInput = string;

/** Name of the state of the customer's billing address. */
export type ZohoBillingInvoicesStateInput = string;

/** The subject of the email. */
export type ZohoBillingInvoicesSubjectInput = string;

/** ID of the tax authority. Tax authority depends on the location of the customer. For example, if the customer is located in NY, then the tax authority is NY tax authority. */
export type ZohoBillingInvoicesTaxAuthorityIdInput = string;

/** Unique Tax Exemption ID if you dont want to associate a tax to the plan. */
export type ZohoBillingInvoicesTaxExemptionIdInput = string;

/** Tax ID to which you would like to associate with this plan. */
export type ZohoBillingInvoicesTaxIdInput = string;

/** The name of the tax */
export type ZohoBillingInvoicesTaxNameInput = string;

/** The percentage of tax levied */
export type ZohoBillingInvoicesTaxPercentageInput = number;

/** VAT treatment for the Estimate.Allowed Values:</br><code>home_country_mexico</code>,<code>border_region_mexico</code>,<code>non_mexico</code> supported only for <b>MX</b>. */
export type ZohoBillingInvoicesTaxTreatmentInput = string;

/** The type of the tax */
export type ZohoBillingInvoicesTaxTypeInput = string;

/** ID of the TDS tax. */
export type ZohoBillingInvoicesTdsTaxIdInput = string;

/** ID of the pdf template associated with the invoice. */
export type ZohoBillingInvoicesTemplateIdInput = string;

/** The terms added below expressing gratitude or for conveying some information. */
export type ZohoBillingInvoicesTermsInput = string;

/** Unique ID's of all the time entries associated to the linked project */
export type ZohoBillingInvoicesTimeEntryIdsInput = Array<string>;

/** The email IDs to which the invoice is to be mailed. */
export type ZohoBillingInvoicesToMailIdsInput = Array<string>;

/** Unit of the line item e.g. kgs, Nos. <code>Maximum length [100]</code> */
export type ZohoBillingInvoicesUnitInput = string;

/** Add SAT Unit Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingInvoicesUnitkeyCodeInput = string;

/** Value of the Custom Field */
export type ZohoBillingInvoicesValueInput = string;

/** (Optional) VAT treatment for the invoices. VAT treatment denotes the location of the customer, if the customer resides in UK then the VAT treatment is <code>uk</code>. If the customer is in an EU country & VAT registered, you are resides in Northen Ireland and selling Goods then his VAT… */
export type ZohoBillingInvoicesVatTreatmentInput = string;

/** Zip code of the customer's billing address. */
export type ZohoBillingInvoicesZipInput = string;

/** Custom fields for an item. */
export type ZohoBillingItemsCustomFieldsInput = Array<{
	customfield_id?: ZohoBillingItemsCustomfieldIdInput;
	value?: ZohoBillingItemsValueInput;
}>;

/** Unique identifier of the custom field */
export type ZohoBillingItemsCustomfieldIdInput = string;

/** Description for the item. <code>Maximum characters to be used for describing the item [2000]</code> */
export type ZohoBillingItemsDescriptionInput = string;

/** HSN Code */
export type ZohoBillingItemsHsnOrSacInput = string;

/** Boolean to track the taxability of the item. */
export type ZohoBillingItemsIsTaxableInput = boolean;

/** Tax preferences for the item. */
export type ZohoBillingItemsItemTaxPreferencesInput = Array<{
	tax_id?: ZohoBillingItemsTaxIdInput;
	tax_specification?: ZohoBillingItemsTaxSpecificationInput;
}>;

/** Name of the item. <code>Maximum length of the name [100]</code> */
export type ZohoBillingItemsNameInput = string;

/** Specify the type of an item. It can be either <code> goods</code> or <code> service</code> */
export type ZohoBillingItemsProductTypeInput = string;

/** Per unit price of an item. */
export type ZohoBillingItemsRateInput = number;

/** Add SAT Item Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingItemsSatItemKeyCodeInput = string;

/** SKU or the Stock Keeping Unit value of an item, should be unique throughout the product */
export type ZohoBillingItemsSkuInput = string;

/** ID of the tax exemption applied. Mandatory, if <code>is_taxable</code> is false. */
export type ZohoBillingItemsTaxExemptionIdInput = string;

/** ID of the tax to be associated to the item. */
export type ZohoBillingItemsTaxIdInput = string;

/** Set whether the tax type is intra/interstate */
export type ZohoBillingItemsTaxSpecificationInput = string;

/** Add Unit Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingItemsUnitkeyCodeInput = string;

/** Value of the Custom Field */
export type ZohoBillingItemsValueInput = string;

/** Billing address of the organisation */
export type ZohoBillingOrganizationsAddressInput = {
	street_address1?: ZohoBillingOrganizationsStreetAddress1Input;
	street_address2?: ZohoBillingOrganizationsStreetAddress2Input;
	city?: ZohoBillingOrganizationsCityInput;
	state?: ZohoBillingOrganizationsStateInput;
	country?: ZohoBillingOrganizationsCountryInput;
	zip?: ZohoBillingOrganizationsZipInput;
};

/** City of the organisation */
export type ZohoBillingOrganizationsCityInput = string;

/** Label " Company ID " */
export type ZohoBillingOrganizationsCompanyidLabelInput = string;

/** value in field "company ID" */
export type ZohoBillingOrganizationsCompanyidValueInput = string;

/** Name of the contact person of the organisation */
export type ZohoBillingOrganizationsContactNameInput = string;

/** Country of the Organisation */
export type ZohoBillingOrganizationsCountryInput = string;

/** ID of the organisation curreency */
export type ZohoBillingOrganizationsCurrencyIdInput = string;

/** Additional fields to describe an organisation */
export type ZohoBillingOrganizationsCustomFieldsInput = Array<{
	index?: ZohoBillingOrganizationsIndexInput;
	value?: ZohoBillingOrganizationsValueInput;
	label?: ZohoBillingOrganizationsLabelInput;
}>;

/** email ID of the contact person of the organisation */
export type ZohoBillingOrganizationsEmailInput = string;

/** FAX number of the organisation */
export type ZohoBillingOrganizationsFaxInput = string;

/** Index used to list */
export type ZohoBillingOrganizationsIndexInput = number;

/** The size of the industry. The possibe values could be "small scale", "medium scale", "large scale" */
export type ZohoBillingOrganizationsIndustrySizeInput = string;

/** Business type */
export type ZohoBillingOrganizationsIndustryTypeInput = string;

/** Label of each column */
export type ZohoBillingOrganizationsLabelInput = string;

/** Billing address of the organisation */
export type ZohoBillingOrganizationsOrgAddressInput = string;

/** Contact number of the organisation */
export type ZohoBillingOrganizationsPhoneInput = string;

/** Poratal name for the organisation. Length of the portal name should be greater than 4 and less than 31. Allowed chars [a-z][A-Z][0-9] */
export type ZohoBillingOrganizationsPortalNameInput = string;

/** Shipping address of the organisation */
export type ZohoBillingOrganizationsRemitToAddressInput = string;

/** State where the organisation is located */
export type ZohoBillingOrganizationsStateInput = string;

/** Street name of the Billing address of the Organisation */
export type ZohoBillingOrganizationsStreetAddress1Input = string;

/** Continyed billing address of the organisation */
export type ZohoBillingOrganizationsStreetAddress2Input = string;

/** Label "tax ID" */
export type ZohoBillingOrganizationsTaxidLabelInput = string;

/** Value in "tax ID" */
export type ZohoBillingOrganizationsTaxidValueInput = string;

/** Value of the list */
export type ZohoBillingOrganizationsValueInput = string;

/** Organisation's website */
export type ZohoBillingOrganizationsWebsiteInput = string;

/** ZIP/Postal code of the organisation's location */
export type ZohoBillingOrganizationsZipInput = string;

/** Additional fields for the Payment links. */
export type ZohoBillingPaymentLinksCustomFieldsInput = Array<{
	label?: ZohoBillingPaymentLinksLabelInput;
	value?: ZohoBillingPaymentLinksValueInput;
}>;

/** Unique identifier for the customer */
export type ZohoBillingPaymentLinksCustomerIdInput = string;

/** Description of the payment link */
export type ZohoBillingPaymentLinksDescriptionInput = string;

/** Expiry time of the payment link */
export type ZohoBillingPaymentLinksExpiryTimeInput = string;

/** Label of the Custom Field */
export type ZohoBillingPaymentLinksLabelInput = string;

/** Amount to be paid */
export type ZohoBillingPaymentLinksPaymentAmountInput = string;

/** Value of the Custom Field */
export type ZohoBillingPaymentLinksValueInput = string;

/** Unique ID of the account. */
export type ZohoBillingPaymentsAccountIdInput = string;

/** Amount paid in the respective payment. */
export type ZohoBillingPaymentsAmountInput = number;

/** Amount paid for the invoice. */
export type ZohoBillingPaymentsAmountAppliedInput = number;

/** Denotes any additional bank charges. */
export type ZohoBillingPaymentsBankChargesInput = number;

/** Customer ID of the customer involved in the payment. */
export type ZohoBillingPaymentsCustomerIdInput = string;

/** Date on which payment is made. */
export type ZohoBillingPaymentsDateInput = string;

/** Description about the payment. */
export type ZohoBillingPaymentsDescriptionInput = string;

/** Exchange rate for the currency used in the invoices and customer's currency. The payment amount would be the multiplicative product of the original amount and the exchange rate. */
export type ZohoBillingPaymentsExchangeRateInput = number;

/** Invoice ID of the required invoice. */
export type ZohoBillingPaymentsInvoiceIdInput = string;

/** Label of the custom field. */
export type ZohoBillingPaymentsLabelInput = string;

/** Mode through which payment is made. This can be <code>check</code>, <code>cash</code>, <code>creditcard</code>, <code>banktransfer</code>, <code>bankremittance</code>, <code>autotransaction</code> or <code>others</code>. */
export type ZohoBillingPaymentsPaymentModeInput = string;

/** Reference number generated for the payment. A string of your choice can also be used as the reference number. */
export type ZohoBillingPaymentsReferenceNumberInput = string;

/** Unique ID of the account which was used for transaction. */
export type ZohoBillingPaymentsTaxAccountIdInput = string;

/** Value of the custom field. */
export type ZohoBillingPaymentsValueInput = string;

/** The addon code of the addon which is associated with the plan . */
export type ZohoBillingPlansAddonCodeInput = string;

/** List of addons that the plan is associated with. It holds the list of objects with <code>addon_code</code> and <code>name</code> as properties. */
export type ZohoBillingPlansAddonsInput = Array<{
	addon_code?: ZohoBillingPlansAddonCodeInput;
	/** The name of the addon. */
	name?: string;
}>;

/** Number of cycles this plan's subscription should run for. If billing_cycles=12, the subscription would expire after 12 cycles. If billing_cycles=-1, the subscription would run until it is cancelled. If interval=2, interval_unit=months and billing_cycles=12, the customer would be billed every 2… */
export type ZohoBillingPlansBillingCyclesInput = number;

/** Set this value to "true", if you want to enable upfront setup fees charges while creating or updating subscriptions with this plan. Requires a trial period and a setup fee amount to be configured for this plan. */
export type ZohoBillingPlansCanChargeSetupFeeImmediatelyInput = boolean;

/** Custom fields for a Plan. */
export type ZohoBillingPlansCustomFieldsInput = Array<{
	label?: ZohoBillingPlansLabelInput;
	value?: ZohoBillingPlansValueInput;
}>;

/** Short description regarding the plan. */
export type ZohoBillingPlansDescriptionInput = string;

/** HSN or SAC code for Goods/Services plan */
export type ZohoBillingPlansHsnOrSacInput = string;

/** Indicates the number of intervals between each billing. If interval=2, the customer would be billed every two months or years depending on the value for interval_unit. */
export type ZohoBillingPlansIntervalInput = number;

/** The values can be either <code>months</code> or <code>years</code>. For interval=2 and interval_unit=months, the customer is billed every two months. */
export type ZohoBillingPlansIntervalUnitInput = string;

/** Set to true if plan must be tax inclusive. */
export type ZohoBillingPlansIsTaxableInput = string;

/** Tax preference for plan */
export type ZohoBillingPlansItemTaxPreferencesInput = Array<{
	tax_specification?: ZohoBillingPlansTaxSpecificationInput;
	tax_name?: ZohoBillingPlansTaxNameInput;
	tax_percentage?: ZohoBillingPlansTaxPercentageInput;
	tax_id?: ZohoBillingPlansTaxIdInput;
}>;

/** Label of the Custom Field */
export type ZohoBillingPlansLabelInput = string;

/** Name of your choice to be displayed in the interface and invoices. */
export type ZohoBillingPlansNameInput = string;

/** Unique string of your choice which lets you identify this plan. */
export type ZohoBillingPlansPlanCodeInput = string;

/** Product ID to which you want to associate this plan with. */
export type ZohoBillingPlansProductIdInput = string;

/** Product type for India/UK Edition. */
export type ZohoBillingPlansProductTypeInput = string;

/** The customer is charged an amount over an interval for the subscription. */
export type ZohoBillingPlansRecurringPriceInput = number;

/** Add SAT Item Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingPlansSatItemKeyCodeInput = string;

/** Setup Fee Account ID which the setup fee of the plan is associated. */
export type ZohoBillingPlansSetupFeeAccountIdInput = string;

/** Long Description regarding the plan. */
export type ZohoBillingPlansStoreMarkupDescriptionInput = string;

/** ID of the Tag */
export type ZohoBillingPlansTagIdInput = string;

/** Id of the Tag Option */
export type ZohoBillingPlansTagOptionIdInput = string;

/** List of tags associated with the item */
export type ZohoBillingPlansTagsInput = Array<{
	tag_id?: ZohoBillingPlansTagIdInput;
	tag_option_id?: ZohoBillingPlansTagOptionIdInput;
}>;

/** Unique code of the tax exemption. */
export type ZohoBillingPlansTaxExemptionCodeInput = string;

/** Unique ID of the tax exemption. */
export type ZohoBillingPlansTaxExemptionIdInput = string;

/** Tax ID to which you would like to associate with this plan. */
export type ZohoBillingPlansTaxIdInput = string;

/** Name of the tax to which subscription is associated. */
export type ZohoBillingPlansTaxNameInput = string;

/** Percentage of tax applied to the plan/addon */
export type ZohoBillingPlansTaxPercentageInput = number;

/** Tax specification for the plan. It can be either <code>inter</code> or <code>intra</code>. */
export type ZohoBillingPlansTaxSpecificationInput = string;

/** A name of your choice to refer to one unit of the plan. */
export type ZohoBillingPlansUnitInput = string;

/** Add SAT Unit Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingPlansUnitkeyCodeInput = string;

/** Value of the Custom Field */
export type ZohoBillingPlansValueInput = string;

/** Short description regarding the product. */
export type ZohoBillingProductsDescriptionInput = string;

/** The email IDs to which notifications related to the product need to be sent. (Use comma separation for multiple email-ids) */
export type ZohoBillingProductsEmailIdsInput = string;

/** Name of your choice to be displayed in the interface. */
export type ZohoBillingProductsNameInput = string;

/** The URL to which customers should be redirected to once they subscribe to the product. */
export type ZohoBillingProductsRedirectUrlInput = string;

/** Total duration/hours of a project that is billed */
export type ZohoBillingProjectsBilledHoursInput = string;

/** Planned hours for completion of project */
export type ZohoBillingProjectsBudgetHoursInput = string;

/** Project Description - A short note on the project details */
export type ZohoBillingProjectsDescriptionInput = string;

/** Email of the user. <code>Maximum length [100]</code> */
export type ZohoBillingProjectsEmailInput = string;

/** Indicates if the user is current user */
export type ZohoBillingProjectsIsCurrentUserInput = boolean;

/** Total project cost */
export type ZohoBillingProjectsRateInput = number;

/** Project Status */
export type ZohoBillingProjectsStatusInput = string;

/** Name of the task performed in a project */
export type ZohoBillingProjectsTaskNameInput = string;

/** Total hours spent on project */
export type ZohoBillingProjectsTotalHoursInput = string;

/** Hours of the project that cannot be billed */
export type ZohoBillingProjectsUnBilledHoursInput = string;

/** Name of the user. <code>Maximum length [200]</code> */
export type ZohoBillingProjectsUserNameInput = string;

/** Role to be assigned. Allowed Values: <code>staff</code>, <code>admin</code> and <code>timesheetstaff</code> */
export type ZohoBillingProjectsUserRoleInput = string;

/** Adjustments made to the invoice. */
export type ZohoBillingQuotesAdjustmentInput = number;

/** Customize the adjustment description. E.g. Rounding off value. */
export type ZohoBillingQuotesAdjustmentDescriptionInput = string;

/** Indicates whether payments for the subscription should be collected automatically. When true, the customer's saved payment method is charged automatically at each renewal. When false, payment must be made manually through offline methods. */
export type ZohoBillingQuotesAutoCollectInput = boolean;

/** Exemption certificate number of the customer. */
export type ZohoBillingQuotesAvataxExemptNoInput = string;

/** A tax code is a unique label used to group Items (products, services, or charges) together. <code>Maximum length [25]</code> */
export type ZohoBillingQuotesAvataxTaxCodeInput = string;

/** Used to group like customers for exemption purposes. It is a custom value that links customers to a tax rule. Select from Avalara [standard codes][1] or enter a custom code. */
export type ZohoBillingQuotesAvataxUseCodeInput = string;

/** Number of billing cycles for which the subscription should run. The plan's billing cycle value is used by default. Pass a different value here to override it. Set to -1 for unlimited billing cycles. */
export type ZohoBillingQuotesBillingCyclesInput = number;

/** Body/content of an email has to be sent. */
export type ZohoBillingQuotesBodyInput = string;

/** Determines when the setup fee is invoiced. When true, the setup fee is invoiced separately as soon as the trial begins. When false or not mentioned, the setup fee is included in the first invoice after the trial ends. */
export type ZohoBillingQuotesCanChargeSetupFeeImmediatelyInput = boolean;

/** Array of email addresses of the recipients to be CC'd. */
export type ZohoBillingQuotesCcMailIdsInput = Array<string>;

/** Preferred modes of communication for the contact person at transaction level. */
export type ZohoBillingQuotesCommunicationPreferenceInput = {
	is_email_enabled?: ZohoBillingQuotesIsEmailEnabledInput;
	is_sms_enabled?: ZohoBillingQuotesIsSmsEnabledInput;
	is_whatsapp_enabled?: ZohoBillingQuotesIsWhatsappEnabledInput;
};

/** Unique ID of the contact person */
export type ZohoBillingQuotesContactPersonIdInput = string;

/** Contact persons associated with the transaction. */
export type ZohoBillingQuotesContactPersonsAssociatedPayloadInput = Array<{
	contact_person_id?: ZohoBillingQuotesContactPersonIdInput;
	communication_preference?: ZohoBillingQuotesCommunicationPreferenceInput;
}>;

/** The code of the coupon which is to be applied to the subscription. */
export type ZohoBillingQuotesCouponCodeInput = string;

/** Custom content of the email */
export type ZohoBillingQuotesCustomBodyInput = string;

/** Subjet for the email to be sent */
export type ZohoBillingQuotesCustomSubjectInput = string;

/** Customer ID on the quote. */
export type ZohoBillingQuotesCustomerIdInput = string;

/** Date on the quote. */
export type ZohoBillingQuotesDateInput = string;

/** The description of the line items */
export type ZohoBillingQuotesDescriptionInput = string;

/** Discount applied to the estimate, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
export type ZohoBillingQuotesDiscountInput = number;

/** The discount amount on the line item */
export type ZohoBillingQuotesDiscountAmountInput = number;

/** How the discount is specified. Allowed values are entity_level or item_level.Allowed Values: <code>entity_level</code> and <code>item_level</code> */
export type ZohoBillingQuotesDiscountTypeInput = string;

/** Determines when the quoted subscription changes should take effect. When false, changes take effect as soon as the quote is accepted. When true, changes are queued and applied only at the next renewal. Default is false. */
export type ZohoBillingQuotesEndOfTermInput = boolean;

/** quote Serial number. */
export type ZohoBillingQuotesEstimateNumberInput = string;

/** Defines the purpose of the quote, whether it covers a new subscription or modifications to an existing one. For a new subscription quote, set this to new_subscription. For an update subscription quote, set this to update_subscription. Allowed Values: <code>new_subscription</code>,… */
export type ZohoBillingQuotesEstimateTypeInput =
	| 'new_subscription'
	| 'update_subscription'
	| 'one_time_addon'
	| 'price_escalation';

/** Foreign Exchange rate of the currency. */
export type ZohoBillingQuotesExchangeRateInput = number;

/** The date of expiration of the quotes */
export type ZohoBillingQuotesExpiryDateInput = string;

/** 15 digit GST identification number of the customer. */
export type ZohoBillingQuotesGstNoInput = string;

/** Choose whether the contact is GST registered/unregistered/consumer/overseas. Allowed values are <code> business_gst </code> , <code> business_none </code> , <code> overseas </code> , <code> consumer </code>. */
export type ZohoBillingQuotesGstTreatmentInput = string;

/** Add HSN/SAC code for your goods/services */
export type ZohoBillingQuotesHsnOrSacInput = string;

/** Used to specify how the discount has to applied. Either before or after the calculation of tax. */
export type ZohoBillingQuotesIsDiscountBeforeTaxInput = boolean;

/** Used to check if Email communication preference is enabled for the contact person at transaction level. */
export type ZohoBillingQuotesIsEmailEnabledInput = boolean;

/** Used to specify whether the line item rates are inclusive or exclusive of tax. */
export type ZohoBillingQuotesIsInclusiveTaxInput = boolean;

/** Used to check if SMS communication preference is enabled for the contact person at transaction level. */
export type ZohoBillingQuotesIsSmsEnabledInput = boolean;

/** Used to check if WhatsApp communication preference is enabled for the contact person at transaction level. */
export type ZohoBillingQuotesIsWhatsappEnabledInput = boolean;

/** Unique ID of the item. */
export type ZohoBillingQuotesItemIdInput = string;

/** The order of the line item_order */
export type ZohoBillingQuotesItemOrderInput = number;

/** The total amount of the line items */
export type ZohoBillingQuotesItemTotalInput = number;

/** Label for the quote */
export type ZohoBillingQuotesLabelInput = string;

/** The name of the line item */
export type ZohoBillingQuotesNameInput = string;

/** The notes added below expressing gratitude or for conveying some information. */
export type ZohoBillingQuotesNotesInput = string;

/** Payment methods and gateways configured for collecting payments against the associated subscription. Defines how and through which channels payments will be processed. */
export type ZohoBillingQuotesPaymentOptionsInput = {
	/** List of payment gateways associated with the associated subscription. Each entry represents a configured gateway through which payments can be collected. */
	payment_gateways?: Array<{
		/** Identifier of the payment gateway. Allowed Values: <code>paypal</code>, <code>authorize_net</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code> and <code>braintree</code>. This determines which payment processor handles the transaction. */
		gateway_name?: string;
		/** Paypal payment method. Allowed Values: <code>standard</code> and <code>adaptive</code> */
		additional_field1?: string;
	}>;
};

/** Place where the goods/services are supplied to. (If not given, <code>place of contact</code> given for the contact will be taken) */
export type ZohoBillingQuotesPlaceOfSupplyInput = string;

/** Enter goods/services */
export type ZohoBillingQuotesProductTypeInput = 'goods' | 'services';

/** ID of the project */
export type ZohoBillingQuotesProjectIdInput = string;

/** The quantity of line item */
export type ZohoBillingQuotesQuantityInput = number;

/** Rate of the line item. */
export type ZohoBillingQuotesRateInput = number;

/** Transaction reference number. */
export type ZohoBillingQuotesReferenceNumberInput = string;

/** Name of the sales person. */
export type ZohoBillingQuotesSalespersonNameInput = string;

/** Add SAT Item Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingQuotesSatItemKeyCodeInput = string;

/** Boolean to trigger the email from the organization's email address */
export type ZohoBillingQuotesSendFromOrgEmailIdInput = boolean;

/** Shipping charges applied to the invoice. */
export type ZohoBillingQuotesShippingChargeInput = string;

/** Boolean to show the comments to contacts in portal. */
export type ZohoBillingQuotesShowCommentToClientsInput = boolean;

/** Subject of an email has to be sent. */
export type ZohoBillingQuotesSubjectInput = string;

/** Unique identifier of the existing subscription for which the quote is being generated. The quote will reflect the pricing changes based on the modifications applied to this subscription. */
export type ZohoBillingQuotesSubscriptionIdInput = string;

/** ID of the tax authority. Tax authority depends on the location of the customer. For example, if the customer is located in NY, then the tax authority is NY tax authority. */
export type ZohoBillingQuotesTaxAuthorityIdInput = string;

/** ID of the tax exemption. */
export type ZohoBillingQuotesTaxExemptionIdInput = string;

/** ID of the tax or tax group applied to the quote */
export type ZohoBillingQuotesTaxIdInput = string;

/** The name of the tax */
export type ZohoBillingQuotesTaxNameInput = string;

/** The percentage of tax levied */
export type ZohoBillingQuotesTaxPercentageInput = number;

/** VAT treatment for the quote.Allowed Values:</br><code>home_country_mexico</code>,<code>border_region_mexico</code>,<code>non_mexico</code> supported only for <b>MX</b>. */
export type ZohoBillingQuotesTaxTreatmentInput = string;

/** The type of the tax */
export type ZohoBillingQuotesTaxTypeInput = string;

/** ID of the TDS tax. */
export type ZohoBillingQuotesTdsTaxIdInput = string;

/** ID of the template used for the quote */
export type ZohoBillingQuotesTemplateIdInput = string;

/** Enlist the terms & conditions for quote */
export type ZohoBillingQuotesTermsInput = string;

/** Array of email addresses of the recipients. */
export type ZohoBillingQuotesToMailIdsInput = Array<string>;

/** Number of free trial days provided to a customer subscribed to this plan. This value will override the trial period configured at the plan level. */
export type ZohoBillingQuotesTrialDaysInput = string;

/** Unit of measuring the line item e.g. kgs, Nos. */
export type ZohoBillingQuotesUnitInput = string;

/** Add SAT Unit Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingQuotesUnitkeyCodeInput = string;

/** Value for the custom field */
export type ZohoBillingQuotesValueInput = string;

/** (Optional) VAT treatment for the quotes. VAT treatment denotes the location of the customer, if the customer resides in UK then the VAT treatment is <code>uk</code>. If the customer is in an EU country & VAT registered, you are resides in Northen Ireland and selling Goods then his VAT treatment… */
export type ZohoBillingQuotesVatTreatmentInput = string;

/** Unique ID of an account */
export type ZohoBillingRecurringExpensesAccountIdInput = string;

/** This is the ID of the tax applied in case this is an EU - goods expense and acquisition VAT needs to be reported. */
export type ZohoBillingRecurringExpensesAcquisitionVatIdInput = string;

/** Recurring Expense amount. */
export type ZohoBillingRecurringExpensesAmountInput = number;

/** Unique ID of the currency used */
export type ZohoBillingRecurringExpensesCurrencyIdInput = string;

/** Custom fields for a recurring-expense. */
export type ZohoBillingRecurringExpensesCustomFieldsInput = Array<{
	customfield_id?: ZohoBillingRecurringExpensesCustomfieldIdInput;
	value?: ZohoBillingRecurringExpensesValueInput;
}>;

/** Search expenses by customer id. */
export type ZohoBillingRecurringExpensesCustomerIdInput = string;

/** Unique identifier of the custom field */
export type ZohoBillingRecurringExpensesCustomfieldIdInput = string;

/** Search recurring expenses by description. <code>Maximum length [100]</code> */
export type ZohoBillingRecurringExpensesDescriptionInput = string;

/** Place where the goods/services are supplied to. (If not given, organisation's home state will be taken) */
export type ZohoBillingRecurringExpensesDestinationOfSupplyInput = string;

/** Date on which recurring expense has to expire. Can be left as empty to run forever. <code>Format [yyyy-mm-dd]</code>. */
export type ZohoBillingRecurringExpensesEndDateInput = string;

/** Foreign exchange rate */
export type ZohoBillingRecurringExpensesExchangeRateInput = number;

/** 15 digit GST identification number of the vendor. */
export type ZohoBillingRecurringExpensesGstNoInput = string;

/** To check if the expense is billable */
export type ZohoBillingRecurringExpensesIsBillableInput = boolean;

/** To check if the total is inclusive of tax */
export type ZohoBillingRecurringExpensesIsInclusiveTaxInput = boolean;

/** Order of items */
export type ZohoBillingRecurringExpensesItemOrderInput = string;

/** Unique ID of Item listed */
export type ZohoBillingRecurringExpensesLineItemIdInput = string;

/** Unique identifier of the line item. */
export type ZohoBillingRecurringExpensesLineItemsInput = Array<{
	line_item_id?: ZohoBillingRecurringExpensesLineItemIdInput;
	account_id?: ZohoBillingRecurringExpensesAccountIdInput;
	description?: ZohoBillingRecurringExpensesDescriptionInput;
	amount?: ZohoBillingRecurringExpensesAmountInput;
	tax_id?: ZohoBillingRecurringExpensesTaxIdInput;
	item_order?: ZohoBillingRecurringExpensesItemOrderInput;
	product_type?: ZohoBillingRecurringExpensesProductTypeInput;
	acquisition_vat_id?: ZohoBillingRecurringExpensesAcquisitionVatIdInput;
	reverse_charge_vat_id?: ZohoBillingRecurringExpensesReverseChargeVatIdInput;
	reverse_charge_tax_id?: ZohoBillingRecurringExpensesReverseChargeTaxIdInput;
	tax_exemption_code?: ZohoBillingRecurringExpensesTaxExemptionCodeInput;
	tax_exemption_id?: ZohoBillingRecurringExpensesTaxExemptionIdInput;
}>;

/** Type of the expense. This denotes whether the expense is to be treated as a goods or service purchase. Allowed Values: <code>goods</code> and <code>service</code>. */
export type ZohoBillingRecurringExpensesProductTypeInput = string;

/** Unique ID of the tax applied */
export type ZohoBillingRecurringExpensesProjectIdInput = string;

/** Frequency of the recurrance */
export type ZohoBillingRecurringExpensesRecurrenceFrequencyInput = string;

/** Name of the Recurring Expense. <code>Maximum length [100]</code> */
export type ZohoBillingRecurringExpensesRecurrenceNameInput = string;

/** The cycle of recurrance */
export type ZohoBillingRecurringExpensesRepeatEveryInput = string;

/** Enter reverse charge tax ID */
export type ZohoBillingRecurringExpensesReverseChargeTaxIdInput = string;

/** This is the ID of the tax applied in case this is a non UK - service expense and reverse charge VAT needs to be reported. */
export type ZohoBillingRecurringExpensesReverseChargeVatIdInput = string;

/** Place from where the goods/services are supplied. (If not given, <code>place of contact</code> given for the contact will be taken) */
export type ZohoBillingRecurringExpensesSourceOfSupplyInput = string;

/** Start date of the recurring expense. Expenses will not be generated for dates prior to the current date. <code>Format [yyyy-mm-dd]</code>. */
export type ZohoBillingRecurringExpensesStartDateInput = string;

/** Enter the code for tax exemption */
export type ZohoBillingRecurringExpensesTaxExemptionCodeInput = string;

/** Enter ID of the tax exemption */
export type ZohoBillingRecurringExpensesTaxExemptionIdInput = string;

/** Unique ID for the tax */
export type ZohoBillingRecurringExpensesTaxIdInput = string;

/** Value of the Custom Field */
export type ZohoBillingRecurringExpensesValueInput = string;

/** VAT treatment for the expense. VAT treatment denotes the location of the vendor, if the vendor resides in UK then the VAT treatment is <code>uk</code>.If the vendor is in an EU country & VAT registered, you are resides in Northen Ireland and purchasing Goods then his VAT treatment is… */
export type ZohoBillingRecurringExpensesVatTreatmentInput = string;

/** The amount to be refund. */
export type ZohoBillingRefundsAmountInput = number;

/** A small description about the refund. */
export type ZohoBillingRefundsDescriptionInput = string;

/** Options for criteria */
export type ZohoBillingReportingTagsCriteriaOptionsInput = Array<{
	option_id?: ZohoBillingReportingTagsOptionIdInput;
	/** List containing filter tags and location */
	criteria_options?: Array<{
		tag_id?: ZohoBillingReportingTagsFilterTagIdInput;
		type?: ZohoBillingReportingTagsFilterTypeInput;
		/** Options selected for the criteria */
		options?: Array<ZohoBillingReportingTagsOptionIdInput>;
	}>;
}>;

/** Filter tags and location */
export type ZohoBillingReportingTagsCriteriaTagsInput = Array<{
	tag_id?: ZohoBillingReportingTagsFilterTagIdInput;
	type?: ZohoBillingReportingTagsFilterTypeInput;
}>;

/** Description */
export type ZohoBillingReportingTagsDescriptionInput = string;

/** Entities that can only be enabled or disabled which can also be called as mono-preference entities. */
export type ZohoBillingReportingTagsEntitiesInput = Array<{
	/** Entity Name<br>Possible Values: <br>Customer - <code>customers</code>, <br>Item - <code>items</code> */
	entity_name?: 'customers' | 'items';
	/** Is Enabled */
	is_enabled?: boolean;
}>;

/** Filter tag ID. If the filter 'type' is location, <code>null</code> should be passed */
export type ZohoBillingReportingTagsFilterTagIdInput = string;

/** Type of filter entity. <br>Allowed values: Tag <code>tag</code> and Location <code>location</code>. <br> */
export type ZohoBillingReportingTagsFilterTypeInput = string;

/** Is Mandatory */
export type ZohoBillingReportingTagsIsMandatoryInput = boolean;

export type ZohoBillingReportingTagsMultiPreferenceEntitiesInput = {
	/** Preference type. Currently, only <code>'transaction' and 'line_item'</code> is supported for this node */
	preference?: string;
	/** Entities that can only be enabled or disabled */
	entities?: Array<{
		/** Entity Name. Possible Values: <br>Sales - <code>sales</code>, <br>Purchases - <code>purchases</code> */
		entity_name?: 'sales' | 'purchases' | 'journals' | 'inventory_adjustment';
		/** Is Enabled */
		is_enabled?: boolean;
	}>;
};

/** Option ID */
export type ZohoBillingReportingTagsOptionIdInput = string;

/** Is the option active for the tag */
export type ZohoBillingReportingTagsOptionIsActiveInput = boolean;

/** Is the option default for the tag */
export type ZohoBillingReportingTagsOptionIsDefaultInput = boolean;

/** Option Name */
export type ZohoBillingReportingTagsOptionNameInput = string;

/** Tag ID */
export type ZohoBillingReportingTagsTagIdInput = string;

/** Tag Name */
export type ZohoBillingReportingTagsTagNameInput = string;

/** Account ID of the bank account from which payment is made by the customer. */
export type ZohoBillingSubscriptionAccountIdInput = string;

/** Code of the addon to include. Obtain it using the Addons API (GET /addons). */
export type ZohoBillingSubscriptionAddonCodeInput = string;

/** Description of the addon exclusive to this subscription. This will be displayed in place of the addon name in invoices generated for this subscription. */
export type ZohoBillingSubscriptionAddonDescriptionInput = string;

/** Boolean to check if partial payments are allowed for the contact */
export type ZohoBillingSubscriptionAllowPartialPaymentsInput = boolean;

/** The amount that needs to be charged for the subscription. */
export type ZohoBillingSubscriptionAmountInput = number;

/** Attention of the customer's billing address. */
export type ZohoBillingSubscriptionAttentionInput = string;

/** auto_collect is set to true for creating an online subscription which will charge the customer's card automatically on every renewal. To create an offline subscriptions, set auto_collect to false. */
export type ZohoBillingSubscriptionAutoCollectInput = boolean;

/** Customer's billing address object. It contains <code>attention</code>, <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code>, <code>country</code> and <code>fax</code>. */
export type ZohoBillingSubscriptionBillingAddressInput = {
	attention?: ZohoBillingSubscriptionAttentionInput;
	street?: ZohoBillingSubscriptionStreetInput;
	city?: ZohoBillingSubscriptionCityInput;
	state?: ZohoBillingSubscriptionStateInput;
	country?: ZohoBillingSubscriptionCountryInput;
	zip?: ZohoBillingSubscriptionZipInput;
	fax?: ZohoBillingSubscriptionFaxInput;
};

/** <code>billing_cycles</code> specified at the time of creation of the plan would be the default value. If this needs to be overridden for this particular subscription, a value can be provided here. */
export type ZohoBillingSubscriptionBillingCyclesInput = number;

/** If set to "true", a separate invoice will be raised for the setup fee as soon as the subscription's trial period starts. Set the value as "false", or remove this optional argument if you want the setup fee to be billed at the end of the trial period, along with the other subscription related… */
export type ZohoBillingSubscriptionCanChargeSetupFeeImmediatelyInput = boolean;

/** Enter the card_id of the card which has to be updated. Must be a valid card ID belonging to the customer specified in <code>customer_id</code>. Obtain it from the customer card list (GET /customers/{customer_id}/cards) or from the card details returned when a card was added. */
export type ZohoBillingSubscriptionCardIdInput = string;

/** Choose CFDI Usage. Allowed values:</br><code>acquisition_of_merchandise</code>, <code>return_discount_bonus</code>, <code>general_expense</code>, <code>buildings</code>, <code>furniture_office_equipment</code>, <code>transport_equipment</code>, <code>computer_equipmentdye_molds_tools</code>,… */
export type ZohoBillingSubscriptionCfdiUsageInput = string;

/** City of the customer's billing address. */
export type ZohoBillingSubscriptionCityInput = string;

/** Preferred modes of communication for the contact person at transaction level. */
export type ZohoBillingSubscriptionCommunicationPreferenceInput = {
	is_email_enabled?: ZohoBillingSubscriptionIsEmailEnabledInput;
	is_sms_enabled?: ZohoBillingSubscriptionIsSmsEnabledInput;
	is_whatsapp_enabled?: ZohoBillingSubscriptionIsWhatsappEnabledInput;
};

/** Registered name of the company the customer represents. */
export type ZohoBillingSubscriptionCompanyNameInput = string;

/** Unique ID of the Contact Person. */
export type ZohoBillingSubscriptionContactPersonIdInput = string;

/** Contact persons associated with the transaction. */
export type ZohoBillingSubscriptionContactPersonsAssociatedPayloadInput =
	Array<{
		contact_person_id?: ZohoBillingSubscriptionContactPersonIdInput;
		communication_preference?: ZohoBillingSubscriptionCommunicationPreferenceInput;
	}>;

/** Contact person ID of the customer's contact person. */
export type ZohoBillingSubscriptionContactpersonIdInput = string;

/** Country of the customer's billing address. */
export type ZohoBillingSubscriptionCountryInput = string;

/** Two letter country code of a contact with VAT treatment as <code>eu_vat_registered</code>. (This node is only available for EU VAT registered customers.) */
export type ZohoBillingSubscriptionCountryCodeInput = string;

/** The coupon code of the coupon which is to be applied to the subscription. */
export type ZohoBillingSubscriptionCouponCodeInput = string;

/** To allow creation of invoice for current billing cycle for back dated subscriptions. */
export type ZohoBillingSubscriptionCreateBackdatedInvoiceInput = boolean;

/** Customer ID of the customer for whom a subscription needs to be created. */
export type ZohoBillingSubscriptionCustomerIdInput = string;

/** Data type of the custom field. */
export type ZohoBillingSubscriptionDataTypeInput = string;

/** This will be name which will be displayed in the interface and invoices. */
export type ZohoBillingSubscriptionDisplayNameInput = string;

/** Email address of the customer. */
export type ZohoBillingSubscriptionEmailInput = string;

/** If there are any changes in the plan's subscriptions, those subscription changes can be made immediately if <code>end_of_term</code> is set to false. If <code>end_of_term</code> is set to true, the subscription changes take effect only after the current term of the subscription ends. */
export type ZohoBillingSubscriptionEndOfTermInput = boolean;

/** This will be the exchange rate provided for the organization's currency and the customer's currency. The subscription fee would be the multiplicative product of the original price and the exchange rate. */
export type ZohoBillingSubscriptionExchangeRateInput = number;

/** This is set to true if the respective plan's setup fee needs to be excluded for this subscription. */
export type ZohoBillingSubscriptionExcludeSetupFeeInput = boolean;

/** This is set to true if the respective plan's trial period needs to be excluded for this subscription. */
export type ZohoBillingSubscriptionExcludeTrialInput = boolean;

/** Fax number for the customer's billing address. */
export type ZohoBillingSubscriptionFaxInput = string;

/** First name of the customer. */
export type ZohoBillingSubscriptionFirstNameInput = string;

/** GSTIN Number for the customer. */
export type ZohoBillingSubscriptionGstNoInput = string;

/** GST Treatment for the customer.<br>Allowed values for <strong><code>gst_treatment</code></strong> : <br><code>business_gst</code>, <code>business_none</code>, <code>consumer</code>, <code>overseas</code><br> <code>business_gst</code> - For a GST Registered business owner.… */
export type ZohoBillingSubscriptionGstTreatmentInput = string;

/** Index of the custom field. It can hold any value from 1 to 10. */
export type ZohoBillingSubscriptionIndexInput = number;

/** Used to check if Email communication preference is enabled for the contact person at transaction level. */
export type ZohoBillingSubscriptionIsEmailEnabledInput = boolean;

/** Used to check if SMS communication preference is enabled for the contact person at transaction level. */
export type ZohoBillingSubscriptionIsSmsEnabledInput = boolean;

/** Set to true if customer's transactions must be tax inclusive. */
export type ZohoBillingSubscriptionIsTaxableInput = string;

/** Used to check if WhatsApp communication preference is enabled for the contact person at transaction level. */
export type ZohoBillingSubscriptionIsWhatsappEnabledInput = boolean;

/** Custom fields for a item. */
export type ZohoBillingSubscriptionItemCustomFieldsInput = Array<{
	label?: ZohoBillingSubscriptionLabelInput;
	value?: ZohoBillingSubscriptionValueInput;
}>;

/** Label of the Custom Field */
export type ZohoBillingSubscriptionLabelInput = string;

/** Last name of the customer. */
export type ZohoBillingSubscriptionLastNameInput = string;

/** Payment Due details for the invoices. */
export type ZohoBillingSubscriptionPaymentTermsInput = number;

/** Label for the paymet due details. */
export type ZohoBillingSubscriptionPaymentTermsLabelInput = string;

/** Customer's place of contact. */
export type ZohoBillingSubscriptionPlaceOfContactInput = string;

/** Place of Supply for the customer's subscription. */
export type ZohoBillingSubscriptionPlaceOfSupplyInput = string;

/** Plan code of the plan that is to be subscribed to the customer. This is the alphanumeric string defined when the plan was created. Obtain it using the Plans API (GET /plans) or from the Create Plan response. */
export type ZohoBillingSubscriptionPlanCodeInput = string;

/** Description of the plan exclusive to this subscription. This will be displayed in place of the plan name in invoices generated for this subscription. */
export type ZohoBillingSubscriptionPlanDescriptionInput = string;

/** Price of a plan for a particular subscription. If a value is provided here, the plan's price for this subscription will be changed to the given value. If no value is provided, the plan's price would be the same as what it was when it was created. */
export type ZohoBillingSubscriptionPriceInput = number;

/** Product type for UK Edition. */
export type ZohoBillingSubscriptionProductTypeInput = string;

/** Required quantity of the chosen plan. */
export type ZohoBillingSubscriptionQuantityInput = number;

/** A string of your choice is required to easily identify and keep track of your subscriptions. */
export type ZohoBillingSubscriptionReferenceIdInput = string;

/** Enter the future date to which the subscription renewal has to be postponed. Must be a date within the current billing term in YYYY-MM-DD format (e.g. 2025-12-31) */
export type ZohoBillingSubscriptionRenewalAtInput = string;

/** Unique Id of the sales person assigned for the subscription. */
export type ZohoBillingSubscriptionSalespersonIdInput = string;

/** Name of the sales person assigned for the subscription. */
export type ZohoBillingSubscriptionSalespersonNameInput = string;

/** Salutation of the customer. */
export type ZohoBillingSubscriptionSalutationInput = string;

/** Add SAT Item Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingSubscriptionSatItemKeyCodeInput = string;

/** Setup fee for the plan. */
export type ZohoBillingSubscriptionSetupFeeInput = number;

/** Unique code of the tax exemption that must be applied to setup fee. */
export type ZohoBillingSubscriptionSetupFeeTaxExemptionCodeInput = string;

/** Unique Tax Exemption ID that must be applied to setup fee. */
export type ZohoBillingSubscriptionSetupFeeTaxExemptionIdInput = string;

/** Unique ID for tax of setup fee. <code>setup_fee_tax_id</code> must be empty for applying tax Exemption. */
export type ZohoBillingSubscriptionSetupFeeTaxIdInput = string;

/** Customer's shipping address object. It contains <code>attention</code>, <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code>, <code>country</code> and <code>fax</code>. */
export type ZohoBillingSubscriptionShippingAddressInput = {
	/** Attention of the customer's shipping address. */
	attention?: string;
	/** Street of the customer's shipping address. */
	street?: string;
	/** City of the customer's shipping address. */
	city?: string;
	/** State of the customer's shipping address. */
	state?: string;
	/** Zip code of the customer's shipping address. */
	zip?: string;
	/** Country of the customer's shipping address. */
	country?: string;
	/** Fax number of the customer's shipping address. */
	fax?: string;
};

/** GSTIN of the shipping party, when it differs from the billed customer. Used for e-Way Bill and e-Invoice compliance. Max-length [15]. */
export type ZohoBillingSubscriptionShippingGstNoInput = string;

/** Legal name of the shipping party, when it differs from the billed customer. Used for e-Invoice compliance. Max-length [100]. */
export type ZohoBillingSubscriptionShippingLegalNameInput = string;

/** Trade name of the shipping party, when it differs from the billed customer. Used for e-Way Bill and e-Invoice compliance. Max-length [100]. */
export type ZohoBillingSubscriptionShippingTraderNameInput = string;

/** Generally the subscription will start on the day it is created. But, the date can also be a future or past date depending upon your usecase. For future dates, the subscription status would be Future till the starts_at date. And for past dates, the subscription status can be Trial, Live or… */
export type ZohoBillingSubscriptionStartsAtInput = string;

/** State of the customer's billing address. */
export type ZohoBillingSubscriptionStateInput = string;

/** Street of the customer's billing address. */
export type ZohoBillingSubscriptionStreetInput = string;

/** Unique identifier of the subscription quote from which a subscription will be created or updated. When included, the subscription is created or updated using the plan, pricing, coupon, and other details from the associated quote are carried over to the subscription. */
export type ZohoBillingSubscriptionSubscriptionEstimateIdInput = string;

/** ID of the Tag */
export type ZohoBillingSubscriptionTagIdInput = string;

/** Id of the Tag Option */
export type ZohoBillingSubscriptionTagOptionIdInput = string;

/** List of tags to be associated. */
export type ZohoBillingSubscriptionTagsInput = Array<{
	tag_id?: ZohoBillingSubscriptionTagIdInput;
	tag_option_id?: ZohoBillingSubscriptionTagOptionIdInput;
}>;

/** Unique ID of the tax authority. Tax authority depends on the location of the customer. For example, if the customer is located in NY, then the tax authority is NY tax authority. */
export type ZohoBillingSubscriptionTaxAuthorityIdInput = string;

/** Unique name of the tax authority. Either tax_authority_id or tax_authority_name can be given. */
export type ZohoBillingSubscriptionTaxAuthorityNameInput = string;

/** Unique code of the tax exemption. */
export type ZohoBillingSubscriptionTaxExemptionCodeInput = string;

/** Unique ID of the tax exemption. */
export type ZohoBillingSubscriptionTaxExemptionIdInput = string;

/** Unique ID of the tax or tax group that can be collected from the contact. Tax can be given only if <code>is_taxable</code> is <code>true</code>. */
export type ZohoBillingSubscriptionTaxIdInput = string;

/** ID of the TDS tax. */
export type ZohoBillingSubscriptionTdsTaxIdInput = string;

/** Defaulte Invoice Template ID for all the invoices created from the subscription. */
export type ZohoBillingSubscriptionTemplateIdInput = string;

/** Number of free trial days granted to a customer subscribed to this plan. Trial days for the subscription mentioned here will override the number of trial days provided at the time plan creation. This will be applicable even if exclude_trial=true. */
export type ZohoBillingSubscriptionTrialDaysInput = number;

/** Add SAT Unit Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingSubscriptionUnitkeyCodeInput = string;

/** Value of the Custom Field */
export type ZohoBillingSubscriptionValueInput = string;

/** VAT Registration number of a contact with length should be between 2 and 12 characters. */
export type ZohoBillingSubscriptionVatRegNoInput = string;

/** (Optional) VAT treatment for the invoices. VAT treatment denotes the location of the customer, if the customer resides in UK then the VAT treatment is <code>uk</code>. If the customer is in an EU country & VAT registered, you are resides in Northen Ireland and selling Goods then his VAT… */
export type ZohoBillingSubscriptionVatTreatmentInput = string;

/** Zip code of the customer's billing address. */
export type ZohoBillingSubscriptionZipInput = string;

/** Billing type of the task. */
export type ZohoBillingTasksBillingTypeInput = string;

/** Indicates if the task can be sync to client */
export type ZohoBillingTasksCanPushInput = boolean;

/** Completion percentage of the task. */
export type ZohoBillingTasksCompletionPercentageInput = number;

/** ID of the contact associated with the task. */
export type ZohoBillingTasksContactIdInput = string;

/** Type of the contact associated with the task. Allowed values are <code>customer</code> and <code>vendor</code> */
export type ZohoBillingTasksContactTypeInput = string;

/** List of dependencies for the task. */
export type ZohoBillingTasksDependenciesInput = Array<{
	/** ID of the dependency. */
	dependency_id?: string;
	/** Type of the dependency. */
	dependency_type?: number;
	/** ID of the entity on which the current task depends. */
	depends_on_id?: string;
	/** Type of the entity on which the current task depends. */
	depends_on_entity_type?: number;
}>;

/** Number of days after which the task is due. */
export type ZohoBillingTasksDueAfterInput = number;

/** Due date of the task. */
export type ZohoBillingTasksDueDateInput = string;

/** Email account ID to which the notification has to be sent. */
export type ZohoBillingTasksEmailAccountIdInput = string;

/** Email account type to which the notification has to be sent. */
export type ZohoBillingTasksEmailAccountTypeInput = string;

/** Folder ID of the email account to which the notification has to be sent. */
export type ZohoBillingTasksEmailFolderIdInput = string;

/** Indicates whether the task is billable. */
export type ZohoBillingTasksIsBillableInput = boolean;

/** Indicates whether the task is a sub task. */
export type ZohoBillingTasksIsSubTaskInput = boolean;

/** List of attachments to be sent along with the email notification. */
export type ZohoBillingTasksMailAttachmentsInput = Array<{
	/** ID of the attachment to be sent along with the email notification. */
	attachment_id?: string;
	/** Name of the file attached to the email notification. */
	file_name?: string;
}>;

/** Email ID to which the notification has to be sent. */
export type ZohoBillingTasksMailIdInput = string;

/** ID of the owner of the task. */
export type ZohoBillingTasksOwnerIdInput = string;

/** Comma separated list of owner IDs of the task. */
export type ZohoBillingTasksOwnerIdsInput = string;

/** ID of the parent task. */
export type ZohoBillingTasksParentIdInput = string;

/** Priority of the task. Allowed values are <code>normal</code>, <code>low</code>, <code>high</code>, <code>lowest</code> and <code>highest</code> */
export type ZohoBillingTasksPriorityInput = string;

/** ID of the recurring task. */
export type ZohoBillingTasksRecurringTaskIdInput = string;

/** ID of the related entity associated with the task. */
export type ZohoBillingTasksRelatedEntityIdInput = string;

/** Type of the related entity associated with the task. */
export type ZohoBillingTasksRelatedEntityTypeInput = string;

/** ID of the related sub entity associated with the task. */
export type ZohoBillingTasksRelatedSubEntityIdInput = string;

/** Type of the related sub entity associated with the task. */
export type ZohoBillingTasksRelatedSubEntityTypeInput = string;

/** Details of the reminder set for the task. */
export type ZohoBillingTasksReminderInput = {
	/** Number of days, months or years before the task due date to send a reminder. */
	remind_before?: number;
	/** Specific date to send the reminder. */
	remind_at?: string;
	/** Formatted date to send the reminder. */
	remind_at_formatted?: string;
	/** Type of reminder which can be days, months or years. */
	remind_type?: string;
	/** Formatted type of reminder which can be days, months or years. */
	remind_type_formatted?: string;
	/** Type of alert for the reminder. */
	alert_type?: string;
	/** Formatted type of alert for the reminder. */
	alert_type_formatted?: string;
};

/** Indicates whether to send email notification for the task. */
export type ZohoBillingTasksSendEmailNotificationInput = boolean;

/** Status of the task. */
export type ZohoBillingTasksStatusInput = string;

/** Description of the task. */
export type ZohoBillingTasksTaskDescriptionInput = string;

/** ID of the task. */
export type ZohoBillingTasksTaskIdInput = string;

/** Unique number assigned to the task. */
export type ZohoBillingTasksTaskNumberInput = string;

/** Prefix of the task number. */
export type ZohoBillingTasksTaskNumberPrefixInput = string;

/** Suffix of the task number. */
export type ZohoBillingTasksTaskNumberSuffixInput = string;

/** Rate of the task. */
export type ZohoBillingTasksTaskRateInput = number;

/** Type of the task. */
export type ZohoBillingTasksTaskTypeInput = string;

/** ID of the template used for the task. */
export type ZohoBillingTasksTemplateIdInput = string;

/** Title of the task. */
export type ZohoBillingTasksTitleInput = string;

/** List of tasks to be updated. */
export type ZohoBillingTasksUpdateTasksRequestInput = Array<{
	task_id?: ZohoBillingTasksTaskIdInput;
	owner_ids?: ZohoBillingTasksOwnerIdsInput;
	owner_id?: ZohoBillingTasksOwnerIdInput;
	task_type?: ZohoBillingTasksTaskTypeInput;
	title?: ZohoBillingTasksTitleInput;
	due_date?: ZohoBillingTasksDueDateInput;
	contact_type?: ZohoBillingTasksContactTypeInput;
	contact_id?: ZohoBillingTasksContactIdInput;
	can_push?: ZohoBillingTasksCanPushInput;
	related_entity_type?: ZohoBillingTasksRelatedEntityTypeInput;
	related_entity_id?: ZohoBillingTasksRelatedEntityIdInput;
	related_sub_entity_type?: ZohoBillingTasksRelatedSubEntityTypeInput;
	related_sub_entity_id?: ZohoBillingTasksRelatedSubEntityIdInput;
	status?: ZohoBillingTasksStatusInput;
	billing_type?: ZohoBillingTasksBillingTypeInput;
	is_billable?: ZohoBillingTasksIsBillableInput;
	task_rate?: ZohoBillingTasksTaskRateInput;
	completion_percentage?: ZohoBillingTasksCompletionPercentageInput;
	priority?: ZohoBillingTasksPriorityInput;
	send_email_notification?: ZohoBillingTasksSendEmailNotificationInput;
	mail_id?: ZohoBillingTasksMailIdInput;
	email_account_type?: ZohoBillingTasksEmailAccountTypeInput;
	email_folder_id?: ZohoBillingTasksEmailFolderIdInput;
	email_account_id?: ZohoBillingTasksEmailAccountIdInput;
	mail_attachments?: ZohoBillingTasksMailAttachmentsInput;
	reminder?: ZohoBillingTasksReminderInput;
	task_description?: ZohoBillingTasksTaskDescriptionInput;
	/** List of custom fields to be associated with the task. */
	custom_fields?: Array<{
		/** ID of the custom field. */
		customfield_id?: string;
		/** Index of the custom field. */
		index?: number;
		/** Label of the custom field. */
		label?: string;
		/** Value of the custom field. */
		value?: string;
		/** Formatted value of the custom field. */
		value_formatted?: string;
		/** Name of the custom field. */
		api_name?: string;
	}>;
	due_after?: ZohoBillingTasksDueAfterInput;
	template_id?: ZohoBillingTasksTemplateIdInput;
	task_number?: ZohoBillingTasksTaskNumberInput;
	task_number_prefix?: ZohoBillingTasksTaskNumberPrefixInput;
	task_number_suffix?: ZohoBillingTasksTaskNumberSuffixInput;
	recurring_task_id?: ZohoBillingTasksRecurringTaskIdInput;
	is_sub_task?: ZohoBillingTasksIsSubTaskInput;
	parent_id?: ZohoBillingTasksParentIdInput;
	dependencies?: ZohoBillingTasksDependenciesInput;
	/** List of tags to be associated with the task. */
	entity_tags?: Array<{
		/** Name of the tag. */
		name?: string;
		/** Color code of the tag. */
		color?: string;
	}>;
}>;

export type ZohoBillingAddonsAddAddonCommentResponse = {
	code?: number | null;
	message?: string | null;
	comment?: ZohoBillingAddonsCommentResponse | null;
};

export type ZohoBillingAddonsAddonResponse = {
	addon_code?: ZohoBillingAddonsAddonCode | null;
	name?: ZohoBillingAddonsName | null;
	unit?: ZohoBillingAddonsUnit | null;
	unit_name?: ZohoBillingAddonsUnitName | null;
	/** Pricing type of the addon can be changed and the values are <code>unit</code>, <code>volume</code>, <code>tier</code> or <code>package</code>. To know more about pricing schemes click <a href="/billing/help/product-catalog/subscription-items/addons.html#pricing-schemes">here.</a> */
	pricing_scheme?: ZohoBillingJsonValue | null;
	/** Array of objects which contains the start quantity, end quantity and price */
	price_brackets?: Array<{
		start_quantity?: ZohoBillingAddonsStartQuantity | null;
		end_quantity?: ZohoBillingAddonsEndQuantity | null;
		price?: ZohoBillingAddonsPrice | null;
	}> | null;
	type?: ZohoBillingAddonsType | null;
	interval_unit?: ZohoBillingAddonsIntervalUnit | null;
	tags?: Array<{
		/** Id of the Tag Option */
		tag_option_id?: string | null;
		is_tag_mandatory?: string | null;
		tag_name?: string | null;
		/** ID of the Tag */
		tag_id?: string | null;
		tag_option_name?: string | null;
	}> | null;
	/** Custom fields for a Addon. */
	custom_fields?: Array<{
		customfield_id?: string | null;
		is_active?: string | null;
		show_in_all_pdf?: string | null;
		value_formatted?: string | null;
		data_type?: string | null;
		index?: number | null;
		/** Label of the Custom Field */
		label?: string | null;
		show_on_pdf?: string | null;
		placeholder?: string | null;
		/** Value of the Custom Field */
		value?: string | null;
	}> | null;
	applicable_to_all_plans?: ZohoBillingAddonsApplicableToAllPlans | null;
	/** List of plans that the addon needs to be associated with. If an addon is to be associated with only two plans - "basic" and "professional", then <code>applicable_to_all_plans</code> is set to false. Only the plan codes of the plans that need to be associated with are required. */
	plans?: Array<{
		plan_code?: ZohoBillingAddonsPlanCode | null;
		/** The name of the plan. */
		name?: ZohoBillingJsonValue | null;
	}> | null;
	status?: ZohoBillingAddonsStatus | null;
	product_id?: ZohoBillingAddonsProductId | null;
	description?: ZohoBillingAddonsDescription | null;
	store_markup_description?: ZohoBillingAddonsStoreMarkupDescription | null;
	product_type?: ZohoBillingAddonsProductType | null;
	hsn_or_sac?: ZohoBillingAddonsHsnOrSac | null;
	sat_item_key_code?: ZohoBillingAddonsSatItemKeyCode | null;
	unitkey_code?: ZohoBillingAddonsUnitkeyCode | null;
	item_tax_preferences?: ZohoBillingAddonsItemTaxPreferences | null;
	tax_id?: ZohoBillingAddonsTaxId | null;
	created_time?: ZohoBillingAddonsCreatedTime | null;
	updated_time?: ZohoBillingAddonsUpdatedTime | null;
};

/** Unique string of your choice which lets you identify this addon. */
export type ZohoBillingAddonsAddonCode = string;

/** If the addon is to be associated with all plans, applicable_to_all_plans is set to <code>true</code>; otherwise, it is set to <code>false</code>. */
export type ZohoBillingAddonsApplicableToAllPlans = boolean;

export type ZohoBillingAddonsCommentResponse = {
	/** Unique ID of the comment. */
	comment_id?: string | null;
	/** ID of the addon to which the comment belongs. */
	product_id?: string | null;
	/** Content of the comment. */
	description?: string | null;
	/** ID of the user who added the comment. */
	commented_by_id?: string | null;
	/** Name of the user who added the comment. */
	commented_by?: string | null;
	/** Date on which the comment was added. */
	date?: string | null;
	/** Relative description of the comment date. */
	date_description?: string | null;
	/** Time at which the comment was added. */
	time?: string | null;
	/** Type of the comment. */
	comment_type?: string | null;
	/** Type of operation associated with the comment. */
	operation_type?: string | null;
	/** ID associated with the comment in list context. */
	invoice_id?: string | null;
};

export type ZohoBillingAddonsCreateAnAddonResponse = {
	code?: number | null;
	message?: string | null;
	addon?: ZohoBillingAddonsAddonResponse | null;
};

/** Time at which the addon was created. */
export type ZohoBillingAddonsCreatedTime = string;

export type ZohoBillingAddonsDeleteAddonCommentResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingAddonsDeleteAnAddonResponse = {
	code?: number | null;
	message?: string | null;
};

/** Short description regarding the addon. */
export type ZohoBillingAddonsDescription = string;

/** Upper limit of the addon range. */
export type ZohoBillingAddonsEndQuantity = number;

/** HSN or SAC code for Goods/Services addon */
export type ZohoBillingAddonsHsnOrSac = string;

/** The billing frequency of the addon only if type is recurring and the values can be <code>monthly</code> or <code>yearly</code>. */
export type ZohoBillingAddonsIntervalUnit = string;

/** Tax preference for addon */
export type ZohoBillingAddonsItemTaxPreferences = Array<{
	tax_specification?: ZohoBillingAddonsTaxSpecification | null;
	tax_name?: ZohoBillingAddonsTaxName | null;
	tax_percentage?: ZohoBillingAddonsTaxPercentage | null;
	tax_id?: ZohoBillingAddonsTaxId | null;
}>;

export type ZohoBillingAddonsListAddonCommentsResponse = {
	code?: number | null;
	message?: string | null;
	comments?: Array<ZohoBillingAddonsCommentResponse> | null;
};

export type ZohoBillingAddonsListAllAddonsResponse = {
	code?: number | null;
	message?: string | null;
	addons?: Array<{
		addon_code?: ZohoBillingAddonsAddonCode | null;
		name?: ZohoBillingAddonsName | null;
		unit?: ZohoBillingAddonsUnit | null;
		unit_name?: ZohoBillingAddonsUnitName | null;
		pricing_scheme?: ZohoBillingAddonsPricingScheme | null;
		/** Array of objects which contains the start quantity, end quantity and price */
		price_brackets?: Array<{
			start_quantity?: ZohoBillingAddonsStartQuantity | null;
			end_quantity?: ZohoBillingAddonsEndQuantity | null;
			price?: ZohoBillingAddonsPrice | null;
		}> | null;
		type?: ZohoBillingAddonsType | null;
		interval_unit?: ZohoBillingAddonsIntervalUnit | null;
		tags?: Array<{
			/** Id of the Tag Option */
			tag_option_id?: string | null;
			is_tag_mandatory?: string | null;
			tag_name?: string | null;
			/** ID of the Tag */
			tag_id?: string | null;
			tag_option_name?: string | null;
		}> | null;
		/** Custom fields for a Addon. */
		custom_fields?: Array<{
			customfield_id?: string | null;
			is_active?: string | null;
			show_in_all_pdf?: string | null;
			value_formatted?: string | null;
			data_type?: string | null;
			index?: number | null;
			/** Label of the Custom Field */
			label?: string | null;
			show_on_pdf?: string | null;
			placeholder?: string | null;
			/** Value of the Custom Field */
			value?: string | null;
		}> | null;
		applicable_to_all_plans?: ZohoBillingAddonsApplicableToAllPlans | null;
		status?: ZohoBillingAddonsStatus | null;
		product_id?: ZohoBillingAddonsProductId | null;
		description?: ZohoBillingAddonsDescription | null;
		store_markup_description?: ZohoBillingAddonsStoreMarkupDescription | null;
		product_type?: ZohoBillingAddonsProductType | null;
		hsn_or_sac?: ZohoBillingAddonsHsnOrSac | null;
		sat_item_key_code?: ZohoBillingAddonsSatItemKeyCode | null;
		unitkey_code?: ZohoBillingAddonsUnitkeyCode | null;
		item_tax_preferences?: ZohoBillingAddonsItemTaxPreferences | null;
		tax_id?: ZohoBillingAddonsTaxId | null;
		created_time?: ZohoBillingAddonsCreatedTime | null;
		updated_time?: ZohoBillingAddonsUpdatedTime | null;
	}> | null;
};

export type ZohoBillingAddonsMarkAsActiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingAddonsMarkAsInactiveResponse = {
	code?: number | null;
	message?: string | null;
};

/** Name of your choice to be displayed in the interface and invoices. */
export type ZohoBillingAddonsName = string;

/** The plan code of the plan to which the addon is to be applied. */
export type ZohoBillingAddonsPlanCode = string;

/** Per unit cost of the addon for the selected range. For the "package" pricing scheme, this would be the price of the specified quantity of addons. */
export type ZohoBillingAddonsPrice = number;

/** Pricing type of the addon can be changed and the values are <code>unit</code>, <code>volume</code>, <code>tier</code> or <code>package</code>. To know more about pricing schemes click <a href="/billing/help/product-catalog/subscription-items/addons.html#pricing-schemes">here.</a> */
export type ZohoBillingAddonsPricingScheme = string;

/** Product ID to which you want to associate this addon with. */
export type ZohoBillingAddonsProductId = string;

/** Product type for UK Edition. */
export type ZohoBillingAddonsProductType = string;

export type ZohoBillingAddonsRetrieveAnAddonResponse = {
	code?: number | null;
	message?: string | null;
	addon?: {
		addon_code?: ZohoBillingAddonsAddonCode | null;
		name?: ZohoBillingAddonsName | null;
		unit?: ZohoBillingAddonsUnit | null;
		unit_name?: ZohoBillingAddonsUnitName | null;
		pricing_scheme?: ZohoBillingAddonsPricingScheme | null;
		/** Array of objects which contains the start quantity, end quantity and price */
		price_brackets?: Array<{
			start_quantity?: ZohoBillingAddonsStartQuantity | null;
			end_quantity?: ZohoBillingAddonsEndQuantity | null;
			price?: ZohoBillingAddonsPrice | null;
		}> | null;
		type?: ZohoBillingAddonsType | null;
		interval_unit?: ZohoBillingAddonsIntervalUnit | null;
		tags?: Array<{
			/** Id of the Tag Option */
			tag_option_id?: string | null;
			is_tag_mandatory?: string | null;
			tag_name?: string | null;
			/** ID of the Tag */
			tag_id?: string | null;
			tag_option_name?: string | null;
		}> | null;
		/** Custom fields for a Addon. */
		custom_fields?: Array<{
			customfield_id?: string | null;
			is_active?: string | null;
			show_in_all_pdf?: string | null;
			value_formatted?: string | null;
			data_type?: string | null;
			index?: number | null;
			/** Label of the Custom Field */
			label?: string | null;
			show_on_pdf?: string | null;
			placeholder?: string | null;
			/** Value of the Custom Field */
			value?: string | null;
		}> | null;
		applicable_to_all_plans?: ZohoBillingAddonsApplicableToAllPlans | null;
		/** List of plans that the addon needs to be associated with. If an addon is to be associated with only two plans - "basic" and "professional", then <code>applicable_to_all_plans</code> is set to false. Only the plan codes of the plans that need to be associated with are required. */
		plans?: Array<{
			plan_code?: ZohoBillingAddonsPlanCode | null;
			/** The name of the plan. */
			name?: ZohoBillingJsonValue | null;
		}> | null;
		status?: ZohoBillingAddonsStatus | null;
		product_id?: ZohoBillingAddonsProductId | null;
		description?: ZohoBillingAddonsDescription | null;
		store_markup_description?: ZohoBillingAddonsStoreMarkupDescription | null;
		product_type?: ZohoBillingAddonsProductType | null;
		hsn_or_sac?: ZohoBillingAddonsHsnOrSac | null;
		sat_item_key_code?: ZohoBillingAddonsSatItemKeyCode | null;
		unitkey_code?: ZohoBillingAddonsUnitkeyCode | null;
		item_tax_preferences?: ZohoBillingAddonsItemTaxPreferences | null;
		tax_id?: ZohoBillingAddonsTaxId | null;
		created_time?: ZohoBillingAddonsCreatedTime | null;
		updated_time?: ZohoBillingAddonsUpdatedTime | null;
	} | null;
};

/** Add SAT Item Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingAddonsSatItemKeyCode = string;

/** Lower limit of the addon range. */
export type ZohoBillingAddonsStartQuantity = number;

/** Status of the addon. It can either be <code>active</code> or <code>inactive</code>. */
export type ZohoBillingAddonsStatus = string;

/** Long Description regarding the plan. */
export type ZohoBillingAddonsStoreMarkupDescription = string;

/** Tax ID to which you would like to associate with this addon. */
export type ZohoBillingAddonsTaxId = string;

/** Name of the tax to which subscription is associated. */
export type ZohoBillingAddonsTaxName = string;

/** Percentage of tax applied to the plan/addon */
export type ZohoBillingAddonsTaxPercentage = number;

/** Tax specification for the addon. It can be either <code>inter</code> or <code>intra</code>. */
export type ZohoBillingAddonsTaxSpecification = string;

/** Indicates type of the addon. This could be either <code>recurring</code> or <code>one_time</code>. */
export type ZohoBillingAddonsType = string;

/** A name of your choice to refer to one unit of the addon. */
export type ZohoBillingAddonsUnit = string;

/** A name of your choice to refer to one unit of the addon. <code>Max-length [20]</code> */
export type ZohoBillingAddonsUnitName = string;

/** Add Unit Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingAddonsUnitkeyCode = string;

export type ZohoBillingAddonsUpdateAnAddonResponse = {
	code?: number | null;
	message?: string | null;
	addon?: {
		addon_code?: ZohoBillingAddonsAddonCode | null;
		name?: ZohoBillingAddonsName | null;
		unit?: ZohoBillingAddonsUnit | null;
		unit_name?: ZohoBillingAddonsUnitName | null;
		pricing_scheme?: ZohoBillingAddonsPricingScheme | null;
		/** Array of objects which contains the start quantity, end quantity and price */
		price_brackets?: Array<{
			start_quantity?: ZohoBillingAddonsStartQuantity | null;
			end_quantity?: ZohoBillingAddonsEndQuantity | null;
			price?: ZohoBillingAddonsPrice | null;
		}> | null;
		type?: ZohoBillingAddonsType | null;
		interval_unit?: ZohoBillingAddonsIntervalUnit | null;
		tags?: Array<{
			/** Id of the Tag Option */
			tag_option_id?: string | null;
			is_tag_mandatory?: string | null;
			tag_name?: string | null;
			/** ID of the Tag */
			tag_id?: string | null;
			tag_option_name?: string | null;
		}> | null;
		/** Custom fields for a Addon. */
		custom_fields?: Array<{
			customfield_id?: string | null;
			is_active?: string | null;
			show_in_all_pdf?: string | null;
			value_formatted?: string | null;
			data_type?: string | null;
			index?: number | null;
			/** Label of the Custom Field */
			label?: string | null;
			show_on_pdf?: string | null;
			placeholder?: string | null;
			/** Value of the Custom Field */
			value?: string | null;
		}> | null;
		applicable_to_all_plans?: ZohoBillingAddonsApplicableToAllPlans | null;
		/** List of plans that the addon needs to be associated with. If an addon is to be associated with only two plans - "basic" and "professional", then <code>applicable_to_all_plans</code> is set to false. Only the plan codes of the plans that need to be associated with are required. */
		plans?: Array<{
			plan_code?: ZohoBillingAddonsPlanCode | null;
			/** The name of the plan. */
			name?: ZohoBillingJsonValue | null;
		}> | null;
		status?: ZohoBillingAddonsStatus | null;
		product_id?: ZohoBillingAddonsProductId | null;
		description?: ZohoBillingAddonsDescription | null;
		store_markup_description?: ZohoBillingAddonsStoreMarkupDescription | null;
		product_type?: ZohoBillingAddonsProductType | null;
		hsn_or_sac?: ZohoBillingAddonsHsnOrSac | null;
		sat_item_key_code?: ZohoBillingAddonsSatItemKeyCode | null;
		unitkey_code?: ZohoBillingAddonsUnitkeyCode | null;
		item_tax_preferences?: ZohoBillingAddonsItemTaxPreferences | null;
		tax_id?: ZohoBillingAddonsTaxId | null;
		created_time?: ZohoBillingAddonsCreatedTime | null;
		updated_time?: ZohoBillingAddonsUpdatedTime | null;
	} | null;
};

/** Time at which the addon details were last updated. */
export type ZohoBillingAddonsUpdatedTime = string;

/** Account ID of the bank account from which payment is about to made by the customer. */
export type ZohoBillingBankAccountAccountId = string;

export type ZohoBillingBankAccountBankAccountsResponse = {
	account_id?: ZohoBillingBankAccountAccountId | null;
	customer_id?: ZohoBillingBankAccountCustomerId | null;
	customer_name?: ZohoBillingBankAccountCustomerName | null;
	gateway?: ZohoBillingBankAccountGateway | null;
	last_four_digits?: ZohoBillingBankAccountLastFourDigits | null;
	status?: ZohoBillingBankAccountStatus | null;
	last_modified_time?: ZohoBillingBankAccountLastModifiedTime | null;
	created_time?: ZohoBillingBankAccountCreatedTime | null;
	created_by_id?: ZohoBillingBankAccountCreatedById | null;
	created_by_name?: ZohoBillingBankAccountCreatedByName | null;
};

/** Unique ID to denote the user who added the bank account. */
export type ZohoBillingBankAccountCreatedById = string;

/** Name of the user who added the bank account. */
export type ZohoBillingBankAccountCreatedByName = string;

/** Time at which the contact person was created. */
export type ZohoBillingBankAccountCreatedTime = string;

/** Unique ID associated with the customer. */
export type ZohoBillingBankAccountCustomerId = string;

/** Name of the customer, whom the bank account is associated. */
export type ZohoBillingBankAccountCustomerName = string;

/** Payment gateway through which payment needs to be made. Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>,… */
export type ZohoBillingBankAccountGateway = string;

/** Last four digits of the customer's bank account. */
export type ZohoBillingBankAccountLastFourDigits = number;

/** Time at which the contact person details were last updated. */
export type ZohoBillingBankAccountLastModifiedTime = string;

export type ZohoBillingBankAccountRetrieveABankAccountInformationResponse = {
	code?: number | null;
	message?: string | null;
	bank_accounts?: Array<ZohoBillingBankAccountBankAccountsResponse> | null;
};

/** Status of the bank account. */
export type ZohoBillingBankAccountStatus = string;

export type ZohoBillingCardsCardResponse = {
	customer_id?: ZohoBillingCardsCustomerId | null;
	card_id?: ZohoBillingCardsCardId | null;
	last_four_digits?: ZohoBillingCardsLastFourDigits | null;
	expiry_month?: ZohoBillingCardsExpiryMonth | null;
	expiry_year?: ZohoBillingCardsExpiryYear | null;
	payment_gateway?: ZohoBillingCardsPaymentGateway | null;
	first_name?: ZohoBillingCardsFirstName | null;
	last_name?: ZohoBillingCardsLastName | null;
	street?: ZohoBillingCardsStreet | null;
	city?: ZohoBillingCardsCity | null;
	state?: ZohoBillingCardsState | null;
	zip?: ZohoBillingCardsZip | null;
	country?: ZohoBillingCardsCountry | null;
	created_time?: ZohoBillingCardsCreatedTime | null;
	updated_time?: ZohoBillingCardsUpdatedTime | null;
};

/** Card ID of the card from which payment is about to made by the customer. */
export type ZohoBillingCardsCardId = string;

/** City mentioned in the customer's card address. */
export type ZohoBillingCardsCity = string;

/** The country mentioned in the customer's card address. */
export type ZohoBillingCardsCountry = string;

/** Time at which the contact person was created. */
export type ZohoBillingCardsCreatedTime = string;

/** Unique ID associated with the customer. */
export type ZohoBillingCardsCustomerId = string;

export type ZohoBillingCardsDeleteACreditCardResponse = {
	code?: number | null;
	message?: string | null;
};

/** Expiry month of the customer's card. */
export type ZohoBillingCardsExpiryMonth = number;

/** Expiry year of the customer's card. */
export type ZohoBillingCardsExpiryYear = number;

/** Customer's first name in card. */
export type ZohoBillingCardsFirstName = string;

/** Last four digits of the customer's card. */
export type ZohoBillingCardsLastFourDigits = number;

/** Customer's last name in card. */
export type ZohoBillingCardsLastName = string;

export type ZohoBillingCardsListAllActiveCreditCardsOfACustomerResponse = {
	code?: number | null;
	message?: string | null;
	cards?: Array<{
		card_id?: ZohoBillingCardsCardId | null;
		customer_id?: ZohoBillingCardsCustomerId | null;
		status?: ZohoBillingCardsStatus | null;
		last_four_digits?: ZohoBillingCardsLastFourDigits | null;
		expiry_month?: ZohoBillingCardsExpiryMonth | null;
		expiry_year?: ZohoBillingCardsExpiryYear | null;
		payment_gateway?: ZohoBillingCardsPaymentGateway | null;
		created_time?: ZohoBillingCardsCreatedTime | null;
		updated_time?: ZohoBillingCardsUpdatedTime | null;
	}> | null;
};

/** Payment gateway through which payment needs to be made. Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>,… */
export type ZohoBillingCardsPaymentGateway = string;

export type ZohoBillingCardsRetrieveACreditCardInformationResponse = {
	code?: number | null;
	message?: string | null;
	card?: ZohoBillingCardsCardResponse | null;
};

/** State mentioned in the customer's card address. */
export type ZohoBillingCardsState = string;

/** Status of the card. */
export type ZohoBillingCardsStatus = string;

/** The street mentioned in the customer's card address. */
export type ZohoBillingCardsStreet = string;

/** Time at which the contact person details were last updated. */
export type ZohoBillingCardsUpdatedTime = string;

/** Zip code mentioned in the customer's card address. */
export type ZohoBillingCardsZip = string;

export type ZohoBillingContactPersonsContactPersonResponse = {
	contactperson_id?: ZohoBillingContactPersonsContactpersonId | null;
	first_name?: ZohoBillingContactPersonsFirstName | null;
	last_name?: ZohoBillingContactPersonsLastName | null;
	email?: ZohoBillingContactPersonsEmail | null;
	mobile?: ZohoBillingContactPersonsMobile | null;
	phone?: ZohoBillingContactPersonsPhone | null;
	fax?: ZohoBillingContactPersonsFax | null;
	customer_id?: ZohoBillingContactPersonsCustomerId | null;
	created_time?: ZohoBillingContactPersonsCreatedTime | null;
	updated_time?: ZohoBillingContactPersonsUpdatedTime | null;
};

/** Unique ID generated by the server.This can be used as an identifier. */
export type ZohoBillingContactPersonsContactpersonId = string;

export type ZohoBillingContactPersonsCreateAContactPersonResponse = {
	code?: number | null;
	message?: string | null;
	contact_person?: ZohoBillingContactPersonsContactPersonResponse | null;
};

/** Time at which the contact person was created. */
export type ZohoBillingContactPersonsCreatedTime = string;

/** Customer ID of the customer the contact person is associated with. */
export type ZohoBillingContactPersonsCustomerId = string;

export type ZohoBillingContactPersonsDeleteAContactPersonResponse = {
	code?: number | null;
	message?: string | null;
};

/** Email ID of the contact person to whom notifications regarding the subscription needs to be sent. */
export type ZohoBillingContactPersonsEmail = string;

/** Customer's fax number. */
export type ZohoBillingContactPersonsFax = string;

/** First name of the contact person. */
export type ZohoBillingContactPersonsFirstName = string;

/** Last name of the contact person. */
export type ZohoBillingContactPersonsLastName = string;

export type ZohoBillingContactPersonsListOfAllContactPersonsResponse = {
	code?: number | null;
	message?: string | null;
	contact_persons?: Array<{
		contactperson_id?: ZohoBillingContactPersonsContactpersonId | null;
		first_name?: ZohoBillingContactPersonsFirstName | null;
		last_name?: ZohoBillingContactPersonsLastName | null;
		email?: ZohoBillingContactPersonsEmail | null;
		mobile?: ZohoBillingContactPersonsMobile | null;
		phone?: ZohoBillingContactPersonsPhone | null;
	}> | null;
};

/** Mobile number of the contact person. */
export type ZohoBillingContactPersonsMobile = string;

/** Landline or fixed line number of the contact person. */
export type ZohoBillingContactPersonsPhone = string;

export type ZohoBillingContactPersonsRetrieveAContactPersonResponse = {
	code?: number | null;
	message?: string | null;
	contact_person?: {
		contactperson_id?: ZohoBillingContactPersonsContactpersonId | null;
		first_name?: ZohoBillingContactPersonsFirstName | null;
		last_name?: ZohoBillingContactPersonsLastName | null;
		email?: ZohoBillingContactPersonsEmail | null;
		mobile?: ZohoBillingContactPersonsMobile | null;
		phone?: ZohoBillingContactPersonsPhone | null;
		fax?: ZohoBillingContactPersonsFax | null;
		customer_id?: ZohoBillingContactPersonsCustomerId | null;
		created_time?: ZohoBillingContactPersonsCreatedTime | null;
		updated_time?: ZohoBillingContactPersonsUpdatedTime | null;
	} | null;
};

export type ZohoBillingContactPersonsUpdateAContactPersonResponse = {
	code?: number | null;
	message?: string | null;
	contact_person?: {
		contactperson_id?: ZohoBillingContactPersonsContactpersonId | null;
		first_name?: ZohoBillingContactPersonsFirstName | null;
		last_name?: ZohoBillingContactPersonsLastName | null;
		email?: ZohoBillingContactPersonsEmail | null;
		mobile?: ZohoBillingContactPersonsMobile | null;
		phone?: ZohoBillingContactPersonsPhone | null;
		fax?: ZohoBillingContactPersonsFax | null;
		customer_id?: ZohoBillingContactPersonsCustomerId | null;
		created_time?: ZohoBillingContactPersonsCreatedTime | null;
		updated_time?: ZohoBillingContactPersonsUpdatedTime | null;
	} | null;
};

/** Time at which the contact person details were last updated. */
export type ZohoBillingContactPersonsUpdatedTime = string;

/** The addon code of the addon to which the coupon is to be applied. */
export type ZohoBillingCouponsAddonCode = string;

/** The coupon can be applied to all one-time addons,all recurring addons,all addons, selected addons or none of the existing addons. The values can be <code>all_addons</code>, <code>all_recurring</code>,<code>all_onetime</code>, <code>none</code> or <code>select</code>. */
export type ZohoBillingCouponsApplyToAddons = string;

/** The coupon can be applied to all existing plans, selected plans or none of the existing plans. The values can be <code>all</code>, <code>none</code> or <code>select</code>. */
export type ZohoBillingCouponsApplyToPlans = string;

export type ZohoBillingCouponsBulkMarkCouponSetsAsActiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingCouponsBulkMarkCouponSetsAsInactiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingCouponsCouponResponse = {
	coupon_code?: ZohoBillingCouponsCouponCode | null;
	name?: ZohoBillingCouponsName | null;
	description?: ZohoBillingCouponsDescription | null;
	type?: ZohoBillingCouponsType | null;
	duration?: ZohoBillingCouponsDuration | null;
	status?: ZohoBillingCouponsStatus | null;
	discount_by?: ZohoBillingCouponsDiscountBy | null;
	discount_value?: ZohoBillingCouponsDiscountValue | null;
	product_id?: ZohoBillingCouponsProductId | null;
	max_redemption?: ZohoBillingCouponsMaxRedemption | null;
	redemption_count?: ZohoBillingCouponsRedemptionCount | null;
	expiry_at?: ZohoBillingCouponsExpiryAt | null;
	apply_to_plans?: ZohoBillingCouponsApplyToPlans | null;
	/** List of plans that the coupon needs to be associated with. If a coupon is to be associated with only two plans - "basic" and "professional", then <code>apply_to_plans</code> is set to be selected. Only the plan codes of the plans that need to be associated with the coupon are required. */
	plans?: Array<{
		plan_code?: ZohoBillingCouponsPlanCode | null;
		/** Plan to which the coupon is to be applied. */
		name?: ZohoBillingJsonValue | null;
	}> | null;
	apply_to_addons?: ZohoBillingCouponsApplyToAddons | null;
	/** List of addons that the coupon needs to be associated with. If a coupon is to be associated with only two addons - "Email Basic" and "Email Professional", then <code>apply_to_addons</code> is set to be selected. Only the addon codes of the addons that need to be associated with the coupon are… */
	addons?: Array<{
		addon_code?: ZohoBillingCouponsAddonCode | null;
		/** Name of the coupon. */
		name?: ZohoBillingJsonValue | null;
	}> | null;
	created_time?: ZohoBillingCouponsCreatedTime | null;
	updated_time?: ZohoBillingCouponsUpdatedTime | null;
};

/** Unique string of your choice which lets you identify this coupon. */
export type ZohoBillingCouponsCouponCode = string;

export type ZohoBillingCouponsCreateAnCouponResponse = {
	code?: number | null;
	message?: string | null;
	coupon?: ZohoBillingCouponsCouponResponse | null;
};

/** Time at which the coupon was created. */
export type ZohoBillingCouponsCreatedTime = string;

export type ZohoBillingCouponsDeleteACouponResponse = {
	code?: number | null;
	message?: string | null;
};

/** A small description about the coupon. */
export type ZohoBillingCouponsDescription = string;

/** Percentage off or Flat rate discounts can be offered. The value can either be <code>flat</code> or <code>percentage</code>. */
export type ZohoBillingCouponsDiscountBy = string;

/** Represents the coupon discount value, applied as either a percentage or a flat amount based on discount_by, and deducted from the total price of applicable plans/addons.For percentage discounts, the value should include the % symbol (e.g., 10%).For example,on Rs.1000,a 10% discount results in… */
export type ZohoBillingCouponsDiscountValue = number;

/** This indicates the number of times the coupon has to applied to the invoices generated for a particular subscription. */
export type ZohoBillingCouponsDuration = number;

/** Date on which the coupon expires. The coupon cannot be applied to new subscriptions after this date. However, coupons with <code>type</code>=<code>forever</code> already applied to subscriptions can still be redeemed. */
export type ZohoBillingCouponsExpiryAt = string;

export type ZohoBillingCouponsListAllCouponsResponse = {
	code?: number | null;
	message?: string | null;
	coupons?: Array<{
		coupon_code?: ZohoBillingCouponsCouponCode | null;
		name?: ZohoBillingCouponsName | null;
		description?: ZohoBillingCouponsDescription | null;
		type?: ZohoBillingCouponsType | null;
		status?: ZohoBillingCouponsStatus | null;
		discount_by?: ZohoBillingCouponsDiscountBy | null;
		discount_value?: ZohoBillingCouponsDiscountValue | null;
		product_id?: ZohoBillingCouponsProductId | null;
		max_redemption?: ZohoBillingCouponsMaxRedemption | null;
		redemption_count?: ZohoBillingCouponsRedemptionCount | null;
		expiry_at?: ZohoBillingCouponsExpiryAt | null;
		created_time?: ZohoBillingCouponsCreatedTime | null;
		updated_time?: ZohoBillingCouponsUpdatedTime | null;
	}> | null;
};

export type ZohoBillingCouponsMarkCouponAsActiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingCouponsMarkCouponAsInactiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingCouponsMarkCouponSetAsActiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingCouponsMarkCouponSetAsInactiveResponse = {
	code?: number | null;
	message?: string | null;
};

/** Maximum number of subscriptions the coupon can be used for. The status of the coupon will be changed to <code>maxed_out</code> once this limit is reached. */
export type ZohoBillingCouponsMaxRedemption = number;

/** Name of the coupon to be displayed in the interface and invoices. */
export type ZohoBillingCouponsName = string;

/** The plan code of the plan to which the coupon is to be applied. */
export type ZohoBillingCouponsPlanCode = string;

/** The Product ID of the product for which the coupon has to be created. */
export type ZohoBillingCouponsProductId = string;

/** Number of subscriptions the coupon has been used for at present. */
export type ZohoBillingCouponsRedemptionCount = number;

export type ZohoBillingCouponsRetrieveACouponResponse = {
	code?: number | null;
	message?: string | null;
	coupon?: {
		coupon_code?: ZohoBillingCouponsCouponCode | null;
		name?: ZohoBillingCouponsName | null;
		description?: ZohoBillingCouponsDescription | null;
		type?: ZohoBillingCouponsType | null;
		duration?: ZohoBillingCouponsDuration | null;
		status?: ZohoBillingCouponsStatus | null;
		discount_by?: ZohoBillingCouponsDiscountBy | null;
		discount_value?: ZohoBillingCouponsDiscountValue | null;
		product_id?: ZohoBillingCouponsProductId | null;
		max_redemption?: ZohoBillingCouponsMaxRedemption | null;
		redemption_count?: ZohoBillingCouponsRedemptionCount | null;
		expiry_at?: ZohoBillingCouponsExpiryAt | null;
		apply_to_plans?: ZohoBillingCouponsApplyToPlans | null;
		/** List of plans that the coupon needs to be associated with. If a coupon is to be associated with only two plans - "basic" and "professional", then <code>apply_to_plans</code> is set to be selected. Only the plan codes of the plans that need to be associated with the coupon are required. */
		plans?: Array<{
			plan_code?: ZohoBillingCouponsPlanCode | null;
			/** Plan to which the coupon is to be applied. */
			name?: ZohoBillingJsonValue | null;
		}> | null;
		apply_to_addons?: ZohoBillingCouponsApplyToAddons | null;
		/** List of addons that the coupon needs to be associated with. If a coupon is to be associated with only two addons - "Email Basic" and "Email Professional", then <code>apply_to_addons</code> is set to be selected. Only the addon codes of the addons that need to be associated with the coupon are… */
		addons?: Array<{
			addon_code?: ZohoBillingCouponsAddonCode | null;
			/** Name of the coupon. */
			name?: ZohoBillingJsonValue | null;
		}> | null;
		created_time?: ZohoBillingCouponsCreatedTime | null;
		updated_time?: ZohoBillingCouponsUpdatedTime | null;
	} | null;
};

/** Status of the coupon. It can either be <code>active</code>, <code>inactive</code>, <code>expired</code> or <code>maxed_out</code> */
export type ZohoBillingCouponsStatus = string;

/** This indicates whether the coupon is to be applied only once, particular number of times or every time an invoice is raised for the subscription. It can either be <code>one_time</code>, <code>duration</code>, <code>forever</code>. */
export type ZohoBillingCouponsType = string;

export type ZohoBillingCouponsUpdateACouponResponse = {
	code?: number | null;
	message?: string | null;
	coupon?: {
		coupon_code?: ZohoBillingCouponsCouponCode | null;
		name?: ZohoBillingCouponsName | null;
		description?: ZohoBillingCouponsDescription | null;
		type?: ZohoBillingCouponsType | null;
		duration?: ZohoBillingCouponsDuration | null;
		status?: ZohoBillingCouponsStatus | null;
		discount_by?: ZohoBillingCouponsDiscountBy | null;
		discount_value?: ZohoBillingCouponsDiscountValue | null;
		product_id?: ZohoBillingCouponsProductId | null;
		max_redemption?: ZohoBillingCouponsMaxRedemption | null;
		redemption_count?: ZohoBillingCouponsRedemptionCount | null;
		expiry_at?: ZohoBillingCouponsExpiryAt | null;
		apply_to_plans?: ZohoBillingCouponsApplyToPlans | null;
		/** List of plans that the coupon needs to be associated with. If a coupon is to be associated with only two plans - "basic" and "professional", then <code>apply_to_plans</code> is set to be selected. Only the plan codes of the plans that need to be associated with the coupon are required. */
		plans?: Array<{
			plan_code?: ZohoBillingCouponsPlanCode | null;
			/** Plan to which the coupon is to be applied. */
			name?: ZohoBillingJsonValue | null;
		}> | null;
		apply_to_addons?: ZohoBillingCouponsApplyToAddons | null;
		/** List of addons that the coupon needs to be associated with. If a coupon is to be associated with only two addons - "Email Basic" and "Email Professional", then <code>apply_to_addons</code> is set to be selected. Only the addon codes of the addons that need to be associated with the coupon are… */
		addons?: Array<{
			addon_code?: ZohoBillingCouponsAddonCode | null;
			/** Name of the coupon. */
			name?: ZohoBillingJsonValue | null;
		}> | null;
		created_time?: ZohoBillingCouponsCreatedTime | null;
		updated_time?: ZohoBillingCouponsUpdatedTime | null;
	} | null;
};

/** Time at which the coupon details were last updated. */
export type ZohoBillingCouponsUpdatedTime = string;

/** Unique ID to denote the account. */
export type ZohoBillingCreditNotesAccountId = string;

/** Name of the account. */
export type ZohoBillingCreditNotesAccountName = string;

/** Amount paid for the invoice. */
export type ZohoBillingCreditNotesAmount = number;

/** Amount paid for the invoice. */
export type ZohoBillingCreditNotesAmountApplied = number;

export type ZohoBillingCreditNotesApplyCreditsToMultipleInvoicesResponse = {
	code?: number | null;
	message?: string | null;
	/** List of invoices for which the credit note has been raised. Each entry contains <code>invoice_id</code> and <code>amount</code>. */
	invoices?: Array<{
		invoice_id?: ZohoBillingCreditNotesInvoiceId | null;
		amount_applied?: ZohoBillingCreditNotesAmountApplied | null;
	}> | null;
};

/** The unapplied credits. */
export type ZohoBillingCreditNotesBalance = number;

/** Unique code for the creditnote line item. */
export type ZohoBillingCreditNotesCode = string;

export type ZohoBillingCreditNotesCreateACreditNoteResponse = {
	code?: number | null;
	message?: string | null;
	credit_note?: ZohoBillingCreditNotesCreditNoteResponse | null;
};

/** Time at which the credit note was created. */
export type ZohoBillingCreditNotesCreatedTime = string;

export type ZohoBillingCreditNotesCreditNoteResponse = {
	creditnote_id?: ZohoBillingCreditNotesCreditnoteId | null;
	creditnote_number?: ZohoBillingCreditNotesCreditnoteNumber | null;
	date?: ZohoBillingCreditNotesDate | null;
	status?: ZohoBillingCreditNotesStatus | null;
	customer_id?: ZohoBillingCreditNotesCustomerId | null;
	customer_name?: ZohoBillingCreditNotesCustomerName | null;
	/** Additional fields for the Credit-Notes. */
	custom_fields?: Array<{
		index?: ZohoBillingCreditNotesIndex | null;
		value?: ZohoBillingCreditNotesValue | null;
		label?: ZohoBillingCreditNotesLabel | null;
		data_type?: ZohoBillingCreditNotesDataType | null;
	}> | null;
	reference_number?: ZohoBillingCreditNotesReferenceNumber | null;
	email?: ZohoBillingCreditNotesEmail | null;
	total?: ZohoBillingCreditNotesTotal | null;
	balance?: ZohoBillingCreditNotesBalance | null;
	/** List of items involved in the credit note. This contains <code>item_id</code>, <code>description</code>, <code>quantity</code>, <code>price</code> and <code>item_total</code>. */
	creditnote_items?: Array<{
		item_id?: ZohoBillingCreditNotesItemId | null;
		description?: ZohoBillingCreditNotesDescription | null;
		code?: ZohoBillingCreditNotesCode | null;
		tags?: ZohoBillingCreditNotesTags | null;
		item_custom_fields?: ZohoBillingCreditNotesItemCustomFields | null;
		name?: ZohoBillingCreditNotesName | null;
		type?: ZohoBillingCreditNotesType | null;
		account_id?: ZohoBillingCreditNotesAccountId | null;
		account_name?: ZohoBillingCreditNotesAccountName | null;
		quantity?: ZohoBillingCreditNotesQuantity | null;
		tax_id?: ZohoBillingCreditNotesTaxId | null;
		tds_tax_id?: ZohoBillingCreditNotesTdsTaxId | null;
		price?: ZohoBillingCreditNotesPrice | null;
		item_total?: ZohoBillingCreditNotesItemTotal | null;
		sat_item_key_code?: ZohoBillingCreditNotesSatItemKeyCode | null;
		unitkey_code?: ZohoBillingCreditNotesUnitkeyCode | null;
	}> | null;
	/** List of invoices for which the credit note has been raised. Each entry contains <code>invoice_id</code> and <code>amount</code>. */
	invoices?: Array<{
		invoice_id?: ZohoBillingCreditNotesInvoiceId | null;
		invoice_number?: ZohoBillingCreditNotesInvoiceNumber | null;
		amount?: ZohoBillingCreditNotesAmount | null;
	}> | null;
	/** Taxes associated wit the subscription. */
	taxes?: Array<{
		tax_id?: ZohoBillingCreditNotesTaxId | null;
		tax_name?: ZohoBillingCreditNotesTaxName | null;
		tax_amount?: ZohoBillingCreditNotesTaxAmount | null;
	}> | null;
	currency_code?: ZohoBillingCreditNotesCurrencyCode | null;
	currency_symbol?: ZohoBillingCreditNotesCurrencySymbol | null;
	created_time?: ZohoBillingCreditNotesCreatedTime | null;
	updated_time?: ZohoBillingCreditNotesUpdatedTime | null;
	template_id?: ZohoBillingCreditNotesTemplateId | null;
	template_name?: ZohoBillingCreditNotesTemplateName | null;
	notes?: ZohoBillingCreditNotesNotes | null;
	terms?: ZohoBillingCreditNotesTerms | null;
};

/** Unique ID of the credit note generated by the server. */
export type ZohoBillingCreditNotesCreditnoteId = string;

/** Unique number generated (starts with CN) which will be displayed in the interface and credit notes. */
export type ZohoBillingCreditNotesCreditnoteNumber = string;

/** Customer's currency code. This currency code is used in credit notes. */
export type ZohoBillingCreditNotesCurrencyCode = string;

/** Customer's currency symbol. */
export type ZohoBillingCreditNotesCurrencySymbol = string;

/** Customer ID of the customer for whom the credit note is raised. */
export type ZohoBillingCreditNotesCustomerId = string;

/** Name of the customer to whom the credit note is raised. */
export type ZohoBillingCreditNotesCustomerName = string;

/** Data type of the custom field. */
export type ZohoBillingCreditNotesDataType = string;

/** The date on which credit note is raised. */
export type ZohoBillingCreditNotesDate = string;

export type ZohoBillingCreditNotesDeleteACreditNoteResponse = {
	code?: number | null;
	message?: string | null;
};

/** A small description about the item. */
export type ZohoBillingCreditNotesDescription = string;

/** Email address of the customer. */
export type ZohoBillingCreditNotesEmail = string;

export type ZohoBillingCreditNotesEmailACreditNoteResponse = {
	code?: number | null;
	message?: string | null;
};

/** Index of the custom field. It can hold any value from 1 to 10. */
export type ZohoBillingCreditNotesIndex = number;

/** Invoice ID of the required invoice. */
export type ZohoBillingCreditNotesInvoiceId = string;

/** Invoice number of the required invoice. */
export type ZohoBillingCreditNotesInvoiceNumber = string;

/** Custom fields for a item. */
export type ZohoBillingCreditNotesItemCustomFields = Array<{
	label?: ZohoBillingCreditNotesLabel | null;
	value?: ZohoBillingCreditNotesValue | null;
}>;

/** Unique string generated for the item to which a refund is to be made. */
export type ZohoBillingCreditNotesItemId = string;

/** Total credits raised by this item. This would be the multiplicative product of item price and quantity. */
export type ZohoBillingCreditNotesItemTotal = number;

/** Label of the Custom Field */
export type ZohoBillingCreditNotesLabel = string;

/** Name of the credit */
export type ZohoBillingCreditNotesName = string;

/** A short note for the credit note. */
export type ZohoBillingCreditNotesNotes = string;

export type ZohoBillingCreditNotesOpenAVoidedCreditNoteResponse = {
	code?: number | null;
	message?: string | null;
};

/** The price of the item included. */
export type ZohoBillingCreditNotesPrice = number;

/** Quantity of the item included. */
export type ZohoBillingCreditNotesQuantity = number;

/** Reference number generated for the payment. A string of your choice can also be used as the reference number. */
export type ZohoBillingCreditNotesReferenceNumber = string;

export type ZohoBillingCreditNotesRetreiveACreditNoteResponse = {
	code?: number | null;
	message?: string | null;
	credit_note?: {
		creditnote_id?: ZohoBillingCreditNotesCreditnoteId | null;
		creditnote_number?: ZohoBillingCreditNotesCreditnoteNumber | null;
		date?: ZohoBillingCreditNotesDate | null;
		status?: ZohoBillingCreditNotesStatus | null;
		customer_id?: ZohoBillingCreditNotesCustomerId | null;
		customer_name?: ZohoBillingCreditNotesCustomerName | null;
		/** Additional fields for the Credit-Notes. */
		custom_fields?: Array<{
			index?: ZohoBillingCreditNotesIndex | null;
			value?: ZohoBillingCreditNotesValue | null;
			label?: ZohoBillingCreditNotesLabel | null;
			data_type?: ZohoBillingCreditNotesDataType | null;
		}> | null;
		reference_number?: ZohoBillingCreditNotesReferenceNumber | null;
		email?: ZohoBillingCreditNotesEmail | null;
		total?: ZohoBillingCreditNotesTotal | null;
		balance?: ZohoBillingCreditNotesBalance | null;
		/** List of items involved in the credit note. This contains <code>item_id</code>, <code>description</code>, <code>quantity</code>, <code>price</code> and <code>item_total</code>. */
		creditnote_items?: Array<{
			item_id?: ZohoBillingCreditNotesItemId | null;
			description?: ZohoBillingCreditNotesDescription | null;
			code?: ZohoBillingCreditNotesCode | null;
			tags?: ZohoBillingCreditNotesTags | null;
			item_custom_fields?: ZohoBillingCreditNotesItemCustomFields | null;
			name?: ZohoBillingCreditNotesName | null;
			type?: ZohoBillingCreditNotesType | null;
			account_id?: ZohoBillingCreditNotesAccountId | null;
			account_name?: ZohoBillingCreditNotesAccountName | null;
			quantity?: ZohoBillingCreditNotesQuantity | null;
			tax_id?: ZohoBillingCreditNotesTaxId | null;
			tds_tax_id?: ZohoBillingCreditNotesTdsTaxId | null;
			price?: ZohoBillingCreditNotesPrice | null;
			item_total?: ZohoBillingCreditNotesItemTotal | null;
			sat_item_key_code?: ZohoBillingCreditNotesSatItemKeyCode | null;
			unitkey_code?: ZohoBillingCreditNotesUnitkeyCode | null;
		}> | null;
		/** List of invoices for which the credit note has been raised. Each entry contains <code>invoice_id</code> and <code>amount</code>. */
		invoices?: Array<{
			invoice_id?: ZohoBillingCreditNotesInvoiceId | null;
			invoice_number?: ZohoBillingCreditNotesInvoiceNumber | null;
			amount?: ZohoBillingCreditNotesAmount | null;
		}> | null;
		/** Taxes associated wit the subscription. */
		taxes?: Array<{
			tax_id?: ZohoBillingCreditNotesTaxId | null;
			tax_name?: ZohoBillingCreditNotesTaxName | null;
			tax_amount?: ZohoBillingCreditNotesTaxAmount | null;
		}> | null;
		currency_code?: ZohoBillingCreditNotesCurrencyCode | null;
		currency_symbol?: ZohoBillingCreditNotesCurrencySymbol | null;
		created_time?: ZohoBillingCreditNotesCreatedTime | null;
		updated_time?: ZohoBillingCreditNotesUpdatedTime | null;
		template_id?: ZohoBillingCreditNotesTemplateId | null;
		template_name?: ZohoBillingCreditNotesTemplateName | null;
		notes?: ZohoBillingCreditNotesNotes | null;
		terms?: ZohoBillingCreditNotesTerms | null;
	} | null;
};

/** Add SAT Item Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingCreditNotesSatItemKeyCode = string;

/** Status of the credit note. This can be <code>open</code>, <code>closed</code> or <code>void</code>. */
export type ZohoBillingCreditNotesStatus = string;

/** ID of the Tag */
export type ZohoBillingCreditNotesTagId = string;

/** Id of the Tag Option */
export type ZohoBillingCreditNotesTagOptionId = string;

/** List of tags associated with the item. */
export type ZohoBillingCreditNotesTags = Array<{
	tag_id?: ZohoBillingCreditNotesTagId | null;
	tag_option_id?: ZohoBillingCreditNotesTagOptionId | null;
}>;

/** Tax amount applied to the subscription. */
export type ZohoBillingCreditNotesTaxAmount = string;

/** Unique to denote the tax associate dto the creditnote */
export type ZohoBillingCreditNotesTaxId = string;

/** Unique name for tax. */
export type ZohoBillingCreditNotesTaxName = string;

/** ID of the TDS tax. */
export type ZohoBillingCreditNotesTdsTaxId = string;

/** Unique ID of the creditnote template */
export type ZohoBillingCreditNotesTemplateId = string;

/** Name of the default template of the creditnote. */
export type ZohoBillingCreditNotesTemplateName = string;

/** Terms & condition to be displayed in the credit note. */
export type ZohoBillingCreditNotesTerms = string;

/** Total credits raised in this credit note. */
export type ZohoBillingCreditNotesTotal = number;

/** Type of the creditnote line item. */
export type ZohoBillingCreditNotesType = number;

/** Add SAT Unit Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingCreditNotesUnitkeyCode = string;

/** Time at which the credit note details were last updated. */
export type ZohoBillingCreditNotesUpdatedTime = string;

/** Value of the Custom Field */
export type ZohoBillingCreditNotesValue = string;

export type ZohoBillingCreditNotesVoidACreditNoteResponse = {
	code?: number | null;
	message?: string | null;
};

/** API name of the field */
export type ZohoBillingCustomModulesApiName = string;

export type ZohoBillingCustomModulesAppliedFilter = string;

/** List of approvers */
export type ZohoBillingCustomModulesApproversList = string;

export type ZohoBillingCustomModulesBulkUpdateCustomModuleResponse = {
	code?: number | null;
	message?: string | null;
	module_record?: ZohoBillingCustomModulesModuleRecordModulePut | null;
};

/** To get whether the record can be approved */
export type ZohoBillingCustomModulesCanApprove = boolean;

/** Whether the record can be submitted */
export type ZohoBillingCustomModulesCanSubmit = boolean;

/** Value of the custom Field */
export type ZohoBillingCustomModulesCfDebtAmount = number;

/** The formatted value of the custom Field */
export type ZohoBillingCustomModulesCfDebtAmountFormatted = string;

/** ID of the comment */
export type ZohoBillingCustomModulesCommentId = string;

/** Type of the comment */
export type ZohoBillingCustomModulesCommentType = string;

/** The user who commented */
export type ZohoBillingCustomModulesCommentedBy = string;

/** The user ID who added the comment */
export type ZohoBillingCustomModulesCommentedById = string;

export type ZohoBillingCustomModulesComments = Array<{
	date?: ZohoBillingCustomModulesDate | null;
	commented_by?: ZohoBillingCustomModulesCommentedBy | null;
	operation_type?: ZohoBillingCustomModulesOperationType | null;
	comment_type?: ZohoBillingCustomModulesCommentType | null;
	date_formatted?: ZohoBillingCustomModulesDateFormatted | null;
	description?: ZohoBillingCustomModulesDescription | null;
	time?: ZohoBillingCustomModulesTime | null;
	comment_id?: ZohoBillingCustomModulesCommentId | null;
	commented_by_id?: ZohoBillingCustomModulesCommentedById | null;
}>;

export type ZohoBillingCustomModulesCreateCustomModulesResponse = {
	code?: number | null;
	message?: string | null;
	module_record?: ZohoBillingCustomModulesModuleRecord | null;
};

export type ZohoBillingCustomModulesCreateModuleConfigurationResponse = {
	code?: number | null;
	message?: string | null;
	module?: ZohoBillingCustomModulesModuleConfiguration | null;
};

/** Created by User ID */
export type ZohoBillingCustomModulesCreatedById = string;

/** Creation Time of the Sales Order */
export type ZohoBillingCustomModulesCreatedTime = string;

/** Formatted value of created time */
export type ZohoBillingCustomModulesCreatedTimeFormatted = string;

/** Data Type of the Field */
export type ZohoBillingCustomModulesDataType = string;

/** Formattd data type of the field */
export type ZohoBillingCustomModulesDataTypeFormatted = string;

/** The date of the comment added */
export type ZohoBillingCustomModulesDate = string;

/** Date of the comment */
export type ZohoBillingCustomModulesDateFormatted = string;

export type ZohoBillingCustomModulesDeleteCustomModulesResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingCustomModulesDeleteIndividualRecordsResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingCustomModulesDeleteModuleConfigurationResponse = {
	code?: number | null;
	message?: string | null;
};

/** Description of the comment */
export type ZohoBillingCustomModulesDescription = string;

/** User Email */
export type ZohoBillingCustomModulesEmail = string;

/** Field ID */
export type ZohoBillingCustomModulesFieldId = string;

export type ZohoBillingCustomModulesGetIndividualRecordDetailsResponse = {
	code?: number | null;
	message?: string | null;
	module_record?: ZohoBillingCustomModulesModuleRecordGet | null;
	module_record_hash?: ZohoBillingCustomModulesModuleRecordHash | null;
	users?: ZohoBillingCustomModulesUsers | null;
};

export type ZohoBillingCustomModulesGetModuleConfigurationResponse = {
	code?: number | null;
	message?: string | null;
	module?: ZohoBillingCustomModulesModuleConfiguration | null;
};

export type ZohoBillingCustomModulesGetRecordListOfACustomModuleResponse = {
	code?: number | null;
	message?: string | null;
	module_record?: ZohoBillingCustomModulesModuleRecord | null;
	page_context?: ZohoBillingCustomModulesPageContext | null;
};

export type ZohoBillingCustomModulesHasMorePage = boolean;

/** Help Text */
export type ZohoBillingCustomModulesHelpText = string;

/** User ID */
export type ZohoBillingCustomModulesId = number;

/** Field is active */
export type ZohoBillingCustomModulesIsActive = boolean;

/** Is the User is current User */
export type ZohoBillingCustomModulesIsCurrentUser = boolean;

/** Field is mandatory */
export type ZohoBillingCustomModulesIsMandatory = boolean;

/** Label/ Field Name */
export type ZohoBillingCustomModulesLabel = string;

/** Last modified by User ID */
export type ZohoBillingCustomModulesLastModifiedById = string;

/** Last Modified time of the Sales Order */
export type ZohoBillingCustomModulesLastModifiedTime = string;

/** Formatted value of modified Time */
export type ZohoBillingCustomModulesLastModifiedTimeFormatted = string;

export type ZohoBillingCustomModulesListModuleConfigurationsResponse = {
	code?: number | null;
	message?: string | null;
	modules?: Array<ZohoBillingCustomModulesModuleConfiguration> | null;
};

/** Maximum length of the field */
export type ZohoBillingCustomModulesMaxLength = number;

/** Module API Name */
export type ZohoBillingCustomModulesModuleApiName = string;

export type ZohoBillingCustomModulesModuleConfiguration = {
	/** Unique identifier of the module. */
	module_id?: string | null;
	/** Display name of the custom module. */
	module_name?: string | null;
	/** API name of the custom module (starts with cm_). */
	module_api_name?: string | null;
	/** Whether the module is active. */
	is_active?: boolean | null;
	/** Singular form of the module name. */
	singular_name?: string | null;
	/** Plural form of the module name. */
	plural_name?: string | null;
};

export type ZohoBillingCustomModulesModuleFields = Array<{
	field_id?: ZohoBillingCustomModulesFieldId | null;
	is_active?: ZohoBillingCustomModulesIsActive | null;
	is_mandatory?: ZohoBillingCustomModulesIsMandatory | null;
	label?: ZohoBillingCustomModulesLabel | null;
	api_name?: ZohoBillingCustomModulesApiName | null;
	data_type_formatted?: ZohoBillingCustomModulesDataTypeFormatted | null;
	value_formatted?: ZohoBillingCustomModulesValueFormatted | null;
	data_type?: ZohoBillingCustomModulesDataType | null;
	pii_type?: ZohoBillingCustomModulesPiiType | null;
	value?: ZohoBillingCustomModulesValue | null;
	max_length?: ZohoBillingCustomModulesMaxLength | null;
	help_text?: ZohoBillingCustomModulesHelpText | null;
}>;

/** Name of the Module */
export type ZohoBillingCustomModulesModuleName = string;

/** Module name in plural */
export type ZohoBillingCustomModulesModulePluralName = string;

export type ZohoBillingCustomModulesModuleRecord =
	Array<ZohoBillingCustomModulesModuleRecordResponse>;

export type ZohoBillingCustomModulesModuleRecordResponse = {
	module_record_id?: ZohoBillingCustomModulesRecordId | null;
	module_api_name?: ZohoBillingCustomModulesModuleApiName | null;
	last_modified_time?: ZohoBillingCustomModulesLastModifiedTime | null;
	last_modified_time_formatted?: ZohoBillingCustomModulesLastModifiedTimeFormatted | null;
	created_time?: ZohoBillingCustomModulesCreatedTime | null;
	created_time_formatted?: ZohoBillingCustomModulesCreatedTime | null;
	created_by_id?: ZohoBillingCustomModulesCreatedTimeFormatted | null;
	last_modified_by_id?: ZohoBillingCustomModulesLastModifiedById | null;
	record_name?: ZohoBillingCustomModulesRecordName | null;
	record_name_formatted?: ZohoBillingCustomModulesRecordNameFormatted | null;
	cf_debt_amount?: ZohoBillingCustomModulesCfDebtAmount | null;
	cf_debt_amount_formatted?: ZohoBillingCustomModulesCfDebtAmountFormatted | null;
};

export type ZohoBillingCustomModulesModuleRecordGet = {
	module_plural_name?: ZohoBillingCustomModulesModulePluralName | null;
	comments?: ZohoBillingCustomModulesComments | null;
	module_api_name?: ZohoBillingCustomModulesModuleApiName | null;
	shared_type?: ZohoBillingCustomModulesSharedType | null;
	can_submit?: ZohoBillingCustomModulesCanSubmit | null;
	approvers_list?: ZohoBillingCustomModulesApproversList | null;
	can_approve?: ZohoBillingCustomModulesCanApprove | null;
	module_name?: ZohoBillingCustomModulesModuleName | null;
	module_fields?: ZohoBillingCustomModulesModuleFields | null;
	module_record_id?: ZohoBillingCustomModulesModuleRecordId | null;
	shared_to?: ZohoBillingCustomModulesSharedTo | null;
};

export type ZohoBillingCustomModulesModuleRecordHash = {
	module_record_id?: ZohoBillingCustomModulesDate | null;
	module_api_name?: ZohoBillingCustomModulesModuleApiName | null;
	last_modified_time?: ZohoBillingCustomModulesLastModifiedTime | null;
	last_modified_time_formatted?: ZohoBillingCustomModulesLastModifiedTimeFormatted | null;
	created_time?: ZohoBillingCustomModulesCreatedTime | null;
	created_time_formatted?: ZohoBillingCustomModulesCreatedTimeFormatted | null;
	created_by_id?: ZohoBillingCustomModulesCreatedById | null;
	last_modified_by_id?: ZohoBillingCustomModulesLastModifiedById | null;
	record_name?: ZohoBillingCustomModulesRecordName | null;
	record_name_formatted?: ZohoBillingCustomModulesRecordNameFormatted | null;
};

/** Reeccord ID */
export type ZohoBillingCustomModulesModuleRecordId = string;

export type ZohoBillingCustomModulesModuleRecordModulePut = Array<{
	module_record_id?: ZohoBillingCustomModulesRecordId | null;
	module_api_name?: ZohoBillingCustomModulesModuleApiName | null;
	last_modified_time?: ZohoBillingCustomModulesLastModifiedTime | null;
	last_modified_time_formatted?: ZohoBillingCustomModulesLastModifiedTimeFormatted | null;
	created_time?: ZohoBillingCustomModulesCreatedTime | null;
	created_time_formatted?: ZohoBillingCustomModulesCreatedTime | null;
	created_by_id?: ZohoBillingCustomModulesCreatedTimeFormatted | null;
	last_modified_by_id?: ZohoBillingCustomModulesLastModifiedById | null;
	record_name?: ZohoBillingCustomModulesRecordName | null;
	record_name_formatted?: ZohoBillingCustomModulesRecordNameFormatted | null;
	cf_debt_amount?: ZohoBillingCustomModulesCfDebtAmount | null;
	cf_debt_amount_formatted?: ZohoBillingCustomModulesCfDebtAmountFormatted | null;
	code?: number | null;
	message?: string | null;
}>;

/** User Name */
export type ZohoBillingCustomModulesName = string;

/** Type of the operation */
export type ZohoBillingCustomModulesOperationType = string;

export type ZohoBillingCustomModulesPage = number;

export type ZohoBillingCustomModulesPageContext = {
	page?: ZohoBillingCustomModulesPage | null;
	per_page?: ZohoBillingCustomModulesPerPage | null;
	has_more_page?: ZohoBillingCustomModulesHasMorePage | null;
	applied_filter?: ZohoBillingCustomModulesAppliedFilter | null;
	sort_column?: ZohoBillingCustomModulesSortColumn | null;
	sort_order?: ZohoBillingCustomModulesSortOrder | null;
};

export type ZohoBillingCustomModulesPerPage = number;

/** User Photo URL */
export type ZohoBillingCustomModulesPhotoUrl = string;

/** PII type of the Field */
export type ZohoBillingCustomModulesPiiType = string;

/** ID of the Custom Module Record */
export type ZohoBillingCustomModulesRecordId = string;

/** Name of the record */
export type ZohoBillingCustomModulesRecordName = string;

/** Name of the Record Formatted */
export type ZohoBillingCustomModulesRecordNameFormatted = string;

/** The users ID to whome it should be shared */
export type ZohoBillingCustomModulesSharedTo = Array<string>;

/** Sharing type */
export type ZohoBillingCustomModulesSharedType = string;

export type ZohoBillingCustomModulesSortColumn = string;

export type ZohoBillingCustomModulesSortOrder = string;

/** User Text */
export type ZohoBillingCustomModulesText = string;

/** Time of the record added */
export type ZohoBillingCustomModulesTime = string;

export type ZohoBillingCustomModulesUpdateCustomModuleResponse = {
	code?: number | null;
	message?: string | null;
	module_record?: ZohoBillingCustomModulesModuleRecord | null;
};

export type ZohoBillingCustomModulesUpdateModuleConfigurationResponse = {
	code?: number | null;
	message?: string | null;
	module?: ZohoBillingCustomModulesModuleConfiguration | null;
};

export type ZohoBillingCustomModulesUsers = Array<{
	id?: ZohoBillingCustomModulesId | null;
	text?: ZohoBillingCustomModulesText | null;
	name?: ZohoBillingCustomModulesName | null;
	email?: ZohoBillingCustomModulesEmail | null;
	photo_url?: ZohoBillingCustomModulesPhotoUrl | null;
	is_current_user?: ZohoBillingCustomModulesIsCurrentUser | null;
}>;

/** Value of the Field */
export type ZohoBillingCustomModulesValue = string;

/** Formatted value of the Field */
export type ZohoBillingCustomModulesValueFormatted = string;

/** Set to true if ACH payment is supported for the customer. */
export type ZohoBillingCustomersAchSupported = boolean;

/** Amount involved in the transaction. */
export type ZohoBillingCustomersAmount = string;

/** Order of the attached file for a particular customer. */
export type ZohoBillingCustomersAttachmentOrder = ZohoBillingJsonValue;

/** Attention of the customer's billing address. */
export type ZohoBillingCustomersAttention = string;

/** Customer's billing address object. It contains <code>attention</code>,<code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code>,<code>country</code>, <code>state_code</code> and <code>fax</code>. */
export type ZohoBillingCustomersBillingAddress = {
	attention?: ZohoBillingCustomersAttention | null;
	street?: ZohoBillingCustomersStreet | null;
	city?: ZohoBillingCustomersCity | null;
	state?: ZohoBillingCustomersState | null;
	zip?: ZohoBillingCustomersZip | null;
	country?: ZohoBillingCustomersCountry | null;
	state_code?: ZohoBillingCustomersStateCode | null;
	fax?: ZohoBillingCustomersFax | null;
};

/** Set to true if bank account can be associated. */
export type ZohoBillingCustomersCanAddBankAccount = boolean;

/** Set to true if card can be associated. */
export type ZohoBillingCustomersCanAddCard = boolean;

/** Set to true if the attachment can be viewed in Client Portal. */
export type ZohoBillingCustomersCanShowInPortal = ZohoBillingJsonValue;

/** City of the customer's billing address. */
export type ZohoBillingCustomersCity = string;

/** Registered name of the company the customer represents. */
export type ZohoBillingCustomersCompanyName = string;

/** Country of the customer's billing address. */
export type ZohoBillingCustomersCountry = string;

export type ZohoBillingCustomersCreateACustomerResponse = {
	code?: number | null;
	message?: string | null;
	customer?: ZohoBillingCustomersCustomerResponse | null;
};

/** Time at which the customer was created. */
export type ZohoBillingCustomersCreatedTime = string;

/** Unique Id used to denote the credit note template. */
export type ZohoBillingCustomersCreditnoteTemplateId = string;

/** Currency code of the currency in which the customer wants to pay. If currency_code is not specified here, the currency chosen in your Zoho Billing organization will be used for billing. */
export type ZohoBillingCustomersCurrencyCode = string;

/** Currency ID of the customer's currency. */
export type ZohoBillingCustomersCurrencyId = string;

export type ZohoBillingCustomersCustomerResponse = {
	customer_id?: ZohoBillingCustomersCustomerId | null;
	display_name?: ZohoBillingCustomersDisplayName | null;
	salutation?: ZohoBillingCustomersSalutation | null;
	first_name?: ZohoBillingCustomersFirstName | null;
	last_name?: ZohoBillingCustomersLastName | null;
	email?: ZohoBillingCustomersEmail | null;
	tags?: Array<{
		/** Id of the Tag Option */
		tag_option_id?: string | null;
		is_tag_mandatory?: string | null;
		tag_name?: string | null;
		/** ID of the Tag */
		tag_id?: string | null;
		tag_option_name?: string | null;
	}> | null;
	company_name?: ZohoBillingCustomersCompanyName | null;
	phone?: ZohoBillingCustomersPhone | null;
	mobile?: ZohoBillingCustomersMobile | null;
	website?: ZohoBillingCustomersWebsite | null;
	is_portal_enabled?: ZohoBillingCustomersIsPortalEnabled | null;
	department?: ZohoBillingCustomersDepartment | null;
	designation?: ZohoBillingCustomersDesignation | null;
	billing_address?: ZohoBillingCustomersBillingAddress | null;
	shipping_address?: ZohoBillingCustomersShippingAddress | null;
	currency_code?: ZohoBillingCustomersCurrencyCode | null;
	currency_id?: ZohoBillingCustomersCurrencyId | null;
	ach_supported?: ZohoBillingCustomersAchSupported | null;
	twitter?: ZohoBillingCustomersTwitter | null;
	facebook?: ZohoBillingCustomersFacebook | null;
	skype?: ZohoBillingCustomersSkype | null;
	notes?: ZohoBillingCustomersNotes | null;
	gst_no?: ZohoBillingCustomersGstNo | null;
	gst_treatment?: ZohoBillingCustomersGstTreatment | null;
	tax_reg_no?: ZohoBillingCustomersTaxRegNo | null;
	tds_tax_id?: ZohoBillingCustomersTdsTaxId | null;
	tax_treatment?: ZohoBillingCustomersTaxTreatment | null;
	tax_regime?: ZohoBillingCustomersTaxRegime | null;
	is_tds_registered?: ZohoBillingCustomersIsTdsRegistered | null;
	place_of_contact?: ZohoBillingCustomersPlaceOfContact | null;
	price_precision?: ZohoBillingCustomersPricePrecision | null;
	unused_credits?: ZohoBillingCustomersUnusedCredits | null;
	outstanding?: ZohoBillingCustomersOutstanding | null;
	status?: ZohoBillingCustomersStatus | null;
	/** Additional fields for customers. */
	custom_fields?: Array<{
		index?: ZohoBillingCustomersIndex | null;
		value?: ZohoBillingCustomersValue | null;
		data_type?: ZohoBillingCustomersDataType | null;
		label?: ZohoBillingCustomersLabel | null;
	}> | null;
	zcrm_account_id?: ZohoBillingCustomersZcrmAccountId | null;
	zcrm_contact_id?: ZohoBillingCustomersZcrmContactId | null;
	updated_time?: ZohoBillingCustomersUpdatedTime | null;
	created_time?: ZohoBillingCustomersCreatedTime | null;
	source?: ZohoBillingCustomersSource | null;
	payment_terms?: ZohoBillingCustomersPaymentTerms | null;
	payment_terms_label?: ZohoBillingCustomersPaymentTermsLabel | null;
	is_linked_with_zohocrm?: ZohoBillingCustomersIsLinkedWithZohocrm | null;
	primary_contactperson_id?: ZohoBillingCustomersPrimaryContactpersonId | null;
	can_add_card?: ZohoBillingCustomersCanAddCard | null;
	can_add_bank_account?: ZohoBillingCustomersCanAddBankAccount | null;
	/** Default templates associated with the customer. */
	default_templates?: {
		invoice_template_id?: ZohoBillingCustomersInvoiceTemplateId | null;
		creditnote_template_id?: ZohoBillingCustomersCreditnoteTemplateId | null;
	} | null;
	/** List of files attached to a particular customer. */
	documents?: Array<{
		can_show_in_portal?: ZohoBillingCustomersCanShowInPortal | null;
		file_name?: ZohoBillingCustomersFileName | null;
		file_type?: ZohoBillingCustomersFileType | null;
		file_size?: ZohoBillingCustomersFileSize | null;
		file_size_formatted?: ZohoBillingCustomersFileSizeFormatted | null;
		document_id?: ZohoBillingCustomersDocumentId | null;
		attachment_order?: ZohoBillingCustomersAttachmentOrder | null;
	}> | null;
};

/** Unique ID generated by the server. This is used as identifier. */
export type ZohoBillingCustomersCustomerId = string;

/** Data type of the custom field. */
export type ZohoBillingCustomersDataType = string;

/** Date when the transaction was recorded. */
export type ZohoBillingCustomersDate = string;

export type ZohoBillingCustomersDeleteACustomerResponse = {
	code?: number | null;
	message?: string | null;
};

/** Customer's department. */
export type ZohoBillingCustomersDepartment = string;

/** Customer's designation. */
export type ZohoBillingCustomersDesignation = string;

/** Name of the customer which will be displayed in the interface and invoices. */
export type ZohoBillingCustomersDisplayName = string;

/** Unique ID of the attached file. */
export type ZohoBillingCustomersDocumentId = ZohoBillingJsonValue;

/** Email address of the customer. */
export type ZohoBillingCustomersEmail = string;

/** Facebook profile of the customer. */
export type ZohoBillingCustomersFacebook = string;

/** Fax number for the customer's billing address. */
export type ZohoBillingCustomersFax = string;

/** Name of the attached file. */
export type ZohoBillingCustomersFileName = ZohoBillingJsonValue;

export type ZohoBillingCustomersFileSize = ZohoBillingJsonValue;

export type ZohoBillingCustomersFileSizeFormatted = ZohoBillingJsonValue;

/** Type of the attached file. */
export type ZohoBillingCustomersFileType = ZohoBillingJsonValue;

/** First name of the customer. */
export type ZohoBillingCustomersFirstName = string;

/** GSTIN Number for the customer. */
export type ZohoBillingCustomersGstNo = string;

/** GST Treatment for the customer.<br>Allowed values for <strong><code>gst_treatment</code></strong> : <br><code>business_gst</code>, <code>business_none</code>, <code>consumer</code>, <code>overseas</code><br> <code>business_gst</code> - For a GST Registered business owner.… */
export type ZohoBillingCustomersGstTreatment = string;

/** Denotes whether a customer has any attachments associated with it. */
export type ZohoBillingCustomersHasAttachment = ZohoBillingJsonValue;

/** Index of the custom field. It can hold any value from 1 to 10. */
export type ZohoBillingCustomersIndex = number;

/** Unique Id used to denote the invoice template. */
export type ZohoBillingCustomersInvoiceTemplateId = string;

/** Denotes whether imported from GApps. */
export type ZohoBillingCustomersIsGappsCustomer = boolean;

/** Set to true if linked with Zoho CRM. */
export type ZohoBillingCustomersIsLinkedWithZohocrm = boolean;

/** Is Client portal enabled for the customer. */
export type ZohoBillingCustomersIsPortalEnabled = boolean;

/** Boolean to check if tax is registered. */
export type ZohoBillingCustomersIsTdsRegistered = boolean;

/** Label of the custom field. */
export type ZohoBillingCustomersLabel = string;

/** Last name of the customer. */
export type ZohoBillingCustomersLastName = string;

export type ZohoBillingCustomersListAllCustomersResponse = {
	code?: number | null;
	message?: string | null;
	customers?: Array<{
		customer_id?: ZohoBillingCustomersCustomerId | null;
		display_name?: ZohoBillingCustomersDisplayName | null;
		salutation?: ZohoBillingCustomersSalutation | null;
		first_name?: ZohoBillingCustomersFirstName | null;
		last_name?: ZohoBillingCustomersLastName | null;
		email?: ZohoBillingCustomersEmail | null;
		tags?: ZohoBillingCustomersTags | null;
		company_name?: ZohoBillingCustomersCompanyName | null;
		phone?: ZohoBillingCustomersPhone | null;
		mobile?: ZohoBillingCustomersMobile | null;
		website?: ZohoBillingCustomersWebsite | null;
		department?: ZohoBillingCustomersDepartment | null;
		designation?: ZohoBillingCustomersDesignation | null;
		currency_code?: ZohoBillingCustomersCurrencyCode | null;
		unused_credits?: ZohoBillingCustomersUnusedCredits | null;
		outstanding?: ZohoBillingCustomersOutstanding | null;
		is_gapps_customer?: ZohoBillingCustomersIsGappsCustomer | null;
		updated_time?: ZohoBillingCustomersUpdatedTime | null;
		created_time?: ZohoBillingCustomersCreatedTime | null;
		has_attachment?: ZohoBillingCustomersHasAttachment | null;
	}> | null;
};

export type ZohoBillingCustomersListOfTransactionsResponse = {
	code?: number | null;
	message?: string | null;
	transactions?: Array<{
		transaction_id?: ZohoBillingCustomersTransactionId | null;
		reference_id?: ZohoBillingCustomersReferenceId | null;
		date?: ZohoBillingCustomersDate | null;
		type?: ZohoBillingCustomersType | null;
		status?: ZohoBillingCustomersStatus | null;
		amount?: ZohoBillingCustomersAmount | null;
	}> | null;
};

export type ZohoBillingCustomersMarkAsActiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingCustomersMarkAsInactiveResponse = {
	code?: number | null;
	message?: string | null;
};

/** Customer's mobile phone number. */
export type ZohoBillingCustomersMobile = string;

/** A short note about the customer. */
export type ZohoBillingCustomersNotes = string;

/** Amount that has to be paid to the customer. */
export type ZohoBillingCustomersOutstanding = number;

/** Net payment term for the customer. */
export type ZohoBillingCustomersPaymentTerms = number;

/** Text field of payment terms. */
export type ZohoBillingCustomersPaymentTermsLabel = string;

/** Customer's landline or fixed-line number. */
export type ZohoBillingCustomersPhone = string;

/** Customer's place of contact. */
export type ZohoBillingCustomersPlaceOfContact = string;

/** The Price Precision of the selected currency for the customer */
export type ZohoBillingCustomersPricePrecision = number;

/** Unique Id of primary contact person. This ID will refer to contactperson_id for this customer. */
export type ZohoBillingCustomersPrimaryContactpersonId = string;

/** Unique reference number to denote the transaction. */
export type ZohoBillingCustomersReferenceId = string;

export type ZohoBillingCustomersRetrieveACustomerResponse = {
	code?: number | null;
	message?: string | null;
	customer?: {
		customer_id?: ZohoBillingCustomersCustomerId | null;
		display_name?: ZohoBillingCustomersDisplayName | null;
		salutation?: ZohoBillingCustomersSalutation | null;
		first_name?: ZohoBillingCustomersFirstName | null;
		last_name?: ZohoBillingCustomersLastName | null;
		email?: ZohoBillingCustomersEmail | null;
		tags?: Array<{
			/** Id of the Tag Option */
			tag_option_id?: string | null;
			is_tag_mandatory?: string | null;
			tag_name?: string | null;
			/** ID of the Tag */
			tag_id?: string | null;
			tag_option_name?: string | null;
		}> | null;
		company_name?: ZohoBillingCustomersCompanyName | null;
		phone?: ZohoBillingCustomersPhone | null;
		mobile?: ZohoBillingCustomersMobile | null;
		website?: ZohoBillingCustomersWebsite | null;
		designation?: ZohoBillingCustomersDesignation | null;
		department?: ZohoBillingCustomersDepartment | null;
		is_portal_enabled?: ZohoBillingCustomersIsPortalEnabled | null;
		billing_address?: ZohoBillingCustomersBillingAddress | null;
		shipping_address?: ZohoBillingCustomersShippingAddress | null;
		currency_code?: ZohoBillingCustomersCurrencyCode | null;
		currency_id?: ZohoBillingCustomersCurrencyId | null;
		ach_supported?: ZohoBillingCustomersAchSupported | null;
		gst_no?: ZohoBillingCustomersGstNo | null;
		gst_treatment?: ZohoBillingCustomersGstTreatment | null;
		tax_reg_no?: ZohoBillingCustomersTaxRegNo | null;
		tds_tax_id?: ZohoBillingCustomersTdsTaxId | null;
		tax_treatment?: ZohoBillingCustomersTaxTreatment | null;
		tax_regime?: ZohoBillingCustomersTaxRegime | null;
		is_tds_registered?: ZohoBillingCustomersIsTdsRegistered | null;
		place_of_contact?: ZohoBillingCustomersPlaceOfContact | null;
		price_precision?: ZohoBillingCustomersPricePrecision | null;
		unused_credits?: ZohoBillingCustomersUnusedCredits | null;
		outstanding?: ZohoBillingCustomersOutstanding | null;
		notes?: ZohoBillingCustomersNotes | null;
		status?: ZohoBillingCustomersStatus | null;
		/** Additional fields for customers. */
		custom_fields?: Array<{
			index?: ZohoBillingCustomersIndex | null;
			value?: ZohoBillingCustomersValue | null;
			data_type?: ZohoBillingCustomersDataType | null;
			label?: ZohoBillingCustomersLabel | null;
		}> | null;
		zcrm_account_id?: ZohoBillingCustomersZcrmAccountId | null;
		zcrm_contact_id?: ZohoBillingCustomersZcrmContactId | null;
		updated_time?: ZohoBillingCustomersUpdatedTime | null;
		created_time?: ZohoBillingCustomersCreatedTime | null;
		source?: ZohoBillingCustomersSource | null;
		payment_terms_label?: ZohoBillingCustomersPaymentTermsLabel | null;
		is_linked_with_zohocrm?: ZohoBillingCustomersIsLinkedWithZohocrm | null;
		primary_contactperson_id?: ZohoBillingCustomersPrimaryContactpersonId | null;
		can_add_card?: ZohoBillingCustomersCanAddCard | null;
		can_add_bank_account?: ZohoBillingCustomersCanAddBankAccount | null;
		/** Default templates associated with the customer. */
		default_templates?: {
			invoice_template_id?: ZohoBillingCustomersInvoiceTemplateId | null;
			creditnote_template_id?: ZohoBillingCustomersCreditnoteTemplateId | null;
		} | null;
		/** List of files attached to a particular customer. */
		documents?: Array<{
			can_show_in_portal?: ZohoBillingCustomersCanShowInPortal | null;
			file_name?: ZohoBillingCustomersFileName | null;
			file_type?: ZohoBillingCustomersFileType | null;
			file_size?: ZohoBillingCustomersFileSize | null;
			file_size_formatted?: ZohoBillingCustomersFileSizeFormatted | null;
			document_id?: ZohoBillingCustomersDocumentId | null;
			attachment_order?: ZohoBillingCustomersAttachmentOrder | null;
		}> | null;
	} | null;
};

export type ZohoBillingCustomersRetrieveACustomerUsingCrmReferenceResponse = {
	code?: number | null;
	message?: string | null;
	customer?: {
		customer_id?: ZohoBillingCustomersCustomerId | null;
		display_name?: ZohoBillingCustomersDisplayName | null;
		salutation?: ZohoBillingCustomersSalutation | null;
		first_name?: ZohoBillingCustomersFirstName | null;
		last_name?: ZohoBillingCustomersLastName | null;
		email?: ZohoBillingCustomersEmail | null;
		company_name?: ZohoBillingCustomersCompanyName | null;
		phone?: ZohoBillingCustomersPhone | null;
		mobile?: ZohoBillingCustomersMobile | null;
		website?: ZohoBillingCustomersWebsite | null;
		designation?: ZohoBillingCustomersDesignation | null;
		department?: ZohoBillingCustomersDepartment | null;
		is_portal_enabled?: ZohoBillingCustomersIsPortalEnabled | null;
		billing_address?: ZohoBillingCustomersBillingAddress | null;
		shipping_address?: ZohoBillingCustomersShippingAddress | null;
		currency_code?: ZohoBillingCustomersCurrencyCode | null;
		currency_id?: ZohoBillingCustomersCurrencyId | null;
		ach_supported?: ZohoBillingCustomersAchSupported | null;
		gst_no?: ZohoBillingCustomersGstNo | null;
		gst_treatment?: ZohoBillingCustomersGstTreatment | null;
		tax_reg_no?: ZohoBillingCustomersTaxRegNo | null;
		tds_tax_id?: ZohoBillingCustomersTdsTaxId | null;
		tax_treatment?: ZohoBillingCustomersTaxTreatment | null;
		tax_regime?: ZohoBillingCustomersTaxRegime | null;
		is_tds_registered?: ZohoBillingCustomersIsTdsRegistered | null;
		place_of_contact?: ZohoBillingCustomersPlaceOfContact | null;
		price_precision?: ZohoBillingCustomersPricePrecision | null;
		unused_credits?: ZohoBillingCustomersUnusedCredits | null;
		outstanding?: ZohoBillingCustomersOutstanding | null;
		notes?: ZohoBillingCustomersNotes | null;
		status?: ZohoBillingCustomersStatus | null;
		/** Additional fields for customers. */
		custom_fields?: Array<{
			index?: ZohoBillingCustomersIndex | null;
			value?: ZohoBillingCustomersValue | null;
			data_type?: ZohoBillingCustomersDataType | null;
			label?: ZohoBillingCustomersLabel | null;
		}> | null;
		zcrm_account_id?: ZohoBillingCustomersZcrmAccountId | null;
		zcrm_contact_id?: ZohoBillingCustomersZcrmContactId | null;
		updated_time?: ZohoBillingCustomersUpdatedTime | null;
		created_time?: ZohoBillingCustomersCreatedTime | null;
		source?: ZohoBillingCustomersSource | null;
		payment_terms_label?: ZohoBillingCustomersPaymentTermsLabel | null;
		is_linked_with_zohocrm?: ZohoBillingCustomersIsLinkedWithZohocrm | null;
		primary_contactperson_id?: ZohoBillingCustomersPrimaryContactpersonId | null;
		can_add_card?: ZohoBillingCustomersCanAddCard | null;
		can_add_bank_account?: ZohoBillingCustomersCanAddBankAccount | null;
		/** Default templates associated with the customer. */
		default_templates?: {
			invoice_template_id?: ZohoBillingCustomersInvoiceTemplateId | null;
			creditnote_template_id?: ZohoBillingCustomersCreditnoteTemplateId | null;
		} | null;
		/** List of files attached to a particular customer. */
		documents?: Array<{
			can_show_in_portal?: ZohoBillingCustomersCanShowInPortal | null;
			file_name?: ZohoBillingCustomersFileName | null;
			file_type?: ZohoBillingCustomersFileType | null;
			file_size?: ZohoBillingCustomersFileSize | null;
			file_size_formatted?: ZohoBillingCustomersFileSizeFormatted | null;
			document_id?: ZohoBillingCustomersDocumentId | null;
			attachment_order?: ZohoBillingCustomersAttachmentOrder | null;
		}> | null;
	} | null;
};

/** Salutation of the customer. */
export type ZohoBillingCustomersSalutation = string;

/** Customer's shipping address object. It contains <code>attention</code>,<code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code>,<code>country</code>, <code>state_code</code> and <code>fax</code>. */
export type ZohoBillingCustomersShippingAddress = {
	/** Attention of the customer's shipping address. */
	attention?: string | null;
	/** Name of the street of the customer's shipping address. */
	street?: string | null;
	/** Name of the city of the customer's shipping address. */
	city?: string | null;
	/** Name of the state of the customer's shipping address. */
	state?: string | null;
	/** Zip code of the customer's shipping address. */
	zip?: string | null;
	/** Country name of the customer's shipping address. */
	country?: string | null;
	/** State Code of the customer's shipping address. Find their region's code <a href="#state-codes">here</a> */
	state_code?: string | null;
	/** Fax number of the customer's shipping address. */
	fax?: string | null;
};

/** Skype ID of the customer */
export type ZohoBillingCustomersSkype = string;

/** Denotes how the customer was created. */
export type ZohoBillingCustomersSource = string;

/** State of the customer's billing address. */
export type ZohoBillingCustomersState = string;

/** State Code of the Customer's billing address. Find their region's code <a href="#state-codes">here</a> */
export type ZohoBillingCustomersStateCode = string;

/** Status of the customer. It can either be <code>active</code> or <code>inactive</code>. */
export type ZohoBillingCustomersStatus = string;

/** Street of the customer's billing address. */
export type ZohoBillingCustomersStreet = string;

/** ID of the Tag */
export type ZohoBillingCustomersTagId = string;

/** Id of the Tag Option */
export type ZohoBillingCustomersTagOptionId = string;

/** List of tags associated with the customer. A tag is a label that you can associate with customers to easily identify and categorize them. For example, you can create tags such as <code>High Value</code>, <code>Newsletter Subscriber</code>, <code>Trial</code> etc and associate them with customers… */
export type ZohoBillingCustomersTags = Array<{
	tag_id?: ZohoBillingCustomersTagId | null;
	tag_option_id?: ZohoBillingCustomersTagOptionId | null;
}>;

/** 12 digit Tax Registration number of a contact with Tax treatment as </br> <code>home_country_mexico</code>, <code>border_region_mexico</code>, <code>non_mexico</code>.</br> Consumers generic RFC: <code>XAXX010101000</code>, Overseas generic RFC: <code>XEXX010101000</code> */
export type ZohoBillingCustomersTaxRegNo = string;

/** Tax Regime of the contact.Allowed Values: <code>general_legal_person</code>, <code>legal_entities_non_profit</code>, <code>resident_abroad</code>, <code>production_cooperative_societies</code>, <code>agricultural_livestock</code>, <code>optional_group_of_companies</code>,… */
export type ZohoBillingCustomersTaxRegime = string;

/** VAT treatment of the contact.Allowed Values:</br> <code>home_country_mexico</code> (A business that is located within MX)</br><code>border_region_mexico</code> (A business that is located in the northern and southern border regions in MX)</br><code>non_mexico</code> (A business that is located… */
export type ZohoBillingCustomersTaxTreatment = string;

/** ID of the TDS tax. */
export type ZohoBillingCustomersTdsTaxId = string;

/** Unique ID to denote the transaction. */
export type ZohoBillingCustomersTransactionId = string;

/** Twitter profile of the customer. */
export type ZohoBillingCustomersTwitter = string;

/** Type of the transaction. */
export type ZohoBillingCustomersType = string;

/** Customer's unused credits. */
export type ZohoBillingCustomersUnusedCredits = number;

export type ZohoBillingCustomersUpdateACustomerResponse = {
	code?: number | null;
	message?: string | null;
	customer?: {
		customer_id?: ZohoBillingCustomersCustomerId | null;
		display_name?: ZohoBillingCustomersDisplayName | null;
		salutation?: ZohoBillingCustomersSalutation | null;
		first_name?: ZohoBillingCustomersFirstName | null;
		last_name?: ZohoBillingCustomersLastName | null;
		email?: ZohoBillingCustomersEmail | null;
		tags?: Array<{
			/** Id of the Tag Option */
			tag_option_id?: string | null;
			is_tag_mandatory?: string | null;
			tag_name?: string | null;
			/** ID of the Tag */
			tag_id?: string | null;
			tag_option_name?: string | null;
		}> | null;
		company_name?: ZohoBillingCustomersCompanyName | null;
		phone?: ZohoBillingCustomersPhone | null;
		mobile?: ZohoBillingCustomersMobile | null;
		website?: ZohoBillingCustomersWebsite | null;
		department?: ZohoBillingCustomersDepartment | null;
		designation?: ZohoBillingCustomersDesignation | null;
		is_portal_enabled?: ZohoBillingCustomersIsPortalEnabled | null;
		billing_address?: ZohoBillingCustomersBillingAddress | null;
		shipping_address?: ZohoBillingCustomersShippingAddress | null;
		currency_code?: ZohoBillingCustomersCurrencyCode | null;
		currency_id?: ZohoBillingCustomersCurrencyId | null;
		ach_supported?: ZohoBillingCustomersAchSupported | null;
		price_precision?: ZohoBillingCustomersPricePrecision | null;
		unused_credits?: ZohoBillingCustomersUnusedCredits | null;
		outstanding?: ZohoBillingCustomersOutstanding | null;
		notes?: ZohoBillingCustomersNotes | null;
		status?: ZohoBillingCustomersStatus | null;
		/** Additional fields for customers. */
		custom_fields?: Array<{
			index?: ZohoBillingCustomersIndex | null;
			value?: ZohoBillingCustomersValue | null;
			label?: ZohoBillingCustomersLabel | null;
			data_type?: ZohoBillingCustomersDataType | null;
		}> | null;
		zcrm_account_id?: ZohoBillingCustomersZcrmAccountId | null;
		zcrm_contact_id?: ZohoBillingCustomersZcrmContactId | null;
		updated_time?: ZohoBillingCustomersUpdatedTime | null;
		created_time?: ZohoBillingCustomersCreatedTime | null;
		source?: ZohoBillingCustomersSource | null;
		payment_terms_label?: ZohoBillingCustomersPaymentTermsLabel | null;
		is_linked_with_zohocrm?: ZohoBillingCustomersIsLinkedWithZohocrm | null;
		primary_contactperson_id?: ZohoBillingCustomersPrimaryContactpersonId | null;
		can_add_card?: ZohoBillingCustomersCanAddCard | null;
		can_add_bank_account?: ZohoBillingCustomersCanAddBankAccount | null;
		/** Default templates associated with the customer. */
		default_templates?: Array<{
			invoice_template_id?: ZohoBillingCustomersInvoiceTemplateId | null;
			creditnote_template_id?: ZohoBillingCustomersCreditnoteTemplateId | null;
		}> | null;
		/** List of files attached to a particular customer. */
		documents?: Array<{
			can_show_in_portal?: ZohoBillingCustomersCanShowInPortal | null;
			file_name?: ZohoBillingCustomersFileName | null;
			file_type?: ZohoBillingCustomersFileType | null;
			file_size?: ZohoBillingCustomersFileSize | null;
			file_size_formatted?: ZohoBillingCustomersFileSizeFormatted | null;
			document_id?: ZohoBillingCustomersDocumentId | null;
			attachment_order?: ZohoBillingCustomersAttachmentOrder | null;
		}> | null;
	} | null;
};

/** Time at which the customer details were last updated. */
export type ZohoBillingCustomersUpdatedTime = string;

/** Value of the custom field. */
export type ZohoBillingCustomersValue = string;

/** Customer's website if any. */
export type ZohoBillingCustomersWebsite = string;

/** This is the Zoho CRM account id of the customer if the customer is synced with the accounts in Zoho CRM. */
export type ZohoBillingCustomersZcrmAccountId = string;

/** This is the Zoho CRM contact id of the customer if the customer is synced with the contacts in Zoho CRM. */
export type ZohoBillingCustomersZcrmContactId = string;

/** Zip code of the customer's billing address. */
export type ZohoBillingCustomersZip = string;

export type ZohoBillingEventsEventResponse = {
	event_id?: ZohoBillingEventsEventId | null;
	event_type?: ZohoBillingEventsEventType | null;
	event_time?: ZohoBillingEventsEventTime | null;
	payload?: ZohoBillingEventsPayload | null;
	/** List of objects holds information about the webhooks. Each object contains <code>webhook_id</code>, <code>url</code>, <code>status</code> and <code>last_updated_time</code>. */
	webhooks?: Array<{
		webhook_id?: ZohoBillingEventsWebhookId | null;
		url?: ZohoBillingEventsUrl | null;
		status?: ZohoBillingEventsStatus | null;
		last_updated_time?: ZohoBillingEventsLastUpdatedTime | null;
	}> | null;
};

/** Unique ID generated for a particular event */
export type ZohoBillingEventsEventId = string;

/** The time at which the event is created. */
export type ZohoBillingEventsEventTime = string;

/** The type of event. */
export type ZohoBillingEventsEventType = string;

/** The time at which the webhook was last sent. */
export type ZohoBillingEventsLastUpdatedTime = string;

export type ZohoBillingEventsListOfEventsResponse = {
	code?: number | null;
	message?: string | null;
	events?: Array<{
		event_id?: ZohoBillingEventsEventId | null;
		event_type?: ZohoBillingEventsEventType | null;
		event_time?: ZohoBillingEventsEventTime | null;
	}> | null;
};

/** Holds information about the event that occurred. */
export type ZohoBillingEventsPayload = string;

export type ZohoBillingEventsRetrieveAnEventResponse = {
	code?: number | null;
	message?: string | null;
	event?: ZohoBillingEventsEventResponse | null;
};

/** Status of the webhook. This can be <code>success</code>, <code>scheduled</code> or <code>failure</code>. */
export type ZohoBillingEventsStatus = string;

/** The URL for which the webhook is sent. */
export type ZohoBillingEventsUrl = string;

/** The unique ID generated for a webhook by the server. This can be used as an identifier. */
export type ZohoBillingEventsWebhookId = string;

/** ID of the expense account. */
export type ZohoBillingExpensesAccountId = string;

/** Name of the expense account in which that expense is recorded */
export type ZohoBillingExpensesAccountName = string;

export type ZohoBillingExpensesAcquisitionVatSummary = Array<{
	tax?: ZohoBillingExpensesTax | null;
}>;

/** Enter acquisition vat total. */
export type ZohoBillingExpensesAcquisitionVatTotal = number;

/** Total expense value */
export type ZohoBillingExpensesAmount = number;

/** Total value of expense in Base currency */
export type ZohoBillingExpensesBcyTotal = number;

/** Total expense in Base currency excluding tax */
export type ZohoBillingExpensesBcyTotalWithoutTax = number;

export type ZohoBillingExpensesCreateAnExpenseResponse = {
	code?: number | null;
	message?: string | null;
	expense?: ZohoBillingExpensesExpenseResponse | null;
};

/** Time of expense creation */
export type ZohoBillingExpensesCreatedTime = string;

/** Code of the currency */
export type ZohoBillingExpensesCurrencyCode = string;

/** Unique ID of the currency */
export type ZohoBillingExpensesCurrencyId = string;

/** Custom fields for an expense. */
export type ZohoBillingExpensesCustomFields = Array<{
	customfield_id?: ZohoBillingExpensesCustomfieldId | null;
	value?: ZohoBillingExpensesValue | null;
}>;

/** ID of the expense account. */
export type ZohoBillingExpensesCustomerId = string;

/** Name of the Customer for whom expense is raised. <code>Maximum length [100]</code> */
export type ZohoBillingExpensesCustomerName = string;

/** ID of the Custom Field */
export type ZohoBillingExpensesCustomfieldId = string;

/** Date of the expense */
export type ZohoBillingExpensesDate = string;

export type ZohoBillingExpensesDeleteAnExpenseResponse = {
	code?: number | null;
	message?: string | null;
};

/** Description of the expense. <code>Maximum length [100]</code> */
export type ZohoBillingExpensesDescription = string;

/** Place where the goods/services are supplied to. (If not given, organisation's home state will be taken) */
export type ZohoBillingExpensesDestinationOfSupply = string;

/** State to where goods/services are supplied */
export type ZohoBillingExpensesDestinationOfSupplyState = string;

/** End reading of odometer when creating a mileage expense where <code>mileage_type</code> is <code>odometer</code>. */
export type ZohoBillingExpensesEndReading = number;

/** Foreign currency exchange rate */
export type ZohoBillingExpensesExchangeRate = number;

/** A cost for the company */
export type ZohoBillingExpensesExpenseResponse = {
	expense_id?: ZohoBillingExpensesExpenseId | null;
	transaction_id?: ZohoBillingExpensesTransactionId | null;
	transaction_type?: ZohoBillingExpensesTransactionType | null;
	expense_item_id?: ZohoBillingExpensesExpenseItemId | null;
	gst_no?: ZohoBillingExpensesGstNo | null;
	gst_treatment?: ZohoBillingExpensesGstTreatment | null;
	destination_of_supply?: ZohoBillingExpensesDestinationOfSupply | null;
	destination_of_supply_state?: ZohoBillingExpensesDestinationOfSupplyState | null;
	hsn_or_sac?: ZohoBillingExpensesHsnOrSac | null;
	source_of_supply?: ZohoBillingExpensesSourceOfSupply | null;
	paid_through_account_name?: ZohoBillingExpensesPaidThroughAccountName | null;
	vat_reg_no?: ZohoBillingExpensesVatRegNo | null;
	reverse_charge_tax_id?: ZohoBillingExpensesReverseChargeTaxId | null;
	reverse_charge_tax_name?: ZohoBillingExpensesReverseChargeTaxName | null;
	reverse_charge_tax_percentage?: ZohoBillingExpensesReverseChargeTaxPercentage | null;
	reverse_charge_tax_amount?: ZohoBillingExpensesReverseChargeTaxAmount | null;
	tax_amount?: ZohoBillingExpensesTaxAmount | null;
	is_itemized_expense?: ZohoBillingExpensesIsItemizedExpense | null;
	is_pre_gst?: ZohoBillingExpensesIsPreGst | null;
	trip_id?: ZohoBillingExpensesTripId | null;
	trip_number?: ZohoBillingExpensesTripNumber | null;
	reverse_charge_vat_total?: ZohoBillingExpensesReverseChargeVatTotal | null;
	acquisition_vat_total?: ZohoBillingExpensesAcquisitionVatTotal | null;
	acquisition_vat_summary?: ZohoBillingExpensesAcquisitionVatSummary | null;
	reverse_charge_vat_summary?: ZohoBillingExpensesReverseChargeVatSummary | null;
	account_id?: ZohoBillingExpensesAccountId | null;
	account_name?: ZohoBillingExpensesAccountName | null;
	date?: ZohoBillingExpensesDate | null;
	tax_id?: ZohoBillingExpensesTaxId | null;
	tax_name?: ZohoBillingExpensesTaxName | null;
	tax_percentage?: ZohoBillingExpensesTaxPercentage | null;
	currency_id?: ZohoBillingExpensesCurrencyId | null;
	currency_code?: ZohoBillingExpensesCurrencyCode | null;
	exchange_rate?: ZohoBillingExpensesExchangeRate | null;
	sub_total?: ZohoBillingExpensesSubTotal | null;
	total?: ZohoBillingExpensesTotal | null;
	bcy_total?: ZohoBillingExpensesBcyTotal | null;
	amount?: ZohoBillingExpensesAmount | null;
	is_inclusive_tax?: ZohoBillingExpensesIsInclusiveTax | null;
	reference_number?: ZohoBillingExpensesReferenceNumber | null;
	description?: ZohoBillingExpensesDescription | null;
	is_billable?: ZohoBillingExpensesIsBillable | null;
	is_personal?: ZohoBillingExpensesIsPersonal | null;
	customer_id?: ZohoBillingExpensesCustomerId | null;
	customer_name?: ZohoBillingExpensesCustomerName | null;
	expense_receipt_name?: ZohoBillingExpensesExpenseReceiptName | null;
	expense_receipt_type?: ZohoBillingExpensesExpenseReceiptType | null;
	last_modified_time?: ZohoBillingExpensesLastModifiedTime | null;
	status?: ZohoBillingExpensesStatus | null;
	custom_fields?: ZohoBillingExpensesCustomFields | null;
	invoice_id?: ZohoBillingExpensesInvoiceId | null;
	invoice_number?: ZohoBillingExpensesInvoiceNumber | null;
	project_id?: ZohoBillingExpensesProjectId | null;
	project_name?: ZohoBillingExpensesProjectName | null;
	mileage_rate?: ZohoBillingExpensesMileageRate | null;
	mileage_type?: ZohoBillingExpensesMileageType | null;
	expense_type?: ZohoBillingExpensesExpenseType | null;
	start_reading?: ZohoBillingExpensesStartReading | null;
	end_reading?: ZohoBillingExpensesEndReading | null;
};

/** Unique ID of the expense */
export type ZohoBillingExpensesExpenseId = string;

/** ID of the expense item/component. */
export type ZohoBillingExpensesExpenseItemId = string;

/** Name of the expense receipt */
export type ZohoBillingExpensesExpenseReceiptName = string;

/** Type of the expense receipt */
export type ZohoBillingExpensesExpenseReceiptType = string;

/** Type of the expense */
export type ZohoBillingExpensesExpenseType = string;

export type ZohoBillingExpensesGetAnExpenseResponse = {
	code?: number | null;
	message?: string | null;
	expense?: {
		expense_id?: ZohoBillingExpensesExpenseId | null;
		transaction_id?: ZohoBillingExpensesTransactionId | null;
		transaction_type?: ZohoBillingExpensesTransactionType | null;
		expense_item_id?: ZohoBillingExpensesExpenseItemId | null;
		gst_no?: ZohoBillingExpensesGstNo | null;
		gst_treatment?: ZohoBillingExpensesGstTreatment | null;
		destination_of_supply?: ZohoBillingExpensesDestinationOfSupply | null;
		destination_of_supply_state?: ZohoBillingExpensesDestinationOfSupplyState | null;
		hsn_or_sac?: ZohoBillingExpensesHsnOrSac | null;
		source_of_supply?: ZohoBillingExpensesSourceOfSupply | null;
		paid_through_account_name?: ZohoBillingExpensesPaidThroughAccountName | null;
		vat_reg_no?: ZohoBillingExpensesVatRegNo | null;
		reverse_charge_tax_id?: ZohoBillingExpensesReverseChargeTaxId | null;
		reverse_charge_tax_name?: ZohoBillingExpensesReverseChargeTaxName | null;
		reverse_charge_tax_percentage?: ZohoBillingExpensesReverseChargeTaxPercentage | null;
		reverse_charge_tax_amount?: ZohoBillingExpensesReverseChargeTaxAmount | null;
		tax_amount?: ZohoBillingExpensesTaxAmount | null;
		is_itemized_expense?: ZohoBillingExpensesIsItemizedExpense | null;
		is_pre_gst?: ZohoBillingExpensesIsPreGst | null;
		trip_id?: ZohoBillingExpensesTripId | null;
		trip_number?: ZohoBillingExpensesTripNumber | null;
		reverse_charge_vat_total?: ZohoBillingExpensesReverseChargeVatTotal | null;
		acquisition_vat_total?: ZohoBillingExpensesAcquisitionVatTotal | null;
		acquisition_vat_summary?: ZohoBillingExpensesAcquisitionVatSummary | null;
		reverse_charge_vat_summary?: ZohoBillingExpensesReverseChargeVatSummary | null;
		account_id?: ZohoBillingExpensesAccountId | null;
		account_name?: ZohoBillingExpensesAccountName | null;
		date?: ZohoBillingExpensesDate | null;
		tax_id?: ZohoBillingExpensesTaxId | null;
		tax_name?: ZohoBillingExpensesTaxName | null;
		tax_percentage?: ZohoBillingExpensesTaxPercentage | null;
		currency_id?: ZohoBillingExpensesCurrencyId | null;
		currency_code?: ZohoBillingExpensesCurrencyCode | null;
		exchange_rate?: ZohoBillingExpensesExchangeRate | null;
		sub_total?: ZohoBillingExpensesSubTotal | null;
		total?: ZohoBillingExpensesTotal | null;
		bcy_total?: ZohoBillingExpensesBcyTotal | null;
		amount?: ZohoBillingExpensesAmount | null;
		is_inclusive_tax?: ZohoBillingExpensesIsInclusiveTax | null;
		reference_number?: ZohoBillingExpensesReferenceNumber | null;
		description?: ZohoBillingExpensesDescription | null;
		is_billable?: ZohoBillingExpensesIsBillable | null;
		is_personal?: ZohoBillingExpensesIsPersonal | null;
		customer_id?: ZohoBillingExpensesCustomerId | null;
		customer_name?: ZohoBillingExpensesCustomerName | null;
		expense_receipt_name?: ZohoBillingExpensesExpenseReceiptName | null;
		expense_receipt_type?: ZohoBillingExpensesExpenseReceiptType | null;
		last_modified_time?: ZohoBillingExpensesLastModifiedTime | null;
		status?: ZohoBillingExpensesStatus | null;
		invoice_id?: ZohoBillingExpensesInvoiceId | null;
		invoice_number?: ZohoBillingExpensesInvoiceNumber | null;
		project_id?: ZohoBillingExpensesProjectId | null;
		project_name?: ZohoBillingExpensesProjectName | null;
		mileage_rate?: ZohoBillingExpensesMileageRate | null;
		mileage_type?: ZohoBillingExpensesMileageType | null;
		expense_type?: ZohoBillingExpensesExpenseType | null;
		start_reading?: ZohoBillingExpensesStartReading | null;
		end_reading?: ZohoBillingExpensesEndReading | null;
		custom_fields?: ZohoBillingExpensesCustomFields | null;
		line_item?: {
			line_item_id?: ZohoBillingExpensesLineItemId | null;
			account_id?: ZohoBillingExpensesAccountId | null;
			account_name?: ZohoBillingExpensesAccountName | null;
			description?: ZohoBillingExpensesDescription | null;
			tax_amount?: ZohoBillingExpensesTaxAmount | null;
			tax_id?: ZohoBillingExpensesTaxId | null;
			tax_name?: ZohoBillingExpensesTaxName | null;
			tax_type?: ZohoBillingExpensesTaxType | null;
			tax_percentage?: ZohoBillingExpensesTaxPercentage | null;
			item_total?: ZohoBillingExpensesItemTotal | null;
			item_order?: ZohoBillingExpensesItemOrder | null;
			amount?: ZohoBillingExpensesAmount | null;
			hsn_or_sac?: ZohoBillingExpensesHsnOrSac | null;
			reverse_charge_tax_id?: ZohoBillingExpensesReverseChargeTaxId | null;
			reverse_charge_tax_name?: ZohoBillingExpensesReverseChargeTaxName | null;
			reverse_charge_tax_percentage?: ZohoBillingExpensesReverseChargeTaxPercentage | null;
			reverse_charge_tax_amount?: ZohoBillingExpensesReverseChargeTaxAmount | null;
		} | null;
	} | null;
};

/** 15 digit GST identification number of the vendor. */
export type ZohoBillingExpensesGstNo = string;

/** Choose whether the contact is GST registered/unregistered/consumer/overseas. Allowed values are <code> business_gst </code> , <code> business_none </code> , <code> overseas </code> , <code> consumer </code>. */
export type ZohoBillingExpensesGstTreatment = string;

/** Add HSN/SAC code for your goods/services */
export type ZohoBillingExpensesHsnOrSac = string;

/** ID of the invoice associated */
export type ZohoBillingExpensesInvoiceId = string;

/** Serial Number of the invoice attached */
export type ZohoBillingExpensesInvoiceNumber = string;

/** Check if an expense is billable */
export type ZohoBillingExpensesIsBillable = boolean;

/** Check if amount is inclusive of tax */
export type ZohoBillingExpensesIsInclusiveTax = boolean;

export type ZohoBillingExpensesIsItemizedExpense = boolean;

/** Check if the expense os personal */
export type ZohoBillingExpensesIsPersonal = boolean;

/** Applicable for transactions that fall before july 1, 2017 */
export type ZohoBillingExpensesIsPreGst = string;

/** Order of the items */
export type ZohoBillingExpensesItemOrder = string;

/** Total value of the ites billed */
export type ZohoBillingExpensesItemTotal = string;

/** Date of last modification to the expense */
export type ZohoBillingExpensesLastModifiedTime = string;

/** ID of the items in the expense */
export type ZohoBillingExpensesLineItemId = string;

export type ZohoBillingExpensesListExpensesResponse = {
	code?: number | null;
	message?: string | null;
	expenses?: Array<{
		expense_id?: ZohoBillingExpensesExpenseId | null;
		date?: ZohoBillingExpensesDate | null;
		account_name?: ZohoBillingExpensesAccountName | null;
		description?: ZohoBillingExpensesDescription | null;
		currency_id?: ZohoBillingExpensesCurrencyId | null;
		currency_code?: ZohoBillingExpensesCurrencyCode | null;
		bcy_total?: ZohoBillingExpensesBcyTotal | null;
		bcy_total_without_tax?: ZohoBillingExpensesBcyTotalWithoutTax | null;
		total?: ZohoBillingExpensesTotal | null;
		total_without_tax?: ZohoBillingExpensesTotalWithoutTax | null;
		is_billable?: ZohoBillingExpensesIsBillable | null;
		reference_number?: ZohoBillingExpensesReferenceNumber | null;
		customer_id?: ZohoBillingExpensesCustomerId | null;
		customer_name?: ZohoBillingExpensesCustomerName | null;
		status?: ZohoBillingExpensesStatus | null;
		custom_fields?: ZohoBillingExpensesCustomFields | null;
		created_time?: ZohoBillingExpensesCreatedTime | null;
		last_modified_time?: ZohoBillingExpensesLastModifiedTime | null;
		expense_receipt_name?: ZohoBillingExpensesExpenseReceiptName | null;
		mileage_rate?: ZohoBillingExpensesMileageRate | null;
		mileage_unit?: ZohoBillingExpensesMileageUnit | null;
		expense_type?: ZohoBillingExpensesExpenseType | null;
		start_reading?: ZohoBillingExpensesStartReading | null;
		end_reading?: ZohoBillingExpensesEndReading | null;
	}> | null;
};

/** Mileage rate for a particular mileage expense. */
export type ZohoBillingExpensesMileageRate = number;

/** Milage expense type */
export type ZohoBillingExpensesMileageType = string;

/** Unit of the distance travelled. Allowed Values: <code>km</code> and <code>mile</code> */
export type ZohoBillingExpensesMileageUnit = string;

/** Enter the name of the paid through account. */
export type ZohoBillingExpensesPaidThroughAccountName = string;

/** ID of the project associated with the customer. */
export type ZohoBillingExpensesProjectId = string;

/** Name of the project in question */
export type ZohoBillingExpensesProjectName = string;

/** Reference number of the expense. <code>Maximum length [100]</code> */
export type ZohoBillingExpensesReferenceNumber = string;

/** Enter amount of the reverse charge tax */
export type ZohoBillingExpensesReverseChargeTaxAmount = number;

/** ID of the reverse charge tax */
export type ZohoBillingExpensesReverseChargeTaxId = string;

/** Enter name of the reverse charge tax */
export type ZohoBillingExpensesReverseChargeTaxName = string;

/** Enter percentage of the reverse charge tax */
export type ZohoBillingExpensesReverseChargeTaxPercentage = number;

export type ZohoBillingExpensesReverseChargeVatSummary = Array<{
	tax?: ZohoBillingExpensesTax | null;
}>;

/** Enter total of the reverse charge vat tax. */
export type ZohoBillingExpensesReverseChargeVatTotal = number;

/** Place from where the goods/services are supplied. (If not given, <code>place of contact</code> given for the contact will be taken) */
export type ZohoBillingExpensesSourceOfSupply = string;

/** Start reading of odometer when creating a mileage expense where <code>mileage_type</code> is <code>odometer</code>. */
export type ZohoBillingExpensesStartReading = number;

/** Expense status */
export type ZohoBillingExpensesStatus = string;

/** Sub-total of the expense amount */
export type ZohoBillingExpensesSubTotal = number;

export type ZohoBillingExpensesTax = {
	tax_name?: ZohoBillingExpensesTaxName | null;
	tax_amount?: ZohoBillingExpensesTaxAmount | null;
};

/** total expense amount */
export type ZohoBillingExpensesTaxAmount = number;

/** Tax ID applied */
export type ZohoBillingExpensesTaxId = string;

/** Name of the tax levied */
export type ZohoBillingExpensesTaxName = string;

/** Percentage of tax charged */
export type ZohoBillingExpensesTaxPercentage = number;

/** Type of tax applied */
export type ZohoBillingExpensesTaxType = string;

/** Total value of expense */
export type ZohoBillingExpensesTotal = number;

/** Total expense excluding tax */
export type ZohoBillingExpensesTotalWithoutTax = number;

/** Unique ID of the transaction */
export type ZohoBillingExpensesTransactionId = string;

/** Type of the transaction */
export type ZohoBillingExpensesTransactionType = string;

/** Enter trip ID */
export type ZohoBillingExpensesTripId = string;

/** Enter trip number */
export type ZohoBillingExpensesTripNumber = string;

export type ZohoBillingExpensesUpdateAnExpenseResponse = {
	code?: number | null;
	message?: string | null;
	/** A cost spent by the company */
	expense?: {
		expense_id?: ZohoBillingExpensesExpenseId | null;
		transaction_id?: ZohoBillingExpensesTransactionId | null;
		transaction_type?: ZohoBillingExpensesTransactionType | null;
		expense_item_id?: ZohoBillingExpensesExpenseItemId | null;
		gst_no?: ZohoBillingExpensesGstNo | null;
		gst_treatment?: ZohoBillingExpensesGstTreatment | null;
		destination_of_supply?: ZohoBillingExpensesDestinationOfSupply | null;
		destination_of_supply_state?: ZohoBillingExpensesDestinationOfSupplyState | null;
		hsn_or_sac?: ZohoBillingExpensesHsnOrSac | null;
		source_of_supply?: ZohoBillingExpensesSourceOfSupply | null;
		paid_through_account_name?: ZohoBillingExpensesPaidThroughAccountName | null;
		vat_reg_no?: ZohoBillingExpensesVatRegNo | null;
		reverse_charge_tax_id?: ZohoBillingExpensesReverseChargeTaxId | null;
		reverse_charge_tax_name?: ZohoBillingExpensesReverseChargeTaxName | null;
		reverse_charge_tax_percentage?: ZohoBillingExpensesReverseChargeTaxPercentage | null;
		reverse_charge_tax_amount?: ZohoBillingExpensesReverseChargeTaxAmount | null;
		tax_amount?: ZohoBillingExpensesTaxAmount | null;
		is_itemized_expense?: ZohoBillingExpensesIsItemizedExpense | null;
		is_pre_gst?: ZohoBillingExpensesIsPreGst | null;
		trip_id?: ZohoBillingExpensesTripId | null;
		trip_number?: ZohoBillingExpensesTripNumber | null;
		reverse_charge_vat_total?: ZohoBillingExpensesReverseChargeVatTotal | null;
		acquisition_vat_total?: ZohoBillingExpensesAcquisitionVatTotal | null;
		acquisition_vat_summary?: ZohoBillingExpensesAcquisitionVatSummary | null;
		reverse_charge_vat_summary?: ZohoBillingExpensesReverseChargeVatSummary | null;
		account_id?: ZohoBillingExpensesAccountId | null;
		account_name?: ZohoBillingExpensesAccountName | null;
		date?: ZohoBillingExpensesDate | null;
		tax_id?: ZohoBillingExpensesTaxId | null;
		tax_name?: ZohoBillingExpensesTaxName | null;
		tax_percentage?: ZohoBillingExpensesTaxPercentage | null;
		currency_id?: ZohoBillingExpensesCurrencyId | null;
		currency_code?: ZohoBillingExpensesCurrencyCode | null;
		exchange_rate?: ZohoBillingExpensesExchangeRate | null;
		sub_total?: ZohoBillingExpensesSubTotal | null;
		total?: ZohoBillingExpensesTotal | null;
		bcy_total?: ZohoBillingExpensesBcyTotal | null;
		/** Amount of expense billed */
		amount?: number | null;
		is_inclusive_tax?: ZohoBillingExpensesIsInclusiveTax | null;
		reference_number?: ZohoBillingExpensesReferenceNumber | null;
		description?: ZohoBillingExpensesDescription | null;
		is_billable?: ZohoBillingExpensesIsBillable | null;
		is_personal?: ZohoBillingExpensesIsPersonal | null;
		customer_id?: ZohoBillingExpensesCustomerId | null;
		customer_name?: ZohoBillingExpensesCustomerName | null;
		expense_receipt_name?: ZohoBillingExpensesExpenseReceiptName | null;
		expense_receipt_type?: ZohoBillingExpensesExpenseReceiptType | null;
		last_modified_time?: ZohoBillingExpensesLastModifiedTime | null;
		status?: ZohoBillingExpensesStatus | null;
		custom_fields?: ZohoBillingExpensesCustomFields | null;
		invoice_id?: ZohoBillingExpensesInvoiceId | null;
		invoice_number?: ZohoBillingExpensesInvoiceNumber | null;
		project_id?: ZohoBillingExpensesProjectId | null;
		project_name?: ZohoBillingExpensesProjectName | null;
		mileage_rate?: ZohoBillingExpensesMileageRate | null;
		mileage_type?: ZohoBillingExpensesMileageType | null;
		expense_type?: ZohoBillingExpensesExpenseType | null;
		start_reading?: ZohoBillingExpensesStartReading | null;
		end_reading?: ZohoBillingExpensesEndReading | null;
	} | null;
};

/** Value of the Custom Field */
export type ZohoBillingExpensesValue = string;

/** Enter VAT registration number. */
export type ZohoBillingExpensesVatRegNo = string;

/** Set to true if ACH payment is initiated. */
export type ZohoBillingHostedPagesAchPaymentInitiated = boolean;

/** Action that needs to be performed using the hosted page. This can be <code>new_subscription</code>, <code>update_subscription</code>, <code>update_card</code> or <code>one_time_addon</code>. */
export type ZohoBillingHostedPagesAction = string;

export type ZohoBillingHostedPagesAddPaymentMethodForACustomerResponse = {
	code?: number | null;
	message?: string | null;
	hostedpage?: {
		hostedpage_id?: ZohoBillingHostedPagesHostedpageId | null;
		status?: ZohoBillingHostedPagesStatus | null;
		url?: ZohoBillingHostedPagesUrl | null;
		action?: ZohoBillingJsonValue | null;
		expiring_time?: ZohoBillingHostedPagesExpiringTime | null;
		created_time?: ZohoBillingHostedPagesCreatedTime | null;
		/** Additional fields for the Hosted pages. */
		custom_fields?: Array<{
			index?: ZohoBillingHostedPagesIndex | null;
			value?: ZohoBillingHostedPagesValue | null;
			label?: ZohoBillingHostedPagesLabel | null;
			data_type?: ZohoBillingHostedPagesDataType | null;
		}> | null;
	} | null;
};

/** Addon code of the addon. */
export type ZohoBillingHostedPagesAddonCode = string;

/** The amount that needs to be charged for the subscription. */
export type ZohoBillingHostedPagesAmount = number;

/** The unpaid amount of an invoice. */
export type ZohoBillingHostedPagesBalance = number;

export type ZohoBillingHostedPagesBuyOneTimeAddonForASubscriptionResponse = {
	code?: number | null;
	message?: string | null;
	hostedpage?: {
		hostedpage_id?: ZohoBillingHostedPagesHostedpageId | null;
		status?: ZohoBillingHostedPagesStatus | null;
		url?: ZohoBillingHostedPagesUrl | null;
		action?: ZohoBillingJsonValue | null;
		expiring_time?: ZohoBillingHostedPagesExpiringTime | null;
		created_time?: ZohoBillingHostedPagesCreatedTime | null;
		/** Additional fields for the Hosted pages. */
		custom_fields?: Array<{
			index?: ZohoBillingHostedPagesIndex | null;
			value?: ZohoBillingHostedPagesValue | null;
			label?: ZohoBillingHostedPagesLabel | null;
			data_type?: ZohoBillingHostedPagesDataType | null;
		}> | null;
	} | null;
};

/** Set to true if Bank account can be added for the customer to perform ACH transactions. */
export type ZohoBillingHostedPagesCanAddBankAccount = boolean;

/** Invoice ID of the most recent invoice to which the subscription is associated with. */
export type ZohoBillingHostedPagesChildInvoiceId = string;

/** City of the customer's billing address. */
export type ZohoBillingHostedPagesCity = string;

/** code for the response received. */
export type ZohoBillingHostedPagesCode = string;

/** Unique Id to denote the comment fro the particular invoice. */
export type ZohoBillingHostedPagesCommentId = string;

/** It denotes whether user comment or system comment. */
export type ZohoBillingHostedPagesCommentType = string;

/** Name of the user who added the comment. */
export type ZohoBillingHostedPagesCommentedBy = string;

/** Unique Id to denote who has commented. */
export type ZohoBillingHostedPagesCommentedById = string;

/** Time at which the comment was added. */
export type ZohoBillingHostedPagesCommentedTime = string;

/** Registered name of the company the customer represents. */
export type ZohoBillingHostedPagesCompanyName = string;

/** Contact person ID of the customer's contact person. */
export type ZohoBillingHostedPagesContactpersonId = string;

/** Country name. */
export type ZohoBillingHostedPagesCountry = string;

/** The coupon code of the coupon which is to be applied to the subscription. */
export type ZohoBillingHostedPagesCouponCode = string;

/** Name of the coupon applied to the subscription. */
export type ZohoBillingHostedPagesCouponName = string;

export type ZohoBillingHostedPagesCreateASubscriptionResponse = {
	code?: number | null;
	message?: string | null;
	hostedpage?: {
		hostedpage_id?: ZohoBillingHostedPagesHostedpageId | null;
		status?: ZohoBillingHostedPagesStatus | null;
		url?: ZohoBillingHostedPagesUrl | null;
		action?: ZohoBillingHostedPagesAction | null;
		expiring_time?: ZohoBillingHostedPagesExpiringTime | null;
		created_time?: ZohoBillingHostedPagesCreatedTime | null;
	} | null;
};

/** Date at which the subscription was created. */
export type ZohoBillingHostedPagesCreatedAt = string;

/** The time at which the hosted page was created. */
export type ZohoBillingHostedPagesCreatedTime = string;

/** Credited amount for the invoice */
export type ZohoBillingHostedPagesCreditedAmount = string;

/** Date on which the credit were applied */
export type ZohoBillingHostedPagesCreditedDate = string;

/** Unique ID denoting the credit note. */
export type ZohoBillingHostedPagesCreditnoteId = string;

/** Reference number for the credit note. */
export type ZohoBillingHostedPagesCreditnotesNumber = string;

/** Credits applied for the invoice. */
export type ZohoBillingHostedPagesCreditsApplied = number;

/** Currency code of the currency in which the customer wants to pay. If <code>currency_code</code> is not specified here, the currency chosen in your Zoho Billing organization will be used for billing. <code>currency_id</code> and <code>currency_symbol</code> are set automatically in accordance to… */
export type ZohoBillingHostedPagesCurrencyCode = string;

/** Currency symbol of the customer's currency. */
export type ZohoBillingHostedPagesCurrencySymbol = string;

/** Date on which the current term of the subscription ends. */
export type ZohoBillingHostedPagesCurrentTermEndsAt = string;

/** Date on which the current term of the subscription started. */
export type ZohoBillingHostedPagesCurrentTermStartsAt = string;

/** Customer ID of the customer for whom a subscription needs to be created. */
export type ZohoBillingHostedPagesCustomerId = string;

/** Name of the customer. */
export type ZohoBillingHostedPagesCustomerName = string;

/** Data type of the custom field */
export type ZohoBillingHostedPagesDataType = string;

/** Date at which the comment was commented. */
export type ZohoBillingHostedPagesDate = string;

/** Description of the plan exclusive to this subscription. This will be displayed in place of the plan name in invoices generated for this subscription. */
export type ZohoBillingHostedPagesDescription = string;

/** Discount applied to the invoice, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
export type ZohoBillingHostedPagesDiscount = number;

/** The discount amount included in an invoice on applying a coupon. */
export type ZohoBillingHostedPagesDiscountAmount = number;

/** This will be name which will be displayed in the interface and invoices. */
export type ZohoBillingHostedPagesDisplayName = string;

/** Date on which the payment is due for the invoice. */
export type ZohoBillingHostedPagesDueDate = string;

/** Email address of the customer. */
export type ZohoBillingHostedPagesEmail = string;

/** If there are any changes in the plan's subscriptions, those subscription changes can be made immediately if <code>end_of_term</code> is set to false. If <code>end_of_term</code> is set to true, the subscription changes take effect only after the current term of the subscription ends. */
export type ZohoBillingHostedPagesEndOfTerm = boolean;

/** This will be the exchange rate provided for the organization's currency and the customer's currency. The subscription fee would be the multiplicative product of the original price and the exchange rate. */
export type ZohoBillingHostedPagesExchangeRate = number;

/** This is applicable only when <code>billing_cycle</code> is set for a plan. A subscription expires on the last day of the last billing cycle. */
export type ZohoBillingHostedPagesExpiresAt = string;

/** The time at which the hosted page will expire. */
export type ZohoBillingHostedPagesExpiringTime = string;

/** Expiry month of the customer's card. */
export type ZohoBillingHostedPagesExpiryMonth = number;

/** Expiry year of the customer's card. */
export type ZohoBillingHostedPagesExpiryYear = number;

/** Fax number of the customer's billing address. */
export type ZohoBillingHostedPagesFax = string;

/** First name of the customer. */
export type ZohoBillingHostedPagesFirstName = string;

/** Gateway transaction ID provided for the payment made to the invoice. This is applicable only if <code>payment_mode</code> is autotransaction. */
export type ZohoBillingHostedPagesGatewayTransactionId = string;

/** Unique ID generated by the server. This is used to identify the generated hosted page. */
export type ZohoBillingHostedPagesHostedpageId = string;

/** Index of the custom field. It can hold any value from 1 to 10. */
export type ZohoBillingHostedPagesIndex = number;

/** Indicates the number of intervals between each billing. If interval=2, the customer would be billed every two months or years depending on the value for interval_unit. */
export type ZohoBillingHostedPagesInterval = string;

/** It can be either <code>months</code> or <code>years</code>. For interval=2 and interval_unit=months, the customer is billed every two months. */
export type ZohoBillingHostedPagesIntervalUnit = string;

/** Date in which the invoice was generated. */
export type ZohoBillingHostedPagesInvoiceDate = string;

/** Unique ID generated for an invoice. */
export type ZohoBillingHostedPagesInvoiceId = string;

/** Unique ID generated for an instalment of payment made for a particular invoice. */
export type ZohoBillingHostedPagesInvoicePaymentId = string;

/** Url which corresponds to the invoice. */
export type ZohoBillingHostedPagesInvoiceUrl = string;

/** Set to true if customer's transactions must be tax inclusive. */
export type ZohoBillingHostedPagesIsTaxable = string;

/** Custom fields for a item. */
export type ZohoBillingHostedPagesItemCustomFields = Array<{
	label?: ZohoBillingHostedPagesLabel | null;
	value?: ZohoBillingHostedPagesValue | null;
}>;

/** The ID of the item included in the invoice. */
export type ZohoBillingHostedPagesItemId = string;

/** Cost of an item included in the invoice. This would be the product of quantity of the item included and the price of that item. */
export type ZohoBillingHostedPagesItemTotal = number;

/** Label of the Custom Field */
export type ZohoBillingHostedPagesLabel = string;

/** Last four digits of the customer's card. */
export type ZohoBillingHostedPagesLastFourDigits = number;

/** Last name of the customer. */
export type ZohoBillingHostedPagesLastName = string;

export type ZohoBillingHostedPagesListOfHostedpagesResponse = {
	code?: number | null;
	message?: string | null;
	hosted_pages?: Array<{
		hostedpage_id?: ZohoBillingHostedPagesHostedpageId | null;
		status?: ZohoBillingHostedPagesStatus | null;
		url?: ZohoBillingHostedPagesUrl | null;
		action?: ZohoBillingHostedPagesAction | null;
		expiring_time?: ZohoBillingHostedPagesExpiringTime | null;
		created_time?: ZohoBillingHostedPagesCreatedTime | null;
	}> | null;
};

/** Name generated by concatenation of the product name and the selected plan. */
export type ZohoBillingHostedPagesName = string;

/** The date on which the customer will be billed next. This will also be the date on which the next term of the subscription starts. */
export type ZohoBillingHostedPagesNextBillingAt = string;

/** Unique ID generated for a note. */
export type ZohoBillingHostedPagesNoteId = string;

/** Unique number generated for the invoice. */
export type ZohoBillingHostedPagesNumber = string;

/** Type of operation performed on the invoice. */
export type ZohoBillingHostedPagesOperationType = string;

/** A date to specify the expected payment date. */
export type ZohoBillingHostedPagesPaymentExpectedDate = string;

/** Payment gateway through which payment needs to be made. */
export type ZohoBillingHostedPagesPaymentGateway = string;

/** The payment ID of the payment made for the invoice. */
export type ZohoBillingHostedPagesPaymentId = string;

/** Payments can be made in multiple instalments. payment_made refers to the amount paid for the invoice in the respective instalment. */
export type ZohoBillingHostedPagesPaymentMade = number;

/** The mode in which payment is made for the invoice. This can be <code>check</code>, <code>cash</code>, <code>creditcard</code>, <code>banktransfer</code>, <code>bankremittance</code>, <code>autotransaction</code> or <code>others</code>. */
export type ZohoBillingHostedPagesPaymentMode = string;

/** Payment Due details for the invoices. */
export type ZohoBillingHostedPagesPaymentTerms = number;

/** Label for the paymet due details. */
export type ZohoBillingHostedPagesPaymentTermsLabel = string;

/** Plan code of the plan that is to be subscribed to the customer. */
export type ZohoBillingHostedPagesPlanCode = string;

/** Price of a plan for a particular subscription. If a value is provided here, the plan's price for this subscription will be changed to the given value. If no value is provided, the plan's price would be the same as what it was when it was created. */
export type ZohoBillingHostedPagesPrice = number;

/** Unique ID of of pricebook. */
export type ZohoBillingHostedPagesPricebookId = string;

/** Product ID of the product to which the plan is associated with. */
export type ZohoBillingHostedPagesProductId = string;

/** Name of the product which the plan belongs to. */
export type ZohoBillingHostedPagesProductName = string;

/** Required quantity of the chosen plan. */
export type ZohoBillingHostedPagesQuantity = number;

export type ZohoBillingHostedPagesRecordInvoicePaymentForASubscriptionResponse =
	{
		code?: number | null;
		message?: string | null;
		hostedpage?: {
			hostedpage_id?: ZohoBillingHostedPagesHostedpageId | null;
			status?: ZohoBillingHostedPagesStatus | null;
			url?: ZohoBillingHostedPagesUrl | null;
			action?: ZohoBillingJsonValue | null;
			expiring_time?: ZohoBillingHostedPagesExpiringTime | null;
			created_time?: ZohoBillingHostedPagesCreatedTime | null;
			/** Additional fields for the Hosted pages. */
			custom_fields?: Array<{
				index?: ZohoBillingHostedPagesIndex | null;
				value?: ZohoBillingHostedPagesValue | null;
				label?: ZohoBillingHostedPagesLabel | null;
				data_type?: ZohoBillingHostedPagesDataType | null;
			}> | null;
		} | null;
	};

/** A string of your choice is required to easily identify and keep track of your subscriptions. */
export type ZohoBillingHostedPagesReferenceId = string;

/** Reference number of the invoice for which payment is made. */
export type ZohoBillingHostedPagesReferenceNumber = string;

export type ZohoBillingHostedPagesRetrieveAHostedPageResponse = {
	code?: number | null;
	message?: string | null;
	hostedpage_id?: ZohoBillingHostedPagesHostedpageId | null;
	status?: ZohoBillingHostedPagesStatus | null;
	url?: ZohoBillingHostedPagesUrl | null;
	action?: ZohoBillingHostedPagesAction | null;
	expiring_time?: ZohoBillingHostedPagesExpiringTime | null;
	created_time?: ZohoBillingHostedPagesCreatedTime | null;
	/** Additional fields for the Hosted pages. */
	custom_fields?: Array<{
		index?: ZohoBillingHostedPagesIndex | null;
		label?: ZohoBillingHostedPagesLabel | null;
		value?: ZohoBillingHostedPagesValue | null;
		data_type?: ZohoBillingHostedPagesDataType | null;
	}> | null;
	/** data */
	data?: {
		/** details about the subscription */
		subscription?: {
			subscription_id?: ZohoBillingHostedPagesSubscriptionId | null;
			name?: ZohoBillingHostedPagesName | null;
			status?: ZohoBillingHostedPagesStatus | null;
			amount?: ZohoBillingHostedPagesAmount | null;
			created_at?: ZohoBillingHostedPagesCreatedAt | null;
			current_term_starts_at?: ZohoBillingHostedPagesCurrentTermStartsAt | null;
			current_term_ends_at?: ZohoBillingHostedPagesCurrentTermEndsAt | null;
			next_billing_at?: ZohoBillingHostedPagesNextBillingAt | null;
			expires_at?: ZohoBillingHostedPagesExpiresAt | null;
			interval?: ZohoBillingHostedPagesInterval | null;
			interval_unit?: ZohoBillingHostedPagesIntervalUnit | null;
			created_time?: ZohoBillingHostedPagesCreatedTime | null;
			updated_time?: ZohoBillingHostedPagesUpdatedTime | null;
			reference_id?: ZohoBillingHostedPagesReferenceId | null;
			salesperson_id?: ZohoBillingHostedPagesSalespersonId | null;
			salesperson_name?: ZohoBillingHostedPagesSalespersonName | null;
			child_invoice_id?: ZohoBillingHostedPagesChildInvoiceId | null;
			pricebook_id?: ZohoBillingHostedPagesPricebookId | null;
			currency_code?: ZohoBillingHostedPagesCurrencyCode | null;
			currency_symbol?: ZohoBillingHostedPagesCurrencySymbol | null;
			end_of_term?: ZohoBillingHostedPagesEndOfTerm | null;
			product_id?: ZohoBillingHostedPagesProductId | null;
			product_name?: ZohoBillingHostedPagesProductName | null;
			/** Plan object for which the subscription is to be created/updated. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>exclude_setup_fee</code>, <code>quantity</code>, <code>exclude_setup_fee</code>, <code>exclude_trial</code>, <code>billing_cycles</code> and… */
			plan?: {
				plan_code?: ZohoBillingHostedPagesPlanCode | null;
				name?: ZohoBillingHostedPagesName | null;
				quantity?: ZohoBillingHostedPagesQuantity | null;
				price?: ZohoBillingHostedPagesPrice | null;
				tags?: ZohoBillingHostedPagesTags | null;
				item_custom_fields?: ZohoBillingHostedPagesItemCustomFields | null;
				discount?: ZohoBillingHostedPagesDiscount | null;
				total?: ZohoBillingHostedPagesTotal | null;
				setup_fee?: ZohoBillingHostedPagesSetupFee | null;
				description?: ZohoBillingHostedPagesDescription | null;
				tax_id?: ZohoBillingHostedPagesTaxId | null;
			} | null;
			/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
			addons?: Array<{
				addon_code?: ZohoBillingHostedPagesAddonCode | null;
				/** Name of the addon. */
				name?: ZohoBillingJsonValue | null;
				description?: ZohoBillingHostedPagesDescription | null;
				/** Required quantity of the chosen addon. */
				quantity?: number | null;
				tags?: ZohoBillingHostedPagesTags | null;
				item_custom_fields?: ZohoBillingHostedPagesItemCustomFields | null;
				/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
				price?: number | null;
				/** Discount applied for the addon. */
				discount?: ZohoBillingJsonValue | null;
				/** Total amount for the addon. */
				total?: ZohoBillingJsonValue | null;
				/** Unique ID of the tax applied for the addon. */
				tax_id?: ZohoBillingJsonValue | null;
			}> | null;
			taxes?: ZohoBillingHostedPagesTaxes | null;
			/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
			coupon?: {
				coupon_code?: ZohoBillingHostedPagesCouponCode | null;
				discount_amount?: ZohoBillingHostedPagesDiscountAmount | null;
			} | null;
			/** Customer's card object. This contains <code>payment_gateway</code>, <code>last_four_digits</code>, <code>expiry_month</code> and <code>expiry_year</code>. */
			card?: {
				/** Customer's card ID. */
				card_id?: ZohoBillingJsonValue | null;
				last_four_digits?: ZohoBillingHostedPagesLastFourDigits | null;
				payment_gateway?: ZohoBillingHostedPagesPaymentGateway | null;
				expiry_month?: ZohoBillingHostedPagesExpiryMonth | null;
				expiry_year?: ZohoBillingHostedPagesExpiryYear | null;
			} | null;
			payment_terms?: ZohoBillingHostedPagesPaymentTerms | null;
			payment_terms_label?: ZohoBillingHostedPagesPaymentTermsLabel | null;
			can_add_bank_account?: ZohoBillingHostedPagesCanAddBankAccount | null;
			/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
			customer?: {
				/** A unique ID generated by the server. This can be used as an identifier. */
				customer_id?: ZohoBillingJsonValue | null;
				display_name?: ZohoBillingHostedPagesDisplayName | null;
				first_name?: ZohoBillingHostedPagesFirstName | null;
				last_name?: ZohoBillingHostedPagesLastName | null;
				email?: ZohoBillingHostedPagesEmail | null;
				company_name?: ZohoBillingHostedPagesCompanyName | null;
				/** Customer's billing address object. It contains <code>attention</code>, <code>street</code>, <code>city</code>, <code>state</code>, <code>zip</code>, <code>country</code> and <code>fax</code>. */
				billing_address?: {
					street?: ZohoBillingHostedPagesStreet | null;
					city?: ZohoBillingHostedPagesCity | null;
					state?: ZohoBillingHostedPagesState | null;
					country?: ZohoBillingHostedPagesCountry | null;
					zip?: ZohoBillingHostedPagesZip | null;
					fax?: ZohoBillingHostedPagesFax | null;
				} | null;
				shipping_address?: ZohoBillingHostedPagesShippingAddress | null;
				is_taxable?: ZohoBillingHostedPagesIsTaxable | null;
				tax_authority_name?: ZohoBillingHostedPagesTaxAuthorityName | null;
				tax_exemption_id?: ZohoBillingHostedPagesTaxExemptionId | null;
				payment_terms?: ZohoBillingHostedPagesPaymentTerms | null;
				payment_terms_label?: ZohoBillingHostedPagesPaymentTermsLabel | null;
			} | null;
			/** Additional fields for the Hosted pages. */
			custom_fields?: Array<{
				index?: ZohoBillingHostedPagesIndex | null;
				label?: ZohoBillingHostedPagesLabel | null;
				value?: ZohoBillingHostedPagesValue | null;
				data_type?: ZohoBillingHostedPagesDataType | null;
			}> | null;
			/** List of contact person objects. Each object contains <code>contactperson_id</code> and <code>email</code>. */
			contactpersons?: Array<{
				contactperson_id?: ZohoBillingHostedPagesContactpersonId | null;
			}> | null;
			/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
			notes?: Array<{
				note_id?: ZohoBillingHostedPagesNoteId | null;
				/** Comments about the subscription made by the user. */
				description?: string | null;
				commented_by?: ZohoBillingHostedPagesCommentedBy | null;
				commented_time?: ZohoBillingHostedPagesCommentedTime | null;
			}> | null;
			/** List of payment gateways configured for the customer. */
			payment_gateways?: Array<{
				payment_gateway?: ZohoBillingHostedPagesPaymentGateway | null;
			}> | null;
		} | null;
		invoice?: {
			invoice_id?: ZohoBillingHostedPagesInvoiceId | null;
			number?: ZohoBillingHostedPagesNumber | null;
			status?: ZohoBillingHostedPagesStatus | null;
			invoice_date?: ZohoBillingHostedPagesInvoiceDate | null;
			due_date?: ZohoBillingHostedPagesDueDate | null;
			payment_expected_date?: ZohoBillingHostedPagesPaymentExpectedDate | null;
			ach_payment_initiated?: ZohoBillingHostedPagesAchPaymentInitiated | null;
			transaction_type?: ZohoBillingHostedPagesTransactionType | null;
			customer_id?: ZohoBillingHostedPagesCustomerId | null;
			customer_name?: ZohoBillingHostedPagesCustomerName | null;
			email?: ZohoBillingHostedPagesEmail | null;
			/** The list of items which are all included in the invoice. Each item object will have <code>item_id</code>, <code>name</code>, <code>code</code>, <code>price</code>, <code>quantity</code> and <code>item_total</code>. */
			invoice_items?: Array<{
				item_id?: ZohoBillingHostedPagesItemId | null;
				name?: ZohoBillingHostedPagesName | null;
				/** Small description about the Invoice item. */
				description?: ZohoBillingJsonValue | null;
				code?: ZohoBillingHostedPagesCode | null;
				price?: ZohoBillingHostedPagesPrice | null;
				quantity?: ZohoBillingHostedPagesQuantity | null;
				discount_amount?: ZohoBillingHostedPagesDiscountAmount | null;
				item_total?: ZohoBillingHostedPagesItemTotal | null;
				tax_id?: ZohoBillingHostedPagesTaxId | null;
				tax_exemption_id?: ZohoBillingHostedPagesTaxExemptionId | null;
				tax_exemption_code?: ZohoBillingHostedPagesTaxExemptionCode | null;
			}> | null;
			/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
			coupon?: Array<{
				coupon_code?: ZohoBillingHostedPagesCouponCode | null;
				coupon_name?: ZohoBillingHostedPagesCouponName | null;
				discount_amount?: ZohoBillingHostedPagesDiscountAmount | null;
			}> | null;
			credits?: Array<{
				creditnote_id?: ZohoBillingHostedPagesCreditnoteId | null;
				creditnotes_number?: ZohoBillingHostedPagesCreditnotesNumber | null;
				credited_date?: ZohoBillingHostedPagesCreditedDate | null;
				credited_amount?: ZohoBillingHostedPagesCreditedAmount | null;
			}> | null;
			total?: ZohoBillingHostedPagesTotal | null;
			payment_made?: ZohoBillingHostedPagesPaymentMade | null;
			balance?: ZohoBillingHostedPagesBalance | null;
			credits_applied?: ZohoBillingHostedPagesCreditsApplied | null;
			write_off_amount?: ZohoBillingHostedPagesWriteOffAmount | null;
			/** List of payment objects. Each object will contain <code>payment_id</code>, <code>payment_mode</code>, <code>invoice_payment_id</code>, <code>gateway_transaction_id</code>, <code>description</code>, <code>date</code>, <code>reference_number</code> and <code>amount</code>. */
			payments?: Array<{
				payment_id?: ZohoBillingHostedPagesPaymentId | null;
				payment_mode?: ZohoBillingHostedPagesPaymentMode | null;
				invoice_payment_id?: ZohoBillingHostedPagesInvoicePaymentId | null;
				gateway_transaction_id?: ZohoBillingHostedPagesGatewayTransactionId | null;
				description?: ZohoBillingHostedPagesDescription | null;
				date?: ZohoBillingHostedPagesDate | null;
				reference_number?: ZohoBillingHostedPagesReferenceNumber | null;
				amount?: ZohoBillingHostedPagesAmount | null;
				exchange_rate?: ZohoBillingHostedPagesExchangeRate | null;
			}> | null;
			currency_code?: ZohoBillingHostedPagesCurrencyCode | null;
			currency_symbol?: ZohoBillingHostedPagesCurrencySymbol | null;
			created_time?: ZohoBillingHostedPagesCreatedTime | null;
			updated_time?: ZohoBillingHostedPagesUpdatedTime | null;
			salesperson_id?: ZohoBillingHostedPagesSalespersonId | null;
			salesperson_name?: ZohoBillingHostedPagesSalespersonName | null;
			invoice_url?: ZohoBillingHostedPagesInvoiceUrl | null;
			/** Customer's billing address object. It contains <code>attention</code>, <code>street</code>, <code>city</code>, <code>state</code>, <code>zip</code>, <code>country</code> and <code>fax</code>. */
			billing_address?: {
				city?: ZohoBillingHostedPagesCity | null;
				state?: ZohoBillingHostedPagesState | null;
				zip?: ZohoBillingHostedPagesZip | null;
				country?: ZohoBillingHostedPagesCountry | null;
				fax?: ZohoBillingHostedPagesFax | null;
			} | null;
			shipping_address?: ZohoBillingHostedPagesShippingAddress | null;
			/** Lists the comments added by the system or by user. */
			comments?: Array<{
				comment_id?: ZohoBillingHostedPagesCommentId | null;
				/** Small description about the comment. */
				description?: ZohoBillingJsonValue | null;
				commented_by_id?: ZohoBillingHostedPagesCommentedById | null;
				commented_by?: ZohoBillingHostedPagesCommentedBy | null;
				comment_type?: ZohoBillingHostedPagesCommentType | null;
				/** Date on which the comment was created. */
				date?: ZohoBillingJsonValue | null;
				time?: ZohoBillingHostedPagesTime | null;
				operation_type?: ZohoBillingHostedPagesOperationType | null;
				transaction_id?: ZohoBillingHostedPagesTransactionId | null;
				/** Small description about the type of transaction. */
				transaction_type?: ZohoBillingJsonValue | null;
			}> | null;
			/** Additional fields for the Hosted pages. */
			custom_fields?: Array<{
				index?: ZohoBillingHostedPagesIndex | null;
				label?: ZohoBillingHostedPagesLabel | null;
				value?: ZohoBillingHostedPagesValue | null;
				data_type?: ZohoBillingHostedPagesDataType | null;
			}> | null;
		} | null;
	} | null;
};

/** Unique Id of the sales person assigned for the subscription. */
export type ZohoBillingHostedPagesSalespersonId = string;

/** Name of tha sales person assigned for the subscription. */
export type ZohoBillingHostedPagesSalespersonName = string;

/** Setup fee for the plan. */
export type ZohoBillingHostedPagesSetupFee = number;

/** Customer's shipping address object. It contains <code>attention</code>, <code>street</code>, <code>city</code>, <code>state</code>, <code>zip</code>, <code>country</code> and <code>fax</code>. */
export type ZohoBillingHostedPagesShippingAddress = {
	/** Attention of the customer's shipping address. */
	attention?: string | null;
	/** Street of the customer's shipping address. */
	street?: string | null;
	/** City of the customer's shipping address. */
	city?: string | null;
	/** State of the customer's shipping address. */
	state?: string | null;
	/** Country name. */
	country?: string | null;
	/** Zip code of the customer's shipping address. */
	zip?: string | null;
	/** Fax number of the customer's shipping address. */
	fax?: string | null;
};

/** State of the customer's billing address. */
export type ZohoBillingHostedPagesState = string;

/** Status of the hosted page generated. This can be <code>fresh</code>, <code>read</code>, <code>success</code>, <code>failed</code>, <code>cancelled</code> or <code>force_cancelled</code>. */
export type ZohoBillingHostedPagesStatus = string;

/** Street of the customer's billing address. */
export type ZohoBillingHostedPagesStreet = string;

/** Unique ID generated for a subscription. */
export type ZohoBillingHostedPagesSubscriptionId = string;

/** ID of the Tag */
export type ZohoBillingHostedPagesTagId = string;

/** Id of the Tag Option */
export type ZohoBillingHostedPagesTagOptionId = string;

/** List of tags to be associated for the addon. Each object contains <code>tag_id</code> and <code>tag_option_id</code>. */
export type ZohoBillingHostedPagesTags = Array<{
	tag_id?: ZohoBillingHostedPagesTagId | null;
	tag_option_id?: ZohoBillingHostedPagesTagOptionId | null;
}>;

/** Unique name of the tax authority. */
export type ZohoBillingHostedPagesTaxAuthorityName = string;

/** Unique code of the tax exemption. */
export type ZohoBillingHostedPagesTaxExemptionCode = string;

/** Unique ID of the tax exemption. */
export type ZohoBillingHostedPagesTaxExemptionId = string;

/** Unique ID of the tax or tax group that can be collected from the contact. Tax can be given only if <code>is_taxable</code> is <code>true</code>. */
export type ZohoBillingHostedPagesTaxId = string;

/** Details of the taxes associated with the subscription. */
export type ZohoBillingHostedPagesTaxes = Array<string>;

/** Time at which the comment was commented. */
export type ZohoBillingHostedPagesTime = string;

/** Total amount for the plan. */
export type ZohoBillingHostedPagesTotal = number;

/** Unique ID to denote the transaction. */
export type ZohoBillingHostedPagesTransactionId = string;

/** Small description about the type of transaction. */
export type ZohoBillingHostedPagesTransactionType = string;

export type ZohoBillingHostedPagesUpdateASubscriptionResponse = {
	code?: number | null;
	message?: string | null;
	hostedpage?: {
		hostedpage_id?: ZohoBillingHostedPagesHostedpageId | null;
		status?: ZohoBillingHostedPagesStatus | null;
		url?: ZohoBillingHostedPagesUrl | null;
		action?: ZohoBillingJsonValue | null;
		expiring_time?: ZohoBillingHostedPagesExpiringTime | null;
		created_time?: ZohoBillingHostedPagesCreatedTime | null;
	} | null;
};

export type ZohoBillingHostedPagesUpdateCardForASubscriptionResponse = {
	code?: number | null;
	message?: string | null;
	hostedpage?: {
		hostedpage_id?: ZohoBillingHostedPagesHostedpageId | null;
		status?: ZohoBillingHostedPagesStatus | null;
		url?: ZohoBillingHostedPagesUrl | null;
		action?: ZohoBillingJsonValue | null;
		expiring_time?: ZohoBillingHostedPagesExpiringTime | null;
		created_time?: ZohoBillingHostedPagesCreatedTime | null;
	} | null;
};

export type ZohoBillingHostedPagesUpdatePaymentMethodResponse = {
	code?: number | null;
	message?: string | null;
	hostedpage?: {
		hostedpage_id?: ZohoBillingHostedPagesHostedpageId | null;
		status?: ZohoBillingHostedPagesStatus | null;
		url?: ZohoBillingHostedPagesUrl | null;
		action?: ZohoBillingJsonValue | null;
		expiring_time?: ZohoBillingHostedPagesExpiringTime | null;
		created_time?: ZohoBillingHostedPagesCreatedTime | null;
	} | null;
};

/** Time at which the subscription details were last updated. */
export type ZohoBillingHostedPagesUpdatedTime = string;

/** The URL of the hosted page generated. */
export type ZohoBillingHostedPagesUrl = string;

/** Value of the Custom Field */
export type ZohoBillingHostedPagesValue = string;

/** The unpaid amount of an invoice that is written off. */
export type ZohoBillingHostedPagesWriteOffAmount = number;

/** Zip code of the customer's billing address. */
export type ZohoBillingHostedPagesZip = string;

/** Customer ID of the imported customer. */
export type ZohoBillingIntegrationCustomerId = string;

export type ZohoBillingIntegrationData = {
	customer_id?: ZohoBillingIntegrationCustomerId | null;
};

export type ZohoBillingIntegrationImportACustomerUsingCrmContactIdResponse = {
	code?: number | null;
	message?: string | null;
	data?: ZohoBillingIntegrationData | null;
};

export type ZohoBillingIntegrationImportACustomerUsingTheCrmAccountIdResponse =
	{
		code?: number | null;
		message?: string | null;
		data?: ZohoBillingIntegrationData | null;
	};

/** Unique ID of the bank account. If you are collecting charge via credit card, use <code>card_id</code> (Card ID of the card associated with the transaction) */
export type ZohoBillingInvoicesAccountId = string;

/** Set to true if ACH payment is initiated. */
export type ZohoBillingInvoicesAchPaymentInitiated = boolean;

export type ZohoBillingInvoicesAddAttachmentToAnInvoiceResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingInvoicesAddItemsToAPendingInvoiceResponse = {
	code?: number | null;
	message?: string | null;
	invoice?: {
		invoice_id?: ZohoBillingInvoicesInvoiceId | null;
		number?: ZohoBillingInvoicesNumber | null;
		status?: ZohoBillingInvoicesStatus | null;
		invoice_date?: ZohoBillingInvoicesInvoiceDate | null;
		due_date?: ZohoBillingInvoicesDueDate | null;
		payment_expected_date?: ZohoBillingInvoicesPaymentExpectedDate | null;
		ach_payment_initiated?: ZohoBillingInvoicesAchPaymentInitiated | null;
		transaction_type?: ZohoBillingInvoicesTransactionType | null;
		customer_id?: ZohoBillingInvoicesCustomerId | null;
		customer_name?: ZohoBillingInvoicesCustomerName | null;
		email?: ZohoBillingInvoicesEmail | null;
		/** The list of items which are all included in the invoice. Each item object will have <code>item_id</code>, <code>name</code>, <code>code</code>, <code>price</code>, <code>quantity</code> and <code>item_total</code>. description: Small description about the Invoice item. example: "Charges for this… */
		invoice_items?: Array<{
			item_id?: ZohoBillingInvoicesItemId | null;
			name?: ZohoBillingInvoicesName | null;
			/** Small description about the Invoice item. */
			description?: ZohoBillingJsonValue | null;
			tags?: ZohoBillingInvoicesTags | null;
			item_custom_fields?: ZohoBillingInvoicesItemCustomFields | null;
			code?: ZohoBillingInvoicesCode | null;
			price?: ZohoBillingInvoicesPrice | null;
			quantity?: ZohoBillingInvoicesQuantity | null;
			discount_amount?: ZohoBillingInvoicesDiscountAmount | null;
			item_total?: ZohoBillingInvoicesItemTotal | null;
			tax_id?: ZohoBillingInvoicesTaxId | null;
			product_type?: ZohoBillingInvoicesProductType | null;
			hsn_or_sac?: ZohoBillingInvoicesHsnOrSac | null;
			tax_exemption_id?: ZohoBillingInvoicesTaxExemptionId | null;
			tax_exemption_code?: ZohoBillingInvoicesTaxExemptionCode | null;
		}> | null;
		coupons?: ZohoBillingInvoicesCoupons | null;
		credits?: Array<{
			creditnote_id?: ZohoBillingInvoicesCreditnoteId | null;
			creditnotes_number?: ZohoBillingInvoicesCreditnotesNumber | null;
			credited_date?: ZohoBillingInvoicesCreditedDate | null;
			credited_amount?: ZohoBillingInvoicesCreditedAmount | null;
		}> | null;
		total?: ZohoBillingInvoicesTotal | null;
		payment_made?: ZohoBillingInvoicesPaymentMade | null;
		balance?: ZohoBillingInvoicesBalance | null;
		credits_applied?: ZohoBillingInvoicesCreditsApplied | null;
		write_off_amount?: ZohoBillingInvoicesWriteOffAmount | null;
		payments?: ZohoBillingInvoicesPayments | null;
		currency_code?: ZohoBillingInvoicesCurrencyCode | null;
		currency_symbol?: ZohoBillingInvoicesCurrencySymbol | null;
		created_time?: ZohoBillingInvoicesCreatedTime | null;
		updated_time?: ZohoBillingInvoicesUpdatedTime | null;
		salesperson_id?: ZohoBillingInvoicesSalespersonId | null;
		salesperson_name?: ZohoBillingInvoicesSalespersonName | null;
		invoice_url?: ZohoBillingInvoicesInvoiceUrl | null;
		/** Customer's billing address object. It contains <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code> and <code>country</code>. */
		billing_address?: {
			city?: ZohoBillingInvoicesCity | null;
			state?: ZohoBillingInvoicesState | null;
			zip?: ZohoBillingInvoicesZip | null;
			country?: ZohoBillingInvoicesCountry | null;
			fax?: ZohoBillingInvoicesFax | null;
		} | null;
		shipping_address?: ZohoBillingInvoicesShippingAddress | null;
		/** Lists the comments added by the system or by user. */
		comments?: Array<{
			comment_id?: ZohoBillingInvoicesCommentId | null;
			/** Small description about the comment. */
			description?: ZohoBillingJsonValue | null;
			commented_by_id?: ZohoBillingInvoicesCommentedById | null;
			commented_by?: ZohoBillingInvoicesCommentedBy | null;
			comment_type?: ZohoBillingInvoicesCommentType | null;
			/** Date on which the comment was created. */
			date?: ZohoBillingJsonValue | null;
			time?: ZohoBillingInvoicesTime | null;
			operation_type?: ZohoBillingInvoicesOperationType | null;
			transaction_id?: ZohoBillingInvoicesTransactionId | null;
			/** Small description about the type of transaction. */
			transaction_type?: ZohoBillingJsonValue | null;
		}> | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingInvoicesIndex | null;
			label?: ZohoBillingInvoicesLabel | null;
			value?: ZohoBillingInvoicesValue | null;
			data_type?: ZohoBillingInvoicesDataType | null;
		}> | null;
	} | null;
};

/** Paypal payment method. Allowed Values: <code>standard</code> and <code>adaptive</code> */
export type ZohoBillingInvoicesAdditionalField1 = string;

/** Adjustments made to the invoice. */
export type ZohoBillingInvoicesAdjustment = number;

/** Customize the adjustment description. E.g. Rounding off. */
export type ZohoBillingInvoicesAdjustmentDescription = string;

/** Boolean to check if partial payments are allowed for the contact */
export type ZohoBillingInvoicesAllowPartialPayments = boolean;

/** Amount paid for the invoice. */
export type ZohoBillingInvoicesAmount = number;

/** Amount paid for the invoice. */
export type ZohoBillingInvoicesAmountApplied = number;

/** Balance amount that is due for the invoice. */
export type ZohoBillingInvoicesAmountDue = number;

/** Amount that is refund. Refunds are applicable only for payments whose payment_mode is <code>autotransaction</code>. Refunds would be made to the respective card provided by the customer. */
export type ZohoBillingInvoicesAmountRefunded = number;

export type ZohoBillingInvoicesApplyMultipleCreditsToInvoiceResponse = {
	code?: number | null;
	message?: string | null;
	/** List of creditnotes applied to the object. */
	apply_creditnotes?: Array<{
		creditnotes_invoice_id?: ZohoBillingInvoicesCreditnotesInvoiceId | null;
		creditnote_id?: ZohoBillingInvoicesCreditnoteId | null;
		invoice_id?: ZohoBillingInvoicesInvoiceId | null;
		amount_applied?: ZohoBillingInvoicesAmountApplied | null;
		date?: ZohoBillingInvoicesDate | null;
		date_formatted?: ZohoBillingInvoicesDateFormatted | null;
	}> | null;
};

/** Name of the file attached */
export type ZohoBillingInvoicesAttachmentName = string;

/** Order of the attached file for a particular customer. */
export type ZohoBillingInvoicesAttachmentOrder = ZohoBillingJsonValue;

/** Auto-transaction ID generated for the payment made. */
export type ZohoBillingInvoicesAutotransactionId = string;

/** The unpaid amount of an invoice. */
export type ZohoBillingInvoicesBalance = number;

/** Unpaid amount of the invoice. */
export type ZohoBillingInvoicesBalanceAmount = number;

/** Denotes any additional bank charges. */
export type ZohoBillingInvoicesBankCharges = number;

/** base currency rate */
export type ZohoBillingInvoicesBcyRate = number;

/** Customer's billing address object. It contains <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code> and <code>country</code>. */
export type ZohoBillingInvoicesBillingAddress = {
	city?: ZohoBillingInvoicesCity | null;
	state?: ZohoBillingInvoicesState | null;
	zip?: ZohoBillingInvoicesZip | null;
	country?: ZohoBillingInvoicesCountry | null;
	fax?: ZohoBillingInvoicesFax | null;
};

/** Set to true if all the attachments of this invoice can be attached in Invoice Emails. */
export type ZohoBillingInvoicesCanSendInMail = ZohoBillingJsonValue;

export type ZohoBillingInvoicesCancelWriteOffResponse = {
	code?: number | null;
	message?: string | null;
};

/** Choose CFDI Usage. Allowed values:</br><code>acquisition_of_merchandise</code>, <code>return_discount_bonus</code>, <code>general_expense</code>, <code>buildings</code>, <code>furniture_office_equipment</code>, <code>transport_equipment</code>, <code>computer_equipmentdye_molds_tools</code>,… */
export type ZohoBillingInvoicesCfdiUsage = string;

/** Name of the city of the customer's billing address. */
export type ZohoBillingInvoicesCity = string;

/** Time when client viewed the statement */
export type ZohoBillingInvoicesClientViewedTime = string;

/** Item code of the item included in the invoice. */
export type ZohoBillingInvoicesCode = string;

export type ZohoBillingInvoicesCollectChargeViaBankAccountCreditCardResponse = {
	code?: number | null;
	message?: string | null;
	payment?: {
		payment_id?: ZohoBillingInvoicesPaymentId | null;
		payment_mode?: ZohoBillingInvoicesPaymentMode | null;
		amount?: ZohoBillingInvoicesAmount | null;
		amount_refunded?: ZohoBillingInvoicesAmountRefunded | null;
		bank_charges?: ZohoBillingInvoicesBankCharges | null;
		date?: ZohoBillingInvoicesDate | null;
		status?: ZohoBillingInvoicesStatus | null;
		reference_number?: ZohoBillingInvoicesReferenceNumber | null;
		due_date?: ZohoBillingInvoicesDueDate | null;
		amount_due?: ZohoBillingInvoicesAmountDue | null;
		description?: ZohoBillingInvoicesDescription | null;
		customer_id?: ZohoBillingInvoicesCustomerId | null;
		customer_name?: ZohoBillingInvoicesCustomerName | null;
		email?: ZohoBillingInvoicesEmail | null;
		/** If the payment mode is <code>autotransaction</code>, autotransaction information will be displayed in the autotransaction object. It contains <code>autotransaction_id</code>, <code>payment_gateway</code>, <code>gateway_transaction_id</code>, <code>card_id</code>, <code>last_four_digits</code>,… */
		autotransaction?: {
			autotransaction_id?: ZohoBillingInvoicesAutotransactionId | null;
			payment_gateway?: ZohoBillingInvoicesPaymentGateway | null;
			gateway_transaction_id?: ZohoBillingInvoicesGatewayTransactionId | null;
			gateway_error_message?: ZohoBillingInvoicesGatewayErrorMessage | null;
			account_id?: ZohoBillingInvoicesAccountId | null;
		} | null;
		/** List of invoices associated with the payment. Each invoice object contains <code>invoice_id</code>, <code>invoice_number</code>, <code>date</code>, <code>invoice_amount</code>, <code>amount_applied</code> and <code>balance_amount</code>. */
		invoices?: Array<{
			invoice_id?: ZohoBillingInvoicesInvoiceId | null;
			invoice_number?: ZohoBillingInvoicesInvoiceNumber | null;
			/** Date on which the invoice was raised. */
			date?: ZohoBillingJsonValue | null;
			invoice_amount?: ZohoBillingInvoicesInvoiceAmount | null;
			amount_applied?: ZohoBillingInvoicesAmountApplied | null;
			balance_amount?: ZohoBillingInvoicesBalanceAmount | null;
		}> | null;
		currency_code?: ZohoBillingInvoicesCurrencyCode | null;
		currency_symbol?: ZohoBillingInvoicesCurrencySymbol | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingInvoicesIndex | null;
			value?: ZohoBillingInvoicesValue | null;
			label?: ZohoBillingInvoicesLabel | null;
			data_type?: ZohoBillingInvoicesDataType | null;
		}> | null;
		created_time?: ZohoBillingInvoicesCreatedTime | null;
		updated_time?: ZohoBillingInvoicesUpdatedTime | null;
	} | null;
};

/** Unique Id to denote the comment fro the particular invoice. */
export type ZohoBillingInvoicesCommentId = string;

/** It denotes whether user comment or system comment. */
export type ZohoBillingInvoicesCommentType = string;

/** It denotes the name of the user who has commented or the system. */
export type ZohoBillingInvoicesCommentedBy = string;

/** Unique Id to denote who has commented. */
export type ZohoBillingInvoicesCommentedById = string;

/** Boolean check to see if a payment gateway has been configured */
export type ZohoBillingInvoicesConfigured = boolean;

/** The IDs of the contact person associated with the contact. */
export type ZohoBillingInvoicesContactPersons = Array<{
	/** Numeric ID of the contact person. */
	contactperson_id?: number | null;
}>;

export type ZohoBillingInvoicesConvertToOpenResponse = {
	code?: number | null;
	message?: string | null;
};

/** Name of the country of the customer's billing address. */
export type ZohoBillingInvoicesCountry = string;

/** The coupon code of the coupon applied to the invoice. */
export type ZohoBillingInvoicesCouponCode = string;

/** Name of the coupon applied to the subscription. */
export type ZohoBillingInvoicesCouponName = string;

/** The array of objects which contains the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> are applied to the invoice total. */
export type ZohoBillingInvoicesCoupons = Array<{
	coupon_code?: ZohoBillingInvoicesCouponCode | null;
	coupon_name?: ZohoBillingInvoicesCouponName | null;
	discount_amount?: ZohoBillingInvoicesDiscountAmount | null;
}>;

export type ZohoBillingInvoicesCreateAnInvoiceResponse = {
	code?: number | null;
	message?: string | null;
	invoice?: ZohoBillingInvoicesInvoiceResponse | null;
};

/** Time when the invoice was created. */
export type ZohoBillingInvoicesCreatedTime = string;

/** Credited amount for the invoice */
export type ZohoBillingInvoicesCreditedAmount = string;

/** Date on which the credit were applied */
export type ZohoBillingInvoicesCreditedDate = string;

/** Unique ID denoting the credit note. */
export type ZohoBillingInvoicesCreditnoteId = string;

/** Unique identifier to denote the Associated Credits to the invoice */
export type ZohoBillingInvoicesCreditnotesInvoiceId = string;

/** Reference number for the credit note. */
export type ZohoBillingInvoicesCreditnotesNumber = string;

/** Credits applied for the invoice. */
export type ZohoBillingInvoicesCreditsApplied = number;

/** The customer's currency code. */
export type ZohoBillingInvoicesCurrencyCode = string;

/** Currency ID of the currency */
export type ZohoBillingInvoicesCurrencyId = string;

/** The customer's currency symbol. */
export type ZohoBillingInvoicesCurrencySymbol = string;

/** Additional fields for the invoices. */
export type ZohoBillingInvoicesCustomFields = Array<string>;

/** Customer ID of the customer to whom the invoice is raised. */
export type ZohoBillingInvoicesCustomerId = string;

/** Name of the customer to whom the invoice is raised. */
export type ZohoBillingInvoicesCustomerName = string;

/** Data type of the custom field. */
export type ZohoBillingInvoicesDataType = string;

/** Date on which the invoice is paid. */
export type ZohoBillingInvoicesDate = string;

/** Formatted value for the date. */
export type ZohoBillingInvoicesDateFormatted = ZohoBillingJsonValue;

export type ZohoBillingInvoicesDeleteAnInvoiceResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingInvoicesDeleteItemsFromAPendingInvoiceResponse = {
	code?: number | null;
	message?: string | null;
};

/** Small description of the payment made for the invoice. */
export type ZohoBillingInvoicesDescription = string;

/** Discount applied to the invoice. It can be either in % or in amount like 10% or 200.For percentage discounts, the value should include the % symbol (e.g., 10%).For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. <code>Maximum length [100]</code> */
export type ZohoBillingInvoicesDiscount = number;

/** The discount amount included in an invoice on applying a coupon. */
export type ZohoBillingInvoicesDiscountAmount = number;

/** Type of discount. Allowed values: <code>entity_level</code> and <code>item_level</code>. */
export type ZohoBillingInvoicesDiscountType = string;

/** Unique ID of the attached file. */
export type ZohoBillingInvoicesDocumentId = ZohoBillingJsonValue;

/** Date on which the invoice is due. If the invoice is not fully paid on or before this date, the status of the invoice will be changed to <code>overdue</code>. If the invoice is only partially paid, its status will be <code>partially_paid</code>. */
export type ZohoBillingInvoicesDueDate = string;

/** Email address of the customer. */
export type ZohoBillingInvoicesEmail = string;

export type ZohoBillingInvoicesEmailAnInvoiceResponse = {
	code?: number | null;
	message?: string | null;
};

/** Exchange-Rate for the currency. */
export type ZohoBillingInvoicesExchangeRate = number;

/** Unique ID of the expenses associated */
export type ZohoBillingInvoicesExpenseId = string;

/** Name of the expense receipt associated */
export type ZohoBillingInvoicesExpenseReceiptName = string;

/** Customer's fax number. */
export type ZohoBillingInvoicesFax = string;

/** Name of the attached file. */
export type ZohoBillingInvoicesFileName = ZohoBillingJsonValue;

export type ZohoBillingInvoicesFileSize = ZohoBillingJsonValue;

export type ZohoBillingInvoicesFileSizeFormatted = ZohoBillingJsonValue;

/** Type of the attached file. */
export type ZohoBillingInvoicesFileType = ZohoBillingJsonValue;

/** Gateway error message for a failed transaction. */
export type ZohoBillingInvoicesGatewayErrorMessage = string;

/** Name of the payment gateway associated with the invoice. E.g. paypal, stripe.Allowed Values: <code>paypal</code>, <code>authorize_net</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code> and <code>braintree</code> */
export type ZohoBillingInvoicesGatewayName = string;

/** Gateway transaction ID provided for the payment made to the invoice. This is applicable only if <code>payment_mode</code> is autotransaction. */
export type ZohoBillingInvoicesGatewayTransactionId = string;

/** 15 digit GST identification number of the customer. */
export type ZohoBillingInvoicesGstNo = string;

/** Choose whether the contact is GST registered/unregistered/consumer/overseas. Allowed values are <code> business_gst </code> , <code> business_none </code> , <code> overseas </code> , <code> consumer </code>. */
export type ZohoBillingInvoicesGstTreatment = string;

/** Denotes whether a customer has any attachments associated with it. */
export type ZohoBillingInvoicesHasAttachment = ZohoBillingJsonValue;

/** HSN or SAC code for Goods/Services */
export type ZohoBillingInvoicesHsnOrSac = string;

/** Index of the custom field. It can hold any value from 1 to 10. */
export type ZohoBillingInvoicesIndex = number;

export type ZohoBillingInvoicesInvoiceResponse = {
	invoice_id?: ZohoBillingInvoicesInvoiceId | null;
	ach_payment_initiated?: ZohoBillingInvoicesAchPaymentInitiated | null;
	invoice_number?: ZohoBillingInvoicesInvoiceNumber | null;
	is_pre_gst?: ZohoBillingInvoicesIsPreGst | null;
	place_of_supply?: ZohoBillingInvoicesPlaceOfSupply | null;
	gst_no?: ZohoBillingInvoicesGstNo | null;
	shipping_gst_no?: ZohoBillingInvoicesShippingGstNo | null;
	shipping_trader_name?: ZohoBillingInvoicesShippingTraderName | null;
	shipping_legal_name?: ZohoBillingInvoicesShippingLegalName | null;
	gst_treatment?: ZohoBillingInvoicesGstTreatment | null;
	tax_treatment?: ZohoBillingInvoicesTaxTreatment | null;
	cfdi_usage?: ZohoBillingInvoicesCfdiUsage | null;
	vat_treatment?: ZohoBillingInvoicesVatTreatment | null;
	vat_reg_no?: ZohoBillingInvoicesVatRegNo | null;
	date?: ZohoBillingInvoicesDate | null;
	status?: ZohoBillingInvoicesStatus | null;
	payment_terms?: ZohoBillingInvoicesPaymentTerms | null;
	payment_terms_label?: ZohoBillingInvoicesPaymentTermsLabel | null;
	due_date?: ZohoBillingInvoicesDueDate | null;
	payment_expected_date?: ZohoBillingInvoicesPaymentExpectedDate | null;
	last_payment_date?: ZohoBillingInvoicesLastPaymentDate | null;
	reference_number?: ZohoBillingInvoicesReferenceNumber | null;
	customer_id?: ZohoBillingInvoicesCustomerId | null;
	customer_name?: ZohoBillingInvoicesCustomerName | null;
	contactpersons?: ZohoBillingInvoicesContactPersons | null;
	currency_id?: ZohoBillingInvoicesCurrencyId | null;
	currency_code?: ZohoBillingInvoicesCurrencyCode | null;
	exchange_rate?: ZohoBillingInvoicesExchangeRate | null;
	discount?: ZohoBillingInvoicesDiscount | null;
	is_discount_before_tax?: ZohoBillingInvoicesIsDiscountBeforeTax | null;
	discount_type?: ZohoBillingInvoicesDiscountType | null;
	is_inclusive_tax?: ZohoBillingInvoicesIsInclusiveTax | null;
	is_viewed_by_client?: ZohoBillingInvoicesIsViewedByClient | null;
	has_attachment?: ZohoBillingInvoicesHasAttachment | null;
	client_viewed_time?: ZohoBillingInvoicesClientViewedTime | null;
	/** Items listed in invoice */
	invoice_items?: Array<{
		item_id?: ZohoBillingInvoicesLineItemId | null;
		product_id?: ZohoBillingInvoicesItemId | null;
		project_id?: ZohoBillingInvoicesProjectId | null;
		project_name?: ZohoBillingInvoicesProjectName | null;
		time_entry_ids?: ZohoBillingInvoicesTimeEntryIds | null;
		item_type?: ZohoBillingInvoicesItemType | null;
		product_type?: ZohoBillingInvoicesProductType | null;
		expense_id?: ZohoBillingInvoicesExpenseId | null;
		name?: ZohoBillingInvoicesName | null;
		description?: ZohoBillingInvoicesDescription | null;
		item_order?: ZohoBillingInvoicesItemOrder | null;
		bcy_rate?: ZohoBillingInvoicesBcyRate | null;
		price?: ZohoBillingInvoicesPrice | null;
		quantity?: ZohoBillingInvoicesQuantity | null;
		unit?: ZohoBillingInvoicesUnit | null;
		discount_amount?: ZohoBillingInvoicesDiscountAmount | null;
		discount?: ZohoBillingInvoicesDiscount | null;
		tax_id?: ZohoBillingInvoicesTaxId | null;
		tds_tax_id?: ZohoBillingInvoicesTdsTaxId | null;
		tax_name?: ZohoBillingInvoicesTaxName | null;
		tax_type?: ZohoBillingInvoicesTaxType | null;
		tax_percentage?: ZohoBillingInvoicesTaxPercentage | null;
		item_total?: ZohoBillingInvoicesItemTotal | null;
		sat_item_key_code?: ZohoBillingInvoicesSatItemKeyCode | null;
		unitkey_code?: ZohoBillingInvoicesUnitkeyCode | null;
	}> | null;
	shipping_charge?: ZohoBillingInvoicesShippingCharge | null;
	adjustment?: ZohoBillingInvoicesAdjustment | null;
	adjustment_description?: ZohoBillingInvoicesAdjustmentDescription | null;
	sub_total?: ZohoBillingInvoicesSubTotal | null;
	tax_total?: ZohoBillingInvoicesTaxTotal | null;
	total?: ZohoBillingInvoicesTotal | null;
	taxes?: ZohoBillingInvoicesTaxes | null;
	payment_reminder_enabled?: ZohoBillingInvoicesPaymentReminderEnabled | null;
	payment_made?: ZohoBillingInvoicesPaymentMade | null;
	credits_applied?: ZohoBillingInvoicesCreditsApplied | null;
	tax_amount_withheld?: ZohoBillingInvoicesTaxAmountWithheld | null;
	balance?: ZohoBillingInvoicesBalance | null;
	write_off_amount?: ZohoBillingInvoicesWriteOffAmount | null;
	allow_partial_payments?: ZohoBillingInvoicesAllowPartialPayments | null;
	price_precision?: ZohoBillingInvoicesPricePrecision | null;
	payment_options?: ZohoBillingInvoicesPaymentOptions | null;
	is_emailed?: ZohoBillingInvoicesIsEmailed | null;
	reminders_sent?: ZohoBillingInvoicesRemindersSent | null;
	last_reminder_sent_date?: ZohoBillingInvoicesLastReminderSentDate | null;
	billing_address?: ZohoBillingInvoicesBillingAddress | null;
	shipping_address?: ZohoBillingInvoicesShippingAddress | null;
	notes?: ZohoBillingInvoicesNotes | null;
	terms?: ZohoBillingInvoicesTerms | null;
	custom_fields?: ZohoBillingInvoicesCustomFields | null;
	template_id?: ZohoBillingInvoicesTemplateId | null;
	template_name?: ZohoBillingInvoicesTemplateName | null;
	created_time?: ZohoBillingInvoicesCreatedTime | null;
	last_modified_time?: ZohoBillingInvoicesLastModifiedTime | null;
	attachment_name?: ZohoBillingInvoicesAttachmentName | null;
	can_send_in_mail?: ZohoBillingInvoicesCanSendInMail | null;
	salesperson_id?: ZohoBillingInvoicesSalespersonId | null;
	salesperson_name?: ZohoBillingInvoicesSalespersonName | null;
	invoice_url?: ZohoBillingInvoicesInvoiceUrl | null;
};

/** Total amount raised for the invoice. */
export type ZohoBillingInvoicesInvoiceAmount = number;

/** The date on which the invoice is raised. */
export type ZohoBillingInvoicesInvoiceDate = string;

/** Unique ID generated for an invoice. */
export type ZohoBillingInvoicesInvoiceId = string;

/** Unique ID (starts with INV) of an invoice. */
export type ZohoBillingInvoicesInvoiceNumber = string;

/** Unique ID generated for an instalment of payment made for a particular invoice. */
export type ZohoBillingInvoicesInvoicePaymentId = string;

/** Url which corresponds to the invoice. */
export type ZohoBillingInvoicesInvoiceUrl = string;

/** Check if discount is exclusive of tax */
export type ZohoBillingInvoicesIsDiscountBeforeTax = boolean;

/** Boolean check to see if the mail has been sent */
export type ZohoBillingInvoicesIsEmailed = boolean;

/** To check if discount is inclusive of tax */
export type ZohoBillingInvoicesIsInclusiveTax = boolean;

/** Applicable for transactions that fall before july 1, 2017 */
export type ZohoBillingInvoicesIsPreGst = boolean;

/** Check if invoice is viewed by client */
export type ZohoBillingInvoicesIsViewedByClient = boolean;

/** Custom fields for a item. */
export type ZohoBillingInvoicesItemCustomFields = Array<{
	label?: ZohoBillingInvoicesLabel | null;
	value?: ZohoBillingInvoicesValue | null;
}>;

/** The ID of the item included in the invoice. */
export type ZohoBillingInvoicesItemId = string;

/** The order of the line item_order */
export type ZohoBillingInvoicesItemOrder = number;

/** Cost of an item included in the invoice. This would be the product of quantity of the item included and the price of that item. */
export type ZohoBillingInvoicesItemTotal = number;

/** Enter goods/services */
export type ZohoBillingInvoicesItemType = string;

/** Label of the Custom Field */
export type ZohoBillingInvoicesLabel = string;

/** Date of last modification of the invoice */
export type ZohoBillingInvoicesLastModifiedTime = string;

/** The last payment date of the invoice */
export type ZohoBillingInvoicesLastPaymentDate = string;

/** The date the last email was sent */
export type ZohoBillingInvoicesLastReminderSentDate = string;

/** The line item ID */
export type ZohoBillingInvoicesLineItemId = string;

export type ZohoBillingInvoicesListAllInvoicesResponse = {
	code?: number | null;
	message?: string | null;
	invoices?: Array<{
		invoice_id?: ZohoBillingInvoicesInvoiceId | null;
		number?: ZohoBillingInvoicesNumber | null;
		status?: ZohoBillingInvoicesStatus | null;
		invoice_date?: ZohoBillingInvoicesInvoiceDate | null;
		due_date?: ZohoBillingInvoicesDueDate | null;
		customer_id?: ZohoBillingInvoicesCustomerId | null;
		customer_name?: ZohoBillingInvoicesCustomerName | null;
		email?: ZohoBillingInvoicesEmail | null;
		balance?: ZohoBillingInvoicesBalance | null;
		total?: ZohoBillingInvoicesTotal | null;
		currency_code?: ZohoBillingInvoicesCurrencyCode | null;
		currency_symbol?: ZohoBillingInvoicesCurrencySymbol | null;
		has_attachment?: ZohoBillingInvoicesHasAttachment | null;
		created_time?: ZohoBillingInvoicesCreatedTime | null;
		updated_time?: ZohoBillingInvoicesUpdatedTime | null;
	}> | null;
};

/** Name of the item included in the invoice. */
export type ZohoBillingInvoicesName = string;

/** The notes added below expressing gratitude or for conveying some information. */
export type ZohoBillingInvoicesNotes = string;

/** Unique invoice number (starts with INV) generated for an invoice which will be used to display in interface and invoices. */
export type ZohoBillingInvoicesNumber = string;

/** It denotes the type of operation performed on invoice. */
export type ZohoBillingInvoicesOperationType = string;

/** A date to specify the expected payment date. */
export type ZohoBillingInvoicesPaymentExpectedDate = string;

/** Name of the payment gateway associated with payment. */
export type ZohoBillingInvoicesPaymentGateway = string;

/** Payment gateways integrated and supported */
export type ZohoBillingInvoicesPaymentGateways = Array<{
	configured?: ZohoBillingInvoicesConfigured | null;
	additional_field1?: ZohoBillingInvoicesAdditionalField1 | null;
	gateway_name?: ZohoBillingInvoicesGatewayName | null;
}>;

/** The payment ID of the payment made for the invoice. */
export type ZohoBillingInvoicesPaymentId = string;

/** Payments can be made in multiple instalments. payment_made refers to the amount paid for the invoice in the respective instalment. */
export type ZohoBillingInvoicesPaymentMade = number;

/** The mode in which payment is made for the invoice. This can be <code>check</code>, <code>cash</code>, <code>creditcard</code>, <code>banktransfer</code>, <code>bankremittance</code>, <code>autotransaction</code> or <code>others</code>. */
export type ZohoBillingInvoicesPaymentMode = string;

/** Payment options available for payment */
export type ZohoBillingInvoicesPaymentOptions = {
	payment_gateways?: ZohoBillingInvoicesPaymentGateways | null;
};

/** Boolean to check if reminders have been enabled */
export type ZohoBillingInvoicesPaymentReminderEnabled = boolean;

/** Payment terms in days e.g. 15, 30, 60. Invoice due date will be calculated based on this. <code>Maximum length [100]</code> */
export type ZohoBillingInvoicesPaymentTerms = number;

/** Used to override the default payment terms label. Default value for 15 days is "Net 15 Days". <code>Maximum length [100]</code> */
export type ZohoBillingInvoicesPaymentTermsLabel = string;

/** List of payment objects. Each object will contain <code>payment_id</code>, <code>payment_mode</code>, <code>invoice_payment_id</code>, <code>gateway_transaction_id</code>, <code>description</code>, <code>date</code>, <code>reference_number</code>, <code>amount</code> and <code>bank_charges</code>. */
export type ZohoBillingInvoicesPayments = Array<{
	payment_id?: ZohoBillingInvoicesPaymentId | null;
	payment_mode?: ZohoBillingInvoicesPaymentMode | null;
	invoice_payment_id?: ZohoBillingInvoicesInvoicePaymentId | null;
	gateway_transaction_id?: ZohoBillingInvoicesGatewayTransactionId | null;
	description?: ZohoBillingInvoicesDescription | null;
	date?: ZohoBillingInvoicesDate | null;
	reference_number?: ZohoBillingInvoicesReferenceNumber | null;
	amount?: ZohoBillingInvoicesAmount | null;
	bank_charges?: ZohoBillingInvoicesBankCharges | null;
	exchange_rate?: ZohoBillingInvoicesExchangeRate | null;
}>;

/** Place where the goods/services are supplied to. (If not given, <code>place of contact</code> given for the contact will be taken) */
export type ZohoBillingInvoicesPlaceOfSupply = string;

/** Price of the item included in the invoice. */
export type ZohoBillingInvoicesPrice = string;

/** The precision value on the price */
export type ZohoBillingInvoicesPricePrecision = number;

/** The ID of the product included in the invoice. */
export type ZohoBillingInvoicesProductId = string;

/** Product type for UK Edition. */
export type ZohoBillingInvoicesProductType = string;

/** Unique ID of the projet associated to an invoice */
export type ZohoBillingInvoicesProjectId = string;

/** Name of the project. */
export type ZohoBillingInvoicesProjectName = string;

/** Quantity of the item included in the invoice. */
export type ZohoBillingInvoicesQuantity = number;

/** Reference number of the invoice for which payment is made. */
export type ZohoBillingInvoicesReferenceNumber = string;

/** The number of reminders sent */
export type ZohoBillingInvoicesRemindersSent = number;

export type ZohoBillingInvoicesRetrieveAnInvoiceResponse = {
	code?: number | null;
	message?: string | null;
	invoice?: {
		invoice_id?: ZohoBillingInvoicesInvoiceId | null;
		number?: ZohoBillingInvoicesNumber | null;
		status?: ZohoBillingInvoicesStatus | null;
		invoice_date?: ZohoBillingInvoicesInvoiceDate | null;
		due_date?: ZohoBillingInvoicesDueDate | null;
		payment_expected_date?: ZohoBillingInvoicesPaymentExpectedDate | null;
		ach_payment_initiated?: ZohoBillingInvoicesAchPaymentInitiated | null;
		transaction_type?: ZohoBillingInvoicesTransactionType | null;
		customer_id?: ZohoBillingInvoicesCustomerId | null;
		customer_name?: ZohoBillingInvoicesCustomerName | null;
		email?: ZohoBillingInvoicesEmail | null;
		/** The list of items which are all included in the invoice. Each item object will have <code>item_id</code>, <code>name</code>, <code>code</code>, <code>price</code>, <code>quantity</code> and <code>item_total</code>. description: Small description about the Invoice item. example: "Charges for this… */
		invoice_items?: Array<{
			item_id?: ZohoBillingInvoicesItemId | null;
			product_id?: ZohoBillingInvoicesProductId | null;
			name?: ZohoBillingInvoicesName | null;
			/** Small description about the Invoice item. */
			description?: ZohoBillingJsonValue | null;
			code?: ZohoBillingInvoicesCode | null;
			tags?: ZohoBillingInvoicesTags | null;
			item_custom_fields?: ZohoBillingInvoicesItemCustomFields | null;
			price?: ZohoBillingInvoicesPrice | null;
			quantity?: ZohoBillingInvoicesQuantity | null;
			discount_amount?: ZohoBillingInvoicesDiscountAmount | null;
			item_total?: ZohoBillingInvoicesItemTotal | null;
			tax_id?: ZohoBillingInvoicesTaxId | null;
			tax_exemption_id?: ZohoBillingInvoicesTaxExemptionId | null;
			tax_exemption_code?: ZohoBillingInvoicesTaxExemptionCode | null;
		}> | null;
		/** The array of objects which contains the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> are applied to the invoice total. */
		coupons?: Array<{
			coupon_code?: ZohoBillingInvoicesCouponCode | null;
			coupon_name?: ZohoBillingInvoicesCouponName | null;
			discount_amount?: ZohoBillingInvoicesDiscountAmount | null;
		}> | null;
		credits?: Array<{
			creditnote_id?: ZohoBillingInvoicesCreditnoteId | null;
			creditnotes_number?: ZohoBillingInvoicesCreditnotesNumber | null;
			credited_date?: ZohoBillingInvoicesCreditedDate | null;
			credited_amount?: ZohoBillingInvoicesCreditedAmount | null;
		}> | null;
		total?: ZohoBillingInvoicesTotal | null;
		payment_made?: ZohoBillingInvoicesPaymentMade | null;
		balance?: ZohoBillingInvoicesBalance | null;
		credits_applied?: ZohoBillingInvoicesCreditsApplied | null;
		write_off_amount?: ZohoBillingInvoicesWriteOffAmount | null;
		/** List of payment objects. Each object will contain <code>payment_id</code>, <code>payment_mode</code>, <code>invoice_payment_id</code>, <code>gateway_transaction_id</code>, <code>description</code>, <code>date</code>, <code>reference_number</code>, <code>amount</code> and <code>bank_charges</code>. */
		payments?: Array<{
			payment_id?: ZohoBillingInvoicesPaymentId | null;
			payment_mode?: ZohoBillingInvoicesPaymentMode | null;
			invoice_payment_id?: ZohoBillingInvoicesInvoicePaymentId | null;
			amount_refunded?: ZohoBillingInvoicesAmountRefunded | null;
			gateway_transaction_id?: ZohoBillingInvoicesGatewayTransactionId | null;
			description?: ZohoBillingInvoicesDescription | null;
			date?: ZohoBillingInvoicesDate | null;
			reference_number?: ZohoBillingInvoicesReferenceNumber | null;
			amount?: ZohoBillingInvoicesAmount | null;
			bank_charges?: ZohoBillingInvoicesBankCharges | null;
			exchange_rate?: ZohoBillingInvoicesExchangeRate | null;
			/** If the payment mode is <code>achpayment</code>, autotransaction information will be displayed in the autotransaction object. It contains <code>autotransaction_id</code>, <code>payment_gateway</code>, <code>gateway_transaction_id</code>, <code>account_id</code>. */
			autotransaction?: {
				autotransaction_id?: ZohoBillingInvoicesAutotransactionId | null;
				payment_gateway?: ZohoBillingInvoicesPaymentGateway | null;
				gateway_transaction_id?: ZohoBillingInvoicesGatewayTransactionId | null;
				gateway_error_message?: ZohoBillingInvoicesGatewayErrorMessage | null;
				account_id?: ZohoBillingInvoicesAccountId | null;
			} | null;
		}> | null;
		currency_code?: ZohoBillingInvoicesCurrencyCode | null;
		currency_symbol?: ZohoBillingInvoicesCurrencySymbol | null;
		created_time?: ZohoBillingInvoicesCreatedTime | null;
		updated_time?: ZohoBillingInvoicesUpdatedTime | null;
		salesperson_id?: ZohoBillingInvoicesSalespersonId | null;
		salesperson_name?: ZohoBillingInvoicesSalespersonName | null;
		invoice_url?: ZohoBillingInvoicesInvoiceUrl | null;
		/** Customer's billing address object. It contains <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code> and <code>country</code>. */
		billing_address?: {
			city?: ZohoBillingInvoicesCity | null;
			state?: ZohoBillingInvoicesState | null;
			zip?: ZohoBillingInvoicesZip | null;
			country?: ZohoBillingInvoicesCountry | null;
			fax?: ZohoBillingInvoicesFax | null;
		} | null;
		shipping_address?: ZohoBillingInvoicesShippingAddress | null;
		shipping_gst_no?: ZohoBillingInvoicesShippingGstNo | null;
		shipping_trader_name?: ZohoBillingInvoicesShippingTraderName | null;
		shipping_legal_name?: ZohoBillingInvoicesShippingLegalName | null;
		/** Lists the comments added by the system or by user. */
		comments?: Array<{
			comment_id?: ZohoBillingInvoicesCommentId | null;
			/** Small description about the comment. */
			description?: ZohoBillingJsonValue | null;
			commented_by_id?: ZohoBillingInvoicesCommentedById | null;
			commented_by?: ZohoBillingInvoicesCommentedBy | null;
			comment_type?: ZohoBillingInvoicesCommentType | null;
			/** Date on which the comment was created. */
			date?: ZohoBillingJsonValue | null;
			time?: ZohoBillingInvoicesTime | null;
			operation_type?: ZohoBillingInvoicesOperationType | null;
			transaction_id?: ZohoBillingInvoicesTransactionId | null;
			/** Small description about the type of transaction. */
			transaction_type?: ZohoBillingJsonValue | null;
		}> | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingInvoicesIndex | null;
			label?: ZohoBillingInvoicesLabel | null;
			value?: ZohoBillingInvoicesValue | null;
			data_type?: ZohoBillingInvoicesDataType | null;
		}> | null;
		can_send_in_mail?: ZohoBillingInvoicesCanSendInMail | null;
		/** List of files attached to a particular customer. */
		documents?: Array<{
			file_name?: ZohoBillingInvoicesFileName | null;
			file_type?: ZohoBillingInvoicesFileType | null;
			file_size?: ZohoBillingInvoicesFileSize | null;
			file_size_formatted?: ZohoBillingInvoicesFileSizeFormatted | null;
			document_id?: ZohoBillingInvoicesDocumentId | null;
			attachment_order?: ZohoBillingInvoicesAttachmentOrder | null;
		}> | null;
	} | null;
};

/** Unique Id to denote the sales person. */
export type ZohoBillingInvoicesSalespersonId = string;

/** Name of the sales person associated with the invoice for offline payments. */
export type ZohoBillingInvoicesSalespersonName = string;

/** Add SAT Item Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingInvoicesSatItemKeyCode = string;

/** Customer's shipping address object. It contains <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code> and <code>country</code>. */
export type ZohoBillingInvoicesShippingAddress = {
	/** Name of the street of the customer's shipping address. */
	street?: string | null;
	/** Name of the city of the customer's shipping address. */
	city?: string | null;
	/** Name of the state of the customer's shipping address. */
	state?: string | null;
	/** Zip code of the customer's shipping address. */
	zip?: string | null;
	/** Country code of the customer's shipping address. */
	country?: string | null;
	/** Zip code of the customer's shipping address. */
	fax?: string | null;
};

/** Shipping charges applied to the invoice. <code>Maximum length [100]</code> */
export type ZohoBillingInvoicesShippingCharge = string;

/** GSTIN of the shipping party, when it differs from the billed customer. Used for e-Way Bill and e-Invoice compliance. Max-length [15]. */
export type ZohoBillingInvoicesShippingGstNo = string;

/** Legal name of the shipping party, when it differs from the billed customer. Used for e-Invoice compliance. Max-length [100]. */
export type ZohoBillingInvoicesShippingLegalName = string;

/** Trade name of the shipping party, when it differs from the billed customer. Used for e-Way Bill and e-Invoice compliance. Max-length [100]. */
export type ZohoBillingInvoicesShippingTraderName = string;

/** Name of the state of the customer's billing address. */
export type ZohoBillingInvoicesState = string;

/** Status of the invoice. It can be <code>paid</code>, <code>sent</code>, <code>overdue</code>, <code>partially_paid</code> or <code>void</code>. */
export type ZohoBillingInvoicesStatus = string;

/** The sub total of the all items */
export type ZohoBillingInvoicesSubTotal = number;

/** ID of the Tag */
export type ZohoBillingInvoicesTagId = string;

/** Id of the Tag Option */
export type ZohoBillingInvoicesTagOptionId = string;

export type ZohoBillingInvoicesTags = Array<{
	tag_id?: ZohoBillingInvoicesTagId | null;
	tag_option_id?: ZohoBillingInvoicesTagOptionId | null;
}>;

/** The amount of the tax levied */
export type ZohoBillingInvoicesTaxAmount = number;

/** The tax amount which has been withheld */
export type ZohoBillingInvoicesTaxAmountWithheld = number;

/** Unique code to denote the tax exemption. */
export type ZohoBillingInvoicesTaxExemptionCode = string;

/** Unique Tax Exemption ID if you dont want to associate a tax to the plan. */
export type ZohoBillingInvoicesTaxExemptionId = string;

/** Tax ID to which you would like to associate with this plan. */
export type ZohoBillingInvoicesTaxId = string;

/** The name of the tax */
export type ZohoBillingInvoicesTaxName = string;

/** The percentage of tax levied */
export type ZohoBillingInvoicesTaxPercentage = number;

/** The total amount of the tax levied */
export type ZohoBillingInvoicesTaxTotal = number;

/** VAT treatment for the Estimate.Allowed Values:</br><code>home_country_mexico</code>,<code>border_region_mexico</code>,<code>non_mexico</code> supported only for <b>MX</b>. */
export type ZohoBillingInvoicesTaxTreatment = string;

/** The type of the tax */
export type ZohoBillingInvoicesTaxType = string;

/** List of the taxes levied */
export type ZohoBillingInvoicesTaxes = Array<{
	tax_name?: ZohoBillingInvoicesTaxName | null;
	tax_amount?: ZohoBillingInvoicesTaxAmount | null;
}>;

/** ID of the TDS tax. */
export type ZohoBillingInvoicesTdsTaxId = string;

/** ID of the pdf template associated with the invoice. */
export type ZohoBillingInvoicesTemplateId = string;

/** Name of the invoice template used */
export type ZohoBillingInvoicesTemplateName = string;

/** The terms added below expressing gratitude or for conveying some information. */
export type ZohoBillingInvoicesTerms = string;

/** Denotes the time at which the comment was created. */
export type ZohoBillingInvoicesTime = string;

/** Unique ID's of all the time entries associated to the linked project */
export type ZohoBillingInvoicesTimeEntryIds = Array<string>;

/** Total amount to be paid for the invoice. This would be the sum of individual costs of all items involved in the invoice. Total is determined only after customer credits (if any) are applied. */
export type ZohoBillingInvoicesTotal = number;

/** Unique which denotes the type of transaction. */
export type ZohoBillingInvoicesTransactionId = string;

/** Type of the transaction made. */
export type ZohoBillingInvoicesTransactionType = string;

/** Unit of the line item e.g. kgs, Nos. <code>Maximum length [100]</code> */
export type ZohoBillingInvoicesUnit = string;

/** Add SAT Unit Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingInvoicesUnitkeyCode = string;

export type ZohoBillingInvoicesUpdateAddressResponse = {
	code?: number | null;
	message?: string | null;
	invoice_address?: {
		/** Customer's billing address object. It contains <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code> and <code>country</code>. */
		billing_address?: {
			city?: ZohoBillingInvoicesCity | null;
			state?: ZohoBillingInvoicesState | null;
			zip?: ZohoBillingInvoicesZip | null;
			country?: ZohoBillingInvoicesCountry | null;
			fax?: ZohoBillingInvoicesFax | null;
		} | null;
		shipping_address?: ZohoBillingInvoicesShippingAddress | null;
	} | null;
};

export type ZohoBillingInvoicesUpdateAnInvoiceCustomfieldResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingInvoicesUpdateAnInvoiceResponse = {
	code?: number | null;
	message?: string | null;
	invoice?: {
		invoice_id?: ZohoBillingInvoicesInvoiceId | null;
		ach_payment_initiated?: ZohoBillingInvoicesAchPaymentInitiated | null;
		invoice_number?: ZohoBillingInvoicesInvoiceNumber | null;
		date?: ZohoBillingInvoicesDate | null;
		status?: ZohoBillingInvoicesStatus | null;
		is_pre_gst?: ZohoBillingInvoicesIsPreGst | null;
		place_of_supply?: ZohoBillingInvoicesPlaceOfSupply | null;
		gst_no?: ZohoBillingInvoicesGstNo | null;
		shipping_gst_no?: ZohoBillingInvoicesShippingGstNo | null;
		shipping_trader_name?: ZohoBillingInvoicesShippingTraderName | null;
		shipping_legal_name?: ZohoBillingInvoicesShippingLegalName | null;
		gst_treatment?: ZohoBillingInvoicesGstTreatment | null;
		tax_treatment?: ZohoBillingInvoicesTaxTreatment | null;
		cfdi_usage?: ZohoBillingInvoicesCfdiUsage | null;
		vat_treatment?: ZohoBillingInvoicesVatTreatment | null;
		vat_reg_no?: ZohoBillingInvoicesVatRegNo | null;
		payment_terms?: ZohoBillingInvoicesPaymentTerms | null;
		payment_terms_label?: ZohoBillingInvoicesPaymentTermsLabel | null;
		due_date?: ZohoBillingInvoicesDueDate | null;
		payment_expected_date?: ZohoBillingInvoicesPaymentExpectedDate | null;
		last_payment_date?: ZohoBillingInvoicesLastPaymentDate | null;
		reference_number?: ZohoBillingInvoicesReferenceNumber | null;
		customer_id?: ZohoBillingInvoicesCustomerId | null;
		customer_name?: ZohoBillingInvoicesCustomerName | null;
		contact_persons?: ZohoBillingInvoicesContactPersons | null;
		currency_id?: ZohoBillingInvoicesCurrencyId | null;
		currency_code?: ZohoBillingInvoicesCurrencyCode | null;
		exchange_rate?: ZohoBillingInvoicesExchangeRate | null;
		discount?: ZohoBillingInvoicesDiscount | null;
		is_discount_before_tax?: ZohoBillingInvoicesIsDiscountBeforeTax | null;
		discount_type?: ZohoBillingInvoicesDiscountType | null;
		is_inclusive_tax?: ZohoBillingInvoicesIsInclusiveTax | null;
		is_viewed_by_client?: ZohoBillingInvoicesIsViewedByClient | null;
		has_attachment?: ZohoBillingInvoicesHasAttachment | null;
		client_viewed_time?: ZohoBillingInvoicesClientViewedTime | null;
		/** Items listed in invoice */
		invoice_items?: Array<{
			item_id?: ZohoBillingInvoicesLineItemId | null;
			product_id?: ZohoBillingInvoicesItemId | null;
			project_id?: ZohoBillingInvoicesProjectId | null;
			project_name?: ZohoBillingInvoicesProjectName | null;
			item_type?: ZohoBillingInvoicesItemType | null;
			product_type?: ZohoBillingInvoicesProductType | null;
			time_entry_ids?: ZohoBillingInvoicesTimeEntryIds | null;
			expense_id?: ZohoBillingInvoicesExpenseId | null;
			expense_receipt_name?: ZohoBillingInvoicesExpenseReceiptName | null;
			name?: ZohoBillingInvoicesName | null;
			description?: ZohoBillingInvoicesDescription | null;
			item_order?: ZohoBillingInvoicesItemOrder | null;
			bcy_rate?: ZohoBillingInvoicesBcyRate | null;
			price?: ZohoBillingInvoicesPrice | null;
			quantity?: ZohoBillingInvoicesQuantity | null;
			unit?: ZohoBillingInvoicesUnit | null;
			discount_amount?: ZohoBillingInvoicesDiscountAmount | null;
			discount?: ZohoBillingInvoicesDiscount | null;
			tax_id?: ZohoBillingInvoicesTaxId | null;
			tds_tax_id?: ZohoBillingInvoicesTdsTaxId | null;
			tax_name?: ZohoBillingInvoicesTaxName | null;
			tax_type?: ZohoBillingInvoicesTaxType | null;
			tax_percentage?: ZohoBillingInvoicesTaxPercentage | null;
			item_total?: ZohoBillingInvoicesItemTotal | null;
			sat_item_key_code?: ZohoBillingInvoicesSatItemKeyCode | null;
			unitkey_code?: ZohoBillingInvoicesUnitkeyCode | null;
		}> | null;
		shipping_charge?: ZohoBillingInvoicesShippingCharge | null;
		adjustment?: ZohoBillingInvoicesAdjustment | null;
		adjustment_description?: ZohoBillingInvoicesAdjustmentDescription | null;
		sub_total?: ZohoBillingInvoicesSubTotal | null;
		tax_total?: ZohoBillingInvoicesTaxTotal | null;
		total?: ZohoBillingInvoicesTotal | null;
		taxes?: ZohoBillingInvoicesTaxes | null;
		payment_reminder_enabled?: ZohoBillingInvoicesPaymentReminderEnabled | null;
		payment_made?: ZohoBillingInvoicesPaymentMade | null;
		credits_applied?: ZohoBillingInvoicesCreditsApplied | null;
		tax_amount_withheld?: ZohoBillingInvoicesTaxAmountWithheld | null;
		balance?: ZohoBillingInvoicesBalance | null;
		write_off_amount?: ZohoBillingInvoicesWriteOffAmount | null;
		allow_partial_payments?: ZohoBillingInvoicesAllowPartialPayments | null;
		price_precision?: ZohoBillingInvoicesPricePrecision | null;
		payment_options?: ZohoBillingInvoicesPaymentOptions | null;
		is_emailed?: ZohoBillingInvoicesIsEmailed | null;
		reminders_sent?: ZohoBillingInvoicesRemindersSent | null;
		last_reminder_sent_date?: ZohoBillingInvoicesLastReminderSentDate | null;
		billing_address?: ZohoBillingInvoicesBillingAddress | null;
		shipping_address?: ZohoBillingInvoicesShippingAddress | null;
		notes?: ZohoBillingInvoicesNotes | null;
		terms?: ZohoBillingInvoicesTerms | null;
		custom_fields?: ZohoBillingInvoicesCustomFields | null;
		template_id?: ZohoBillingInvoicesTemplateId | null;
		template_name?: ZohoBillingInvoicesTemplateName | null;
		created_time?: ZohoBillingInvoicesCreatedTime | null;
		last_modified_time?: ZohoBillingInvoicesLastModifiedTime | null;
		attachment_name?: ZohoBillingInvoicesAttachmentName | null;
		can_send_in_mail?: ZohoBillingInvoicesCanSendInMail | null;
		salesperson_id?: ZohoBillingInvoicesSalespersonId | null;
		salesperson_name?: ZohoBillingInvoicesSalespersonName | null;
		invoice_url?: ZohoBillingInvoicesInvoiceUrl | null;
	} | null;
};

/** Time when the invoice details were last updated. */
export type ZohoBillingInvoicesUpdatedTime = string;

/** Value of the Custom Field */
export type ZohoBillingInvoicesValue = string;

/** Enter VAT registration number. */
export type ZohoBillingInvoicesVatRegNo = string;

/** (Optional) VAT treatment for the invoices. VAT treatment denotes the location of the customer, if the customer resides in UK then the VAT treatment is <code>uk</code>. If the customer is in an EU country & VAT registered, you are resides in Northen Ireland and selling Goods then his VAT… */
export type ZohoBillingInvoicesVatTreatment = string;

export type ZohoBillingInvoicesVoidAnInvoiceResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingInvoicesWriteOffResponse = {
	code?: number | null;
	message?: string | null;
};

/** The unpaid amount of an invoice that is written off. */
export type ZohoBillingInvoicesWriteOffAmount = number;

/** Zip code of the customer's billing address. */
export type ZohoBillingInvoicesZip = string;

export type ZohoBillingItemsBulkFetchItemDetailsResponse = {
	code?: number | null;
	message?: string | null;
	items?: Array<{
		item_id?: ZohoBillingItemsItemId | null;
		name?: ZohoBillingItemsName | null;
		status?: ZohoBillingItemsStatus | null;
		description?: ZohoBillingItemsDescription | null;
		rate?: ZohoBillingItemsRate | null;
		unit?: ZohoBillingItemsUnit | null;
		tax_id?: ZohoBillingItemsTaxId | null;
		tax_name?: ZohoBillingItemsTaxName | null;
		tax_percentage?: ZohoBillingItemsTaxPercentage | null;
		tax_type?: ZohoBillingItemsTaxType | null;
		sku?: ZohoBillingItemsSku | null;
		product_type?: ZohoBillingItemsProductType | null;
		custom_fields?: ZohoBillingItemsCustomFields | null;
	}> | null;
};

export type ZohoBillingItemsCreateAnItemResponse = {
	code?: number | null;
	message?: string | null;
	item?: ZohoBillingItemsItemResponse | null;
};

/** Custom fields for an item. */
export type ZohoBillingItemsCustomFields = Array<{
	customfield_id?: ZohoBillingItemsCustomfieldId | null;
	value?: ZohoBillingItemsValue | null;
}>;

/** Unique identifier of the custom field */
export type ZohoBillingItemsCustomfieldId = string;

export type ZohoBillingItemsDeleteAnItemResponse = {
	code?: number | null;
	message?: string | null;
};

/** Description for the item. <code>Maximum characters to be used for describing the item [2000]</code> */
export type ZohoBillingItemsDescription = string;

/** HSN Code */
export type ZohoBillingItemsHsnOrSac = string;

export type ZohoBillingItemsItemResponse = {
	item_id?: ZohoBillingItemsItemId | null;
	name?: ZohoBillingItemsName | null;
	status?: ZohoBillingItemsStatus | null;
	description?: ZohoBillingItemsDescription | null;
	rate?: ZohoBillingItemsRate | null;
	unit?: ZohoBillingItemsUnit | null;
	tax_id?: ZohoBillingItemsTaxId | null;
	tax_name?: ZohoBillingItemsTaxName | null;
	tax_percentage?: ZohoBillingItemsTaxPercentage | null;
	tax_type?: ZohoBillingItemsTaxType | null;
	sku?: ZohoBillingItemsSku | null;
	product_type?: ZohoBillingItemsProductType | null;
	hsn_or_sac?: ZohoBillingItemsHsnOrSac | null;
	sat_item_key_code?: ZohoBillingItemsSatItemKeyCode | null;
	unitkey_code?: ZohoBillingItemsUnitkeyCode | null;
	item_tax_preferences?: ZohoBillingItemsItemTaxPreferences | null;
	custom_fields?: ZohoBillingItemsCustomFields | null;
};

/** Unique ID generated by the server for an item. */
export type ZohoBillingItemsItemId = string;

/** Tax preferences for the item. */
export type ZohoBillingItemsItemTaxPreferences = Array<{
	tax_id?: ZohoBillingItemsTaxId | null;
	tax_specification?: ZohoBillingItemsTaxSpecification | null;
}>;

export type ZohoBillingItemsListItemsResponse = {
	code?: number | null;
	message?: string | null;
	items?: Array<{
		item_id?: ZohoBillingItemsItemId | null;
		name?: ZohoBillingItemsName | null;
		status?: ZohoBillingItemsStatus | null;
		description?: ZohoBillingItemsDescription | null;
		rate?: ZohoBillingItemsRate | null;
		unit?: ZohoBillingItemsUnit | null;
		tax_id?: ZohoBillingItemsTaxId | null;
		tax_name?: ZohoBillingItemsTaxName | null;
		tax_percentage?: ZohoBillingItemsTaxPercentage | null;
		tax_type?: ZohoBillingItemsTaxType | null;
		sku?: ZohoBillingItemsSku | null;
		product_type?: ZohoBillingItemsProductType | null;
		custom_fields?: ZohoBillingItemsCustomFields | null;
	}> | null;
};

export type ZohoBillingItemsMarkAsActiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingItemsMarkAsInactiveResponse = {
	code?: number | null;
	message?: string | null;
};

/** Name of the item. <code>Maximum length of the name [100]</code> */
export type ZohoBillingItemsName = string;

/** Specify the type of an item. It can be either <code> goods</code> or <code> service</code> */
export type ZohoBillingItemsProductType = string;

/** Per unit price of an item. */
export type ZohoBillingItemsRate = number;

export type ZohoBillingItemsRetrieveAnItemResponse = {
	code?: number | null;
	message?: string | null;
	item?: {
		item_id?: ZohoBillingItemsItemId | null;
		name?: ZohoBillingItemsName | null;
		status?: ZohoBillingItemsStatus | null;
		description?: ZohoBillingItemsDescription | null;
		rate?: ZohoBillingItemsRate | null;
		unit?: ZohoBillingItemsUnit | null;
		tax_id?: ZohoBillingItemsTaxId | null;
		tax_name?: ZohoBillingItemsTaxName | null;
		tax_percentage?: ZohoBillingItemsTaxPercentage | null;
		tax_type?: ZohoBillingItemsTaxType | null;
		sku?: ZohoBillingItemsSku | null;
		product_type?: ZohoBillingItemsProductType | null;
		hsn_or_sac?: ZohoBillingItemsHsnOrSac | null;
		sat_item_key_code?: ZohoBillingItemsSatItemKeyCode | null;
		unitkey_code?: ZohoBillingItemsUnitkeyCode | null;
		item_tax_preferences?: ZohoBillingItemsItemTaxPreferences | null;
		custom_fields?: ZohoBillingItemsCustomFields | null;
	} | null;
};

/** Add SAT Item Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingItemsSatItemKeyCode = string;

/** SKU or the Stock Keeping Unit value of an item, should be unique throughout the product */
export type ZohoBillingItemsSku = string;

/** Status of the item. It can be <code>active</code> or <code>inactive</code>. It tells whether the Item is available for transactions. */
export type ZohoBillingItemsStatus = string;

/** ID of the tax to be associated to the item. */
export type ZohoBillingItemsTaxId = string;

/** Name of te Tax Included */
export type ZohoBillingItemsTaxName = string;

/** Percent of the tax. */
export type ZohoBillingItemsTaxPercentage = string;

/** Set whether the tax type is intra/interstate */
export type ZohoBillingItemsTaxSpecification = string;

/** Type of the tax. */
export type ZohoBillingItemsTaxType = string;

/** Quantifying the amount of an item, using a measurement unit. */
export type ZohoBillingItemsUnit = string;

/** Add Unit Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingItemsUnitkeyCode = string;

export type ZohoBillingItemsUpdateAnItemResponse = {
	code?: number | null;
	message?: string | null;
	item?: {
		item_id?: ZohoBillingItemsItemId | null;
		name?: ZohoBillingItemsName | null;
		status?: ZohoBillingItemsStatus | null;
		description?: ZohoBillingItemsDescription | null;
		rate?: ZohoBillingItemsRate | null;
		unit?: ZohoBillingItemsUnit | null;
		tax_id?: ZohoBillingItemsTaxId | null;
		tax_name?: ZohoBillingItemsTaxName | null;
		tax_percentage?: ZohoBillingItemsTaxPercentage | null;
		tax_type?: ZohoBillingItemsTaxType | null;
		sku?: ZohoBillingItemsSku | null;
		product_type?: ZohoBillingItemsProductType | null;
		hsn_or_sac?: ZohoBillingItemsHsnOrSac | null;
		sat_item_key_code?: ZohoBillingItemsSatItemKeyCode | null;
		unitkey_code?: ZohoBillingItemsUnitkeyCode | null;
		item_tax_preferences?: ZohoBillingItemsItemTaxPreferences | null;
		custom_fields?: ZohoBillingItemsCustomFields | null;
	} | null;
};

/** Value of the Custom Field */
export type ZohoBillingItemsValue = string;

/** Date of creation of the account */
export type ZohoBillingOrganizationsAccountCreatedDate = string;

export type ZohoBillingOrganizationsAccountCreatedDateFormatted = string;

/** Billing address of the organisation */
export type ZohoBillingOrganizationsAddress = {
	street_address1?: ZohoBillingOrganizationsStreetAddress1 | null;
	street_address2?: ZohoBillingOrganizationsStreetAddress2 | null;
	city?: ZohoBillingOrganizationsCity | null;
	state?: ZohoBillingOrganizationsState | null;
	country?: ZohoBillingOrganizationsCountry | null;
	zip?: ZohoBillingOrganizationsZip | null;
};

/** City of the organisation */
export type ZohoBillingOrganizationsCity = string;

/** Label denoting company ID */
export type ZohoBillingOrganizationsCompanyIdLabel = string;

/** Value in the label "company ID" */
export type ZohoBillingOrganizationsCompanyIdValue = string;

/** Name of the contact person of the organisation */
export type ZohoBillingOrganizationsContactName = string;

/** Country of the Organisation */
export type ZohoBillingOrganizationsCountry = string;

export type ZohoBillingOrganizationsCreateAnOrganizationResponse = {
	code?: number | null;
	message?: string | null;
	organization?: ZohoBillingOrganizationsOrganizationResponse | null;
};

/** Code of the organisation's base currency */
export type ZohoBillingOrganizationsCurrencyCode = string;

/** Format of the organisation's currency */
export type ZohoBillingOrganizationsCurrencyFormat = string;

/** ID of the organisation curreency */
export type ZohoBillingOrganizationsCurrencyId = string;

/** Symbol used to denote currency of a country */
export type ZohoBillingOrganizationsCurrencySymbol = string;

/** Additional fields to describe an organisation */
export type ZohoBillingOrganizationsCustomFields = Array<{
	index?: ZohoBillingOrganizationsIndex | null;
	value?: ZohoBillingOrganizationsValue | null;
	label?: ZohoBillingOrganizationsLabel | null;
}>;

export type ZohoBillingOrganizationsDateFormat = string;

/** email ID of the contact person of the organisation */
export type ZohoBillingOrganizationsEmail = string;

/** FAX number of the organisation */
export type ZohoBillingOrganizationsFax = string;

/** Separator used to classify fields */
export type ZohoBillingOrganizationsFieldSeparator = string;

/** Starting month of teh financial year */
export type ZohoBillingOrganizationsFiscalYearStartMonth = number;

export type ZohoBillingOrganizationsGetAnOrganizationResponse = {
	code?: number | null;
	message?: string | null;
	/** List of Organisation - details */
	organization?: {
		organization_id?: ZohoBillingOrganizationsOrganizationId | null;
		name?: ZohoBillingOrganizationsName | null;
		is_default_org?: ZohoBillingOrganizationsIsDefaultOrg | null;
		account_created_date?: ZohoBillingOrganizationsAccountCreatedDate | null;
		time_zone?: ZohoBillingOrganizationsTimeZone | null;
		language_code?: ZohoBillingOrganizationsLanguageCode | null;
		date_format?: ZohoBillingOrganizationsDateFormat | null;
		field_separator?: ZohoBillingOrganizationsFieldSeparator | null;
		fiscal_year_start_month?: ZohoBillingOrganizationsFiscalYearStartMonth | null;
		contact_name?: ZohoBillingOrganizationsContactName | null;
		industry_type?: ZohoBillingOrganizationsIndustryType | null;
		industry_size?: ZohoBillingOrganizationsIndustrySize | null;
		company_id_label?: ZohoBillingOrganizationsCompanyIdLabel | null;
		company_id_value?: ZohoBillingOrganizationsCompanyIdValue | null;
		tax_id_label?: ZohoBillingOrganizationsTaxIdLabel | null;
		tax_id_value?: ZohoBillingOrganizationsTaxIdValue | null;
		currency_id?: ZohoBillingOrganizationsCurrencyId | null;
		currency_code?: ZohoBillingOrganizationsCurrencyCode | null;
		currency_symbol?: ZohoBillingOrganizationsCurrencySymbol | null;
		currency_format?: ZohoBillingOrganizationsCurrencyFormat | null;
		price_precision?: ZohoBillingOrganizationsPricePrecision | null;
		org_address?: ZohoBillingOrganizationsOrgAddress | null;
		remit_to_address?: ZohoBillingOrganizationsRemitToAddress | null;
		phone?: ZohoBillingOrganizationsPhone | null;
		fax?: ZohoBillingOrganizationsFax | null;
		website?: ZohoBillingOrganizationsWebsite | null;
		email?: ZohoBillingOrganizationsEmail | null;
		is_org_active?: ZohoBillingOrganizationsIsOrgActive | null;
		address?: ZohoBillingOrganizationsAddress | null;
		custom_fields?: ZohoBillingOrganizationsCustomFields | null;
	} | null;
};

/** Index used to list */
export type ZohoBillingOrganizationsIndex = number;

/** The size of the industry. The possibe values could be "small scale", "medium scale", "large scale" */
export type ZohoBillingOrganizationsIndustrySize = string;

/** Business type */
export type ZohoBillingOrganizationsIndustryType = string;

export type ZohoBillingOrganizationsIsDefaultOrg = boolean;

/** Boolean to check if logo of the organisation if available */
export type ZohoBillingOrganizationsIsLogoUploaded = string;

export type ZohoBillingOrganizationsIsOrgActive = boolean;

/** Label of each column */
export type ZohoBillingOrganizationsLabel = string;

/** Language for use */
export type ZohoBillingOrganizationsLanguageCode = string;

export type ZohoBillingOrganizationsListOrganizationsResponse = {
	code?: number | null;
	message?: string | null;
	organizations?: Array<{
		organization_id?: ZohoBillingOrganizationsOrganizationId | null;
		name?: ZohoBillingOrganizationsName | null;
		contact_name?: ZohoBillingOrganizationsContactName | null;
		email?: ZohoBillingOrganizationsEmail | null;
		is_default_org?: ZohoBillingOrganizationsIsDefaultOrg | null;
		plan_type?: ZohoBillingOrganizationsPlanType | null;
		tax_group_enabled?: ZohoBillingOrganizationsTaxGroupEnabled | null;
		zi_migration_status?: ZohoBillingOrganizationsZiMigrationStatus | null;
		plan_name?: ZohoBillingOrganizationsPlanName | null;
		plan_period?: ZohoBillingOrganizationsPlanPeriod | null;
		language_code?: ZohoBillingOrganizationsLanguageCode | null;
		fiscal_year_start_month?: ZohoBillingOrganizationsFiscalYearStartMonth | null;
		account_created_date?: ZohoBillingOrganizationsAccountCreatedDate | null;
		account_created_date_formatted?: ZohoBillingOrganizationsAccountCreatedDateFormatted | null;
		time_zone?: ZohoBillingOrganizationsTimeZone | null;
		is_org_active?: ZohoBillingOrganizationsIsOrgActive | null;
		currency_id?: ZohoBillingOrganizationsCurrencyId | null;
		currency_code?: ZohoBillingOrganizationsCurrencyCode | null;
		currency_symbol?: ZohoBillingOrganizationsCurrencySymbol | null;
		currency_format?: ZohoBillingOrganizationsCurrencyFormat | null;
		price_precision?: ZohoBillingOrganizationsPricePrecision | null;
	}> | null;
};

/** Name of the Organisation */
export type ZohoBillingOrganizationsName = string;

/** Billing address of the organisation */
export type ZohoBillingOrganizationsOrgAddress = string;

/** List of Organisation - details */
export type ZohoBillingOrganizationsOrganizationResponse = {
	organization_id?: ZohoBillingOrganizationsOrganizationId | null;
	name?: ZohoBillingOrganizationsName | null;
	is_logo_uploaded?: ZohoBillingOrganizationsIsLogoUploaded | null;
	is_default_org?: ZohoBillingOrganizationsIsDefaultOrg | null;
	user_role?: ZohoBillingOrganizationsUserRole | null;
	account_created_date?: ZohoBillingOrganizationsAccountCreatedDate | null;
	time_zone?: ZohoBillingOrganizationsTimeZone | null;
	language_code?: ZohoBillingOrganizationsLanguageCode | null;
	date_format?: ZohoBillingOrganizationsDateFormat | null;
	field_separator?: ZohoBillingOrganizationsFieldSeparator | null;
	fiscal_year_start_month?: ZohoBillingOrganizationsFiscalYearStartMonth | null;
	tax_group_enabled?: ZohoBillingOrganizationsTaxGroupEnabled | null;
	user_status?: ZohoBillingOrganizationsUserStatus | null;
	contact_name?: ZohoBillingOrganizationsContactName | null;
	industry_type?: ZohoBillingOrganizationsIndustryType | null;
	address?: ZohoBillingOrganizationsAddress | null;
};

/** ID of the organisation generated by the server */
export type ZohoBillingOrganizationsOrganizationId = string;

/** Contact number of the organisation */
export type ZohoBillingOrganizationsPhone = string;

/** Name of the subscribed plan */
export type ZohoBillingOrganizationsPlanName = string;

/** Duration/Cycle of the plan cycle */
export type ZohoBillingOrganizationsPlanPeriod = string;

/** Type of the plan subscribed */
export type ZohoBillingOrganizationsPlanType = number;

/** Precision of the number of places of decimal in price */
export type ZohoBillingOrganizationsPricePrecision = number;

/** Shipping address of the organisation */
export type ZohoBillingOrganizationsRemitToAddress = string;

/** State where the organisation is located */
export type ZohoBillingOrganizationsState = string;

/** Street name of the Billing address of the Organisation */
export type ZohoBillingOrganizationsStreetAddress1 = string;

/** Continyed billing address of the organisation */
export type ZohoBillingOrganizationsStreetAddress2 = string;

export type ZohoBillingOrganizationsTaxGroupEnabled = boolean;

/** Label in "Tax ID" field */
export type ZohoBillingOrganizationsTaxIdLabel = string;

/** Value in the tax ID field */
export type ZohoBillingOrganizationsTaxIdValue = string;

/** Time Zone of the Organisation's country */
export type ZohoBillingOrganizationsTimeZone = string;

export type ZohoBillingOrganizationsUpdateAnOrganizationResponse = {
	code?: number | null;
	message?: string | null;
	/** List of Organisation - details */
	organization?: {
		organization_id?: ZohoBillingOrganizationsOrganizationId | null;
		name?: ZohoBillingOrganizationsName | null;
		is_default_org?: ZohoBillingOrganizationsIsDefaultOrg | null;
		account_created_date?: ZohoBillingOrganizationsAccountCreatedDate | null;
		time_zone?: ZohoBillingOrganizationsTimeZone | null;
		language_code?: ZohoBillingOrganizationsLanguageCode | null;
		date_format?: ZohoBillingOrganizationsDateFormat | null;
		field_separator?: ZohoBillingOrganizationsFieldSeparator | null;
		fiscal_year_start_month?: ZohoBillingOrganizationsFiscalYearStartMonth | null;
		contact_name?: ZohoBillingOrganizationsContactName | null;
		industry_type?: ZohoBillingOrganizationsIndustryType | null;
		industry_size?: ZohoBillingOrganizationsIndustrySize | null;
		company_id_label?: ZohoBillingOrganizationsCompanyIdLabel | null;
		company_id_value?: ZohoBillingOrganizationsCompanyIdValue | null;
		tax_id_label?: ZohoBillingOrganizationsTaxIdLabel | null;
		tax_id_value?: ZohoBillingOrganizationsTaxIdValue | null;
		currency_id?: ZohoBillingOrganizationsCurrencyId | null;
		currency_code?: ZohoBillingOrganizationsCurrencyCode | null;
		currency_symbol?: ZohoBillingOrganizationsCurrencySymbol | null;
		currency_format?: ZohoBillingOrganizationsCurrencyFormat | null;
		price_precision?: ZohoBillingOrganizationsPricePrecision | null;
		org_address?: ZohoBillingOrganizationsOrgAddress | null;
		remit_to_address?: ZohoBillingOrganizationsRemitToAddress | null;
		phone?: ZohoBillingOrganizationsPhone | null;
		fax?: ZohoBillingOrganizationsFax | null;
		website?: ZohoBillingOrganizationsWebsite | null;
		email?: ZohoBillingOrganizationsEmail | null;
		is_org_active?: ZohoBillingOrganizationsIsOrgActive | null;
		address?: ZohoBillingOrganizationsAddress | null;
		custom_fields?: ZohoBillingOrganizationsCustomFields | null;
	} | null;
};

/** Role of the user(s). A user can be an admin or a non-admin user, accountant, staff member, special user ( this includes custom users) */
export type ZohoBillingOrganizationsUserRole = string;

/** Status of the user */
export type ZohoBillingOrganizationsUserStatus = string;

/** Value of the list */
export type ZohoBillingOrganizationsValue = string;

/** Organisation's website */
export type ZohoBillingOrganizationsWebsite = string;

export type ZohoBillingOrganizationsZiMigrationStatus = number;

/** ZIP/Postal code of the organisation's location */
export type ZohoBillingOrganizationsZip = string;

export type ZohoBillingPaymentLinksCancelAnPaymentLinkResponse = {
	code?: number | null;
	message?: string | null;
};

/** Registered name of the company the customer represents. */
export type ZohoBillingPaymentLinksCompanyName = string;

/** User who created the payment link */
export type ZohoBillingPaymentLinksCreatedBy = string;

/** Created Time of the payment link */
export type ZohoBillingPaymentLinksCreatedTime = string;

/** Additional fields for the Payment links. */
export type ZohoBillingPaymentLinksCustomFields = Array<{
	label?: ZohoBillingPaymentLinksLabel | null;
	value?: ZohoBillingPaymentLinksValue | null;
}>;

/** Email address of the customer */
export type ZohoBillingPaymentLinksCustomerEmail = string;

/** Unique identifier for the customer */
export type ZohoBillingPaymentLinksCustomerId = string;

/** Name of the customer */
export type ZohoBillingPaymentLinksCustomerName = string;

export type ZohoBillingPaymentLinksDeleteAnPaymentLinkResponse = {
	code?: number | null;
	message?: string | null;
};

/** Description of the payment link */
export type ZohoBillingPaymentLinksDescription = string;

/** Exchange rate of the currency. */
export type ZohoBillingPaymentLinksExchangeRate = number;

/** Expiry time of the payment link */
export type ZohoBillingPaymentLinksExpiryTime = string;

/** Specifies whether payment link is viewed by customer */
export type ZohoBillingPaymentLinksIsViewedByClient = boolean;

/** Label of the Custom Field */
export type ZohoBillingPaymentLinksLabel = string;

export type ZohoBillingPaymentLinksListAllPaymentlinksResponse = {
	code?: number | null;
	message?: string | null;
	payment_links?: Array<ZohoBillingPaymentLinksPaymentlinkListResponse> | null;
};

/** Amount to be paid */
export type ZohoBillingPaymentLinksPaymentAmount = string;

/** Unique ID of the payment link */
export type ZohoBillingPaymentLinksPaymentLinkId = string;

/** Unique number for the payment link */
export type ZohoBillingPaymentLinksPaymentLinkNumber = string;

export type ZohoBillingPaymentLinksPaymentlinkListResponse = {
	payment_link_id?: ZohoBillingPaymentLinksPaymentLinkId | null;
	expiry_time?: ZohoBillingPaymentLinksExpiryTime | null;
	payment_amount?: ZohoBillingPaymentLinksPaymentAmount | null;
	description?: ZohoBillingPaymentLinksDescription | null;
	url?: ZohoBillingPaymentLinksUrl | null;
	customer_name?: ZohoBillingPaymentLinksCustomerName | null;
	customer_id?: ZohoBillingPaymentLinksCustomerId | null;
	company_name?: ZohoBillingPaymentLinksCompanyName | null;
	status?: ZohoBillingPaymentLinksStatus | null;
	payment_link_number?: ZohoBillingPaymentLinksPaymentLinkNumber | null;
	created_time?: ZohoBillingPaymentLinksCreatedTime | null;
	is_viewed_by_client?: ZohoBillingPaymentLinksIsViewedByClient | null;
};

export type ZohoBillingPaymentLinksPaymentlinkResponse = {
	payment_link_id?: ZohoBillingPaymentLinksPaymentLinkId | null;
	expiry_time?: ZohoBillingPaymentLinksExpiryTime | null;
	payment_amount?: ZohoBillingPaymentLinksPaymentAmount | null;
	description?: ZohoBillingPaymentLinksDescription | null;
	url?: ZohoBillingPaymentLinksUrl | null;
	exchange_rate?: ZohoBillingPaymentLinksExchangeRate | null;
	customer_name?: ZohoBillingPaymentLinksCustomerName | null;
	customer_email?: ZohoBillingPaymentLinksCustomerEmail | null;
	customer_id?: ZohoBillingPaymentLinksCustomerId | null;
	company_name?: ZohoBillingPaymentLinksCompanyName | null;
	status?: ZohoBillingPaymentLinksStatus | null;
	payment_link_number?: ZohoBillingPaymentLinksPaymentLinkNumber | null;
	created_time?: ZohoBillingPaymentLinksCreatedTime | null;
	created_by?: ZohoBillingPaymentLinksCreatedBy | null;
	is_viewed_by_client?: ZohoBillingPaymentLinksIsViewedByClient | null;
	custom_fields?: ZohoBillingPaymentLinksCustomFields | null;
};

/** status of the payment link */
export type ZohoBillingPaymentLinksStatus = string;

/** Generated link through which customer will be making the payment. */
export type ZohoBillingPaymentLinksUrl = string;

/** Value of the Custom Field */
export type ZohoBillingPaymentLinksValue = string;

/** Amount paid in the respective payment. */
export type ZohoBillingPaymentsAmount = number;

/** Amount paid for the invoice. */
export type ZohoBillingPaymentsAmountApplied = number;

/** Amount that is refund. Refunds are applicable only for payments whose payment_mode is <code>autotransaction</code>. Refunds would be made to the respective card provided by the customer. */
export type ZohoBillingPaymentsAmountRefunded = number;

/** Auto-transaction ID generated for the payment made. */
export type ZohoBillingPaymentsAutotransactionId = string;

/** Unpaid amount of the invoice. */
export type ZohoBillingPaymentsBalanceAmount = number;

/** Denotes any additional bank charges. */
export type ZohoBillingPaymentsBankCharges = number;

/** Card ID of the card associated with the transaction. */
export type ZohoBillingPaymentsCardId = string;

export type ZohoBillingPaymentsCreateAPaymentResponse = {
	code?: number | null;
	message?: string | null;
	payment?: ZohoBillingPaymentsPaymentResponse | null;
};

/** Currency code in which the payment is made. */
export type ZohoBillingPaymentsCurrencyCode = string;

/** Customer's currency symbol. */
export type ZohoBillingPaymentsCurrencySymbol = string;

/** Customer ID of the customer involved in the payment. */
export type ZohoBillingPaymentsCustomerId = string;

/** Name of the customer to whom the invoice is raised. */
export type ZohoBillingPaymentsCustomerName = string;

/** Data type of the custom field. */
export type ZohoBillingPaymentsDataType = string;

/** Date on which payment is made. */
export type ZohoBillingPaymentsDate = string;

export type ZohoBillingPaymentsDeleteAPaymentResponse = {
	code?: number | null;
	message?: string | null;
};

/** Description about the payment. */
export type ZohoBillingPaymentsDescription = string;

/** Email address of the customer involved in the payment. */
export type ZohoBillingPaymentsEmail = string;

/** Expiry month of the card. */
export type ZohoBillingPaymentsExpiryMonth = number;

/** Expiry year of the card. */
export type ZohoBillingPaymentsExpiryYear = number;

/** Gateway error message for a failed transaction. */
export type ZohoBillingPaymentsGatewayErrorMessage = string;

/** Transaction ID provided by the gateway for the transaction. */
export type ZohoBillingPaymentsGatewayTransactionId = string;

/** Index of the custom field. It can hold any value from 1 to 10. */
export type ZohoBillingPaymentsIndex = number;

/** Total amount raised for the invoice. */
export type ZohoBillingPaymentsInvoiceAmount = number;

/** Invoice ID of the required invoice. */
export type ZohoBillingPaymentsInvoiceId = string;

/** Unique ID (starts with INV) of an invoice. */
export type ZohoBillingPaymentsInvoiceNumber = string;

/** Label of the custom field. */
export type ZohoBillingPaymentsLabel = string;

/** Last four digits of the card. */
export type ZohoBillingPaymentsLastFourDigits = number;

export type ZohoBillingPaymentsListAllPaymentsResponse = {
	code?: number | null;
	message?: string | null;
	payments?: Array<ZohoBillingPaymentsPaymentsListResponse> | null;
};

/** Mode through which payment is made. This can be <code>check</code>, <code>cash</code>, <code>creditcard</code>, <code>banktransfer</code>, <code>bankremittance</code>, <code>autotransaction</code> or <code>others</code>. */
export type ZohoBillingPaymentsMode = string;

export type ZohoBillingPaymentsPaymentResponse = {
	payment_id?: ZohoBillingPaymentsPaymentId | null;
	payment_mode?: ZohoBillingPaymentsPaymentMode | null;
	amount?: ZohoBillingPaymentsAmount | null;
	amount_refunded?: ZohoBillingPaymentsAmountRefunded | null;
	bank_charges?: ZohoBillingPaymentsBankCharges | null;
	date?: ZohoBillingPaymentsDate | null;
	status?: ZohoBillingPaymentsStatus | null;
	reference_number?: ZohoBillingPaymentsReferenceNumber | null;
	description?: ZohoBillingPaymentsDescription | null;
	customer_id?: ZohoBillingPaymentsCustomerId | null;
	customer_name?: ZohoBillingPaymentsCustomerName | null;
	email?: ZohoBillingPaymentsEmail | null;
	/** If the payment mode is <code>autotransaction</code>, autotransaction information will be displayed in the autotransaction object. It contains <code>autotransaction_id</code>, <code>payment_gateway</code>, <code>gateway_transaction_id</code>, <code>card_id</code>, <code>last_four_digits</code>,… */
	autotransaction?: {
		autotransaction_id?: ZohoBillingPaymentsAutotransactionId | null;
		payment_gateway?: ZohoBillingPaymentsPaymentGateway | null;
		gateway_transaction_id?: ZohoBillingPaymentsGatewayTransactionId | null;
		gateway_error_message?: ZohoBillingPaymentsGatewayErrorMessage | null;
		card_id?: ZohoBillingPaymentsCardId | null;
		last_four_digits?: ZohoBillingPaymentsLastFourDigits | null;
		expiry_month?: ZohoBillingPaymentsExpiryMonth | null;
		expiry_year?: ZohoBillingPaymentsExpiryYear | null;
	} | null;
	/** List of invoices associated with the payment. Each invoice object contains <code>invoice_id</code>, <code>invoice_number</code>, <code>date</code>, <code>invoice_amount</code>, <code>amount_applied</code> and <code>balance_amount</code>. */
	invoices?: Array<{
		invoice_id?: ZohoBillingPaymentsInvoiceId | null;
		invoice_number?: ZohoBillingPaymentsInvoiceNumber | null;
		/** Date on which the invoice was raised. */
		date?: ZohoBillingJsonValue | null;
		invoice_amount?: ZohoBillingPaymentsInvoiceAmount | null;
		amount_applied?: ZohoBillingPaymentsAmountApplied | null;
		balance_amount?: ZohoBillingPaymentsBalanceAmount | null;
	}> | null;
	currency_code?: ZohoBillingPaymentsCurrencyCode | null;
	currency_symbol?: ZohoBillingPaymentsCurrencySymbol | null;
	/** Additional fields for the payments. */
	custom_fields?: Array<{
		index?: ZohoBillingPaymentsIndex | null;
		value?: ZohoBillingPaymentsValue | null;
		label?: ZohoBillingPaymentsLabel | null;
		data_type?: ZohoBillingPaymentsDataType | null;
	}> | null;
};

/** Name of the payment gateway associated with payment. */
export type ZohoBillingPaymentsPaymentGateway = string;

/** Unique ID of the payment generated by the server. */
export type ZohoBillingPaymentsPaymentId = string;

/** Mode through which payment is made. This can be <code>check</code>, <code>cash</code>, <code>creditcard</code>, <code>banktransfer</code>, <code>bankremittance</code>, <code>autotransaction</code> or <code>others</code>. */
export type ZohoBillingPaymentsPaymentMode = string;

export type ZohoBillingPaymentsPaymentsListResponse = {
	payment_id?: ZohoBillingPaymentsPaymentId | null;
	invoice_number?: ZohoBillingPaymentsInvoiceNumber | null;
	reference_number?: ZohoBillingPaymentsReferenceNumber | null;
	date?: ZohoBillingPaymentsDate | null;
	mode?: ZohoBillingPaymentsMode | null;
	status?: ZohoBillingPaymentsStatus | null;
	amount?: ZohoBillingPaymentsAmount | null;
	last_four_digits?: ZohoBillingPaymentsLastFourDigits | null;
	customer_id?: ZohoBillingPaymentsCustomerId | null;
	customer_name?: ZohoBillingPaymentsCustomerName | null;
	email?: ZohoBillingPaymentsEmail | null;
	gateway_transaction_id?: ZohoBillingPaymentsGatewayTransactionId | null;
};

/** Reference number generated for the payment. A string of your choice can also be used as the reference number. */
export type ZohoBillingPaymentsReferenceNumber = string;

export type ZohoBillingPaymentsRetrieveAPaymentResponse = {
	code?: number | null;
	message?: string | null;
	payment?: {
		payment_id?: ZohoBillingPaymentsPaymentId | null;
		payment_mode?: ZohoBillingPaymentsPaymentMode | null;
		amount?: ZohoBillingPaymentsAmount | null;
		amount_refunded?: ZohoBillingPaymentsAmountRefunded | null;
		bank_charges?: ZohoBillingPaymentsBankCharges | null;
		date?: ZohoBillingPaymentsDate | null;
		status?: ZohoBillingPaymentsStatus | null;
		reference_number?: ZohoBillingPaymentsReferenceNumber | null;
		description?: ZohoBillingPaymentsDescription | null;
		customer_id?: ZohoBillingPaymentsCustomerId | null;
		customer_name?: ZohoBillingPaymentsCustomerName | null;
		email?: ZohoBillingPaymentsEmail | null;
		/** If the payment mode is <code>autotransaction</code>, autotransaction information will be displayed in the autotransaction object. It contains <code>autotransaction_id</code>, <code>payment_gateway</code>, <code>gateway_transaction_id</code>, <code>card_id</code>, <code>last_four_digits</code>,… */
		autotransaction?: {
			autotransaction_id?: ZohoBillingPaymentsAutotransactionId | null;
			payment_gateway?: ZohoBillingPaymentsPaymentGateway | null;
			gateway_transaction_id?: ZohoBillingPaymentsGatewayTransactionId | null;
			gateway_error_message?: ZohoBillingPaymentsGatewayErrorMessage | null;
			card_id?: ZohoBillingPaymentsCardId | null;
			last_four_digits?: ZohoBillingPaymentsLastFourDigits | null;
			expiry_month?: ZohoBillingPaymentsExpiryMonth | null;
			expiry_year?: ZohoBillingPaymentsExpiryYear | null;
		} | null;
		/** List of invoices associated with the payment. Each invoice object contains <code>invoice_id</code>, <code>invoice_number</code>, <code>date</code>, <code>invoice_amount</code>, <code>amount_applied</code> and <code>balance_amount</code>. */
		invoices?: Array<{
			invoice_id?: ZohoBillingPaymentsInvoiceId | null;
			invoice_number?: ZohoBillingPaymentsInvoiceNumber | null;
			/** Date on which the invoice was raised. */
			date?: ZohoBillingJsonValue | null;
			invoice_amount?: ZohoBillingPaymentsInvoiceAmount | null;
			amount_applied?: ZohoBillingPaymentsAmountApplied | null;
			balance_amount?: ZohoBillingPaymentsBalanceAmount | null;
		}> | null;
		currency_code?: ZohoBillingPaymentsCurrencyCode | null;
		currency_symbol?: ZohoBillingPaymentsCurrencySymbol | null;
		/** Additional fields for the payments. */
		custom_fields?: Array<{
			index?: ZohoBillingPaymentsIndex | null;
			value?: ZohoBillingPaymentsValue | null;
			label?: ZohoBillingPaymentsLabel | null;
			data_type?: ZohoBillingPaymentsDataType | null;
		}> | null;
	} | null;
};

/** Status of the payment. It can either be <code>success</code> or <code>failure</code>. */
export type ZohoBillingPaymentsStatus = string;

export type ZohoBillingPaymentsUpdateAPaymentResponse = {
	code?: number | null;
	message?: string | null;
	payment?: {
		payment_id?: ZohoBillingPaymentsPaymentId | null;
		payment_mode?: ZohoBillingPaymentsPaymentMode | null;
		amount?: ZohoBillingPaymentsAmount | null;
		amount_refunded?: ZohoBillingPaymentsAmountRefunded | null;
		bank_charges?: ZohoBillingPaymentsBankCharges | null;
		date?: ZohoBillingPaymentsDate | null;
		status?: ZohoBillingPaymentsStatus | null;
		reference_number?: ZohoBillingPaymentsReferenceNumber | null;
		description?: ZohoBillingPaymentsDescription | null;
		customer_id?: ZohoBillingPaymentsCustomerId | null;
		customer_name?: ZohoBillingPaymentsCustomerName | null;
		email?: ZohoBillingPaymentsEmail | null;
		/** If the payment mode is <code>autotransaction</code>, autotransaction information will be displayed in the autotransaction object. It contains <code>autotransaction_id</code>, <code>payment_gateway</code>, <code>gateway_transaction_id</code>, <code>card_id</code>, <code>last_four_digits</code>,… */
		autotransaction?: {
			autotransaction_id?: ZohoBillingPaymentsAutotransactionId | null;
			payment_gateway?: ZohoBillingPaymentsPaymentGateway | null;
			gateway_transaction_id?: ZohoBillingPaymentsGatewayTransactionId | null;
			gateway_error_message?: ZohoBillingPaymentsGatewayErrorMessage | null;
			card_id?: ZohoBillingPaymentsCardId | null;
			last_four_digits?: ZohoBillingPaymentsLastFourDigits | null;
			expiry_month?: ZohoBillingPaymentsExpiryMonth | null;
			expiry_year?: ZohoBillingPaymentsExpiryYear | null;
		} | null;
		/** List of invoices associated with the payment. Each invoice object contains <code>invoice_id</code>, <code>invoice_number</code>, <code>date</code>, <code>invoice_amount</code>, <code>amount_applied</code> and <code>balance_amount</code>. */
		invoices?: Array<{
			invoice_id?: ZohoBillingPaymentsInvoiceId | null;
			invoice_number?: ZohoBillingPaymentsInvoiceNumber | null;
			/** Date on which the invoice was raised. */
			date?: ZohoBillingJsonValue | null;
			invoice_amount?: ZohoBillingPaymentsInvoiceAmount | null;
			amount_applied?: ZohoBillingPaymentsAmountApplied | null;
			balance_amount?: ZohoBillingPaymentsBalanceAmount | null;
		}> | null;
		currency_code?: ZohoBillingPaymentsCurrencyCode | null;
		currency_symbol?: ZohoBillingPaymentsCurrencySymbol | null;
		/** Additional fields for the payments. */
		custom_fields?: Array<{
			index?: ZohoBillingPaymentsIndex | null;
			value?: ZohoBillingPaymentsValue | null;
			label?: ZohoBillingPaymentsLabel | null;
			data_type?: ZohoBillingPaymentsDataType | null;
		}> | null;
	} | null;
};

/** Value of the custom field. */
export type ZohoBillingPaymentsValue = string;

/** Account ID which the plan is associated. */
export type ZohoBillingPlansAccountId = string;

/** Account name which the plan is associated. */
export type ZohoBillingPlansAccountName = string;

export type ZohoBillingPlansAddPlanCommentResponse = {
	code?: number | null;
	message?: string | null;
	comment?: ZohoBillingPlansPlanCommentResponse | null;
};

/** The addon code of the addon which is associated with the plan . */
export type ZohoBillingPlansAddonCode = string;

/** Number of cycles this plan's subscription should run for. If billing_cycles=12, the subscription would expire after 12 cycles. If billing_cycles=-1, the subscription would run until it is cancelled. If interval=2, interval_unit=months and billing_cycles=12, the customer would be billed every 2… */
export type ZohoBillingPlansBillingCycles = number;

/** Set this value to "true", if you want to enable upfront setup fees charges while creating or updating subscriptions with this plan. Requires a trial period and a setup fee amount to be configured for this plan. */
export type ZohoBillingPlansCanChargeSetupFeeImmediately = boolean;

export type ZohoBillingPlansCreateAPlanResponse = {
	code?: number | null;
	message?: string | null;
	plan?: ZohoBillingPlansPlanResponse | null;
};

/** The time at which the plan was created. */
export type ZohoBillingPlansCreatedTime = string;

export type ZohoBillingPlansDeleteAPlanResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingPlansDeletePlanCommentResponse = {
	code?: number | null;
	message?: string | null;
};

/** Short description regarding the plan. */
export type ZohoBillingPlansDescription = string;

/** Upper limit of the addon range. */
export type ZohoBillingPlansEndQuantity = number;

/** HSN or SAC code for Goods/Services plan */
export type ZohoBillingPlansHsnOrSac = string;

/** Indicates the number of intervals between each billing. If interval=2, the customer would be billed every two months or years depending on the value for interval_unit. */
export type ZohoBillingPlansInterval = number;

/** The values can be either <code>months</code> or <code>years</code>. For interval=2 and interval_unit=months, the customer is billed every two months. */
export type ZohoBillingPlansIntervalUnit = string;

/** Tax preference for plan */
export type ZohoBillingPlansItemTaxPreferences = Array<{
	tax_specification?: ZohoBillingPlansTaxSpecification | null;
	tax_name?: ZohoBillingPlansTaxName | null;
	tax_percentage?: ZohoBillingPlansTaxPercentage | null;
	tax_id?: ZohoBillingPlansTaxId | null;
}>;

export type ZohoBillingPlansListAllPlansResponse = {
	code?: number | null;
	message?: string | null;
	plans?: Array<{
		plan_code?: ZohoBillingPlansPlanCode | null;
		name?: ZohoBillingPlansName | null;
		recurring_price?: ZohoBillingPlansRecurringPrice | null;
		unit?: ZohoBillingPlansUnit | null;
		interval?: ZohoBillingPlansInterval | null;
		interval_unit?: ZohoBillingPlansIntervalUnit | null;
		billing_cycles?: ZohoBillingPlansBillingCycles | null;
		trial_period?: ZohoBillingPlansTrialPeriod | null;
		setup_fee?: ZohoBillingPlansSetupFee | null;
		setup_fee_account_id?: ZohoBillingPlansSetupFeeAccountId | null;
		setup_fee_account_name?: ZohoBillingPlansSetupFeeAccountName | null;
		product_id?: ZohoBillingPlansProductId | null;
		tax_id?: ZohoBillingPlansTaxId | null;
		product_type?: ZohoBillingPlansProductType | null;
		hsn_or_sac?: ZohoBillingPlansHsnOrSac | null;
		sat_item_key_code?: ZohoBillingPlansSatItemKeyCode | null;
		unitkey_code?: ZohoBillingPlansUnitkeyCode | null;
		item_tax_preferences?: ZohoBillingPlansItemTaxPreferences | null;
		description?: ZohoBillingPlansDescription | null;
		store_markup_description?: ZohoBillingPlansStoreMarkupDescription | null;
		status?: ZohoBillingPlansStatus | null;
		/** List of addons that the plan is associated with. It holds the list of objects with <code>addon_code</code> and <code>name</code> as properties. */
		addons?: Array<{
			addon_code?: ZohoBillingPlansAddonCode | null;
			name?: ZohoBillingPlansName | null;
		}> | null;
		created_time?: ZohoBillingPlansCreatedTime | null;
		updated_time?: ZohoBillingPlansUpdatedTime | null;
	}> | null;
};

export type ZohoBillingPlansListPlanCommentsResponse = {
	code?: number | null;
	message?: string | null;
	comments?: Array<ZohoBillingPlansPlanCommentResponse> | null;
};

export type ZohoBillingPlansMarkAsActiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingPlansMarkAsInactiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingPlansMarkPlanAsFreeResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingPlansMarkPlanAsNonFreeResponse = {
	code?: number | null;
	message?: string | null;
};

/** Name of your choice to be displayed in the interface and invoices. */
export type ZohoBillingPlansName = string;

export type ZohoBillingPlansPlanCommentResponse = {
	/** Unique ID of the comment. */
	comment_id?: string | null;
	/** Content of the comment. */
	description?: string | null;
	/** ID of the user who added the comment. */
	commented_by_id?: string | null;
	/** Name of the user who added the comment. */
	commented_by?: string | null;
	/** Date on which the comment was added. */
	date?: string | null;
	/** Relative date description of when the comment was added. */
	date_description?: string | null;
	/** Time at which the comment was added. */
	time?: string | null;
	/** Type of the comment. */
	comment_type?: string | null;
	/** Operation type associated with the comment. */
	operation_type?: string | null;
};

export type ZohoBillingPlansPlanResponse = {
	plan_code?: ZohoBillingPlansPlanCode | null;
	name?: ZohoBillingPlansName | null;
	description?: ZohoBillingPlansDescription | null;
	store_markup_description?: ZohoBillingPlansStoreMarkupDescription | null;
	status?: ZohoBillingPlansStatus | null;
	product_id?: ZohoBillingPlansProductId | null;
	account_id?: ZohoBillingPlansAccountId | null;
	account_name?: ZohoBillingPlansAccountName | null;
	tax_id?: ZohoBillingPlansTaxId | null;
	/** Number of free trial days that can be granted when a customer is subscribed to this plan. */
	trial_period?: number | null;
	/** This indicates a one-time fee charged upfront while creating a subscription for this plan. */
	setup_fee?: number | null;
	setup_fee_account_id?: ZohoBillingPlansSetupFeeAccountId | null;
	setup_fee_account_name?: ZohoBillingPlansSetupFeeAccountName | null;
	/** List of tags associated with the item */
	tags?: Array<{
		/** Id of the Tag Option */
		tag_option_id?: string | null;
		is_tag_mandatory?: string | null;
		tag_name?: string | null;
		/** ID of the Tag */
		tag_id?: string | null;
		tag_option_name?: string | null;
	}> | null;
	/** Custom fields for a Plan. */
	custom_fields?: Array<{
		customfield_id?: string | null;
		is_active?: string | null;
		show_in_all_pdf?: string | null;
		value_formatted?: string | null;
		data_type?: string | null;
		index?: number | null;
		/** Label of the Custom Field */
		label?: string | null;
		show_on_pdf?: string | null;
		placeholder?: string | null;
		/** Value of the Custom Field */
		value?: string | null;
	}> | null;
	recurring_price?: ZohoBillingPlansRecurringPrice | null;
	unit?: ZohoBillingPlansUnit | null;
	interval?: ZohoBillingPlansInterval | null;
	interval_unit?: ZohoBillingPlansIntervalUnit | null;
	billing_cycles?: ZohoBillingPlansBillingCycles | null;
	product_type?: ZohoBillingPlansProductType | null;
	hsn_or_sac?: ZohoBillingPlansHsnOrSac | null;
	sat_item_key_code?: ZohoBillingPlansSatItemKeyCode | null;
	unitkey_code?: ZohoBillingPlansUnitkeyCode | null;
	item_tax_preferences?: ZohoBillingPlansItemTaxPreferences | null;
	/** List of addons that the plan is associated with. It holds the list of objects with <code>addon_code</code> and <code>name</code> as properties. */
	addons?: Array<{
		addon_code?: ZohoBillingPlansAddonCode | null;
		/** The name of the addon. */
		name?: ZohoBillingJsonValue | null;
		/** How the addon is associated with the plan. Allowed values: optional, recommended, mandatory. */
		association_type?: string | null;
		status?: ZohoBillingPlansStatus | null;
		pricing_scheme?: ZohoBillingPlansPricingScheme | null;
		unit_name?: ZohoBillingPlansUnitName | null;
		price_brackets?: Array<{
			start_quantity?: ZohoBillingPlansStartQuantity | null;
			end_quantity?: ZohoBillingPlansEndQuantity | null;
			price?: ZohoBillingPlansPrice | null;
		}> | null;
	}> | null;
	url?: ZohoBillingPlansUrl | null;
	created_time?: ZohoBillingPlansCreatedTime | null;
	updated_time?: ZohoBillingPlansUpdatedTime | null;
};

/** Unique string of your choice which lets you identify this plan. */
export type ZohoBillingPlansPlanCode = string;

/** Per unit cost of the addon for the selected range. For the "package" pricing scheme, this would be the price of the specified quantity of addons. */
export type ZohoBillingPlansPrice = number;

/** Pricing type of the addon */
export type ZohoBillingPlansPricingScheme = string;

/** Product ID to which you want to associate this plan with. */
export type ZohoBillingPlansProductId = string;

/** Product type for India/UK Edition. */
export type ZohoBillingPlansProductType = string;

/** The customer is charged an amount over an interval for the subscription. */
export type ZohoBillingPlansRecurringPrice = number;

export type ZohoBillingPlansRetrieveAPlanResponse = {
	code?: number | null;
	message?: string | null;
	plan?: {
		plan_code?: ZohoBillingPlansPlanCode | null;
		name?: ZohoBillingPlansName | null;
		description?: ZohoBillingPlansDescription | null;
		store_markup_description?: ZohoBillingPlansStoreMarkupDescription | null;
		status?: ZohoBillingPlansStatus | null;
		product_id?: ZohoBillingPlansProductId | null;
		account_id?: ZohoBillingPlansAccountId | null;
		account_name?: ZohoBillingPlansAccountName | null;
		trial_period?: ZohoBillingPlansTrialPeriod | null;
		setup_fee?: ZohoBillingPlansSetupFee | null;
		setup_fee_account_id?: ZohoBillingPlansSetupFeeAccountId | null;
		setup_fee_account_name?: ZohoBillingPlansSetupFeeAccountName | null;
		/** List of tags associated with the item */
		tags?: Array<{
			/** Id of the Tag Option */
			tag_option_id?: string | null;
			is_tag_mandatory?: string | null;
			tag_name?: string | null;
			/** ID of the Tag */
			tag_id?: string | null;
			tag_option_name?: string | null;
		}> | null;
		/** Custom fields for a Plan. */
		custom_fields?: Array<{
			customfield_id?: string | null;
			is_active?: string | null;
			show_in_all_pdf?: string | null;
			value_formatted?: string | null;
			data_type?: string | null;
			index?: number | null;
			/** Label of the Custom Field */
			label?: string | null;
			show_on_pdf?: string | null;
			placeholder?: string | null;
			/** Value of the Custom Field */
			value?: string | null;
		}> | null;
		recurring_price?: ZohoBillingPlansRecurringPrice | null;
		unit?: ZohoBillingPlansUnit | null;
		interval?: ZohoBillingPlansInterval | null;
		interval_unit?: ZohoBillingPlansIntervalUnit | null;
		billing_cycles?: ZohoBillingPlansBillingCycles | null;
		url?: ZohoBillingPlansUrl | null;
		tax_id?: ZohoBillingPlansTaxId | null;
		product_type?: ZohoBillingPlansProductType | null;
		hsn_or_sac?: ZohoBillingPlansHsnOrSac | null;
		sat_item_key_code?: ZohoBillingPlansSatItemKeyCode | null;
		unitkey_code?: ZohoBillingPlansUnitkeyCode | null;
		item_tax_preferences?: ZohoBillingPlansItemTaxPreferences | null;
		created_time?: ZohoBillingPlansCreatedTime | null;
		updated_time?: ZohoBillingPlansUpdatedTime | null;
	} | null;
};

/** Add SAT Item Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingPlansSatItemKeyCode = string;

/** This indicates a one-time fee charged upfront while creating a subscription for this plan. */
export type ZohoBillingPlansSetupFee = number;

/** Setup Fee Account ID which the setup fee of the plan is associated. */
export type ZohoBillingPlansSetupFeeAccountId = string;

/** Setup Fee Account Name which the setup fee of the plan is associated. */
export type ZohoBillingPlansSetupFeeAccountName = string;

/** Lower limit of the addon range. */
export type ZohoBillingPlansStartQuantity = number;

/** Status of the plan. It can be either <code> active </code> or <code> inactive </code>. */
export type ZohoBillingPlansStatus = string;

/** Long Description regarding the plan. */
export type ZohoBillingPlansStoreMarkupDescription = string;

/** Tax ID to which you would like to associate with this plan. */
export type ZohoBillingPlansTaxId = string;

/** Name of the tax to which subscription is associated. */
export type ZohoBillingPlansTaxName = string;

/** Percentage of tax applied to the plan/addon */
export type ZohoBillingPlansTaxPercentage = number;

/** Tax specification for the plan. It can be either <code>inter</code> or <code>intra</code>. */
export type ZohoBillingPlansTaxSpecification = string;

/** Number of free trial days that can be granted when a customer is subscribed to this plan. */
export type ZohoBillingPlansTrialPeriod = number;

/** A name of your choice to refer to one unit of the plan. */
export type ZohoBillingPlansUnit = string;

/** A name of your choice to refer to one unit of the addon. */
export type ZohoBillingPlansUnitName = string;

/** Add SAT Unit Key Code for your goods/services. Download the <a href= http://omawww.sat.gob.mx/tramitesyservicios/Paginas/documentos/catCFDI_V_4_07122022.xls >CFDI Catalogs.</a> */
export type ZohoBillingPlansUnitkeyCode = string;

export type ZohoBillingPlansUpdateAPlanResponse = {
	code?: number | null;
	message?: string | null;
	plan?: {
		plan_code?: ZohoBillingPlansPlanCode | null;
		name?: ZohoBillingPlansName | null;
		description?: ZohoBillingPlansDescription | null;
		store_markup_description?: ZohoBillingPlansStoreMarkupDescription | null;
		can_charge_setup_fee_immediately?: ZohoBillingPlansCanChargeSetupFeeImmediately | null;
		status?: ZohoBillingPlansStatus | null;
		product_id?: ZohoBillingPlansProductId | null;
		account_id?: ZohoBillingPlansAccountId | null;
		account_name?: ZohoBillingPlansAccountName | null;
		/** Number of free trial days that can be granted when a customer is subscribed to this plan. */
		trial_period?: number | null;
		/** This indicates a one-time fee charged upfront while creating a subscription for this plan. */
		setup_fee?: number | null;
		/** Setup Fee Account ID which the setup fee of the plan is associated. */
		setup_fee_account_id?: string | null;
		/** Setup Fee Account Name which the setup fee of the plan is associated. */
		setup_fee_account_name?: string | null;
		/** List of tags associated with the item */
		tags?: Array<{
			/** Id of the Tag Option */
			tag_option_id?: string | null;
			is_tag_mandatory?: string | null;
			tag_name?: string | null;
			/** ID of the Tag */
			tag_id?: string | null;
			tag_option_name?: string | null;
		}> | null;
		/** Custom fields for a Plan. */
		custom_fields?: Array<{
			customfield_id?: string | null;
			is_active?: string | null;
			show_in_all_pdf?: string | null;
			value_formatted?: string | null;
			data_type?: string | null;
			index?: number | null;
			/** Label of the Custom Field */
			label?: string | null;
			show_on_pdf?: string | null;
			placeholder?: string | null;
			/** Value of the Custom Field */
			value?: string | null;
		}> | null;
		recurring_price?: ZohoBillingPlansRecurringPrice | null;
		unit?: ZohoBillingPlansUnit | null;
		interval?: ZohoBillingPlansInterval | null;
		interval_unit?: ZohoBillingPlansIntervalUnit | null;
		billing_cycles?: ZohoBillingPlansBillingCycles | null;
		url?: ZohoBillingPlansUrl | null;
		tax_id?: ZohoBillingPlansTaxId | null;
		product_type?: ZohoBillingPlansProductType | null;
		hsn_or_sac?: ZohoBillingPlansHsnOrSac | null;
		sat_item_key_code?: ZohoBillingPlansSatItemKeyCode | null;
		unitkey_code?: ZohoBillingPlansUnitkeyCode | null;
		item_tax_preferences?: ZohoBillingPlansItemTaxPreferences | null;
		created_time?: ZohoBillingPlansCreatedTime | null;
		updated_time?: ZohoBillingPlansUpdatedTime | null;
	} | null;
};

/** The time at which the plan details were last updated. */
export type ZohoBillingPlansUpdatedTime = string;

/** Unique url of the plan. */
export type ZohoBillingPlansUrl = string;

export type ZohoBillingPricebooksCreatePricebookResponse = {
	code?: number | null;
	message?: string | null;
	pricebook?: ZohoBillingPricebooksPricebookResponse | null;
};

export type ZohoBillingPricebooksDeletePricebookItemResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingPricebooksDeletePricebookLineItemResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingPricebooksDeletePricebookResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingPricebooksGetPricebookResponse = {
	code?: number | null;
	message?: string | null;
	pricebook?: ZohoBillingPricebooksPricebookResponse | null;
};

export type ZohoBillingPricebooksListPricebooksResponse = {
	code?: number | null;
	message?: string | null;
	pricebooks?: Array<ZohoBillingPricebooksPricebookListItemResponse> | null;
	page_context?: {
		/** Current page number. */
		page?: number | null;
		/** Number of records per page. */
		per_page?: number | null;
		/** Indicates whether more pages are available. */
		has_more_page?: boolean | null;
		/** Column used for sorting. */
		sort_column?: string | null;
		/** Sort order applied. */
		sort_order?: string | null;
	} | null;
};

export type ZohoBillingPricebooksPricebookItemResponse = {
	/** Unique identifier of the pricebook item. */
	pricebook_item_id?: string | null;
	/** Unique identifier of the associated item. */
	item_id?: string | null;
	/** Code of the plan or addon. */
	product_code?: string | null;
	/** Custom rate for the plan or addon in this pricebook. */
	pricebook_rate?: number | null;
};

export type ZohoBillingPricebooksPricebookListItemResponse = {
	/** Unique identifier of the pricebook. */
	pricebook_id?: string | null;
	/** Name of the pricebook. */
	name?: string | null;
	/** A brief description of the pricebook. */
	description?: string | null;
	/** Unique identifier of the currency associated with the pricebook. */
	currency_id?: string | null;
	/** ISO currency code of the pricebook. */
	currency_code?: string | null;
	/** Current status of the pricebook. */
	status?: string | null;
	/** Date and time when the pricebook was last modified. */
	last_modified_time?: string | null;
};

export type ZohoBillingPricebooksPricebookResponse = {
	/** Unique identifier of the pricebook. */
	pricebook_id?: string | null;
	/** Name of the pricebook. */
	name?: string | null;
	/** A brief description of the pricebook. */
	description?: string | null;
	/** Unique identifier of the currency associated with the pricebook. */
	currency_id?: string | null;
	/** ISO currency code of the pricebook. */
	currency_code?: string | null;
	/** Current status of the pricebook. */
	status?: string | null;
	/** Indicates whether this is the default pricebook. */
	is_default?: boolean | null;
	/** Pricing rule type of the pricebook. */
	pricebook_type?: string | null;
	/** Percentage value used for percentage-based pricebooks. */
	percentage?: number | null;
	/** Indicates whether the percentage is an increase or decrease. */
	is_increase?: boolean | null;
	/** Rounding type applied to calculated prices. */
	rounding_type?: string | null;
	/** Indicates whether the pricebook is for sales or purchases. */
	sales_or_purchase_type?: string | null;
	/** Number of decimal places used for prices in this pricebook. */
	decimal_place?: number | null;
	/** List of plans or addons included in the pricebook with their custom rates. */
	pricebook_items?: Array<ZohoBillingPricebooksPricebookItemResponse> | null;
};

export type ZohoBillingPricebooksUpdatePricebookItemResponse = {
	code?: number | null;
	message?: string | null;
	pricebook_item?: ZohoBillingPricebooksPricebookItemResponse | null;
};

export type ZohoBillingPricebooksUpdatePricebookLineItemResponse = {
	code?: number | null;
	message?: string | null;
	pricebook_item?: ZohoBillingPricebooksPricebookItemResponse | null;
};

export type ZohoBillingProductsCreateAProductResponse = {
	code?: number | null;
	message?: string | null;
	product?: ZohoBillingProductsProductResponse | null;
};

/** The time at which the product was created. */
export type ZohoBillingProductsCreatedTime = string;

export type ZohoBillingProductsDeleteAProductResponse = {
	code?: number | null;
	message?: string | null;
};

/** Short description regarding the product. */
export type ZohoBillingProductsDescription = string;

/** The email IDs to which notifications related to the product need to be sent. (Use comma separation for multiple email-ids) */
export type ZohoBillingProductsEmailIds = string;

export type ZohoBillingProductsListOfAllProductsResponse = {
	code?: number | null;
	message?: string | null;
	products?: Array<{
		product_id?: ZohoBillingProductsProductId | null;
		name?: ZohoBillingProductsName | null;
		description?: ZohoBillingProductsDescription | null;
		email_ids?: ZohoBillingProductsEmailIds | null;
		redirect_url?: ZohoBillingProductsRedirectUrl | null;
		status?: ZohoBillingProductsStatus | null;
		created_time?: ZohoBillingProductsCreatedTime | null;
		updated_time?: ZohoBillingProductsUpdatedTime | null;
	}> | null;
};

export type ZohoBillingProductsMarkAsActiveResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingProductsMarkAsInactiveResponse = {
	code?: number | null;
	message?: string | null;
};

/** Name of your choice to be displayed in the interface. */
export type ZohoBillingProductsName = string;

export type ZohoBillingProductsProductResponse = {
	product_id?: ZohoBillingProductsProductId | null;
	name?: ZohoBillingProductsName | null;
	description?: ZohoBillingProductsDescription | null;
	email_ids?: ZohoBillingProductsEmailIds | null;
	redirect_url?: ZohoBillingProductsRedirectUrl | null;
	status?: ZohoBillingProductsStatus | null;
	created_time?: ZohoBillingProductsCreatedTime | null;
	updated_time?: ZohoBillingProductsUpdatedTime | null;
};

/** Unique ID generated by the server for the product. */
export type ZohoBillingProductsProductId = string;

/** The URL to which customers should be redirected to once they subscribe to the product. */
export type ZohoBillingProductsRedirectUrl = string;

export type ZohoBillingProductsRetrieveAProductResponse = {
	code?: number | null;
	message?: string | null;
	product?: {
		product_id?: ZohoBillingProductsProductId | null;
		name?: ZohoBillingProductsName | null;
		description?: ZohoBillingProductsDescription | null;
		email_ids?: ZohoBillingProductsEmailIds | null;
		redirect_url?: ZohoBillingProductsRedirectUrl | null;
		status?: ZohoBillingProductsStatus | null;
		created_time?: ZohoBillingProductsCreatedTime | null;
		updated_time?: ZohoBillingProductsUpdatedTime | null;
	} | null;
};

/** Status of the product. It can be <code>active</code> or <code>inactive</code> */
export type ZohoBillingProductsStatus = string;

export type ZohoBillingProductsUpdateAProductResponse = {
	code?: number | null;
	message?: string | null;
	product?: {
		product_id?: ZohoBillingProductsProductId | null;
		name?: ZohoBillingProductsName | null;
		description?: ZohoBillingProductsDescription | null;
		email_ids?: ZohoBillingProductsEmailIds | null;
		redirect_url?: ZohoBillingProductsRedirectUrl | null;
		status?: ZohoBillingProductsStatus | null;
		created_time?: ZohoBillingProductsCreatedTime | null;
		updated_time?: ZohoBillingProductsUpdatedTime | null;
	} | null;
};

export type ZohoBillingProductsUpdateProductEmailTemplatesResponse = {
	code?: number | null;
	message?: string | null;
	product?: ZohoBillingProductsProductResponse | null;
};

/** The time at which the product details were last updated. */
export type ZohoBillingProductsUpdatedTime = string;

export type ZohoBillingProjectsActivateAProjectResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingProjectsAddATaskResponse = {
	code?: number | null;
	message?: string | null;
	task?: ZohoBillingProjectsTaskResponse | null;
};

export type ZohoBillingProjectsAssignUsersResponse = {
	code?: number | null;
	message?: string | null;
	/** Users of a project */
	users?: Array<{
		user_id?: ZohoBillingProjectsUserId | null;
		is_current_user?: ZohoBillingProjectsIsCurrentUser | null;
		user_name?: ZohoBillingProjectsUserName | null;
		email?: ZohoBillingProjectsEmail | null;
		user_role?: ZohoBillingProjectsUserRole | null;
		status?: ZohoBillingProjectsStatus | null;
		rate?: ZohoBillingProjectsRate | null;
		budget_hours?: ZohoBillingProjectsBudgetHours | null;
	}> | null;
};

/** Balance, in case invoice is partially paid */
export type ZohoBillingProjectsBalance = string;

/** Total billed amount */
export type ZohoBillingProjectsBillableAmount = number;

/** Hours charged for, in total project hours */
export type ZohoBillingProjectsBillableHours = string;

/** Total billable amount of the project */
export type ZohoBillingProjectsBilledAmount = number;

/** Total duration/hours of a project that is billed */
export type ZohoBillingProjectsBilledHours = string;

/** The way you bill your customer. Allowed Values: <code>fixed_cost_for_project</code>, <code>based_on_project_hours</code>, <code>based_on_staff_hours</code> and <code>based_on_task_hours</code> */
export type ZohoBillingProjectsBillingType = string;

/** Planned hours for completion of project */
export type ZohoBillingProjectsBudgetHours = string;

/** Project budject type */
export type ZohoBillingProjectsBudgetType = string;

export type ZohoBillingProjectsCloneAProjectResponse = {
	code?: number | null;
	message?: string | null;
	/** Name of the project */
	project?: {
		project_id?: ZohoBillingProjectsProjectId | null;
		project_name?: ZohoBillingProjectsProjectName | null;
		customer_id?: ZohoBillingProjectsCustomerId | null;
		customer_name?: ZohoBillingProjectsCustomerName | null;
		currency_code?: ZohoBillingProjectsCurrencyCode | null;
		description?: ZohoBillingProjectsDescription | null;
		status?: ZohoBillingProjectsStatus | null;
		billing_type?: ZohoBillingProjectsBillingType | null;
		rate?: ZohoBillingProjectsRate | null;
		budget_type?: ZohoBillingProjectsBudgetType | null;
		total_hours?: ZohoBillingProjectsTotalHours | null;
		total_amount?: ZohoBillingProjectsTotalAmount | null;
		billed_hours?: ZohoBillingProjectsBilledHours | null;
		billed_amount?: ZohoBillingProjectsBilledAmount | null;
		un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
		un_billed_amount?: ZohoBillingProjectsUnBilledAmount | null;
		billable_hours?: ZohoBillingProjectsBillableHours | null;
		billable_amount?: ZohoBillingProjectsBillableAmount | null;
		non_billable_hours?: ZohoBillingProjectsNonBillableHours | null;
		non_billable_amount?: ZohoBillingProjectsNonBillableAmount | null;
		created_time?: ZohoBillingProjectsCreatedTime | null;
		show_in_dashboard?: ZohoBillingProjectsShowInDashboard | null;
		/** Tasks comprising a project */
		tasks?: Array<{
			task_id?: ZohoBillingProjectsTaskId | null;
			task_name?: ZohoBillingProjectsTaskName | null;
			description?: ZohoBillingProjectsDescription | null;
			rate?: ZohoBillingProjectsRate | null;
			budget_hours?: ZohoBillingProjectsBudgetHours | null;
			total_hours?: ZohoBillingProjectsTotalHours | null;
			billed_hours?: ZohoBillingProjectsBilledHours | null;
			un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
			non_billable_hours?: ZohoBillingProjectsNonBillableHours | null;
			status?: ZohoBillingProjectsStatus | null;
			is_billable?: ZohoBillingProjectsIsBillable | null;
			task_custom_fields?: ZohoBillingProjectsTaskCustomFields | null;
		}> | null;
		/** Users of a project */
		users?: Array<{
			user_id?: ZohoBillingProjectsUserId | null;
			is_current_user?: ZohoBillingProjectsIsCurrentUser | null;
			user_name?: ZohoBillingProjectsUserName | null;
			email?: ZohoBillingProjectsEmail | null;
			user_role?: ZohoBillingProjectsUserRole | null;
			status?: ZohoBillingProjectsStatus | null;
			rate?: ZohoBillingProjectsRate | null;
			budget_hours?: ZohoBillingProjectsBudgetHours | null;
			total_hours?: ZohoBillingProjectsTotalHours | null;
			billed_hours?: ZohoBillingProjectsBilledHours | null;
			un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
		}> | null;
	} | null;
};

/** Unique ID of the project */
export type ZohoBillingProjectsCommentId = string;

/** Name of the individual who added comment */
export type ZohoBillingProjectsCommentedBy = string;

/** Sort comment by ID of individual */
export type ZohoBillingProjectsCommentedById = string;

export type ZohoBillingProjectsCreateAProjectResponse = {
	code?: number | null;
	message?: string | null;
	project?: ZohoBillingProjectsProjectResponse | null;
};

/** Time of project creation */
export type ZohoBillingProjectsCreatedTime = string;

/** Code to denote currency */
export type ZohoBillingProjectsCurrencyCode = string;

/** The currency ID of the currency */
export type ZohoBillingProjectsCurrencyId = string;

/** Unique ID of the customer. */
export type ZohoBillingProjectsCustomerId = string;

/** Name of the client of the project */
export type ZohoBillingProjectsCustomerName = string;

/** Date of the comment */
export type ZohoBillingProjectsDate = string;

/** Number of days since the comment was made */
export type ZohoBillingProjectsDateDescription = string;

export type ZohoBillingProjectsDeactivateAProjectResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingProjectsDeleteATaskResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingProjectsDeleteCommentResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingProjectsDeleteProjectResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingProjectsDeleteUserResponse = {
	code?: number | null;
	message?: string | null;
};

/** Project Description - A short note on the project details */
export type ZohoBillingProjectsDescription = string;

/** Due date for project completion */
export type ZohoBillingProjectsDueDate = string;

/** Email of the user. <code>Maximum length [100]</code> */
export type ZohoBillingProjectsEmail = string;

export type ZohoBillingProjectsGetAProjectResponse = {
	code?: number | null;
	message?: string | null;
	/** Name of the project */
	project?: {
		project_id?: ZohoBillingProjectsProjectId | null;
		project_name?: ZohoBillingProjectsProjectName | null;
		customer_id?: ZohoBillingProjectsCustomerId | null;
		customer_name?: ZohoBillingProjectsCustomerName | null;
		currency_code?: ZohoBillingProjectsCurrencyCode | null;
		description?: ZohoBillingProjectsDescription | null;
		status?: ZohoBillingProjectsStatus | null;
		billing_type?: ZohoBillingProjectsBillingType | null;
		rate?: ZohoBillingProjectsRate | null;
		budget_type?: ZohoBillingProjectsBudgetType | null;
		total_hours?: ZohoBillingProjectsTotalHours | null;
		total_amount?: ZohoBillingProjectsTotalAmount | null;
		billed_hours?: ZohoBillingProjectsBilledHours | null;
		billed_amount?: ZohoBillingProjectsBilledAmount | null;
		un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
		un_billed_amount?: ZohoBillingProjectsUnBilledAmount | null;
		billable_hours?: ZohoBillingProjectsBillableHours | null;
		billable_amount?: ZohoBillingProjectsBillableAmount | null;
		non_billable_hours?: ZohoBillingProjectsNonBillableHours | null;
		non_billable_amount?: ZohoBillingProjectsNonBillableAmount | null;
		created_time?: ZohoBillingProjectsCreatedTime | null;
		show_in_dashboard?: ZohoBillingProjectsShowInDashboard | null;
		/** Tasks comprising a project */
		tasks?: Array<{
			task_id?: ZohoBillingProjectsTaskId | null;
			task_name?: ZohoBillingProjectsTaskName | null;
			description?: ZohoBillingProjectsDescription | null;
			rate?: ZohoBillingProjectsRate | null;
			budget_hours?: ZohoBillingProjectsBudgetHours | null;
			total_hours?: ZohoBillingProjectsTotalHours | null;
			billed_hours?: ZohoBillingProjectsBilledHours | null;
			un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
			non_billable_hours?: ZohoBillingProjectsNonBillableHours | null;
			status?: ZohoBillingProjectsStatus | null;
			is_billable?: ZohoBillingProjectsIsBillable | null;
			task_custom_fields?: ZohoBillingProjectsTaskCustomFields | null;
		}> | null;
	} | null;
};

export type ZohoBillingProjectsGetATaskResponse = {
	code?: number | null;
	message?: string | null;
	task?: {
		project_id?: ZohoBillingProjectsProjectId | null;
		project_name?: ZohoBillingProjectsProjectName | null;
		task_id?: ZohoBillingProjectsTaskId | null;
		task_name?: ZohoBillingProjectsTaskName | null;
		description?: ZohoBillingProjectsDescription | null;
		rate?: ZohoBillingProjectsRate | null;
		status?: ZohoBillingProjectsStatus | null;
		is_billable?: ZohoBillingProjectsIsBillable | null;
	} | null;
};

export type ZohoBillingProjectsGetAUserResponse = {
	code?: number | null;
	message?: string | null;
	/** Users of a project */
	users?: {
		user_id?: ZohoBillingProjectsUserId | null;
		is_current_user?: ZohoBillingProjectsIsCurrentUser | null;
		user_name?: ZohoBillingProjectsUserName | null;
		email?: ZohoBillingProjectsEmail | null;
		user_role?: ZohoBillingProjectsUserRole | null;
	} | null;
};

/** attached bills, receipts etc. */
export type ZohoBillingProjectsHasAttachment = boolean;

export type ZohoBillingProjectsInviteUserResponse = {
	code?: number | null;
	message?: string | null;
	/** Users of a project */
	users?: Array<{
		user_id?: ZohoBillingProjectsUserId | null;
		user_name?: ZohoBillingProjectsUserName | null;
		email?: ZohoBillingProjectsEmail | null;
		user_role?: ZohoBillingProjectsUserRole | null;
		is_current_user?: ZohoBillingProjectsIsCurrentUser | null;
	}> | null;
};

/** ID of the invoice generated for the project */
export type ZohoBillingProjectsInvoiceId = string;

/** Serial Number of the invoice */
export type ZohoBillingProjectsInvoiceNumber = string;

/** Boolean to check if a task or expense is billable in a project */
export type ZohoBillingProjectsIsBillable = boolean;

/** Indicates if the user is current user */
export type ZohoBillingProjectsIsCurrentUser = boolean;

export type ZohoBillingProjectsListCommentsResponse = {
	code?: number | null;
	message?: string | null;
	comments?: Array<{
		comment_id?: ZohoBillingProjectsCommentId | null;
		project_id?: ZohoBillingProjectsProjectId | null;
		description?: ZohoBillingProjectsDescription | null;
		commented_by_id?: ZohoBillingProjectsCommentedById | null;
		commented_by?: ZohoBillingProjectsCommentedBy | null;
		is_current_user?: ZohoBillingProjectsIsCurrentUser | null;
		date?: ZohoBillingProjectsDate | null;
		date_description?: ZohoBillingProjectsDateDescription | null;
		time?: ZohoBillingProjectsTime | null;
	}> | null;
};

export type ZohoBillingProjectsListInvoicesResponse = {
	code?: number | null;
	message?: string | null;
	invoices?: Array<{
		invoice_id?: ZohoBillingProjectsInvoiceId | null;
		customer_name?: ZohoBillingProjectsCustomerName | null;
		status?: ZohoBillingProjectsStatus | null;
		invoice_number?: ZohoBillingProjectsInvoiceNumber | null;
		reference_number?: ZohoBillingProjectsReferenceNumber | null;
		date?: ZohoBillingProjectsDate | null;
		due_date?: ZohoBillingProjectsDueDate | null;
		total?: ZohoBillingProjectsTotal | null;
		balance?: ZohoBillingProjectsBalance | null;
		created_time?: ZohoBillingProjectsCreatedTime | null;
	}> | null;
};

export type ZohoBillingProjectsListProjectsResponse = {
	code?: number | null;
	message?: string | null;
	projects?: Array<{
		project_id?: ZohoBillingProjectsProjectId | null;
		project_name?: ZohoBillingProjectsProjectName | null;
		customer_id?: ZohoBillingProjectsCustomerId | null;
		customer_name?: ZohoBillingProjectsCustomerName | null;
		description?: ZohoBillingProjectsDescription | null;
		status?: ZohoBillingProjectsStatus | null;
		billing_type?: ZohoBillingProjectsBillingType | null;
		rate?: ZohoBillingProjectsRate | null;
		created_time?: ZohoBillingProjectsCreatedTime | null;
		has_attachment?: ZohoBillingProjectsHasAttachment | null;
		total_hours?: ZohoBillingProjectsTotalHours | null;
		billable_hours?: ZohoBillingProjectsBillableHours | null;
	}> | null;
};

export type ZohoBillingProjectsListTasksResponse = {
	code?: number | null;
	message?: string | null;
	tasks?: Array<{
		project_id?: ZohoBillingProjectsProjectId | null;
		task_id?: ZohoBillingProjectsTaskId | null;
		currency_id?: ZohoBillingProjectsCurrencyId | null;
		customer_id?: ZohoBillingProjectsCustomerId | null;
		task_name?: ZohoBillingProjectsTaskName | null;
		project_name?: ZohoBillingProjectsProjectName | null;
		customer_name?: ZohoBillingProjectsCustomerName | null;
		billed_hours?: ZohoBillingProjectsBilledHours | null;
		log_time?: ZohoBillingProjectsLogTime | null;
		un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
	}> | null;
};

export type ZohoBillingProjectsListUsersResponse = {
	code?: number | null;
	message?: string | null;
	users?: Array<{
		user_id?: ZohoBillingProjectsUserId | null;
		is_current_user?: ZohoBillingProjectsIsCurrentUser | null;
		user_name?: ZohoBillingProjectsUserName | null;
		email?: ZohoBillingProjectsEmail | null;
		user_role?: ZohoBillingProjectsUserRole | null;
		status?: ZohoBillingProjectsStatus | null;
		rate?: ZohoBillingProjectsRate | null;
		budget_hours?: ZohoBillingProjectsBudgetHours | null;
	}> | null;
};

/** Total hours logged in the project. */
export type ZohoBillingProjectsLogTime = number;

/** Total value of non-billable expense */
export type ZohoBillingProjectsNonBillableAmount = number;

/** Non-billable project hours */
export type ZohoBillingProjectsNonBillableHours = string;

export type ZohoBillingProjectsPostCommentResponse = {
	code?: number | null;
	message?: string | null;
	/** A short noteon the project */
	comments?: Array<{
		project_id?: ZohoBillingProjectsProjectId | null;
		comment_id?: ZohoBillingProjectsCommentId | null;
		description?: ZohoBillingProjectsDescription | null;
		commented_by_id?: ZohoBillingProjectsCommentedById | null;
		commented_by?: ZohoBillingProjectsCommentedBy | null;
		date?: ZohoBillingProjectsDate | null;
		date_description?: ZohoBillingProjectsDateDescription | null;
		time?: ZohoBillingProjectsTime | null;
	}> | null;
};

/** Name of the project */
export type ZohoBillingProjectsProjectResponse = {
	project_id?: ZohoBillingProjectsProjectId | null;
	project_name?: ZohoBillingProjectsProjectName | null;
	customer_id?: ZohoBillingProjectsCustomerId | null;
	customer_name?: ZohoBillingProjectsCustomerName | null;
	currency_code?: ZohoBillingProjectsCurrencyCode | null;
	description?: ZohoBillingProjectsDescription | null;
	status?: ZohoBillingProjectsStatus | null;
	billing_type?: ZohoBillingProjectsBillingType | null;
	rate?: ZohoBillingProjectsRate | null;
	budget_type?: ZohoBillingProjectsBudgetType | null;
	total_hours?: ZohoBillingProjectsTotalHours | null;
	total_amount?: ZohoBillingProjectsTotalAmount | null;
	billed_hours?: ZohoBillingProjectsBilledHours | null;
	billed_amount?: ZohoBillingProjectsBilledAmount | null;
	un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
	un_billed_amount?: ZohoBillingProjectsUnBilledAmount | null;
	billable_hours?: ZohoBillingProjectsBillableHours | null;
	billable_amount?: ZohoBillingProjectsBillableAmount | null;
	non_billable_hours?: ZohoBillingProjectsNonBillableHours | null;
	non_billable_amount?: ZohoBillingProjectsNonBillableAmount | null;
	created_time?: ZohoBillingProjectsCreatedTime | null;
	show_in_dashboard?: ZohoBillingProjectsShowInDashboard | null;
	/** Tasks comprising a project */
	tasks?: Array<{
		task_id?: ZohoBillingProjectsTaskId | null;
		task_name?: ZohoBillingProjectsTaskName | null;
		description?: ZohoBillingProjectsDescription | null;
		rate?: ZohoBillingProjectsRate | null;
		budget_hours?: ZohoBillingProjectsBudgetHours | null;
		total_hours?: ZohoBillingProjectsTotalHours | null;
		billed_hours?: ZohoBillingProjectsBilledHours | null;
		un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
		non_billable_hours?: ZohoBillingProjectsNonBillableHours | null;
		status?: ZohoBillingProjectsStatus | null;
		is_billable?: ZohoBillingProjectsIsBillable | null;
		task_custom_fields?: ZohoBillingProjectsTaskCustomFields | null;
	}> | null;
	/** Users of a project */
	users?: Array<{
		user_id?: ZohoBillingProjectsUserId | null;
		is_current_user?: ZohoBillingProjectsIsCurrentUser | null;
		user_name?: ZohoBillingProjectsUserName | null;
		email?: ZohoBillingProjectsEmail | null;
		user_role?: ZohoBillingProjectsUserRole | null;
		status?: ZohoBillingProjectsStatus | null;
		rate?: ZohoBillingProjectsRate | null;
		budget_hours?: ZohoBillingProjectsBudgetHours | null;
		total_hours?: ZohoBillingProjectsTotalHours | null;
		billed_hours?: ZohoBillingProjectsBilledHours | null;
		un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
	}> | null;
};

/** Unoque ID of the project */
export type ZohoBillingProjectsProjectId = string;

/** Name of the project. <code>Maximum length [100]</code> */
export type ZohoBillingProjectsProjectName = string;

/** Total project cost */
export type ZohoBillingProjectsRate = number;

/** Refernce number of a transaction */
export type ZohoBillingProjectsReferenceNumber = string;

/** To check if dashboard view is available for project */
export type ZohoBillingProjectsShowInDashboard = boolean;

/** Project Status */
export type ZohoBillingProjectsStatus = string;

export type ZohoBillingProjectsTaskResponse = {
	project_id?: ZohoBillingProjectsProjectId | null;
	task_id?: ZohoBillingProjectsTaskId | null;
	currency_id?: ZohoBillingProjectsCurrencyId | null;
	customer_id?: ZohoBillingProjectsCustomerId | null;
	task_name?: ZohoBillingProjectsTaskName | null;
	project_name?: ZohoBillingProjectsProjectName | null;
	customer_name?: ZohoBillingProjectsCustomerName | null;
	billed_hours?: ZohoBillingProjectsBilledHours | null;
	log_time?: ZohoBillingProjectsLogTime | null;
	un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
};

/** Additional fields to describe task */
export type ZohoBillingProjectsTaskCustomFields = string;

/** ID of the task(s) performed in a project */
export type ZohoBillingProjectsTaskId = string;

/** Name of the task performed in a project */
export type ZohoBillingProjectsTaskName = string;

/** Time of the comment */
export type ZohoBillingProjectsTime = string;

/** Total invoice amount */
export type ZohoBillingProjectsTotal = string;

/** Total cost of the project */
export type ZohoBillingProjectsTotalAmount = number;

/** Total hours spent on project */
export type ZohoBillingProjectsTotalHours = string;

/** Total value of Unbilled expense of the project */
export type ZohoBillingProjectsUnBilledAmount = number;

/** Hours of the project that cannot be billed */
export type ZohoBillingProjectsUnBilledHours = string;

export type ZohoBillingProjectsUpdateAProjectResponse = {
	code?: number | null;
	message?: string | null;
	/** Name of the project */
	project?: {
		project_id?: ZohoBillingProjectsProjectId | null;
		project_name?: ZohoBillingProjectsProjectName | null;
		customer_id?: ZohoBillingProjectsCustomerId | null;
		customer_name?: ZohoBillingProjectsCustomerName | null;
		currency_code?: ZohoBillingProjectsCurrencyCode | null;
		description?: ZohoBillingProjectsDescription | null;
		status?: ZohoBillingProjectsStatus | null;
		billing_type?: ZohoBillingProjectsBillingType | null;
		rate?: ZohoBillingProjectsRate | null;
		budget_type?: ZohoBillingProjectsBudgetType | null;
		total_hours?: ZohoBillingProjectsTotalHours | null;
		total_amount?: ZohoBillingProjectsTotalAmount | null;
		billed_hours?: ZohoBillingProjectsBilledHours | null;
		billed_amount?: ZohoBillingProjectsBilledAmount | null;
		un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
		un_billed_amount?: ZohoBillingProjectsUnBilledAmount | null;
		billable_hours?: ZohoBillingProjectsBillableHours | null;
		billable_amount?: ZohoBillingProjectsBillableAmount | null;
		non_billable_hours?: ZohoBillingProjectsNonBillableHours | null;
		non_billable_amount?: ZohoBillingProjectsNonBillableAmount | null;
		created_time?: ZohoBillingProjectsCreatedTime | null;
		show_in_dashboard?: ZohoBillingProjectsShowInDashboard | null;
		/** Tasks comprising a project */
		tasks?: Array<{
			task_id?: ZohoBillingProjectsTaskId | null;
			task_name?: ZohoBillingProjectsTaskName | null;
			description?: ZohoBillingProjectsDescription | null;
			rate?: ZohoBillingProjectsRate | null;
			budget_hours?: ZohoBillingProjectsBudgetHours | null;
			total_hours?: ZohoBillingProjectsTotalHours | null;
			billed_hours?: ZohoBillingProjectsBilledHours | null;
			un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
			non_billable_hours?: ZohoBillingProjectsNonBillableHours | null;
			status?: ZohoBillingProjectsStatus | null;
			is_billable?: ZohoBillingProjectsIsBillable | null;
			task_custom_fields?: ZohoBillingProjectsTaskCustomFields | null;
		}> | null;
		/** Users of a project */
		users?: Array<{
			user_id?: ZohoBillingProjectsUserId | null;
			is_current_user?: ZohoBillingProjectsIsCurrentUser | null;
			user_name?: ZohoBillingProjectsUserName | null;
			email?: ZohoBillingProjectsEmail | null;
			user_role?: ZohoBillingProjectsUserRole | null;
			status?: ZohoBillingProjectsStatus | null;
			rate?: ZohoBillingProjectsRate | null;
			budget_hours?: ZohoBillingProjectsBudgetHours | null;
			total_hours?: ZohoBillingProjectsTotalHours | null;
			billed_hours?: ZohoBillingProjectsBilledHours | null;
			un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
		}> | null;
	} | null;
};

export type ZohoBillingProjectsUpdateATaskResponse = {
	code?: number | null;
	message?: string | null;
	task?: {
		project_id?: ZohoBillingProjectsProjectId | null;
		task_id?: ZohoBillingProjectsTaskId | null;
		currency_id?: ZohoBillingProjectsCurrencyId | null;
		customer_id?: ZohoBillingProjectsCustomerId | null;
		task_name?: ZohoBillingProjectsTaskName | null;
		project_name?: ZohoBillingProjectsProjectName | null;
		customer_name?: ZohoBillingProjectsCustomerName | null;
		billed_hours?: ZohoBillingProjectsBilledHours | null;
		log_time?: ZohoBillingProjectsLogTime | null;
		un_billed_hours?: ZohoBillingProjectsUnBilledHours | null;
	} | null;
};

export type ZohoBillingProjectsUpdateUserResponse = {
	code?: number | null;
	message?: string | null;
	/** Users of a project */
	users?: Array<{
		user_id?: ZohoBillingProjectsUserId | null;
		user_name?: ZohoBillingProjectsUserName | null;
		email?: ZohoBillingProjectsEmail | null;
		user_role?: ZohoBillingProjectsUserRole | null;
		is_current_user?: ZohoBillingProjectsIsCurrentUser | null;
	}> | null;
};

/** ID of the user to be added to the project. */
export type ZohoBillingProjectsUserId = string;

/** Name of the user. <code>Maximum length [200]</code> */
export type ZohoBillingProjectsUserName = string;

/** Role to be assigned. Allowed Values: <code>staff</code>, <code>admin</code> and <code>timesheetstaff</code> */
export type ZohoBillingProjectsUserRole = string;

/** The date of acceptance of the quotes */
export type ZohoBillingQuotesAcceptedDate = string;

export type ZohoBillingQuotesAddCommentsResponse = {
	code?: number | null;
	message?: string | null;
};

/** Billing address for the quote */
export type ZohoBillingQuotesAddress = string;

/** Adjustments made to the invoice. */
export type ZohoBillingQuotesAdjustment = number;

/** Customize the adjustment description. E.g. Rounding off value. */
export type ZohoBillingQuotesAdjustmentDescription = string;

/** Indicates whether payments for the subscription should be collected automatically. When true, the customer's saved payment method is charged automatically at each renewal. When false, payment must be made manually through offline methods. */
export type ZohoBillingQuotesAutoCollect = boolean;

/** base currency rate */
export type ZohoBillingQuotesBcyRate = number;

/** The billing address of the customer */
export type ZohoBillingQuotesBillingAddress = {
	address?: ZohoBillingQuotesAddress | null;
	city?: ZohoBillingQuotesCity | null;
	state?: ZohoBillingQuotesState | null;
	zip?: ZohoBillingQuotesZip | null;
	country?: ZohoBillingQuotesCountry | null;
	fax?: ZohoBillingQuotesFax | null;
};

/** Number of billing cycles for which the subscription should run. The plan's billing cycle value is used by default. Pass a different value here to override it. Set to -1 for unlimited billing cycles. */
export type ZohoBillingQuotesBillingCycles = number;

/** Body/content of an email has to be sent. */
export type ZohoBillingQuotesBody = string;

export type ZohoBillingQuotesBulkExportEstimatesResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingQuotesBulkPrintEstimatesResponse = {
	code?: number | null;
	message?: string | null;
};

/** Determines when the setup fee is invoiced. When true, the setup fee is invoiced separately as soon as the trial begins. When false or not mentioned, the setup fee is included in the first invoice after the trial ends. */
export type ZohoBillingQuotesCanChargeSetupFeeImmediately = boolean;

/** City of the customer's billing address. */
export type ZohoBillingQuotesCity = string;

/** Time when the client viewed the quote */
export type ZohoBillingQuotesClientViewedTime = string;

/** The ID of the comment */
export type ZohoBillingQuotesCommentId = string;

/** Type of comment made */
export type ZohoBillingQuotesCommentType = string;

/** Name of the person who has commented */
export type ZohoBillingQuotesCommentedBy = string;

/** Comment by comment ID */
export type ZohoBillingQuotesCommentedById = string;

/** Preferred modes of communication for the contact person at transaction level. */
export type ZohoBillingQuotesCommunicationPreference = {
	is_email_enabled?: ZohoBillingQuotesIsEmailEnabled | null;
	is_sms_enabled?: ZohoBillingQuotesIsSmsEnabled | null;
	is_whatsapp_enabled?: ZohoBillingQuotesIsWhatsappEnabled | null;
};

/** Email ID of the Contact Person. */
export type ZohoBillingQuotesContactPersonEmail = string;

/** First Name of the Contact Person. */
export type ZohoBillingQuotesContactPersonFirstName = string;

/** Unique ID of the contact person */
export type ZohoBillingQuotesContactPersonId = string;

/** Last Name of the Contact Person. */
export type ZohoBillingQuotesContactPersonLastName = string;

/** Mobile Number of the Contact Person. */
export type ZohoBillingQuotesContactPersonMobile = string;

/** Name of the Contact Person. */
export type ZohoBillingQuotesContactPersonName = string;

/** Phone Number of the Contact Person. */
export type ZohoBillingQuotesContactPersonPhone = string;

/** Contact persons associated with the transaction. */
export type ZohoBillingQuotesContactPersonsAssociated = Array<{
	contact_person_id?: ZohoBillingQuotesContactPersonId | null;
	contact_person_name?: ZohoBillingQuotesContactPersonName | null;
	first_name?: ZohoBillingQuotesContactPersonFirstName | null;
	last_name?: ZohoBillingQuotesContactPersonLastName | null;
	contact_person_email?: ZohoBillingQuotesContactPersonEmail | null;
	phone?: ZohoBillingQuotesContactPersonPhone | null;
	mobile?: ZohoBillingQuotesContactPersonMobile | null;
	communication_preference?: ZohoBillingQuotesCommunicationPreference | null;
}>;

/** Country of the customer's billing address. */
export type ZohoBillingQuotesCountry = string;

/** The coupon currently applied to the subscription quote, if any. Contains details about the coupon and the resulting price adjustment. <code>coupon_code</code>, <code>coupon_name</code>, <code>discount_amount</code> and <code>coupon_amount</code> applied to the invoice total. */
export type ZohoBillingQuotesCoupon = {
	/** The unique code used to apply the coupon. */
	coupon_code?: string | null;
	/** Display name of the coupon as configured in the product. This is the label shown in the UI and on invoices, different from the coupon code. */
	coupon_name?: string | null;
	/** The amount deducted from the quote's invoice total as a result of applying this coupon which will be applied to the subscription, if accepted. */
	discount_amount?: number | null;
	/** The original value of the coupon as configured. */
	coupon_amount?: number | null;
};

export type ZohoBillingQuotesCreateAnEstimateResponse = {
	code?: number | null;
	message?: string | null;
	estimate?: ZohoBillingQuotesEstimateResponse | null;
};

/** The time of creation of the quote */
export type ZohoBillingQuotesCreatedTime = string;

/** Currency code of the currency in which the customer wants to pay. If currency_code is not specified here, the currency chosen in your Zoho Billing organization will be used for billing. currency_id and currency_symbol are set automatically in accordance to the currency_code. */
export type ZohoBillingQuotesCurrencyCode = string;

/** The Unique ID of the customer */
export type ZohoBillingQuotesCurrencyId = string;

/** Custom fields for a quote. */
export type ZohoBillingQuotesCustomFields = Array<{
	customfield_id?: ZohoBillingQuotesCustomfieldId | null;
	data_type?: ZohoBillingQuotesDataType | null;
	index?: ZohoBillingQuotesIndex | null;
	label?: ZohoBillingQuotesLabel | null;
	show_on_pdf?: ZohoBillingQuotesShowOnPdf | null;
	show_in_all_pdf?: ZohoBillingQuotesShowInAllPdf | null;
	value?: ZohoBillingQuotesValue | null;
}>;

/** Customer ID on the quote. */
export type ZohoBillingQuotesCustomerId = string;

/** Name of the Customer to whom the quote is sent. */
export type ZohoBillingQuotesCustomerName = string;

/** Unique ID of the custom field */
export type ZohoBillingQuotesCustomfieldId = string;

/** Data type of the custom field */
export type ZohoBillingQuotesDataType = string;

/** Date on the quote. */
export type ZohoBillingQuotesDate = string;

/** Number of days since the comment has been made */
export type ZohoBillingQuotesDateDescription = string;

/** The date of declination of the quotes */
export type ZohoBillingQuotesDeclinedDate = string;

export type ZohoBillingQuotesDeleteACommentResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingQuotesDeleteAnEstimateResponse = {
	code?: number | null;
	message?: string | null;
};

/** The description of the line items */
export type ZohoBillingQuotesDescription = string;

/** Discount applied to the estimate, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
export type ZohoBillingQuotesDiscount = number;

/** The discount amount on the line item */
export type ZohoBillingQuotesDiscountAmount = number;

/** How the discount is specified. Allowed values are entity_level or item_level.Allowed Values: <code>entity_level</code> and <code>item_level</code> */
export type ZohoBillingQuotesDiscountType = string;

/** Email ID of the contact */
export type ZohoBillingQuotesEmail = string;

export type ZohoBillingQuotesEmailAnEstimateResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingQuotesEmailMultipleEstimatesResponse = {
	code?: number | null;
	message?: string | null;
};

/** Determines when the quoted subscription changes should take effect. When false, changes take effect as soon as the quote is accepted. When true, changes are queued and applied only at the next renewal. Default is false. */
export type ZohoBillingQuotesEndOfTerm = boolean;

/** Error list */
export type ZohoBillingQuotesErrorList = Array<string>;

/** quote to be created */
export type ZohoBillingQuotesEstimateResponse = {
	estimate_id?: ZohoBillingQuotesEstimateId | null;
	estimate_number?: ZohoBillingQuotesEstimateNumber | null;
	date?: ZohoBillingQuotesDate | null;
	reference_number?: ZohoBillingQuotesReferenceNumber | null;
	is_pre_gst?: ZohoBillingQuotesIsPreGst | null;
	place_of_supply?: ZohoBillingQuotesPlaceOfSupply | null;
	gst_no?: ZohoBillingQuotesGstNo | null;
	gst_treatment?: ZohoBillingQuotesGstTreatment | null;
	tax_treatment?: ZohoBillingQuotesTaxTreatment | null;
	status?: ZohoBillingQuotesStatus | null;
	customer_id?: ZohoBillingQuotesCustomerId | null;
	customer_name?: ZohoBillingQuotesCustomerName | null;
	contact_persons_associated?: ZohoBillingQuotesContactPersonsAssociated | null;
	currency_id?: ZohoBillingQuotesCurrencyId | null;
	currency_code?: ZohoBillingQuotesCurrencyCode | null;
	exchange_rate?: ZohoBillingQuotesExchangeRate | null;
	expiry_date?: ZohoBillingQuotesExpiryDate | null;
	discount?: ZohoBillingQuotesDiscount | null;
	is_discount_before_tax?: ZohoBillingQuotesIsDiscountBeforeTax | null;
	discount_type?: ZohoBillingQuotesDiscountType | null;
	is_inclusive_tax?: ZohoBillingQuotesIsInclusiveTax | null;
	line_items?: ZohoBillingQuotesLineItems | null;
	shipping_charge?: ZohoBillingQuotesShippingCharge | null;
	adjustment?: ZohoBillingQuotesAdjustment | null;
	adjustment_description?: ZohoBillingQuotesAdjustmentDescription | null;
	sub_total?: ZohoBillingQuotesSubTotal | null;
	total?: ZohoBillingQuotesTotal | null;
	tax_total?: ZohoBillingQuotesTaxTotal | null;
	price_precision?: ZohoBillingQuotesPricePrecision | null;
	taxes?: ZohoBillingQuotesTaxes | null;
	billing_address?: ZohoBillingQuotesBillingAddress | null;
	shipping_address?: ZohoBillingQuotesShippingAddress | null;
	notes?: ZohoBillingQuotesNotes | null;
	terms?: ZohoBillingQuotesTerms | null;
	custom_fields?: ZohoBillingQuotesCustomFields | null;
	template_id?: ZohoBillingQuotesTemplateId | null;
	template_name?: ZohoBillingQuotesTemplateName | null;
	created_time?: ZohoBillingQuotesCreatedTime | null;
	last_modified_time?: ZohoBillingQuotesLastModifiedTime | null;
	salesperson_id?: ZohoBillingQuotesSalespersonId | null;
	salesperson_name?: ZohoBillingQuotesSalespersonName | null;
	project?: ZohoBillingQuotesProject | null;
	estimate_type?: ZohoBillingQuotesEstimateType | null;
	subscription_ids?: ZohoBillingQuotesSubscriptionIds | null;
	subscription_id?: ZohoBillingQuotesSubscriptionId | null;
	subscription_number?: ZohoBillingQuotesSubscriptionNumber | null;
	coupon?: ZohoBillingQuotesCoupon | null;
	billing_cycles?: ZohoBillingQuotesBillingCycles | null;
	trial_days?: ZohoBillingQuotesTrialDays | null;
	can_charge_setup_fee_immediately?: ZohoBillingQuotesCanChargeSetupFeeImmediately | null;
	auto_collect?: ZohoBillingQuotesAutoCollect | null;
	end_of_term?: ZohoBillingQuotesEndOfTerm | null;
};

/** The unique id of a particular quote */
export type ZohoBillingQuotesEstimateId = string;

/** quote Serial number. */
export type ZohoBillingQuotesEstimateNumber = string;

/** Defines the purpose of the quote, whether it covers a new subscription or modifications to an existing one. For a new subscription quote, set this to new_subscription. For an update subscription quote, set this to update_subscription. Allowed Values: <code>new_subscription</code>,… */
export type ZohoBillingQuotesEstimateType = string;

/** Foreign Exchange rate of the currency. */
export type ZohoBillingQuotesExchangeRate = number;

/** The date of expiration of the quotes */
export type ZohoBillingQuotesExpiryDate = string;

/** Customer's fax number. */
export type ZohoBillingQuotesFax = string;

/** The name of the file to be attached */
export type ZohoBillingQuotesFileName = string;

/** First name of the contact person */
export type ZohoBillingQuotesFirstName = string;

export type ZohoBillingQuotesGetAnEstimateResponse = {
	code?: number | null;
	message?: string | null;
	/** Quote to be created */
	estimate?: {
		estimate_id?: ZohoBillingQuotesEstimateId | null;
		estimate_number?: ZohoBillingQuotesEstimateNumber | null;
		date?: ZohoBillingQuotesDate | null;
		reference_number?: ZohoBillingQuotesReferenceNumber | null;
		is_pre_gst?: ZohoBillingQuotesIsPreGst | null;
		place_of_supply?: ZohoBillingQuotesPlaceOfSupply | null;
		gst_no?: ZohoBillingQuotesGstNo | null;
		gst_treatment?: ZohoBillingQuotesGstTreatment | null;
		tax_treatment?: ZohoBillingQuotesTaxTreatment | null;
		status?: ZohoBillingQuotesStatus | null;
		customer_id?: ZohoBillingQuotesCustomerId | null;
		customer_name?: ZohoBillingQuotesCustomerName | null;
		contact_persons_associated?: ZohoBillingQuotesContactPersonsAssociated | null;
		currency_id?: ZohoBillingQuotesCurrencyId | null;
		currency_code?: ZohoBillingQuotesCurrencyCode | null;
		exchange_rate?: ZohoBillingQuotesExchangeRate | null;
		expiry_date?: ZohoBillingQuotesExpiryDate | null;
		discount?: ZohoBillingQuotesDiscount | null;
		is_discount_before_tax?: ZohoBillingQuotesIsDiscountBeforeTax | null;
		discount_type?: ZohoBillingQuotesDiscountType | null;
		is_inclusive_tax?: ZohoBillingQuotesIsInclusiveTax | null;
		is_viewed_by_client?: ZohoBillingQuotesIsViewedByClient | null;
		client_viewed_time?: ZohoBillingQuotesClientViewedTime | null;
		line_items?: ZohoBillingQuotesLineItems | null;
		shipping_charge?: ZohoBillingQuotesShippingCharge | null;
		adjustment?: ZohoBillingQuotesAdjustment | null;
		adjustment_description?: ZohoBillingQuotesAdjustmentDescription | null;
		sub_total?: ZohoBillingQuotesSubTotal | null;
		total?: ZohoBillingQuotesTotal | null;
		tax_total?: ZohoBillingQuotesTaxTotal | null;
		price_precision?: ZohoBillingQuotesPricePrecision | null;
		taxes?: ZohoBillingQuotesTaxes | null;
		billing_address?: ZohoBillingQuotesBillingAddress | null;
		shipping_address?: ZohoBillingQuotesShippingAddress | null;
		custom_fields?: ZohoBillingQuotesCustomFields | null;
		template_id?: ZohoBillingQuotesTemplateId | null;
		template_name?: ZohoBillingQuotesTemplateName | null;
		created_time?: ZohoBillingQuotesCreatedTime | null;
		last_modified_time?: ZohoBillingQuotesLastModifiedTime | null;
		salesperson_id?: ZohoBillingQuotesSalespersonId | null;
		salesperson_name?: ZohoBillingQuotesSalespersonName | null;
		project?: ZohoBillingQuotesProject | null;
		estimate_type?: ZohoBillingQuotesEstimateType | null;
		subscription_ids?: ZohoBillingQuotesSubscriptionIds | null;
		subscription_id?: ZohoBillingQuotesSubscriptionId | null;
		subscription_number?: ZohoBillingQuotesSubscriptionNumber | null;
		coupon?: ZohoBillingQuotesCoupon | null;
		billing_cycles?: ZohoBillingQuotesBillingCycles | null;
		trial_days?: ZohoBillingQuotesTrialDays | null;
		can_charge_setup_fee_immediately?: ZohoBillingQuotesCanChargeSetupFeeImmediately | null;
		auto_collect?: ZohoBillingQuotesAutoCollect | null;
		end_of_term?: ZohoBillingQuotesEndOfTerm | null;
	} | null;
};

export type ZohoBillingQuotesGetEstimateEmailContentResponse = {
	code?: number | null;
	message?: string | null;
	body?: ZohoBillingQuotesBody | null;
	error_list?: ZohoBillingQuotesErrorList | null;
	subject?: ZohoBillingQuotesSubject | null;
	/** Email template used in the quote */
	emailtemplates?: Array<{
		/** Selected email context */
		selected?: boolean | null;
		/** Name of the email receiver */
		name?: string | null;
		/** ID of the Email Template used */
		email_template_id?: string | null;
	}> | null;
	/** Email recepients */
	to_contacts?: Array<{
		first_name?: ZohoBillingQuotesFirstName | null;
		selected?: ZohoBillingQuotesSelected | null;
		phone?: ZohoBillingQuotesPhone | null;
		email?: ZohoBillingQuotesEmail | null;
		last_name?: ZohoBillingQuotesLastName | null;
		salutation?: ZohoBillingQuotesSalutation | null;
		contact_person_id?: ZohoBillingQuotesContactPersonId | null;
		mobile?: ZohoBillingQuotesMobile | null;
	}> | null;
	file_name?: ZohoBillingQuotesFileName | null;
	/** Emails received */
	from_emails?: Array<{
		/** Name of the user */
		user_name?: string | null;
		/** Selected email recepients */
		selected?: boolean | null;
		email?: ZohoBillingQuotesEmail | null;
	}> | null;
	customer_id?: ZohoBillingQuotesCustomerId | null;
};

/** 15 digit GST identification number of the customer. */
export type ZohoBillingQuotesGstNo = string;

/** Choose whether the contact is GST registered/unregistered/consumer/overseas. Allowed values are <code> business_gst </code> , <code> business_none </code> , <code> overseas </code> , <code> consumer </code>. */
export type ZohoBillingQuotesGstTreatment = string;

/** To check for any attachment */
export type ZohoBillingQuotesHasAttachment = boolean;

/** An index for the custom field. */
export type ZohoBillingQuotesIndex = number;

/** Used to specify how the discount has to applied. Either before or after the calculation of tax. */
export type ZohoBillingQuotesIsDiscountBeforeTax = boolean;

/** Used to check if Email communication preference is enabled for the contact person at transaction level. */
export type ZohoBillingQuotesIsEmailEnabled = boolean;

/** Used to specify whether the line item rates are inclusive or exclusive of tax. */
export type ZohoBillingQuotesIsInclusiveTax = boolean;

/** Applicable for transactions that fall before july 1, 2017 */
export type ZohoBillingQuotesIsPreGst = boolean;

/** Used to check if SMS communication preference is enabled for the contact person at transaction level. */
export type ZohoBillingQuotesIsSmsEnabled = boolean;

/** To see view status, if viewed by client the quote from the portal or not */
export type ZohoBillingQuotesIsViewedByClient = boolean;

/** Used to check if WhatsApp communication preference is enabled for the contact person at transaction level. */
export type ZohoBillingQuotesIsWhatsappEnabled = boolean;

/** Unique ID of the item. */
export type ZohoBillingQuotesItemId = string;

/** The order of the line item_order */
export type ZohoBillingQuotesItemOrder = number;

/** The total amount of the line items */
export type ZohoBillingQuotesItemTotal = number;

/** Label for the quote */
export type ZohoBillingQuotesLabel = string;

/** Last date of modification in quote */
export type ZohoBillingQuotesLastModifiedTime = string;

/** Last name of the contact person */
export type ZohoBillingQuotesLastName = string;

/** Line items of an quote. */
export type ZohoBillingQuotesLineItems = Array<{
	item_id?: ZohoBillingQuotesItemId | null;
	name?: ZohoBillingQuotesName | null;
	description?: ZohoBillingQuotesDescription | null;
	item_order?: ZohoBillingQuotesItemOrder | null;
	bcy_rate?: ZohoBillingQuotesBcyRate | null;
	rate?: ZohoBillingQuotesRate | null;
	quantity?: ZohoBillingQuotesQuantity | null;
	unit?: ZohoBillingQuotesUnit | null;
	discount_amount?: ZohoBillingQuotesDiscountAmount | null;
	discount?: ZohoBillingQuotesDiscount | null;
	tax_id?: ZohoBillingQuotesTaxId | null;
	tax_name?: ZohoBillingQuotesTaxName | null;
	tax_type?: ZohoBillingQuotesTaxType | null;
	tax_percentage?: ZohoBillingQuotesTaxPercentage | null;
	item_total?: ZohoBillingQuotesItemTotal | null;
}>;

export type ZohoBillingQuotesListEstimateCommentsAndHistoryResponse = {
	code?: number | null;
	message?: string | null;
	comments?: Array<{
		comment_id?: ZohoBillingQuotesCommentId | null;
		estimate_id?: ZohoBillingQuotesEstimateId | null;
		/** A short note on the estimate comments */
		description?: string | null;
		commented_by_id?: ZohoBillingQuotesCommentedById | null;
		commented_by?: ZohoBillingQuotesCommentedBy | null;
		comment_type?: ZohoBillingQuotesCommentType | null;
		date?: ZohoBillingQuotesDate | null;
		date_description?: ZohoBillingQuotesDateDescription | null;
		time?: ZohoBillingQuotesTime | null;
		operation_type?: ZohoBillingQuotesOperationType | null;
		transaction_id?: ZohoBillingQuotesTransactionId | null;
		transaction_type?: ZohoBillingQuotesTransactionType | null;
	}> | null;
};

export type ZohoBillingQuotesListEstimateTemplatesResponse = {
	code?: number | null;
	message?: string | null;
	/** Template used for the quote */
	templates?: {
		template_name?: ZohoBillingQuotesTemplateName | null;
		template_id?: ZohoBillingQuotesTemplateId | null;
		template_type?: ZohoBillingQuotesTemplateType | null;
	} | null;
};

export type ZohoBillingQuotesListEstimatesResponse = {
	code?: number | null;
	message?: string | null;
	estimates?: Array<{
		estimate_id?: ZohoBillingQuotesEstimateId | null;
		customer_name?: ZohoBillingQuotesCustomerName | null;
		customer_id?: ZohoBillingQuotesCustomerId | null;
		status?: ZohoBillingQuotesStatus | null;
		estimate_number?: ZohoBillingQuotesEstimateNumber | null;
		reference_number?: ZohoBillingQuotesReferenceNumber | null;
		date?: ZohoBillingQuotesDate | null;
		currency_id?: ZohoBillingQuotesCurrencyId | null;
		currency_code?: ZohoBillingQuotesCurrencyCode | null;
		total?: ZohoBillingQuotesTotal | null;
		created_time?: ZohoBillingQuotesCreatedTime | null;
		last_modified_time?: ZohoBillingQuotesLastModifiedTime | null;
		accepted_date?: ZohoBillingQuotesAcceptedDate | null;
		declined_date?: ZohoBillingQuotesDeclinedDate | null;
		expiry_date?: ZohoBillingQuotesExpiryDate | null;
		has_attachment?: ZohoBillingQuotesHasAttachment | null;
		is_viewed_by_client?: ZohoBillingQuotesIsViewedByClient | null;
		client_viewed_time?: ZohoBillingQuotesClientViewedTime | null;
	}> | null;
};

export type ZohoBillingQuotesMarkAnEstimateAsAcceptedResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingQuotesMarkAnEstimateAsDeclinedResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingQuotesMarkAnEstimateAsSentResponse = {
	code?: number | null;
	message?: string | null;
};

/** mobile number of the contact person */
export type ZohoBillingQuotesMobile = string;

/** The name of the line item */
export type ZohoBillingQuotesName = string;

/** The notes added below expressing gratitude or for conveying some information. */
export type ZohoBillingQuotesNotes = string;

/** Type of operation on quote */
export type ZohoBillingQuotesOperationType = string;

/** phone number of the contact person */
export type ZohoBillingQuotesPhone = string;

/** Place where the goods/services are supplied to. (If not given, <code>place of contact</code> given for the contact will be taken) */
export type ZohoBillingQuotesPlaceOfSupply = string;

/** The precision value on the price */
export type ZohoBillingQuotesPricePrecision = number;

export type ZohoBillingQuotesProject = {
	project_id?: ZohoBillingQuotesProjectId | null;
	project_name?: ZohoBillingQuotesProjectName | null;
};

/** ID of the project */
export type ZohoBillingQuotesProjectId = string;

/** Name of the project. */
export type ZohoBillingQuotesProjectName = string;

/** The quantity of line item */
export type ZohoBillingQuotesQuantity = number;

/** Rate of the line item. */
export type ZohoBillingQuotesRate = number;

/** Transaction reference number. */
export type ZohoBillingQuotesReferenceNumber = string;

/** Unique ID of the sales person */
export type ZohoBillingQuotesSalespersonId = string;

/** Name of the sales person. */
export type ZohoBillingQuotesSalespersonName = string;

/** Salutation for the contact */
export type ZohoBillingQuotesSalutation = string;

/** Boolean check for the email template. Whether selected or not */
export type ZohoBillingQuotesSelected = boolean;

/** The shipping address of the customer */
export type ZohoBillingQuotesShippingAddress = {
	address?: ZohoBillingQuotesAddress | null;
	city?: ZohoBillingQuotesCity | null;
	state?: ZohoBillingQuotesState | null;
	zip?: ZohoBillingQuotesZip | null;
	country?: ZohoBillingQuotesCountry | null;
	fax?: ZohoBillingQuotesFax | null;
};

/** Shipping charges applied to the invoice. */
export type ZohoBillingQuotesShippingCharge = string;

/** Enable/Disable show this custom field on all the pdf */
export type ZohoBillingQuotesShowInAllPdf = ZohoBillingJsonValue;

/** Show exported file in PDF format */
export type ZohoBillingQuotesShowOnPdf = boolean;

/** State of the customer's billing address. */
export type ZohoBillingQuotesState = string;

/** Status of the quote. Allowed Values<code>draft</code>, <code>sent</code>,<code> invoiced </code>, <code>accepted</code>, <code>declined</code> and <code>expired</code> */
export type ZohoBillingQuotesStatus = string;

/** The sub total of the all items */
export type ZohoBillingQuotesSubTotal = number;

/** Subject of an email has to be sent. */
export type ZohoBillingQuotesSubject = string;

/** Unique identifier of the existing subscription for which the quote is being generated. The quote will reflect the pricing changes based on the modifications applied to this subscription. */
export type ZohoBillingQuotesSubscriptionId = string;

/** List of unique IDs of subscriptions associated with the quote. */
export type ZohoBillingQuotesSubscriptionIds = Array<string>;

/** Unique number of the existing subscription for which the quote is being generated. The quote will reflect the pricing changes based on the modifications applied to this subscription. */
export type ZohoBillingQuotesSubscriptionNumber = string;

/** The amount of the tax levied */
export type ZohoBillingQuotesTaxAmount = number;

/** ID of the tax or tax group applied to the quote */
export type ZohoBillingQuotesTaxId = string;

/** The name of the tax */
export type ZohoBillingQuotesTaxName = string;

/** The percentage of tax levied */
export type ZohoBillingQuotesTaxPercentage = number;

/** The total amount of the tax levied */
export type ZohoBillingQuotesTaxTotal = number;

/** VAT treatment for the quote.Allowed Values:</br><code>home_country_mexico</code>,<code>border_region_mexico</code>,<code>non_mexico</code> supported only for <b>MX</b>. */
export type ZohoBillingQuotesTaxTreatment = string;

/** The type of the tax */
export type ZohoBillingQuotesTaxType = string;

/** List of the taxes levied */
export type ZohoBillingQuotesTaxes = Array<{
	tax_name?: ZohoBillingQuotesTaxName | null;
	tax_amount?: ZohoBillingQuotesTaxAmount | null;
}>;

/** ID of the template used for the quote */
export type ZohoBillingQuotesTemplateId = string;

/** Name of the template used */
export type ZohoBillingQuotesTemplateName = string;

/** The type of template used */
export type ZohoBillingQuotesTemplateType = string;

/** Enlist the terms & conditions for quote */
export type ZohoBillingQuotesTerms = string;

/** time when quote was created */
export type ZohoBillingQuotesTime = string;

/** quote total value. */
export type ZohoBillingQuotesTotal = number;

/** ID of the transaction */
export type ZohoBillingQuotesTransactionId = string;

/** Type of the transaction performed */
export type ZohoBillingQuotesTransactionType = string;

/** Number of free trial days provided to a customer subscribed to this plan. This value will override the trial period configured at the plan level. */
export type ZohoBillingQuotesTrialDays = string;

/** Unit of measuring the line item e.g. kgs, Nos. */
export type ZohoBillingQuotesUnit = string;

export type ZohoBillingQuotesUpdateAnEstimateResponse = {
	code?: number | null;
	message?: string | null;
	/** Quote to be created */
	estimate?: {
		estimate_id?: ZohoBillingQuotesEstimateId | null;
		estimate_number?: ZohoBillingQuotesEstimateNumber | null;
		date?: ZohoBillingQuotesDate | null;
		reference_number?: ZohoBillingQuotesReferenceNumber | null;
		is_pre_gst?: ZohoBillingQuotesIsPreGst | null;
		place_of_supply?: ZohoBillingQuotesPlaceOfSupply | null;
		gst_no?: ZohoBillingQuotesGstNo | null;
		gst_treatment?: ZohoBillingQuotesGstTreatment | null;
		tax_treatment?: ZohoBillingQuotesTaxTreatment | null;
		status?: ZohoBillingQuotesStatus | null;
		customer_id?: ZohoBillingQuotesCustomerId | null;
		customer_name?: ZohoBillingQuotesCustomerName | null;
		contact_persons_associated?: ZohoBillingQuotesContactPersonsAssociated | null;
		currency_id?: ZohoBillingQuotesCurrencyId | null;
		currency_code?: ZohoBillingQuotesCurrencyCode | null;
		exchange_rate?: ZohoBillingQuotesExchangeRate | null;
		expiry_date?: ZohoBillingQuotesExpiryDate | null;
		discount?: ZohoBillingQuotesDiscount | null;
		is_discount_before_tax?: ZohoBillingQuotesIsDiscountBeforeTax | null;
		discount_type?: ZohoBillingQuotesDiscountType | null;
		is_inclusive_tax?: ZohoBillingQuotesIsInclusiveTax | null;
		line_items?: ZohoBillingQuotesLineItems | null;
		shipping_charge?: ZohoBillingQuotesShippingCharge | null;
		adjustment?: ZohoBillingQuotesAdjustment | null;
		adjustment_description?: ZohoBillingQuotesAdjustmentDescription | null;
		sub_total?: ZohoBillingQuotesSubTotal | null;
		total?: ZohoBillingQuotesTotal | null;
		tax_total?: ZohoBillingQuotesTaxTotal | null;
		price_precision?: ZohoBillingQuotesPricePrecision | null;
		taxes?: ZohoBillingQuotesTaxes | null;
		billing_address?: ZohoBillingQuotesBillingAddress | null;
		shipping_address?: ZohoBillingQuotesShippingAddress | null;
		notes?: ZohoBillingQuotesNotes | null;
		terms?: ZohoBillingQuotesTerms | null;
		custom_fields?: ZohoBillingQuotesCustomFields | null;
		template_id?: ZohoBillingQuotesTemplateId | null;
		template_name?: ZohoBillingQuotesTemplateName | null;
		created_time?: ZohoBillingQuotesCreatedTime | null;
		last_modified_time?: ZohoBillingQuotesLastModifiedTime | null;
		salesperson_id?: ZohoBillingQuotesSalespersonId | null;
		salesperson_name?: ZohoBillingQuotesSalespersonName | null;
		project?: ZohoBillingQuotesProject | null;
		estimate_type?: ZohoBillingQuotesEstimateType | null;
		subscription_ids?: ZohoBillingQuotesSubscriptionIds | null;
		subscription_id?: ZohoBillingQuotesSubscriptionId | null;
		subscription_number?: ZohoBillingQuotesSubscriptionNumber | null;
		coupon?: ZohoBillingQuotesCoupon | null;
		billing_cycles?: ZohoBillingQuotesBillingCycles | null;
		trial_days?: ZohoBillingQuotesTrialDays | null;
		can_charge_setup_fee_immediately?: ZohoBillingQuotesCanChargeSetupFeeImmediately | null;
		auto_collect?: ZohoBillingQuotesAutoCollect | null;
		end_of_term?: ZohoBillingQuotesEndOfTerm | null;
	} | null;
};

export type ZohoBillingQuotesUpdateCommentResponse = {
	code?: number | null;
	message?: string | null;
	/** Comment on the quote */
	comment?: {
		comment_id?: ZohoBillingQuotesCommentId | null;
		estimate_id?: ZohoBillingQuotesEstimateId | null;
		description?: ZohoBillingQuotesDescription | null;
		commented_by_id?: ZohoBillingQuotesCommentedById | null;
		commented_by?: ZohoBillingQuotesCommentedBy | null;
		date?: ZohoBillingQuotesDate | null;
		date_description?: ZohoBillingQuotesDateDescription | null;
		time?: ZohoBillingQuotesTime | null;
		comment_type?: ZohoBillingQuotesCommentType | null;
	} | null;
};

export type ZohoBillingQuotesUpdateEstimateTemplateResponse = {
	code?: number | null;
	message?: string | null;
};

/** Value for the custom field */
export type ZohoBillingQuotesValue = string;

/** Zip code of the customer's billing address. */
export type ZohoBillingQuotesZip = string;

/** Unique ID of an account */
export type ZohoBillingRecurringExpensesAccountId = string;

/** For which Account the Expense is raised. <code>Maximum length [100]</code> */
export type ZohoBillingRecurringExpensesAccountName = string;

/** This is the ID of the tax applied in case this is an EU - goods expense and acquisition VAT needs to be reported. */
export type ZohoBillingRecurringExpensesAcquisitionVatId = string;

/** Summary of the VAT Acquistion */
export type ZohoBillingRecurringExpensesAcquisitionVatSummary = Array<{
	tax_name?: ZohoBillingRecurringExpensesTaxName | null;
	tax_amount?: ZohoBillingRecurringExpensesTaxAmount | null;
}>;

/** Enter the total acquisition vat. */
export type ZohoBillingRecurringExpensesAcquisitionVatTotal = number;

/** Recurring Expense amount. */
export type ZohoBillingRecurringExpensesAmount = number;

/** Total in base currency */
export type ZohoBillingRecurringExpensesBcyTotal = number;

/** Unique ID of the comment */
export type ZohoBillingRecurringExpensesCommentId = string;

/** Person who added the comment */
export type ZohoBillingRecurringExpensesCommentedBy = string;

/** Filter to view comment by ID */
export type ZohoBillingRecurringExpensesCommentedById = string;

export type ZohoBillingRecurringExpensesCreateARecurringExpenseResponse = {
	code?: number | null;
	message?: string | null;
	recurring_expense?: ZohoBillingRecurringExpensesRecurringExpenseResponse | null;
};

/** Time expense was created */
export type ZohoBillingRecurringExpensesCreatedTime = string;

/** Code to denote th ecurrency used */
export type ZohoBillingRecurringExpensesCurrencyCode = string;

/** Unique ID of the currency used */
export type ZohoBillingRecurringExpensesCurrencyId = string;

/** Custom fields for a recurring-expense. */
export type ZohoBillingRecurringExpensesCustomFields = Array<{
	customfield_id?: ZohoBillingRecurringExpensesCustomfieldId | null;
	value?: ZohoBillingRecurringExpensesValue | null;
}>;

/** Search expenses by customer id. */
export type ZohoBillingRecurringExpensesCustomerId = string;

/** Name of the Custome for which expense is raised. <code>Maximum length [100]</code> */
export type ZohoBillingRecurringExpensesCustomerName = string;

/** Unique identifier of the custom field */
export type ZohoBillingRecurringExpensesCustomfieldId = string;

/** Date of expense creation */
export type ZohoBillingRecurringExpensesDate = string;

export type ZohoBillingRecurringExpensesDeleteARecurringExpenseResponse = {
	code?: number | null;
	message?: string | null;
};

/** Search recurring expenses by description. <code>Maximum length [100]</code> */
export type ZohoBillingRecurringExpensesDescription = string;

/** Place where the goods/services are supplied to. (If not given, organisation's home state will be taken) */
export type ZohoBillingRecurringExpensesDestinationOfSupply = string;

/** Place to where the goods/services are supplied */
export type ZohoBillingRecurringExpensesDestinationOfSupplyState = string;

/** Date on which recurring expense has to expire. Can be left as empty to run forever. <code>Format [yyyy-mm-dd]</code>. */
export type ZohoBillingRecurringExpensesEndDate = string;

/** Foreign exchange rate */
export type ZohoBillingRecurringExpensesExchangeRate = number;

/** Unoque ID of the expense */
export type ZohoBillingRecurringExpensesExpenseId = string;

export type ZohoBillingRecurringExpensesGetARecurringExpenseResponse = {
	code?: number | null;
	message?: string | null;
	recurring_expense?: {
		recurring_expense_id?: ZohoBillingRecurringExpensesRecurringExpenseId | null;
		recurrence_name?: ZohoBillingRecurringExpensesRecurrenceName | null;
		start_date?: ZohoBillingRecurringExpensesStartDate | null;
		end_date?: ZohoBillingRecurringExpensesEndDate | null;
		is_pre_gst?: ZohoBillingRecurringExpensesIsPreGst | null;
		source_of_supply?: ZohoBillingRecurringExpensesSourceOfSupply | null;
		destination_of_supply?: ZohoBillingRecurringExpensesDestinationOfSupply | null;
		gst_no?: ZohoBillingRecurringExpensesGstNo | null;
		gst_treatment?: ZohoBillingRecurringExpensesGstTreatment | null;
		destination_of_supply_state?: ZohoBillingRecurringExpensesDestinationOfSupplyState | null;
		hsn_or_sac?: ZohoBillingRecurringExpensesHsnOrSac | null;
		vat_treatment?: ZohoBillingRecurringExpensesVatTreatment | null;
		reverse_charge_tax_id?: ZohoBillingRecurringExpensesReverseChargeTaxId | null;
		reverse_charge_tax_name?: ZohoBillingRecurringExpensesReverseChargeTaxName | null;
		reverse_charge_tax_percentage?: ZohoBillingRecurringExpensesReverseChargeTaxPercentage | null;
		reverse_charge_tax_amount?: ZohoBillingRecurringExpensesReverseChargeTaxAmount | null;
		is_reverse_charge_applied?: ZohoBillingRecurringExpensesIsReverseChargeApplied | null;
		acquisition_vat_total?: ZohoBillingRecurringExpensesAcquisitionVatTotal | null;
		reverse_charge_vat_total?: ZohoBillingRecurringExpensesReverseChargeVatTotal | null;
		acquisition_vat_summary?: ZohoBillingRecurringExpensesAcquisitionVatSummary | null;
		reverse_charge_vat_summary?: ZohoBillingRecurringExpensesReverseChargeVatSummary | null;
		recurrence_frequency?: ZohoBillingRecurringExpensesRecurrenceFrequency | null;
		repeat_every?: ZohoBillingRecurringExpensesRepeatEvery | null;
		last_created_date?: ZohoBillingRecurringExpensesLastCreatedDate | null;
		next_expense_date?: ZohoBillingRecurringExpensesNextExpenseDate | null;
		account_id?: ZohoBillingRecurringExpensesAccountId | null;
		account_name?: ZohoBillingRecurringExpensesAccountName | null;
		currency_id?: ZohoBillingRecurringExpensesCurrencyId | null;
		currency_code?: ZohoBillingRecurringExpensesCurrencyCode | null;
		exchange_rate?: ZohoBillingRecurringExpensesExchangeRate | null;
		tax_id?: ZohoBillingRecurringExpensesTaxId | null;
		tax_name?: ZohoBillingRecurringExpensesTaxName | null;
		tax_percentage?: ZohoBillingRecurringExpensesTaxPercentage | null;
		tax_amount?: ZohoBillingRecurringExpensesTaxAmount | null;
		sub_total?: ZohoBillingRecurringExpensesSubTotal | null;
		total?: ZohoBillingRecurringExpensesTotal | null;
		bcy_total?: ZohoBillingRecurringExpensesBcyTotal | null;
		amount?: ZohoBillingRecurringExpensesAmount | null;
		description?: ZohoBillingRecurringExpensesDescription | null;
		is_inclusive_tax?: ZohoBillingRecurringExpensesIsInclusiveTax | null;
		is_billable?: ZohoBillingRecurringExpensesIsBillable | null;
		customer_id?: ZohoBillingRecurringExpensesCustomerId | null;
		customer_name?: ZohoBillingRecurringExpensesCustomerName | null;
		status?: ZohoBillingRecurringExpensesStatus | null;
		created_time?: ZohoBillingRecurringExpensesCreatedTime | null;
		last_modified_time?: ZohoBillingRecurringExpensesLastModifiedTime | null;
		project_id?: ZohoBillingRecurringExpensesProjectId | null;
		project_name?: ZohoBillingRecurringExpensesProjectName | null;
		custom_fields?: ZohoBillingRecurringExpensesCustomFields | null;
		line_item?: {
			line_item_id?: ZohoBillingRecurringExpensesLineItemId | null;
			account_id?: ZohoBillingRecurringExpensesAccountId | null;
			account_name?: ZohoBillingRecurringExpensesAccountName | null;
			description?: ZohoBillingRecurringExpensesDescription | null;
			tax_amount?: ZohoBillingRecurringExpensesTaxAmount | null;
			tax_id?: ZohoBillingRecurringExpensesTaxId | null;
			tax_name?: ZohoBillingRecurringExpensesTaxName | null;
			tax_type?: ZohoBillingRecurringExpensesTaxType | null;
			tax_percentage?: ZohoBillingRecurringExpensesTaxPercentage | null;
			item_total?: ZohoBillingRecurringExpensesItemTotal | null;
			item_order?: ZohoBillingRecurringExpensesItemOrder | null;
			hsn_or_sac?: ZohoBillingRecurringExpensesHsnOrSac | null;
			reverse_charge_tax_id?: ZohoBillingRecurringExpensesReverseChargeTaxId | null;
			reverse_charge_tax_name?: ZohoBillingRecurringExpensesReverseChargeTaxName | null;
			reverse_charge_tax_percentage?: ZohoBillingRecurringExpensesReverseChargeTaxPercentage | null;
			reverse_charge_tax_amount?: ZohoBillingRecurringExpensesReverseChargeTaxAmount | null;
		} | null;
	} | null;
};

/** 15 digit GST identification number of the vendor. */
export type ZohoBillingRecurringExpensesGstNo = string;

/** Choose whether the contact is GST registered/unregistered/consumer/overseas. Allowed values are <code> business_gst </code> , <code> business_none </code> , <code> overseas </code> , <code> consumer </code>. */
export type ZohoBillingRecurringExpensesGstTreatment = string;

/** Add HSN/SAC code for your goods/services */
export type ZohoBillingRecurringExpensesHsnOrSac = string;

/** To check if the expense is billable */
export type ZohoBillingRecurringExpensesIsBillable = boolean;

/** To check if the total is inclusive of tax */
export type ZohoBillingRecurringExpensesIsInclusiveTax = boolean;

/** Applicable for transactions that fall before july 1, 2017 */
export type ZohoBillingRecurringExpensesIsPreGst = boolean;

/** Applicable for transactions where you pay reverse charge */
export type ZohoBillingRecurringExpensesIsReverseChargeApplied = boolean;

/** Order of items */
export type ZohoBillingRecurringExpensesItemOrder = string;

/** Total value of items */
export type ZohoBillingRecurringExpensesItemTotal = string;

/** Search recurring expenses by date on when last expense was generated. Variants: <code>last_created_date_start</code>, <code>last_created_date_end</code>, <code>last_created_date_before</code> and <code>last_created_date_after</code> . <code>Format [yyyy-mm-dd]</code> */
export type ZohoBillingRecurringExpensesLastCreatedDate = string;

/** Time the expense was last modified */
export type ZohoBillingRecurringExpensesLastModifiedTime = string;

/** Unique ID of Item listed */
export type ZohoBillingRecurringExpensesLineItemId = string;

export type ZohoBillingRecurringExpensesListChildExpensesCreatedResponse = {
	code?: number | null;
	message?: string | null;
	expensehistory?: Array<{
		expense_id?: ZohoBillingRecurringExpensesExpenseId | null;
		date?: ZohoBillingRecurringExpensesDate | null;
		account_name?: ZohoBillingRecurringExpensesAccountName | null;
		customer_name?: ZohoBillingRecurringExpensesCustomerName | null;
		total?: ZohoBillingRecurringExpensesTotal | null;
		status?: ZohoBillingRecurringExpensesStatus | null;
		vendor_name?: ZohoBillingRecurringExpensesVendorName | null;
		paid_through_account_name?: ZohoBillingRecurringExpensesPaidThroughAccountName | null;
	}> | null;
};

export type ZohoBillingRecurringExpensesListRecurringExpenseHistoryResponse = {
	code?: number | null;
	message?: string | null;
	comments?: Array<{
		comment_id?: ZohoBillingRecurringExpensesCommentId | null;
		recurring_expense_id?: ZohoBillingRecurringExpensesRecurringExpenseId | null;
		description?: ZohoBillingRecurringExpensesDescription | null;
		commented_by_id?: ZohoBillingRecurringExpensesCommentedById | null;
		commented_by?: ZohoBillingRecurringExpensesCommentedBy | null;
		date?: ZohoBillingRecurringExpensesDate | null;
		time?: ZohoBillingRecurringExpensesTime | null;
		operation_type?: ZohoBillingRecurringExpensesOperationType | null;
		transaction_id?: ZohoBillingRecurringExpensesTransactionId | null;
		transaction_type?: ZohoBillingRecurringExpensesTransactionType | null;
	}> | null;
};

export type ZohoBillingRecurringExpensesListRecurringExpensesResponse = {
	code?: number | null;
	message?: string | null;
	recurring_expenses?: Array<{
		recurring_expense_id?: ZohoBillingRecurringExpensesRecurringExpenseId | null;
		recurrence_name?: ZohoBillingRecurringExpensesRecurrenceName | null;
		recurrence_frequency?: ZohoBillingRecurringExpensesRecurrenceFrequency | null;
		repeat_every?: ZohoBillingRecurringExpensesRepeatEvery | null;
		last_created_date?: ZohoBillingRecurringExpensesLastCreatedDate | null;
		next_expense_date?: ZohoBillingRecurringExpensesNextExpenseDate | null;
		account_name?: ZohoBillingRecurringExpensesAccountName | null;
		description?: ZohoBillingRecurringExpensesDescription | null;
		currency_id?: ZohoBillingRecurringExpensesCurrencyId | null;
		currency_code?: ZohoBillingRecurringExpensesCurrencyCode | null;
		total?: ZohoBillingRecurringExpensesTotal | null;
		is_billable?: ZohoBillingRecurringExpensesIsBillable | null;
		customer_name?: ZohoBillingRecurringExpensesCustomerName | null;
		status?: ZohoBillingRecurringExpensesStatus | null;
		custom_fields?: ZohoBillingRecurringExpensesCustomFields | null;
		created_time?: ZohoBillingRecurringExpensesCreatedTime | null;
		last_modified_time?: ZohoBillingRecurringExpensesLastModifiedTime | null;
	}> | null;
};

/** Search recurring expenses by date on which next expense will be generated. Variants: <code>next_expense_date_start</code>, <code>next_expense_date_end</code>, <code>next_expense_date_before</code> and <code>next_expense_date_after</code> . <code>Format [yyyy-mm-dd]</code> */
export type ZohoBillingRecurringExpensesNextExpenseDate = string;

/** Operation on the expense created */
export type ZohoBillingRecurringExpensesOperationType = string;

/** Account from which payment was made */
export type ZohoBillingRecurringExpensesPaidThroughAccountName = string;

/** Type of the expense. This denotes whether the expense is to be treated as a goods or service purchase. Allowed Values: <code>goods</code> and <code>service</code>. */
export type ZohoBillingRecurringExpensesProductType = string;

/** Unique ID of the tax applied */
export type ZohoBillingRecurringExpensesProjectId = string;

/** Name of the project being billed */
export type ZohoBillingRecurringExpensesProjectName = string;

/** Frequency of the recurrance */
export type ZohoBillingRecurringExpensesRecurrenceFrequency = string;

/** Name of the Recurring Expense. <code>Maximum length [100]</code> */
export type ZohoBillingRecurringExpensesRecurrenceName = string;

export type ZohoBillingRecurringExpensesRecurringExpenseResponse = {
	account_id?: ZohoBillingRecurringExpensesAccountId | null;
	recurrence_name?: ZohoBillingRecurringExpensesRecurrenceName | null;
	start_date?: ZohoBillingRecurringExpensesStartDate | null;
	end_date?: ZohoBillingRecurringExpensesEndDate | null;
	is_pre_gst?: ZohoBillingRecurringExpensesIsPreGst | null;
	source_of_supply?: ZohoBillingRecurringExpensesSourceOfSupply | null;
	destination_of_supply?: ZohoBillingRecurringExpensesDestinationOfSupply | null;
	gst_no?: ZohoBillingRecurringExpensesGstNo | null;
	gst_treatment?: ZohoBillingRecurringExpensesGstTreatment | null;
	destination_of_supply_state?: ZohoBillingRecurringExpensesDestinationOfSupplyState | null;
	hsn_or_sac?: ZohoBillingRecurringExpensesHsnOrSac | null;
	vat_treatment?: ZohoBillingRecurringExpensesVatTreatment | null;
	reverse_charge_tax_id?: ZohoBillingRecurringExpensesReverseChargeTaxId | null;
	reverse_charge_tax_name?: ZohoBillingRecurringExpensesReverseChargeTaxName | null;
	reverse_charge_tax_percentage?: ZohoBillingRecurringExpensesReverseChargeTaxPercentage | null;
	reverse_charge_tax_amount?: ZohoBillingRecurringExpensesReverseChargeTaxAmount | null;
	is_reverse_charge_applied?: ZohoBillingRecurringExpensesIsReverseChargeApplied | null;
	acquisition_vat_total?: ZohoBillingRecurringExpensesAcquisitionVatTotal | null;
	reverse_charge_vat_total?: ZohoBillingRecurringExpensesReverseChargeVatTotal | null;
	acquisition_vat_summary?: ZohoBillingRecurringExpensesAcquisitionVatSummary | null;
	reverse_charge_vat_summary?: ZohoBillingRecurringExpensesReverseChargeVatSummary | null;
	recurrence_frequency?: ZohoBillingRecurringExpensesRecurrenceFrequency | null;
	repeat_every?: ZohoBillingRecurringExpensesRepeatEvery | null;
	amount?: ZohoBillingRecurringExpensesAmount | null;
	total?: ZohoBillingRecurringExpensesTotal | null;
	sub_total?: ZohoBillingRecurringExpensesSubTotal | null;
	bcy_total?: ZohoBillingRecurringExpensesBcyTotal | null;
	product_type?: ZohoBillingRecurringExpensesProductType | null;
	acquisition_vat_id?: ZohoBillingRecurringExpensesAcquisitionVatId | null;
	reverse_charge_vat_id?: ZohoBillingRecurringExpensesReverseChargeVatId | null;
	tax_id?: ZohoBillingRecurringExpensesTaxId | null;
	tax_name?: ZohoBillingRecurringExpensesTaxName | null;
	tax_percentage?: ZohoBillingRecurringExpensesTaxPercentage | null;
	created_time?: ZohoBillingRecurringExpensesCreatedTime | null;
	last_modified_time?: ZohoBillingRecurringExpensesLastModifiedTime | null;
	is_inclusive_tax?: ZohoBillingRecurringExpensesIsInclusiveTax | null;
	is_billable?: ZohoBillingRecurringExpensesIsBillable | null;
	customer_id?: ZohoBillingRecurringExpensesCustomerId | null;
	currency_id?: ZohoBillingRecurringExpensesCurrencyId | null;
	exchange_rate?: ZohoBillingRecurringExpensesExchangeRate | null;
	project_id?: ZohoBillingRecurringExpensesProjectId | null;
	project_name?: ZohoBillingRecurringExpensesProjectName | null;
	custom_fields?: ZohoBillingRecurringExpensesCustomFields | null;
	line_item?: {
		line_item_id?: ZohoBillingRecurringExpensesLineItemId | null;
		account_id?: ZohoBillingRecurringExpensesAccountId | null;
		account_name?: ZohoBillingRecurringExpensesAccountName | null;
		description?: ZohoBillingRecurringExpensesDescription | null;
		tax_amount?: ZohoBillingRecurringExpensesTaxAmount | null;
		tax_id?: ZohoBillingRecurringExpensesTaxId | null;
		tax_name?: ZohoBillingRecurringExpensesTaxName | null;
		tax_type?: ZohoBillingRecurringExpensesTaxType | null;
		tax_percentage?: ZohoBillingRecurringExpensesTaxPercentage | null;
		item_total?: ZohoBillingRecurringExpensesItemTotal | null;
		item_order?: ZohoBillingRecurringExpensesItemOrder | null;
		hsn_or_sac?: ZohoBillingRecurringExpensesHsnOrSac | null;
		reverse_charge_tax_id?: ZohoBillingRecurringExpensesReverseChargeTaxId | null;
		reverse_charge_tax_name?: ZohoBillingRecurringExpensesReverseChargeTaxName | null;
		reverse_charge_tax_percentage?: ZohoBillingRecurringExpensesReverseChargeTaxPercentage | null;
		reverse_charge_tax_amount?: ZohoBillingRecurringExpensesReverseChargeTaxAmount | null;
	} | null;
};

/** ID of the recurring expense */
export type ZohoBillingRecurringExpensesRecurringExpenseId = string;

/** The cycle of recurrance */
export type ZohoBillingRecurringExpensesRepeatEvery = string;

export type ZohoBillingRecurringExpensesResumeARecurringExpenseResponse = {
	code?: number | null;
	message?: string | null;
};

/** Tax amount of the reverse charge */
export type ZohoBillingRecurringExpensesReverseChargeTaxAmount = number;

/** Enter reverse charge tax ID */
export type ZohoBillingRecurringExpensesReverseChargeTaxId = string;

/** Enter reverse charge tax name */
export type ZohoBillingRecurringExpensesReverseChargeTaxName = string;

/** Tax percentage of the reverse charge */
export type ZohoBillingRecurringExpensesReverseChargeTaxPercentage = number;

/** This is the ID of the tax applied in case this is a non UK - service expense and reverse charge VAT needs to be reported. */
export type ZohoBillingRecurringExpensesReverseChargeVatId = string;

/** Summary of the Reverse Charge */
export type ZohoBillingRecurringExpensesReverseChargeVatSummary = Array<{
	tax_name?: ZohoBillingRecurringExpensesTaxName | null;
	tax_amount?: ZohoBillingRecurringExpensesTaxAmount | null;
}>;

/** Enter the total of the reverse charge vat. */
export type ZohoBillingRecurringExpensesReverseChargeVatTotal = number;

/** Place from where the goods/services are supplied. (If not given, <code>place of contact</code> given for the contact will be taken) */
export type ZohoBillingRecurringExpensesSourceOfSupply = string;

/** Start date of the recurring expense. Expenses will not be generated for dates prior to the current date. <code>Format [yyyy-mm-dd]</code>. */
export type ZohoBillingRecurringExpensesStartDate = string;

/** Status of the recurring expense */
export type ZohoBillingRecurringExpensesStatus = string;

export type ZohoBillingRecurringExpensesStopARecurringExpenseResponse = {
	code?: number | null;
	message?: string | null;
};

/** Sub total of the expenses */
export type ZohoBillingRecurringExpensesSubTotal = number;

/** Total value of tax applied */
export type ZohoBillingRecurringExpensesTaxAmount = number;

/** Unique ID for the tax */
export type ZohoBillingRecurringExpensesTaxId = string;

/** Name of the tax */
export type ZohoBillingRecurringExpensesTaxName = string;

/** Percentage of tax levied */
export type ZohoBillingRecurringExpensesTaxPercentage = number;

/** Type of tax applied */
export type ZohoBillingRecurringExpensesTaxType = string;

/** Time of transaction */
export type ZohoBillingRecurringExpensesTime = string;

/** Total expense */
export type ZohoBillingRecurringExpensesTotal = number;

/** Unique ID of the transaction */
export type ZohoBillingRecurringExpensesTransactionId = string;

/** Type of transaction */
export type ZohoBillingRecurringExpensesTransactionType = string;

export type ZohoBillingRecurringExpensesUpdateARecurringExpenseResponse = {
	code?: number | null;
	message?: string | null;
	recurring_expense?: {
		account_id?: ZohoBillingRecurringExpensesAccountId | null;
		recurrence_name?: ZohoBillingRecurringExpensesRecurrenceName | null;
		start_date?: ZohoBillingRecurringExpensesStartDate | null;
		end_date?: ZohoBillingRecurringExpensesEndDate | null;
		is_pre_gst?: ZohoBillingRecurringExpensesIsPreGst | null;
		source_of_supply?: ZohoBillingRecurringExpensesSourceOfSupply | null;
		destination_of_supply?: ZohoBillingRecurringExpensesDestinationOfSupply | null;
		gst_no?: ZohoBillingRecurringExpensesGstNo | null;
		gst_treatment?: ZohoBillingRecurringExpensesGstTreatment | null;
		destination_of_supply_state?: ZohoBillingRecurringExpensesDestinationOfSupplyState | null;
		hsn_or_sac?: ZohoBillingRecurringExpensesHsnOrSac | null;
		vat_treatment?: ZohoBillingRecurringExpensesVatTreatment | null;
		reverse_charge_tax_id?: ZohoBillingRecurringExpensesReverseChargeTaxId | null;
		reverse_charge_tax_name?: ZohoBillingRecurringExpensesReverseChargeTaxName | null;
		reverse_charge_tax_percentage?: ZohoBillingRecurringExpensesReverseChargeTaxPercentage | null;
		reverse_charge_tax_amount?: ZohoBillingRecurringExpensesReverseChargeTaxAmount | null;
		is_reverse_charge_applied?: ZohoBillingRecurringExpensesIsReverseChargeApplied | null;
		acquisition_vat_total?: ZohoBillingRecurringExpensesAcquisitionVatTotal | null;
		reverse_charge_vat_total?: ZohoBillingRecurringExpensesReverseChargeVatTotal | null;
		acquisition_vat_summary?: ZohoBillingRecurringExpensesAcquisitionVatSummary | null;
		reverse_charge_vat_summary?: ZohoBillingRecurringExpensesReverseChargeVatSummary | null;
		recurrence_frequency?: ZohoBillingRecurringExpensesRecurrenceFrequency | null;
		repeat_every?: ZohoBillingRecurringExpensesRepeatEvery | null;
		/** Recurring Expense amount. */
		amount?: string | null;
		total?: ZohoBillingRecurringExpensesTotal | null;
		sub_total?: ZohoBillingRecurringExpensesSubTotal | null;
		bcy_total?: ZohoBillingRecurringExpensesBcyTotal | null;
		product_type?: ZohoBillingRecurringExpensesProductType | null;
		acquisition_vat_id?: ZohoBillingRecurringExpensesAcquisitionVatId | null;
		reverse_charge_vat_id?: ZohoBillingRecurringExpensesReverseChargeVatId | null;
		tax_id?: ZohoBillingRecurringExpensesTaxId | null;
		tax_name?: ZohoBillingRecurringExpensesTaxName | null;
		tax_percentage?: ZohoBillingRecurringExpensesTaxPercentage | null;
		created_time?: ZohoBillingRecurringExpensesCreatedTime | null;
		last_modified_time?: ZohoBillingRecurringExpensesLastModifiedTime | null;
		is_inclusive_tax?: ZohoBillingRecurringExpensesIsInclusiveTax | null;
		is_billable?: ZohoBillingRecurringExpensesIsBillable | null;
		customer_id?: ZohoBillingRecurringExpensesCustomerId | null;
		currency_id?: ZohoBillingRecurringExpensesCurrencyId | null;
		exchange_rate?: ZohoBillingRecurringExpensesExchangeRate | null;
		project_id?: ZohoBillingRecurringExpensesProjectId | null;
		project_name?: ZohoBillingRecurringExpensesProjectName | null;
		custom_fields?: ZohoBillingRecurringExpensesCustomFields | null;
		line_item?: {
			line_item_id?: ZohoBillingRecurringExpensesLineItemId | null;
			account_id?: ZohoBillingRecurringExpensesAccountId | null;
			account_name?: ZohoBillingRecurringExpensesAccountName | null;
			description?: ZohoBillingRecurringExpensesDescription | null;
			tax_amount?: ZohoBillingRecurringExpensesTaxAmount | null;
			tax_id?: ZohoBillingRecurringExpensesTaxId | null;
			tax_name?: ZohoBillingRecurringExpensesTaxName | null;
			tax_type?: ZohoBillingRecurringExpensesTaxType | null;
			tax_percentage?: ZohoBillingRecurringExpensesTaxPercentage | null;
			item_total?: ZohoBillingRecurringExpensesItemTotal | null;
			item_order?: ZohoBillingRecurringExpensesItemOrder | null;
			hsn_or_sac?: ZohoBillingRecurringExpensesHsnOrSac | null;
			reverse_charge_tax_id?: ZohoBillingRecurringExpensesReverseChargeTaxId | null;
			reverse_charge_tax_name?: ZohoBillingRecurringExpensesReverseChargeTaxName | null;
			reverse_charge_tax_percentage?: ZohoBillingRecurringExpensesReverseChargeTaxPercentage | null;
			reverse_charge_tax_amount?: ZohoBillingRecurringExpensesReverseChargeTaxAmount | null;
		} | null;
	} | null;
};

/** Value of the Custom Field */
export type ZohoBillingRecurringExpensesValue = string;

/** VAT treatment for the expense. VAT treatment denotes the location of the vendor, if the vendor resides in UK then the VAT treatment is <code>uk</code>.If the vendor is in an EU country & VAT registered, you are resides in Northen Ireland and purchasing Goods then his VAT treatment is… */
export type ZohoBillingRecurringExpensesVatTreatment = string;

/** Name of the seller */
export type ZohoBillingRecurringExpensesVendorName = string;

/** The amount to be refund. */
export type ZohoBillingRefundsAmount = number;

/** Auto-transaction ID generated for the payment made. */
export type ZohoBillingRefundsAutotransactionId = string;

/** Unused credits. */
export type ZohoBillingRefundsBalanceAmount = number;

/** Card ID of the card. */
export type ZohoBillingRefundsCardId = string;

/** Credit note ID of the credit note involved in this refund. */
export type ZohoBillingRefundsCreditnoteId = string;

/** Credit note number (starts with CN) of the credit note. */
export type ZohoBillingRefundsCreditnoteNumber = string;

/** Customer's currency code. Refunds will be made in the customer's currency. */
export type ZohoBillingRefundsCurrencyCode = string;

/** The currency symbol of the currency chosen for the customer. */
export type ZohoBillingRefundsCurrencySymbol = string;

/** Customer ID of the customer to whom the refund is to be made. */
export type ZohoBillingRefundsCustomerId = string;

/** The date on which refund is made. */
export type ZohoBillingRefundsDate = string;

/** A small description about the refund. */
export type ZohoBillingRefundsDescription = string;

/** Email address of the customer. */
export type ZohoBillingRefundsEmail = string;

/** Expiry month of the card. */
export type ZohoBillingRefundsExpiryMonth = number;

/** Expiry year of the card. */
export type ZohoBillingRefundsExpiryYear = number;

/** Gateway error for a failed transaction. */
export type ZohoBillingRefundsGatewayErrorMessage = string;

/** Transaction ID of the gateway associated with payment. */
export type ZohoBillingRefundsGatewayTransactionId = string;

/** Last four digits of the card. */
export type ZohoBillingRefundsLastFourDigits = number;

/** Name of the payment gateway associated with payment. */
export type ZohoBillingRefundsPaymentGateway = string;

/** Reference number for the refund made. A custom string can also be set as the reference number. */
export type ZohoBillingRefundsReferenceNumber = string;

export type ZohoBillingRefundsRefundACreditNoteResponse = {
	code?: number | null;
	message?: string | null;
	refund?: ZohoBillingRefundsRefundResponse | null;
};

export type ZohoBillingRefundsRefundAPaymentResponse = {
	code?: number | null;
	message?: string | null;
	refund?: {
		refund_id?: ZohoBillingRefundsRefundId | null;
		date?: ZohoBillingRefundsDate | null;
		amount?: ZohoBillingRefundsAmount | null;
		description?: ZohoBillingRefundsDescription | null;
		reference_number?: ZohoBillingRefundsReferenceNumber | null;
		refund_mode?: ZohoBillingRefundsRefundMode | null;
		status?: ZohoBillingRefundsStatus | null;
		customer_id?: ZohoBillingRefundsCustomerId | null;
		email?: ZohoBillingRefundsEmail | null;
		/** It contains details of the credit note for which the refund has to made. Each object contains <code>creditnote_id</code>, <code>creditnote_number</code>, <code>date</code>, <code>amount</code>, <code>refund_amount</code> and <code>balance_amount</code>. */
		creditnote?: {
			creditnote_id?: ZohoBillingRefundsCreditnoteId | null;
			creditnote_number?: ZohoBillingRefundsCreditnoteNumber | null;
			/** The date on which the credit note is raised. */
			date?: ZohoBillingJsonValue | null;
			/** The total amount for which the credit note is raised. */
			amount?: ZohoBillingJsonValue | null;
			refund_amount?: ZohoBillingRefundsRefundAmount | null;
			balance_amount?: ZohoBillingRefundsBalanceAmount | null;
		} | null;
		/** If the refund mode is <code>autotransaction</code>, autotransaction information will be displayed in the autotransaction object. It contains <code>autotransaction_id</code>, <code>payment_gateway</code>, <code>gateway_transaction_id</code>, <code>card_id</code>, <code>last_four_digits</code>,… */
		autotransaction?: {
			autotransaction_id?: ZohoBillingRefundsAutotransactionId | null;
			payment_gateway?: ZohoBillingRefundsPaymentGateway | null;
			gateway_transaction_id?: ZohoBillingRefundsGatewayTransactionId | null;
			gateway_error_message?: ZohoBillingRefundsGatewayErrorMessage | null;
			card_id?: ZohoBillingRefundsCardId | null;
			last_four_digits?: ZohoBillingRefundsLastFourDigits | null;
			expiry_month?: ZohoBillingRefundsExpiryMonth | null;
			expiry_year?: ZohoBillingRefundsExpiryYear | null;
		} | null;
		currency_code?: ZohoBillingRefundsCurrencyCode | null;
		currency_symbol?: ZohoBillingRefundsCurrencySymbol | null;
	} | null;
};

export type ZohoBillingRefundsRefundResponse = {
	refund_id?: ZohoBillingRefundsRefundId | null;
	date?: ZohoBillingRefundsDate | null;
	amount?: ZohoBillingRefundsAmount | null;
	description?: ZohoBillingRefundsDescription | null;
	reference_number?: ZohoBillingRefundsReferenceNumber | null;
	refund_mode?: ZohoBillingRefundsRefundMode | null;
	status?: ZohoBillingRefundsStatus | null;
	customer_id?: ZohoBillingRefundsCustomerId | null;
	email?: ZohoBillingRefundsEmail | null;
	/** It contains details of the credit note for which the refund has to made. Each object contains <code>creditnote_id</code>, <code>creditnote_number</code>, <code>date</code>, <code>amount</code>, <code>refund_amount</code> and <code>balance_amount</code>. */
	creditnote?: {
		creditnote_id?: ZohoBillingRefundsCreditnoteId | null;
		creditnote_number?: ZohoBillingRefundsCreditnoteNumber | null;
		/** The date on which the credit note is raised. */
		date?: ZohoBillingJsonValue | null;
		/** The total amount for which the credit note is raised. */
		amount?: ZohoBillingJsonValue | null;
		refund_amount?: ZohoBillingRefundsRefundAmount | null;
		balance_amount?: ZohoBillingRefundsBalanceAmount | null;
	} | null;
	/** If the refund mode is <code>autotransaction</code>, autotransaction information will be displayed in the autotransaction object. It contains <code>autotransaction_id</code>, <code>payment_gateway</code>, <code>gateway_transaction_id</code>, <code>card_id</code>, <code>last_four_digits</code>,… */
	autotransaction?: {
		autotransaction_id?: ZohoBillingRefundsAutotransactionId | null;
		payment_gateway?: ZohoBillingRefundsPaymentGateway | null;
		gateway_transaction_id?: ZohoBillingRefundsGatewayTransactionId | null;
		gateway_error_message?: ZohoBillingRefundsGatewayErrorMessage | null;
		card_id?: ZohoBillingRefundsCardId | null;
		last_four_digits?: ZohoBillingRefundsLastFourDigits | null;
		expiry_month?: ZohoBillingRefundsExpiryMonth | null;
		expiry_year?: ZohoBillingRefundsExpiryYear | null;
	} | null;
	currency_code?: ZohoBillingRefundsCurrencyCode | null;
	currency_symbol?: ZohoBillingRefundsCurrencySymbol | null;
};

/** The amount for which the refund is to be made. */
export type ZohoBillingRefundsRefundAmount = number;

/** Unique ID generated for a refund made. */
export type ZohoBillingRefundsRefundId = string;

/** Mode through which refund is made. This can be <code>check</code>, <code>cash</code>, <code>creditcard</code>, <code>banktransfer</code>, <code>bankremittance</code>, <code>autotransaction</code> or <code>others</code>. */
export type ZohoBillingRefundsRefundMode = string;

export type ZohoBillingRefundsRetrieveRefundDetailsResponse = {
	code?: number | null;
	message?: string | null;
	refund?: {
		refund_id?: ZohoBillingRefundsRefundId | null;
		date?: ZohoBillingRefundsDate | null;
		amount?: ZohoBillingRefundsAmount | null;
		description?: ZohoBillingRefundsDescription | null;
		reference_number?: ZohoBillingRefundsReferenceNumber | null;
		refund_mode?: ZohoBillingRefundsRefundMode | null;
		status?: ZohoBillingRefundsStatus | null;
		customer_id?: ZohoBillingRefundsCustomerId | null;
		email?: ZohoBillingRefundsEmail | null;
		/** It contains details of the credit note for which the refund has to made. Each object contains <code>creditnote_id</code>, <code>creditnote_number</code>, <code>date</code>, <code>amount</code>, <code>refund_amount</code> and <code>balance_amount</code>. */
		creditnote?: {
			creditnote_id?: ZohoBillingRefundsCreditnoteId | null;
			creditnote_number?: ZohoBillingRefundsCreditnoteNumber | null;
			/** The date on which the credit note is raised. */
			date?: ZohoBillingJsonValue | null;
			/** The total amount for which the credit note is raised. */
			amount?: ZohoBillingJsonValue | null;
			refund_amount?: ZohoBillingRefundsRefundAmount | null;
			balance_amount?: ZohoBillingRefundsBalanceAmount | null;
		} | null;
		/** If the refund mode is <code>autotransaction</code>, autotransaction information will be displayed in the autotransaction object. It contains <code>autotransaction_id</code>, <code>payment_gateway</code>, <code>gateway_transaction_id</code>, <code>card_id</code>, <code>last_four_digits</code>,… */
		autotransaction?: {
			autotransaction_id?: ZohoBillingRefundsAutotransactionId | null;
			payment_gateway?: ZohoBillingRefundsPaymentGateway | null;
			gateway_transaction_id?: ZohoBillingRefundsGatewayTransactionId | null;
			gateway_error_message?: ZohoBillingRefundsGatewayErrorMessage | null;
			card_id?: ZohoBillingRefundsCardId | null;
			last_four_digits?: ZohoBillingRefundsLastFourDigits | null;
			expiry_month?: ZohoBillingRefundsExpiryMonth | null;
			expiry_year?: ZohoBillingRefundsExpiryYear | null;
		} | null;
		currency_code?: ZohoBillingRefundsCurrencyCode | null;
		currency_symbol?: ZohoBillingRefundsCurrencySymbol | null;
	} | null;
};

/** Status of the refund made. This can be either <code>success</code> or <code>failure</code>. */
export type ZohoBillingRefundsStatus = string;

/** Options selected for the criteria */
export type ZohoBillingReportingTagsCriteriaOptionsResponseForDetailsPage =
	Array<{
		option_id?: ZohoBillingReportingTagsOptionId | null;
		option_name?: ZohoBillingReportingTagsOptionName | null;
		/** The order in which the options appear. */
		option_order?: number | null;
		/** Parent Option ID. If the options does not have a parent, this will be empty */
		parent_id?: string | null;
		/** Parent Option Name. If the options does not have a parent, this will be empty */
		parent_name?: string | null;
		is_active?: ZohoBillingReportingTagsOptionIsActive | null;
		is_default?: ZohoBillingReportingTagsOptionIsDefault | null;
		criteria?: {
			/** Filter ID */
			criteria_id?: string | null;
			tag_id?: ZohoBillingReportingTagsFilterTagId | null;
			type?: ZohoBillingReportingTagsFilterType | null;
			/** Options selected for the criteria */
			options?: Array<ZohoBillingReportingTagsFilterOptionName> | null;
		} | null;
		/** Child options of the option */
		children?: Array<{
			option_id?: ZohoBillingReportingTagsOptionId | null;
			option_name?: ZohoBillingReportingTagsOptionName | null;
			/** The order in which the options appear. */
			option_order?: number | null;
			/** Parent Option ID. If the options does not have a parent, this will be empty */
			parent_id?: string | null;
			/** Parent Option Name. If the options does not have a parent, this will be empty */
			parent_name?: string | null;
			is_active?: ZohoBillingReportingTagsOptionIsActive | null;
			is_default?: ZohoBillingReportingTagsOptionIsDefault | null;
			criteria?: {
				/** Filter ID */
				criteria_id?: string | null;
				tag_id?: ZohoBillingReportingTagsFilterTagId | null;
				type?: ZohoBillingReportingTagsFilterType | null;
				/** Options selected for the criteria */
				options?: Array<ZohoBillingReportingTagsFilterOptionId> | null;
			} | null;
		}> | null;
	}>;

/** The tags and location that is associated as filter for the tag */
export type ZohoBillingReportingTagsDependentTags = Array<{
	/** Dependent Tag's ID. If the dependent is location, value will be empty */
	dependent_id?: string | null;
	/** Dependent Tag's Name. If the dependent is location, value will be <code>Location</code> */
	dependent_name?: string | null;
	/** The order in which the dependent tags appear. If the dependent is location, value will be empty */
	dependent_order?: number | null;
	/** Type of the dependent. Allowed values: Tag <code>tag</code>, Location <code>location</code> */
	dependent_type?: string | null;
	/** Options selected for the dependent tag. If the dependent is location, this will be empty */
	dependent_options?: Array<{
		/** Dependent Option ID */
		dependent_option_id?: string | null;
		/** Dependent Option Name */
		dependent_option_name?: string | null;
		/** The order in which the options appear. */
		dependent_option_order?: number | null;
	}> | null;
	tag_name?: ZohoBillingReportingTagsTagName | null;
}>;

/** Description */
export type ZohoBillingReportingTagsDescription = string;

/** Entities that can only be enabled or disabled which can also be called as mono-preference entities. */
export type ZohoBillingReportingTagsEntities = Array<{
	/** Entity Name<br>Possible Values: <br>Customer - <code>customers</code>, <br>Item - <code>items</code> */
	entity_name?: string | null;
	/** Is Enabled */
	is_enabled?: boolean | null;
}>;

/** Option ID for the filter. It can be an option ID or flags. <br>Allowed flags: <code>all</code> - Instead of selecting all options, you can send this flag to denote all options of the filter tag or location are selected for the filter to the respective tag. <code>untagged</code> - When you want… */
export type ZohoBillingReportingTagsFilterOptionId = string;

/** Option Name for the filter. It can be an option name or flags. <br>Allowed flags: <code>All</code> - Instead of selecting all options, you can send this flag to denote all options of the filter tag or location are selected for the filter to the respective tag. <code>Untagged</code> - When you… */
export type ZohoBillingReportingTagsFilterOptionName = string;

/** Filter tag ID. If the filter 'type' is location, <code>null</code> should be passed */
export type ZohoBillingReportingTagsFilterTagId = string;

/** Type of filter entity. <br>Allowed values: Tag <code>tag</code> and Location <code>location</code>. <br> */
export type ZohoBillingReportingTagsFilterType = string;

/** Is segmentation enabled for the tag */
export type ZohoBillingReportingTagsIsClass = boolean;

/** Is tag still in draft state */
export type ZohoBillingReportingTagsIsDraft = boolean;

/** Is Mandatory */
export type ZohoBillingReportingTagsIsMandatory = boolean;

export type ZohoBillingReportingTagsListReportingTagsResponse = Array<{
	tag_id?: ZohoBillingReportingTagsTagId | null;
	tag_name?: ZohoBillingReportingTagsTagName | null;
	tag_order?: ZohoBillingReportingTagsTagOrder | null;
	description?: ZohoBillingReportingTagsDescription | null;
	is_active?: ZohoBillingReportingTagsTagIsActive | null;
	is_mandatory?: ZohoBillingReportingTagsIsMandatory | null;
	is_class?: ZohoBillingReportingTagsIsClass | null;
	is_draft?: ZohoBillingReportingTagsIsDraft | null;
}>;

export type ZohoBillingReportingTagsMarkDefaultOptionResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingReportingTagsMultiPreferenceEntities = {
	/** Preference type. Currently, only <code>'transaction' and 'line_item'</code> is supported for this node */
	preference?: string | null;
	/** Entities that can only be enabled or disabled */
	entities?: Array<{
		/** Entity Name. Possible Values: <br>Sales - <code>sales</code>, <br>Purchases - <code>purchases</code> */
		entity_name?: string | null;
		/** Is Enabled */
		is_enabled?: boolean | null;
	}> | null;
};

/** Option ID */
export type ZohoBillingReportingTagsOptionId = string;

/** Is the option active for the tag */
export type ZohoBillingReportingTagsOptionIsActive = boolean;

/** Is the option default for the tag */
export type ZohoBillingReportingTagsOptionIsDefault = boolean;

/** Option Name */
export type ZohoBillingReportingTagsOptionName = string;

export type ZohoBillingReportingTagsOptionsDetailPageResponse = {
	code?: number | null;
	message?: string | null;
	dependent_tags?: ZohoBillingReportingTagsDependentTags | null;
	description?: ZohoBillingReportingTagsDescription | null;
	is_class?: ZohoBillingReportingTagsIsClass | null;
	is_draft?: ZohoBillingReportingTagsIsDraft | null;
	tag_id?: ZohoBillingReportingTagsTagId | null;
	tag_name?: ZohoBillingReportingTagsTagName | null;
	options?: ZohoBillingReportingTagsCriteriaOptionsResponseForDetailsPage | null;
	page_context?: {
		page?: number | null;
		per_page?: number | null;
		has_more_page?: boolean | null;
	} | null;
};

export type ZohoBillingReportingTagsReportingTagsResponse = {
	tag?: ZohoBillingReportingTagsTagResponse | null;
};

/** Tag ID */
export type ZohoBillingReportingTagsTagId = string;

/** Is the tag active */
export type ZohoBillingReportingTagsTagIsActive = boolean;

/** Tag Name */
export type ZohoBillingReportingTagsTagName = string;

/** The order in which the tag appears */
export type ZohoBillingReportingTagsTagOrder = number;

export type ZohoBillingReportingTagsTagResponse = {
	tag_id?: ZohoBillingReportingTagsTagId | null;
	tag_name?: ZohoBillingReportingTagsTagName | null;
	description?: ZohoBillingReportingTagsDescription | null;
	is_mandatory?: ZohoBillingReportingTagsIsMandatory | null;
	entities?: ZohoBillingReportingTagsEntities | null;
	multi_preference_entities?: ZohoBillingReportingTagsMultiPreferenceEntities | null;
};

export type ZohoBillingReportingTagsUpdateCriteriaResponse = {
	message?: string | null;
};

export type ZohoBillingReportingTagsUpdateOptionsResponse = {
	message?: string | null;
};

/** Unique ID of the cancellation reason */
export type ZohoBillingSettingsChurnMessageId = string;

/** Appropriate description for teh tax exemption. */
export type ZohoBillingSettingsDescription = string;

/** Inde value of the reason */
export type ZohoBillingSettingsIndex = string;

/** Boolean to denote if it is an Simple version or Advanced Version. */
export type ZohoBillingSettingsIsAdvancedVersion = string;

/** Set to true for default taxes. */
export type ZohoBillingSettingsIsDefaultTax = string;

/** Set to true for editable taxes. */
export type ZohoBillingSettingsIsEditable = string;

/** Whether reason is mandatory or not. */
export type ZohoBillingSettingsIsReasonMandatory = string;

/** Reason for cancellation */
export type ZohoBillingSettingsLabel = string;

export type ZohoBillingSettingsRetrieveChurnMessagePreferencesResponse = {
	code?: number | null;
	message?: string | null;
	churn_messages_settings?: {
		is_advanced_version?: ZohoBillingSettingsIsAdvancedVersion | null;
		is_reason_mandatory?: ZohoBillingSettingsIsReasonMandatory | null;
		/** List of Cancellation reasons */
		churn_messages?: Array<{
			label?: ZohoBillingSettingsLabel | null;
			index?: ZohoBillingSettingsIndex | null;
			churn_message_id?: ZohoBillingSettingsChurnMessageId | null;
		}> | null;
	} | null;
};

export type ZohoBillingSettingsRetrieveListOfTaxAuthoritiesResponse = {
	code?: number | null;
	message?: string | null;
	tax_authorities?: Array<{
		description?: ZohoBillingSettingsDescription | null;
		tax_authority_id?: ZohoBillingSettingsTaxAuthorityId | null;
		tax_authority_name?: ZohoBillingSettingsTaxAuthorityName | null;
	}> | null;
};

export type ZohoBillingSettingsRetrieveListOfTaxExemptionsResponse = {
	code?: number | null;
	message?: string | null;
	tax_exemptions?: Array<{
		description?: ZohoBillingSettingsDescription | null;
		tax_exemption_id?: ZohoBillingSettingsTaxExemptionId | null;
		tax_exemption_code?: ZohoBillingSettingsTaxExemptionCode | null;
		type?: ZohoBillingSettingsType | null;
	}> | null;
};

export type ZohoBillingSettingsRetrieveListOfTaxesResponse = {
	code?: number | null;
	message?: string | null;
	taxes?: Array<ZohoBillingSettingsTaxesResponse> | null;
};

/** Unique ID of the tax authority. Tax authority depends on the location of the customer. For example, if the customer is located in NY, then the tax authority is NY tax authority. */
export type ZohoBillingSettingsTaxAuthorityId = string;

/** Unique name of the tax authority. Either tax_authority_id or tax_authority_name can be given. */
export type ZohoBillingSettingsTaxAuthorityName = string;

/** Unique code of the tax exemption. */
export type ZohoBillingSettingsTaxExemptionCode = string;

/** Unique ID of the tax exemption. */
export type ZohoBillingSettingsTaxExemptionId = string;

/** Unique ID of the tax or tax group that can be collected from the contact. Tax can be given only if <code>is_taxable</code> is <code>true</code>. */
export type ZohoBillingSettingsTaxId = string;

/** Name of the tax to which subscription is associated. */
export type ZohoBillingSettingsTaxName = string;

/** Percentage of tax. */
export type ZohoBillingSettingsTaxPercentage = string;

/** Specifies whether the tax is Simple tax or Tax Group. */
export type ZohoBillingSettingsTaxType = string;

export type ZohoBillingSettingsTaxesResponse = {
	is_default_tax?: ZohoBillingSettingsIsDefaultTax | null;
	is_editable?: ZohoBillingSettingsIsEditable | null;
	tax_authority_id?: ZohoBillingSettingsTaxAuthorityId | null;
	tax_authority_name?: ZohoBillingSettingsTaxAuthorityName | null;
	tax_id?: ZohoBillingSettingsTaxId | null;
	tax_name?: ZohoBillingSettingsTaxName | null;
	tax_percentage?: ZohoBillingSettingsTaxPercentage | null;
	tax_type?: ZohoBillingSettingsTaxType | null;
};

/** Tax exemption can be of customer or item type. */
export type ZohoBillingSettingsType = string;

/** Set to true if ACH payment is initiated. */
export type ZohoBillingSubscriptionAchPaymentInitiated = boolean;

/** Date at which the subscription was activated. */
export type ZohoBillingSubscriptionActivatedAt = string;

/** Unique ID to represent the activity. */
export type ZohoBillingSubscriptionActivityId = string;

/** Time in which the activity was recorded. */
export type ZohoBillingSubscriptionActivityTime = string;

export type ZohoBillingSubscriptionAddANoteResponse = {
	code?: number | null;
	message?: string | null;
	note?: {
		/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
		notes?: Array<{
			note_id?: ZohoBillingSubscriptionNoteId | null;
			subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
			/** Comments about the subscription made by the user. */
			description?: string | null;
			commented_by?: ZohoBillingSubscriptionCommentedBy | null;
			commented_time?: ZohoBillingSubscriptionCommentedTime | null;
		}> | null;
	} | null;
};

export type ZohoBillingSubscriptionAddChargeResponse = {
	code?: number | null;
	message?: string | null;
	invoice?: {
		invoice_id?: ZohoBillingSubscriptionInvoiceId | null;
		number?: ZohoBillingSubscriptionNumber | null;
		status?: ZohoBillingSubscriptionStatus | null;
		/** The list of items which are all included in the invoice. Each item object will have <code>item_id</code>, <code>name</code>, <code>code</code>, <code>price</code>, <code>quantity</code> and <code>item_total</code>. */
		invoice_items?: Array<{
			item_id?: ZohoBillingSubscriptionItemId | null;
			/** Name generated by concatenation of the product name and the selected plan. */
			name?: ZohoBillingJsonValue | null;
			/** Small description about the Invoice item. */
			description?: ZohoBillingJsonValue | null;
			code?: ZohoBillingSubscriptionCode | null;
			/** Price of a plan for a particular subscription. If a value is provided here, the plan's price for this subscription will be changed to the given value. If no value is provided, the plan's price would be the same as what it was when it was created. */
			price?: number | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			tags?: ZohoBillingSubscriptionTags | null;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFields | null;
			item_total?: ZohoBillingSubscriptionItemTotal | null;
			/** Account ID which the add charge is associated. */
			account_id?: string | null;
			/** Account Name which the add charge is associated. */
			account_name?: string | null;
		}> | null;
		invoice_date?: ZohoBillingSubscriptionInvoiceDate | null;
		due_date?: ZohoBillingSubscriptionDueDate | null;
		payment_expected_date?: ZohoBillingSubscriptionPaymentExpectedDate | null;
		ach_payment_initiated?: ZohoBillingSubscriptionAchPaymentInitiated | null;
		transaction_type?: ZohoBillingSubscriptionTransactionType | null;
		customer_id?: ZohoBillingSubscriptionCustomerId | null;
		customer_name?: ZohoBillingSubscriptionCustomerName | null;
		email?: ZohoBillingSubscriptionEmail | null;
		total?: ZohoBillingSubscriptionTotal | null;
		/** Payments can be made in multiple instalments. payment_made refers to the amount paid for the invoice in the respective instalment. */
		payment_made?: ZohoBillingJsonValue | null;
		balance?: ZohoBillingSubscriptionBalance | null;
		credits_applied?: ZohoBillingSubscriptionCreditsApplied | null;
		write_off_amount?: ZohoBillingSubscriptionWriteOffAmount | null;
		/** List of payment objects. Each object will contain <code>payment_id</code>, <code>payment_mode</code>, <code>invoice_payment_id</code>, <code>gateway_transaction_id</code>, <code>description</code>, <code>date</code>, <code>reference_number</code> and <code>amount</code>. */
		payments?: Array<{
			payment_id?: ZohoBillingSubscriptionPaymentId | null;
			payment_mode?: ZohoBillingSubscriptionPaymentMode | null;
			invoice_payment_id?: ZohoBillingSubscriptionInvoicePaymentId | null;
			gateway_transaction_id?: ZohoBillingSubscriptionGatewayTransactionId | null;
			description?: ZohoBillingSubscriptionDescription | null;
			date?: ZohoBillingSubscriptionDate | null;
			reference_number?: ZohoBillingSubscriptionReferenceNumber | null;
			amount?: ZohoBillingSubscriptionAmount | null;
			exchange_rate?: ZohoBillingSubscriptionExchangeRate | null;
		}> | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		billing_address?: ZohoBillingSubscriptionBillingAddress | null;
		/** Lists the comments added by the system or by user. */
		comments?: Array<{
			comment_id?: ZohoBillingSubscriptionCommentId | null;
			/** Small description about the comment. */
			description?: ZohoBillingJsonValue | null;
			commented_by_id?: ZohoBillingSubscriptionCommentedById | null;
			/** Denotes who has added the comment. It will either <code> Zoho Billing </code> or the user name. */
			commented_by?: ZohoBillingJsonValue | null;
			comment_type?: ZohoBillingSubscriptionCommentType | null;
			/** Date on which the comment was created. */
			date?: ZohoBillingJsonValue | null;
			time?: ZohoBillingSubscriptionTime | null;
			operation_type?: ZohoBillingSubscriptionOperationType | null;
			transaction_id?: ZohoBillingSubscriptionTransactionId | null;
			transaction_type?: ZohoBillingSubscriptionTransactionType | null;
		}> | null;
	} | null;
};

export type ZohoBillingSubscriptionAddContactPersonResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
		amount?: ZohoBillingSubscriptionAmount | null;
		created_at?: ZohoBillingSubscriptionCreatedAt | null;
		activated_at?: ZohoBillingSubscriptionActivatedAt | null;
		current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
		current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
		last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
		next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
		expires_at?: ZohoBillingSubscriptionExpiresAt | null;
		interval?: ZohoBillingSubscriptionInterval | null;
		interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
		auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		reference_id?: ZohoBillingSubscriptionReferenceId | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		child_invoice_id?: ZohoBillingSubscriptionChildInvoiceId | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		end_of_term?: ZohoBillingSubscriptionEndOfTerm | null;
		product_id?: ZohoBillingSubscriptionProductId | null;
		product_name?: ZohoBillingSubscriptionProductName | null;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan?: {
			plan_code?: ZohoBillingSubscriptionPlanCode | null;
			name?: ZohoBillingSubscriptionName | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			price?: ZohoBillingSubscriptionPrice | null;
			discount?: ZohoBillingSubscriptionDiscount | null;
			total?: ZohoBillingSubscriptionTotal | null;
			setup_fee?: ZohoBillingSubscriptionSetupFee | null;
			plan_description?: ZohoBillingSubscriptionPlanDescription | null;
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			trial_days?: ZohoBillingSubscriptionTrialDays | null;
		} | null;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code?: ZohoBillingSubscriptionAddonCode | null;
			/** Name of the addon. */
			name?: ZohoBillingJsonValue | null;
			addon_description?: ZohoBillingSubscriptionAddonDescription | null;
			/** Required quantity of the chosen addon. */
			quantity?: number | null;
			/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
			price?: number | null;
			/** Discount applied to the addon, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
			discount?: ZohoBillingJsonValue | null;
			/** Total amount for the addon. */
			total?: ZohoBillingJsonValue | null;
			/** Unique ID of the tax applied for the addon. */
			tax_id?: ZohoBillingJsonValue | null;
		}> | null;
		/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
		coupon?: {
			coupon_code?: ZohoBillingSubscriptionCouponCode | null;
			discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
		} | null;
		/** Customer's card object. This contains <code>payment_gateway</code>, <code>last_four_digits</code>, <code>expiry_month</code> and <code>expiry_year</code>. */
		card?: {
			/** Customer's card ID. */
			card_id?: ZohoBillingJsonValue | null;
			last_four_digits?: ZohoBillingSubscriptionLastFourDigits | null;
			payment_gateway?: ZohoBillingSubscriptionPaymentGateway | null;
			expiry_month?: ZohoBillingSubscriptionExpiryMonth | null;
			expiry_year?: ZohoBillingSubscriptionExpiryYear | null;
		} | null;
		payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		can_add_bank_account?: ZohoBillingSubscriptionCanAddBankAccount | null;
		/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
		customer?: {
			/** A unique ID generated by the server. This can be used as an identifier. */
			customer_id?: ZohoBillingJsonValue | null;
			display_name?: ZohoBillingSubscriptionDisplayName | null;
			first_name?: ZohoBillingSubscriptionFirstName | null;
			last_name?: ZohoBillingSubscriptionLastName | null;
			email?: ZohoBillingSubscriptionEmail | null;
			company_name?: ZohoBillingSubscriptionCompanyName | null;
			billing_address?: ZohoBillingSubscriptionBillingAddress | null;
			shipping_address?: ZohoBillingSubscriptionShippingAddress | null;
			payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
			payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		} | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingSubscriptionIndex | null;
			label?: ZohoBillingSubscriptionLabel | null;
			value?: ZohoBillingSubscriptionValue | null;
			data_type?: ZohoBillingSubscriptionDataType | null;
		}> | null;
		/** Taxes associated wit the subscription. */
		taxes?: Array<{
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			tax_name?: ZohoBillingSubscriptionTaxName | null;
			tax_amount?: ZohoBillingSubscriptionTaxAmount | null;
		}> | null;
		contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociated | null;
		/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
		notes?: Array<{
			note_id?: ZohoBillingSubscriptionNoteId | null;
			/** Comments about the subscription made by the user. */
			description?: string | null;
			commented_by?: ZohoBillingSubscriptionCommentedBy | null;
			commented_time?: ZohoBillingSubscriptionCommentedTime | null;
		}> | null;
		/** List of payment gateways configured for the customer. */
		payment_gateways?: Array<{
			/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
			payment_gateway?: string | null;
		}> | null;
	} | null;
};

export type ZohoBillingSubscriptionAddeditDescriptionForAItemInLineItemsListResponse =
	{
		code?: number | null;
		message?: string | null;
	};

/** Code of the addon to include. Obtain it using the Addons API (GET /addons). */
export type ZohoBillingSubscriptionAddonCode = string;

/** Description of the addon exclusive to this subscription. This will be displayed in place of the addon name in invoices generated for this subscription. */
export type ZohoBillingSubscriptionAddonDescription = string;

/** The amount that needs to be charged for the subscription. */
export type ZohoBillingSubscriptionAmount = number;

export type ZohoBillingSubscriptionAssociateACouponResponse = {
	code?: number | null;
	message?: string | null;
};

/** Attention of the customer's billing address. */
export type ZohoBillingSubscriptionAttention = string;

/** auto_collect is set to true for creating an online subscription which will charge the customer's card automatically on every renewal. To create an offline subscriptions, set auto_collect to false. */
export type ZohoBillingSubscriptionAutoCollect = boolean;

/** The unpaid amount of an invoice. */
export type ZohoBillingSubscriptionBalance = number;

/** Unique identifier of the bank account associated with the subscription for ACH or direct debit payments. */
export type ZohoBillingSubscriptionBankAccountId = string;

/** Customer's billing address object. It contains <code>attention</code>, <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code>, <code>country</code> and <code>fax</code>. */
export type ZohoBillingSubscriptionBillingAddress = {
	attention?: ZohoBillingSubscriptionAttention | null;
	street?: ZohoBillingSubscriptionStreet | null;
	city?: ZohoBillingSubscriptionCity | null;
	state?: ZohoBillingSubscriptionState | null;
	country?: ZohoBillingSubscriptionCountry | null;
	zip?: ZohoBillingSubscriptionZip | null;
	fax?: ZohoBillingSubscriptionFax | null;
};

/** <code>billing_cycles</code> specified at the time of creation of the plan would be the default value. If this needs to be overridden for this particular subscription, a value can be provided here. */
export type ZohoBillingSubscriptionBillingCycles = number;

export type ZohoBillingSubscriptionBuyOneTimeAddonResponse = {
	code?: number | null;
	message?: string | null;
	invoice?: {
		invoice_id?: ZohoBillingSubscriptionInvoiceId | null;
		number?: ZohoBillingSubscriptionNumber | null;
		status?: ZohoBillingSubscriptionStatus | null;
		invoice_date?: ZohoBillingSubscriptionInvoiceDate | null;
		due_date?: ZohoBillingSubscriptionDueDate | null;
		payment_expected_date?: ZohoBillingSubscriptionPaymentExpectedDate | null;
		ach_payment_initiated?: ZohoBillingSubscriptionAchPaymentInitiated | null;
		/** The list of items which are all included in the invoice. Each item object will have <code>item_id</code>, <code>name</code>, <code>code</code>, <code>price</code>, <code>quantity</code> and <code>item_total</code>. */
		invoice_items?: Array<{
			item_id?: ZohoBillingSubscriptionItemId | null;
			name?: ZohoBillingSubscriptionName | null;
			/** Small description about the Invoice item. */
			description?: ZohoBillingJsonValue | null;
			code?: ZohoBillingSubscriptionCode | null;
			price?: ZohoBillingSubscriptionPrice | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			tags?: ZohoBillingSubscriptionTags | null;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFields | null;
			discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
			item_total?: ZohoBillingSubscriptionItemTotal | null;
		}> | null;
		transaction_type?: ZohoBillingSubscriptionTransactionType | null;
		customer_id?: ZohoBillingSubscriptionCustomerId | null;
		customer_name?: ZohoBillingSubscriptionCustomerName | null;
		email?: ZohoBillingSubscriptionEmail | null;
		total?: ZohoBillingSubscriptionTotal | null;
		payment_made?: ZohoBillingSubscriptionPaymentMade | null;
		balance?: ZohoBillingSubscriptionBalance | null;
		/** The array of objects which contains the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> are applied to the invoice total. */
		coupons?: Array<{
			coupon_code?: ZohoBillingSubscriptionCouponCode | null;
			coupon_name?: ZohoBillingSubscriptionCouponName | null;
			discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
		}> | null;
		credits_applied?: ZohoBillingSubscriptionCreditsApplied | null;
		credits?: Array<{
			creditnote_id?: ZohoBillingSubscriptionCreditnoteId | null;
			creditnotes_number?: ZohoBillingSubscriptionCreditnotesNumber | null;
			credited_date?: ZohoBillingSubscriptionCreditedDate | null;
			credited_amount?: ZohoBillingSubscriptionCreditedAmount | null;
		}> | null;
		/** Taxes associated with the subscription. */
		taxes?: Array<{
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			tax_name?: ZohoBillingSubscriptionTaxName | null;
			tax_amount?: ZohoBillingSubscriptionTaxAmount | null;
		}> | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingSubscriptionIndex | null;
			label?: ZohoBillingSubscriptionLabel | null;
			value?: ZohoBillingSubscriptionValue | null;
			data_type?: ZohoBillingSubscriptionDataType | null;
		}> | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		write_off_amount?: ZohoBillingSubscriptionWriteOffAmount | null;
		/** List of payment objects. Each object will contain <code>payment_id</code>, <code>payment_mode</code>, <code>invoice_payment_id</code>, <code>gateway_transaction_id</code>, <code>description</code>, <code>date</code>, <code>reference_number</code> and <code>amount</code>. */
		payments?: Array<{
			payment_id?: ZohoBillingSubscriptionPaymentId | null;
			payment_mode?: ZohoBillingSubscriptionPaymentMode | null;
			invoice_payment_id?: ZohoBillingSubscriptionInvoicePaymentId | null;
			gateway_transaction_id?: ZohoBillingSubscriptionGatewayTransactionId | null;
			description?: ZohoBillingSubscriptionDescription | null;
			date?: ZohoBillingSubscriptionDate | null;
			reference_number?: ZohoBillingSubscriptionReferenceNumber | null;
			amount?: ZohoBillingSubscriptionAmount | null;
			exchange_rate?: ZohoBillingSubscriptionExchangeRate | null;
		}> | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		billing_address?: ZohoBillingSubscriptionBillingAddress | null;
		shipping_address?: ZohoBillingSubscriptionShippingAddress | null;
		/** Lists the comments added by the system or by user. */
		comments?: Array<{
			comment_id?: ZohoBillingSubscriptionCommentId | null;
			/** Small description about the comment. */
			description?: ZohoBillingJsonValue | null;
			commented_by_id?: ZohoBillingSubscriptionCommentedById | null;
			/** Denotes who has added the comment. It will either <code> Zoho Billing </code> or the user name. */
			commented_by?: ZohoBillingJsonValue | null;
			comment_type?: ZohoBillingSubscriptionCommentType | null;
			/** Date on which the comment was created. */
			date?: ZohoBillingJsonValue | null;
			time?: ZohoBillingSubscriptionTime | null;
			operation_type?: ZohoBillingSubscriptionOperationType | null;
			transaction_id?: ZohoBillingSubscriptionTransactionId | null;
			transaction_type?: ZohoBillingSubscriptionTransactionType | null;
		}> | null;
	} | null;
};

/** Set to true if Bank account can be added for the customer to perform ACH transactions. */
export type ZohoBillingSubscriptionCanAddBankAccount = boolean;

/** If set to "true", a separate invoice will be raised for the setup fee as soon as the subscription's trial period starts. Set the value as "false", or remove this optional argument if you want the setup fee to be billed at the end of the trial period, along with the other subscription related… */
export type ZohoBillingSubscriptionCanChargeSetupFeeImmediately = boolean;

export type ZohoBillingSubscriptionCancelASubscriptionResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
		amount?: ZohoBillingSubscriptionAmount | null;
		created_at?: ZohoBillingSubscriptionCreatedAt | null;
		activated_at?: ZohoBillingSubscriptionActivatedAt | null;
		current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
		current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
		last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
		next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
		expires_at?: ZohoBillingSubscriptionExpiresAt | null;
		interval?: ZohoBillingSubscriptionInterval | null;
		interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
		auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		reference_id?: ZohoBillingSubscriptionReferenceId | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		child_invoice_id?: ZohoBillingSubscriptionChildInvoiceId | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		end_of_term?: ZohoBillingSubscriptionEndOfTerm | null;
		product_id?: ZohoBillingSubscriptionProductId | null;
		product_name?: ZohoBillingSubscriptionProductName | null;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan?: {
			plan_code?: ZohoBillingSubscriptionPlanCode | null;
			name?: ZohoBillingSubscriptionName | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			price?: ZohoBillingSubscriptionPrice | null;
			discount?: ZohoBillingSubscriptionDiscount | null;
			total?: ZohoBillingSubscriptionTotal | null;
			setup_fee?: ZohoBillingSubscriptionSetupFee | null;
			plan_description?: ZohoBillingSubscriptionPlanDescription | null;
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			trial_days?: ZohoBillingSubscriptionTrialDays | null;
		} | null;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code?: ZohoBillingSubscriptionAddonCode | null;
			/** Name of the addon. */
			name?: ZohoBillingJsonValue | null;
			addon_description?: ZohoBillingSubscriptionAddonDescription | null;
			/** Required quantity of the chosen addon. */
			quantity?: number | null;
			/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
			price?: number | null;
			/** Discount applied to the addon, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
			discount?: ZohoBillingJsonValue | null;
			/** Total amount for the addon. */
			total?: ZohoBillingJsonValue | null;
			/** Unique ID of the tax applied for the addon. */
			tax_id?: ZohoBillingJsonValue | null;
		}> | null;
		/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
		coupon?: {
			coupon_code?: ZohoBillingSubscriptionCouponCode | null;
			discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
		} | null;
		/** Customer's card object. This contains <code>payment_gateway</code>, <code>last_four_digits</code>, <code>expiry_month</code> and <code>expiry_year</code>. */
		card?: {
			/** Customer's card ID. */
			card_id?: ZohoBillingJsonValue | null;
			last_four_digits?: ZohoBillingSubscriptionLastFourDigits | null;
			payment_gateway?: ZohoBillingSubscriptionPaymentGateway | null;
			expiry_month?: ZohoBillingSubscriptionExpiryMonth | null;
			expiry_year?: ZohoBillingSubscriptionExpiryYear | null;
		} | null;
		payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		can_add_bank_account?: ZohoBillingSubscriptionCanAddBankAccount | null;
		/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
		customer?: {
			/** A unique ID generated by the server. This can be used as an identifier. */
			customer_id?: ZohoBillingJsonValue | null;
			display_name?: ZohoBillingSubscriptionDisplayName | null;
			salutation?: ZohoBillingSubscriptionSalutation | null;
			first_name?: ZohoBillingSubscriptionFirstName | null;
			last_name?: ZohoBillingSubscriptionLastName | null;
			email?: ZohoBillingSubscriptionEmail | null;
			company_name?: ZohoBillingSubscriptionCompanyName | null;
			billing_address?: ZohoBillingSubscriptionBillingAddress | null;
			shipping_address?: ZohoBillingSubscriptionShippingAddress | null;
			payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
			payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		} | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingSubscriptionIndex | null;
			label?: ZohoBillingSubscriptionLabel | null;
			value?: ZohoBillingSubscriptionValue | null;
			data_type?: ZohoBillingSubscriptionDataType | null;
		}> | null;
		/** Taxes associated wit the subscription. */
		taxes?: Array<{
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			tax_name?: ZohoBillingSubscriptionTaxName | null;
			tax_amount?: ZohoBillingSubscriptionTaxAmount | null;
		}> | null;
		contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociated | null;
		/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
		notes?: Array<{
			note_id?: ZohoBillingSubscriptionNoteId | null;
			/** Comments about the subscription made by the user. */
			description?: string | null;
			commented_by?: ZohoBillingSubscriptionCommentedBy | null;
			commented_time?: ZohoBillingSubscriptionCommentedTime | null;
		}> | null;
		/** List of payment gateways configured for the customer. */
		payment_gateways?: Array<{
			/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
			payment_gateway?: string | null;
		}> | null;
	} | null;
};

/** The date on which a subscription is cancelled. Customers can cancel a subscription themselves. It can also be cancelled if a customer's card couldn't be charged even after multiple attempts. */
export type ZohoBillingSubscriptionCancelledAt = string;

export type ZohoBillingSubscriptionChangeToOnlineofflineModeResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
		amount?: ZohoBillingSubscriptionAmount | null;
		created_at?: ZohoBillingSubscriptionCreatedAt | null;
		activated_at?: ZohoBillingSubscriptionActivatedAt | null;
		current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
		current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
		last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
		next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
		expires_at?: ZohoBillingSubscriptionExpiresAt | null;
		interval?: ZohoBillingSubscriptionInterval | null;
		interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
		auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		reference_id?: ZohoBillingSubscriptionReferenceId | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		child_invoice_id?: ZohoBillingSubscriptionChildInvoiceId | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		end_of_term?: ZohoBillingSubscriptionEndOfTerm | null;
		product_id?: ZohoBillingSubscriptionProductId | null;
		product_name?: ZohoBillingSubscriptionProductName | null;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan?: {
			plan_code?: ZohoBillingSubscriptionPlanCode | null;
			name?: ZohoBillingSubscriptionName | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			price?: ZohoBillingSubscriptionPrice | null;
			discount?: ZohoBillingSubscriptionDiscount | null;
			total?: ZohoBillingSubscriptionTotal | null;
			setup_fee?: ZohoBillingSubscriptionSetupFee | null;
			plan_description?: ZohoBillingSubscriptionPlanDescription | null;
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			trial_days?: ZohoBillingSubscriptionTrialDays | null;
		} | null;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code?: ZohoBillingSubscriptionAddonCode | null;
			/** Name of the addon. */
			name?: ZohoBillingJsonValue | null;
			addon_description?: ZohoBillingSubscriptionAddonDescription | null;
			/** Required quantity of the chosen addon. */
			quantity?: number | null;
			/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
			price?: number | null;
			/** Discount applied to the addon, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
			discount?: ZohoBillingJsonValue | null;
			/** Total amount for the addon. */
			total?: ZohoBillingJsonValue | null;
			/** Unique ID of the tax applied for the addon. */
			tax_id?: ZohoBillingJsonValue | null;
		}> | null;
		/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
		coupon?: {
			coupon_code?: ZohoBillingSubscriptionCouponCode | null;
			discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
		} | null;
		/** Customer's card object. This contains <code>payment_gateway</code>, <code>last_four_digits</code>, <code>expiry_month</code> and <code>expiry_year</code>. */
		card?: {
			/** Customer's card ID. */
			card_id?: ZohoBillingJsonValue | null;
			last_four_digits?: ZohoBillingSubscriptionLastFourDigits | null;
			payment_gateway?: ZohoBillingSubscriptionPaymentGateway | null;
			expiry_month?: ZohoBillingSubscriptionExpiryMonth | null;
			expiry_year?: ZohoBillingSubscriptionExpiryYear | null;
		} | null;
		payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		can_add_bank_account?: ZohoBillingSubscriptionCanAddBankAccount | null;
		/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
		customer?: {
			/** A unique ID generated by the server. This can be used as an identifier. */
			customer_id?: ZohoBillingJsonValue | null;
			display_name?: ZohoBillingSubscriptionDisplayName | null;
			first_name?: ZohoBillingSubscriptionFirstName | null;
			last_name?: ZohoBillingSubscriptionLastName | null;
			email?: ZohoBillingSubscriptionEmail | null;
			company_name?: ZohoBillingSubscriptionCompanyName | null;
			billing_address?: ZohoBillingSubscriptionBillingAddress | null;
			shipping_address?: ZohoBillingSubscriptionShippingAddress | null;
			payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
			payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		} | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingSubscriptionIndex | null;
			label?: ZohoBillingSubscriptionLabel | null;
			value?: ZohoBillingSubscriptionValue | null;
			data_type?: ZohoBillingSubscriptionDataType | null;
		}> | null;
		/** Taxes associated wit the subscription. */
		taxes?: Array<{
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			tax_name?: ZohoBillingSubscriptionTaxName | null;
			tax_amount?: ZohoBillingSubscriptionTaxAmount | null;
		}> | null;
		contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociated | null;
		/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
		notes?: Array<{
			note_id?: ZohoBillingSubscriptionNoteId | null;
			/** Comments about the subscription made by the user. */
			description?: string | null;
			commented_by?: ZohoBillingSubscriptionCommentedBy | null;
			commented_time?: ZohoBillingSubscriptionCommentedTime | null;
		}> | null;
		/** List of payment gateways configured for the customer. */
		payment_gateways?: Array<{
			/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
			payment_gateway?: string | null;
		}> | null;
	} | null;
};

/** Invoice ID of the most recent invoice to which the subscription is associated with. */
export type ZohoBillingSubscriptionChildInvoiceId = string;

/** City of the customer's billing address. */
export type ZohoBillingSubscriptionCity = string;

/** Item code of the item included in the invoice. */
export type ZohoBillingSubscriptionCode = string;

/** Unique Id to denote the comment fro the particular invoice. */
export type ZohoBillingSubscriptionCommentId = string;

/** It denotes whether user comment or system comment. */
export type ZohoBillingSubscriptionCommentType = string;

/** Name of the user who added the comment. */
export type ZohoBillingSubscriptionCommentedBy = string;

/** Unique Id to denote who has commented. */
export type ZohoBillingSubscriptionCommentedById = string;

/** Time at which the comment was added. */
export type ZohoBillingSubscriptionCommentedTime = string;

/** Preferred modes of communication for the contact person at transaction level. */
export type ZohoBillingSubscriptionCommunicationPreference = {
	is_email_enabled?: ZohoBillingSubscriptionIsEmailEnabled | null;
	is_sms_enabled?: ZohoBillingSubscriptionIsSmsEnabled | null;
	is_whatsapp_enabled?: ZohoBillingSubscriptionIsWhatsappEnabled | null;
};

/** Registered name of the company the customer represents. */
export type ZohoBillingSubscriptionCompanyName = string;

/** Email ID of the Contact Person. */
export type ZohoBillingSubscriptionContactPersonEmail = string;

/** First Name of the Contact Person. */
export type ZohoBillingSubscriptionContactPersonFirstName = string;

/** Unique ID of the Contact Person. */
export type ZohoBillingSubscriptionContactPersonId = string;

/** Last Name of the Contact Person. */
export type ZohoBillingSubscriptionContactPersonLastName = string;

/** Mobile Number of the Contact Person. */
export type ZohoBillingSubscriptionContactPersonMobile = string;

/** Name of the Contact Person */
export type ZohoBillingSubscriptionContactPersonName = string;

/** Phone Number of the Contact Person. */
export type ZohoBillingSubscriptionContactPersonPhone = string;

/** Contact persons associated with the transaction. */
export type ZohoBillingSubscriptionContactPersonsAssociated = Array<{
	contact_person_id?: ZohoBillingSubscriptionContactPersonId | null;
	contact_person_name?: ZohoBillingSubscriptionContactPersonName | null;
	first_name?: ZohoBillingSubscriptionContactPersonFirstName | null;
	last_name?: ZohoBillingSubscriptionContactPersonLastName | null;
	contact_person_email?: ZohoBillingSubscriptionContactPersonEmail | null;
	phone?: ZohoBillingSubscriptionContactPersonPhone | null;
	mobile?: ZohoBillingSubscriptionContactPersonMobile | null;
	communication_preference?: ZohoBillingSubscriptionCommunicationPreference | null;
}>;

/** Country of the customer's billing address. */
export type ZohoBillingSubscriptionCountry = string;

/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
export type ZohoBillingSubscriptionCoupon = {
	coupon_code?: ZohoBillingSubscriptionCouponCode | null;
	discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
};

/** The coupon code of the coupon which is to be applied to the subscription. */
export type ZohoBillingSubscriptionCouponCode = string;

/** Name of the coupon applied to the subscription. */
export type ZohoBillingSubscriptionCouponName = string;

export type ZohoBillingSubscriptionCreateASubscriptionResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: ZohoBillingSubscriptionSubscriptionResponse | null;
};

/** Date at which the subscription was created. */
export type ZohoBillingSubscriptionCreatedAt = string;

/** Time at which the subscription was created. */
export type ZohoBillingSubscriptionCreatedTime = string;

/** Credited amount for the invoice */
export type ZohoBillingSubscriptionCreditedAmount = string;

/** Date on which the credit were applied */
export type ZohoBillingSubscriptionCreditedDate = string;

/** Unique ID denoting the credit note. */
export type ZohoBillingSubscriptionCreditnoteId = string;

/** Reference number for the credit note. */
export type ZohoBillingSubscriptionCreditnotesNumber = string;

/** Credits applied for the invoice. */
export type ZohoBillingSubscriptionCreditsApplied = number;

/** Currency code of the currency in which the customer wants to pay. If <code>currency_code</code> is not specified here, the currency chosen in your Zoho Billing organization will be used for billing. <code>currency_id</code> and <code>currency_symbol</code> are set automatically in accordance to… */
export type ZohoBillingSubscriptionCurrencyCode = string;

/** Symbol of the customer's currency. */
export type ZohoBillingSubscriptionCurrencySymbol = string;

/** Date on which the current term of the subscription ends. */
export type ZohoBillingSubscriptionCurrentTermEndsAt = string;

/** Date on which the current term of the subscription started. */
export type ZohoBillingSubscriptionCurrentTermStartsAt = string;

/** Customer ID of the customer for whom a subscription needs to be created. */
export type ZohoBillingSubscriptionCustomerId = string;

/** Name of the customer. */
export type ZohoBillingSubscriptionCustomerName = string;

/** Unique ID to denote the custom field. */
export type ZohoBillingSubscriptionCustomfieldId = string;

/** Data type of the custom field. */
export type ZohoBillingSubscriptionDataType = string;

/** Date at which the comment was commented. */
export type ZohoBillingSubscriptionDate = string;

export type ZohoBillingSubscriptionDeleteANoteResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingSubscriptionDeleteASubscriptionResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingSubscriptionDeleteSubscriptionScheduledChangesResponse =
	{
		code?: number | null;
		message?: string | null;
	};

/** Make a note of why the customer was charged so that if can be used for any future reference. */
export type ZohoBillingSubscriptionDescription = string;

/** Discount applied to the plan, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
export type ZohoBillingSubscriptionDiscount = number;

/** The discount amount included in an invoice on applying a coupon. */
export type ZohoBillingSubscriptionDiscountAmount = number;

/** This will be name which will be displayed in the interface and invoices. */
export type ZohoBillingSubscriptionDisplayName = string;

/** Date on which the payment is due for the invoice. */
export type ZohoBillingSubscriptionDueDate = string;

/** Email address of the customer. */
export type ZohoBillingSubscriptionEmail = string;

/** If there are any changes in the plan's subscriptions, those subscription changes can be made immediately if <code>end_of_term</code> is set to false. If <code>end_of_term</code> is set to true, the subscription changes take effect only after the current term of the subscription ends. */
export type ZohoBillingSubscriptionEndOfTerm = boolean;

/** This will be the exchange rate provided for the organization's currency and the customer's currency. The subscription fee would be the multiplicative product of the original price and the exchange rate. */
export type ZohoBillingSubscriptionExchangeRate = number;

/** This is applicable only when <code>billing_cycle</code> is set for a plan. A subscription expires on the last day of the last billing cycle. */
export type ZohoBillingSubscriptionExpiresAt = string;

/** Expiry month of the customer's card. */
export type ZohoBillingSubscriptionExpiryMonth = number;

/** Expiry year of the customer's card. */
export type ZohoBillingSubscriptionExpiryYear = number;

export type ZohoBillingSubscriptionExtendSubscriptionResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
	} | null;
};

/** Fax number for the customer's billing address. */
export type ZohoBillingSubscriptionFax = string;

/** First name of the customer. */
export type ZohoBillingSubscriptionFirstName = string;

/** Gateway transaction ID provided for the payment made to the invoice. This is applicable only if <code>payment_mode</code> is autotransaction. */
export type ZohoBillingSubscriptionGatewayTransactionId = string;

export type ZohoBillingSubscriptionGetSubscriptionCustomFieldsResponse = {
	code?: number | null;
	message?: string | null;
	/** List of custom fields associated with the subscription. */
	customfields?: Array<{
		/** Unique identifier of the custom field. */
		customfield_id?: string | null;
		/** Display label of the custom field. */
		label?: string | null;
		/** Value of the custom field. */
		value?: string | null;
	}> | null;
};

/** GST Treatment for the customer.<br>Allowed values for <strong><code>gst_treatment</code></strong> : <br><code>business_gst</code>, <code>business_none</code>, <code>consumer</code>, <code>overseas</code><br> <code>business_gst</code> - For a GST Registered business owner.… */
export type ZohoBillingSubscriptionGstTreatment = string;

/** Index of the custom field. It can hold any value from 1 to 10. */
export type ZohoBillingSubscriptionIndex = number;

/** Indicates the number of intervals between each billing. If interval=2, the customer would be billed every two months or years depending on the value for interval_unit. */
export type ZohoBillingSubscriptionInterval = string;

/** It can be either <code>months</code> or <code>years</code>. For interval=2 and interval_unit=months, the customer is billed every two months. */
export type ZohoBillingSubscriptionIntervalUnit = string;

/** Date in which the invoice was generated. */
export type ZohoBillingSubscriptionInvoiceDate = string;

/** Unique ID generated for an invoice. */
export type ZohoBillingSubscriptionInvoiceId = string;

/** Unique ID generated for an instalment of payment made for a particular invoice. */
export type ZohoBillingSubscriptionInvoicePaymentId = string;

/** Card is marked as Backup */
export type ZohoBillingSubscriptionIsBackup = boolean;

/** Used to check if Email communication preference is enabled for the contact person at transaction level. */
export type ZohoBillingSubscriptionIsEmailEnabled = boolean;

/** Indicates whether metered billing is enabled for this subscription. When enabled, invoices generated at renewal are held in pending status until usage-based line items are finalized. */
export type ZohoBillingSubscriptionIsMeteredBilling = boolean;

/** Card is marked as Primary */
export type ZohoBillingSubscriptionIsPrimary = boolean;

/** Used to check if SMS communication preference is enabled for the contact person at transaction level. */
export type ZohoBillingSubscriptionIsSmsEnabled = boolean;

/** Used to check if WhatsApp communication preference is enabled for the contact person at transaction level. */
export type ZohoBillingSubscriptionIsWhatsappEnabled = boolean;

/** Custom fields for a item. */
export type ZohoBillingSubscriptionItemCustomFields = Array<{
	label?: ZohoBillingSubscriptionLabel | null;
	value?: ZohoBillingSubscriptionValue | null;
}>;

/** The ID of the item included in the invoice. */
export type ZohoBillingSubscriptionItemId = string;

/** Cost of an item included in the invoice. This would be the product of quantity of the item included and the price of that item. */
export type ZohoBillingSubscriptionItemTotal = number;

/** Label of the Custom Field */
export type ZohoBillingSubscriptionLabel = string;

/** The date on which the customer was billed last. */
export type ZohoBillingSubscriptionLastBillingAt = string;

/** Last four digits of the customer's card. */
export type ZohoBillingSubscriptionLastFourDigits = number;

/** Last name of the customer. */
export type ZohoBillingSubscriptionLastName = string;

export type ZohoBillingSubscriptionListAllSubscriptionsResponse = {
	code?: number | null;
	message?: string | null;
	subscriptions?: Array<{
		customer_id?: ZohoBillingSubscriptionCustomerId | null;
		customer_name?: ZohoBillingSubscriptionCustomerName | null;
		email?: ZohoBillingSubscriptionEmail | null;
		plan_name?: ZohoBillingSubscriptionPlanName | null;
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		subscription_number?: ZohoBillingSubscriptionSubscriptionNumber | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
		amount?: ZohoBillingSubscriptionAmount | null;
		created_at?: ZohoBillingSubscriptionCreatedAt | null;
		activated_at?: ZohoBillingSubscriptionActivatedAt | null;
		trial_starts_at?: ZohoBillingSubscriptionTrialStartsAt | null;
		cancelled_at?: ZohoBillingSubscriptionCancelledAt | null;
		pause_date?: ZohoBillingSubscriptionPauseDate | null;
		resume_date?: ZohoBillingSubscriptionResumeDate | null;
		current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
		current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
		last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
		next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
		expires_at?: ZohoBillingSubscriptionExpiresAt | null;
		interval?: ZohoBillingSubscriptionInterval | null;
		interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
		auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		reference_id?: ZohoBillingSubscriptionReferenceId | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
	}> | null;
};

export type ZohoBillingSubscriptionListSubscriptionNotesResponse = {
	code?: number | null;
	message?: string | null;
	/** List of notes associated with the subscription. */
	notes?: Array<{
		note_id?: ZohoBillingSubscriptionNoteId | null;
		/** Content of the note. */
		description?: string | null;
		commented_by?: ZohoBillingSubscriptionCommentedBy | null;
		commented_time?: ZohoBillingSubscriptionCommentedTime | null;
	}> | null;
};

/** Name generated by concatenation of the product name and the selected plan. */
export type ZohoBillingSubscriptionName = string;

/** The date on which the customer will be billed next. This will also be the date on which the next term of the subscription starts. */
export type ZohoBillingSubscriptionNextBillingAt = string;

/** Unique ID generated for a note. */
export type ZohoBillingSubscriptionNoteId = string;

/** Unique number generated for the invoice. */
export type ZohoBillingSubscriptionNumber = string;

/** Type of operation performed on the invoice. */
export type ZohoBillingSubscriptionOperationType = string;

export type ZohoBillingSubscriptionPauseSubscriptionResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
	} | null;
};

/** Date on which the subscription is scheduled to be paused. Format: <code>yyyy-mm-dd</code>. */
export type ZohoBillingSubscriptionPauseDate = string;

/** A date to specify the expected payment date. */
export type ZohoBillingSubscriptionPaymentExpectedDate = string;

/** Payment gateway through which payment needs to be made. Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>,… */
export type ZohoBillingSubscriptionPaymentGateway = string;

/** The payment ID of the payment made for the invoice. */
export type ZohoBillingSubscriptionPaymentId = string;

/** Payments can be made in multiple instalments. payment_made refers to the amount paid for the invoice in the respective instalment. */
export type ZohoBillingSubscriptionPaymentMade = number;

/** The mode in which payment is made for the invoice. This can be <code>check</code>, <code>cash</code>, <code>creditcard</code>, <code>banktransfer</code>, <code>bankremittance</code>, <code>autotransaction</code> or <code>others</code>. */
export type ZohoBillingSubscriptionPaymentMode = string;

/** Payment Due details for the invoices. */
export type ZohoBillingSubscriptionPaymentTerms = number;

/** Label for the paymet due details. */
export type ZohoBillingSubscriptionPaymentTermsLabel = string;

/** Place of Supply for the customer's subscription. */
export type ZohoBillingSubscriptionPlaceOfSupply = string;

/** Plan code of the plan that is to be subscribed to the customer. This is the alphanumeric string defined when the plan was created. Obtain it using the Plans API (GET /plans) or from the Create Plan response. */
export type ZohoBillingSubscriptionPlanCode = string;

/** Description of the plan exclusive to this subscription. This will be displayed in place of the plan name in invoices generated for this subscription. */
export type ZohoBillingSubscriptionPlanDescription = string;

/** Name of the plan. */
export type ZohoBillingSubscriptionPlanName = string;

export type ZohoBillingSubscriptionPostponeRenewalResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
		amount?: ZohoBillingSubscriptionAmount | null;
		created_at?: ZohoBillingSubscriptionCreatedAt | null;
		activated_at?: ZohoBillingSubscriptionActivatedAt | null;
		current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
		current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
		last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
		next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
		expires_at?: ZohoBillingSubscriptionExpiresAt | null;
		interval?: ZohoBillingSubscriptionInterval | null;
		interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
		auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		reference_id?: ZohoBillingSubscriptionReferenceId | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		child_invoice_id?: ZohoBillingSubscriptionChildInvoiceId | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		end_of_term?: ZohoBillingSubscriptionEndOfTerm | null;
		product_id?: ZohoBillingSubscriptionProductId | null;
		product_name?: ZohoBillingSubscriptionProductName | null;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan?: {
			plan_code?: ZohoBillingSubscriptionPlanCode | null;
			name?: ZohoBillingSubscriptionName | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			price?: ZohoBillingSubscriptionPrice | null;
			discount?: ZohoBillingSubscriptionDiscount | null;
			total?: ZohoBillingSubscriptionTotal | null;
			setup_fee?: ZohoBillingSubscriptionSetupFee | null;
			plan_description?: ZohoBillingSubscriptionPlanDescription | null;
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			trial_days?: ZohoBillingSubscriptionTrialDays | null;
		} | null;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code?: ZohoBillingSubscriptionAddonCode | null;
			/** Name of the addon. */
			name?: ZohoBillingJsonValue | null;
			addon_description?: ZohoBillingSubscriptionAddonDescription | null;
			/** Required quantity of the chosen addon. */
			quantity?: number | null;
			/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
			price?: number | null;
			/** Discount applied to the addon, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
			discount?: ZohoBillingJsonValue | null;
			/** Total amount for the addon. */
			total?: ZohoBillingJsonValue | null;
			/** Unique ID of the tax applied for the addon. */
			tax_id?: ZohoBillingJsonValue | null;
		}> | null;
		/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
		coupon?: {
			coupon_code?: ZohoBillingSubscriptionCouponCode | null;
			discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
		} | null;
		/** Customer's card object. This contains <code>payment_gateway</code>, <code>last_four_digits</code>, <code>expiry_month</code> and <code>expiry_year</code>. */
		card?: {
			/** Customer's card ID. */
			card_id?: ZohoBillingJsonValue | null;
			last_four_digits?: ZohoBillingSubscriptionLastFourDigits | null;
			payment_gateway?: ZohoBillingSubscriptionPaymentGateway | null;
			expiry_month?: ZohoBillingSubscriptionExpiryMonth | null;
			expiry_year?: ZohoBillingSubscriptionExpiryYear | null;
		} | null;
		payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		can_add_bank_account?: ZohoBillingSubscriptionCanAddBankAccount | null;
		/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
		customer?: {
			/** A unique ID generated by the server. This can be used as an identifier. */
			customer_id?: ZohoBillingJsonValue | null;
			display_name?: ZohoBillingSubscriptionDisplayName | null;
			first_name?: ZohoBillingSubscriptionFirstName | null;
			last_name?: ZohoBillingSubscriptionLastName | null;
			email?: ZohoBillingSubscriptionEmail | null;
			company_name?: ZohoBillingSubscriptionCompanyName | null;
			billing_address?: ZohoBillingSubscriptionBillingAddress | null;
			shipping_address?: ZohoBillingSubscriptionShippingAddress | null;
			payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
			payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		} | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingSubscriptionIndex | null;
			label?: ZohoBillingSubscriptionLabel | null;
			value?: ZohoBillingSubscriptionValue | null;
			data_type?: ZohoBillingSubscriptionDataType | null;
		}> | null;
		/** Taxes associated wit the subscription. */
		taxes?: Array<{
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			tax_name?: ZohoBillingSubscriptionTaxName | null;
			tax_amount?: ZohoBillingSubscriptionTaxAmount | null;
		}> | null;
		contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociated | null;
		/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
		notes?: Array<{
			note_id?: ZohoBillingSubscriptionNoteId | null;
			/** Comments about the subscription made by the user. */
			description?: string | null;
			commented_by?: ZohoBillingSubscriptionCommentedBy | null;
			commented_time?: ZohoBillingSubscriptionCommentedTime | null;
		}> | null;
		/** List of payment gateways configured for the customer. */
		payment_gateways?: Array<{
			/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
			payment_gateway?: string | null;
		}> | null;
	} | null;
};

/** Price of a plan for a particular subscription. If a value is provided here, the plan's price for this subscription will be changed to the given value. If no value is provided, the plan's price would be the same as what it was when it was created. */
export type ZohoBillingSubscriptionPrice = number;

/** Unique identifier of the price book associated with the subscription. */
export type ZohoBillingSubscriptionPricebookId = string;

/** Product ID of the product to which the plan is associated with. */
export type ZohoBillingSubscriptionProductId = string;

/** Name of the product which the plan belongs to. */
export type ZohoBillingSubscriptionProductName = string;

/** Required quantity of the chosen plan. */
export type ZohoBillingSubscriptionQuantity = number;

export type ZohoBillingSubscriptionReactivateSubscriptionResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
		amount?: ZohoBillingSubscriptionAmount | null;
		created_at?: ZohoBillingSubscriptionCreatedAt | null;
		activated_at?: ZohoBillingSubscriptionActivatedAt | null;
		current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
		current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
		last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
		next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
		expires_at?: ZohoBillingSubscriptionExpiresAt | null;
		interval?: ZohoBillingSubscriptionInterval | null;
		interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
		auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		reference_id?: ZohoBillingSubscriptionReferenceId | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		child_invoice_id?: ZohoBillingSubscriptionChildInvoiceId | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		end_of_term?: ZohoBillingSubscriptionEndOfTerm | null;
		product_id?: ZohoBillingSubscriptionProductId | null;
		product_name?: ZohoBillingSubscriptionProductName | null;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan?: {
			plan_code?: ZohoBillingSubscriptionPlanCode | null;
			name?: ZohoBillingSubscriptionName | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			price?: ZohoBillingSubscriptionPrice | null;
			tags?: ZohoBillingSubscriptionTags | null;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFields | null;
			discount?: ZohoBillingSubscriptionDiscount | null;
			total?: ZohoBillingSubscriptionTotal | null;
			setup_fee?: ZohoBillingSubscriptionSetupFee | null;
			plan_description?: ZohoBillingSubscriptionPlanDescription | null;
			billing_cycles?: ZohoBillingSubscriptionBillingCycles | null;
			trial_days?: ZohoBillingSubscriptionTrialDays | null;
		} | null;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code?: ZohoBillingSubscriptionAddonCode | null;
			/** Name of the addon. */
			name?: ZohoBillingJsonValue | null;
			addon_description?: ZohoBillingSubscriptionAddonDescription | null;
			/** Required quantity of the chosen addon. */
			quantity?: number | null;
			tags?: ZohoBillingSubscriptionTags | null;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFields | null;
			/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
			price?: number | null;
			/** Discount applied to the addon, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
			discount?: ZohoBillingJsonValue | null;
			/** Total amount for the addon. */
			total?: ZohoBillingJsonValue | null;
		}> | null;
		/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
		coupon?: {
			coupon_code?: ZohoBillingSubscriptionCouponCode | null;
			discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
		} | null;
		/** Customer's card object. This contains <code>payment_gateway</code>, <code>last_four_digits</code>, <code>expiry_month</code> and <code>expiry_year</code>. */
		card?: {
			/** Customer's card ID. */
			card_id?: ZohoBillingJsonValue | null;
			last_four_digits?: ZohoBillingSubscriptionLastFourDigits | null;
			payment_gateway?: ZohoBillingSubscriptionPaymentGateway | null;
			expiry_month?: ZohoBillingSubscriptionExpiryMonth | null;
			expiry_year?: ZohoBillingSubscriptionExpiryYear | null;
		} | null;
		payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		can_add_bank_account?: ZohoBillingSubscriptionCanAddBankAccount | null;
		/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
		customer?: {
			/** A unique ID generated by the server. This can be used as an identifier. */
			customer_id?: ZohoBillingJsonValue | null;
			display_name?: ZohoBillingSubscriptionDisplayName | null;
			first_name?: ZohoBillingSubscriptionFirstName | null;
			last_name?: ZohoBillingSubscriptionLastName | null;
			email?: ZohoBillingSubscriptionEmail | null;
			company_name?: ZohoBillingSubscriptionCompanyName | null;
			billing_address?: ZohoBillingSubscriptionBillingAddress | null;
			shipping_address?: ZohoBillingSubscriptionShippingAddress | null;
			payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
			payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		} | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingSubscriptionIndex | null;
			label?: ZohoBillingSubscriptionLabel | null;
			value?: ZohoBillingSubscriptionValue | null;
			data_type?: ZohoBillingSubscriptionDataType | null;
		}> | null;
		/** Taxes associated with the subscription. */
		taxes?: Array<{
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			tax_name?: ZohoBillingSubscriptionTaxName | null;
			tax_amount?: ZohoBillingSubscriptionTaxAmount | null;
		}> | null;
		contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociated | null;
		/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
		notes?: Array<{
			note_id?: ZohoBillingSubscriptionNoteId | null;
			/** Comments about the subscription made by the user. */
			description?: string | null;
			commented_by?: ZohoBillingSubscriptionCommentedBy | null;
			commented_time?: ZohoBillingSubscriptionCommentedTime | null;
		}> | null;
		/** List of payment gateways configured for the customer. */
		payment_gateways?: Array<{
			/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
			payment_gateway?: string | null;
		}> | null;
	} | null;
};

/** A string of your choice is required to easily identify and keep track of your subscriptions. */
export type ZohoBillingSubscriptionReferenceId = string;

/** Reference number of the invoice for which payment is made. */
export type ZohoBillingSubscriptionReferenceNumber = string;

export type ZohoBillingSubscriptionRemoveACouponResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingSubscriptionRemoveCardResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingSubscriptionResumeSubscriptionResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
	} | null;
};

/** Date on which the paused subscription is scheduled to resume. Format: <code>yyyy-mm-dd</code>. */
export type ZohoBillingSubscriptionResumeDate = string;

export type ZohoBillingSubscriptionRetrieveASubscriptionResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		/** A unique ID if the subscription has any unbilled charges for the duration. */
		unbilled_charge_id?: string | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
		amount?: ZohoBillingSubscriptionAmount | null;
		created_at?: ZohoBillingSubscriptionCreatedAt | null;
		activated_at?: ZohoBillingSubscriptionActivatedAt | null;
		current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
		current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
		last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
		next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
		expires_at?: ZohoBillingSubscriptionExpiresAt | null;
		interval?: ZohoBillingSubscriptionInterval | null;
		interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
		auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		reference_id?: ZohoBillingSubscriptionReferenceId | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		child_invoice_id?: ZohoBillingSubscriptionChildInvoiceId | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		end_of_term?: ZohoBillingSubscriptionEndOfTerm | null;
		product_id?: ZohoBillingSubscriptionProductId | null;
		product_name?: ZohoBillingSubscriptionProductName | null;
		trial_starts_at?: ZohoBillingSubscriptionTrialStartsAt | null;
		trial_ends_at?: ZohoBillingSubscriptionTrialEndsAt | null;
		cancelled_at?: ZohoBillingSubscriptionCancelledAt | null;
		gst_treatment?: ZohoBillingSubscriptionGstTreatment | null;
		place_of_supply?: ZohoBillingSubscriptionPlaceOfSupply | null;
		shipping_gst_no?: ZohoBillingSubscriptionShippingGstNo | null;
		shipping_trader_name?: ZohoBillingSubscriptionShippingTraderName | null;
		shipping_legal_name?: ZohoBillingSubscriptionShippingLegalName | null;
		pricebook_id?: ZohoBillingSubscriptionPricebookId | null;
		is_metered_billing?: ZohoBillingSubscriptionIsMeteredBilling | null;
		bank_account_id?: ZohoBillingSubscriptionBankAccountId | null;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan?: {
			plan_code?: ZohoBillingSubscriptionPlanCode | null;
			name?: ZohoBillingSubscriptionName | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFields | null;
			price?: ZohoBillingSubscriptionPrice | null;
			tags?: ZohoBillingSubscriptionTags | null;
			discount?: ZohoBillingSubscriptionDiscount | null;
			total?: ZohoBillingSubscriptionTotal | null;
			setup_fee?: ZohoBillingSubscriptionSetupFee | null;
			plan_description?: ZohoBillingSubscriptionPlanDescription | null;
			/** Description of the plan as shown in the subscription. */
			description?: string | null;
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			trial_days?: ZohoBillingSubscriptionTrialDays | null;
		} | null;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code?: ZohoBillingSubscriptionAddonCode | null;
			/** Name of the addon. */
			name?: ZohoBillingJsonValue | null;
			addon_description?: ZohoBillingSubscriptionAddonDescription | null;
			/** Required quantity of the chosen addon. */
			quantity?: number | null;
			tags?: ZohoBillingSubscriptionTags | null;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFields | null;
			/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
			price?: number | null;
			/** Discount applied to the addon, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
			discount?: ZohoBillingJsonValue | null;
			/** Total amount for the addon. */
			total?: ZohoBillingJsonValue | null;
			/** Unique ID of the tax applied for the addon. */
			tax_id?: ZohoBillingJsonValue | null;
		}> | null;
		/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
		coupon?: {
			coupon_code?: ZohoBillingSubscriptionCouponCode | null;
			discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
		} | null;
		/** Customer's card object. This contains <code>payment_gateway</code>, <code>last_four_digits</code>, <code>expiry_month</code> and <code>expiry_year</code>. */
		card?: {
			/** Customer's card ID. */
			card_id?: ZohoBillingJsonValue | null;
			last_four_digits?: ZohoBillingSubscriptionLastFourDigits | null;
			payment_gateway?: ZohoBillingSubscriptionPaymentGateway | null;
			expiry_month?: ZohoBillingSubscriptionExpiryMonth | null;
			expiry_year?: ZohoBillingSubscriptionExpiryYear | null;
			is_primary?: ZohoBillingSubscriptionIsPrimary | null;
			is_backup?: ZohoBillingSubscriptionIsBackup | null;
		} | null;
		payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		can_add_bank_account?: ZohoBillingSubscriptionCanAddBankAccount | null;
		/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
		customer?: {
			/** A unique ID generated by the server. This can be used as an identifier. */
			customer_id?: ZohoBillingJsonValue | null;
			display_name?: ZohoBillingSubscriptionDisplayName | null;
			first_name?: ZohoBillingSubscriptionFirstName | null;
			last_name?: ZohoBillingSubscriptionLastName | null;
			email?: ZohoBillingSubscriptionEmail | null;
			company_name?: ZohoBillingSubscriptionCompanyName | null;
			billing_address?: ZohoBillingSubscriptionBillingAddress | null;
			shipping_address?: ZohoBillingSubscriptionShippingAddress | null;
			payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
			payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		} | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingSubscriptionIndex | null;
			label?: ZohoBillingSubscriptionLabel | null;
			value?: ZohoBillingSubscriptionValue | null;
			data_type?: ZohoBillingSubscriptionDataType | null;
		}> | null;
		/** Taxes associated wit the subscription. */
		taxes?: Array<{
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			tax_name?: ZohoBillingSubscriptionTaxName | null;
			tax_amount?: ZohoBillingSubscriptionTaxAmount | null;
		}> | null;
		contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociated | null;
		/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
		notes?: Array<{
			note_id?: ZohoBillingSubscriptionNoteId | null;
			/** Comments about the subscription made by the user. */
			description?: string | null;
			commented_by?: ZohoBillingSubscriptionCommentedBy | null;
			commented_time?: ZohoBillingSubscriptionCommentedTime | null;
		}> | null;
		/** List of payment gateways configured for the customer. */
		payment_gateways?: Array<{
			/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
			payment_gateway?: string | null;
		}> | null;
	} | null;
};

/** Unique Id of the sales person assigned for the subscription. */
export type ZohoBillingSubscriptionSalespersonId = string;

/** Name of the sales person assigned for the subscription. */
export type ZohoBillingSubscriptionSalespersonName = string;

/** Salutation of the customer. */
export type ZohoBillingSubscriptionSalutation = string;

/** Setup fee for the plan. */
export type ZohoBillingSubscriptionSetupFee = number;

/** Customer's shipping address object. It contains <code>attention</code>, <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code>, <code>country</code> and <code>fax</code>. */
export type ZohoBillingSubscriptionShippingAddress = {
	/** Attention of the customer's shipping address. */
	attention?: string | null;
	/** Street of the customer's shipping address. */
	street?: string | null;
	/** City of the customer's shipping address. */
	city?: string | null;
	/** State of the customer's shipping address. */
	state?: string | null;
	/** Zip code of the customer's shipping address. */
	zip?: string | null;
	/** Country of the customer's shipping address. */
	country?: string | null;
	/** Fax number of the customer's shipping address. */
	fax?: string | null;
};

/** GSTIN of the shipping party, when it differs from the billed customer. Used for e-Way Bill and e-Invoice compliance. Max-length [15]. */
export type ZohoBillingSubscriptionShippingGstNo = string;

/** Legal name of the shipping party, when it differs from the billed customer. Used for e-Invoice compliance. Max-length [100]. */
export type ZohoBillingSubscriptionShippingLegalName = string;

/** Trade name of the shipping party, when it differs from the billed customer. Used for e-Way Bill and e-Invoice compliance. Max-length [100]. */
export type ZohoBillingSubscriptionShippingTraderName = string;

/** State of the customer's billing address. */
export type ZohoBillingSubscriptionState = string;

/** The status of the subscription. It can be <code>live</code>, <code>trial</code>, <code>dunning</code>, <code>unpaid</code>, <code>non_renewing</code>, <code>cancelled</code>, <code>creation_failed</code>, <code>cancelled_from_dunning</code>, <code>expired</code>, <code>trial_expired</code> or… */
export type ZohoBillingSubscriptionStatus = string;

/** Street of the customer's billing address. */
export type ZohoBillingSubscriptionStreet = string;

export type ZohoBillingSubscriptionSubscriptionActivitiesResponse = {
	code?: number | null;
	message?: string | null;
	activities?: Array<{
		activity_id?: ZohoBillingSubscriptionActivityId | null;
		/** Make a note of why the customer was charged so that if can be used for any future reference. */
		description?: string | null;
		activity_time?: ZohoBillingSubscriptionActivityTime | null;
		/** Name of the user who added the comment. */
		commented_by?: ZohoBillingJsonValue | null;
	}> | null;
};

export type ZohoBillingSubscriptionSubscriptionResponse = {
	subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
	subscription_number?: ZohoBillingSubscriptionSubscriptionNumber | null;
	name?: ZohoBillingSubscriptionName | null;
	status?: ZohoBillingSubscriptionStatus | null;
	amount?: ZohoBillingSubscriptionAmount | null;
	created_at?: ZohoBillingSubscriptionCreatedAt | null;
	activated_at?: ZohoBillingSubscriptionActivatedAt | null;
	current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
	current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
	last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
	next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
	expires_at?: ZohoBillingSubscriptionExpiresAt | null;
	pause_date?: ZohoBillingSubscriptionPauseDate | null;
	resume_date?: ZohoBillingSubscriptionResumeDate | null;
	interval?: ZohoBillingSubscriptionInterval | null;
	interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
	auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
	created_time?: ZohoBillingSubscriptionCreatedTime | null;
	updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
	reference_id?: ZohoBillingSubscriptionReferenceId | null;
	place_of_supply?: ZohoBillingSubscriptionPlaceOfSupply | null;
	salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
	salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
	child_invoice_id?: ZohoBillingSubscriptionChildInvoiceId | null;
	currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
	currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
	end_of_term?: ZohoBillingSubscriptionEndOfTerm | null;
	product_id?: ZohoBillingSubscriptionProductId | null;
	product_name?: ZohoBillingSubscriptionProductName | null;
	trial_starts_at?: ZohoBillingSubscriptionTrialStartsAt | null;
	trial_ends_at?: ZohoBillingSubscriptionTrialEndsAt | null;
	cancelled_at?: ZohoBillingSubscriptionCancelledAt | null;
	gst_treatment?: ZohoBillingSubscriptionGstTreatment | null;
	pricebook_id?: ZohoBillingSubscriptionPricebookId | null;
	is_metered_billing?: ZohoBillingSubscriptionIsMeteredBilling | null;
	bank_account_id?: ZohoBillingSubscriptionBankAccountId | null;
	/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
	plan?: {
		plan_code?: ZohoBillingSubscriptionPlanCode | null;
		name?: ZohoBillingSubscriptionName | null;
		quantity?: ZohoBillingSubscriptionQuantity | null;
		price?: ZohoBillingSubscriptionPrice | null;
		tags?: ZohoBillingSubscriptionTags | null;
		item_custom_fields?: ZohoBillingSubscriptionItemCustomFields | null;
		discount?: ZohoBillingSubscriptionDiscount | null;
		total?: ZohoBillingSubscriptionTotal | null;
		setup_fee?: ZohoBillingSubscriptionSetupFee | null;
		plan_description?: ZohoBillingSubscriptionPlanDescription | null;
		/** Description of the plan as shown in the subscription. */
		description?: string | null;
		tax_id?: ZohoBillingSubscriptionTaxId | null;
		trial_days?: ZohoBillingSubscriptionTrialDays | null;
	} | null;
	/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
	addons?: Array<{
		addon_code?: ZohoBillingSubscriptionAddonCode | null;
		/** Name of the addon. */
		name?: ZohoBillingJsonValue | null;
		addon_description?: ZohoBillingSubscriptionAddonDescription | null;
		/** Required quantity of the chosen addon. */
		quantity?: number | null;
		tags?: ZohoBillingSubscriptionTags | null;
		item_custom_fields?: ZohoBillingSubscriptionItemCustomFields | null;
		/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
		price?: number | null;
		/** Discount applied to the addon, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
		discount?: ZohoBillingJsonValue | null;
		/** Total amount for the addon. */
		total?: ZohoBillingJsonValue | null;
		/** Unique ID of the tax applied for the addon. */
		tax_id?: ZohoBillingJsonValue | null;
	}> | null;
	/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
	coupon?: {
		coupon_code?: ZohoBillingSubscriptionCouponCode | null;
		discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
	} | null;
	/** Customer's card object. This contains <code>payment_gateway</code>, <code>last_four_digits</code>, <code>expiry_month</code> and <code>expiry_year</code>. */
	card?: {
		/** Customer's card ID. */
		card_id?: ZohoBillingJsonValue | null;
		last_four_digits?: ZohoBillingSubscriptionLastFourDigits | null;
		payment_gateway?: ZohoBillingSubscriptionPaymentGateway | null;
		expiry_month?: ZohoBillingSubscriptionExpiryMonth | null;
		expiry_year?: ZohoBillingSubscriptionExpiryYear | null;
	} | null;
	payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
	payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
	can_add_bank_account?: ZohoBillingSubscriptionCanAddBankAccount | null;
	/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
	customer?: {
		/** A unique ID generated by the server. This can be used as an identifier. */
		customer_id?: ZohoBillingJsonValue | null;
		display_name?: ZohoBillingSubscriptionDisplayName | null;
		salutation?: ZohoBillingSubscriptionSalutation | null;
		first_name?: ZohoBillingSubscriptionFirstName | null;
		last_name?: ZohoBillingSubscriptionLastName | null;
		email?: ZohoBillingSubscriptionEmail | null;
		company_name?: ZohoBillingSubscriptionCompanyName | null;
		billing_address?: ZohoBillingSubscriptionBillingAddress | null;
		shipping_address?: ZohoBillingSubscriptionShippingAddress | null;
		payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
	} | null;
	/** Additional fields for the invoices. */
	custom_fields?: Array<{
		index?: ZohoBillingSubscriptionIndex | null;
		label?: ZohoBillingSubscriptionLabel | null;
		value?: ZohoBillingSubscriptionValue | null;
		data_type?: ZohoBillingSubscriptionDataType | null;
	}> | null;
	/** Taxes associated wit the subscription. */
	taxes?: Array<{
		tax_id?: ZohoBillingSubscriptionTaxId | null;
		tax_name?: ZohoBillingSubscriptionTaxName | null;
		tax_amount?: ZohoBillingSubscriptionTaxAmount | null;
	}> | null;
	contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociated | null;
	/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
	notes?: Array<{
		note_id?: ZohoBillingSubscriptionNoteId | null;
		/** Comments about the subscription made by the user. */
		description?: string | null;
		commented_by?: ZohoBillingSubscriptionCommentedBy | null;
		commented_time?: ZohoBillingSubscriptionCommentedTime | null;
	}> | null;
	/** List of payment gateways configured for the customer. */
	payment_gateways?: Array<{
		/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
		payment_gateway?: string | null;
	}> | null;
	/** A unique ID if the subscription has any unbilled charges for the duration. */
	unbilled_charge_id?: string | null;
	can_charge_setup_fee_immediately?: ZohoBillingSubscriptionCanChargeSetupFeeImmediately | null;
};

/** Unique ID generated for a subscription. */
export type ZohoBillingSubscriptionSubscriptionId = string;

/** A unique identifier assigned to a subscription, used to reference it in API requests. */
export type ZohoBillingSubscriptionSubscriptionNumber = string;

/** ID of the Tag */
export type ZohoBillingSubscriptionTagId = string;

/** Id of the Tag Option */
export type ZohoBillingSubscriptionTagOptionId = string;

/** List of tags to be associated. */
export type ZohoBillingSubscriptionTags = Array<{
	tag_id?: ZohoBillingSubscriptionTagId | null;
	tag_option_id?: ZohoBillingSubscriptionTagOptionId | null;
}>;

/** Tax amount applied to the subscription. */
export type ZohoBillingSubscriptionTaxAmount = string;

/** Unique ID of the tax or tax group that can be collected from the contact. Tax can be given only if <code>is_taxable</code> is <code>true</code>. */
export type ZohoBillingSubscriptionTaxId = string;

/** Name of the tax to which subscription is associated. */
export type ZohoBillingSubscriptionTaxName = string;

/** Details of the taxes associated with the subscription. */
export type ZohoBillingSubscriptionTaxes = Array<{
	tax_id?: ZohoBillingSubscriptionTaxId | null;
	tax_name?: ZohoBillingSubscriptionTaxName | null;
	tax_amount?: ZohoBillingSubscriptionTaxAmount | null;
}>;

/** Time at which the comment was commented. */
export type ZohoBillingSubscriptionTime = string;

export type ZohoBillingSubscriptionToggleMeteredBillingResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
	} | null;
};

/** Total amount for the plan. */
export type ZohoBillingSubscriptionTotal = number;

/** Unique ID to denote the transaction. */
export type ZohoBillingSubscriptionTransactionId = string;

/** Small description about the type of transaction. */
export type ZohoBillingSubscriptionTransactionType = string;

/** Number of free trial days granted to a customer subscribed to this plan. Trial days for the subscription mentioned here will override the number of trial days provided at the time plan creation. This will be applicable even if exclude_trial=true. */
export type ZohoBillingSubscriptionTrialDays = number;

/** Date on which the trial period for the subscription ends. Format: <code>yyyy-mm-dd</code>. */
export type ZohoBillingSubscriptionTrialEndsAt = string;

/** Date on which the trial period for the subscription starts. Format: <code>yyyy-mm-dd</code>. */
export type ZohoBillingSubscriptionTrialStartsAt = string;

export type ZohoBillingSubscriptionUpdateASubscriptionResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
		amount?: ZohoBillingSubscriptionAmount | null;
		created_at?: ZohoBillingSubscriptionCreatedAt | null;
		activated_at?: ZohoBillingSubscriptionActivatedAt | null;
		current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
		current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
		last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
		next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
		expires_at?: ZohoBillingSubscriptionExpiresAt | null;
		interval?: ZohoBillingSubscriptionInterval | null;
		interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
		auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		reference_id?: ZohoBillingSubscriptionReferenceId | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		child_invoice_id?: ZohoBillingSubscriptionChildInvoiceId | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		end_of_term?: ZohoBillingSubscriptionEndOfTerm | null;
		product_id?: ZohoBillingSubscriptionProductId | null;
		product_name?: ZohoBillingSubscriptionProductName | null;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan?: {
			plan_code?: ZohoBillingSubscriptionPlanCode | null;
			name?: ZohoBillingSubscriptionName | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			price?: ZohoBillingSubscriptionPrice | null;
			tags?: ZohoBillingSubscriptionTags | null;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFields | null;
			discount?: ZohoBillingSubscriptionDiscount | null;
			total?: ZohoBillingSubscriptionTotal | null;
			setup_fee?: ZohoBillingSubscriptionSetupFee | null;
			plan_description?: ZohoBillingSubscriptionPlanDescription | null;
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			trial_days?: ZohoBillingSubscriptionTrialDays | null;
		} | null;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code?: ZohoBillingSubscriptionAddonCode | null;
			/** Name of the addon. */
			name?: ZohoBillingJsonValue | null;
			addon_description?: ZohoBillingSubscriptionAddonDescription | null;
			/** Required quantity of the chosen addon. */
			quantity?: number | null;
			tags?: ZohoBillingSubscriptionTags | null;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFields | null;
			/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
			price?: number | null;
			/** Discount applied to the addon, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
			discount?: ZohoBillingJsonValue | null;
			/** Total amount for the addon. */
			total?: ZohoBillingJsonValue | null;
			/** Unique ID of the tax applied for the addon. */
			tax_id?: ZohoBillingJsonValue | null;
		}> | null;
		/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
		coupon?: {
			coupon_code?: ZohoBillingSubscriptionCouponCode | null;
			discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
		} | null;
		/** Customer's card object. This contains <code>payment_gateway</code>, <code>last_four_digits</code>, <code>expiry_month</code> and <code>expiry_year</code>. */
		card?: {
			/** Customer's card ID. */
			card_id?: ZohoBillingJsonValue | null;
			last_four_digits?: ZohoBillingSubscriptionLastFourDigits | null;
			payment_gateway?: ZohoBillingSubscriptionPaymentGateway | null;
			expiry_month?: ZohoBillingSubscriptionExpiryMonth | null;
			expiry_year?: ZohoBillingSubscriptionExpiryYear | null;
		} | null;
		payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		can_add_bank_account?: ZohoBillingSubscriptionCanAddBankAccount | null;
		/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
		customer?: {
			display_name?: ZohoBillingSubscriptionDisplayName | null;
			salutation?: ZohoBillingSubscriptionSalutation | null;
			first_name?: ZohoBillingSubscriptionFirstName | null;
			last_name?: ZohoBillingSubscriptionLastName | null;
			email?: ZohoBillingSubscriptionEmail | null;
			company_name?: ZohoBillingSubscriptionCompanyName | null;
			billing_address?: ZohoBillingSubscriptionBillingAddress | null;
			shipping_address?: ZohoBillingSubscriptionShippingAddress | null;
			payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
			payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		} | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingSubscriptionIndex | null;
			label?: ZohoBillingSubscriptionLabel | null;
			value?: ZohoBillingSubscriptionValue | null;
			data_type?: ZohoBillingSubscriptionDataType | null;
		}> | null;
		/** Taxes associated wit the subscription. */
		taxes?: Array<{
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			tax_name?: ZohoBillingSubscriptionTaxName | null;
			tax_amount?: ZohoBillingSubscriptionTaxAmount | null;
		}> | null;
		contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociated | null;
		/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
		notes?: Array<{
			note_id?: ZohoBillingSubscriptionNoteId | null;
			/** Comments about the subscription made by the user. */
			description?: string | null;
			commented_by?: ZohoBillingSubscriptionCommentedBy | null;
			commented_time?: ZohoBillingSubscriptionCommentedTime | null;
		}> | null;
		/** List of payment gateways configured for the customer. */
		payment_gateways?: Array<{
			/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
			payment_gateway?: string | null;
		}> | null;
		can_charge_setup_fee_immediately?: ZohoBillingSubscriptionCanChargeSetupFeeImmediately | null;
	} | null;
};

export type ZohoBillingSubscriptionUpdateCardResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
		amount?: ZohoBillingSubscriptionAmount | null;
		created_at?: ZohoBillingSubscriptionCreatedAt | null;
		activated_at?: ZohoBillingSubscriptionActivatedAt | null;
		current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
		current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
		last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
		next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
		expires_at?: ZohoBillingSubscriptionExpiresAt | null;
		interval?: ZohoBillingSubscriptionInterval | null;
		interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
		auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		reference_id?: ZohoBillingSubscriptionReferenceId | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		child_invoice_id?: ZohoBillingSubscriptionChildInvoiceId | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		end_of_term?: ZohoBillingSubscriptionEndOfTerm | null;
		product_id?: ZohoBillingSubscriptionProductId | null;
		product_name?: ZohoBillingSubscriptionProductName | null;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan?: {
			plan_code?: ZohoBillingSubscriptionPlanCode | null;
			name?: ZohoBillingSubscriptionName | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			price?: ZohoBillingSubscriptionPrice | null;
			discount?: ZohoBillingSubscriptionDiscount | null;
			total?: ZohoBillingSubscriptionTotal | null;
			setup_fee?: ZohoBillingSubscriptionSetupFee | null;
			plan_description?: ZohoBillingSubscriptionPlanDescription | null;
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			trial_days?: ZohoBillingSubscriptionTrialDays | null;
		} | null;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code?: ZohoBillingSubscriptionAddonCode | null;
			/** Name of the addon. */
			name?: ZohoBillingJsonValue | null;
			addon_description?: ZohoBillingSubscriptionAddonDescription | null;
			/** Required quantity of the chosen addon. */
			quantity?: number | null;
			/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
			price?: number | null;
			/** Discount applied to the addon, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
			discount?: ZohoBillingJsonValue | null;
			/** Total amount for the addon. */
			total?: ZohoBillingJsonValue | null;
			/** Unique ID of the tax applied for the addon. */
			tax_id?: ZohoBillingJsonValue | null;
		}> | null;
		/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
		coupon?: {
			coupon_code?: ZohoBillingSubscriptionCouponCode | null;
			discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
		} | null;
		/** Customer's card object. This contains <code>payment_gateway</code>, <code>last_four_digits</code>, <code>expiry_month</code> and <code>expiry_year</code>. */
		card?: {
			/** Customer's card ID. */
			card_id?: ZohoBillingJsonValue | null;
			last_four_digits?: ZohoBillingSubscriptionLastFourDigits | null;
			payment_gateway?: ZohoBillingSubscriptionPaymentGateway | null;
			expiry_month?: ZohoBillingSubscriptionExpiryMonth | null;
			expiry_year?: ZohoBillingSubscriptionExpiryYear | null;
		} | null;
		payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		can_add_bank_account?: ZohoBillingSubscriptionCanAddBankAccount | null;
		/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
		customer?: {
			/** A unique ID generated by the server. This can be used as an identifier. */
			customer_id?: ZohoBillingJsonValue | null;
			display_name?: ZohoBillingSubscriptionDisplayName | null;
			first_name?: ZohoBillingSubscriptionFirstName | null;
			last_name?: ZohoBillingSubscriptionLastName | null;
			email?: ZohoBillingSubscriptionEmail | null;
			company_name?: ZohoBillingSubscriptionCompanyName | null;
			billing_address?: ZohoBillingSubscriptionBillingAddress | null;
			shipping_address?: ZohoBillingSubscriptionShippingAddress | null;
			payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
			payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		} | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingSubscriptionIndex | null;
			label?: ZohoBillingSubscriptionLabel | null;
			value?: ZohoBillingSubscriptionValue | null;
			data_type?: ZohoBillingSubscriptionDataType | null;
		}> | null;
		contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociated | null;
		/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
		notes?: Array<{
			note_id?: ZohoBillingSubscriptionNoteId | null;
			/** Comments about the subscription made by the user. */
			description?: string | null;
			commented_by?: ZohoBillingSubscriptionCommentedBy | null;
			commented_time?: ZohoBillingSubscriptionCommentedTime | null;
		}> | null;
		/** List of payment gateways configured for the customer. */
		payment_gateways?: Array<{
			/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
			payment_gateway?: string | null;
		}> | null;
	} | null;
};

export type ZohoBillingSubscriptionUpdateCustomFieldsResponse = {
	code?: number | null;
	message?: string | null;
	data?: {
		index?: ZohoBillingSubscriptionIndex | null;
		value?: ZohoBillingSubscriptionValue | null;
		label?: ZohoBillingSubscriptionLabel | null;
		data_type?: ZohoBillingSubscriptionDataType | null;
		customfield_id?: ZohoBillingSubscriptionCustomfieldId | null;
	} | null;
};

export type ZohoBillingSubscriptionUpdateReferenceResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
		amount?: ZohoBillingSubscriptionAmount | null;
		created_at?: ZohoBillingSubscriptionCreatedAt | null;
		activated_at?: ZohoBillingSubscriptionActivatedAt | null;
		current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
		current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
		last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
		next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
		expires_at?: ZohoBillingSubscriptionExpiresAt | null;
		interval?: ZohoBillingSubscriptionInterval | null;
		interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
		auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		reference_id?: ZohoBillingSubscriptionReferenceId | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		child_invoice_id?: ZohoBillingSubscriptionChildInvoiceId | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		end_of_term?: ZohoBillingSubscriptionEndOfTerm | null;
		product_id?: ZohoBillingSubscriptionProductId | null;
		product_name?: ZohoBillingSubscriptionProductName | null;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan?: {
			plan_code?: ZohoBillingSubscriptionPlanCode | null;
			name?: ZohoBillingSubscriptionName | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			price?: ZohoBillingSubscriptionPrice | null;
			discount?: ZohoBillingSubscriptionDiscount | null;
			total?: ZohoBillingSubscriptionTotal | null;
			setup_fee?: ZohoBillingSubscriptionSetupFee | null;
			plan_description?: ZohoBillingSubscriptionPlanDescription | null;
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			trial_days?: ZohoBillingSubscriptionTrialDays | null;
		} | null;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code?: ZohoBillingSubscriptionAddonCode | null;
			/** Name of the addon. */
			name?: ZohoBillingJsonValue | null;
			addon_description?: ZohoBillingSubscriptionAddonDescription | null;
			/** Required quantity of the chosen addon. */
			quantity?: number | null;
			/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
			price?: number | null;
			/** Discount applied to the addon, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
			discount?: ZohoBillingJsonValue | null;
			/** Total amount for the addon. */
			total?: ZohoBillingJsonValue | null;
			/** Unique ID of the tax applied for the addon. */
			tax_id?: ZohoBillingJsonValue | null;
		}> | null;
		/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
		coupon?: {
			coupon_code?: ZohoBillingSubscriptionCouponCode | null;
			discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
		} | null;
		/** Customer's card object. This contains <code>payment_gateway</code>, <code>last_four_digits</code>, <code>expiry_month</code> and <code>expiry_year</code>. */
		card?: {
			/** Customer's card ID. */
			card_id?: ZohoBillingJsonValue | null;
			last_four_digits?: ZohoBillingSubscriptionLastFourDigits | null;
			payment_gateway?: ZohoBillingSubscriptionPaymentGateway | null;
			expiry_month?: ZohoBillingSubscriptionExpiryMonth | null;
			expiry_year?: ZohoBillingSubscriptionExpiryYear | null;
		} | null;
		payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		can_add_bank_account?: ZohoBillingSubscriptionCanAddBankAccount | null;
		/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
		customer?: {
			/** A unique ID generated by the server. This can be used as an identifier. */
			customer_id?: ZohoBillingJsonValue | null;
			display_name?: ZohoBillingSubscriptionDisplayName | null;
			first_name?: ZohoBillingSubscriptionFirstName | null;
			last_name?: ZohoBillingSubscriptionLastName | null;
			email?: ZohoBillingSubscriptionEmail | null;
			company_name?: ZohoBillingSubscriptionCompanyName | null;
			billing_address?: ZohoBillingSubscriptionBillingAddress | null;
			shipping_address?: ZohoBillingSubscriptionShippingAddress | null;
			payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
			payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		} | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingSubscriptionIndex | null;
			label?: ZohoBillingSubscriptionLabel | null;
			value?: ZohoBillingSubscriptionValue | null;
			data_type?: ZohoBillingSubscriptionDataType | null;
		}> | null;
		/** Taxes associated wit the subscription. */
		taxes?: Array<{
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			tax_name?: ZohoBillingSubscriptionTaxName | null;
			tax_amount?: ZohoBillingSubscriptionTaxAmount | null;
		}> | null;
		contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociated | null;
		/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
		notes?: Array<{
			note_id?: ZohoBillingSubscriptionNoteId | null;
			/** Comments about the subscription made by the user. */
			description?: string | null;
			commented_by?: ZohoBillingSubscriptionCommentedBy | null;
			commented_time?: ZohoBillingSubscriptionCommentedTime | null;
		}> | null;
		/** List of payment gateways configured for the customer. */
		payment_gateways?: Array<{
			/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
			payment_gateway?: string | null;
		}> | null;
	} | null;
};

export type ZohoBillingSubscriptionUpdateSalesPersonResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
		amount?: ZohoBillingSubscriptionAmount | null;
		created_at?: ZohoBillingSubscriptionCreatedAt | null;
		activated_at?: ZohoBillingSubscriptionActivatedAt | null;
		current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
		current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
		last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
		next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
		expires_at?: ZohoBillingSubscriptionExpiresAt | null;
		interval?: ZohoBillingSubscriptionInterval | null;
		interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
		auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		reference_id?: ZohoBillingSubscriptionReferenceId | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		child_invoice_id?: ZohoBillingSubscriptionChildInvoiceId | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		end_of_term?: ZohoBillingSubscriptionEndOfTerm | null;
		product_id?: ZohoBillingSubscriptionProductId | null;
		product_name?: ZohoBillingSubscriptionProductName | null;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan?: {
			plan_code?: ZohoBillingSubscriptionPlanCode | null;
			name?: ZohoBillingSubscriptionName | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			price?: ZohoBillingSubscriptionPrice | null;
			discount?: ZohoBillingSubscriptionDiscount | null;
			total?: ZohoBillingSubscriptionTotal | null;
			setup_fee?: ZohoBillingSubscriptionSetupFee | null;
			plan_description?: ZohoBillingSubscriptionPlanDescription | null;
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			trial_days?: ZohoBillingSubscriptionTrialDays | null;
		} | null;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code?: ZohoBillingSubscriptionAddonCode | null;
			/** Name of the addon. */
			name?: ZohoBillingJsonValue | null;
			addon_description?: ZohoBillingSubscriptionAddonDescription | null;
			/** Required quantity of the chosen addon. */
			quantity?: number | null;
			/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
			price?: number | null;
			/** Discount applied to the addon, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
			discount?: ZohoBillingJsonValue | null;
			/** Total amount for the addon. */
			total?: ZohoBillingJsonValue | null;
			/** Unique ID of the tax applied for the addon. */
			tax_id?: ZohoBillingJsonValue | null;
		}> | null;
		/** The object containing the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> applied to the invoice total. */
		coupon?: {
			coupon_code?: ZohoBillingSubscriptionCouponCode | null;
			discount_amount?: ZohoBillingSubscriptionDiscountAmount | null;
		} | null;
		/** Customer's card object. This contains <code>payment_gateway</code>, <code>last_four_digits</code>, <code>expiry_month</code> and <code>expiry_year</code>. */
		card?: {
			/** Customer's card ID. */
			card_id?: ZohoBillingJsonValue | null;
			last_four_digits?: ZohoBillingSubscriptionLastFourDigits | null;
			payment_gateway?: ZohoBillingSubscriptionPaymentGateway | null;
			expiry_month?: ZohoBillingSubscriptionExpiryMonth | null;
			expiry_year?: ZohoBillingSubscriptionExpiryYear | null;
		} | null;
		payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		can_add_bank_account?: ZohoBillingSubscriptionCanAddBankAccount | null;
		/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
		customer?: {
			/** A unique ID generated by the server. This can be used as an identifier. */
			customer_id?: ZohoBillingJsonValue | null;
			display_name?: ZohoBillingSubscriptionDisplayName | null;
			first_name?: ZohoBillingSubscriptionFirstName | null;
			last_name?: ZohoBillingSubscriptionLastName | null;
			email?: ZohoBillingSubscriptionEmail | null;
			company_name?: ZohoBillingSubscriptionCompanyName | null;
			billing_address?: ZohoBillingSubscriptionBillingAddress | null;
			shipping_address?: ZohoBillingSubscriptionShippingAddress | null;
			payment_terms?: ZohoBillingSubscriptionPaymentTerms | null;
			payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabel | null;
		} | null;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingSubscriptionIndex | null;
			label?: ZohoBillingSubscriptionLabel | null;
			value?: ZohoBillingSubscriptionValue | null;
			data_type?: ZohoBillingSubscriptionDataType | null;
		}> | null;
		/** Taxes associated wit the subscription. */
		taxes?: Array<{
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			tax_name?: ZohoBillingSubscriptionTaxName | null;
			tax_amount?: ZohoBillingSubscriptionTaxAmount | null;
		}> | null;
		contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociated | null;
		/** List of objects containing <code>note_id</code>, <code>description</code>, <code>commented_by</code> and <code>commented_time</code> */
		notes?: Array<{
			note_id?: ZohoBillingSubscriptionNoteId | null;
			/** Comments about the subscription made by the user. */
			description?: string | null;
			commented_by?: ZohoBillingSubscriptionCommentedBy | null;
			commented_time?: ZohoBillingSubscriptionCommentedTime | null;
		}> | null;
		/** List of payment gateways configured for the customer. */
		payment_gateways?: Array<{
			/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
			payment_gateway?: string | null;
		}> | null;
	} | null;
};

/** Time at which the subscription details were last updated. */
export type ZohoBillingSubscriptionUpdatedTime = string;

/** Value of the Custom Field */
export type ZohoBillingSubscriptionValue = string;

export type ZohoBillingSubscriptionViewScheduledChangesResponse = {
	code?: number | null;
	message?: string | null;
	subscription?: {
		subscription_id?: ZohoBillingSubscriptionSubscriptionId | null;
		name?: ZohoBillingSubscriptionName | null;
		status?: ZohoBillingSubscriptionStatus | null;
		amount?: ZohoBillingSubscriptionAmount | null;
		created_at?: ZohoBillingSubscriptionCreatedAt | null;
		activated_at?: ZohoBillingSubscriptionActivatedAt | null;
		current_term_ends_at?: ZohoBillingSubscriptionCurrentTermEndsAt | null;
		current_term_starts_at?: ZohoBillingSubscriptionCurrentTermStartsAt | null;
		last_billing_at?: ZohoBillingSubscriptionLastBillingAt | null;
		next_billing_at?: ZohoBillingSubscriptionNextBillingAt | null;
		expires_at?: ZohoBillingSubscriptionExpiresAt | null;
		interval?: ZohoBillingSubscriptionInterval | null;
		interval_unit?: ZohoBillingSubscriptionIntervalUnit | null;
		auto_collect?: ZohoBillingSubscriptionAutoCollect | null;
		created_time?: ZohoBillingSubscriptionCreatedTime | null;
		updated_time?: ZohoBillingSubscriptionUpdatedTime | null;
		reference_id?: ZohoBillingSubscriptionReferenceId | null;
		salesperson_id?: ZohoBillingSubscriptionSalespersonId | null;
		salesperson_name?: ZohoBillingSubscriptionSalespersonName | null;
		currency_code?: ZohoBillingSubscriptionCurrencyCode | null;
		currency_symbol?: ZohoBillingSubscriptionCurrencySymbol | null;
		product_id?: ZohoBillingSubscriptionProductId | null;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan?: {
			plan_code?: ZohoBillingSubscriptionPlanCode | null;
			name?: ZohoBillingSubscriptionName | null;
			quantity?: ZohoBillingSubscriptionQuantity | null;
			price?: ZohoBillingSubscriptionPrice | null;
			discount?: ZohoBillingSubscriptionDiscount | null;
			total?: ZohoBillingSubscriptionTotal | null;
			setup_fee?: ZohoBillingSubscriptionSetupFee | null;
			plan_description?: ZohoBillingSubscriptionPlanDescription | null;
			tax_id?: ZohoBillingSubscriptionTaxId | null;
			trial_days?: ZohoBillingSubscriptionTrialDays | null;
		} | null;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code?: ZohoBillingSubscriptionAddonCode | null;
			/** Name of the addon. */
			name?: ZohoBillingJsonValue | null;
			addon_description?: ZohoBillingSubscriptionAddonDescription | null;
			/** Required quantity of the chosen addon. */
			quantity?: number | null;
			/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
			price?: number | null;
			/** Discount applied to the addon, which can be either a percentage or a flat amount. For percentage discounts, the value should include the % symbol (e.g., 10%). For example, on Rs.1000, a 10% discount results in Rs.900, while a flat Rs.200 discount results in Rs.800. */
			discount?: ZohoBillingJsonValue | null;
			/** Total amount for the addon. */
			total?: ZohoBillingJsonValue | null;
			/** Unique ID of the tax applied for the addon. */
			tax_id?: ZohoBillingJsonValue | null;
		}> | null;
		taxes?: ZohoBillingSubscriptionTaxes | null;
		coupon?: ZohoBillingSubscriptionCoupon | null;
		tax_id?: ZohoBillingSubscriptionTaxId | null;
	} | null;
};

/** The unpaid amount of an invoice that is written off. */
export type ZohoBillingSubscriptionWriteOffAmount = number;

/** Zip code of the customer's billing address. */
export type ZohoBillingSubscriptionZip = string;

export type ZohoBillingTasksAddATaskResponse = {
	code?: number | null;
	message?: string | null;
	task?: {
		task_id?: ZohoBillingTasksTaskId | null;
		recurring_task_id?: ZohoBillingTasksRecurringTaskId | null;
		owner_id?: ZohoBillingTasksOwnerId | null;
		owner_ids?: ZohoBillingTasksOwnerIds | null;
		owner_name?: ZohoBillingTasksOwnerName | null;
		owners?: ZohoBillingTasksOwners | null;
		title?: ZohoBillingTasksTitle | null;
		due_date?: ZohoBillingTasksDueDate | null;
		due_date_formatted?: ZohoBillingTasksDueDateFormatted | null;
		is_overdue?: ZohoBillingTasksIsOverdue | null;
		contact_type?: ZohoBillingTasksContactType | null;
		contact_id?: ZohoBillingTasksContactId | null;
		color_code?: ZohoBillingTasksColorCode | null;
		contact_name?: ZohoBillingTasksContactName | null;
		parent_task_id?: ZohoBillingTasksParentTaskId | null;
		related_entity_id?: ZohoBillingTasksRelatedEntityId | null;
		related_entity_type?: ZohoBillingTasksRelatedEntityType | null;
		related_entity?: ZohoBillingTasksRelatedEntity | null;
		related_entity_value?: ZohoBillingTasksRelatedEntityValue | null;
		parent_status?: ZohoBillingTasksParentStatus | null;
		status?: ZohoBillingTasksStatus | null;
		custom_status_id?: ZohoBillingTasksCustomStatusId | null;
		billing_type?: ZohoBillingTasksBillingType | null;
		is_billable?: ZohoBillingTasksIsBillable | null;
		task_rate?: ZohoBillingTasksTaskRate | null;
		completion_percentage?: ZohoBillingTasksCompletionPercentage | null;
		is_subtask?: ZohoBillingTasksIsSubtask | null;
		priority?: ZohoBillingTasksPriority | null;
		reminder?: ZohoBillingTasksReminder | null;
		task_description?: ZohoBillingTasksTaskDescription | null;
		is_accountant_task?: ZohoBillingTasksIsAccountantTask | null;
		task_number?: ZohoBillingTasksTaskNumber | null;
		task_number_prefix?: ZohoBillingTasksTaskNumberPrefix | null;
		task_number_suffix?: ZohoBillingTasksTaskNumberSuffix | null;
		can_push?: ZohoBillingTasksCanPush | null;
		created_by_id?: ZohoBillingTasksCreatedById | null;
		last_modified_by_id?: ZohoBillingTasksLastModifiedById | null;
		template_id?: ZohoBillingTasksTemplateId | null;
		due_after?: ZohoBillingTasksDueAfter | null;
		parent_task_name?: ZohoBillingTasksParentTaskName | null;
		parent_task_number?: ZohoBillingTasksParentTaskNumber | null;
		created_by_name?: ZohoBillingTasksCreatedByName | null;
		documents?: ZohoBillingTasksDocuments | null;
		custom_fields?: ZohoBillingTasksCustomFields | null;
		statuses?: ZohoBillingTasksStatuses | null;
		is_system_task?: ZohoBillingTasksIsSystemTask | null;
		system_task_type?: ZohoBillingTasksSystemTaskType | null;
		comments?: ZohoBillingTasksComments | null;
		dependencies?: ZohoBillingTasksDependencies | null;
		entity_tags?: ZohoBillingTasksEntityTags | null;
	} | null;
};

export type ZohoBillingTasksAddTaskAttachmentResponse = {
	code?: number | null;
	message?: string | null;
	documents?: ZohoBillingTasksDocuments | null;
};

export type ZohoBillingTasksAddTaskCommentResponse = {
	code?: number | null;
	message?: string | null;
	comment?: ZohoBillingTasksComment | null;
};

/** Order of the attachment in the task. */
export type ZohoBillingTasksAttachmentOrder = number;

/** Billing type of the task. */
export type ZohoBillingTasksBillingType = string;

/** Indicates if the task can be sync to client */
export type ZohoBillingTasksCanPush = boolean;

/** Indicates whether the document can be shown in the customer portal. */
export type ZohoBillingTasksCanShowInPortal = boolean;

/** ID of the client associated with the task. */
export type ZohoBillingTasksClientId = string;

/** Name of the client associated with the task. */
export type ZohoBillingTasksClientName = string;

/** Color code of the task. */
export type ZohoBillingTasksColorCode = string;

/** Comment on the task. */
export type ZohoBillingTasksComment = {
	comment_id?: ZohoBillingTasksCommentId | null;
	description?: ZohoBillingTasksDescription | null;
	commented_by_id?: ZohoBillingTasksCommentedById | null;
	commented_by?: ZohoBillingTasksCommentedBy | null;
	comment_type?: ZohoBillingTasksCommentType | null;
	/** Date when the comment was made. */
	date?: string | null;
	date_description?: ZohoBillingTasksDateDescription | null;
	time?: ZohoBillingTasksTime | null;
	operation_type?: ZohoBillingTasksOperationType | null;
	transaction_id?: ZohoBillingTasksTransactionId | null;
	transaction_type?: ZohoBillingTasksTransactionType | null;
};

/** ID of the comment on the task. */
export type ZohoBillingTasksCommentId = string;

/** Type of the comment. */
export type ZohoBillingTasksCommentType = string;

/** Name of the user who commented on the task. */
export type ZohoBillingTasksCommentedBy = string;

/** ID of the user who commented on the task. */
export type ZohoBillingTasksCommentedById = string;

/** List of comments for the task. */
export type ZohoBillingTasksComments = Array<{
	comment_id?: ZohoBillingTasksCommentId | null;
	/** Description of the comment. */
	description?: string | null;
	commented_by_id?: ZohoBillingTasksCommentedById | null;
	commented_by?: ZohoBillingTasksCommentedBy | null;
	comment_type?: ZohoBillingTasksCommentType | null;
	/** Date when the comment was made. */
	date?: string | null;
	date_description?: ZohoBillingTasksDateDescription | null;
	time?: ZohoBillingTasksTime | null;
	operation_type?: ZohoBillingTasksOperationType | null;
	transaction_id?: ZohoBillingTasksTransactionId | null;
	transaction_type?: ZohoBillingTasksTransactionType | null;
}>;

/** Completion percentage of the task. */
export type ZohoBillingTasksCompletionPercentage = number;

/** ID of the contact associated with the task. */
export type ZohoBillingTasksContactId = string;

/** Name of the contact associated with the task. */
export type ZohoBillingTasksContactName = string;

/** Type of the contact associated with the task. Allowed values are <code>customer</code> and <code>vendor</code> */
export type ZohoBillingTasksContactType = string;

/** ID of the user who created the task. */
export type ZohoBillingTasksCreatedById = string;

/** Name of the user who created the task. */
export type ZohoBillingTasksCreatedByName = string;

/** Creation time of the task. */
export type ZohoBillingTasksCreatedTime = string;

/** Formatted creation time of the task. */
export type ZohoBillingTasksCreatedTimeFormatted = string;

/** List of custom fields associated with the estimate */
export type ZohoBillingTasksCustomFields = Array<{
	/** Unique identifier of the custom field */
	customfield_id?: string | null;
	/** Whether the custom field can be edited on store */
	edit_on_store?: boolean | null;
	/** Whether to show this custom field in all PDF documents */
	show_in_all_pdf?: boolean | null;
	/** Entity type to search when this is a lookup field */
	search_entity?: string | null;
	/** Value of the custom field, could be of any data type */
	value?: Record<string, ZohoBillingJsonValue> | null;
	/** Formatted string representation of the value */
	value_formatted?: string | null;
	/** Whether to show this custom field in store */
	show_in_store?: boolean | null;
	/** Whether the custom field is active */
	is_active?: boolean | null;
	/** Display order of the custom field */
	order?: number | null;
	/** Display name of the custom field */
	label?: string | null;
	/** API name of the field */
	api_name?: string | null;
	/** Data type of the custom field */
	data_type?: string | null;
	/** Whether the custom field depends on another field */
	is_dependent_field?: boolean | null;
	/** Whether to show this custom field in the customer portal */
	show_in_portal?: boolean | null;
	/** Whether to show this custom field in PDF documents */
	show_on_pdf?: boolean | null;
	/** Whether the custom field can be edited on the customer portal */
	edit_on_portal?: boolean | null;
}>;

/** ID of the custom status of the task. */
export type ZohoBillingTasksCustomStatusId = string;

/** Description of the date when the comment was made. */
export type ZohoBillingTasksDateDescription = string;

export type ZohoBillingTasksDeleteATaskResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingTasksDeleteTaskCommentResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingTasksDeleteTaskDocumentResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingTasksDeleteTasksResponse = {
	code?: number | null;
	message?: string | null;
};

/** List of dependencies for the task. */
export type ZohoBillingTasksDependencies = Array<{
	/** ID of the dependency. */
	dependency_id?: string | null;
	/** Type of the dependency. */
	dependency_type?: number | null;
	/** ID of the entity on which the current task depends. */
	depends_on_id?: string | null;
	/** Type of the entity on which the current task depends. */
	depends_on_entity_type?: number | null;
}>;

/** Description of the comment. */
export type ZohoBillingTasksDescription = string;

/** Details of the document attached to the task. */
export type ZohoBillingTasksDocument = {
	can_show_in_portal?: ZohoBillingTasksCanShowInPortal | null;
	file_name?: ZohoBillingTasksFileName | null;
	file_type?: ZohoBillingTasksFileType | null;
	file_size?: ZohoBillingTasksFileSize | null;
	file_size_formatted?: ZohoBillingTasksFileSizeFormatted | null;
	document_id?: ZohoBillingTasksDocumentId | null;
	attachment_order?: ZohoBillingTasksAttachmentOrder | null;
};

/** ID of the document attached to the task. */
export type ZohoBillingTasksDocumentId = string;

/** List of files attached to a particular task. */
export type ZohoBillingTasksDocuments = Array<{
	can_show_in_portal?: ZohoBillingTasksCanShowInPortal | null;
	file_name?: ZohoBillingTasksFileName | null;
	file_type?: ZohoBillingTasksFileType | null;
	file_size?: ZohoBillingTasksFileSize | null;
	file_size_formatted?: ZohoBillingTasksFileSizeFormatted | null;
	document_id?: ZohoBillingTasksDocumentId | null;
	attachment_order?: ZohoBillingTasksAttachmentOrder | null;
}>;

/** Number of days after which the task is due. */
export type ZohoBillingTasksDueAfter = number;

/** Due date of the task. */
export type ZohoBillingTasksDueDate = string;

/** Formatted due date of the task. */
export type ZohoBillingTasksDueDateFormatted = string;

/** List of tags associated with the task. */
export type ZohoBillingTasksEntityTags = Array<{
	/** ID of the tag. */
	id?: string | null;
	/** Name of the tag. */
	name?: string | null;
	/** Color code of the tag. */
	color?: string | null;
}>;

/** Name of the file attached to the task. */
export type ZohoBillingTasksFileName = string;

/** Size of the file attached to the task in bytes. */
export type ZohoBillingTasksFileSize = number;

/** Formatted size of the file attached to the task. */
export type ZohoBillingTasksFileSizeFormatted = string;

/** Type of the file attached to the task. */
export type ZohoBillingTasksFileType = string;

export type ZohoBillingTasksGetATaskDocumentResponse = {
	code?: number | null;
	message?: string | null;
	documents?: ZohoBillingTasksDocument | null;
};

export type ZohoBillingTasksGetATaskResponse = {
	code?: number | null;
	message?: string | null;
	task?: {
		task_id?: ZohoBillingTasksTaskId | null;
		recurring_task_id?: ZohoBillingTasksRecurringTaskId | null;
		owner_id?: ZohoBillingTasksOwnerId | null;
		owner_ids?: ZohoBillingTasksOwnerIds | null;
		owner_name?: ZohoBillingTasksOwnerName | null;
		owners?: ZohoBillingTasksOwners | null;
		title?: ZohoBillingTasksTitle | null;
		due_date?: ZohoBillingTasksDueDate | null;
		due_date_formatted?: ZohoBillingTasksDueDateFormatted | null;
		is_overdue?: ZohoBillingTasksIsOverdue | null;
		contact_type?: ZohoBillingTasksContactType | null;
		contact_id?: ZohoBillingTasksContactId | null;
		color_code?: ZohoBillingTasksColorCode | null;
		contact_name?: ZohoBillingTasksContactName | null;
		parent_task_id?: ZohoBillingTasksParentTaskId | null;
		related_entity_id?: ZohoBillingTasksRelatedEntityId | null;
		related_entity_type?: ZohoBillingTasksRelatedEntityType | null;
		related_entity?: ZohoBillingTasksRelatedEntity | null;
		related_entity_value?: ZohoBillingTasksRelatedEntityValue | null;
		parent_status?: ZohoBillingTasksParentStatus | null;
		status?: ZohoBillingTasksStatus | null;
		custom_status_id?: ZohoBillingTasksCustomStatusId | null;
		billing_type?: ZohoBillingTasksBillingType | null;
		is_billable?: ZohoBillingTasksIsBillable | null;
		task_rate?: ZohoBillingTasksTaskRate | null;
		completion_percentage?: ZohoBillingTasksCompletionPercentage | null;
		is_subtask?: ZohoBillingTasksIsSubtask | null;
		priority?: ZohoBillingTasksPriority | null;
		reminder?: ZohoBillingTasksReminder | null;
		task_description?: ZohoBillingTasksTaskDescription | null;
		is_accountant_task?: ZohoBillingTasksIsAccountantTask | null;
		task_number?: ZohoBillingTasksTaskNumber | null;
		task_number_prefix?: ZohoBillingTasksTaskNumberPrefix | null;
		task_number_suffix?: ZohoBillingTasksTaskNumberSuffix | null;
		can_push?: ZohoBillingTasksCanPush | null;
		created_by_id?: ZohoBillingTasksCreatedById | null;
		last_modified_by_id?: ZohoBillingTasksLastModifiedById | null;
		template_id?: ZohoBillingTasksTemplateId | null;
		due_after?: ZohoBillingTasksDueAfter | null;
		parent_task_name?: ZohoBillingTasksParentTaskName | null;
		parent_task_number?: ZohoBillingTasksParentTaskNumber | null;
		created_by_name?: ZohoBillingTasksCreatedByName | null;
		documents?: ZohoBillingTasksDocuments | null;
		custom_fields?: ZohoBillingTasksCustomFields | null;
		statuses?: ZohoBillingTasksStatuses | null;
		is_system_task?: ZohoBillingTasksIsSystemTask | null;
		system_task_type?: ZohoBillingTasksSystemTaskType | null;
		comments?: ZohoBillingTasksComments | null;
		dependencies?: ZohoBillingTasksDependencies | null;
		entity_tags?: ZohoBillingTasksEntityTags | null;
	} | null;
};

/** Indicates whether the task is an accountant task. */
export type ZohoBillingTasksIsAccountantTask = boolean;

/** Indicates whether the task is billable. */
export type ZohoBillingTasksIsBillable = boolean;

/** Indicates whether the task is overdue. */
export type ZohoBillingTasksIsOverdue = boolean;

/** Indicates whether the task is a subtask. */
export type ZohoBillingTasksIsSubtask = boolean;

/** Indicates whether the task is a system task. */
export type ZohoBillingTasksIsSystemTask = boolean;

/** ID of the user who last modified the task. */
export type ZohoBillingTasksLastModifiedById = string;

export type ZohoBillingTasksListTaskCommentsResponse = {
	code?: number | null;
	message?: string | null;
	comments?: ZohoBillingTasksComments | null;
};

export type ZohoBillingTasksListTasksResponse = {
	code?: number | null;
	message?: string | null;
	tasks?: Array<{
		task_id?: ZohoBillingTasksTaskId | null;
		task_number?: ZohoBillingTasksTaskNumber | null;
		owner_id?: ZohoBillingTasksOwnerId | null;
		owner_name?: ZohoBillingTasksOwnerName | null;
		contact_id?: ZohoBillingTasksContactId | null;
		billing_type?: ZohoBillingTasksBillingType | null;
		is_billable?: ZohoBillingTasksIsBillable | null;
		task_rate?: ZohoBillingTasksTaskRate | null;
		completion_percentage?: ZohoBillingTasksCompletionPercentage | null;
		contact_name?: ZohoBillingTasksContactName | null;
		contact_type?: ZohoBillingTasksContactType | null;
		client_id?: ZohoBillingTasksClientId | null;
		client_name?: ZohoBillingTasksClientName | null;
		title?: ZohoBillingTasksTitle | null;
		created_time?: ZohoBillingTasksCreatedTime | null;
		created_time_formatted?: ZohoBillingTasksCreatedTimeFormatted | null;
		due_date?: ZohoBillingTasksDueDate | null;
		is_accountant_task?: ZohoBillingTasksIsAccountantTask | null;
		is_overdue?: ZohoBillingTasksIsOverdue | null;
		parent_task_id?: ZohoBillingTasksParentTaskId | null;
		parent_status?: ZohoBillingTasksParentStatus | null;
		priority?: ZohoBillingTasksPriority | null;
		status?: ZohoBillingTasksStatus | null;
		color_code?: ZohoBillingTasksColorCode | null;
		task_description?: ZohoBillingTasksTaskDescription | null;
		subtask_count?: ZohoBillingTasksSubtaskCount | null;
		is_subtask?: ZohoBillingTasksIsSubtask | null;
		parent_task_name?: ZohoBillingTasksParentTaskName | null;
		parent_task_number?: ZohoBillingTasksParentTaskNumber | null;
		custom_fields?: ZohoBillingTasksCustomFields | null;
		owners?: ZohoBillingTasksOwners | null;
		entity_tags?: ZohoBillingTasksEntityTags | null;
	}> | null;
};

export type ZohoBillingTasksMarkCompletedTaskResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingTasksMarkOngoingTaskResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingTasksMarkOpenTaskResponse = {
	code?: number | null;
	message?: string | null;
};

/** Type of operation performed on the task. */
export type ZohoBillingTasksOperationType = string;

/** ID of the owner of the task. */
export type ZohoBillingTasksOwnerId = string;

/** Comma separated list of owner IDs of the task. */
export type ZohoBillingTasksOwnerIds = string;

/** Name of the owner of the task. */
export type ZohoBillingTasksOwnerName = string;

/** List of owners of the task. */
export type ZohoBillingTasksOwners = Array<{
	owner_id?: ZohoBillingTasksOwnerId | null;
	owner_name?: ZohoBillingTasksOwnerName | null;
	/** Email of the owner of the task. */
	owner_mail?: string | null;
	/** URL of the photo of the owner of the task. */
	photo_url?: string | null;
}>;

/** Parent status of the task. */
export type ZohoBillingTasksParentStatus = string;

/** ID of the parent task. */
export type ZohoBillingTasksParentTaskId = string;

/** Name of the parent task. */
export type ZohoBillingTasksParentTaskName = string;

/** Number of the parent task. */
export type ZohoBillingTasksParentTaskNumber = string;

/** Priority of the task. Allowed values are <code>normal</code>, <code>low</code>, <code>high</code>, <code>lowest</code> and <code>highest</code> */
export type ZohoBillingTasksPriority = string;

/** ID of the recurring task. */
export type ZohoBillingTasksRecurringTaskId = string;

/** Unique value assigned to each entity. */
export type ZohoBillingTasksRelatedEntity = number;

/** ID of the related entity associated with the task. */
export type ZohoBillingTasksRelatedEntityId = string;

/** Type of the related entity associated with the task. */
export type ZohoBillingTasksRelatedEntityType = string;

/** Value of the related entity associated with the task. */
export type ZohoBillingTasksRelatedEntityValue = string;

/** Details of the reminder set for the task. */
export type ZohoBillingTasksReminder = {
	/** Number of days, months or years before the task due date to send a reminder. */
	remind_before?: number | null;
	/** Specific date to send the reminder. */
	remind_at?: string | null;
	/** Formatted date to send the reminder. */
	remind_at_formatted?: string | null;
	/** Type of reminder which can be days, months or years. */
	remind_type?: string | null;
	/** Formatted type of reminder which can be days, months or years. */
	remind_type_formatted?: string | null;
	/** Type of alert for the reminder. */
	alert_type?: string | null;
	/** Formatted type of alert for the reminder. */
	alert_type_formatted?: string | null;
};

/** Status of the task. */
export type ZohoBillingTasksStatus = string;

/** List of statuses for the task. */
export type ZohoBillingTasksStatuses = Array<string>;

/** Number of subtasks under the task. */
export type ZohoBillingTasksSubtaskCount = number;

/** Type of the system task. */
export type ZohoBillingTasksSystemTaskType = number;

/** Description of the task. */
export type ZohoBillingTasksTaskDescription = string;

/** ID of the task. */
export type ZohoBillingTasksTaskId = string;

/** Unique number assigned to the task. */
export type ZohoBillingTasksTaskNumber = string;

/** Prefix of the task number. */
export type ZohoBillingTasksTaskNumberPrefix = string;

/** Suffix of the task number. */
export type ZohoBillingTasksTaskNumberSuffix = string;

/** Rate of the task. */
export type ZohoBillingTasksTaskRate = number;

/** ID of the template used for the task. */
export type ZohoBillingTasksTemplateId = string;

/** Time when the comment was made. */
export type ZohoBillingTasksTime = string;

/** Title of the task. */
export type ZohoBillingTasksTitle = string;

/** ID of the transaction associated with the task. */
export type ZohoBillingTasksTransactionId = string;

/** Type of transaction associated with the task. */
export type ZohoBillingTasksTransactionType = string;

export type ZohoBillingTasksUpdateATaskResponse = {
	code?: number | null;
	message?: string | null;
	task?: {
		task_id?: ZohoBillingTasksTaskId | null;
		recurring_task_id?: ZohoBillingTasksRecurringTaskId | null;
		owner_id?: ZohoBillingTasksOwnerId | null;
		owner_ids?: ZohoBillingTasksOwnerIds | null;
		owner_name?: ZohoBillingTasksOwnerName | null;
		owners?: ZohoBillingTasksOwners | null;
		title?: ZohoBillingTasksTitle | null;
		due_date?: ZohoBillingTasksDueDate | null;
		due_date_formatted?: ZohoBillingTasksDueDateFormatted | null;
		is_overdue?: ZohoBillingTasksIsOverdue | null;
		contact_type?: ZohoBillingTasksContactType | null;
		contact_id?: ZohoBillingTasksContactId | null;
		color_code?: ZohoBillingTasksColorCode | null;
		contact_name?: ZohoBillingTasksContactName | null;
		parent_task_id?: ZohoBillingTasksParentTaskId | null;
		related_entity_id?: ZohoBillingTasksRelatedEntityId | null;
		related_entity_type?: ZohoBillingTasksRelatedEntityType | null;
		related_entity?: ZohoBillingTasksRelatedEntity | null;
		related_entity_value?: ZohoBillingTasksRelatedEntityValue | null;
		parent_status?: ZohoBillingTasksParentStatus | null;
		status?: ZohoBillingTasksStatus | null;
		custom_status_id?: ZohoBillingTasksCustomStatusId | null;
		billing_type?: ZohoBillingTasksBillingType | null;
		is_billable?: ZohoBillingTasksIsBillable | null;
		task_rate?: ZohoBillingTasksTaskRate | null;
		completion_percentage?: ZohoBillingTasksCompletionPercentage | null;
		is_subtask?: ZohoBillingTasksIsSubtask | null;
		priority?: ZohoBillingTasksPriority | null;
		reminder?: ZohoBillingTasksReminder | null;
		task_description?: ZohoBillingTasksTaskDescription | null;
		is_accountant_task?: ZohoBillingTasksIsAccountantTask | null;
		task_number?: ZohoBillingTasksTaskNumber | null;
		task_number_prefix?: ZohoBillingTasksTaskNumberPrefix | null;
		task_number_suffix?: ZohoBillingTasksTaskNumberSuffix | null;
		can_push?: ZohoBillingTasksCanPush | null;
		created_by_id?: ZohoBillingTasksCreatedById | null;
		last_modified_by_id?: ZohoBillingTasksLastModifiedById | null;
		template_id?: ZohoBillingTasksTemplateId | null;
		due_after?: ZohoBillingTasksDueAfter | null;
		parent_task_name?: ZohoBillingTasksParentTaskName | null;
		parent_task_number?: ZohoBillingTasksParentTaskNumber | null;
		created_by_name?: ZohoBillingTasksCreatedByName | null;
		documents?: ZohoBillingTasksDocuments | null;
		custom_fields?: ZohoBillingTasksCustomFields | null;
		statuses?: ZohoBillingTasksStatuses | null;
		is_system_task?: ZohoBillingTasksIsSystemTask | null;
		system_task_type?: ZohoBillingTasksSystemTaskType | null;
		comments?: ZohoBillingTasksComments | null;
		dependencies?: ZohoBillingTasksDependencies | null;
		entity_tags?: ZohoBillingTasksEntityTags | null;
	} | null;
};

export type ZohoBillingTasksUpdatePercentageTaskResponse = {
	code?: number | null;
	message?: string | null;
	task?: {
		task_id?: ZohoBillingTasksTaskId | null;
		recurring_task_id?: ZohoBillingTasksRecurringTaskId | null;
		owner_id?: ZohoBillingTasksOwnerId | null;
		owner_ids?: ZohoBillingTasksOwnerIds | null;
		owner_name?: ZohoBillingTasksOwnerName | null;
		owners?: ZohoBillingTasksOwners | null;
		title?: ZohoBillingTasksTitle | null;
		due_date?: ZohoBillingTasksDueDate | null;
		due_date_formatted?: ZohoBillingTasksDueDateFormatted | null;
		is_overdue?: ZohoBillingTasksIsOverdue | null;
		contact_type?: ZohoBillingTasksContactType | null;
		contact_id?: ZohoBillingTasksContactId | null;
		color_code?: ZohoBillingTasksColorCode | null;
		contact_name?: ZohoBillingTasksContactName | null;
		parent_task_id?: ZohoBillingTasksParentTaskId | null;
		related_entity_id?: ZohoBillingTasksRelatedEntityId | null;
		related_entity_type?: ZohoBillingTasksRelatedEntityType | null;
		related_entity?: ZohoBillingTasksRelatedEntity | null;
		related_entity_value?: ZohoBillingTasksRelatedEntityValue | null;
		parent_status?: ZohoBillingTasksParentStatus | null;
		status?: ZohoBillingTasksStatus | null;
		custom_status_id?: ZohoBillingTasksCustomStatusId | null;
		billing_type?: ZohoBillingTasksBillingType | null;
		is_billable?: ZohoBillingTasksIsBillable | null;
		task_rate?: ZohoBillingTasksTaskRate | null;
		completion_percentage?: ZohoBillingTasksCompletionPercentage | null;
		is_subtask?: ZohoBillingTasksIsSubtask | null;
		priority?: ZohoBillingTasksPriority | null;
		reminder?: ZohoBillingTasksReminder | null;
		task_description?: ZohoBillingTasksTaskDescription | null;
		is_accountant_task?: ZohoBillingTasksIsAccountantTask | null;
		task_number?: ZohoBillingTasksTaskNumber | null;
		task_number_prefix?: ZohoBillingTasksTaskNumberPrefix | null;
		task_number_suffix?: ZohoBillingTasksTaskNumberSuffix | null;
		can_push?: ZohoBillingTasksCanPush | null;
		created_by_id?: ZohoBillingTasksCreatedById | null;
		last_modified_by_id?: ZohoBillingTasksLastModifiedById | null;
		template_id?: ZohoBillingTasksTemplateId | null;
		due_after?: ZohoBillingTasksDueAfter | null;
		parent_task_name?: ZohoBillingTasksParentTaskName | null;
		parent_task_number?: ZohoBillingTasksParentTaskNumber | null;
		created_by_name?: ZohoBillingTasksCreatedByName | null;
		documents?: ZohoBillingTasksDocuments | null;
		custom_fields?: ZohoBillingTasksCustomFields | null;
		statuses?: ZohoBillingTasksStatuses | null;
		is_system_task?: ZohoBillingTasksIsSystemTask | null;
		system_task_type?: ZohoBillingTasksSystemTaskType | null;
		comments?: ZohoBillingTasksComments | null;
		dependencies?: ZohoBillingTasksDependencies | null;
		entity_tags?: ZohoBillingTasksEntityTags | null;
	} | null;
};

export type ZohoBillingTasksUpdateTasksResponse = {
	code?: number | null;
	message?: string | null;
	tasks?: Array<{
		task_id?: ZohoBillingTasksTaskId | null;
		recurring_task_id?: ZohoBillingTasksRecurringTaskId | null;
		owner_id?: ZohoBillingTasksOwnerId | null;
		owner_ids?: ZohoBillingTasksOwnerIds | null;
		owner_name?: ZohoBillingTasksOwnerName | null;
		owners?: ZohoBillingTasksOwners | null;
		title?: ZohoBillingTasksTitle | null;
		due_date?: ZohoBillingTasksDueDate | null;
		due_date_formatted?: ZohoBillingTasksDueDateFormatted | null;
		is_overdue?: ZohoBillingTasksIsOverdue | null;
		contact_type?: ZohoBillingTasksContactType | null;
		contact_id?: ZohoBillingTasksContactId | null;
		color_code?: ZohoBillingTasksColorCode | null;
		contact_name?: ZohoBillingTasksContactName | null;
		parent_task_id?: ZohoBillingTasksParentTaskId | null;
		related_entity_id?: ZohoBillingTasksRelatedEntityId | null;
		related_entity_type?: ZohoBillingTasksRelatedEntityType | null;
		related_entity?: ZohoBillingTasksRelatedEntity | null;
		related_entity_value?: ZohoBillingTasksRelatedEntityValue | null;
		parent_status?: ZohoBillingTasksParentStatus | null;
		status?: ZohoBillingTasksStatus | null;
		custom_status_id?: ZohoBillingTasksCustomStatusId | null;
		billing_type?: ZohoBillingTasksBillingType | null;
		is_billable?: ZohoBillingTasksIsBillable | null;
		task_rate?: ZohoBillingTasksTaskRate | null;
		completion_percentage?: ZohoBillingTasksCompletionPercentage | null;
		is_subtask?: ZohoBillingTasksIsSubtask | null;
		priority?: ZohoBillingTasksPriority | null;
		reminder?: ZohoBillingTasksReminder | null;
		task_description?: ZohoBillingTasksTaskDescription | null;
		is_accountant_task?: ZohoBillingTasksIsAccountantTask | null;
		task_number?: ZohoBillingTasksTaskNumber | null;
		task_number_prefix?: ZohoBillingTasksTaskNumberPrefix | null;
		task_number_suffix?: ZohoBillingTasksTaskNumberSuffix | null;
		can_push?: ZohoBillingTasksCanPush | null;
		created_by_id?: ZohoBillingTasksCreatedById | null;
		last_modified_by_id?: ZohoBillingTasksLastModifiedById | null;
		template_id?: ZohoBillingTasksTemplateId | null;
		due_after?: ZohoBillingTasksDueAfter | null;
		parent_task_name?: ZohoBillingTasksParentTaskName | null;
		parent_task_number?: ZohoBillingTasksParentTaskNumber | null;
		created_by_name?: ZohoBillingTasksCreatedByName | null;
		documents?: ZohoBillingTasksDocuments | null;
		custom_fields?: ZohoBillingTasksCustomFields | null;
		statuses?: ZohoBillingTasksStatuses | null;
		is_system_task?: ZohoBillingTasksIsSystemTask | null;
		system_task_type?: ZohoBillingTasksSystemTaskType | null;
		comments?: ZohoBillingTasksComments | null;
		dependencies?: ZohoBillingTasksDependencies | null;
		entity_tags?: ZohoBillingTasksEntityTags | null;
	}> | null;
};

/** Time of starting the clock */
export type ZohoBillingTimeEntriesBeginTime = string;

/** status of billing */
export type ZohoBillingTimeEntriesBilledStatus = string;

/** Time of task creation */
export type ZohoBillingTimeEntriesCreatedTime = string;

/** Search projects by customer id. */
export type ZohoBillingTimeEntriesCustomerId = string;

/** Name of the client for whom the project is planned */
export type ZohoBillingTimeEntriesCustomerName = string;

export type ZohoBillingTimeEntriesDeleteTimeEntriesResponse = {
	code?: number | null;
	message?: string | null;
};

export type ZohoBillingTimeEntriesDeleteTimeEntryResponse = {
	code?: number | null;
	message?: string | null;
};

/** Closing time of the task */
export type ZohoBillingTimeEntriesEndTime = string;

export type ZohoBillingTimeEntriesGetATimeEntryResponse = {
	code?: number | null;
	message?: string | null;
	time_entry?: {
		time_entry_id?: ZohoBillingTimeEntriesTimeEntryId | null;
		project_id?: ZohoBillingTimeEntriesProjectId | null;
		project_name?: ZohoBillingTimeEntriesProjectName | null;
		customer_id?: ZohoBillingTimeEntriesCustomerId | null;
		customer_name?: ZohoBillingTimeEntriesCustomerName | null;
		task_id?: ZohoBillingTimeEntriesTaskId | null;
		task_name?: ZohoBillingTimeEntriesTaskName | null;
		user_id?: ZohoBillingTimeEntriesUserId | null;
		user_name?: ZohoBillingTimeEntriesUserName | null;
		is_current_user?: ZohoBillingTimeEntriesIsCurrentUser | null;
		log_date?: ZohoBillingTimeEntriesLogDate | null;
		begin_time?: ZohoBillingTimeEntriesBeginTime | null;
		end_time?: ZohoBillingTimeEntriesEndTime | null;
		log_time?: ZohoBillingTimeEntriesLogTime | null;
		is_billable?: ZohoBillingTimeEntriesIsBillable | null;
		billed_status?: ZohoBillingTimeEntriesBilledStatus | null;
		invoice_id?: ZohoBillingTimeEntriesInvoiceId | null;
		notes?: ZohoBillingTimeEntriesNotes | null;
		timer_started_at?: ZohoBillingTimeEntriesTimerStartedAt | null;
		timer_started_at_utc_time?: ZohoBillingTimeEntriesTimerStartedAtUtcTime | null;
		timer_duration_in_minutes?: ZohoBillingTimeEntriesTimerDurationInMinutes | null;
		timer_duration_in_seconds?: ZohoBillingTimeEntriesTimerDurationInSeconds | null;
		created_time?: ZohoBillingTimeEntriesCreatedTime | null;
		timesheet_custom_fields?: ZohoBillingTimeEntriesTimesheetCustomFields | null;
	} | null;
};

export type ZohoBillingTimeEntriesGetTimerResponse = {
	code?: number | null;
	message?: string | null;
	time_entry?: {
		time_entry_id?: ZohoBillingTimeEntriesTimeEntryId | null;
		project_id?: ZohoBillingTimeEntriesProjectId | null;
		project_name?: ZohoBillingTimeEntriesProjectName | null;
		customer_id?: ZohoBillingTimeEntriesCustomerId | null;
		customer_name?: ZohoBillingTimeEntriesCustomerName | null;
		task_id?: ZohoBillingTimeEntriesTaskId | null;
		task_name?: ZohoBillingTimeEntriesTaskName | null;
		user_id?: ZohoBillingTimeEntriesUserId | null;
		user_name?: ZohoBillingTimeEntriesUserName | null;
		is_current_user?: ZohoBillingTimeEntriesIsCurrentUser | null;
		log_date?: ZohoBillingTimeEntriesLogDate | null;
		begin_time?: ZohoBillingTimeEntriesBeginTime | null;
		end_time?: ZohoBillingTimeEntriesEndTime | null;
		log_time?: ZohoBillingTimeEntriesLogTime | null;
		is_billable?: ZohoBillingTimeEntriesIsBillable | null;
		billed_status?: ZohoBillingTimeEntriesBilledStatus | null;
		invoice_id?: ZohoBillingTimeEntriesInvoiceId | null;
		notes?: ZohoBillingTimeEntriesNotes | null;
		timer_started_at?: ZohoBillingTimeEntriesTimerStartedAt | null;
		timer_started_at_utc_time?: ZohoBillingTimeEntriesTimerStartedAtUtcTime | null;
		timer_duration_in_minutes?: ZohoBillingTimeEntriesTimerDurationInMinutes | null;
		timer_duration_in_seconds?: ZohoBillingTimeEntriesTimerDurationInSeconds | null;
		created_time?: ZohoBillingTimeEntriesCreatedTime | null;
		timesheet_custom_fields?: ZohoBillingTimeEntriesTimesheetCustomFields | null;
	} | null;
};

/** Unique ID of the invoice */
export type ZohoBillingTimeEntriesInvoiceId = string;

/** To check if the task is billable */
export type ZohoBillingTimeEntriesIsBillable = boolean;

/** To check if the user is currently a part of the task */
export type ZohoBillingTimeEntriesIsCurrentUser = boolean;

export type ZohoBillingTimeEntriesListTimeEntriesResponse = {
	code?: number | null;
	message?: string | null;
	time_entries?: Array<{
		time_entry_id?: ZohoBillingTimeEntriesTimeEntryId | null;
		project_id?: ZohoBillingTimeEntriesProjectId | null;
		project_name?: ZohoBillingTimeEntriesProjectName | null;
		customer_id?: ZohoBillingTimeEntriesCustomerId | null;
		customer_name?: ZohoBillingTimeEntriesCustomerName | null;
		task_id?: ZohoBillingTimeEntriesTaskId | null;
		task_name?: ZohoBillingTimeEntriesTaskName | null;
		user_id?: ZohoBillingTimeEntriesUserId | null;
		is_current_user?: ZohoBillingTimeEntriesIsCurrentUser | null;
		user_name?: ZohoBillingTimeEntriesUserName | null;
		log_date?: ZohoBillingTimeEntriesLogDate | null;
		begin_time?: ZohoBillingTimeEntriesBeginTime | null;
		end_time?: ZohoBillingTimeEntriesEndTime | null;
		log_time?: ZohoBillingTimeEntriesLogTime | null;
		is_billable?: ZohoBillingTimeEntriesIsBillable | null;
		billed_status?: ZohoBillingTimeEntriesBilledStatus | null;
		invoice_id?: ZohoBillingTimeEntriesInvoiceId | null;
		notes?: ZohoBillingTimeEntriesNotes | null;
		timer_started_at?: ZohoBillingTimeEntriesTimerStartedAt | null;
		timer_duration_in_minutes?: ZohoBillingTimeEntriesTimerDurationInMinutes | null;
		created_time?: ZohoBillingTimeEntriesCreatedTime | null;
	}> | null;
};

export type ZohoBillingTimeEntriesLogTimeEntriesResponse = {
	code?: number | null;
	message?: string | null;
	time_entry?: ZohoBillingTimeEntriesTimeEntryResponse | null;
};

/** Date on which the user spent on the task. <code>Date Format [yyyy-mm-dd]</code> */
export type ZohoBillingTimeEntriesLogDate = string;

/** Total time soent on the task */
export type ZohoBillingTimeEntriesLogTime = string;

/** Short notes on the task */
export type ZohoBillingTimeEntriesNotes = string;

/** Unique ID of the project */
export type ZohoBillingTimeEntriesProjectId = string;

/** Name of the project */
export type ZohoBillingTimeEntriesProjectName = string;

export type ZohoBillingTimeEntriesStartTimerResponse = {
	code?: number | null;
	message?: string | null;
	time_entry?: {
		time_entry_id?: ZohoBillingTimeEntriesTimeEntryId | null;
		project_id?: ZohoBillingTimeEntriesProjectId | null;
		project_name?: ZohoBillingTimeEntriesProjectName | null;
		customer_id?: ZohoBillingTimeEntriesCustomerId | null;
		customer_name?: ZohoBillingTimeEntriesCustomerName | null;
		task_id?: ZohoBillingTimeEntriesTaskId | null;
		task_name?: ZohoBillingTimeEntriesTaskName | null;
		user_id?: ZohoBillingTimeEntriesUserId | null;
		user_name?: ZohoBillingTimeEntriesUserName | null;
		is_current_user?: ZohoBillingTimeEntriesIsCurrentUser | null;
		log_date?: ZohoBillingTimeEntriesLogDate | null;
		begin_time?: ZohoBillingTimeEntriesBeginTime | null;
		end_time?: ZohoBillingTimeEntriesEndTime | null;
		log_time?: ZohoBillingTimeEntriesLogTime | null;
		is_billable?: ZohoBillingTimeEntriesIsBillable | null;
		billed_status?: ZohoBillingTimeEntriesBilledStatus | null;
		invoice_id?: ZohoBillingTimeEntriesInvoiceId | null;
		notes?: ZohoBillingTimeEntriesNotes | null;
		timer_started_at?: ZohoBillingTimeEntriesTimerStartedAt | null;
		timer_started_at_utc_time?: ZohoBillingTimeEntriesTimerStartedAtUtcTime | null;
		timer_duration_in_minutes?: ZohoBillingTimeEntriesTimerDurationInMinutes | null;
		timer_duration_in_seconds?: ZohoBillingTimeEntriesTimerDurationInSeconds | null;
		created_time?: ZohoBillingTimeEntriesCreatedTime | null;
		timesheet_custom_fields?: ZohoBillingTimeEntriesTimesheetCustomFields | null;
	} | null;
};

export type ZohoBillingTimeEntriesStopTimerResponse = {
	code?: number | null;
	message?: string | null;
	time_entry?: {
		time_entry_id?: ZohoBillingTimeEntriesTimeEntryId | null;
		project_id?: ZohoBillingTimeEntriesProjectId | null;
		project_name?: ZohoBillingTimeEntriesProjectName | null;
		customer_id?: ZohoBillingTimeEntriesCustomerId | null;
		customer_name?: ZohoBillingTimeEntriesCustomerName | null;
		task_id?: ZohoBillingTimeEntriesTaskId | null;
		task_name?: ZohoBillingTimeEntriesTaskName | null;
		user_id?: ZohoBillingTimeEntriesUserId | null;
		user_name?: ZohoBillingTimeEntriesUserName | null;
		is_current_user?: ZohoBillingTimeEntriesIsCurrentUser | null;
		log_date?: ZohoBillingTimeEntriesLogDate | null;
		begin_time?: ZohoBillingTimeEntriesBeginTime | null;
		end_time?: ZohoBillingTimeEntriesEndTime | null;
		log_time?: ZohoBillingTimeEntriesLogTime | null;
		is_billable?: ZohoBillingTimeEntriesIsBillable | null;
		billed_status?: ZohoBillingTimeEntriesBilledStatus | null;
		invoice_id?: ZohoBillingTimeEntriesInvoiceId | null;
		notes?: ZohoBillingTimeEntriesNotes | null;
		timer_started_at?: ZohoBillingTimeEntriesTimerStartedAt | null;
		timer_started_at_utc_time?: ZohoBillingTimeEntriesTimerStartedAtUtcTime | null;
		timer_duration_in_minutes?: ZohoBillingTimeEntriesTimerDurationInMinutes | null;
		timer_duration_in_seconds?: ZohoBillingTimeEntriesTimerDurationInSeconds | null;
		created_time?: ZohoBillingTimeEntriesCreatedTime | null;
		timesheet_custom_fields?: ZohoBillingTimeEntriesTimesheetCustomFields | null;
	} | null;
};

/** Unique ID of the task */
export type ZohoBillingTimeEntriesTaskId = string;

/** Name of the task */
export type ZohoBillingTimeEntriesTaskName = string;

export type ZohoBillingTimeEntriesTimeEntryResponse = {
	time_entry_id?: ZohoBillingTimeEntriesTimeEntryId | null;
	project_id?: ZohoBillingTimeEntriesProjectId | null;
	project_name?: ZohoBillingTimeEntriesProjectName | null;
	customer_id?: ZohoBillingTimeEntriesCustomerId | null;
	customer_name?: ZohoBillingTimeEntriesCustomerName | null;
	task_id?: ZohoBillingTimeEntriesTaskId | null;
	task_name?: ZohoBillingTimeEntriesTaskName | null;
	user_id?: ZohoBillingTimeEntriesUserId | null;
	user_name?: ZohoBillingTimeEntriesUserName | null;
	is_current_user?: ZohoBillingTimeEntriesIsCurrentUser | null;
	log_date?: ZohoBillingTimeEntriesLogDate | null;
	begin_time?: ZohoBillingTimeEntriesBeginTime | null;
	end_time?: ZohoBillingTimeEntriesEndTime | null;
	log_time?: ZohoBillingTimeEntriesLogTime | null;
	is_billable?: ZohoBillingTimeEntriesIsBillable | null;
	billed_status?: ZohoBillingTimeEntriesBilledStatus | null;
	invoice_id?: ZohoBillingTimeEntriesInvoiceId | null;
	notes?: ZohoBillingTimeEntriesNotes | null;
	timer_started_at?: ZohoBillingTimeEntriesTimerStartedAt | null;
	timer_started_at_utc_time?: ZohoBillingTimeEntriesTimerStartedAtUtcTime | null;
	timer_duration_in_minutes?: ZohoBillingTimeEntriesTimerDurationInMinutes | null;
	timer_duration_in_seconds?: ZohoBillingTimeEntriesTimerDurationInSeconds | null;
	created_time?: ZohoBillingTimeEntriesCreatedTime | null;
	timesheet_custom_fields?: ZohoBillingTimeEntriesTimesheetCustomFields | null;
};

/** Unique ID of the time entry */
export type ZohoBillingTimeEntriesTimeEntryId = string;

/** Duration of task in minutes */
export type ZohoBillingTimeEntriesTimerDurationInMinutes = string;

/** Total task duration in seconds */
export type ZohoBillingTimeEntriesTimerDurationInSeconds = string;

/** Opening time of the task */
export type ZohoBillingTimeEntriesTimerStartedAt = string;

/** Time task started */
export type ZohoBillingTimeEntriesTimerStartedAtUtcTime = string;

/** Additional fields in timesheet */
export type ZohoBillingTimeEntriesTimesheetCustomFields = string;

export type ZohoBillingTimeEntriesUpdateTimeEntryResponse = {
	code?: number | null;
	message?: string | null;
	time_entry?: {
		time_entry_id?: ZohoBillingTimeEntriesTimeEntryId | null;
		project_id?: ZohoBillingTimeEntriesProjectId | null;
		project_name?: ZohoBillingTimeEntriesProjectName | null;
		customer_id?: ZohoBillingTimeEntriesCustomerId | null;
		customer_name?: ZohoBillingTimeEntriesCustomerName | null;
		task_id?: ZohoBillingTimeEntriesTaskId | null;
		task_name?: ZohoBillingTimeEntriesTaskName | null;
		user_id?: ZohoBillingTimeEntriesUserId | null;
		user_name?: ZohoBillingTimeEntriesUserName | null;
		is_current_user?: ZohoBillingTimeEntriesIsCurrentUser | null;
		log_date?: ZohoBillingTimeEntriesLogDate | null;
		begin_time?: ZohoBillingTimeEntriesBeginTime | null;
		end_time?: ZohoBillingTimeEntriesEndTime | null;
		log_time?: ZohoBillingTimeEntriesLogTime | null;
		is_billable?: ZohoBillingTimeEntriesIsBillable | null;
		billed_status?: ZohoBillingTimeEntriesBilledStatus | null;
		invoice_id?: ZohoBillingTimeEntriesInvoiceId | null;
		notes?: ZohoBillingTimeEntriesNotes | null;
		timer_started_at?: ZohoBillingTimeEntriesTimerStartedAt | null;
		timer_started_at_utc_time?: ZohoBillingTimeEntriesTimerStartedAtUtcTime | null;
		timer_duration_in_minutes?: ZohoBillingTimeEntriesTimerDurationInMinutes | null;
		timer_duration_in_seconds?: ZohoBillingTimeEntriesTimerDurationInSeconds | null;
		created_time?: ZohoBillingTimeEntriesCreatedTime | null;
		timesheet_custom_fields?: ZohoBillingTimeEntriesTimesheetCustomFields | null;
	} | null;
};

/** Unique ID of the user of timesheet. */
export type ZohoBillingTimeEntriesUserId = string;

/** User name of the current user */
export type ZohoBillingTimeEntriesUserName = string;

/** Set to true if ACH payment is initiated. */
export type ZohoBillingUnbilledChargesAchPaymentInitiated = boolean;

/** Amount paid for the invoice. */
export type ZohoBillingUnbilledChargesAmount = number;

/** Amount that is refund. Refunds are applicable only for payments whose payment_mode is <code>autotransaction</code>. Refunds would be made to the respective card provided by the customer. */
export type ZohoBillingUnbilledChargesAmountRefunded = number;

/** The unpaid amount of an invoice. */
export type ZohoBillingUnbilledChargesBalance = number;

/** Denotes any additional bank charges. */
export type ZohoBillingUnbilledChargesBankCharges = number;

/** Customer's billing address object. It contains <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code> and <code>country</code>. */
export type ZohoBillingUnbilledChargesBillingAddress = {
	street?: ZohoBillingUnbilledChargesStreet | null;
	city?: ZohoBillingUnbilledChargesCity | null;
	state?: ZohoBillingUnbilledChargesState | null;
	zip?: ZohoBillingUnbilledChargesZip | null;
	country?: ZohoBillingUnbilledChargesCountry | null;
	fax?: ZohoBillingUnbilledChargesFax | null;
};

/** Name of the city. */
export type ZohoBillingUnbilledChargesCity = string;

/** Item code of the item. */
export type ZohoBillingUnbilledChargesCode = string;

export type ZohoBillingUnbilledChargesConvertUnbilledChargeToInvoiceResponse = {
	code?: number | null;
	message?: string | null;
	invoice?: {
		invoice_id?: ZohoBillingUnbilledChargesInvoiceId | null;
		/** Unique number (starts with INV) generated for display in interface. */
		number?: string | null;
		status?: ZohoBillingUnbilledChargesStatus | null;
		invoice_date?: ZohoBillingUnbilledChargesInvoiceDate | null;
		due_date?: ZohoBillingUnbilledChargesDueDate | null;
		payment_expected_date?: ZohoBillingUnbilledChargesPaymentExpectedDate | null;
		ach_payment_initiated?: ZohoBillingUnbilledChargesAchPaymentInitiated | null;
		transaction_type?: ZohoBillingUnbilledChargesTransactionType | null;
		customer_id?: ZohoBillingUnbilledChargesCustomerId | null;
		customer_name?: ZohoBillingUnbilledChargesCustomerName | null;
		email?: ZohoBillingUnbilledChargesEmail | null;
		invoice_items?: ZohoBillingUnbilledChargesInvoiceItems | null;
		coupons?: ZohoBillingUnbilledChargesCoupons | null;
		credits?: ZohoBillingUnbilledChargesCredits | null;
		total?: ZohoBillingUnbilledChargesTotal | null;
		payment_made?: ZohoBillingUnbilledChargesPaymentMade | null;
		balance?: ZohoBillingUnbilledChargesBalance | null;
		credits_applied?: ZohoBillingUnbilledChargesCreditsApplied | null;
		write_off_amount?: ZohoBillingUnbilledChargesWriteOffAmount | null;
		payments?: ZohoBillingUnbilledChargesPayments | null;
		currency_code?: ZohoBillingUnbilledChargesCurrencyCode | null;
		currency_symbol?: ZohoBillingUnbilledChargesCurrencySymbol | null;
		created_time?: ZohoBillingUnbilledChargesCreatedTime | null;
		updated_time?: ZohoBillingUnbilledChargesUpdatedTime | null;
		salesperson_id?: ZohoBillingUnbilledChargesSalespersonId | null;
		salesperson_name?: ZohoBillingUnbilledChargesSalespersonName | null;
		invoice_url?: ZohoBillingUnbilledChargesInvoiceUrl | null;
		billing_address?: ZohoBillingUnbilledChargesBillingAddress | null;
		shipping_address?: ZohoBillingUnbilledChargesShippingAddress | null;
	} | null;
};

/** Name of the country. */
export type ZohoBillingUnbilledChargesCountry = string;

/** The coupon code of the coupon applied. */
export type ZohoBillingUnbilledChargesCouponCode = string;

/** Name of the coupon applied to the subscription. */
export type ZohoBillingUnbilledChargesCouponName = string;

/** The array of objects which contains the details of the added coupon. <code>coupon_code</code> and <code>discount_amount</code> are applied to the total. */
export type ZohoBillingUnbilledChargesCoupons = Array<{
	coupon_code?: ZohoBillingUnbilledChargesCouponCode | null;
	coupon_name?: ZohoBillingUnbilledChargesCouponName | null;
	discount_amount?: ZohoBillingUnbilledChargesDiscountAmount | null;
}>;

/** Time when the unbilled charge was created. */
export type ZohoBillingUnbilledChargesCreatedTime = string;

/** Credited amount for the invoice */
export type ZohoBillingUnbilledChargesCreditedAmount = string;

/** Date on which the credit were applied */
export type ZohoBillingUnbilledChargesCreditedDate = string;

/** Unique ID denoting the credit note. */
export type ZohoBillingUnbilledChargesCreditnoteId = string;

/** Reference number for the credit note. */
export type ZohoBillingUnbilledChargesCreditnotesNumber = string;

export type ZohoBillingUnbilledChargesCredits = Array<{
	creditnote_id?: ZohoBillingUnbilledChargesCreditnoteId | null;
	creditnotes_number?: ZohoBillingUnbilledChargesCreditnotesNumber | null;
	credited_date?: ZohoBillingUnbilledChargesCreditedDate | null;
	credited_amount?: ZohoBillingUnbilledChargesCreditedAmount | null;
}>;

/** Credits applied for the invoice. */
export type ZohoBillingUnbilledChargesCreditsApplied = number;

/** Currency code in which the payment is made. */
export type ZohoBillingUnbilledChargesCurrencyCode = string;

/** Customer's currency symbol. */
export type ZohoBillingUnbilledChargesCurrencySymbol = string;

/** Customer ID of the customer to whom the unbilled charge was raised. */
export type ZohoBillingUnbilledChargesCustomerId = Array<string>;

/** Name of the customer to whom the unbilled charge was raised. */
export type ZohoBillingUnbilledChargesCustomerName = string;

/** Date on which payment is made. */
export type ZohoBillingUnbilledChargesDate = string;

export type ZohoBillingUnbilledChargesDeleteUnbilledChargeResponse = {
	code?: number | null;
	message?: string | null;
};

/** Description for the item. */
export type ZohoBillingUnbilledChargesDescription = ZohoBillingJsonValue;

/** The discount amount included on applying a coupon. */
export type ZohoBillingUnbilledChargesDiscountAmount = number;

/** Date on which the invoice is due. If the invoice is not fully paid on or before this date, the status of the invoice will be changed to <code>overdue</code>. If the invoice is only partially paid, its status will be <code>partially_paid</code>. */
export type ZohoBillingUnbilledChargesDueDate = string;

/** Email address of the customer. */
export type ZohoBillingUnbilledChargesEmail = string;

/** Exchange rate for the currency used in the invoices and customer's currency. The payment amount would be the multiplicative product of the original amount and the exchange rate. */
export type ZohoBillingUnbilledChargesExchangeRate = number;

/** Customer's fax number. */
export type ZohoBillingUnbilledChargesFax = string;

/** Gateway transaction ID provided for the payment made to the invoice. This is applicable only if <code>payment_mode</code> is autotransaction. */
export type ZohoBillingUnbilledChargesGatewayTransactionId = string;

/** HSN or SAC code for Goods/Services */
export type ZohoBillingUnbilledChargesHsnOrSac = string;

/** The date on which the invoice is raised. */
export type ZohoBillingUnbilledChargesInvoiceDate = string;

/** Unique ID generated for an invoice. */
export type ZohoBillingUnbilledChargesInvoiceId = string;

export type ZohoBillingUnbilledChargesInvoiceItems = Array<{
	item_id?: ZohoBillingUnbilledChargesItemId | null;
	name?: ZohoBillingUnbilledChargesName | null;
	description?: ZohoBillingUnbilledChargesDescription | null;
	code?: ZohoBillingUnbilledChargesCode | null;
	price?: ZohoBillingUnbilledChargesPrice | null;
	quantity?: ZohoBillingUnbilledChargesQuantity | null;
	discount_amount?: ZohoBillingUnbilledChargesDiscountAmount | null;
	item_total?: ZohoBillingUnbilledChargesItemTotal | null;
	tax_id?: ZohoBillingUnbilledChargesTaxId | null;
	tax_exemption_id?: ZohoBillingUnbilledChargesTaxExemptionId | null;
	tax_exemption_code?: ZohoBillingUnbilledChargesTaxExemptionCode | null;
}>;

/** Unique ID generated for an instalment of payment made for a particular invoice. */
export type ZohoBillingUnbilledChargesInvoicePaymentId = string;

/** Url which corresponds to the invoice. */
export type ZohoBillingUnbilledChargesInvoiceUrl = string;

/** The ID of the item included in the invoice. */
export type ZohoBillingUnbilledChargesItemId = string;

/** This would be the product of quantity of the item included and the price of that item. */
export type ZohoBillingUnbilledChargesItemTotal = number;

/** Name of the item. */
export type ZohoBillingUnbilledChargesName = string;

/** Unique number (starts with UNBILL) generated for display in interface. */
export type ZohoBillingUnbilledChargesNumber = string;

/** A date to specify the expected payment date. */
export type ZohoBillingUnbilledChargesPaymentExpectedDate = string;

/** The payment ID of the payment made for the invoice. */
export type ZohoBillingUnbilledChargesPaymentId = string;

/** Payments can be made in multiple instalments. payment_made refers to the amount paid for the invoice in the respective instalment. */
export type ZohoBillingUnbilledChargesPaymentMade = number;

/** The mode in which payment is made for the invoice. This can be <code>check</code>, <code>cash</code>, <code>creditcard</code>, <code>banktransfer</code>, <code>bankremittance</code>, <code>autotransaction</code> or <code>others</code>. */
export type ZohoBillingUnbilledChargesPaymentMode = string;

export type ZohoBillingUnbilledChargesPayments = Array<{
	payment_id?: ZohoBillingUnbilledChargesPaymentId | null;
	payment_mode?: ZohoBillingUnbilledChargesPaymentMode | null;
	invoice_payment_id?: ZohoBillingUnbilledChargesInvoicePaymentId | null;
	amount_refunded?: ZohoBillingUnbilledChargesAmountRefunded | null;
	gateway_transaction_id?: ZohoBillingUnbilledChargesGatewayTransactionId | null;
	description?: ZohoBillingUnbilledChargesDescription | null;
	date?: ZohoBillingUnbilledChargesDate | null;
	reference_number?: ZohoBillingUnbilledChargesReferenceNumber | null;
	amount?: ZohoBillingUnbilledChargesAmount | null;
	bank_charges?: ZohoBillingUnbilledChargesBankCharges | null;
	exchange_rate?: ZohoBillingUnbilledChargesExchangeRate | null;
}>;

/** Price of the item included in the invoice. */
export type ZohoBillingUnbilledChargesPrice = string;

/** The ID of the product included in the unbilled charge. */
export type ZohoBillingUnbilledChargesProductId = string;

/** Product type for UK Edition. */
export type ZohoBillingUnbilledChargesProductType = string;

/** Quantity of the item. */
export type ZohoBillingUnbilledChargesQuantity = number;

/** Reference number generated for the payment. A string of your choice can also be used as the reference number. */
export type ZohoBillingUnbilledChargesReferenceNumber = string;

export type ZohoBillingUnbilledChargesRetrieveAnUnbilledChargeResponse = {
	code?: number | null;
	message?: string | null;
	unbilled_charge?: ZohoBillingUnbilledChargesUnbilledChargeResponse | null;
};

/** Unique Id to denote the sales person. */
export type ZohoBillingUnbilledChargesSalespersonId = string;

/** Name of the sales person associated with the invoice for offline payments. */
export type ZohoBillingUnbilledChargesSalespersonName = string;

/** Customer's shipping address object. It contains <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code> and <code>country</code>. */
export type ZohoBillingUnbilledChargesShippingAddress = {
	street?: ZohoBillingUnbilledChargesStreet | null;
	city?: ZohoBillingUnbilledChargesCity | null;
	state?: ZohoBillingUnbilledChargesState | null;
	zip?: ZohoBillingUnbilledChargesZip | null;
	country?: ZohoBillingUnbilledChargesCountry | null;
	fax?: ZohoBillingUnbilledChargesFax | null;
};

/** Name of the state. */
export type ZohoBillingUnbilledChargesState = string;

/** Status of the unbilled charge. It can be <code>invoiced</code>, <code>open</code> */
export type ZohoBillingUnbilledChargesStatus = string;

/** Name of the street. */
export type ZohoBillingUnbilledChargesStreet = string;

/** Unique code to denote the tax exemption. */
export type ZohoBillingUnbilledChargesTaxExemptionCode = string;

/** Unique Tax Exemption ID if you dont want to associate a tax to the plan. */
export type ZohoBillingUnbilledChargesTaxExemptionId = ZohoBillingJsonValue;

/** Unique ID of Tax or Tax Group that must be associated with the item. */
export type ZohoBillingUnbilledChargesTaxId = ZohoBillingJsonValue;

/** Total amount to be paid. This would be the sum of individual costs of all items. */
export type ZohoBillingUnbilledChargesTotal = number;

/** Type of the transaction made. */
export type ZohoBillingUnbilledChargesTransactionType = string;

export type ZohoBillingUnbilledChargesUnbilledChargeResponse = {
	/** Unique ID generated for an unbilled charge. */
	unbilled_charge_id?: string | null;
	number?: ZohoBillingUnbilledChargesNumber | null;
	status?: ZohoBillingUnbilledChargesStatus | null;
	unbilled_charge_date?: ZohoBillingUnbilledChargesUnbilledChargeDate | null;
	customer_id?: ZohoBillingUnbilledChargesCustomerId | null;
	customer_name?: ZohoBillingUnbilledChargesCustomerName | null;
	email?: ZohoBillingUnbilledChargesEmail | null;
	unbilled_charge_items?: ZohoBillingUnbilledChargesUnbilledChargeItems | null;
	coupons?: ZohoBillingUnbilledChargesCoupons | null;
	total?: ZohoBillingUnbilledChargesTotal | null;
	currency_code?: ZohoBillingUnbilledChargesCurrencyCode | null;
	currency_symbol?: ZohoBillingUnbilledChargesCurrencySymbol | null;
	created_time?: ZohoBillingUnbilledChargesCreatedTime | null;
	updated_time?: ZohoBillingUnbilledChargesUpdatedTime | null;
	billing_address?: ZohoBillingUnbilledChargesBillingAddress | null;
	shipping_address?: ZohoBillingUnbilledChargesShippingAddress | null;
};

/** The date on which the unbilled charge was raised. */
export type ZohoBillingUnbilledChargesUnbilledChargeDate = string;

/** Unique ID generated for an item in the unbilled charge. */
export type ZohoBillingUnbilledChargesUnbilledChargeItemId = string;

/** Multiple items can be added as unbilled charges for a subscription : buy one time addon, add charge. */
export type ZohoBillingUnbilledChargesUnbilledChargeItems = Array<{
	unbilled_charge_item_id?: ZohoBillingUnbilledChargesUnbilledChargeItemId | null;
	product_id?: ZohoBillingUnbilledChargesProductId | null;
	name?: ZohoBillingUnbilledChargesName | null;
	description?: ZohoBillingUnbilledChargesDescription | null;
	code?: ZohoBillingUnbilledChargesCode | null;
	price?: ZohoBillingUnbilledChargesPrice | null;
	quantity?: ZohoBillingUnbilledChargesQuantity | null;
	discount_amount?: ZohoBillingUnbilledChargesDiscountAmount | null;
	item_total?: ZohoBillingUnbilledChargesItemTotal | null;
	tax_id?: ZohoBillingUnbilledChargesTaxId | null;
	product_type?: ZohoBillingUnbilledChargesProductType | null;
	hsn_or_sac?: ZohoBillingUnbilledChargesHsnOrSac | null;
	tax_exemption_id?: ZohoBillingUnbilledChargesTaxExemptionId | null;
	tax_exemption_code?: ZohoBillingUnbilledChargesTaxExemptionCode | null;
}>;

/** Time when the unbilled charge details were last updated. */
export type ZohoBillingUnbilledChargesUpdatedTime = string;

/** The unpaid amount of an invoice that is written off. */
export type ZohoBillingUnbilledChargesWriteOffAmount = number;

/** Zip code of the customer's address. */
export type ZohoBillingUnbilledChargesZip = string;

export type ZohoBillingOperationInputs = {
	'addOns.addComment': {
		/** Unique numeric ID of the addon. */
		addon_id: string;
		organization_id: string;
		/** Content of the comment. */
		description: string;
	};
	'addOns.create': {
		organization_id: string;
		addon_code: ZohoBillingAddonsAddonCodeInput;
		name: ZohoBillingAddonsNameInput;
		unit_name: ZohoBillingAddonsUnitNameInput;
		pricing_scheme?: string;
		price_brackets:
			| Array<{
					start_quantity: ZohoBillingAddonsStartQuantityInput;
					end_quantity: ZohoBillingAddonsEndQuantityInput;
					price: ZohoBillingAddonsPriceInput;
			  }>
			| Array<{
					end_quantity: ZohoBillingAddonsEndQuantityInput;
					price: ZohoBillingAddonsPriceInput;
			  }>
			| Array<{
					price: ZohoBillingAddonsPriceInput;
			  }>;
		type?: ZohoBillingAddonsTypeInput;
		interval_unit?: ZohoBillingAddonsIntervalUnitInput;
		tags?: ZohoBillingAddonsTagsInput;
		custom_fields?: ZohoBillingAddonsCustomFieldsInput;
		applicable_to_all_plans?: ZohoBillingAddonsApplicableToAllPlansInput;
		/** List of plans that the addon needs to be associated with. If an addon is to be associated with only two plans - "basic" and "professional", then <code>applicable_to_all_plans</code> is set to false. Only the plan codes of the plans that need to be associated with are required. */
		plans: Array<{
			plan_code: ZohoBillingAddonsPlanCodeInput;
		}>;
		product_id: ZohoBillingAddonsProductIdInput;
		description?: ZohoBillingAddonsDescriptionInput;
		store_markup_description?: ZohoBillingAddonsStoreMarkupDescriptionInput;
		tax_id?: ZohoBillingAddonsTaxIdInput;
		product_type?: ZohoBillingAddonsProductTypeInput;
		hsn_or_sac?: ZohoBillingAddonsHsnOrSacInput;
		sat_item_key_code?: ZohoBillingAddonsSatItemKeyCodeInput;
		unitkey_code?: ZohoBillingAddonsUnitkeyCodeInput;
		item_tax_preferences?: ZohoBillingAddonsItemTaxPreferencesInput;
		tax_exemption_id?: ZohoBillingAddonsTaxExemptionIdInput;
		tax_exemption_code?: ZohoBillingAddonsTaxExemptionCodeInput;
	};
	'addOns.delete': {
		/** Unique code of the addon. This is the alphanumeric string defined when the addon was created (e.g. <code>premium_support</code>). Obtain it using the Addons API (GET /addons) or from the Create Addon response. */
		addon_code: string;
		organization_id: string;
	};
	'addOns.deleteComment': {
		/** Unique numeric ID of the addon. */
		addon_id: string;
		/** Unique numeric ID of the comment. */
		comment_id: string;
		organization_id: string;
	};
	'addOns.get': {
		/** Unique code of the addon. This is the alphanumeric string defined when the addon was created (e.g. <code>premium_support</code>). Obtain it using the Addons API (GET /addons) or from the Create Addon response. */
		addon_code: string;
		organization_id: string;
	};
	'addOns.list': {
		organization_id: string;
		/** Filter addons by status. Value must be prefixed with `AddonStatus.` followed by the status. Allowed values: `AddonStatus.All`, `AddonStatus.ACTIVE`, `AddonStatus.INACTIVE`, `AddonStatus.ONETIME`, `AddonStatus.RECURRING`, `AddonStatus.USAGE_ENABLED`, `AddonStatus.PushedToEInvoice`,… */
		filter_by?:
			| 'AddonStatus.All'
			| 'AddonStatus.ACTIVE'
			| 'AddonStatus.INACTIVE'
			| 'AddonStatus.ONETIME'
			| 'AddonStatus.RECURRING'
			| 'AddonStatus.USAGE_ENABLED'
			| 'AddonStatus.PushedToEInvoice'
			| 'AddonStatus.NotPushedToEInvoice'
			| 'AddonStatus.EInvoiceIneligible';
		/** To list addons of a particular product use the parameter <code>product_id</code>. */
		product_id?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'addOns.listComments': {
		/** Unique numeric ID of the addon. */
		addon_id: string;
		organization_id: string;
	};
	'addOns.markAsActive': {
		/** Unique code of the addon. */
		addon_code: string;
		organization_id: string;
	};
	'addOns.markAsInactive': {
		/** Unique code of the addon. */
		addon_code: string;
		organization_id: string;
	};
	'addOns.update': {
		/** Unique code of the addon. This is the alphanumeric string defined when the addon was created (e.g. <code>premium_support</code>). Obtain it using the Addons API (GET /addons) or from the Create Addon response. */
		addon_code: string;
		organization_id: string;
		name: ZohoBillingAddonsNameInput;
		unit_name: ZohoBillingAddonsUnitNameInput;
		pricing_scheme?: ZohoBillingAddonsPricingSchemeInput;
		/** Array of objects which contains the start quantity, end quantity and price */
		price_brackets: Array<{
			start_quantity: ZohoBillingAddonsStartQuantityInput;
			end_quantity: ZohoBillingAddonsEndQuantityInput;
			price: ZohoBillingAddonsPriceInput;
		}>;
		type?: ZohoBillingAddonsTypeInput;
		interval_unit?: ZohoBillingAddonsIntervalUnitInput;
		/** List of tags to be associated with the addon. If you want to associate a tag, you need to provide both the tag_id and tag_option_id. */
		tags?: Array<{
			/** ID of the Tag */
			tag_id?: string;
			/** Id of the Tag Option */
			tag_option_id?: string;
		}>;
		custom_fields?: ZohoBillingAddonsCustomFieldsInput;
		applicable_to_all_plans?: ZohoBillingAddonsApplicableToAllPlansInput;
		/** List of plans that the addon needs to be associated with. If an addon is to be associated with only two plans - "basic" and "professional", then <code>applicable_to_all_plans</code> is set to false. Only the plan codes of the plans that need to be associated with are required. */
		plans: Array<{
			plan_code: ZohoBillingAddonsPlanCodeInput;
			/** The name of the plan. */
			name?: string;
		}>;
		product_id: ZohoBillingAddonsProductIdInput;
		description?: ZohoBillingAddonsDescriptionInput;
		store_markup_description?: ZohoBillingAddonsStoreMarkupDescriptionInput;
		product_type?: ZohoBillingAddonsProductTypeInput;
		hsn_or_sac?: ZohoBillingAddonsHsnOrSacInput;
		sat_item_key_code?: ZohoBillingAddonsSatItemKeyCodeInput;
		unitkey_code?: ZohoBillingAddonsUnitkeyCodeInput;
		item_tax_preferences?: ZohoBillingAddonsItemTaxPreferencesInput;
		tax_id?: ZohoBillingAddonsTaxIdInput;
		tax_exemption_id?: ZohoBillingAddonsTaxExemptionIdInput;
		tax_exemption_code?: ZohoBillingAddonsTaxExemptionCodeInput;
	};
	'bankAccounts.getBankAccount': {
		/** Unique identifier of the customer. */
		customer_id: string;
		organization_id: string;
		/** Unique identifier of the bank account. */
		account_id: string;
	};
	'cards.delete': {
		/** Unique identifier of the customer. */
		customer_id: string;
		organization_id: string;
		/** Unique identifier of the card. */
		card_id: string;
	};
	'cards.get': {
		/** Unique identifier of the customer. */
		customer_id: string;
		organization_id: string;
		/** Unique identifier of the card. */
		card_id: string;
	};
	'cards.list': {
		/** Unique identifier of the customer. */
		customer_id: string;
		organization_id: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'contactPersons.createContactPerson': {
		/** Unique identifier of the customer. */
		customer_id: string;
		organization_id: string;
		first_name?: ZohoBillingContactPersonsFirstNameInput;
		last_name?: ZohoBillingContactPersonsLastNameInput;
		email: ZohoBillingContactPersonsEmailInput;
		mobile?: ZohoBillingContactPersonsMobileInput;
		phone?: ZohoBillingContactPersonsPhoneInput;
		fax?: ZohoBillingContactPersonsFaxInput;
	};
	'contactPersons.deleteContactPerson': {
		/** Unique identifier of the customer. */
		customer_id: string;
		organization_id: string;
		/** Unique identifier of the contact person. */
		contactperson_id: string;
	};
	'contactPersons.getContactPerson': {
		/** Unique identifier of the customer. */
		customer_id: string;
		organization_id: string;
		/** Unique identifier of the contact person. */
		contactperson_id: string;
	};
	'contactPersons.listContactPersons': {
		/** Unique identifier of the customer. */
		customer_id: string;
		organization_id: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'contactPersons.updateContactPerson': {
		/** Unique identifier of the customer. */
		customer_id: string;
		organization_id: string;
		/** Unique identifier of the contact person. */
		contactperson_id: string;
		first_name?: ZohoBillingContactPersonsFirstNameInput;
		last_name?: ZohoBillingContactPersonsLastNameInput;
		email: ZohoBillingContactPersonsEmailInput;
		mobile?: ZohoBillingContactPersonsMobileInput;
		phone?: ZohoBillingContactPersonsPhoneInput;
		created_time?: ZohoBillingContactPersonsCreatedTimeInput;
		updated_time?: ZohoBillingContactPersonsUpdatedTimeInput;
	};
	'coupons.bulkMarkSetsAsActive': {
		/** Comma-separated IDs of the coupon sets to mark as active. Maximum 200 IDs allowed. */
		coupon_ids: string;
		organization_id: string;
	};
	'coupons.bulkMarkSetsAsInactive': {
		/** Comma-separated IDs of the coupon sets to mark as inactive. Maximum 200 IDs allowed. */
		coupon_ids: string;
		organization_id: string;
	};
	'coupons.create': {
		organization_id: string;
		coupon_code: ZohoBillingCouponsCouponCodeInput;
		name: ZohoBillingCouponsNameInput;
		description?: ZohoBillingCouponsDescriptionInput;
		type: ZohoBillingCouponsTypeInput;
		duration: ZohoBillingCouponsDurationInput;
		discount_by: ZohoBillingCouponsDiscountByInput;
		discount_value?: ZohoBillingCouponsDiscountValueInput;
		product_id: ZohoBillingCouponsProductIdInput;
		max_redemption?: ZohoBillingCouponsMaxRedemptionInput;
		expiry_at?: ZohoBillingCouponsExpiryAtInput;
		apply_to_plans?: ZohoBillingCouponsApplyToPlansInput;
		/** List of plans that the coupon needs to be associated with. If a coupon is to be associated with only two plans - "basic" and "professional", then <code>apply_to_plans</code> is set to be selected. Only the plan codes of the plans that need to be associated with the coupon are required. */
		plans: Array<{
			plan_code: ZohoBillingCouponsPlanCodeInput;
		}>;
		apply_to_addons?: ZohoBillingCouponsApplyToAddonsInput;
		/** List of addons that the coupon needs to be associated with. If a coupon is to be associated with only two addons - "Email Basic" and "Email Professional", then <code>apply_to_addons</code> is set to be selected. Only the addon codes of the addons that need to be associated with the coupon are… */
		addons: Array<{
			addon_code: ZohoBillingCouponsAddonCodeInput;
		}>;
	};
	'coupons.delete': {
		/** Unique code of a coupon. */
		coupon_code: string;
		organization_id: string;
	};
	'coupons.get': {
		/** Unique code of a coupon. */
		coupon_code: string;
		organization_id: string;
	};
	'coupons.list': {
		organization_id: string;
		/** Filter coupons by status. */
		filter_by?:
			| 'CouponStatus.All'
			| 'CouponStatus.ACTIVE'
			| 'CouponStatus.INACTIVE'
			| 'CouponStatus.EXPIRED';
		/** To list Coupons of a particular product use the parameter <code>product_id</code>. */
		product_id?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'coupons.markAsActive': {
		/** Unique code of a coupon. */
		coupon_code: string;
		organization_id: string;
	};
	'coupons.markAsInactive': {
		/** Unique code of a coupon. */
		coupon_code: string;
		organization_id: string;
	};
	'coupons.markSetAsActive': {
		/** ID of the coupon set. */
		coupon_set_id: string;
		organization_id: string;
	};
	'coupons.markSetAsInactive': {
		/** ID of the coupon set. */
		coupon_set_id: string;
		organization_id: string;
	};
	'coupons.update': {
		/** Unique code of a coupon. */
		coupon_code: string;
		organization_id: string;
		name: ZohoBillingCouponsNameInput;
		description?: ZohoBillingCouponsDescriptionInput;
		max_redemption?: ZohoBillingCouponsMaxRedemptionInput;
		expiry_at?: ZohoBillingCouponsExpiryAtInput;
	};
	'creditNotes.applyCreditNoteToInvoices': {
		/** Unique identifier of the credit note. */
		creditnote_id: string;
		organization_id: string;
		/** List of invoices for which the credit note has been raised. Each entry contains <code>invoice_id</code> and <code>amount</code>. */
		invoices: Array<{
			invoice_id: ZohoBillingCreditNotesInvoiceIdInput;
			/** Credit amount to be applied to the invoice. */
			amount_applied: number;
		}>;
	};
	'creditNotes.convertCreditNoteToOpen': {
		/** Unique identifier of the credit note. */
		creditnote_id: string;
		organization_id: string;
	};
	'creditNotes.createCreditNote': {
		organization_id: string;
		customer_id: ZohoBillingCreditNotesCustomerIdInput;
		/** Contact Persons associated with the credit note. */
		contact_persons?: Array<string>;
		date: ZohoBillingCreditNotesDateInput;
		exchange_rate?: ZohoBillingCreditNotesExchangeRateInput;
		/** List of items involved in the credit note. This contains <code>item_id</code>, <code>description</code>, <code>quantity</code>, <code>price</code> and <code>item_total</code>. */
		creditnote_items: Array<{
			description?: ZohoBillingCreditNotesDescriptionInput;
			code: ZohoBillingCreditNotesCodeInput;
			account_id?: ZohoBillingCreditNotesAccountIdInput;
			quantity: ZohoBillingCreditNotesQuantityInput;
			tags?: ZohoBillingCreditNotesTagsInput;
			item_custom_fields?: ZohoBillingCreditNotesItemCustomFieldsInput;
			tax_id?: ZohoBillingCreditNotesTaxIdInput;
			tds_tax_id?: ZohoBillingCreditNotesTdsTaxIdInput;
			tax_exemption_id?: ZohoBillingCreditNotesTaxExemptionIdInput;
			tax_exemption_code?: ZohoBillingCreditNotesTaxExemptionCodeInput;
			price: ZohoBillingCreditNotesPriceInput;
			sat_item_key_code?: ZohoBillingCreditNotesSatItemKeyCodeInput;
			unitkey_code?: ZohoBillingCreditNotesUnitkeyCodeInput;
		}>;
		creditnote_number: ZohoBillingCreditNotesCreditnoteNumberInput;
		ignore_auto_number_generation?: ZohoBillingCreditNotesIgnoreAutoNumberGenerationInput;
		reference_number?: ZohoBillingCreditNotesReferenceNumberInput;
		/** Additional fields for the Credit-Notes. */
		custom_fields?: Array<{
			label?: ZohoBillingCreditNotesLabelInput;
			value?: ZohoBillingCreditNotesValueInput;
		}>;
		notes?: ZohoBillingCreditNotesNotesInput;
		terms?: ZohoBillingCreditNotesTermsInput;
		template_id?: ZohoBillingCreditNotesTemplateIdInput;
		tax_treatment?: ZohoBillingCreditNotesTaxTreatmentInput;
		cfdi_usage?: ZohoBillingCreditNotesCfdiUsageInput;
		cfdi_reference_type?: ZohoBillingCreditNotesCfdiReferenceTypeInput;
	};
	'creditNotes.deleteCreditNote': {
		/** Unique identifier of the credit note. */
		creditnote_id: string;
		organization_id: string;
	};
	'creditNotes.emailCreditNote': {
		/** Unique identifier of the credit note. */
		creditnote_id: string;
		organization_id: string;
		/** Customer ID of the customer for whom the credit note is raised. */
		customer_id?: string;
		/** The files to be attached with the email. */
		attachments?: FileInput;
		to_mail_ids: ZohoBillingCreditNotesToMailIdsInput;
		cc_mail_ids?: ZohoBillingCreditNotesCcMailIdsInput;
		subject: ZohoBillingCreditNotesSubjectInput;
		body: ZohoBillingCreditNotesBodyInput;
	};
	'creditNotes.getCreditNote': {
		/** Unique identifier of the credit note. */
		creditnote_id: string;
		organization_id: string;
		/** Export credit note pdf with default print option. Allowed Values: <code>true</code>, <code>false</code> */
		print?: boolean;
		/** Specifies the format in which to retrieve credit note details. Allowed values are json, pdf, and html. The default format is html. */
		accept?: string;
	};
	'creditNotes.voidCreditNote': {
		/** Unique identifier of the credit note. */
		creditnote_id: string;
		organization_id: string;
	};
	'customModules.createCustomModule': {
		organization_id: string;
		/** Display name of the custom module. <code>Max-length [25]</code> */
		module_name: string;
		/** Plural form of the module name. <code>Max-length [30]</code> */
		plural_name: string;
		/** ID of the parent module, if this is a sub-module. */
		parent_module_id?: string;
		/** Label for the record name field. <code>Max-length [30]</code> */
		record_name?: string;
		/** Description of the custom module. <code>Max-length [150]</code> */
		description?: string;
		/** Access level for the module. Allowed value: <code>read_write</code> (all users can view and edit records). */
		shared_type?: string;
		/** A custom field to be added to the module at creation time. Supported data types are <code>string</code> (single-line text) and <code>autonumber</code> (auto-generated sequential number). For <code>autonumber</code> fields, <code>autonumber_prefix</code>, <code>autonumber_start</code>, and… */
		custom_fields?: {
			/** Display label for the custom field shown in the UI. */
			label?: string;
			/** <code>string</code>: single-line text input. <code>autonumber</code>: system-generated sequential number with optional prefix/suffix (e.g. <code>CONT-1</code>, <code>CONT-2</code>). */
			data_type?: 'string' | 'autonumber';
			/** Indicates whether this field is mandatory. When <code>true</code>, the field must be provided when creating or updating a record. */
			is_mandatory?: boolean;
			/** Indicates whether this field value is included in PDF exports of module records. */
			show_on_pdf?: boolean;
			/** Indicates whether duplicate values are restricted for this field. When <code>true</code>, no two records in the module can share the same value for this field. */
			is_unique?: boolean;
			/** A text label added before the auto-generated number. Applicable only when <code>data_type</code> is <code>autonumber</code>. For example, a prefix of <code>INV-</code> generates values like <code>INV-1</code>, <code>INV-2</code>. */
			autonumber_prefix?: string;
			/** Starting number for auto-number fields. Only for <code>data_type: autonumber</code>. For example, <code>100</code> starts the sequence at <code>INV-100</code>. */
			autonumber_start?: string;
			/** A text label added after the auto-generated number. Applicable only when <code>data_type</code> is <code>autonumber</code>. For example, a suffix of <code>-2026</code> generates values like <code>INV-1-2026</code>, <code>INV-2-2026</code>. */
			autonumber_suffix?: string;
		};
		/** Whether reporting tags are supported for this module. */
		is_reporting_tags_supported?: boolean;
		/** Whether records in this module can be edited. */
		can_edit_module?: boolean;
		/** Whether records can be created in this module. */
		can_create_module?: boolean;
		/** Whether records can be deleted from this module. */
		can_delete_module?: boolean;
		/** Whether bulk update is supported. */
		can_bulk_update_module?: boolean;
		/** Whether sending mail is supported from this module. */
		can_send_mail?: boolean;
		/** Whether bulk mail sending is supported. */
		can_bulk_send_mail?: boolean;
		/** Whether document attachment is supported. */
		can_attach_documents?: boolean;
		/** Whether PDF view is available. */
		can_show_pdf_view?: boolean;
		/** Whether PDF print is allowed. */
		can_allow_pdf_print?: boolean;
		/** Whether cloning records is allowed. */
		allow_forclone?: boolean;
		/** Whether record locking is supported. */
		can_lock_record?: boolean;
		/** Whether widgets can be used in this module. */
		can_use_widget_for_custommodule?: boolean;
		/** Whether to show the module in the left-hand side navigation. */
		can_show_custommodule_lhs?: boolean;
		/** Where to show the custom module. Each item has a <code>show_in</code> value. */
		show_custommodule_in?: Array<{
			/** Allowed Values: <code>settings</code>, <code>webui</code>, <code>extension</code> and <code>lhs</code>. */
			show_in?: string;
		}>;
		/** Role-based permissions for the module. */
		module_permission?: Array<{
			/** ID of the role. */
			role_id?: string;
			/** Permission to create records. */
			can_create?: boolean;
			/** Permission to edit records. */
			can_edit?: boolean;
			/** Permission to view records. */
			can_view?: boolean;
			/** Permission to delete records. */
			can_delete?: boolean;
			/** Permission to approve records. */
			can_approve?: boolean;
			/** Full access permission. */
			full_access?: boolean;
		}>;
		/** Visibility settings for the module in different contexts. */
		module_visibility?: Array<{
			/** Context type. */
			type?: string;
			/** Whether the module is hidden in this context. */
			is_hidden?: boolean;
		}>;
		/** List of apps where this module is available. */
		allowed_apps?: Array<string>;
		/** API name of the default custom view for this module. */
		default_customview_api_name?: string;
	};
	'customModules.createCustomModuleRecord': {
		/** Module Name */
		module_name: string;
		organization_id: string;
		record_name: ZohoBillingCustomModulesRecordNameInput;
		cf_debt_amount?: ZohoBillingCustomModulesCfDebtAmountInput;
	};
	'customModules.deleteCustomModule': {
		/** API name of the custom module (e.g., <code>cm_debtor</code>). */
		module_api_name: string;
		/** Force delete even if the module has existing records. */
		force_delete?: boolean;
		organization_id: string;
	};
	'customModules.deleteCustomModuleRecord': {
		/** Module Name */
		module_name: string;
		/** Custom Module ID */
		module_id: string;
		organization_id: string;
	};
	'customModules.deleteMultipleCustomModuleRecords': {
		/** Module Name */
		module_name: string;
		/** Comma-separated list of record IDs to delete. Maximum 200 IDs. */
		record_ids?: string;
		organization_id: string;
	};
	'customModules.getCustomModule': {
		/** API name of the custom module (e.g., <code>cm_debtor</code>). */
		module_api_name: string;
		organization_id: string;
	};
	'customModules.getCustomModuleRecord': {
		/** Module Name */
		module_name: string;
		/** Custom Module ID */
		module_id: string;
		organization_id: string;
	};
	'customModules.listCustomModuleRecords': {
		/** Module Name */
		module_name: string;
		/** Filter records based on a custom view. */
		customview_id?: string;
		/** Filter records by status. Allowed Values: <code>Status.All</code>, <code>Status.Active</code>, <code>Status.Inactive</code> */
		filter_by?: string;
		/** Search records by text. */
		search_text?: string;
		/** Sort records by column. Allowed Values: <code>record_name</code>, <code>created_time</code>, <code>last_modified_time</code> or any custom field API name (<code>cf_*</code>). */
		sort_column?: string;
		/** Sort order. Allowed Values: <code>A</code> (Ascending), <code>D</code> (Descending) */
		sort_order?: string;
		/** Page number for pagination. */
		page?: number;
		/** Number of records per page. */
		per_page?: number;
		organization_id: string;
	};
	'customModules.listCustomModules': {
		/** Filter by portal type. Allowed values: <code>customer</code>, <code>vendor</code> and <code>employee</code>. */
		portal_type?: string;
		/** Sort order. Allowed values: <code>ascending</code> and <code>descending</code>. */
		sort_order?: string;
		/** Page number for pagination. */
		page?: number;
		/** Number of records per page. */
		per_page?: number;
		organization_id: string;
	};
	'customModules.updateCustomModule': {
		/** API name of the custom module (e.g., <code>cm_debtor</code>). */
		module_api_name: string;
		organization_id: string;
		/** Display name of the custom module. <code>Max-length [25]</code> */
		module_name: string;
		/** Plural form of the module name. <code>Max-length [30]</code> */
		plural_name: string;
		/** ID of the parent module, if this is a sub-module. */
		parent_module_id?: string;
		/** Label for the record name field. <code>Max-length [30]</code> */
		record_name?: string;
		/** Description of the custom module. <code>Max-length [150]</code> */
		description?: string;
		/** Sharing type for the module. Allowed Values: <code>private</code>, <code>read_only</code>, <code>read_write</code> and <code>public</code>. */
		shared_type?: string;
		/** Whether reporting tags are supported for this module. */
		is_reporting_tags_supported?: boolean;
		/** Whether records in this module can be edited. */
		can_edit_module?: boolean;
		/** Whether bulk update is supported. */
		can_bulk_update_module?: boolean;
		/** Whether sending mail is supported from this module. */
		can_send_mail?: boolean;
		/** Whether bulk mail sending is supported. */
		can_bulk_send_mail?: boolean;
		/** Whether document attachment is supported. */
		can_attach_documents?: boolean;
		/** Whether PDF view is available. */
		can_show_pdf_view?: boolean;
		/** Whether PDF print is allowed. */
		can_allow_pdf_print?: boolean;
		/** Whether cloning records is allowed. */
		allow_forclone?: boolean;
		/** Whether record locking is supported. */
		can_lock_record?: boolean;
		/** Whether widgets can be used in this module. */
		can_use_widget_for_custommodule?: boolean;
		/** Whether to show the module in the left-hand side navigation. */
		can_show_custommodule_lhs?: boolean;
		/** Where to show the custom module. Each item has a <code>show_in</code> value. */
		show_custommodule_in?: Array<{
			/** Allowed Values: <code>settings</code>, <code>webui</code>, <code>extension</code> and <code>lhs</code>. */
			show_in?: string;
		}>;
		/** Role-based permissions for the module. */
		module_permission?: Array<{
			/** ID of the role. */
			role_id?: string;
			/** Permission to create records. */
			can_create?: boolean;
			/** Permission to edit records. */
			can_edit?: boolean;
			/** Permission to view records. */
			can_view?: boolean;
			/** Permission to delete records. */
			can_delete?: boolean;
			/** Permission to approve records. */
			can_approve?: boolean;
			/** Full access permission. */
			full_access?: boolean;
		}>;
		/** Visibility settings for the module in different contexts. */
		module_visibility?: Array<{
			/** Context type. */
			type?: string;
			/** Whether the module is hidden in this context. */
			is_hidden?: boolean;
		}>;
		/** API name of the default custom view for this module. */
		default_customview_api_name?: string;
	};
	'customModules.updateCustomModuleRecord': {
		/** Module Name */
		module_name: string;
		/** Custom Module ID */
		module_id: string;
		organization_id: string;
		record_name: ZohoBillingCustomModulesRecordNameInput;
		cf_debt_amount?: ZohoBillingCustomModulesCfDebtAmountInput;
	};
	'customModules.updateMultipleCustomModuleRecords': {
		/** Module Name */
		module_name: string;
		organization_id: string;
		cf_debt_amount?: ZohoBillingCustomModulesCfDebtAmountInput;
		module_record_id?: ZohoBillingCustomModulesModuleRecordIdsInput;
		/** Name of the record */
		record_name: string;
	};
	'customers.create': {
		organization_id: string;
		display_name: ZohoBillingCustomersDisplayNameInput;
		salutation?: ZohoBillingCustomersSalutationInput;
		first_name?: ZohoBillingCustomersFirstNameInput;
		last_name?: ZohoBillingCustomersLastNameInput;
		email: ZohoBillingCustomersEmailInput;
		tags?: ZohoBillingCustomersTagsInput;
		company_name?: ZohoBillingCustomersCompanyNameInput;
		phone?: ZohoBillingCustomersPhoneInput;
		mobile?: ZohoBillingCustomersMobileInput;
		department?: ZohoBillingCustomersDepartmentInput;
		designation?: ZohoBillingCustomersDesignationInput;
		website?: ZohoBillingCustomersWebsiteInput;
		billing_address?: ZohoBillingCustomersBillingAddressInput;
		shipping_address?: ZohoBillingCustomersShippingAddressInput;
		payment_terms?: ZohoBillingCustomersPaymentTermsInput;
		payment_terms_label?: ZohoBillingCustomersPaymentTermsLabelInput;
		currency_code?: ZohoBillingCustomersCurrencyCodeInput;
		ach_supported?: ZohoBillingCustomersAchSupportedInput;
		twitter?: ZohoBillingCustomersTwitterInput;
		facebook?: ZohoBillingCustomersFacebookInput;
		skype?: ZohoBillingCustomersSkypeInput;
		notes?: ZohoBillingCustomersNotesInput;
		is_portal_enabled?: ZohoBillingCustomersIsPortalEnabledInput;
		gst_no?: ZohoBillingCustomersGstNoInput;
		gst_treatment?: ZohoBillingCustomersGstTreatmentInput;
		place_of_contact?: ZohoBillingCustomersPlaceOfContactInput;
		vat_treatment?: ZohoBillingCustomersVatTreatmentInput;
		tax_reg_no?: ZohoBillingCustomersTaxRegNoInput;
		tds_tax_id?: ZohoBillingCustomersTdsTaxIdInput;
		tax_treatment?: ZohoBillingCustomersTaxTreatmentInput;
		tax_regime?: ZohoBillingCustomersTaxRegimeInput;
		is_tds_registered?: ZohoBillingCustomersIsTdsRegisteredInput;
		vat_reg_no?: ZohoBillingCustomersVatRegNoInput;
		is_taxable?: ZohoBillingCustomersIsTaxableInput;
		tax_id?: ZohoBillingCustomersTaxIdInput;
		/** Unique ID of the tax authority. Tax authority depends on the location of the customer. For example, if the customer is located in NY, then the tax authority is NY tax authority. */
		tax_authority_id?: string;
		tax_authority_name?: ZohoBillingCustomersTaxAuthorityNameInput;
		tax_exemption_id?: ZohoBillingCustomersTaxExemptionIdInput;
		tax_exemption_code?: ZohoBillingCustomersTaxExemptionCodeInput;
		/** Default templates associated with the customer. */
		default_templates?: {
			invoice_template_id?: ZohoBillingCustomersInvoiceTemplateIdInput;
			creditnote_template_id?: ZohoBillingCustomersCreditnoteTemplateIdInput;
		};
		/** Additional fields for customers. */
		custom_fields?: Array<{
			label?: ZohoBillingCustomersLabelInput;
			value?: ZohoBillingCustomersValueInput;
		}>;
	};
	'customers.delete': {
		/** The ID of the customer. This must be a valid customer ID from your organization; obtain it using the Customers API (GET /customers) or the Create Customer response. Note: This value is a set of numeric characters. */
		customer_id: string;
		organization_id: string;
	};
	'customers.get': {
		/** The ID of the customer. This must be a valid customer ID from your organization; obtain it using the Customers API (GET /customers) or the Create Customer response. Note: This value is a set of numeric characters. */
		customer_id: string;
		organization_id: string;
	};
	'customers.getByReference': {
		/** Unique identifier of the customer reference. The reference can be a CRM Contact ID (for contacts-only sync) or a CRM Account ID (for accounts-only or accounts-with-contacts sync). */
		reference_id: string;
		organization_id: string;
		/** Possible values are <code> zcrm_account_id </code> and <code>zcrm_contact_id</code>. */
		reference_id_type: 'zcrm_account_id' | 'zcrm_contact_id';
	};
	'customers.list': {
		organization_id: string;
		/** Filter customers by status. Allowed values: <code>Status.All</code>,<code>Status.Active</code>,<code>Status.Inactive</code>,<code>Status.Gapps</code>, <code>Status.Crm</code>, <code>Status.NonSubscribers</code>, <code>Status.PortalEnabled</code>, <code>Status.PortalDisabled</code>. */
		filter_by?: string;
		/** Search customers by display name. Max-length [100] Variants: <code>display_name_startswith</code>, <code>display_name_contains</code>, <code>display_name_in</code> and <code>display_name_not_in</code>. */
		display_name?: string;
		/** Search customers by company name. Max-length [100] Variants: <code>company_name_startswith</code>, <code>company_name_contains</code>, <code>company_name_in</code> and <code>company_name_not_in</code>. */
		company_name?: string;
		/** Search customers by first name of the primary contact person. Max-length [100] Variants: <code>first_name_startswith</code>, <code>first_name_contains</code>, <code>first_name_in</code> and <code>first_name_not_in</code>. */
		first_name?: string;
		/** Search customers by last name of the primary contact person. Max-length [100] Variants: <code>last_name_startswith</code>, <code>last_name_contains</code>, <code>last_name_in</code> and <code>last_name_not_in</code>. */
		last_name?: string;
		/** Search customers by any of the address fields. Max-length [100] Variants: <code>address_startswith</code> and <code>address_contains</code>. */
		address?: string;
		/** Search customers by email of the primary contact person. Max-length [100] Variants: <code>email_startswith</code> and <code>email_contains</code>. */
		email?: string;
		/** Search customers by phone number of the primary contact person. Max-length [100] Variants: <code>phone_startswith</code> and <code>phone_contains</code>. */
		phone?: string;
		/** Sort customers. Allowed Values: <code>customer_id</code>, <code>company_name</code>, <code>email</code>, <code>created_time</code>, <code>first_name</code>, <code>display_name</code>, <code>customer_name</code> and <code>updated_time</code>. */
		sort_column?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'customers.listTransactions': {
		organization_id: string;
		/** Filter transactions by type. */
		filter_by?:
			| 'TransactionType.All'
			| 'TransactionType.INVOICE'
			| 'TransactionType.PAYMENT'
			| 'TransactionType.CREDIT'
			| 'TransactionType.REFUND';
		/** To list Transactions of a particular customer use the parameter <code>customer_id</code>. */
		customer_id?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'customers.markAsActive': {
		/** The ID of the customer. This must be a valid customer ID from your organization; obtain it using the Customers API (GET /customers) or the Create Customer response. Note: This value is a set of numeric characters. */
		customer_id: string;
		organization_id: string;
	};
	'customers.markAsInactive': {
		/** The ID of the customer. This must be a valid customer ID from your organization; obtain it using the Customers API (GET /customers) or the Create Customer response. Note: This value is a set of numeric characters. */
		customer_id: string;
		organization_id: string;
	};
	'customers.update': {
		/** The ID of the customer. This must be a valid customer ID from your organization; obtain it using the Customers API (GET /customers) or the Create Customer response. Note: This value is a set of numeric characters. */
		customer_id: string;
		organization_id: string;
		display_name: ZohoBillingCustomersDisplayNameInput;
		salutation?: ZohoBillingCustomersSalutationInput;
		first_name?: ZohoBillingCustomersFirstNameInput;
		last_name?: ZohoBillingCustomersLastNameInput;
		email: ZohoBillingCustomersEmailInput;
		tags?: ZohoBillingCustomersTagsInput;
		company_name?: ZohoBillingCustomersCompanyNameInput;
		phone?: ZohoBillingCustomersPhoneInput;
		mobile?: ZohoBillingCustomersMobileInput;
		billing_address?: ZohoBillingCustomersBillingAddressInput;
		shipping_address?: ZohoBillingCustomersShippingAddressInput;
		fax?: ZohoBillingCustomersFaxInput;
		currency_code?: ZohoBillingCustomersCurrencyCodeInput;
		twitter?: ZohoBillingCustomersTwitterInput;
		facebook?: ZohoBillingCustomersFacebookInput;
		skype?: ZohoBillingCustomersSkypeInput;
		is_portal_enabled?: ZohoBillingCustomersIsPortalEnabledInput;
		gst_no?: ZohoBillingCustomersGstNoInput;
		gst_treatment?: ZohoBillingCustomersGstTreatmentInput;
		place_of_contact?: ZohoBillingCustomersPlaceOfContactInput;
		vat_treatment?: ZohoBillingCustomersVatTreatmentInput;
		vat_reg_no?: ZohoBillingCustomersVatRegNoInput;
		is_taxable?: ZohoBillingCustomersIsTaxableInput;
		tax_id?: ZohoBillingCustomersTaxIdInput;
		tax_authority_id?: ZohoBillingCustomersTaxAuthorityIdInput;
		tax_authority_name?: ZohoBillingCustomersTaxAuthorityNameInput;
		tax_exemption_id?: ZohoBillingCustomersTaxExemptionIdInput;
		tax_exemption_code?: ZohoBillingCustomersTaxExemptionCodeInput;
		/** Default templates associated with the customer. */
		default_templates?: {
			invoice_template_id?: ZohoBillingCustomersInvoiceTemplateIdInput;
			creditnote_template_id?: ZohoBillingCustomersCreditnoteTemplateIdInput;
		};
		tax_reg_no?: ZohoBillingCustomersTaxRegNoInput;
		tds_tax_id?: ZohoBillingCustomersTdsTaxIdInput;
		tax_treatment?: ZohoBillingCustomersTaxTreatmentInput;
		tax_regime?: ZohoBillingCustomersTaxRegimeInput;
		is_tds_registered?: ZohoBillingCustomersIsTdsRegisteredInput;
		/** Additional fields for customers. */
		custom_fields?: Array<{
			index?: ZohoBillingCustomersIndexInput;
			value?: ZohoBillingCustomersValueInput;
			label?: ZohoBillingCustomersLabelInput;
			data_type?: ZohoBillingCustomersDataTypeInput;
		}>;
	};
	'events.get': {
		/** Unique identifier of the event. */
		event_id: string;
		organization_id: string;
	};
	'events.list': {
		organization_id: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'expenses.create': {
		organization_id: string;
		/** Expense receipt file to attach. Allowed Extensions: <code>gif</code>, <code>png</code>, <code>jpeg</code>, <code>jpg</code>, <code>bmp</code> and <code>pdf</code>. It should be sent in multipart/formdata. */
		receipt?: FileInput;
		account_id: ZohoBillingExpensesAccountIdInput;
		date?: ZohoBillingExpensesDateInput;
		amount: ZohoBillingExpensesAmountInput;
		tax_id?: ZohoBillingExpensesTaxIdInput;
		is_inclusive_tax?: ZohoBillingExpensesIsInclusiveTaxInput;
		source_of_supply?: ZohoBillingExpensesSourceOfSupplyInput;
		destination_of_supply?: ZohoBillingExpensesDestinationOfSupplyInput;
		hsn_or_sac?: ZohoBillingExpensesHsnOrSacInput;
		gst_no?: ZohoBillingExpensesGstNoInput;
		reverse_charge_tax_id?: ZohoBillingExpensesReverseChargeTaxIdInput;
		custom_fields?: ZohoBillingExpensesCustomFieldsInput;
		line_items?: ZohoBillingExpensesLineItemsInput;
		taxes?: ZohoBillingExpensesTaxesInput;
		is_billable?: ZohoBillingExpensesIsBillableInput;
		reference_number?: ZohoBillingExpensesReferenceNumberInput;
		description?: ZohoBillingExpensesDescriptionInput;
		customer_id?: ZohoBillingExpensesCustomerIdInput;
		currency_id?: ZohoBillingExpensesCurrencyIdInput;
		exchange_rate?: ZohoBillingExpensesExchangeRateInput;
		project_id?: ZohoBillingExpensesProjectIdInput;
		mileage_type?: ZohoBillingExpensesMileageTypeInput;
		vat_treatment?: ZohoBillingExpensesVatTreatmentInput;
		product_type?: ZohoBillingExpensesProductTypeInput;
		acquisition_vat_id?: ZohoBillingExpensesAcquisitionVatIdInput;
		reverse_charge_vat_id?: ZohoBillingExpensesReverseChargeVatIdInput;
		start_reading?: ZohoBillingExpensesStartReadingInput;
		end_reading?: ZohoBillingExpensesEndReadingInput;
		distance?: ZohoBillingExpensesDistanceInput;
		mileage_unit?: ZohoBillingExpensesMileageUnitInput;
		mileage_rate?: ZohoBillingExpensesMileageRateInput;
		employee_id?: ZohoBillingExpensesEmployeeIdInput;
		vehicle_type?: ZohoBillingExpensesVehicleTypeInput;
		can_reclaim_vat_on_mileage?: ZohoBillingExpensesCanReclaimVatOnMileageInput;
		fuel_type?: ZohoBillingExpensesFuelTypeInput;
		engine_capacity_range?: ZohoBillingExpensesEngineCapacityRangeInput;
	};
	'expenses.delete': {
		/** Unique identifier of the expense. */
		expense_id: string;
		organization_id: string;
	};
	'expenses.get': {
		/** Unique identifier of the expense. */
		expense_id: string;
		organization_id: string;
	};
	'expenses.list': {
		organization_id: string;
		/** Search expenses by description.Variants <code>description_startswith</code> and <code>description_contains</code>. <code>Maximum length [100]</code> */
		description?: string;
		/** Search expenses by reference number. Variants <code>reference_number_startswith</code> and <code>reference_number_contains</code>. <code>Maximum length [100]</code> */
		reference_number?: string;
		/** Search expenses by expense date. Variants <code>date_start</code>, <code>date_end</code>, <code>date_before</code> and <code>date_after</code>. <code>Date Format [yyyy-mm-dd]</code> */
		date?: string;
		/** Search expenses by expense status. Allowed Values <code>unbilled</code>, <code>invoiced</code>, <code>reimbursed</code>, <code>non-billable</code> and <code>billable</code> */
		status?: string;
		/** Search expenses by amount. Variants: <code>amount_less_than</code>, <code>amount_less_equals</code>, <code>amount_greater_than</code> and <code>amount_greater_than</code> */
		amount?: number;
		/** Search expenses by expense account name. Variants <code>account_name_startswith</code> and <code>account_name_contains</code>. <code>Maximum length [100]</code> */
		account_name?: string;
		/** Search expenses by customer name. Variants: <code>customer_name_startswith</code> and <code>customer_name_contains</code>. <code>Maximum length [100]</code> */
		customer_name?: string;
		/** Search expenses by customer ID. */
		customer_id?: string;
		/** Search expenses by recurring expense ID. */
		recurring_expense_id?: string;
		/** Search expenses by specific project ID. Accepts the unique identifier for a project to retrieve all expenses associated with that particular project. */
		project_id?: string;
		/** Search expenses by account name or description or <code>customer name</code> or <code>vendor name</code>. <code>Maximum length [100]</code> */
		search_text?: string;
		/** Sort expenses.Allowed Values <code>date</code>, <code>account_name</code>, <code>total</code>, <code>bcy_total</code>, <code>reference_number</code>, <code>customer_name</code> and <code>created_time</code> */
		sort_column?: string;
		/** Filter expenses by expense status. Allowed Values <code>Status.All</code>, <code>Status.Billable</code>, <code>Status.Nonbillable</code>, <code>Status.Reimbursed</code>, <code>Status.Invoiced</code> and <code>Status.Unbilled</code> */
		filter_by?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'expenses.update': {
		/** Unique identifier of the expense. */
		expense_id: string;
		organization_id: string;
		/** Expense receipt file to attach. Allowed Extensions: <code>gif</code>, <code>png</code>, <code>jpeg</code>, <code>jpg</code>, <code>bmp</code> and <code>pdf</code>. It should be sent in multipart/formdata. */
		receipt?: FileInput;
		/** A historic receipt */
		delete_receipt?: boolean;
		account_id: ZohoBillingExpensesAccountIdInput;
		date?: ZohoBillingExpensesDateInput;
		/** Total expense value */
		amount: number;
		tax_id?: ZohoBillingExpensesTaxIdInput;
		source_of_supply?: ZohoBillingExpensesSourceOfSupplyInput;
		destination_of_supply?: ZohoBillingExpensesDestinationOfSupplyInput;
		hsn_or_sac?: ZohoBillingExpensesHsnOrSacInput;
		gst_no?: ZohoBillingExpensesGstNoInput;
		reverse_charge_tax_id?: ZohoBillingExpensesReverseChargeTaxIdInput;
		line_items?: ZohoBillingExpensesLineItemsInput;
		taxes?: ZohoBillingExpensesTaxesInput;
		is_inclusive_tax?: ZohoBillingExpensesIsInclusiveTaxInput;
		is_billable?: ZohoBillingExpensesIsBillableInput;
		reference_number?: ZohoBillingExpensesReferenceNumberInput;
		description?: ZohoBillingExpensesDescriptionInput;
		custom_fields?: ZohoBillingExpensesCustomFieldsInput;
		customer_id?: ZohoBillingExpensesCustomerIdInput;
		currency_id?: ZohoBillingExpensesCurrencyIdInput;
		exchange_rate?: ZohoBillingExpensesExchangeRateInput;
		project_id?: ZohoBillingExpensesProjectIdInput;
		mileage_type?: ZohoBillingExpensesMileageTypeInput;
		vat_treatment?: ZohoBillingExpensesVatTreatmentInput;
		product_type?: ZohoBillingExpensesProductTypeInput;
		acquisition_vat_id?: ZohoBillingExpensesAcquisitionVatIdInput;
		reverse_charge_vat_id?: ZohoBillingExpensesReverseChargeVatIdInput;
		start_reading?: ZohoBillingExpensesStartReadingInput;
		end_reading?: ZohoBillingExpensesEndReadingInput;
		distance?: ZohoBillingExpensesDistanceInput;
		mileage_unit?: ZohoBillingExpensesMileageUnitInput;
		mileage_rate?: ZohoBillingExpensesMileageRateInput;
		employee_id?: ZohoBillingExpensesEmployeeIdInput;
		vehicle_type?: ZohoBillingExpensesVehicleTypeInput;
		can_reclaim_vat_on_mileage?: ZohoBillingExpensesCanReclaimVatOnMileageInput;
		fuel_type?: ZohoBillingExpensesFuelTypeInput;
		engine_capacity_range?: ZohoBillingExpensesEngineCapacityRangeInput;
	};
	'hostedPages.createHostedPageInvoicePayment': {
		organization_id: string;
		invoice_id: ZohoBillingHostedPagesInvoiceIdInput;
		redirect_url?: ZohoBillingHostedPagesRedirectUrlInput;
		/** Hostedpage Template ID for the Subscriptions */
		hostedpage_settings_id?: string;
		payment_gateways?: ZohoBillingHostedPagesPaymentGatewaysInput;
	};
	'hostedPages.createHostedPageSubscription': {
		organization_id: string;
		/** Customer ID of the customer for whom a subscription needs to be created. */
		customer_id: string;
		/** A Pricebook that has currency same as that of the customer */
		pricebook_id?: string;
		/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
		customer: {
			display_name: ZohoBillingHostedPagesDisplayNameInput;
			salutation?: ZohoBillingHostedPagesSalutationInput;
			first_name?: ZohoBillingHostedPagesFirstNameInput;
			last_name?: ZohoBillingHostedPagesLastNameInput;
			email: ZohoBillingHostedPagesEmailInput;
			company_name?: ZohoBillingHostedPagesCompanyNameInput;
			billing_address?: ZohoBillingHostedPagesBillingAddressInput;
			shipping_address?: ZohoBillingHostedPagesShippingAddressInput;
			/** A Pricebook that has currency same as that of the customer */
			pricebook_id?: string;
			payment_terms?: ZohoBillingHostedPagesPaymentTermsInput;
			payment_terms_label?: ZohoBillingHostedPagesPaymentTermsLabelInput;
			exchange_rate?: ZohoBillingHostedPagesExchangeRateInput;
			currency_code?: ZohoBillingHostedPagesCurrencyCodeInput;
			vat_treatment?: ZohoBillingHostedPagesVatTreatmentInput;
			vat_reg_no?: ZohoBillingHostedPagesVatRegNoInput;
			country_code?: ZohoBillingHostedPagesCountryCodeInput;
			is_taxable?: ZohoBillingHostedPagesIsTaxableInput;
			tax_id?: ZohoBillingHostedPagesTaxIdInput;
			tax_authority_id?: ZohoBillingHostedPagesTaxAuthorityIdInput;
			tax_authority_name?: ZohoBillingHostedPagesTaxAuthorityNameInput;
			tax_exemption_id?: ZohoBillingHostedPagesTaxExemptionIdInput;
			tax_exemption_code?: ZohoBillingHostedPagesTaxExemptionCodeInput;
			/** Default templates associated with the customer. */
			default_templates?: {
				invoice_template_id?: ZohoBillingHostedPagesInvoiceTemplateIdInput;
				creditnote_template_id?: ZohoBillingHostedPagesCreditnoteTemplateIdInput;
			};
			place_of_contact?: ZohoBillingHostedPagesPlaceOfContactInput;
			gst_no?: ZohoBillingHostedPagesGstNoInput;
			gst_treatment?: ZohoBillingHostedPagesGstTreatmentInput;
		};
		/** List of contact person objects. Each object contains <code>contactperson_id</code> and <code>email</code>. */
		contactpersons?: Array<{
			contactperson_id: ZohoBillingHostedPagesContactpersonIdInput;
		}>;
		/** Plan object for which the subscription is to be created/updated. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>exclude_setup_fee</code>, <code>quantity</code>, <code>exclude_setup_fee</code>, <code>exclude_trial</code>, <code>billing_cycles</code> and… */
		plan: {
			plan_code: ZohoBillingHostedPagesPlanCodeInput;
			plan_description?: ZohoBillingHostedPagesPlanDescriptionInput;
			price?: ZohoBillingHostedPagesPriceInput;
			setup_fee?: ZohoBillingHostedPagesSetupFeeInput;
			setup_fee_tax_id?: ZohoBillingHostedPagesSetupFeeTaxIdInput;
			quantity?: ZohoBillingHostedPagesQuantityInput;
			tags?: ZohoBillingHostedPagesTagsInput;
			item_custom_fields?: ZohoBillingHostedPagesItemCustomFieldsInput;
			/** Unique ID of Tax or Tax Group that must be associated with the plan. <code>tax_id</code> must be empty for applying tax Exemption. */
			tax_id?: string;
			tax_exemption_id?: ZohoBillingHostedPagesTaxExemptionIdInput;
			tax_exemption_code?: ZohoBillingHostedPagesTaxExemptionCodeInput;
			setup_fee_tax_exemption_id?: ZohoBillingHostedPagesSetupFeeTaxExemptionIdInput;
			setup_fee_tax_exemption_code?: ZohoBillingHostedPagesSetupFeeTaxExemptionCodeInput;
			exclude_trial?: ZohoBillingHostedPagesExcludeTrialInput;
			exclude_setup_fee?: ZohoBillingHostedPagesExcludeSetupFeeInput;
			billing_cycles?: ZohoBillingHostedPagesBillingCyclesInput;
			trial_days?: ZohoBillingHostedPagesTrialDaysInput;
		};
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code: ZohoBillingHostedPagesAddonCodeInput;
			addon_description?: ZohoBillingHostedPagesAddonDescriptionInput;
			price?: ZohoBillingHostedPagesPriceInput;
			/** Required quantity of the chosen addon. */
			quantity?: number;
			tags?: ZohoBillingHostedPagesTagsInput;
			item_custom_fields?: ZohoBillingHostedPagesItemCustomFieldsInput;
			/** Unique ID of Tax or Tax Group that must be associated with the addon. <code>tax_id</code> must be empty for applying tax Exemption. */
			tax_id?: string;
			tax_exemption_id?: ZohoBillingHostedPagesTaxExemptionIdInput;
			tax_exemption_code?: ZohoBillingHostedPagesTaxExemptionCodeInput;
		}>;
		reference_id?: ZohoBillingHostedPagesReferenceIdInput;
		starts_at?: ZohoBillingHostedPagesStartsAtInput;
		/** Additional fields for the Hosted pages. */
		custom_fields?: Array<{
			label?: ZohoBillingHostedPagesLabelInput;
			value?: ZohoBillingHostedPagesValueInput;
		}>;
		coupon_code?: ZohoBillingHostedPagesCouponCodeInput;
		redirect_url?: ZohoBillingHostedPagesRedirectUrlInput;
		salesperson_name?: ZohoBillingHostedPagesSalespersonNameInput;
		template_id?: ZohoBillingHostedPagesTemplateIdInput;
		can_charge_setup_fee_immediately?: ZohoBillingHostedPagesCanChargeSetupFeeImmediatelyInput;
		exchange_rate?: ZohoBillingHostedPagesExchangeRateInput;
		place_of_supply?: ZohoBillingHostedPagesPlaceOfSupplyInput;
		gst_treatment?: ZohoBillingHostedPagesGstTreatmentInput;
		gst_no?: ZohoBillingHostedPagesGstNoInput;
		cfdi_usage?: ZohoBillingHostedPagesCfdiUsageInput;
		payment_gateways?: ZohoBillingHostedPagesPaymentGatewaysInput;
		billing_address_id?: ZohoBillingHostedPagesBillingAddressIdInput;
		shipping_address_id?: ZohoBillingHostedPagesShippingAddressIdInput;
		branch_id?: ZohoBillingHostedPagesBranchIdInput;
	};
	'hostedPages.createHostedPageToAddPaymentMethod': {
		organization_id: string;
		/** Customer ID of the customer for whom a subscription needs to be created */
		customer_id: string;
		redirect_url?: ZohoBillingHostedPagesRedirectUrlInput;
		payment_gateways?: ZohoBillingHostedPagesPaymentGatewaysInput;
	};
	'hostedPages.createHostedPageToBuyOneTimeAddon': {
		organization_id: string;
		subscription_id: ZohoBillingHostedPagesSubscriptionIdInput;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons: Array<{
			addon_code: ZohoBillingHostedPagesAddonCodeInput;
			quantity?: ZohoBillingHostedPagesQuantityInput;
			tags?: ZohoBillingHostedPagesTagsInput;
			item_custom_fields?: ZohoBillingHostedPagesItemCustomFieldsInput;
			price?: ZohoBillingHostedPagesPriceInput;
			/** Unique ID of Tax or Tax Group that must be associated with the addon. <code>tax_id</code> must be empty for applying tax Exemption. */
			tax_id?: string;
			tax_exemption_id?: ZohoBillingHostedPagesTaxExemptionIdInput;
			tax_exemption_code?: ZohoBillingHostedPagesTaxExemptionCodeInput;
			product_type?: ZohoBillingHostedPagesProductTypeInput;
		}>;
		redirect_url?: ZohoBillingHostedPagesRedirectUrlInput;
		/** The coupon code of the coupon which is to be applied to the one-time addon. */
		coupon_code?: string;
		cfdi_usage?: ZohoBillingHostedPagesCfdiUsageInput;
		exchange_rate?: ZohoBillingHostedPagesExchangeRateInput;
		payment_gateways?: ZohoBillingHostedPagesPaymentGatewaysInput;
	};
	'hostedPages.createHostedPageToUpdateCard': {
		organization_id: string;
		subscription_id: ZohoBillingHostedPagesSubscriptionIdInput;
		redirect_url?: ZohoBillingHostedPagesRedirectUrlInput;
		payment_gateways?: ZohoBillingHostedPagesPaymentGatewaysInput;
	};
	'hostedPages.createHostedPageToUpdatePaymentMethod': {
		organization_id: string;
		card_id: ZohoBillingHostedPagesCardIdEditInput;
		account_id: ZohoBillingHostedPagesAccountIdEditInput;
		paypal_id: ZohoBillingHostedPagesPaypalIdEditInput;
	};
	'hostedPages.createHostedPageToUpdateSubscription': {
		organization_id: string;
		subscription_id: ZohoBillingHostedPagesSubscriptionIdInput;
		/** Plan object for which the subscription is to be created/updated. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>exclude_setup_fee</code>, <code>quantity</code>, <code>exclude_setup_fee</code>, <code>exclude_trial</code>, <code>billing_cycles</code> and… */
		plan: {
			plan_code: ZohoBillingHostedPagesPlanCodeInput;
			plan_description?: ZohoBillingHostedPagesPlanDescriptionInput;
			price?: ZohoBillingHostedPagesPriceInput;
			setup_fee?: ZohoBillingHostedPagesSetupFeeInput;
			quantity?: ZohoBillingHostedPagesQuantityInput;
			tags?: ZohoBillingHostedPagesTagsInput;
			item_custom_fields?: ZohoBillingHostedPagesItemCustomFieldsInput;
			/** Unique ID of Tax or Tax Group that must be associated with the plan. <code>tax_id</code> must be empty for applying tax Exemption. */
			tax_id?: string;
			tax_exemption_id?: ZohoBillingHostedPagesTaxExemptionIdInput;
			tax_exemption_code?: ZohoBillingHostedPagesTaxExemptionCodeInput;
			setup_fee_tax_exemption_id?: ZohoBillingHostedPagesSetupFeeTaxExemptionIdInput;
			setup_fee_tax_exemption_code?: ZohoBillingHostedPagesSetupFeeTaxExemptionCodeInput;
			exclude_trial?: ZohoBillingHostedPagesExcludeTrialInput;
			exclude_setup_fee?: ZohoBillingHostedPagesExcludeSetupFeeInput;
			billing_cycles?: ZohoBillingHostedPagesBillingCyclesInput;
			trial_days?: ZohoBillingHostedPagesTrialDaysInput;
		};
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code: ZohoBillingHostedPagesAddonCodeInput;
			addon_description?: ZohoBillingHostedPagesAddonDescriptionInput;
			price?: ZohoBillingHostedPagesPriceInput;
			/** Required quantity of the chosen addon. */
			quantity?: number;
			tags?: ZohoBillingHostedPagesTagsInput;
			item_custom_fields?: ZohoBillingHostedPagesItemCustomFieldsInput;
			/** Unique ID of Tax or Tax Group that must be associated with the addon. <code>tax_id</code> must be empty for applying tax Exemption. */
			tax_id?: string;
			tax_exemption_id?: ZohoBillingHostedPagesTaxExemptionIdInput;
			tax_exemption_code?: ZohoBillingHostedPagesTaxExemptionCodeInput;
		}>;
		reference_id?: ZohoBillingHostedPagesReferenceIdInput;
		/** Additional fields for the Hosted pages. */
		custom_fields?: Array<{
			label?: ZohoBillingHostedPagesLabelInput;
			value?: ZohoBillingHostedPagesValueInput;
		}>;
		coupon_code?: ZohoBillingHostedPagesCouponCodeInput;
		salesperson_name?: ZohoBillingHostedPagesSalespersonNameInput;
		can_charge_setup_fee_immediately?: ZohoBillingHostedPagesCanChargeSetupFeeImmediatelyInput;
		gst_treatment?: ZohoBillingHostedPagesGstTreatmentInput;
		gst_no?: ZohoBillingHostedPagesGstNoInput;
		cfdi_usage?: ZohoBillingHostedPagesCfdiUsageInput;
		payment_gateways?: ZohoBillingHostedPagesPaymentGatewaysInput;
		exchange_rate?: ZohoBillingHostedPagesExchangeRateInput;
		place_of_supply?: ZohoBillingHostedPagesPlaceOfSupplyInput;
		billing_address_id?: ZohoBillingHostedPagesBillingAddressIdInput;
		shipping_address_id?: ZohoBillingHostedPagesShippingAddressIdInput;
		branch_id?: ZohoBillingHostedPagesBranchIdInput;
		template_id?: ZohoBillingHostedPagesTemplateIdInput;
		redirect_url?: ZohoBillingHostedPagesRedirectUrlInput;
	};
	'hostedPages.getHostedPage': {
		/** Unique identifier of the hosted page. */
		hostedpage_id: string;
		organization_id: string;
	};
	'hostedPages.listHostedPages': {
		organization_id: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'integration.importCustomerUsingCrmAccountId': {
		/** Unique identifier of the Zoho CRM account. */
		crm_account_id: string;
		organization_id: string;
	};
	'integration.importCustomerUsingCrmContactId': {
		/** Unique identifier of the Zoho CRM contact. */
		crm_contact_id: string;
		organization_id: string;
	};
	'invoices.addAttachmentTo': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
		/** True to send the attachment with the invoice when emailed. */
		can_send_in_mail?: boolean;
		/** The file to be attached.Allowed Extensions: <code>gif</code>, <code>png</code>, <code>jpeg</code>, <code>jpg</code>, <code>bmp</code> and <code>pdf</code> */
		attachment?: FileInput;
	};
	'invoices.addUsageChargesTo': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
		/** The list of items which are all included in the invoice. Each item object will have <code>item_id</code>, <code>name</code>, <code>code</code>, <code>price</code>, <code>quantity</code> and <code>item_total</code>. description: Small description about the Invoice item. example: "Charges for this… */
		invoice_items?: Array<{
			/** Addon code of the addon. */
			code?: string;
			/** Product ID of the product to which the addon is associated with. */
			product_id?: string;
			/** Name for the item. */
			name?: string;
			/** Description for the item. */
			description?: string;
			/** Price of the item. */
			price?: number;
			/** Required quantity of the chosen item. */
			quantity?: number;
			/** Unique ID of Tax or Tax Group that must be associated with the item. */
			tax_id?: string;
			/** Unique Tax Exemption ID if you dont want to associate a tax to the plan. */
			tax_exemption_id?: string;
		}>;
	};
	'invoices.applyCreditsTo': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
		/** List of creditnotes applied to the object. */
		apply_creditnotes: Array<{
			creditnote_id: ZohoBillingInvoicesCreditnoteIdInput;
			/** Credit amount to be applied to the invoice. */
			amount_applied: number;
		}>;
	};
	'invoices.cancelWriteOff': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
	};
	'invoices.collectPayment': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
		account_id?: ZohoBillingInvoicesAccountIdInput;
		card_id?: ZohoBillingInvoicesCardIdInput;
	};
	'invoices.convertToOpen': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
	};
	'invoices.create': {
		organization_id: string;
		/** Send the invoice to the contact person(s) associated with the invoice. Allowed values <code>true</code> and <code>false</code>. */
		send?: boolean;
		/** Ignore auto invoice number generation for this invoice. This mandates the invoice number. Allowed values <code>true</code> and <code>false</code> */
		ignore_auto_number_generation?: boolean;
		customer_id: ZohoBillingInvoicesCustomerIdInput;
		currency_id?: ZohoBillingInvoicesCurrencyIdInput;
		contactpersons?: ZohoBillingInvoicesContactPersonsInput;
		invoice_number?: ZohoBillingInvoicesInvoiceNumberInput;
		reference_number?: ZohoBillingInvoicesReferenceNumberInput;
		place_of_supply?: ZohoBillingInvoicesPlaceOfSupplyInput;
		vat_treatment?: ZohoBillingInvoicesVatTreatmentInput;
		gst_treatment?: ZohoBillingInvoicesGstTreatmentInput;
		tax_treatment?: ZohoBillingInvoicesTaxTreatmentInput;
		cfdi_usage?: ZohoBillingInvoicesCfdiUsageInput;
		gst_no?: ZohoBillingInvoicesGstNoInput;
		shipping_gst_no?: ZohoBillingInvoicesShippingGstNoInput;
		shipping_trader_name?: ZohoBillingInvoicesShippingTraderNameInput;
		shipping_legal_name?: ZohoBillingInvoicesShippingLegalNameInput;
		shipping_address?: ZohoBillingInvoicesShippingAddressInput;
		template_id?: ZohoBillingInvoicesTemplateIdInput;
		date: ZohoBillingInvoicesDateInput;
		payment_terms?: ZohoBillingInvoicesPaymentTermsInput;
		payment_terms_label?: ZohoBillingInvoicesPaymentTermsLabelInput;
		due_date?: ZohoBillingInvoicesDueDateInput;
		discount?: ZohoBillingInvoicesDiscountInput;
		is_discount_before_tax?: ZohoBillingInvoicesIsDiscountBeforeTaxInput;
		discount_type?: ZohoBillingInvoicesDiscountTypeInput;
		is_inclusive_tax?: ZohoBillingInvoicesIsInclusiveTaxInput;
		exchange_rate?: ZohoBillingInvoicesExchangeRateInput;
		invoiced_estimate_id?: ZohoBillingInvoicesInvoicedEstimateIdInput;
		salesperson_name?: ZohoBillingInvoicesSalespersonNameInput;
		/** Custom fields for an invoice. */
		custom_fields?: Array<{
			label?: ZohoBillingInvoicesLabelInput;
			value?: ZohoBillingInvoicesValueInput;
		}>;
		project_id?: ZohoBillingInvoicesProjectIdInput;
		/** Line items of an invoice. */
		invoice_items: Array<{
			product_id: ZohoBillingInvoicesItemIdInput;
			project_id?: ZohoBillingInvoicesProjectIdInput;
			time_entry_ids?: ZohoBillingInvoicesTimeEntryIdsInput;
			expense_id?: ZohoBillingInvoicesExpenseIdInput;
			name?: ZohoBillingInvoicesNameInput;
			product_type?: ZohoBillingInvoicesProductTypeInput;
			hsn_or_sac?: ZohoBillingInvoicesHsnOrSacInput;
			sat_item_key_code?: ZohoBillingInvoicesSatItemKeyCodeInput;
			unitkey_code?: ZohoBillingInvoicesUnitkeyCodeInput;
			description?: ZohoBillingInvoicesDescriptionInput;
			item_order?: ZohoBillingInvoicesItemOrderInput;
			price?: ZohoBillingInvoicesPriceInput;
			rate?: ZohoBillingInvoicesRateInput;
			quantity?: ZohoBillingInvoicesQuantityInput;
			unit?: ZohoBillingInvoicesUnitInput;
			discount?: ZohoBillingInvoicesDiscountInput;
			tax_id?: ZohoBillingInvoicesTaxIdInput;
			tds_tax_id?: ZohoBillingInvoicesTdsTaxIdInput;
			tax_exemption_id?: ZohoBillingInvoicesTaxExemptionIdInput;
			avatax_use_code?: ZohoBillingInvoicesAvataxUseCodeInput;
			avatax_exempt_no?: ZohoBillingInvoicesAvataxExemptNoInput;
			tax_name?: ZohoBillingInvoicesTaxNameInput;
			tax_type?: ZohoBillingInvoicesTaxTypeInput;
			tax_percentage?: ZohoBillingInvoicesTaxPercentageInput;
			item_total?: ZohoBillingInvoicesItemTotalInput;
		}>;
		payment_options?: ZohoBillingInvoicesPaymentOptionsInput;
		allow_partial_payments?: ZohoBillingInvoicesAllowPartialPaymentsInput;
		custom_body?: ZohoBillingInvoicesCustomBodyInput;
		custom_subject?: ZohoBillingInvoicesCustomSubjectInput;
		notes?: ZohoBillingInvoicesNotesInput;
		terms?: ZohoBillingInvoicesTermsInput;
		shipping_charge?: ZohoBillingInvoicesShippingChargeInput;
		adjustment?: ZohoBillingInvoicesAdjustmentInput;
		adjustment_description?: ZohoBillingInvoicesAdjustmentDescriptionInput;
		reason?: ZohoBillingInvoicesReasonInput;
		tax_authority_id?: ZohoBillingInvoicesTaxAuthorityIdInput;
		tax_exemption_id?: ZohoBillingInvoicesTaxExemptionIdInput;
		avatax_use_code?: ZohoBillingInvoicesAvataxUseCodeInput;
		avatax_tax_code?: ZohoBillingInvoicesAvataxTaxCodeInput;
		avatax_exempt_no?: ZohoBillingInvoicesAvataxExemptNoInput;
		billing_address_id?: ZohoBillingInvoicesBillingAddressIdInput;
		shipping_address_id?: ZohoBillingInvoicesShippingAddressIdInput;
	};
	'invoices.delete': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
	};
	'invoices.deleteLineItemFrom': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
		/** Unique identifier of the item. */
		item_id: string;
	};
	'invoices.email': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
		/** File attachments to be included with the email. */
		attachments?: FileInput;
		/** Send the invoice PDF as an attachment in the email. Allowed values <code>true</code> and <code>false</code>. */
		send_attachment?: boolean;
		/** Send the customer statement along with the invoice email. Allowed values <code>true</code> and <code>false</code>. */
		send_customer_statement?: boolean;
		to_mail_ids: ZohoBillingInvoicesToMailIdsInput;
		cc_mail_ids?: ZohoBillingInvoicesCcMailIdsInput;
		subject: ZohoBillingInvoicesSubjectInput;
		body: ZohoBillingInvoicesBodyInput;
	};
	'invoices.get': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
		/** Export the invoice as a PDF. */
		print?: boolean;
	};
	'invoices.list': {
		organization_id: string;
		/** Filter invoices by status or date. Allowed Values: <code>Status.All</code>, <code>Status.Sent</code>, <code>Status.Draft</code>, <code>Status.OverDue</code>, <code>Status.Paid</code>, <code>Status.Void</code>, <code>Status.Unpaid</code>, <code>Status.PartiallyPaid</code>,… */
		filter_by?:
			| 'Status.All'
			| 'Status.Sent'
			| 'Status.Draft'
			| 'Status.OverDue'
			| 'Status.Paid'
			| 'Status.Void'
			| 'Status.Unpaid'
			| 'Status.PartiallyPaid'
			| 'Status.Viewed'
			| 'Status.AvalaraSyncFailed'
			| 'Status.TaxAutomationFailed'
			| 'Status.WriteOff'
			| 'Status.Pending'
			| 'Status.Pushed'
			| 'Status.YetToBePushed'
			| 'Status.Failed'
			| 'Status.CancelInitiated'
			| 'Status.SLPDExceeded'
			| 'InvoiceDate.ThisMonth'
			| 'InvoiceDate.PreviousMonth'
			| 'ExceptionList'
			| 'ACHPaymentInitiated';
		/** Search invoices by customer ID. */
		customer_id?: string;
		/** Search invoices by status. Filters invoices based on their current state. Allowed values: <code>draft</code>, <code>pending_approval</code>, <code>approved</code>, <code>sent</code>, <code>paid</code>, <code>overdue</code>, <code>void</code>, <code>partially_paid</code>, <code>viewed</code>,… */
		status?: string;
		/** Filter invoices for an exact invoice date. Use yyyy-mm-dd format. */
		date?: string;
		/** Filter invoices with an invoice date on or after the specified date. Use yyyy-mm-dd format. */
		date_start?: string;
		/** Filter invoices with an invoice date on or before the specified date. Use yyyy-mm-dd format. */
		date_end?: string;
		/** Search invoices by due date. Use yyyy-mm-dd format. Supports variants: <code>due_date_start</code>, <code>due_date_end</code>, <code>due_date_before</code> and <code>due_date_after</code>. */
		due_date?: string;
		/** Filter invoices with due date on or after the specified date. Use yyyy-mm-dd format. */
		due_date_start?: string;
		/** Filter invoices with due date on or before the specified date. Use yyyy-mm-dd format. */
		due_date_end?: string;
		/** Filter invoices with due date strictly before the specified date (exclusive). Use yyyy-mm-dd format. */
		due_date_before?: string;
		/** Filter invoices with due date strictly after the specified date (exclusive). Use yyyy-mm-dd format. */
		due_date_after?: string;
		/** Search invoices by creation date. Use yyyy-mm-dd format. Supports variants: <code>created_date_start</code> and <code>created_date_end</code>. */
		created_date?: string;
		/** Filter invoices with invoice created date on or after the specified date. Useful for defining the start of a date range. Use yyyy-mm-dd format. */
		created_date_start?: string;
		/** Filter invoices with invoice created date on or before the specified date. Use yyyy-mm-dd format. */
		created_date_end?: string;
		/** Search invoices by total amount. Filters invoices based on the final invoice amount. Supports variants: <code>total_start</code>, <code>total_end</code>, <code>total_less_than</code>, <code>total_less_equals</code>, <code>total_greater_than</code> and <code>total_greater_equals</code>. */
		total?: string;
		/** Search invoices by invoice number or customer name. Maximum length is 100 characters. */
		search_text?: string;
		/** Sort invoices by specific column. Allowed values: <code>invoice_number</code>, <code>customer_name</code>, <code>invoice_date</code>, <code>due_date</code>, <code>total</code>, <code>balance</code>, <code>created_time</code> and <code>updated_time</code> */
		sort_column?:
			| 'invoice_number'
			| 'customer_name'
			| 'invoice_date'
			| 'due_date'
			| 'total'
			| 'balance'
			| 'created_time'
			| 'updated_time';
		/** Order in which the invoices are listed. Allowed values: <code>A</code> for ascending and <code>D</code> for descending. */
		sort_order?: string;
		/** Filter invoices by subscription ID. Returns invoices associated with the specified subscription. */
		subscription_id?: string;
		/** Filter invoices by plan ID. Returns invoices associated with the specified plan. */
		plan_id?: string;
		/** Filter invoices by addon ID. Returns invoices associated with the specified addon. */
		addon_id?: string;
		/** Search invoices where the invoice number contains the specified text. Maximum length is 100 characters. */
		invoice_number_contains?: string;
		/** Filter invoices by salesperson ID. */
		salesperson_id?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'invoices.markAsVoid': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
	};
	'invoices.update': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
		/** Ignore auto invoice number generation for this invoice. This mandates the invoice number. Allowed values <code>true</code> and <code>false</code> */
		ignore_auto_number_generation?: boolean;
		customer_id: ZohoBillingInvoicesCustomerIdInput;
		reason: ZohoBillingInvoicesReasonInput;
		contactpersons?: ZohoBillingInvoicesContactPersonsInput;
		invoice_number?: ZohoBillingInvoicesInvoiceNumberInput;
		reference_number?: ZohoBillingInvoicesReferenceNumberInput;
		place_of_supply?: ZohoBillingInvoicesPlaceOfSupplyInput;
		vat_treatment?: ZohoBillingInvoicesVatTreatmentInput;
		gst_treatment?: ZohoBillingInvoicesGstTreatmentInput;
		tax_treatment?: ZohoBillingInvoicesTaxTreatmentInput;
		cfdi_usage?: ZohoBillingInvoicesCfdiUsageInput;
		gst_no?: ZohoBillingInvoicesGstNoInput;
		shipping_gst_no?: ZohoBillingInvoicesShippingGstNoInput;
		shipping_trader_name?: ZohoBillingInvoicesShippingTraderNameInput;
		shipping_legal_name?: ZohoBillingInvoicesShippingLegalNameInput;
		template_id?: ZohoBillingInvoicesTemplateIdInput;
		date?: ZohoBillingInvoicesDateInput;
		payment_terms?: ZohoBillingInvoicesPaymentTermsInput;
		payment_terms_label?: ZohoBillingInvoicesPaymentTermsLabelInput;
		due_date?: ZohoBillingInvoicesDueDateInput;
		discount?: ZohoBillingInvoicesDiscountInput;
		is_discount_before_tax?: ZohoBillingInvoicesIsDiscountBeforeTaxInput;
		discount_type?: ZohoBillingInvoicesDiscountTypeInput;
		is_inclusive_tax?: ZohoBillingInvoicesIsInclusiveTaxInput;
		exchange_rate?: ZohoBillingInvoicesExchangeRateInput;
		invoiced_estimate_id?: ZohoBillingInvoicesInvoicedEstimateIdInput;
		salesperson_name?: ZohoBillingInvoicesSalespersonNameInput;
		/** Custom fields for an invoice. */
		custom_fields?: Array<{
			label?: ZohoBillingInvoicesLabelInput;
			value?: ZohoBillingInvoicesValueInput;
		}>;
		project_id?: ZohoBillingInvoicesProjectIdInput;
		/** Line items of an invoice. */
		invoice_items: Array<{
			product_id: ZohoBillingInvoicesItemIdInput;
			project_id?: ZohoBillingInvoicesProjectIdInput;
			time_entry_ids?: ZohoBillingInvoicesTimeEntryIdsInput;
			expense_id?: ZohoBillingInvoicesExpenseIdInput;
			name?: ZohoBillingInvoicesNameInput;
			product_type?: ZohoBillingInvoicesProductTypeInput;
			hsn_or_sac?: ZohoBillingInvoicesHsnOrSacInput;
			sat_item_key_code?: ZohoBillingInvoicesSatItemKeyCodeInput;
			unitkey_code?: ZohoBillingInvoicesUnitkeyCodeInput;
			description?: ZohoBillingInvoicesDescriptionInput;
			item_order?: ZohoBillingInvoicesItemOrderInput;
			price?: ZohoBillingInvoicesPriceInput;
			rate?: ZohoBillingInvoicesRateInput;
			quantity?: ZohoBillingInvoicesQuantityInput;
			unit?: ZohoBillingInvoicesUnitInput;
			discount?: ZohoBillingInvoicesDiscountInput;
			tax_id?: ZohoBillingInvoicesTaxIdInput;
			tds_tax_id?: ZohoBillingInvoicesTdsTaxIdInput;
			tax_exemption_id?: ZohoBillingInvoicesTaxExemptionIdInput;
			avatax_use_code?: ZohoBillingInvoicesAvataxUseCodeInput;
			avatax_exempt_no?: ZohoBillingInvoicesAvataxExemptNoInput;
			tax_name?: ZohoBillingInvoicesTaxNameInput;
			tax_type?: ZohoBillingInvoicesTaxTypeInput;
			tax_percentage?: ZohoBillingInvoicesTaxPercentageInput;
			item_total?: ZohoBillingInvoicesItemTotalInput;
		}>;
		payment_options?: ZohoBillingInvoicesPaymentOptionsInput;
		allow_partial_payments?: ZohoBillingInvoicesAllowPartialPaymentsInput;
		custom_body?: ZohoBillingInvoicesCustomBodyInput;
		custom_subject?: ZohoBillingInvoicesCustomSubjectInput;
		notes?: ZohoBillingInvoicesNotesInput;
		terms?: ZohoBillingInvoicesTermsInput;
		shipping_charge?: ZohoBillingInvoicesShippingChargeInput;
		adjustment?: ZohoBillingInvoicesAdjustmentInput;
		adjustment_description?: ZohoBillingInvoicesAdjustmentDescriptionInput;
		tax_authority_id?: ZohoBillingInvoicesTaxAuthorityIdInput;
		tax_exemption_id?: ZohoBillingInvoicesTaxExemptionIdInput;
		avatax_use_code?: ZohoBillingInvoicesAvataxUseCodeInput;
		avatax_tax_code?: ZohoBillingInvoicesAvataxTaxCodeInput;
		avatax_exempt_no?: ZohoBillingInvoicesAvataxExemptNoInput;
	};
	'invoices.updateAddress': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
		/** Customer's billing address object. It contains <code>street</code>, <code>city</code>, <code>state</code>,<code>zip</code> and <code>country</code>. */
		billing_address?: {
			city?: ZohoBillingInvoicesCityInput;
			state?: ZohoBillingInvoicesStateInput;
			zip?: ZohoBillingInvoicesZipInput;
			country?: ZohoBillingInvoicesCountryInput;
			fax?: ZohoBillingInvoicesFaxInput;
		};
		shipping_address?: ZohoBillingInvoicesShippingAddressInput;
	};
	'invoices.updateCustomFieldsIn': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
		custom_fields?: ZohoBillingInvoicesCustomFieldsInput;
	};
	'invoices.writeOff': {
		/** Unique identifier of the invoice. */
		invoice_id: string;
		organization_id: string;
		/** Description for Write off. */
		reason?: string;
	};
	'items.create': {
		organization_id: string;
		name: ZohoBillingItemsNameInput;
		rate: ZohoBillingItemsRateInput;
		description?: ZohoBillingItemsDescriptionInput;
		tax_id?: ZohoBillingItemsTaxIdInput;
		sku?: ZohoBillingItemsSkuInput;
		product_type?: ZohoBillingItemsProductTypeInput;
		is_taxable?: ZohoBillingItemsIsTaxableInput;
		tax_exemption_id?: ZohoBillingItemsTaxExemptionIdInput;
		hsn_or_sac?: ZohoBillingItemsHsnOrSacInput;
		sat_item_key_code?: ZohoBillingItemsSatItemKeyCodeInput;
		unitkey_code?: ZohoBillingItemsUnitkeyCodeInput;
		item_tax_preferences?: ZohoBillingItemsItemTaxPreferencesInput;
		custom_fields?: ZohoBillingItemsCustomFieldsInput;
	};
	'items.delete': {
		/** Unique identifier of the item. */
		item_id: string;
		organization_id: string;
	};
	'items.get': {
		/** Unique identifier of the item. */
		item_id: string;
		organization_id: string;
	};
	'items.list': {
		organization_id: string;
		/** Search items by name. Maximum length [100]. Variants: <code>name_startswith</code> , <code>name_contains</code> ,<code>name_in</code> and <code>name_not_in</code> */
		name?: string;
		/** Search items by description. Maximum length [100]. Variants: <code>description_startswith</code> and <code>description_contains</code> */
		description?: string;
		/** Search items by rate. Variants: <code>rate_less_than</code>, <code>rate_less_equals</code>, <code>rate_greater_than</code> and <code>rate_greater_equals</code> */
		rate?: string;
		/** Search items by tax id. */
		tax_id?: string;
		/** Search items by account id. Note: This value is a set of numeric characters. */
		account_id?: string;
		/** Filter items by status. Allowed Values: <code>Status.All</code>, <code>Status.Active</code> and <code>Status.Inactive</code> */
		filter_by?: string;
		/** Search items by name or description. <code>Maximum length [100]</code> */
		search_text?: string;
		/** Sort items. Allowed Values: <code>name</code>, <code>rate</code> and <code>tax_name</code> */
		sort_column?: string;
		/** Search items by SKU. Variants: <code>sku_startswith</code>, <code>sku_contains</code>, <code>sku_in</code> and <code>sku_not_in</code>. */
		sku?: string;
		/** Filter items by status. Allowed values: <code>active</code> and <code>inactive</code> */
		status?: string;
		/** Filter items by product type. Allowed values: <code>goods</code> and <code>service</code>. */
		product_type?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'items.listDetails': {
		/** <code>List of item ids separated by comma</code> */
		item_ids: string;
		organization_id: string;
	};
	'items.markAsActive': {
		/** Unique identifier of the item. */
		item_id: string;
		organization_id: string;
	};
	'items.markAsInactive': {
		/** Unique identifier of the item. */
		item_id: string;
		organization_id: string;
	};
	'items.update': {
		/** Unique identifier of the item. */
		item_id: string;
		organization_id: string;
		name: ZohoBillingItemsNameInput;
		rate: ZohoBillingItemsRateInput;
		description?: ZohoBillingItemsDescriptionInput;
		tax_id?: ZohoBillingItemsTaxIdInput;
		sku?: ZohoBillingItemsSkuInput;
		product_type?: ZohoBillingItemsProductTypeInput;
		is_taxable?: ZohoBillingItemsIsTaxableInput;
		tax_exemption_id?: ZohoBillingItemsTaxExemptionIdInput;
		hsn_or_sac?: ZohoBillingItemsHsnOrSacInput;
		sat_item_key_code?: ZohoBillingItemsSatItemKeyCodeInput;
		unitkey_code?: ZohoBillingItemsUnitkeyCodeInput;
		item_tax_preferences?: ZohoBillingItemsItemTaxPreferencesInput;
		custom_fields?: ZohoBillingItemsCustomFieldsInput;
	};
	'organizations.create': {
		/** Name of the project. */
		name: string;
		/** Fiscal or financial starting year of your business. Allowed Values: <code>january</code>, <code>february</code>, <code>march</code>, <code>april</code>,<code> may</code>, <code>june</code>, <code>july</code>, <code>august</code>, <code>september</code>, <code>october</code>,… */
		fiscal_year_start_month?: string;
		/** Standard code for currency. */
		currency_code: string;
		/** Time zone in with the organization is located geographically. */
		time_zone: string;
		/** Format for representing the date. */
		date_format?: string;
		/** Field separator for components in date. */
		field_separator?: string;
		/** language code for organization.For instance <code>en</code> represents english. */
		language_code?: string;
		industry_type?: ZohoBillingOrganizationsIndustryTypeInput;
		industry_size?: ZohoBillingOrganizationsIndustrySizeInput;
		portal_name: ZohoBillingOrganizationsPortalNameInput;
		org_address?: ZohoBillingOrganizationsOrgAddressInput;
		remit_to_address?: ZohoBillingOrganizationsRemitToAddressInput;
		address?: ZohoBillingOrganizationsAddressInput;
	};
	'organizations.get': {
		/** Unique identifier of the organization. */
		organization_id: string;
	};
	'organizations.list': Record<string, never>;
	'organizations.update': {
		/** Unique identifier of the organization. */
		organization_id: string;
		/** Name of the project. */
		name?: string;
		/** Fiscal or financial starting year of your business. Allowed Values: <code>january</code>, <code>february</code>, <code>march</code>, <code>april</code>,<code> may</code>, <code>june</code>, <code>july</code>, <code>august</code>, <code>september</code>, <code>october</code>,… */
		fiscal_year_start_month?: string;
		/** To determine whether logo is uploaded. */
		is_logo_uploaded?: boolean;
		/** Time zone in with the organization is located geographically. */
		time_zone?: string;
		/** Format for representing the date. */
		date_format?: string;
		/** Field separator for components in date. */
		field_separator?: string;
		/** language code for organization.For instance <code>en</code> represents english. */
		language_code?: string;
		org_address?: ZohoBillingOrganizationsOrgAddressInput;
		remit_to_address?: ZohoBillingOrganizationsRemitToAddressInput;
		address?: ZohoBillingOrganizationsAddressInput;
		contact_name?: ZohoBillingOrganizationsContactNameInput;
		phone?: ZohoBillingOrganizationsPhoneInput;
		fax?: ZohoBillingOrganizationsFaxInput;
		website?: ZohoBillingOrganizationsWebsiteInput;
		email?: ZohoBillingOrganizationsEmailInput;
		currency_id?: ZohoBillingOrganizationsCurrencyIdInput;
		companyid_label?: ZohoBillingOrganizationsCompanyidLabelInput;
		companyid_value?: ZohoBillingOrganizationsCompanyidValueInput;
		taxid_label?: ZohoBillingOrganizationsTaxidLabelInput;
		taxid_value?: ZohoBillingOrganizationsTaxidValueInput;
		custom_fields?: ZohoBillingOrganizationsCustomFieldsInput;
	};
	'paymentLinks.cancelPaymentLink': {
		/** Unique identifier of the payment link */
		payment_id: string;
		organization_id: string;
	};
	'paymentLinks.createPaymentLink': {
		organization_id: string;
		customer_id: ZohoBillingPaymentLinksCustomerIdInput;
		payment_amount: ZohoBillingPaymentLinksPaymentAmountInput;
		description: ZohoBillingPaymentLinksDescriptionInput;
		/** Expiry time of the payment link. If not given the default will be 15 days */
		expiry_time?: ZohoBillingPaymentLinksExpiryTimeInput;
	};
	'paymentLinks.deletePaymentLink': {
		/** Unique identifier of the payment link */
		payment_id: string;
		organization_id: string;
	};
	'paymentLinks.getPaymentLink': {
		/** Unique identifier of the payment link */
		payment_id: string;
		organization_id: string;
	};
	'paymentLinks.listPaymentLinks': {
		organization_id: string;
		/** Payment links of particular status can be filtered by passing a param <code>filter_by</code>. Allowed values are Status.(<code>All</code>, <code>Generated</code>, <code>Read</code>, <code>Paid</code>, <code>Cancelled</code>, <code>Expired</code>). */
		filter_by?: string;
		/** Retrieves payment links of the given customer */
		customer_id?: string;
		/** Search payments by reference number or customer name or payment description. */
		search_text?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'paymentLinks.updatePaymentLink': {
		/** Unique identifier of the payment link */
		payment_id: string;
		organization_id: string;
		expiry_time?: ZohoBillingPaymentLinksExpiryTimeInput;
		description?: ZohoBillingPaymentLinksDescriptionInput;
		custom_fields?: ZohoBillingPaymentLinksCustomFieldsInput;
	};
	'payments.create': {
		organization_id: string;
		customer_id: ZohoBillingPaymentsCustomerIdInput;
		payment_mode: ZohoBillingPaymentsPaymentModeInput;
		amount: ZohoBillingPaymentsAmountInput;
		date?: ZohoBillingPaymentsDateInput;
		reference_number?: ZohoBillingPaymentsReferenceNumberInput;
		description?: ZohoBillingPaymentsDescriptionInput;
		/** List of invoices associated with the payment. Each invoice object contains <code>invoice_id</code>, <code>invoice_number</code>, <code>date</code>, <code>invoice_amount</code>, <code>amount_applied</code> and <code>balance_amount</code>. */
		invoices?: Array<{
			invoice_id: ZohoBillingPaymentsInvoiceIdInput;
			amount_applied: ZohoBillingPaymentsAmountAppliedInput;
		}>;
		exchange_rate?: ZohoBillingPaymentsExchangeRateInput;
		bank_charges?: ZohoBillingPaymentsBankChargesInput;
		tax_account_id?: ZohoBillingPaymentsTaxAccountIdInput;
		account_id?: ZohoBillingPaymentsAccountIdInput;
		/** Additional fields for the payments. */
		custom_fields?: Array<{
			label?: ZohoBillingPaymentsLabelInput;
			value?: ZohoBillingPaymentsValueInput;
		}>;
	};
	'payments.delete': {
		/** Unique identifier of the payment. */
		payment_id: string;
		organization_id: string;
	};
	'payments.get': {
		/** Unique identifier of the payment. */
		payment_id: string;
		organization_id: string;
	};
	'payments.list': {
		organization_id: string;
		/** Invoices of particular status can be filtered by passing a param <code>filter_by</code>. PaymentStatus allowed values: <code>PaymentStatus.All</code>, <code>PaymentStatus.Incomplete</code>, <code>PaymentStatus.Resolved</code>, <code>PaymentStatus.OnlineFailure</code>,… */
		filter_by?:
			| 'PaymentStatus.All'
			| 'PaymentStatus.Incomplete'
			| 'PaymentStatus.Resolved'
			| 'PaymentStatus.OnlineFailure'
			| 'PaymentStatus.OnlineSuccess'
			| 'PaymentType.Online'
			| 'PaymentType.Offline';
		/** Filter payments by customer ID. Note: This value is a set of numeric characters. */
		customer_id?: string;
		/** Sort payments by specific column. Allowed values: <code>date</code>, <code>payment_number</code>, <code>transaction_time</code> and <code>amount</code>. */
		sort_column?: string;
		/** Sort order. Allowed values: <code>A</code> for ascending and <code>D</code> for descending. */
		sort_order?: string;
	};
	'payments.update': {
		/** Unique identifier of the payment. */
		payment_id: string;
		organization_id: string;
		customer_id: ZohoBillingPaymentsCustomerIdInput;
		payment_mode: ZohoBillingPaymentsPaymentModeInput;
		amount: ZohoBillingPaymentsAmountInput;
		date?: ZohoBillingPaymentsDateInput;
		reference_number?: ZohoBillingPaymentsReferenceNumberInput;
		description?: ZohoBillingPaymentsDescriptionInput;
		/** List of invoices associated with the payment. Each invoice object contains <code>invoice_id</code>, <code>invoice_number</code>, <code>date</code>, <code>invoice_amount</code>, <code>amount_applied</code> and <code>balance_amount</code>. */
		invoices: Array<{
			invoice_id: ZohoBillingPaymentsInvoiceIdInput;
			amount_applied: ZohoBillingPaymentsAmountAppliedInput;
		}>;
		exchange_rate?: ZohoBillingPaymentsExchangeRateInput;
		bank_charges?: ZohoBillingPaymentsBankChargesInput;
		tax_account_id?: ZohoBillingPaymentsTaxAccountIdInput;
		account_id?: ZohoBillingPaymentsAccountIdInput;
		/** Additional fields for the payments. */
		custom_fields?: Array<{
			label?: ZohoBillingPaymentsLabelInput;
			value?: ZohoBillingPaymentsValueInput;
		}>;
	};
	'plans.addComment': {
		/** Unique ID of the plan. */
		plan_id: string;
		organization_id: string;
		/** Content of the comment. */
		description: string;
	};
	'plans.create': {
		organization_id: string;
		plan_code: ZohoBillingPlansPlanCodeInput;
		name: ZohoBillingPlansNameInput;
		recurring_price: ZohoBillingPlansRecurringPriceInput;
		unit?: ZohoBillingPlansUnitInput;
		interval: ZohoBillingPlansIntervalInput;
		interval_unit?: ZohoBillingPlansIntervalUnitInput;
		billing_cycles?: ZohoBillingPlansBillingCyclesInput;
		/** Number of free trial days that can be granted when a customer is subscribed to this plan. */
		trial_period?: number;
		/** This indicates a one-time fee charged upfront while creating a subscription for this plan. */
		setup_fee?: number;
		setup_fee_account_id?: ZohoBillingPlansSetupFeeAccountIdInput;
		tags?: ZohoBillingPlansTagsInput;
		custom_fields?: ZohoBillingPlansCustomFieldsInput;
		product_id: ZohoBillingPlansProductIdInput;
		product_type?: ZohoBillingPlansProductTypeInput;
		hsn_or_sac?: ZohoBillingPlansHsnOrSacInput;
		sat_item_key_code?: ZohoBillingPlansSatItemKeyCodeInput;
		unitkey_code?: ZohoBillingPlansUnitkeyCodeInput;
		item_tax_preferences?: ZohoBillingPlansItemTaxPreferencesInput;
		tax_id?: ZohoBillingPlansTaxIdInput;
		is_taxable?: ZohoBillingPlansIsTaxableInput;
		tax_exemption_id?: ZohoBillingPlansTaxExemptionIdInput;
		tax_exemption_code?: ZohoBillingPlansTaxExemptionCodeInput;
		description?: ZohoBillingPlansDescriptionInput;
		store_markup_description?: ZohoBillingPlansStoreMarkupDescriptionInput;
		can_charge_setup_fee_immediately?: ZohoBillingPlansCanChargeSetupFeeImmediatelyInput;
	};
	'plans.delete': {
		/** Unique code of the plan. This is the alphanumeric string defined when the plan was created (e.g. <code>basic-monthly</code>), not a numeric ID. Obtain it using the Plans API (GET /plans) or from the Create Plan response. */
		plan_code: string;
		organization_id: string;
	};
	'plans.deleteComment': {
		/** Unique ID of the plan. */
		plan_id: string;
		/** Unique ID of the comment. */
		comment_id: string;
		organization_id: string;
	};
	'plans.get': {
		/** Unique code of the plan. This is the alphanumeric string defined when the plan was created (e.g. <code>basic-monthly</code>), not a numeric ID. Obtain it using the Plans API (GET /plans) or from the Create Plan response. */
		plan_code: string;
		organization_id: string;
	};
	'plans.list': {
		organization_id: string;
		/** Filter plans by status. */
		filter_by?:
			| 'PlanStatus.All'
			| 'PlanStatus.ACTIVE'
			| 'PlanStatus.INACTIVE'
			| 'PlanStatus.PushedToEInvoice'
			| 'PlanStatus.NotPushedToEInvoice'
			| 'PlanStatus.EInvoiceIneligible';
		/** To list plans of a particular product use the parameter <code>product_id</code>. */
		product_id?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'plans.listComments': {
		/** Unique ID of the plan. */
		plan_id: string;
		organization_id: string;
	};
	'plans.markAsActive': {
		/** Unique code of the plan. This is the alphanumeric string defined when the plan was created (e.g. <code>basic-monthly</code>), not a numeric ID. Obtain it using the Plans API (GET /plans) or from the Create Plan response. */
		plan_code: string;
		organization_id: string;
	};
	'plans.markAsFree': {
		/** Unique code of the plan. */
		plan_code: string;
		organization_id: string;
	};
	'plans.markAsInactive': {
		/** Unique code of the plan. This is the alphanumeric string defined when the plan was created (e.g. <code>basic-monthly</code>), not a numeric ID. Obtain it using the Plans API (GET /plans) or from the Create Plan response. */
		plan_code: string;
		organization_id: string;
	};
	'plans.markAsNonFree': {
		/** Unique code of the plan. */
		plan_code: string;
		organization_id: string;
	};
	'plans.update': {
		/** Unique code of the plan. This is the alphanumeric string defined when the plan was created (e.g. <code>basic-monthly</code>), not a numeric ID. Obtain it using the Plans API (GET /plans) or from the Create Plan response. */
		plan_code: string;
		organization_id: string;
		name: ZohoBillingPlansNameInput;
		recurring_price: ZohoBillingPlansRecurringPriceInput;
		unit?: ZohoBillingPlansUnitInput;
		interval: ZohoBillingPlansIntervalInput;
		interval_unit?: ZohoBillingPlansIntervalUnitInput;
		billing_cycles?: ZohoBillingPlansBillingCyclesInput;
		/** Number of free trial days that can be granted when a customer is subscribed to this plan. */
		trial_period?: number;
		/** This indicates a one-time fee charged upfront while creating a subscription for this plan. */
		setup_fee?: number;
		/** Setup Fee Account ID which the setup fee of the plan is associated. */
		setup_fee_account_id?: string;
		/** List of tags associated with the item */
		tags?: Array<{
			/** ID of the Tag */
			tag_id?: string;
			/** Id of the Tag Option */
			tag_option_id?: string;
		}>;
		/** Custom fields for a Plan. */
		custom_fields?: Array<{
			/** Label of the Custom Field */
			label?: string;
			/** Value of the Custom Field */
			value?: string;
		}>;
		addons?: ZohoBillingPlansAddonsInput;
		product_type?: ZohoBillingPlansProductTypeInput;
		hsn_or_sac?: ZohoBillingPlansHsnOrSacInput;
		sat_item_key_code?: ZohoBillingPlansSatItemKeyCodeInput;
		unitkey_code?: ZohoBillingPlansUnitkeyCodeInput;
		item_tax_preferences?: ZohoBillingPlansItemTaxPreferencesInput;
		tax_id?: ZohoBillingPlansTaxIdInput;
		is_taxable?: ZohoBillingPlansIsTaxableInput;
		tax_exemption_id?: ZohoBillingPlansTaxExemptionIdInput;
		tax_exemption_code?: ZohoBillingPlansTaxExemptionCodeInput;
		description?: ZohoBillingPlansDescriptionInput;
		store_markup_description?: ZohoBillingPlansStoreMarkupDescriptionInput;
		/** Set this value to "true", if you want to enable upfront setup fees charges while creating or updating subscriptions with this plan. */
		can_charge_setup_fee_immediately?: boolean;
	};
	'priceBooks.createPriceList': {
		organization_id: string;
		/** Name of the pricebook. */
		name: string;
		/** A brief description of the pricebook. */
		description?: string;
		/** Currency ID for the pricebook. */
		currency_id: string;
		/** Type of pricebook. */
		type: number;
		/** Pricing rule type. */
		pricebook_type?: string;
		/** List of plans or addons to include in the pricebook. */
		pricebook_items?: Array<{
			/** Code of the plan or addon to include. */
			plan_or_addon_code?: string;
			/** Custom rate for the plan or addon in this pricebook. */
			pricebook_rate?: number;
		}>;
	};
	'priceBooks.deletePriceList': {
		/** Unique identifier of the pricebook. */
		pricebook_id: string;
		organization_id: string;
		/** Date from which the pricebook deletion is applicable. */
		applicable_date?: string;
	};
	'priceBooks.deletePriceListItem': {
		/** Unique identifier of the pricebook. */
		pricebook_id: string;
		/** Type of item. Allowed values: <code>plans</code>, <code>addons</code>. */
		item_type: string;
		/** Code of the plan or addon. */
		plan_or_addon_code: string;
		organization_id: string;
	};
	'priceBooks.deletePriceListLineItem': {
		/** Unique identifier of the pricebook. */
		pricebook_id: string;
		/** Unique identifier of the pricebook line item. */
		item_id: string;
		organization_id: string;
	};
	'priceBooks.getPriceList': {
		/** Unique identifier of the pricebook. */
		pricebook_id: string;
		organization_id: string;
		/** Maximum number of pricebook items to return. */
		limit?: number;
	};
	'priceBooks.listPriceLists': {
		organization_id: string;
		/** Filter pricebooks by type. Allowed values: <code>SalesOrPurchaseType.All</code>, <code>SalesOrPurchaseType.Sales</code>, <code>SalesOrPurchaseType.Purchases</code>. */
		filter_by?: string;
		/** Search pricebooks by name. */
		search_text?: string;
		/** Sort by column. Allowed values: <code>name</code>, <code>last_modified_time</code>. */
		sort_column?: string;
	};
	'priceBooks.updatePriceListItem': {
		/** Unique identifier of the pricebook. */
		pricebook_id: string;
		/** Type of item. Allowed values: <code>plans</code>, <code>addons</code>. */
		item_type: string;
		/** Code of the plan or addon. */
		plan_or_addon_code: string;
		organization_id: string;
		/** Date from which the pricebook item update is applicable. */
		applicable_date?: string;
		/** New rate for the plan or addon in this pricebook. */
		pricebook_rate: number;
		/** Setup fee for the plan in this pricebook. */
		pricebook_setup_fee?: number;
		/** Unique identifier of the pricebook item. */
		pricebook_item_id?: string;
		/** Price brackets for tiered or volume pricing. */
		price_brackets?: Array<{
			/** Start quantity for this price bracket. */
			start_quantity?: number;
			/** End quantity for this price bracket. */
			end_quantity?: number;
			/** Rate applicable for this price bracket. */
			pricebook_rate?: number;
		}>;
	};
	'priceBooks.updatePriceListLineItem': {
		/** Unique identifier of the pricebook. */
		pricebook_id: string;
		/** Unique identifier of the pricebook line item. */
		item_id: string;
		organization_id: string;
		/** New rate for the plan or addon in this pricebook. */
		pricebook_rate: number;
		/** Setup fee for the plan in this pricebook. */
		pricebook_setup_fee?: number;
		/** Unique identifier of the pricebook item. */
		pricebook_item_id?: string;
		/** Price brackets for tiered or volume pricing. */
		price_brackets?: Array<{
			/** Start quantity for this price bracket. */
			start_quantity?: number;
			/** End quantity for this price bracket. */
			end_quantity?: number;
			/** Rate applicable for this price bracket. */
			pricebook_rate?: number;
		}>;
	};
	'products.create': {
		organization_id: string;
		name: ZohoBillingProductsNameInput;
		description?: ZohoBillingProductsDescriptionInput;
		email_ids?: ZohoBillingProductsEmailIdsInput;
		redirect_url?: ZohoBillingProductsRedirectUrlInput;
	};
	'products.delete': {
		/** Unique identifier of the product. */
		product_id: string;
		organization_id: string;
	};
	'products.get': {
		/** Unique identifier of the product. */
		product_id: string;
		organization_id: string;
	};
	'products.list': {
		organization_id: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'products.markAsActive': {
		/** Unique identifier of the product. */
		product_id: string;
		organization_id: string;
	};
	'products.markAsInactive': {
		/** Unique identifier of the product. */
		product_id: string;
		organization_id: string;
	};
	'products.update': {
		/** Unique identifier of the product. */
		product_id: string;
		organization_id: string;
		name: ZohoBillingProductsNameInput;
		description?: ZohoBillingProductsDescriptionInput;
		email_ids?: ZohoBillingProductsEmailIdsInput;
		redirect_url?: ZohoBillingProductsRedirectUrlInput;
	};
	'products.updateEmailTemplates': {
		/** Unique identifier of the product. */
		product_id: string;
		organization_id: string;
		/** Unique identifier of the email template. */
		template_id?: string;
		/** Name of the email template. */
		template_name?: string;
		/** Email addresses to which the notification should be sent. */
		to_mail_ids?: Array<string>;
	};
	'projects.assignUsersTo': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		/** ID of the user to be added to the project. */
		user_id: string;
		rate?: ZohoBillingProjectsRateInput;
		budget_hours?: ZohoBillingProjectsBudgetHoursInput;
	};
	'projects.clone': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		/** Name of the project. <code>Maximum length [100]</code> */
		project_name: string;
		/** Project description. <code>Maximum length [500]</code> */
		description?: string;
	};
	'projects.create': {
		organization_id: string;
		/** Name of the project. <code>Maximum length [100]</code> */
		project_name: string;
		/** ID of the customer. */
		customer_id: string;
		/** Project description. <code>Maximu length [500]</code> */
		description?: string;
		/** The way you bill your customer. Allowed Values: <code>fixed_cost_for_project</code>, <code>based_on_project_hours</code>, <code>based_on_staff_hours</code> and <code>based_on_task_hours</code> */
		billing_type: string;
		/** Rate of the Project. <br>Mandatory for projects whose billing_type is either <code>fixed_cost_for_project</code> or <code>based_on_project_hours</code> */
		rate?: string;
		/** The way you budget. Allowed Values: <code>total_project_cost</code>, <code>total_project_hours</code>, <code>hours_per_task</code> and <code>hours_per_staff</code> */
		budget_type?: string;
		/** Task budget hours */
		budget_hours?: string;
		/** Give value, if you are estimating total project cost. */
		budget_amount?: string;
		/** Tasks comprising a project */
		tasks?: Array<{
			/** Name of the task. <code>Maximum length [100]</code> */
			task_name: string;
			/** Task description. <code>Maximum length [500]</code> */
			description?: string;
			/** Hourly rate of a task. */
			rate?: string;
			/** Task budgeting. */
			budget_hours?: string;
		}>;
		/** Users of a project */
		users: Array<{
			/** ID of the user to be added to the project. */
			user_id?: string;
			is_current_user?: ZohoBillingProjectsIsCurrentUserInput;
			user_name?: ZohoBillingProjectsUserNameInput;
			email?: ZohoBillingProjectsEmailInput;
			user_role?: ZohoBillingProjectsUserRoleInput;
			status?: ZohoBillingProjectsStatusInput;
			/** Hourly rate for a task. */
			rate?: string;
			/** Task budget hours */
			budget_hours?: string;
			total_hours?: ZohoBillingProjectsTotalHoursInput;
			billed_hours?: ZohoBillingProjectsBilledHoursInput;
			un_billed_hours?: ZohoBillingProjectsUnBilledHoursInput;
		}>;
	};
	'projects.createTaskIn': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		task_name: ZohoBillingProjectsTaskNameInput;
		description?: ZohoBillingProjectsDescriptionInput;
		rate?: ZohoBillingProjectsRateInput;
		budget_hours?: ZohoBillingProjectsBudgetHoursInput;
	};
	'projects.delete': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
	};
	'projects.deleteComment': {
		/** Unique identifier of the project. */
		project_id: string;
		/** Unique identifier of the comment. */
		comment_id: string;
		organization_id: string;
	};
	'projects.deleteTask': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		/** Unique identifier of the project task. */
		task_id: string;
	};
	'projects.get': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
	};
	'projects.getTask': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		/** Unique identifier of the project task. */
		task_id: string;
	};
	'projects.getUser': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		/** Unique identifier of the user. */
		user_id: string;
	};
	'projects.inviteUserTo': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		user_name: ZohoBillingProjectsUserNameInput;
		email: ZohoBillingProjectsEmailInput;
		user_role?: ZohoBillingProjectsUserRoleInput;
		/** Hourly rate for a task. */
		rate?: string;
		budget_hours?: ZohoBillingProjectsBudgetHoursInput;
	};
	'projects.list': {
		organization_id: string;
		/** Filter projects by any status. Allowed Values: <code>Status.All</code>, <code>Status.Active</code> and <code>Status.Inactive</code> */
		filter_by?: string;
		/** Unique ID of the customer. */
		customer_id?: string;
		/** Sort projects. Allowed Values: <code>project_name</code>, <code>customer_name</code>, <code>rate</code> and <code>created_time</code> */
		sort_column?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'projects.listComments': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
	};
	'projects.listInvoices': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		/** Sort invoices raised. Allowed Values: <code>invoice_number</code>, <code>date</code>, <code>total</code>, <code>balance</code> and <code>created_time</code> */
		sort_column?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'projects.listTasks': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'projects.listUsers': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
	};
	'projects.markAsActive': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
	};
	'projects.markAsInactive': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
	};
	'projects.postCommentOn': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		/** Project description. <code>Maximum length [500]</code> */
		description: string;
	};
	'projects.removeUserFrom': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		/** Unique identifier of the user. */
		user_id: string;
	};
	'projects.update': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		/** Name of the project. <code>Maximum length [100]</code> */
		project_name: string;
		/** ID of the customer. */
		customer_id: string;
		/** Project description. <code>Maximum length [500]</code> */
		description?: string;
		/** The way you bill your customer. Allowed Values: <code>fixed_cost_for_project</code>, <code>based_on_project_hours</code>, <code>based_on_staff_hours</code> and <code>based_on_task_hours</code> */
		billing_type: string;
		/** Hourly rate for a task. Mandatory for projects whose billing_type is either <code>fixed_cost_for_project"</code> or <code>"based_on_project_hours"</code> */
		rate?: string;
		/** The way you budget. Allowed Values: <code>total_project_cost</code>, <code>total_project_hours</code>, <code>hours_per_task</code> and <code>hours_per_staff</code> */
		budget_type?: string;
		/** Task budget hours */
		budget_hours?: string;
		/** Give value, if you are estimating total project cost. */
		budget_amount?: string;
		/** Tasks comprising a project */
		tasks?: Array<{
			/** Name of the task. <code>Maximum length [100]</code> */
			task_name: string;
			/** Task description. <code>Maximum length [500]</code> */
			description?: string;
			/** Hourly rate of a task. */
			rate?: string;
			/** Task budgeting. */
			budget_hours?: string;
		}>;
		/** Users of a project */
		users: Array<{
			/** ID of the user to be added to the project. */
			user_id?: string;
			is_current_user?: ZohoBillingProjectsIsCurrentUserInput;
			user_name?: ZohoBillingProjectsUserNameInput;
			email?: ZohoBillingProjectsEmailInput;
			user_role?: ZohoBillingProjectsUserRoleInput;
			status?: ZohoBillingProjectsStatusInput;
			/** Hourly rate for a task. */
			rate?: string;
			/** Task budget hours */
			budget_hours?: string;
			total_hours?: ZohoBillingProjectsTotalHoursInput;
			billed_hours?: ZohoBillingProjectsBilledHoursInput;
			un_billed_hours?: ZohoBillingProjectsUnBilledHoursInput;
		}>;
	};
	'projects.updateTask': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		/** Unique identifier of the project task. */
		task_id: string;
		task_name: ZohoBillingProjectsTaskNameInput;
		description?: ZohoBillingProjectsDescriptionInput;
		rate?: ZohoBillingProjectsRateInput;
		budget_hours?: ZohoBillingProjectsBudgetHoursInput;
	};
	'projects.updateUser': {
		/** Unique identifier of the project. */
		project_id: string;
		organization_id: string;
		/** Unique identifier of the user. */
		user_id: string;
		user_name?: ZohoBillingProjectsUserNameInput;
		user_role?: ZohoBillingProjectsUserRoleInput;
		rate?: ZohoBillingProjectsRateInput;
		budget_hours?: ZohoBillingProjectsBudgetHoursInput;
	};
	'quotes.addCommentTo': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
		/** A short note on the quote */
		description?: string;
		show_comment_to_clients?: ZohoBillingQuotesShowCommentToClientsInput;
	};
	'quotes.create': {
		organization_id: string;
		/** Send the quote to the contact person(s) associated with the quote.Allowed Values: <code>true</code> and <code>false</code> */
		send?: boolean;
		/** Ignore auto quote number generation for this quote. This mandates the quote number to be entered manually. */
		ignore_auto_number_generation?: boolean;
		customer_id: ZohoBillingQuotesCustomerIdInput;
		contact_persons_associated?: ZohoBillingQuotesContactPersonsAssociatedPayloadInput;
		template_id?: ZohoBillingQuotesTemplateIdInput;
		place_of_supply?: ZohoBillingQuotesPlaceOfSupplyInput;
		gst_treatment?: ZohoBillingQuotesGstTreatmentInput;
		tax_treatment?: ZohoBillingQuotesTaxTreatmentInput;
		gst_no?: ZohoBillingQuotesGstNoInput;
		estimate_number?: ZohoBillingQuotesEstimateNumberInput;
		reference_number?: ZohoBillingQuotesReferenceNumberInput;
		date?: ZohoBillingQuotesDateInput;
		expiry_date?: ZohoBillingQuotesExpiryDateInput;
		exchange_rate?: ZohoBillingQuotesExchangeRateInput;
		discount?: ZohoBillingQuotesDiscountInput;
		is_discount_before_tax?: ZohoBillingQuotesIsDiscountBeforeTaxInput;
		discount_type?: ZohoBillingQuotesDiscountTypeInput;
		is_inclusive_tax?: ZohoBillingQuotesIsInclusiveTaxInput;
		custom_body?: ZohoBillingQuotesCustomBodyInput;
		custom_subject?: ZohoBillingQuotesCustomSubjectInput;
		salesperson_name?: ZohoBillingQuotesSalespersonNameInput;
		/** Custom fields for an quote. */
		custom_fields?: Array<{
			label?: ZohoBillingQuotesLabelInput;
			value?: ZohoBillingQuotesValueInput;
		}>;
		/** Line items of an quote. */
		line_items: Array<{
			item_id: ZohoBillingQuotesItemIdInput;
			name?: ZohoBillingQuotesNameInput;
			description?: ZohoBillingQuotesDescriptionInput;
			item_order?: ZohoBillingQuotesItemOrderInput;
			rate: ZohoBillingQuotesRateInput;
			product_type?: ZohoBillingQuotesProductTypeInput;
			hsn_or_sac?: ZohoBillingQuotesHsnOrSacInput;
			sat_item_key_code?: ZohoBillingQuotesSatItemKeyCodeInput;
			unitkey_code?: ZohoBillingQuotesUnitkeyCodeInput;
			quantity: ZohoBillingQuotesQuantityInput;
			unit?: ZohoBillingQuotesUnitInput;
			discount_amount?: ZohoBillingQuotesDiscountAmountInput;
			discount?: ZohoBillingQuotesDiscountInput;
			tax_id?: ZohoBillingQuotesTaxIdInput;
			tds_tax_id?: ZohoBillingQuotesTdsTaxIdInput;
			tax_exemption_id?: ZohoBillingQuotesTaxExemptionIdInput;
			avatax_tax_code?: ZohoBillingQuotesAvataxTaxCodeInput;
			avatax_use_code?: ZohoBillingQuotesAvataxUseCodeInput;
			tax_name?: ZohoBillingQuotesTaxNameInput;
			tax_type?: ZohoBillingQuotesTaxTypeInput;
			tax_percentage?: ZohoBillingQuotesTaxPercentageInput;
			item_total?: ZohoBillingQuotesItemTotalInput;
		}>;
		notes?: ZohoBillingQuotesNotesInput;
		terms?: ZohoBillingQuotesTermsInput;
		shipping_charge?: ZohoBillingQuotesShippingChargeInput;
		adjustment?: ZohoBillingQuotesAdjustmentInput;
		adjustment_description?: ZohoBillingQuotesAdjustmentDescriptionInput;
		tax_id?: ZohoBillingQuotesTaxIdInput;
		tax_exemption_id?: ZohoBillingQuotesTaxExemptionIdInput;
		tax_authority_id?: ZohoBillingQuotesTaxAuthorityIdInput;
		avatax_use_code?: ZohoBillingQuotesAvataxUseCodeInput;
		avatax_tax_code?: ZohoBillingQuotesAvataxTaxCodeInput;
		avatax_exempt_no?: ZohoBillingQuotesAvataxExemptNoInput;
		vat_treatment?: ZohoBillingQuotesVatTreatmentInput;
		project_id?: ZohoBillingQuotesProjectIdInput;
		estimate_type?: ZohoBillingQuotesEstimateTypeInput;
		trial_days?: ZohoBillingQuotesTrialDaysInput;
		can_charge_setup_fee_immediately?: ZohoBillingQuotesCanChargeSetupFeeImmediatelyInput;
		coupon_code?: ZohoBillingQuotesCouponCodeInput;
		billing_cycles?: ZohoBillingQuotesBillingCyclesInput;
		auto_collect?: ZohoBillingQuotesAutoCollectInput;
		payment_options?: ZohoBillingQuotesPaymentOptionsInput;
		subscription_id?: ZohoBillingQuotesSubscriptionIdInput;
		end_of_term?: ZohoBillingQuotesEndOfTermInput;
	};
	'quotes.delete': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
	};
	'quotes.deleteComment': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
		/** Unique identifier of the comment. */
		comment_id: string;
	};
	'quotes.email': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
		/** Files to be attached to the email */
		attachments?: FileInput;
		send_from_org_email_id?: ZohoBillingQuotesSendFromOrgEmailIdInput;
		to_mail_ids: ZohoBillingQuotesToMailIdsInput;
		cc_mail_ids?: ZohoBillingQuotesCcMailIdsInput;
		subject?: ZohoBillingQuotesSubjectInput;
		body?: ZohoBillingQuotesBodyInput;
	};
	'quotes.emailMultiple': {
		organization_id: string;
		/** Comma separated quote ids which are to be emailed. */
		estimate_ids: string;
	};
	'quotes.exportAndPrint': {
		organization_id: string;
		/** Comma separated quote ids which are to be emailed. */
		estimate_ids: string;
	};
	'quotes.exportAsPdf': {
		organization_id: string;
		/** Comma separated quote ids which are to be emailed. */
		estimate_ids: string;
	};
	'quotes.get': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
		/** Print the exported pdf. Allowed Values: <code>true</code> and <code>false</code> */
		print?: boolean;
		/** Get the details of a particular quote in formats such as json/ pdf/ html. Default format is json.Allowed Values: <code>json</code>, <code>pdf</code> and <code>html</code> */
		accept?: string;
	};
	'quotes.getEmailContent': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
		/** Get the email content based on a specific email template. If this param is not inputted, then the content will be based on the email template associated with the customer. If no template is associated with the customer, then default template will be used. */
		email_template_id: string;
	};
	'quotes.list': {
		organization_id: string;
		/** Potential ID of a Deal in CRM. */
		zcrm_potential_id?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
		/** Filter quotes by status or type. Status allowed values: <code>Status.All</code>, <code>Status.Sent</code>, <code>Status.Draft</code>, <code>Status.Invoiced</code>, <code>Status.Accepted</code>, <code>Status.Declined</code>, <code>Status.Expired</code>, <code>Status.Viewed</code>,… */
		filter_by?:
			| 'Status.All'
			| 'Status.Sent'
			| 'Status.Draft'
			| 'Status.Pending'
			| 'Status.Approved'
			| 'Status.Invoiced'
			| 'Status.Accepted'
			| 'Status.Declined'
			| 'Status.Expired'
			| 'Status.Viewed'
			| 'Status.Signed'
			| 'Status.PendingSignature'
			| 'Type.Invoice'
			| 'Type.NewSubscription'
			| 'Type.UpdateSubscription'
			| 'Type.OneTimeAddon';
		/** Filter or search quotes by their unique quote number. Supports variants: <code>estimate_number_startswith</code>, <code>estimate_number_contains</code>, <code>estimate_number_in</code> and <code>estimate_number_not_in</code>. */
		estimate_number?: string;
		/** Search quotes by reference number. Supports variants: <code>reference_number_startswith</code>, <code>reference_number_contains</code>, <code>reference_number_in</code> and <code>reference_number_not_in</code>. */
		reference_number?: string;
		/** Search quotes by customer name. Maximum length is 100 characters. Supports variants: <code>customer_name_startswith</code>, <code>customer_name_contains</code>, <code>customer_name_in</code> and <code>customer_name_not_in</code>. */
		customer_name?: string;
		/** Filter quotes by customer ID. Note: This value is a set of numeric characters. */
		customer_id?: string;
		/** Search quotes by item name. Maximum length is 100 characters. Supports variants: <code>item_name_startswith</code>, <code>item_name_contains</code>, <code>item_name_in</code> and <code>item_name_not_in</code>. */
		item_name?: string;
		/** Search quotes by item ID. Note: This value is a set of numeric characters. */
		item_id?: string;
		/** Search quotes by item description. Maximum length is 100 characters. Supports variants: <code>item_description_startswith</code>, <code>item_description_contains</code>, <code>item_description_in</code> and <code>item_description_not_in</code>. */
		item_description?: string;
		/** Search quotes by total amount. Supports variants: <code>total_start</code>, <code>total_end</code>, <code>total_less_than</code>, <code>total_less_equals</code>, <code>total_greater_than</code> and <code>total_greater_equals</code>. */
		total?: string;
		/** Filter quotes by quote date. Use yyyy-mm-dd format. Supports variants: <code>date_start</code>, <code>date_end</code>, <code>date_before</code> and <code>date_after</code>. */
		date?: string;
		/** Filter quotes by expiry date. Use yyyy-mm-dd format. Supports variants: <code>expiry_date_start</code>, <code>expiry_date_end</code>, <code>expiry_date_before</code> and <code>expiry_date_after</code>. */
		expiry_date?: string;
		/** Search quotes by status. Allowed values: <code>draft</code>, <code>sent</code>, <code>invoiced</code>, <code>accepted</code>, <code>declined</code>, <code>expired</code>, <code>viewed</code>, <code>pending</code>, <code>approved</code>, <code>signed</code>, <code>pending_signature</code> and… */
		status?: string;
		/** Perform a keyword search across quote number, reference number, or customer name. Maximum length is 100 characters. */
		search_text?: string;
		/** Sort quotes. Allowed values: <code>customer_name</code>, <code>quote_number</code>, <code>date</code>, <code>total</code>, <code>sub_total</code>, <code>created_time</code> and <code>last_modified_time</code>. */
		sort_column?: string;
		/** Sort order. Allowed values: <code>A</code> for ascending and <code>D</code> for descending. */
		sort_order?: 'A' | 'D';
		/** Filter quotes by salesperson ID. Note: This value is a set of numeric characters. */
		salesperson_id?: string;
	};
	'quotes.listComments': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
	};
	'quotes.listTemplates': {
		organization_id: string;
	};
	'quotes.markAsAccepted': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
	};
	'quotes.markAsDeclined': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
	};
	'quotes.markAsSent': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
	};
	'quotes.update': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
		/** Ignore auto quote number generation for this quote. This mandates the quote number to be entered manually. */
		ignore_auto_number_generation?: boolean;
		customer_id: ZohoBillingQuotesCustomerIdInput;
		contact_persons_associated?: ZohoBillingQuotesContactPersonsAssociatedPayloadInput;
		template_id?: ZohoBillingQuotesTemplateIdInput;
		place_of_supply?: ZohoBillingQuotesPlaceOfSupplyInput;
		gst_treatment?: ZohoBillingQuotesGstTreatmentInput;
		tax_treatment?: ZohoBillingQuotesTaxTreatmentInput;
		gst_no?: ZohoBillingQuotesGstNoInput;
		estimate_number?: ZohoBillingQuotesEstimateNumberInput;
		reference_number?: ZohoBillingQuotesReferenceNumberInput;
		date?: ZohoBillingQuotesDateInput;
		expiry_date?: ZohoBillingQuotesExpiryDateInput;
		exchange_rate?: ZohoBillingQuotesExchangeRateInput;
		discount?: ZohoBillingQuotesDiscountInput;
		is_discount_before_tax?: ZohoBillingQuotesIsDiscountBeforeTaxInput;
		discount_type?: ZohoBillingQuotesDiscountTypeInput;
		is_inclusive_tax?: ZohoBillingQuotesIsInclusiveTaxInput;
		custom_body?: ZohoBillingQuotesCustomBodyInput;
		custom_subject?: ZohoBillingQuotesCustomSubjectInput;
		salesperson_name?: ZohoBillingQuotesSalespersonNameInput;
		/** Custom fields for an estimate. */
		custom_fields: Array<{
			label?: ZohoBillingQuotesLabelInput;
			value?: ZohoBillingQuotesValueInput;
		}>;
		/** Line items of a quote. */
		line_items?: Array<{
			item_id: ZohoBillingQuotesItemIdInput;
			name?: ZohoBillingQuotesNameInput;
			description?: ZohoBillingQuotesDescriptionInput;
			item_order?: ZohoBillingQuotesItemOrderInput;
			rate: ZohoBillingQuotesRateInput;
			quantity: ZohoBillingQuotesQuantityInput;
			product_type?: ZohoBillingQuotesProductTypeInput;
			hsn_or_sac?: ZohoBillingQuotesHsnOrSacInput;
			sat_item_key_code?: ZohoBillingQuotesSatItemKeyCodeInput;
			unitkey_code?: ZohoBillingQuotesUnitkeyCodeInput;
			unit?: ZohoBillingQuotesUnitInput;
			discount_amount?: ZohoBillingQuotesDiscountAmountInput;
			discount?: ZohoBillingQuotesDiscountInput;
			tax_id?: ZohoBillingQuotesTaxIdInput;
			tds_tax_id?: ZohoBillingQuotesTdsTaxIdInput;
			tax_exemption_id?: ZohoBillingQuotesTaxExemptionIdInput;
			avatax_tax_code?: ZohoBillingQuotesAvataxTaxCodeInput;
			avatax_use_code?: ZohoBillingQuotesAvataxUseCodeInput;
			tax_name?: ZohoBillingQuotesTaxNameInput;
			tax_type?: ZohoBillingQuotesTaxTypeInput;
			tax_percentage?: ZohoBillingQuotesTaxPercentageInput;
			item_total?: ZohoBillingQuotesItemTotalInput;
		}>;
		notes?: ZohoBillingQuotesNotesInput;
		terms?: ZohoBillingQuotesTermsInput;
		shipping_charge?: ZohoBillingQuotesShippingChargeInput;
		adjustment?: ZohoBillingQuotesAdjustmentInput;
		adjustment_description?: ZohoBillingQuotesAdjustmentDescriptionInput;
		tax_id?: ZohoBillingQuotesTaxIdInput;
		tax_exemption_id?: ZohoBillingQuotesTaxExemptionIdInput;
		tax_authority_id?: ZohoBillingQuotesTaxAuthorityIdInput;
		avatax_use_code?: ZohoBillingQuotesAvataxUseCodeInput;
		avatax_tax_code?: ZohoBillingQuotesAvataxTaxCodeInput;
		avatax_exempt_no?: ZohoBillingQuotesAvataxExemptNoInput;
		vat_treatment?: ZohoBillingQuotesVatTreatmentInput;
		project_id?: ZohoBillingQuotesProjectIdInput;
		trial_days?: ZohoBillingQuotesTrialDaysInput;
		can_charge_setup_fee_immediately?: ZohoBillingQuotesCanChargeSetupFeeImmediatelyInput;
		coupon_code?: ZohoBillingQuotesCouponCodeInput;
		billing_cycles?: ZohoBillingQuotesBillingCyclesInput;
		auto_collect?: ZohoBillingQuotesAutoCollectInput;
		payment_options?: ZohoBillingQuotesPaymentOptionsInput;
		end_of_term?: ZohoBillingQuotesEndOfTermInput;
	};
	'quotes.updateComment': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
		/** Unique identifier of the comment. */
		comment_id: string;
		/** A short note on the quote */
		description?: string;
		/** Boolean to show the comments to contacts in portal. */
		show_comment_to_clients?: boolean;
	};
	'quotes.updateTemplate': {
		/** Unique identifier of the estimate. */
		estimate_id: string;
		organization_id: string;
		/** Unique identifier of the estimate template. */
		template_id: string;
	};
	'recurringExpenses.createRecurringExpense': {
		organization_id: string;
		account_id: ZohoBillingRecurringExpensesAccountIdInput;
		recurrence_name: ZohoBillingRecurringExpensesRecurrenceNameInput;
		start_date: ZohoBillingRecurringExpensesStartDateInput;
		gst_no?: ZohoBillingRecurringExpensesGstNoInput;
		source_of_supply?: ZohoBillingRecurringExpensesSourceOfSupplyInput;
		destination_of_supply?: ZohoBillingRecurringExpensesDestinationOfSupplyInput;
		reverse_charge_tax_id?: ZohoBillingRecurringExpensesReverseChargeTaxIdInput;
		custom_fields?: ZohoBillingRecurringExpensesCustomFieldsInput;
		line_items?: ZohoBillingRecurringExpensesLineItemsInput;
		end_date?: ZohoBillingRecurringExpensesEndDateInput;
		recurrence_frequency: ZohoBillingRecurringExpensesRecurrenceFrequencyInput;
		repeat_every: ZohoBillingRecurringExpensesRepeatEveryInput;
		amount: ZohoBillingRecurringExpensesAmountInput;
		vat_treatment?: ZohoBillingRecurringExpensesVatTreatmentInput;
		product_type?: ZohoBillingRecurringExpensesProductTypeInput;
		acquisition_vat_id?: ZohoBillingRecurringExpensesAcquisitionVatIdInput;
		reverse_charge_vat_id?: ZohoBillingRecurringExpensesReverseChargeVatIdInput;
		tax_id?: ZohoBillingRecurringExpensesTaxIdInput;
		is_inclusive_tax?: ZohoBillingRecurringExpensesIsInclusiveTaxInput;
		is_billable?: ZohoBillingRecurringExpensesIsBillableInput;
		customer_id?: ZohoBillingRecurringExpensesCustomerIdInput;
		project_id?: ZohoBillingRecurringExpensesProjectIdInput;
		currency_id?: ZohoBillingRecurringExpensesCurrencyIdInput;
		exchange_rate?: ZohoBillingRecurringExpensesExchangeRateInput;
	};
	'recurringExpenses.deleteRecurringExpense': {
		/** Unique identifier of the recurring expense. */
		recurring_expense_id: string;
		organization_id: string;
	};
	'recurringExpenses.getRecurringExpense': {
		/** Unique identifier of the recurring expense. */
		recurring_expense_id: string;
		organization_id: string;
	};
	'recurringExpenses.listChildExpensesRecurringExpense': {
		/** Unique identifier of the recurring expense. */
		recurring_expense_id: string;
		organization_id: string;
		/** Sort expenses.Allowed Values <code>next_expense_date</code>, <code>account_name</code>, <code>total</code>, <code>last_created_date</code>, <code>recurrence_name</code>, <code>customer_name</code> and <code>created_time</code> */
		sort_column?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'recurringExpenses.listRecurringExpenseHistory': {
		/** Unique identifier of the recurring expense. */
		recurring_expense_id: string;
		organization_id: string;
	};
	'recurringExpenses.listRecurringExpenses': {
		organization_id: string;
		/** Search recurring expenses by recurring expense name. Variants: <code>recurrence_name_startswith</code> and <code>recurrence_name_contains</code>. <code>Maximum length [100]</code> */
		recurrence_name?: string;
		/** Search recurring expenses by date on when last expense was generated. Variants: <code>last_created_date_start</code>, <code>last_created_date_end</code>, <code>last_created_date_before</code> and <code>last_created_date_after</code> . <code>Format [yyyy-mm-dd]</code> */
		last_created_date?: string;
		/** Search recurring expenses by date on which next expense will be generated. Variants: <code>next_expense_date_start</code>, <code>next_expense_date_end</code>, <code>next_expense_date_before</code> and <code>next_expense_date_after</code> . <code>Format [yyyy-mm-dd]</code> */
		next_expense_date?: string;
		/** Search expenses by expense status. Allowed Values <code>active</code>, <code>stopped</code> and <code>expired</code> */
		status?: string;
		/** Unique ID of an account */
		account_id?: string;
		/** Search expenses by expense account name. Variants <code>account_name_startswith</code> and <code>account_name_contains</code> . <code>Maximum length [100]</code> */
		account_name?: string;
		/** Search expenses by amount. Variants: <code>amount_less_than</code>, <code>amount_less_equals</code>, <code>amount_greater_than</code> and <code>amount_greater_than</code> */
		amount?: number;
		/** Search expenses by customer name. Variants: <code>customer_name_startswith</code> and <code>customer_name_contains</code> . <code>Maximum length [100]</code> */
		customer_name?: string;
		/** Search expenses by customer id. */
		customer_id?: string;
		/** Search expenses by paid through account id. */
		paid_through_account_id?: string;
		/** Filter expenses by expense status. Allowed Values <code>Status.All</code>, <code>Status.Active</code>, <code>Status.Expired</code> and <code>Status.Stopped</code> */
		filter_by?: string;
		/** Search expenses by account name or description or <code>customer name</code> or <code>vendor name</code>. <code>Maximum length [100]</code> . */
		search_text?: string;
		/** Sort expenses.Allowed Values <code>next_expense_date</code>, <code>account_name</code>, <code>total</code>, <code>last_created_date</code>, <code>recurrence_name</code>, <code>customer_name</code> and <code>created_time</code> */
		sort_column?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'recurringExpenses.resumeRecurringExpense': {
		/** Unique identifier of the recurring expense. */
		recurring_expense_id: string;
		organization_id: string;
	};
	'recurringExpenses.stopRecurringExpense': {
		/** Unique identifier of the recurring expense. */
		recurring_expense_id: string;
		organization_id: string;
	};
	'recurringExpenses.updateRecurringExpense': {
		/** Unique identifier of the recurring expense. */
		recurring_expense_id: string;
		organization_id: string;
		account_id: ZohoBillingRecurringExpensesAccountIdInput;
		recurrence_name: ZohoBillingRecurringExpensesRecurrenceNameInput;
		start_date: ZohoBillingRecurringExpensesStartDateInput;
		gst_no?: ZohoBillingRecurringExpensesGstNoInput;
		source_of_supply?: ZohoBillingRecurringExpensesSourceOfSupplyInput;
		destination_of_supply?: ZohoBillingRecurringExpensesDestinationOfSupplyInput;
		reverse_charge_tax_id?: ZohoBillingRecurringExpensesReverseChargeTaxIdInput;
		custom_fields?: ZohoBillingRecurringExpensesCustomFieldsInput;
		line_items?: ZohoBillingRecurringExpensesLineItemsInput;
		end_date?: ZohoBillingRecurringExpensesEndDateInput;
		recurrence_frequency: ZohoBillingRecurringExpensesRecurrenceFrequencyInput;
		repeat_every: ZohoBillingRecurringExpensesRepeatEveryInput;
		amount: ZohoBillingRecurringExpensesAmountInput;
		vat_treatment?: ZohoBillingRecurringExpensesVatTreatmentInput;
		product_type?: ZohoBillingRecurringExpensesProductTypeInput;
		acquisition_vat_id?: ZohoBillingRecurringExpensesAcquisitionVatIdInput;
		reverse_charge_vat_id?: ZohoBillingRecurringExpensesReverseChargeVatIdInput;
		tax_id?: ZohoBillingRecurringExpensesTaxIdInput;
		is_inclusive_tax?: ZohoBillingRecurringExpensesIsInclusiveTaxInput;
		is_billable?: ZohoBillingRecurringExpensesIsBillableInput;
		customer_id?: ZohoBillingRecurringExpensesCustomerIdInput;
		project_id?: ZohoBillingRecurringExpensesProjectIdInput;
		currency_id?: ZohoBillingRecurringExpensesCurrencyIdInput;
		exchange_rate?: ZohoBillingRecurringExpensesExchangeRateInput;
	};
	'refunds.get': {
		/** Unique identifier of the refund. */
		refund_id: string;
		organization_id: string;
	};
	'refunds.refundCreditNote': {
		/** Unique identifier of the credit note. */
		creditnote_id: string;
		organization_id: string;
		amount: ZohoBillingRefundsAmountInput;
		description?: ZohoBillingRefundsDescriptionInput;
	};
	'refunds.refundPayment': {
		/** Unique identifier of the payment. */
		payment_id: string;
		organization_id: string;
		amount: ZohoBillingRefundsAmountInput;
		description?: ZohoBillingRefundsDescriptionInput;
	};
	'reportingTags.createReportingTag': {
		organization_id: string;
		tag_name: ZohoBillingReportingTagsTagNameInput;
		description?: ZohoBillingReportingTagsDescriptionInput;
		is_mandatory?: ZohoBillingReportingTagsIsMandatoryInput;
		entities: ZohoBillingReportingTagsEntitiesInput;
		multi_preference_entities: ZohoBillingReportingTagsMultiPreferenceEntitiesInput;
	};
	'reportingTags.deleteReportingTag': {
		/** ID of the reporting tag */
		tag_id: string;
		organization_id: string;
	};
	'reportingTags.listReportingTagOptionsWithCriteria': {
		/** ID of the reporting tag */
		tag_id: string;
		organization_id: string;
	};
	'reportingTags.listReportingTags': {
		organization_id: string;
	};
	'reportingTags.markReportingTagAsActive': {
		/** ID of the reporting tag */
		tag_id: string;
		organization_id: string;
	};
	'reportingTags.markReportingTagAsInactive': {
		/** ID of the reporting tag */
		tag_id: string;
		organization_id: string;
	};
	'reportingTags.markReportingTagOptionAsDefault': {
		/** ID of the reporting tag */
		tag_id: string;
		/** ID of the option to be marked as default. If this parameter is not sent or sent empty, the current default option of the tag will be removed. */
		default_option_id: ZohoBillingReportingTagsOptionIdInput;
		organization_id: string;
	};
	'reportingTags.reorderReportingTags': {
		organization_id: string;
		/** List of reporting tag IDs in the desired order */
		tags?: Array<ZohoBillingReportingTagsTagIdInput>;
	};
	'reportingTags.updateReportingTag': {
		/** ID of the reporting tag */
		tag_id: string;
		organization_id: string;
		tag_name: ZohoBillingReportingTagsTagNameInput;
		description?: ZohoBillingReportingTagsDescriptionInput;
		is_mandatory?: ZohoBillingReportingTagsIsMandatoryInput;
		entities: ZohoBillingReportingTagsEntitiesInput;
		multi_preference_entities: ZohoBillingReportingTagsMultiPreferenceEntitiesInput;
	};
	'reportingTags.updateReportingTagCriteria': {
		/** ID of the reporting tag */
		tag_id: string;
		organization_id: string;
		criteria_tags: ZohoBillingReportingTagsCriteriaTagsInput;
		options: ZohoBillingReportingTagsCriteriaOptionsInput;
	};
	'reportingTags.updateReportingTagOptions': {
		/** ID of the reporting tag */
		tag_id: string;
		organization_id: string;
		/** List of options for the reporting tag. */
		options: Array<{
			option_name?: ZohoBillingReportingTagsOptionNameInput;
			option_id?: ZohoBillingReportingTagsOptionIdInput;
			is_active?: ZohoBillingReportingTagsOptionIsActiveInput;
			is_default?: ZohoBillingReportingTagsOptionIsDefaultInput;
			/** Child options of an option */
			children?: Array<{
				/** Option ID */
				option_id?: string;
				/** Option Name */
				option_name?: string;
				is_active?: ZohoBillingReportingTagsOptionIsActiveInput;
				is_default?: ZohoBillingReportingTagsOptionIsDefaultInput;
			}>;
		}>;
	};
	'settings.getChurnMessagePreferences': {
		organization_id: string;
	};
	'settings.listTaxAuthorities': {
		organization_id: string;
	};
	'settings.listTaxExemptions': {
		organization_id: string;
	};
	'settings.listTaxes': {
		organization_id: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'subscriptions.addChargeTo': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		amount: ZohoBillingSubscriptionAmountInput;
		/** Make a note of why the customer was charged so that if can be used for any future reference. */
		description?: string;
		tags?: ZohoBillingSubscriptionTagsInput;
		item_custom_fields?: ZohoBillingSubscriptionItemCustomFieldsInput;
		/** Account ID which the add charge is associated. */
		account_id?: string;
		/** When the value is given as true, the charges will be put as unbilled. If the subscription already has unbilled-charges, this will be added as another line item to it. The unbilled charge can be converted to invoice at any later point of time. */
		add_to_unbilled_charges?: boolean;
	};
	'subscriptions.addContactPersonTo': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** List of contact person objects. Each object contains <code>contactperson_id</code>. */
		contactpersons: Array<{
			contactperson_id: ZohoBillingSubscriptionContactpersonIdInput;
			communication_preference?: ZohoBillingSubscriptionCommunicationPreferenceInput;
		}>;
	};
	'subscriptions.addNotes': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** Small description about the note. */
		description: string;
	};
	'subscriptions.applyCouponTo': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** Unique code of the coupon. */
		coupon_code: string;
	};
	'subscriptions.buyOneTimeAddon': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons: Array<{
			addon_code: ZohoBillingSubscriptionAddonCodeInput;
			/** Required quantity of the chosen addon. */
			quantity?: number;
			tags?: ZohoBillingSubscriptionTagsInput;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFieldsInput;
			/** A value can be provided here if the per unit addon price has to be overridden for this subscription. */
			price?: number;
			/** Unique ID of Tax or Tax Group that must be associated with the addon. <code>tax_id</code> must be empty for applying tax Exemption. */
			tax_id?: string;
			/** Unique ID of the tax exemption applied for the addon. To apply tax exemption also include tax_id as empty string. */
			tax_exemption_id?: string;
			/** Unique Code of the tax exemption applied for the addon. To apply tax exemption also include tax_id as empty string. */
			tax_exemption_code?: string;
			product_type?: ZohoBillingSubscriptionProductTypeInput;
		}>;
		exchange_rate?: ZohoBillingSubscriptionExchangeRateInput;
		/** The coupon code of the coupon which is to be applied to the one-time addon. */
		coupon_code?: string;
		/** When the value is given as true, the charges for the add-on will be put as unbilled. If the subscription already has unbilled-charges, this will be added as another line item to it. The unbilled charge can be converted to invoice at any later point of time. */
		add_to_unbilled_charges?: boolean;
	};
	'subscriptions.cancel': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** If `cancel_at_end` is set to <strong>true</strong> then the `status` of the subscription is changed to <strong>non_renewing</strong> and if it is <strong>false</strong>, the `status` would be <strong>cancelled</strong>. */
		cancel_at_end?: boolean;
		/** Reason for cancelling the subscription. */
		reason?: string;
		/** Set to true to cancel at end of current term, false to cancel immediately. */
		body_cancel_at_end?: boolean;
	};
	'subscriptions.create': {
		organization_id: string;
		/** When the value is given as true, the subscription would be created and charges for the current billing cycle will be put as unbilled. This can be converted to invoice at any later point of time. */
		add_to_unbilled_charges?: boolean;
		/** Customer object of the customer for whom you want to create a subscription. Each object contains <code>display_name</code>, <code>company_name</code>, <code>first_name</code>, <code>last_name</code>, <code>email</code>, <code>fax</code>, <code>currency_code</code> and <code>billing_address</code>. */
		customer: {
			display_name: ZohoBillingSubscriptionDisplayNameInput;
			salutation?: ZohoBillingSubscriptionSalutationInput;
			first_name?: ZohoBillingSubscriptionFirstNameInput;
			last_name?: ZohoBillingSubscriptionLastNameInput;
			email: ZohoBillingSubscriptionEmailInput;
			company_name?: ZohoBillingSubscriptionCompanyNameInput;
			billing_address?: ZohoBillingSubscriptionBillingAddressInput;
			shipping_address?: ZohoBillingSubscriptionShippingAddressInput;
			payment_terms?: ZohoBillingSubscriptionPaymentTermsInput;
			payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabelInput;
			/** Additional fields for the invoices. */
			custom_fields?: Array<{
				label: ZohoBillingSubscriptionLabelInput;
				value: ZohoBillingSubscriptionValueInput;
			}>;
			place_of_contact?: ZohoBillingSubscriptionPlaceOfContactInput;
			gst_no?: ZohoBillingSubscriptionGstNoInput;
			gst_treatment?: ZohoBillingSubscriptionGstTreatmentInput;
			vat_treatment?: ZohoBillingSubscriptionVatTreatmentInput;
			vat_reg_no?: ZohoBillingSubscriptionVatRegNoInput;
			country_code?: ZohoBillingSubscriptionCountryCodeInput;
			is_taxable?: ZohoBillingSubscriptionIsTaxableInput;
			tax_id?: ZohoBillingSubscriptionTaxIdInput;
			tax_authority_id?: ZohoBillingSubscriptionTaxAuthorityIdInput;
			tax_authority_name?: ZohoBillingSubscriptionTaxAuthorityNameInput;
			tax_exemption_id?: ZohoBillingSubscriptionTaxExemptionIdInput;
			tax_exemption_code?: ZohoBillingSubscriptionTaxExemptionCodeInput;
		};
		/** Customer ID of the customer for whom a subscription needs to be created. */
		customer_id: string;
		payment_terms?: ZohoBillingSubscriptionPaymentTermsInput;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabelInput;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			label?: ZohoBillingSubscriptionLabelInput;
			value?: ZohoBillingSubscriptionValueInput;
		}>;
		contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociatedPayloadInput;
		/** Enter the card_id of the card which has to be updated. Must be a valid card ID belonging to the customer in this request. */
		card_id: string;
		starts_at?: ZohoBillingSubscriptionStartsAtInput;
		exchange_rate?: ZohoBillingSubscriptionExchangeRateInput;
		place_of_supply?: ZohoBillingSubscriptionPlaceOfSupplyInput;
		shipping_gst_no?: ZohoBillingSubscriptionShippingGstNoInput;
		shipping_trader_name?: ZohoBillingSubscriptionShippingTraderNameInput;
		shipping_legal_name?: ZohoBillingSubscriptionShippingLegalNameInput;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan: {
			plan_code: ZohoBillingSubscriptionPlanCodeInput;
			plan_description?: ZohoBillingSubscriptionPlanDescriptionInput;
			price?: ZohoBillingSubscriptionPriceInput;
			setup_fee?: ZohoBillingSubscriptionSetupFeeInput;
			setup_fee_tax_id?: ZohoBillingSubscriptionSetupFeeTaxIdInput;
			tags?: ZohoBillingSubscriptionTagsInput;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFieldsInput;
			quantity?: ZohoBillingSubscriptionQuantityInput;
			/** Unique ID of Tax or Tax Group that must be associated with the plan. <code>tax_id</code> must be empty for applying tax Exemption. */
			tax_id?: string;
			tax_exemption_id?: ZohoBillingSubscriptionTaxExemptionIdInput;
			tax_exemption_code?: ZohoBillingSubscriptionTaxExemptionCodeInput;
			tds_tax_id?: ZohoBillingSubscriptionTdsTaxIdInput;
			sat_item_key_code?: ZohoBillingSubscriptionSatItemKeyCodeInput;
			unitkey_code?: ZohoBillingSubscriptionUnitkeyCodeInput;
			setup_fee_tax_exemption_id?: ZohoBillingSubscriptionSetupFeeTaxExemptionIdInput;
			setup_fee_tax_exemption_code?: ZohoBillingSubscriptionSetupFeeTaxExemptionCodeInput;
			exclude_trial?: ZohoBillingSubscriptionExcludeTrialInput;
			exclude_setup_fee?: ZohoBillingSubscriptionExcludeSetupFeeInput;
			billing_cycles?: ZohoBillingSubscriptionBillingCyclesInput;
			trial_days?: ZohoBillingSubscriptionTrialDaysInput;
		};
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code: ZohoBillingSubscriptionAddonCodeInput;
			addon_description?: ZohoBillingSubscriptionAddonDescriptionInput;
			price?: ZohoBillingSubscriptionPriceInput;
			/** Required quantity of the chosen addon. */
			quantity?: number;
			tags?: ZohoBillingSubscriptionTagsInput;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFieldsInput;
			/** Unique ID of Tax or Tax Group that must be associated with the addon. <code>tax_id</code> must be empty for applying tax Exemption. */
			tax_id?: string;
			tax_exemption_id?: ZohoBillingSubscriptionTaxExemptionIdInput;
			tax_exemption_code?: ZohoBillingSubscriptionTaxExemptionCodeInput;
			tds_tax_id?: ZohoBillingSubscriptionTdsTaxIdInput;
			sat_item_key_code?: ZohoBillingSubscriptionSatItemKeyCodeInput;
			unitkey_code?: ZohoBillingSubscriptionUnitkeyCodeInput;
		}>;
		coupon_code?: ZohoBillingSubscriptionCouponCodeInput;
		auto_collect?: ZohoBillingSubscriptionAutoCollectInput;
		reference_id?: ZohoBillingSubscriptionReferenceIdInput;
		salesperson_name?: ZohoBillingSubscriptionSalespersonNameInput;
		/** List of payment gateways configured for the customer. */
		payment_gateways?: Array<{
			/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
			payment_gateway?: string;
		}>;
		create_backdated_invoice?: ZohoBillingSubscriptionCreateBackdatedInvoiceInput;
		can_charge_setup_fee_immediately?: ZohoBillingSubscriptionCanChargeSetupFeeImmediatelyInput;
		template_id?: ZohoBillingSubscriptionTemplateIdInput;
		cfdi_usage?: ZohoBillingSubscriptionCfdiUsageInput;
		allow_partial_payments?: ZohoBillingSubscriptionAllowPartialPaymentsInput;
		account_id: ZohoBillingSubscriptionAccountIdInput;
		subscription_estimate_id?: ZohoBillingSubscriptionSubscriptionEstimateIdInput;
	};
	'subscriptions.delete': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
	};
	'subscriptions.deleteManyScheduledChanges': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
	};
	'subscriptions.deleteNotes': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** Unique identifier of the note. */
		note_id: string;
	};
	'subscriptions.disableMeteredBilling': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
	};
	'subscriptions.enableMeteredBilling': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
	};
	'subscriptions.extendBillingCycle': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** Number of billing cycles to extend the subscription by. */
		billing_cycles?: number;
		/** Payment details to record along with the extension. */
		payment?: {
			/** Amount received for the payment. */
			amount?: number;
			/** Mode of payment. */
			payment_mode?: string;
			/** Date of the payment. Format: <code>yyyy-MM-dd</code>. */
			date?: string;
			/** Description for the payment. */
			description?: string;
			/** Reference number for the payment. */
			reference_number?: string;
			/** Unique identifier of the account to which the payment is deposited. */
			deposit_to_account_id?: string;
		};
	};
	'subscriptions.get': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
	};
	'subscriptions.getCustomFields': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
	};
	'subscriptions.list': {
		organization_id: string;
		/** Filter subscriptions belonging to a specific customer. */
		customer_id?: string;
		/** Filter subscriptions by reference number. Returns subscriptions whose reference number contains the given value. */
		reference_contains?: string;
		/** The possible values for SubscriptionStatus are <code>SubscriptionStatus.All</code>, <code>SubscriptionStatus.ACTIVE</code>, <code>SubscriptionStatus.LIVE</code>, <code>SubscriptionStatus.FUTURE</code>, <code>SubscriptionStatus.TRIAL</code>, <code>SubscriptionStatus.PAST_DUE</code>,… */
		filter_by?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'subscriptions.listNotes': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** Sort the notes. Allowed value: <code>commented_time</code>. */
		sort_column?: string;
	};
	'subscriptions.listRecentActivities': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'subscriptions.pause': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** Date on which the subscription should be paused. */
		pause_at: string;
		/** Reason for pausing the subscription. */
		reason: string;
	};
	'subscriptions.postponeRenewal': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		renewal_at: ZohoBillingSubscriptionRenewalAtInput;
	};
	'subscriptions.reactivate': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** This subscription will stay active for the specified number of billing cycles after it has been reactivated. Pass <code>-1</code> for the subscription to never expire. */
		billing_cycle: number;
		/** Reason for reactivating the subscription. */
		reason?: string;
	};
	'subscriptions.removeCard': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
	};
	'subscriptions.removeCouponFrom': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
	};
	'subscriptions.resume': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** Date on which the subscription should resume. */
		resume_at: string;
		/** Reason for resuming the subscription. */
		reason: string;
	};
	'subscriptions.setAutoCollectMode': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** auto_collect is set to true for creating an online subscription which will charge the customer's card automatically on every renewal. To create an offline subscriptions, set auto_collect to false. */
		auto_collect: boolean;
	};
	'subscriptions.update': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** Enter the card_id of the card which has to be updated. */
		card_id: string;
		exchange_rate?: ZohoBillingSubscriptionExchangeRateInput;
		shipping_gst_no?: ZohoBillingSubscriptionShippingGstNoInput;
		shipping_trader_name?: ZohoBillingSubscriptionShippingTraderNameInput;
		shipping_legal_name?: ZohoBillingSubscriptionShippingLegalNameInput;
		/** Plan object for which the subscription is to be created. This contains <code>plan_code</code>, <code>name</code>, <code>price</code>, <code>quantity</code>. */
		plan: {
			plan_code: ZohoBillingSubscriptionPlanCodeInput;
			plan_description?: ZohoBillingSubscriptionPlanDescriptionInput;
			price?: ZohoBillingSubscriptionPriceInput;
			setup_fee?: ZohoBillingSubscriptionSetupFeeInput;
			quantity?: ZohoBillingSubscriptionQuantityInput;
			tags?: ZohoBillingSubscriptionTagsInput;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFieldsInput;
			/** Unique ID of Tax or Tax Group that must be associated with the plan. <code>tax_id</code> must be empty for applying tax Exemption. */
			tax_id?: string;
			tax_exemption_id?: ZohoBillingSubscriptionTaxExemptionIdInput;
			tax_exemption_code?: ZohoBillingSubscriptionTaxExemptionCodeInput;
			tds_tax_id?: ZohoBillingSubscriptionTdsTaxIdInput;
			sat_item_key_code?: ZohoBillingSubscriptionSatItemKeyCodeInput;
			unitkey_code?: ZohoBillingSubscriptionUnitkeyCodeInput;
			setup_fee_tax_exemption_id?: ZohoBillingSubscriptionSetupFeeTaxExemptionIdInput;
			setup_fee_tax_exemption_code?: ZohoBillingSubscriptionSetupFeeTaxExemptionCodeInput;
			exclude_trial?: ZohoBillingSubscriptionExcludeTrialInput;
			exclude_setup_fee?: ZohoBillingSubscriptionExcludeSetupFeeInput;
			billing_cycles?: ZohoBillingSubscriptionBillingCyclesInput;
			trial_days?: ZohoBillingSubscriptionTrialDaysInput;
		};
		/** List of addon objects which are to be included in the subscription. Each object contains <code>addon_code</code>, <code>name</code>, <code>price</code> and <code>quantity</code>. */
		addons?: Array<{
			addon_code: ZohoBillingSubscriptionAddonCodeInput;
			addon_description?: ZohoBillingSubscriptionAddonDescriptionInput;
			price?: ZohoBillingSubscriptionPriceInput;
			/** Required quantity of the chosen addon. */
			quantity?: number;
			tags?: ZohoBillingSubscriptionTagsInput;
			item_custom_fields?: ZohoBillingSubscriptionItemCustomFieldsInput;
			/** Unique ID of Tax or Tax Group that must be associated with the addon. <code>tax_id</code> must be empty for applying tax Exemption. */
			tax_id?: string;
			tax_exemption_id?: ZohoBillingSubscriptionTaxExemptionIdInput;
			tax_exemption_code?: ZohoBillingSubscriptionTaxExemptionCodeInput;
			tds_tax_id?: ZohoBillingSubscriptionTdsTaxIdInput;
			sat_item_key_code?: ZohoBillingSubscriptionSatItemKeyCodeInput;
			unitkey_code?: ZohoBillingSubscriptionUnitkeyCodeInput;
		}>;
		auto_collect?: ZohoBillingSubscriptionAutoCollectInput;
		coupon_code?: ZohoBillingSubscriptionCouponCodeInput;
		reference_id?: ZohoBillingSubscriptionReferenceIdInput;
		salesperson_id?: ZohoBillingSubscriptionSalespersonIdInput;
		salesperson_name?: ZohoBillingSubscriptionSalespersonNameInput;
		end_of_term?: ZohoBillingSubscriptionEndOfTermInput;
		contact_persons_associated?: ZohoBillingSubscriptionContactPersonsAssociatedPayloadInput;
		payment_terms?: ZohoBillingSubscriptionPaymentTermsInput;
		payment_terms_label?: ZohoBillingSubscriptionPaymentTermsLabelInput;
		/** List of payment gateways configured for the customer. */
		payment_gateways?: Array<{
			/** Payment gateway associated with the subscription.Supported payment gateway values <code>test_gateway</code>, <code>payflow_pro</code>, <code>stripe</code>, <code>2checkout</code>, <code>authorize_net</code>, <code>payments_pro</code>, <code>forte</code>, <code>worldpay</code>, <code>wepay</code>. */
			payment_gateway?: string;
		}>;
		/** Additional fields for the invoices. */
		custom_fields?: Array<{
			index?: ZohoBillingSubscriptionIndexInput;
			label?: ZohoBillingSubscriptionLabelInput;
			value?: ZohoBillingSubscriptionValueInput;
			data_type?: ZohoBillingSubscriptionDataTypeInput;
		}>;
		template_id?: ZohoBillingSubscriptionTemplateIdInput;
		can_charge_setup_fee_immediately?: ZohoBillingSubscriptionCanChargeSetupFeeImmediatelyInput;
		cfdi_usage?: ZohoBillingSubscriptionCfdiUsageInput;
		allow_partial_payments?: ZohoBillingSubscriptionAllowPartialPaymentsInput;
		customer_id: ZohoBillingSubscriptionCustomerIdInput;
		account_id: ZohoBillingSubscriptionAccountIdInput;
		subscription_estimate_id?: ZohoBillingSubscriptionSubscriptionEstimateIdInput;
	};
	'subscriptions.updateCard': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		card_id: ZohoBillingSubscriptionCardIdInput;
		auto_collect?: ZohoBillingSubscriptionAutoCollectInput;
	};
	'subscriptions.updateCustomFieldsIn': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** List of custom fields to update. */
		custom_fields: Array<{
			label: ZohoBillingSubscriptionLabelInput;
			value: ZohoBillingSubscriptionValueInput;
		}>;
	};
	'subscriptions.updatePlanDescriptionIn': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** Unique code of the plan. */
		plan_code: string;
		/** Make a note of why the customer was charged so that if can be used for any future reference. */
		description: string;
	};
	'subscriptions.updateReference': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** A string of your choice is required to easily identify and keep track of your subscriptions. */
		reference_id: string;
	};
	'subscriptions.updateSalesperson': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
		/** Unique Id of the sales person assigned for the subscription. */
		salesperson_id: string;
		salesperson_name: ZohoBillingSubscriptionSalespersonNameInput;
	};
	'subscriptions.viewScheduledChanges': {
		/** The numeric ID of the subscription. Obtain it from the Subscriptions API (GET /subscriptions) or the Create Subscription response. */
		subscription_id: string;
		organization_id: string;
	};
	'tasks.add': {
		organization_id: string;
		task_id?: ZohoBillingTasksTaskIdInput;
		owner_ids?: ZohoBillingTasksOwnerIdsInput;
		owner_id?: ZohoBillingTasksOwnerIdInput;
		task_type?: ZohoBillingTasksTaskTypeInput;
		title?: ZohoBillingTasksTitleInput;
		due_date?: ZohoBillingTasksDueDateInput;
		contact_type?: ZohoBillingTasksContactTypeInput;
		contact_id?: ZohoBillingTasksContactIdInput;
		can_push?: ZohoBillingTasksCanPushInput;
		related_entity_type?: ZohoBillingTasksRelatedEntityTypeInput;
		related_entity_id?: ZohoBillingTasksRelatedEntityIdInput;
		related_sub_entity_type?: ZohoBillingTasksRelatedSubEntityTypeInput;
		related_sub_entity_id?: ZohoBillingTasksRelatedSubEntityIdInput;
		status?: ZohoBillingTasksStatusInput;
		billing_type?: ZohoBillingTasksBillingTypeInput;
		is_billable?: ZohoBillingTasksIsBillableInput;
		task_rate?: ZohoBillingTasksTaskRateInput;
		completion_percentage?: ZohoBillingTasksCompletionPercentageInput;
		priority?: ZohoBillingTasksPriorityInput;
		send_email_notification?: ZohoBillingTasksSendEmailNotificationInput;
		mail_id?: ZohoBillingTasksMailIdInput;
		email_account_type?: ZohoBillingTasksEmailAccountTypeInput;
		email_folder_id?: ZohoBillingTasksEmailFolderIdInput;
		email_account_id?: ZohoBillingTasksEmailAccountIdInput;
		mail_attachments?: ZohoBillingTasksMailAttachmentsInput;
		reminder?: ZohoBillingTasksReminderInput;
		task_description?: ZohoBillingTasksTaskDescriptionInput;
		/** List of custom fields to be associated with the task. */
		custom_fields?: Array<{
			/** ID of the custom field. */
			customfield_id?: string;
			/** Index of the custom field. */
			index?: number;
			/** Label of the custom field. */
			label?: string;
			/** Value of the custom field. */
			value?: string;
			/** Formatted value of the custom field. */
			value_formatted?: string;
			/** Name of the custom field. */
			api_name?: string;
		}>;
		due_after?: ZohoBillingTasksDueAfterInput;
		template_id?: ZohoBillingTasksTemplateIdInput;
		task_number?: ZohoBillingTasksTaskNumberInput;
		task_number_prefix?: ZohoBillingTasksTaskNumberPrefixInput;
		task_number_suffix?: ZohoBillingTasksTaskNumberSuffixInput;
		recurring_task_id?: ZohoBillingTasksRecurringTaskIdInput;
		is_sub_task?: ZohoBillingTasksIsSubTaskInput;
		parent_id?: ZohoBillingTasksParentIdInput;
		dependencies?: ZohoBillingTasksDependenciesInput;
		/** List of tags to be associated with the task. */
		entity_tags?: Array<{
			/** Name of the tag. */
			name?: string;
			/** Color code of the tag. */
			color?: string;
		}>;
	};
	'tasks.addAttachmentTo': {
		/** ID of the task for which the attachment has to be added. */
		task_id: string;
		organization_id: string;
		/** The file to be attached.Allowed Extensions: <code>gif</code>, <code>png</code>, <code>jpeg</code>, <code>jpg</code>, <code>bmp</code>, <code>pdf</code>, <code>xls</code>, <code>xlsx</code>, <code>doc</code>, <code>docx</code>, <code>xml</code>, <code>csv</code>, <code>txt</code>,… */
		attachment?: FileInput;
	};
	'tasks.addCommentTo': {
		/** ID of the task for which the comment has to be added. */
		task_id: string;
		organization_id: string;
		/** Description of the comment. */
		description: string;
	};
	'tasks.delete': {
		/** ID of the task to be fetched/updated/deleted. */
		task_id: string;
		organization_id: string;
	};
	'tasks.deleteComment': {
		/** ID of the task for which the comment has to be deleted. */
		task_id: string;
		/** ID of the comment to be deleted. */
		comment_id: string;
		organization_id: string;
	};
	'tasks.deleteDocument': {
		/** ID of the task for which the document is associated. */
		task_id: string;
		/** ID of the document associated with the task. */
		document_id: string;
		organization_id: string;
		/** Indicates whether the document should be unassociated from the task. Allowed values are <code>true</code> and <code>false</code>. */
		un_associate?: boolean;
	};
	'tasks.deleteManyMultiple': {
		organization_id: string;
		/** Comma separated list of task IDs to be deleted. */
		task_ids: string;
	};
	'tasks.get': {
		/** ID of the task to be fetched/updated/deleted. */
		task_id: string;
		organization_id: string;
	};
	'tasks.getDocument': {
		/** ID of the task for which the document is associated. */
		task_id: string;
		/** ID of the document associated with the task. */
		document_id: string;
		organization_id: string;
		/** Size of the image to be fetched. Allowed values are <code>xlarge</code>, <code>large</code>, <code>small</code> and <code>tiny</code>. */
		image_size?: string;
		/** Indicate whether the document should be displayed inline. Allowed values are <code>true</code> and <code>false</code>. */
		inline?: boolean;
		/** Indicates whether the document should be printed. Allowed values are <code>true</code> and <code>false</code>. */
		print?: boolean;
	};
	'tasks.list': {
		organization_id: string;
		/** Search tasks by entity ID. */
		entity_id?: string;
		/** Search tasks by sub entity ID. */
		sub_entity_id?: string;
		/** Search tasks by owner ID. */
		owner_id?: string;
		/** Search tasks by contact ID. */
		contact_id?: string;
		/** Search tasks by client ID. */
		client_id?: string;
		/** Search tasks by status. Allowed values are <code>open</code>, <code>ongoing</code>, <code>yet_to_started</code>, <code>in_progress</code>, <code>completed</code>, <code>deferred</code>, <code>waiting_for_input</code> and <code>any custom status</code> */
		status?: string;
		/** Search tasks by parent status. Allowed formats are <code>parent_status</code>, <code>parent_status_equal</code> and <code>parent_status_not_equal</code>. Allowed values are <code>open</code>, <code>ongoing</code> and <code>completed</code> */
		parent_status?: string;
		/** Search tasks based on a search text. */
		search_text?: string;
		/** Search tasks by priority of the task. Allowed values are <code>normal</code>, <code>low</code>, <code>high</code>, <code>lowest</code> and <code>highest</code>. */
		priority?: string;
		/** Search tasks by entity type. */
		entity_type?: string;
		/** Search tasks by their title. */
		title?: string;
		/** Search tasks their description. */
		task_description?: string;
		/** Filter overdue tasks. */
		is_overdue?: string;
		/** Search tasks by the person who created them. */
		created_by?: string;
		/** Filter accountant tasks. */
		is_accountant_task?: string;
		/** Search tasks by contact IDs separated by comma. */
		contact_ids?: string;
		/** Search tasks by client IDs separated by comma. */
		client_ids?: string;
		/** Search tasks by owner IDs separated by comma. */
		owner_ids?: string;
		/** Search tasks by start date. */
		date_start?: string;
		/** Search tasks by end date. */
		date_end?: string;
		/** Search tasks by task number. */
		task_number?: string;
		/** Sort tasks. Allowed values are <code>owner_name</code>, <code>contact_name</code>, <code>client_name</code>, <code>due_date</code>, <code>title</code>, <code>created_time</code>, <code>completion_percentage</code> and <code>task_number</code> */
		sort_column?: string;
		/** Filter tasks by status. Allowed values are <code>TaskStatus.All</code>, <code>TaskStatus.Overdue</code>, <code>TaskStatus.InProgress</code>, <code>TaskStatus.Completed</code>, <code>TaskStatus.YetToStarted</code>, <code>TaskStatus.MyPending</code>, <code>TaskStatus.DueToday</code>,… */
		filter_by?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'tasks.listComments': {
		/** ID of the task for which the comment has to be added. */
		task_id: string;
		organization_id: string;
	};
	'tasks.markAsCompleted': {
		/** ID of the task to be marked as completed. */
		task_id: string;
		organization_id: string;
	};
	'tasks.markAsOngoing': {
		/** ID of the task to be marked as ongoing. */
		task_id: string;
		organization_id: string;
	};
	'tasks.markAsOpen': {
		/** ID of the task to be marked as open. */
		task_id: string;
		organization_id: string;
	};
	'tasks.update': {
		/** ID of the task to be fetched/updated/deleted. */
		task_id: string;
		organization_id: string;
		owner_ids?: ZohoBillingTasksOwnerIdsInput;
		owner_id?: ZohoBillingTasksOwnerIdInput;
		task_type?: ZohoBillingTasksTaskTypeInput;
		title?: ZohoBillingTasksTitleInput;
		due_date?: ZohoBillingTasksDueDateInput;
		contact_type?: ZohoBillingTasksContactTypeInput;
		contact_id?: ZohoBillingTasksContactIdInput;
		can_push?: ZohoBillingTasksCanPushInput;
		related_entity_type?: ZohoBillingTasksRelatedEntityTypeInput;
		related_entity_id?: ZohoBillingTasksRelatedEntityIdInput;
		related_sub_entity_type?: ZohoBillingTasksRelatedSubEntityTypeInput;
		related_sub_entity_id?: ZohoBillingTasksRelatedSubEntityIdInput;
		status?: ZohoBillingTasksStatusInput;
		billing_type?: ZohoBillingTasksBillingTypeInput;
		is_billable?: ZohoBillingTasksIsBillableInput;
		task_rate?: ZohoBillingTasksTaskRateInput;
		completion_percentage?: ZohoBillingTasksCompletionPercentageInput;
		priority?: ZohoBillingTasksPriorityInput;
		send_email_notification?: ZohoBillingTasksSendEmailNotificationInput;
		mail_id?: ZohoBillingTasksMailIdInput;
		email_account_type?: ZohoBillingTasksEmailAccountTypeInput;
		email_folder_id?: ZohoBillingTasksEmailFolderIdInput;
		email_account_id?: ZohoBillingTasksEmailAccountIdInput;
		mail_attachments?: ZohoBillingTasksMailAttachmentsInput;
		reminder?: ZohoBillingTasksReminderInput;
		task_description?: ZohoBillingTasksTaskDescriptionInput;
		/** List of custom fields to be associated with the task. */
		custom_fields?: Array<{
			/** ID of the custom field. */
			customfield_id?: string;
			/** Index of the custom field. */
			index?: number;
			/** Label of the custom field. */
			label?: string;
			/** Value of the custom field. */
			value?: string;
			/** Formatted value of the custom field. */
			value_formatted?: string;
			/** Name of the custom field. */
			api_name?: string;
		}>;
		due_after?: ZohoBillingTasksDueAfterInput;
		template_id?: ZohoBillingTasksTemplateIdInput;
		task_number?: ZohoBillingTasksTaskNumberInput;
		task_number_prefix?: ZohoBillingTasksTaskNumberPrefixInput;
		task_number_suffix?: ZohoBillingTasksTaskNumberSuffixInput;
		recurring_task_id?: ZohoBillingTasksRecurringTaskIdInput;
		is_sub_task?: ZohoBillingTasksIsSubTaskInput;
		parent_id?: ZohoBillingTasksParentIdInput;
		dependencies?: ZohoBillingTasksDependenciesInput;
		/** List of tags to be associated with the task. */
		entity_tags?: Array<{
			/** Name of the tag. */
			name?: string;
			/** Color code of the tag. */
			color?: string;
		}>;
	};
	'tasks.updateCompletionPercentage': {
		/** ID of the task for which the completed percentage has to be updated. */
		task_id: string;
		organization_id: string;
		completion_percentage: ZohoBillingTasksCompletionPercentageInput;
	};
	'tasks.updateMultiple': {
		organization_id: string;
		/** Indicate whether the request is for bulk update. Allowed values are <code>true</code> and <code>false</code>. */
		bulk_update: boolean;
		body: ZohoBillingTasksUpdateTasksRequestInput;
	};
	'timeEntries.deleteManyMultipleTimeEntries': {
		organization_id: string;
	};
	'timeEntries.deleteTimeEntry': {
		/** Unique identifier of the time entry. */
		time_entry_id: string;
		organization_id: string;
	};
	'timeEntries.getCurrentRunningTimer': {
		organization_id: string;
	};
	'timeEntries.getTimeEntry': {
		/** Unique identifier of the time entry. */
		time_entry_id: string;
		organization_id: string;
	};
	'timeEntries.listTimeEntries': {
		organization_id: string;
		/** Date from which the time entries logged to be fetched */
		from_date?: string;
		/** Date up to which the time entries logged to be fetched */
		to_date?: string;
		/** Filter time entries by date and status. Allowed Values: <code>Date.All</code>, <code>Date.Today</code>, <code>Date.ThisWeek</code>, <code>Date.ThisMonth</code>, <code>Date.ThisQuarter</code>, <code>Date.ThisYear</code>, <code>Date.PreviousDay</code>, <code>Date.PreviousWeek</code>,… */
		filter_by?: string;
		/** Unique ID of the project */
		project_id?: string;
		/** Unique ID of the user of timesheet. */
		user_id?: string;
		/** Sort time entries. Allowed Values: <code>project_name</code>, <code>task_name</code>, <code>user_name</code>, <code>log_date</code>, <code>timer_started_at</code> and <code>customer_name</code> */
		sort_column?: string;
		/** Page number to be fetched. Default value is 1. */
		page?: number;
		/** Number of records to be fetched per page. Default value is 200. */
		per_page?: number;
	};
	'timeEntries.logTimeEntry': {
		organization_id: string;
		/** ID of the project. */
		project_id: string;
		/** ID of the task. */
		task_id: string;
		/** ID of the user. */
		user_id: string;
		/** Date on which the user spent on the task. <code>Date Format [yyyy-dd-mm]</code> */
		log_date: string;
		/** Time the user spent on this task. Either send this attribute or begin and end time attributes. <code>Time-Format [HH:mm]</code> */
		log_time?: string;
		/** Time the user started working on this task. <code>Time-Format [HH:mm]</code> */
		begin_time?: string;
		/** Time the user stopped working on this task. <code>Time-Format [HH:mm]</code> */
		end_time?: string;
		/** Whether it is billable or not. */
		is_billable?: boolean;
		/** Description of the work done. <code>Maximum length [500]</code> */
		notes?: string;
		/** Start timer. */
		start_timer?: string;
	};
	'timeEntries.startTimeEntryTimer': {
		/** Unique identifier of the time entry. */
		time_entry_id: string;
		organization_id: string;
	};
	'timeEntries.stopTimeEntryTimer': {
		organization_id: string;
	};
	'timeEntries.updateTimeEntry': {
		/** Unique identifier of the time entry. */
		time_entry_id: string;
		organization_id: string;
		/** ID of the project. */
		project_id: string;
		/** ID of the task. */
		task_id: string;
		/** ID of the user. */
		user_id: string;
		/** Date on which the user spent on the task. <code>Date Format [yyyy-mm-dd]</code> */
		log_date: string;
		/** Time the user spent on this task. Either send this attribute or begin and end time attributes. <code>Time Format [HH:mm]</code> */
		log_time?: string;
		/** Time the user started working on this task. <code>Time Format [HH:mm]</code> */
		begin_time?: string;
		/** Time the user stopped working on this task. <code>Time Format [HH:mm]</code> */
		end_time?: string;
		/** Whether it is billable or not. */
		is_billable?: boolean;
		/** Description of the work done. <code>Maximum length [500]</code> */
		notes?: string;
		/** Start timer. */
		start_timer?: string;
	};
	'unbilledCharges.convertUnbilledChargeToInvoice': {
		/** Unique identifier of the unbilled charge. */
		unbilled_charge_id: string;
		organization_id: string;
	};
	'unbilledCharges.deleteUnbilledCharge': {
		/** Unique identifier of the unbilled charge. */
		unbilled_charge_id: string;
		organization_id: string;
	};
	'unbilledCharges.getUnbilledCharge': {
		/** Unique identifier of the unbilled charge. */
		unbilled_charge_id: string;
		organization_id: string;
	};
};

export type ZohoBillingOperationOutputs = {
	'addOns.addComment': ZohoBillingAddonsAddAddonCommentResponse;
	'addOns.create': ZohoBillingAddonsCreateAnAddonResponse;
	'addOns.delete': ZohoBillingAddonsDeleteAnAddonResponse;
	'addOns.deleteComment': ZohoBillingAddonsDeleteAddonCommentResponse;
	'addOns.get': ZohoBillingAddonsRetrieveAnAddonResponse;
	'addOns.list': ZohoBillingAddonsListAllAddonsResponse;
	'addOns.listComments': ZohoBillingAddonsListAddonCommentsResponse;
	'addOns.markAsActive': ZohoBillingAddonsMarkAsActiveResponse;
	'addOns.markAsInactive': ZohoBillingAddonsMarkAsInactiveResponse;
	'addOns.update': ZohoBillingAddonsUpdateAnAddonResponse;
	'bankAccounts.getBankAccount': ZohoBillingBankAccountRetrieveABankAccountInformationResponse;
	'cards.delete': ZohoBillingCardsDeleteACreditCardResponse;
	'cards.get': ZohoBillingCardsRetrieveACreditCardInformationResponse;
	'cards.list': ZohoBillingCardsListAllActiveCreditCardsOfACustomerResponse;
	'contactPersons.createContactPerson': ZohoBillingContactPersonsCreateAContactPersonResponse;
	'contactPersons.deleteContactPerson': ZohoBillingContactPersonsDeleteAContactPersonResponse;
	'contactPersons.getContactPerson': ZohoBillingContactPersonsRetrieveAContactPersonResponse;
	'contactPersons.listContactPersons': ZohoBillingContactPersonsListOfAllContactPersonsResponse;
	'contactPersons.updateContactPerson': ZohoBillingContactPersonsUpdateAContactPersonResponse;
	'coupons.bulkMarkSetsAsActive': ZohoBillingCouponsBulkMarkCouponSetsAsActiveResponse;
	'coupons.bulkMarkSetsAsInactive': ZohoBillingCouponsBulkMarkCouponSetsAsInactiveResponse;
	'coupons.create': ZohoBillingCouponsCreateAnCouponResponse;
	'coupons.delete': ZohoBillingCouponsDeleteACouponResponse;
	'coupons.get': ZohoBillingCouponsRetrieveACouponResponse;
	'coupons.list': ZohoBillingCouponsListAllCouponsResponse;
	'coupons.markAsActive': ZohoBillingCouponsMarkCouponAsActiveResponse;
	'coupons.markAsInactive': ZohoBillingCouponsMarkCouponAsInactiveResponse;
	'coupons.markSetAsActive': ZohoBillingCouponsMarkCouponSetAsActiveResponse;
	'coupons.markSetAsInactive': ZohoBillingCouponsMarkCouponSetAsInactiveResponse;
	'coupons.update': ZohoBillingCouponsUpdateACouponResponse;
	'creditNotes.applyCreditNoteToInvoices': ZohoBillingCreditNotesApplyCreditsToMultipleInvoicesResponse;
	'creditNotes.convertCreditNoteToOpen': ZohoBillingCreditNotesOpenAVoidedCreditNoteResponse;
	'creditNotes.createCreditNote': ZohoBillingCreditNotesCreateACreditNoteResponse;
	'creditNotes.deleteCreditNote': ZohoBillingCreditNotesDeleteACreditNoteResponse;
	'creditNotes.emailCreditNote': ZohoBillingCreditNotesEmailACreditNoteResponse;
	'creditNotes.getCreditNote': ZohoBillingCreditNotesRetreiveACreditNoteResponse;
	'creditNotes.voidCreditNote': ZohoBillingCreditNotesVoidACreditNoteResponse;
	'customModules.createCustomModule': ZohoBillingCustomModulesCreateModuleConfigurationResponse;
	'customModules.createCustomModuleRecord': ZohoBillingCustomModulesCreateCustomModulesResponse;
	'customModules.deleteCustomModule': ZohoBillingCustomModulesDeleteModuleConfigurationResponse;
	'customModules.deleteCustomModuleRecord': ZohoBillingCustomModulesDeleteIndividualRecordsResponse;
	'customModules.deleteMultipleCustomModuleRecords': ZohoBillingCustomModulesDeleteCustomModulesResponse;
	'customModules.getCustomModule': ZohoBillingCustomModulesGetModuleConfigurationResponse;
	'customModules.getCustomModuleRecord': ZohoBillingCustomModulesGetIndividualRecordDetailsResponse;
	'customModules.listCustomModuleRecords': ZohoBillingCustomModulesGetRecordListOfACustomModuleResponse;
	'customModules.listCustomModules': ZohoBillingCustomModulesListModuleConfigurationsResponse;
	'customModules.updateCustomModule': ZohoBillingCustomModulesUpdateModuleConfigurationResponse;
	'customModules.updateCustomModuleRecord': ZohoBillingCustomModulesUpdateCustomModuleResponse;
	'customModules.updateMultipleCustomModuleRecords': ZohoBillingCustomModulesBulkUpdateCustomModuleResponse;
	'customers.create': ZohoBillingCustomersCreateACustomerResponse;
	'customers.delete': ZohoBillingCustomersDeleteACustomerResponse;
	'customers.get': ZohoBillingCustomersRetrieveACustomerResponse;
	'customers.getByReference': ZohoBillingCustomersRetrieveACustomerUsingCrmReferenceResponse;
	'customers.list': ZohoBillingCustomersListAllCustomersResponse;
	'customers.listTransactions': ZohoBillingCustomersListOfTransactionsResponse;
	'customers.markAsActive': ZohoBillingCustomersMarkAsActiveResponse;
	'customers.markAsInactive': ZohoBillingCustomersMarkAsInactiveResponse;
	'customers.update': ZohoBillingCustomersUpdateACustomerResponse;
	'events.get': ZohoBillingEventsRetrieveAnEventResponse;
	'events.list': ZohoBillingEventsListOfEventsResponse;
	'expenses.create': ZohoBillingExpensesCreateAnExpenseResponse;
	'expenses.delete': ZohoBillingExpensesDeleteAnExpenseResponse;
	'expenses.get': ZohoBillingExpensesGetAnExpenseResponse;
	'expenses.list': ZohoBillingExpensesListExpensesResponse;
	'expenses.update': ZohoBillingExpensesUpdateAnExpenseResponse;
	'hostedPages.createHostedPageInvoicePayment': ZohoBillingHostedPagesRecordInvoicePaymentForASubscriptionResponse;
	'hostedPages.createHostedPageSubscription': ZohoBillingHostedPagesCreateASubscriptionResponse;
	'hostedPages.createHostedPageToAddPaymentMethod': ZohoBillingHostedPagesAddPaymentMethodForACustomerResponse;
	'hostedPages.createHostedPageToBuyOneTimeAddon': ZohoBillingHostedPagesBuyOneTimeAddonForASubscriptionResponse;
	'hostedPages.createHostedPageToUpdateCard': ZohoBillingHostedPagesUpdateCardForASubscriptionResponse;
	'hostedPages.createHostedPageToUpdatePaymentMethod': ZohoBillingHostedPagesUpdatePaymentMethodResponse;
	'hostedPages.createHostedPageToUpdateSubscription': ZohoBillingHostedPagesUpdateASubscriptionResponse;
	'hostedPages.getHostedPage': ZohoBillingHostedPagesRetrieveAHostedPageResponse;
	'hostedPages.listHostedPages': ZohoBillingHostedPagesListOfHostedpagesResponse;
	'integration.importCustomerUsingCrmAccountId': ZohoBillingIntegrationImportACustomerUsingTheCrmAccountIdResponse;
	'integration.importCustomerUsingCrmContactId': ZohoBillingIntegrationImportACustomerUsingCrmContactIdResponse;
	'invoices.addAttachmentTo': ZohoBillingInvoicesAddAttachmentToAnInvoiceResponse;
	'invoices.addUsageChargesTo': ZohoBillingInvoicesAddItemsToAPendingInvoiceResponse;
	'invoices.applyCreditsTo': ZohoBillingInvoicesApplyMultipleCreditsToInvoiceResponse;
	'invoices.cancelWriteOff': ZohoBillingInvoicesCancelWriteOffResponse;
	'invoices.collectPayment': ZohoBillingInvoicesCollectChargeViaBankAccountCreditCardResponse;
	'invoices.convertToOpen': ZohoBillingInvoicesConvertToOpenResponse;
	'invoices.create': ZohoBillingInvoicesCreateAnInvoiceResponse;
	'invoices.delete': ZohoBillingInvoicesDeleteAnInvoiceResponse;
	'invoices.deleteLineItemFrom': ZohoBillingInvoicesDeleteItemsFromAPendingInvoiceResponse;
	'invoices.email': ZohoBillingInvoicesEmailAnInvoiceResponse;
	'invoices.get': ZohoBillingInvoicesRetrieveAnInvoiceResponse;
	'invoices.list': ZohoBillingInvoicesListAllInvoicesResponse;
	'invoices.markAsVoid': ZohoBillingInvoicesVoidAnInvoiceResponse;
	'invoices.update': ZohoBillingInvoicesUpdateAnInvoiceResponse;
	'invoices.updateAddress': ZohoBillingInvoicesUpdateAddressResponse;
	'invoices.updateCustomFieldsIn': ZohoBillingInvoicesUpdateAnInvoiceCustomfieldResponse;
	'invoices.writeOff': ZohoBillingInvoicesWriteOffResponse;
	'items.create': ZohoBillingItemsCreateAnItemResponse;
	'items.delete': ZohoBillingItemsDeleteAnItemResponse;
	'items.get': ZohoBillingItemsRetrieveAnItemResponse;
	'items.list': ZohoBillingItemsListItemsResponse;
	'items.listDetails': ZohoBillingItemsBulkFetchItemDetailsResponse;
	'items.markAsActive': ZohoBillingItemsMarkAsActiveResponse;
	'items.markAsInactive': ZohoBillingItemsMarkAsInactiveResponse;
	'items.update': ZohoBillingItemsUpdateAnItemResponse;
	'organizations.create': ZohoBillingOrganizationsCreateAnOrganizationResponse;
	'organizations.get': ZohoBillingOrganizationsGetAnOrganizationResponse;
	'organizations.list': ZohoBillingOrganizationsListOrganizationsResponse;
	'organizations.update': ZohoBillingOrganizationsUpdateAnOrganizationResponse;
	'paymentLinks.cancelPaymentLink': ZohoBillingPaymentLinksCancelAnPaymentLinkResponse;
	'paymentLinks.createPaymentLink': ZohoBillingPaymentLinksPaymentlinkResponse;
	'paymentLinks.deletePaymentLink': ZohoBillingPaymentLinksDeleteAnPaymentLinkResponse;
	'paymentLinks.getPaymentLink': ZohoBillingPaymentLinksPaymentlinkResponse;
	'paymentLinks.listPaymentLinks': ZohoBillingPaymentLinksListAllPaymentlinksResponse;
	'paymentLinks.updatePaymentLink': ZohoBillingPaymentLinksPaymentlinkResponse;
	'payments.create': ZohoBillingPaymentsCreateAPaymentResponse;
	'payments.delete': ZohoBillingPaymentsDeleteAPaymentResponse;
	'payments.get': ZohoBillingPaymentsRetrieveAPaymentResponse;
	'payments.list': ZohoBillingPaymentsListAllPaymentsResponse;
	'payments.update': ZohoBillingPaymentsUpdateAPaymentResponse;
	'plans.addComment': ZohoBillingPlansAddPlanCommentResponse;
	'plans.create': ZohoBillingPlansCreateAPlanResponse;
	'plans.delete': ZohoBillingPlansDeleteAPlanResponse;
	'plans.deleteComment': ZohoBillingPlansDeletePlanCommentResponse;
	'plans.get': ZohoBillingPlansRetrieveAPlanResponse;
	'plans.list': ZohoBillingPlansListAllPlansResponse;
	'plans.listComments': ZohoBillingPlansListPlanCommentsResponse;
	'plans.markAsActive': ZohoBillingPlansMarkAsActiveResponse;
	'plans.markAsFree': ZohoBillingPlansMarkPlanAsFreeResponse;
	'plans.markAsInactive': ZohoBillingPlansMarkAsInactiveResponse;
	'plans.markAsNonFree': ZohoBillingPlansMarkPlanAsNonFreeResponse;
	'plans.update': ZohoBillingPlansUpdateAPlanResponse;
	'priceBooks.createPriceList': ZohoBillingPricebooksCreatePricebookResponse;
	'priceBooks.deletePriceList': ZohoBillingPricebooksDeletePricebookResponse;
	'priceBooks.deletePriceListItem': ZohoBillingPricebooksDeletePricebookItemResponse;
	'priceBooks.deletePriceListLineItem': ZohoBillingPricebooksDeletePricebookLineItemResponse;
	'priceBooks.getPriceList': ZohoBillingPricebooksGetPricebookResponse;
	'priceBooks.listPriceLists': ZohoBillingPricebooksListPricebooksResponse;
	'priceBooks.updatePriceListItem': ZohoBillingPricebooksUpdatePricebookItemResponse;
	'priceBooks.updatePriceListLineItem': ZohoBillingPricebooksUpdatePricebookLineItemResponse;
	'products.create': ZohoBillingProductsCreateAProductResponse;
	'products.delete': ZohoBillingProductsDeleteAProductResponse;
	'products.get': ZohoBillingProductsRetrieveAProductResponse;
	'products.list': ZohoBillingProductsListOfAllProductsResponse;
	'products.markAsActive': ZohoBillingProductsMarkAsActiveResponse;
	'products.markAsInactive': ZohoBillingProductsMarkAsInactiveResponse;
	'products.update': ZohoBillingProductsUpdateAProductResponse;
	'products.updateEmailTemplates': ZohoBillingProductsUpdateProductEmailTemplatesResponse;
	'projects.assignUsersTo': ZohoBillingProjectsAssignUsersResponse;
	'projects.clone': ZohoBillingProjectsCloneAProjectResponse;
	'projects.create': ZohoBillingProjectsCreateAProjectResponse;
	'projects.createTaskIn': ZohoBillingProjectsAddATaskResponse;
	'projects.delete': ZohoBillingProjectsDeleteProjectResponse;
	'projects.deleteComment': ZohoBillingProjectsDeleteCommentResponse;
	'projects.deleteTask': ZohoBillingProjectsDeleteATaskResponse;
	'projects.get': ZohoBillingProjectsGetAProjectResponse;
	'projects.getTask': ZohoBillingProjectsGetATaskResponse;
	'projects.getUser': ZohoBillingProjectsGetAUserResponse;
	'projects.inviteUserTo': ZohoBillingProjectsInviteUserResponse;
	'projects.list': ZohoBillingProjectsListProjectsResponse;
	'projects.listComments': ZohoBillingProjectsListCommentsResponse;
	'projects.listInvoices': ZohoBillingProjectsListInvoicesResponse;
	'projects.listTasks': ZohoBillingProjectsListTasksResponse;
	'projects.listUsers': ZohoBillingProjectsListUsersResponse;
	'projects.markAsActive': ZohoBillingProjectsActivateAProjectResponse;
	'projects.markAsInactive': ZohoBillingProjectsDeactivateAProjectResponse;
	'projects.postCommentOn': ZohoBillingProjectsPostCommentResponse;
	'projects.removeUserFrom': ZohoBillingProjectsDeleteUserResponse;
	'projects.update': ZohoBillingProjectsUpdateAProjectResponse;
	'projects.updateTask': ZohoBillingProjectsUpdateATaskResponse;
	'projects.updateUser': ZohoBillingProjectsUpdateUserResponse;
	'quotes.addCommentTo': ZohoBillingQuotesAddCommentsResponse;
	'quotes.create': ZohoBillingQuotesCreateAnEstimateResponse;
	'quotes.delete': ZohoBillingQuotesDeleteAnEstimateResponse;
	'quotes.deleteComment': ZohoBillingQuotesDeleteACommentResponse;
	'quotes.email': ZohoBillingQuotesEmailAnEstimateResponse;
	'quotes.emailMultiple': ZohoBillingQuotesEmailMultipleEstimatesResponse;
	'quotes.exportAndPrint': ZohoBillingQuotesBulkPrintEstimatesResponse;
	'quotes.exportAsPdf': ZohoBillingQuotesBulkExportEstimatesResponse;
	'quotes.get': ZohoBillingQuotesGetAnEstimateResponse;
	'quotes.getEmailContent': ZohoBillingQuotesGetEstimateEmailContentResponse;
	'quotes.list': ZohoBillingQuotesListEstimatesResponse;
	'quotes.listComments': ZohoBillingQuotesListEstimateCommentsAndHistoryResponse;
	'quotes.listTemplates': ZohoBillingQuotesListEstimateTemplatesResponse;
	'quotes.markAsAccepted': ZohoBillingQuotesMarkAnEstimateAsAcceptedResponse;
	'quotes.markAsDeclined': ZohoBillingQuotesMarkAnEstimateAsDeclinedResponse;
	'quotes.markAsSent': ZohoBillingQuotesMarkAnEstimateAsSentResponse;
	'quotes.update': ZohoBillingQuotesUpdateAnEstimateResponse;
	'quotes.updateComment': ZohoBillingQuotesUpdateCommentResponse;
	'quotes.updateTemplate': ZohoBillingQuotesUpdateEstimateTemplateResponse;
	'recurringExpenses.createRecurringExpense': ZohoBillingRecurringExpensesCreateARecurringExpenseResponse;
	'recurringExpenses.deleteRecurringExpense': ZohoBillingRecurringExpensesDeleteARecurringExpenseResponse;
	'recurringExpenses.getRecurringExpense': ZohoBillingRecurringExpensesGetARecurringExpenseResponse;
	'recurringExpenses.listChildExpensesRecurringExpense': ZohoBillingRecurringExpensesListChildExpensesCreatedResponse;
	'recurringExpenses.listRecurringExpenseHistory': ZohoBillingRecurringExpensesListRecurringExpenseHistoryResponse;
	'recurringExpenses.listRecurringExpenses': ZohoBillingRecurringExpensesListRecurringExpensesResponse;
	'recurringExpenses.resumeRecurringExpense': ZohoBillingRecurringExpensesResumeARecurringExpenseResponse;
	'recurringExpenses.stopRecurringExpense': ZohoBillingRecurringExpensesStopARecurringExpenseResponse;
	'recurringExpenses.updateRecurringExpense': ZohoBillingRecurringExpensesUpdateARecurringExpenseResponse;
	'refunds.get': ZohoBillingRefundsRetrieveRefundDetailsResponse;
	'refunds.refundCreditNote': ZohoBillingRefundsRefundACreditNoteResponse;
	'refunds.refundPayment': ZohoBillingRefundsRefundAPaymentResponse;
	'reportingTags.createReportingTag': ZohoBillingReportingTagsReportingTagsResponse;
	'reportingTags.deleteReportingTag': {
		message?: string | null;
	};
	'reportingTags.listReportingTagOptionsWithCriteria': ZohoBillingReportingTagsOptionsDetailPageResponse;
	'reportingTags.listReportingTags': {
		reporting_tags?: ZohoBillingReportingTagsListReportingTagsResponse | null;
	};
	'reportingTags.markReportingTagAsActive': {
		message?: string | null;
	};
	'reportingTags.markReportingTagAsInactive': {
		message?: string | null;
	};
	'reportingTags.markReportingTagOptionAsDefault': ZohoBillingReportingTagsMarkDefaultOptionResponse;
	'reportingTags.reorderReportingTags': {
		code?: number | null;
		message?: string | null;
		tags?: ZohoBillingReportingTagsListReportingTagsResponse | null;
	};
	'reportingTags.updateReportingTag': ZohoBillingReportingTagsReportingTagsResponse;
	'reportingTags.updateReportingTagCriteria': ZohoBillingReportingTagsUpdateCriteriaResponse;
	'reportingTags.updateReportingTagOptions': ZohoBillingReportingTagsUpdateOptionsResponse;
	'settings.getChurnMessagePreferences': ZohoBillingSettingsRetrieveChurnMessagePreferencesResponse;
	'settings.listTaxAuthorities': ZohoBillingSettingsRetrieveListOfTaxAuthoritiesResponse;
	'settings.listTaxExemptions': ZohoBillingSettingsRetrieveListOfTaxExemptionsResponse;
	'settings.listTaxes': ZohoBillingSettingsRetrieveListOfTaxesResponse;
	'subscriptions.addChargeTo': ZohoBillingSubscriptionAddChargeResponse;
	'subscriptions.addContactPersonTo': ZohoBillingSubscriptionAddContactPersonResponse;
	'subscriptions.addNotes': ZohoBillingSubscriptionAddANoteResponse;
	'subscriptions.applyCouponTo': ZohoBillingSubscriptionAssociateACouponResponse;
	'subscriptions.buyOneTimeAddon': ZohoBillingSubscriptionBuyOneTimeAddonResponse;
	'subscriptions.cancel': ZohoBillingSubscriptionCancelASubscriptionResponse;
	'subscriptions.create': ZohoBillingSubscriptionCreateASubscriptionResponse;
	'subscriptions.delete': ZohoBillingSubscriptionDeleteASubscriptionResponse;
	'subscriptions.deleteManyScheduledChanges': ZohoBillingSubscriptionDeleteSubscriptionScheduledChangesResponse;
	'subscriptions.deleteNotes': ZohoBillingSubscriptionDeleteANoteResponse;
	'subscriptions.disableMeteredBilling': ZohoBillingSubscriptionToggleMeteredBillingResponse;
	'subscriptions.enableMeteredBilling': ZohoBillingSubscriptionToggleMeteredBillingResponse;
	'subscriptions.extendBillingCycle': ZohoBillingSubscriptionExtendSubscriptionResponse;
	'subscriptions.get': ZohoBillingSubscriptionRetrieveASubscriptionResponse;
	'subscriptions.getCustomFields': ZohoBillingSubscriptionGetSubscriptionCustomFieldsResponse;
	'subscriptions.list': ZohoBillingSubscriptionListAllSubscriptionsResponse;
	'subscriptions.listNotes': ZohoBillingSubscriptionListSubscriptionNotesResponse;
	'subscriptions.listRecentActivities': ZohoBillingSubscriptionSubscriptionActivitiesResponse;
	'subscriptions.pause': ZohoBillingSubscriptionPauseSubscriptionResponse;
	'subscriptions.postponeRenewal': ZohoBillingSubscriptionPostponeRenewalResponse;
	'subscriptions.reactivate': ZohoBillingSubscriptionReactivateSubscriptionResponse;
	'subscriptions.removeCard': ZohoBillingSubscriptionRemoveCardResponse;
	'subscriptions.removeCouponFrom': ZohoBillingSubscriptionRemoveACouponResponse;
	'subscriptions.resume': ZohoBillingSubscriptionResumeSubscriptionResponse;
	'subscriptions.setAutoCollectMode': ZohoBillingSubscriptionChangeToOnlineofflineModeResponse;
	'subscriptions.update': ZohoBillingSubscriptionUpdateASubscriptionResponse;
	'subscriptions.updateCard': ZohoBillingSubscriptionUpdateCardResponse;
	'subscriptions.updateCustomFieldsIn': ZohoBillingSubscriptionUpdateCustomFieldsResponse;
	'subscriptions.updatePlanDescriptionIn': ZohoBillingSubscriptionAddeditDescriptionForAItemInLineItemsListResponse;
	'subscriptions.updateReference': ZohoBillingSubscriptionUpdateReferenceResponse;
	'subscriptions.updateSalesperson': ZohoBillingSubscriptionUpdateSalesPersonResponse;
	'subscriptions.viewScheduledChanges': ZohoBillingSubscriptionViewScheduledChangesResponse;
	'tasks.add': ZohoBillingTasksAddATaskResponse;
	'tasks.addAttachmentTo': ZohoBillingTasksAddTaskAttachmentResponse;
	'tasks.addCommentTo': ZohoBillingTasksAddTaskCommentResponse;
	'tasks.delete': ZohoBillingTasksDeleteATaskResponse;
	'tasks.deleteComment': ZohoBillingTasksDeleteTaskCommentResponse;
	'tasks.deleteDocument': ZohoBillingTasksDeleteTaskDocumentResponse;
	'tasks.deleteManyMultiple': ZohoBillingTasksDeleteTasksResponse;
	'tasks.get': ZohoBillingTasksGetATaskResponse;
	'tasks.getDocument': ZohoBillingTasksGetATaskDocumentResponse;
	'tasks.list': ZohoBillingTasksListTasksResponse;
	'tasks.listComments': ZohoBillingTasksListTaskCommentsResponse;
	'tasks.markAsCompleted': ZohoBillingTasksMarkCompletedTaskResponse;
	'tasks.markAsOngoing': ZohoBillingTasksMarkOngoingTaskResponse;
	'tasks.markAsOpen': ZohoBillingTasksMarkOpenTaskResponse;
	'tasks.update': ZohoBillingTasksUpdateATaskResponse;
	'tasks.updateCompletionPercentage': ZohoBillingTasksUpdatePercentageTaskResponse;
	'tasks.updateMultiple': ZohoBillingTasksUpdateTasksResponse;
	'timeEntries.deleteManyMultipleTimeEntries': ZohoBillingTimeEntriesDeleteTimeEntriesResponse;
	'timeEntries.deleteTimeEntry': ZohoBillingTimeEntriesDeleteTimeEntryResponse;
	'timeEntries.getCurrentRunningTimer': ZohoBillingTimeEntriesGetTimerResponse;
	'timeEntries.getTimeEntry': ZohoBillingTimeEntriesGetATimeEntryResponse;
	'timeEntries.listTimeEntries': ZohoBillingTimeEntriesListTimeEntriesResponse;
	'timeEntries.logTimeEntry': ZohoBillingTimeEntriesLogTimeEntriesResponse;
	'timeEntries.startTimeEntryTimer': ZohoBillingTimeEntriesStartTimerResponse;
	'timeEntries.stopTimeEntryTimer': ZohoBillingTimeEntriesStopTimerResponse;
	'timeEntries.updateTimeEntry': ZohoBillingTimeEntriesUpdateTimeEntryResponse;
	'unbilledCharges.convertUnbilledChargeToInvoice': ZohoBillingUnbilledChargesConvertUnbilledChargeToInvoiceResponse;
	'unbilledCharges.deleteUnbilledCharge': ZohoBillingUnbilledChargesDeleteUnbilledChargeResponse;
	'unbilledCharges.getUnbilledCharge': ZohoBillingUnbilledChargesRetrieveAnUnbilledChargeResponse;
};
