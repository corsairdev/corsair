// Generated from Keap's OpenAPI spec (https://developer.keap.com/docs/restv2/,
// fetched 2026-12-10); keap-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type KeapJsonValue =
	| null
	| boolean
	| number
	| string
	| KeapJsonValue[]
	| { [key: string]: KeapJsonValue | undefined };

export const KEAP_OPERATION_IDS = [
	'affiliates.assignProductCommissionProgram',
	'affiliates.assignSubscriptionCommissionProgram',
	'affiliates.assignToProgram',
	'affiliates.create',
	'affiliates.createCommissionProgram',
	'affiliates.createCommissionProgramResource',
	'affiliates.createCustomField',
	'affiliates.createCustomFieldGroup',
	'affiliates.createCustomFieldTab',
	'affiliates.createDefaultCommissionProgram',
	'affiliates.createRedirectLink',
	'affiliates.delete',
	'affiliates.deleteCommissionProgram',
	'affiliates.deleteCommissionProgramResource',
	'affiliates.deleteCustomField',
	'affiliates.deleteCustomFieldGroup',
	'affiliates.deleteCustomFieldTab',
	'affiliates.deleteRedirectLink',
	'affiliates.get',
	'affiliates.getCommissionProgram',
	'affiliates.getCommissionTotal',
	'affiliates.getCustomFieldGroup',
	'affiliates.getCustomFieldTab',
	'affiliates.getModel',
	'affiliates.getRedirectLink',
	'affiliates.list',
	'affiliates.listClawbacks',
	'affiliates.listCommissionProgramResources',
	'affiliates.listCommissionPrograms',
	'affiliates.listCommissions',
	'affiliates.listCustomFieldGroups',
	'affiliates.listCustomFieldTabs',
	'affiliates.listPayments',
	'affiliates.listRedirectLinks',
	'affiliates.listReferrals',
	'affiliates.listSummaries',
	'affiliates.removeFromProgram',
	'affiliates.removeProductCommission',
	'affiliates.removeSubscriptionCommission',
	'affiliates.update',
	'affiliates.updateCommissionProgram',
	'affiliates.updateCommissionProgramResource',
	'affiliates.updateCustomField',
	'affiliates.updateCustomFieldGroup',
	'affiliates.updateCustomFieldTab',
	'affiliates.updateDefaultCommissionProgram',
	'affiliates.updateProductCommissionProgram',
	'affiliates.updateRedirectLink',
	'affiliates.updateSubscriptionCommissionProgram',
	'appointments.create',
	'appointments.createCustomField',
	'appointments.delete',
	'appointments.get',
	'appointments.getModel',
	'appointments.list',
	'appointments.replace',
	'appointments.update',
	'automationCategories.create',
	'automationCategories.delete',
	'automationCategories.list',
	'automationCategories.update',
	'automations.achieveGoal',
	'automations.addContactsToSequence',
	'automations.assignCategories',
	'automations.bulkUnpublish',
	'automations.delete',
	'automations.get',
	'automations.list',
	'automations.listIds',
	'automations.unpublish',
	'businessProfile.get',
	'businessProfile.update',
	'campaigns.addContactsToSequence',
	'campaigns.get',
	'campaigns.list',
	'campaigns.listGoals',
	'campaigns.listSequences',
	'campaigns.removeContactsFromSequence',
	'companies.applyTag',
	'companies.create',
	'companies.createCustomField',
	'companies.createCustomFieldGroup',
	'companies.createCustomFieldTab',
	'companies.delete',
	'companies.deleteCustomField',
	'companies.deleteCustomFieldGroup',
	'companies.deleteCustomFieldTab',
	'companies.get',
	'companies.getCustomFieldGroup',
	'companies.getCustomFieldTab',
	'companies.getModel',
	'companies.list',
	'companies.listCustomFieldGroups',
	'companies.listCustomFieldTabs',
	'companies.listTags',
	'companies.removeTag',
	'companies.update',
	'companies.updateCustomField',
	'companies.updateCustomFieldGroup',
	'companies.updateCustomFieldTab',
	'contacts.addUtm',
	'contacts.create',
	'contacts.createCustomField',
	'contacts.createCustomFieldGroup',
	'contacts.createCustomFieldTab',
	'contacts.createLinkType',
	'contacts.createNote',
	'contacts.deactivatePaymentMethod',
	'contacts.delete',
	'contacts.deleteCustomField',
	'contacts.deleteCustomFieldGroup',
	'contacts.deleteCustomFieldTab',
	'contacts.deleteLinkType',
	'contacts.deleteNote',
	'contacts.deletePaymentMethod',
	'contacts.get',
	'contacts.getCustomFieldGroup',
	'contacts.getCustomFieldTab',
	'contacts.getLeadScore',
	'contacts.getModel',
	'contacts.getNote',
	'contacts.link',
	'contacts.list',
	'contacts.listCustomFieldGroups',
	'contacts.listCustomFieldTabs',
	'contacts.listLinkTypes',
	'contacts.listLinks',
	'contacts.listNotes',
	'contacts.listPaymentMethods',
	'contacts.listTagAssociations',
	'contacts.listTags',
	'contacts.merge',
	'contacts.unlink',
	'contacts.update',
	'contacts.updateCustomFieldGroup',
	'contacts.updateCustomFieldTab',
	'contacts.updateLinkType',
	'contacts.updateNote',
	'contacts.upsert',
	'dateExpressions.query',
	'dealCustomFields.create',
	'dealCustomFields.delete',
	'dealCustomFields.list',
	'dealCustomFields.update',
	'deals.bulkCreate',
	'deals.bulkCreateNotes',
	'deals.bulkDelete',
	'deals.count',
	'deals.create',
	'deals.createNote',
	'deals.delete',
	'deals.deleteNote',
	'deals.get',
	'deals.getNote',
	'deals.list',
	'deals.listByIds',
	'deals.listForContact',
	'deals.listNotes',
	'deals.move',
	'deals.moveForContacts',
	'deals.update',
	'deals.updateNote',
	'deals.validateCustomFields',
	'discounts.createCategory',
	'discounts.createCategoryCriteria',
	'discounts.createFreeTrial',
	'discounts.createFreeTrialCriteria',
	'discounts.createOrderTotal',
	'discounts.createOrderTotalCriteria',
	'discounts.createProduct',
	'discounts.createProductCriteria',
	'discounts.createShipping',
	'discounts.createShippingCriteria',
	'discounts.deleteCategory',
	'discounts.deleteCategoryCriteria',
	'discounts.deleteFreeTrial',
	'discounts.deleteFreeTrialCriteria',
	'discounts.deleteOrderTotal',
	'discounts.deleteOrderTotalCriteria',
	'discounts.deleteProduct',
	'discounts.deleteProductCriteria',
	'discounts.deleteShipping',
	'discounts.deleteShippingCriteria',
	'discounts.getCategory',
	'discounts.getFreeTrial',
	'discounts.getOrderTotal',
	'discounts.getProduct',
	'discounts.getShipping',
	'discounts.listCategories',
	'discounts.listFreeTrials',
	'discounts.listOrderTotals',
	'discounts.listProducts',
	'discounts.listShipping',
	'discounts.updateCategory',
	'discounts.updateFreeTrial',
	'discounts.updateOrderTotal',
	'discounts.updateProduct',
	'discounts.updateShipping',
	'emailAddresses.getStatus',
	'emailAddresses.listStatuses',
	'emailAddresses.updateStatus',
	'emails.batchCreate',
	'emails.batchDelete',
	'emails.create',
	'emails.delete',
	'emails.get',
	'emails.getTemplate',
	'emails.list',
	'emails.listTemplates',
	'emails.send',
	'emails.sendTemplate',
	'files.create',
	'files.delete',
	'files.get',
	'files.getData',
	'files.list',
	'files.update',
	'formFieldTemplates.get',
	'formFieldTemplates.list',
	'forms.create',
	'forms.delete',
	'forms.get',
	'forms.getStyle',
	'forms.list',
	'forms.submit',
	'forms.update',
	'forms.updateStyle',
	'hooks.create',
	'hooks.delete',
	'hooks.get',
	'hooks.list',
	'hooks.listEventKeys',
	'hooks.update',
	'hooks.verify',
	'hooks.verifyDelayed',
	'integrations.achieveWordPressOptInGoal',
	'integrations.createWordPressOptIn',
	'integrations.deleteWordPressOptIn',
	'integrations.listWordPressOptIns',
	'leadSourceCategories.create',
	'leadSourceCategories.delete',
	'leadSourceCategories.get',
	'leadSourceCategories.list',
	'leadSourceCategories.update',
	'leadSources.create',
	'leadSources.createExpense',
	'leadSources.createRecurringExpense',
	'leadSources.delete',
	'leadSources.deleteExpense',
	'leadSources.deleteRecurringExpense',
	'leadSources.get',
	'leadSources.getExpense',
	'leadSources.getRecurringExpense',
	'leadSources.list',
	'leadSources.listExpenses',
	'leadSources.listExpensesOfRecurringExpense',
	'leadSources.listRecurringExpenses',
	'leadSources.update',
	'leadSources.updateExpense',
	'leadSources.updateRecurringExpense',
	'locales.getCountry',
	'locales.getDefaultOptions',
	'locales.getProvince',
	'locales.listCountries',
	'locales.listProvinces',
	'merchants.list',
	'notes.createCustomField',
	'notes.createCustomFieldGroup',
	'notes.createCustomFieldTab',
	'notes.deleteCustomField',
	'notes.deleteCustomFieldGroup',
	'notes.deleteCustomFieldTab',
	'notes.getCustomFieldGroup',
	'notes.getCustomFieldTab',
	'notes.getModel',
	'notes.list',
	'notes.listCustomFieldGroups',
	'notes.listCustomFieldTabs',
	'notes.listTemplates',
	'notes.updateCustomField',
	'notes.updateCustomFieldGroup',
	'notes.updateCustomFieldTab',
	'oauth.getUserInfo',
	'opportunities.create',
	'opportunities.createCustomField',
	'opportunities.createCustomFieldGroup',
	'opportunities.createCustomFieldTab',
	'opportunities.createStage',
	'opportunities.delete',
	'opportunities.deleteCustomField',
	'opportunities.deleteCustomFieldGroup',
	'opportunities.deleteCustomFieldTab',
	'opportunities.deleteStage',
	'opportunities.get',
	'opportunities.getCustomFieldGroup',
	'opportunities.getCustomFieldTab',
	'opportunities.getModel',
	'opportunities.getStage',
	'opportunities.getStageMove',
	'opportunities.list',
	'opportunities.listCustomFieldGroups',
	'opportunities.listCustomFieldTabs',
	'opportunities.listStageMoves',
	'opportunities.listStages',
	'opportunities.update',
	'opportunities.updateCustomField',
	'opportunities.updateCustomFieldGroup',
	'opportunities.updateCustomFieldTab',
	'opportunities.updateStage',
	'orders.applyItemCommission',
	'orders.applyTax',
	'orders.attachFile',
	'orders.create',
	'orders.createCustomField',
	'orders.createCustomFieldGroup',
	'orders.createCustomFieldTab',
	'orders.createItem',
	'orders.createPayment',
	'orders.delete',
	'orders.deleteCustomField',
	'orders.deleteCustomFieldGroup',
	'orders.deleteCustomFieldTab',
	'orders.deleteItem',
	'orders.detachFile',
	'orders.get',
	'orders.getCustomFieldGroup',
	'orders.getCustomFieldTab',
	'orders.getItem',
	'orders.getModel',
	'orders.list',
	'orders.listCustomFieldGroups',
	'orders.listCustomFieldTabs',
	'orders.listPayments',
	'orders.replacePaymentPlan',
	'orders.update',
	'orders.updateCustomField',
	'orders.updateCustomFieldGroup',
	'orders.updateCustomFieldTab',
	'orders.updateItem',
	'orders.updatePayment',
	'paymentMethodConfigs.create',
	'paymentMethods.list',
	'pipelineStages.countDeals',
	'pipelineStages.create',
	'pipelineStages.delete',
	'pipelineStages.get',
	'pipelineStages.list',
	'pipelineStages.listDeals',
	'pipelineStages.update',
	'pipelines.bulkUpdateDeals',
	'pipelines.countDeals',
	'pipelines.create',
	'pipelines.delete',
	'pipelines.get',
	'pipelines.getDisplayForm',
	'pipelines.getOutcomeLabels',
	'pipelines.list',
	'pipelines.listDeals',
	'pipelines.listStages',
	'pipelines.listSummaries',
	'pipelines.setOutcomeLabels',
	'pipelines.update',
	'pipelines.updateDisplayForm',
	'productCategories.assignProducts',
	'productCategories.create',
	'productCategories.createImage',
	'productCategories.delete',
	'productCategories.deleteImage',
	'productCategories.get',
	'productCategories.list',
	'productCategories.listAssignedProducts',
	'productCategories.update',
	'productInterestBundles.create',
	'productInterestBundles.createInterest',
	'productInterestBundles.delete',
	'productInterestBundles.deleteInterest',
	'productInterestBundles.get',
	'productInterestBundles.list',
	'productInterestBundles.update',
	'productInterestBundles.updateInterest',
	'products.adjustInventory',
	'products.create',
	'products.createImage',
	'products.createOption',
	'products.createOptionListItem',
	'products.createSubscriptionPlan',
	'products.delete',
	'products.deleteImage',
	'products.deleteOption',
	'products.deleteOptionListItem',
	'products.deleteSubscriptionPlan',
	'products.get',
	'products.getLegacyImageData',
	'products.getOption',
	'products.getSubscriptionPlan',
	'products.list',
	'products.listOptions',
	'products.listSubscriptionPlans',
	'products.listSync',
	'products.update',
	'products.updateOption',
	'products.updateOptionListItem',
	'products.updateSubscriptionPlan',
	'referrals.create',
	'referrals.list',
	'reports.get',
	'reports.getModel',
	'reports.list',
	'reports.run',
	'sales.getTransaction',
	'sales.listPayments',
	'sales.listTransactions',
	'sales.setDefaultMerchant',
	'settings.getApplicationConfiguration',
	'settings.getContactOptionTypes',
	'settings.isApplicationEnabled',
	'shipping.listMethods',
	'subscriptions.cancel',
	'subscriptions.create',
	'subscriptions.createCustomField',
	'subscriptions.createCustomFieldGroup',
	'subscriptions.createCustomFieldTab',
	'subscriptions.deleteCustomField',
	'subscriptions.deleteCustomFieldGroup',
	'subscriptions.deleteCustomFieldTab',
	'subscriptions.get',
	'subscriptions.getCustomFieldGroup',
	'subscriptions.getCustomFieldTab',
	'subscriptions.getModel',
	'subscriptions.invoice',
	'subscriptions.list',
	'subscriptions.listCustomFieldGroups',
	'subscriptions.listCustomFieldTabs',
	'subscriptions.update',
	'subscriptions.updateCustomField',
	'subscriptions.updateCustomFieldGroup',
	'subscriptions.updateCustomFieldTab',
	'tags.applyToContacts',
	'tags.countContacts',
	'tags.create',
	'tags.createCategory',
	'tags.delete',
	'tags.deleteCategory',
	'tags.get',
	'tags.getCategory',
	'tags.list',
	'tags.listCategories',
	'tags.listCompanies',
	'tags.listContactAssociations',
	'tags.listContacts',
	'tags.removeFromContacts',
	'tags.update',
	'tags.updateCategory',
	'taskAppointments.list',
	'tasks.create',
	'tasks.createCustomField',
	'tasks.createCustomFieldGroup',
	'tasks.createCustomFieldTab',
	'tasks.delete',
	'tasks.deleteCustomField',
	'tasks.deleteCustomFieldGroup',
	'tasks.deleteCustomFieldTab',
	'tasks.get',
	'tasks.getCustomFieldGroup',
	'tasks.getCustomFieldTab',
	'tasks.getModel',
	'tasks.list',
	'tasks.listCustomFieldGroups',
	'tasks.listCustomFieldTabs',
	'tasks.update',
	'tasks.updateCustomField',
	'tasks.updateCustomFieldGroup',
	'tasks.updateCustomFieldTab',
	'userGroups.get',
	'userGroups.list',
	'users.create',
	'users.get',
	'users.getSignature',
	'users.list',
	'users.update',
	'webforms.getHtml',
	'webforms.list',
] as const;

export type KeapOperationId = (typeof KEAP_OPERATION_IDS)[number];

export type KeapAddressInput = {
	/** Deprecated. The long-name descriptive version of the Country Code. Please use 'country_code' for POST/PATCH operations. Maximum length is 100 characters. */
	country?: string;
	/** Street address line 1. Maximum length is 75 characters for the BILLING address and 100 characters for the SHIPPING and OTHER addresses. */
	line1?: string;
	/** Street address line 2. Maximum length is 75 characters for the BILLING address and 100 characters for the SHIPPING and OTHER addresses. */
	line2?: string;
	/** The municipality to which the address belongs. Maximum length is 50 characters for the BILLING address and 100 characters for the SHIPPING and OTHER addresses. */
	locality?: string;
	/** The long-name descriptive version of the Region Code. Please use 'region_code' for POST/PATCH operations. Maximum length is 50 characters. */
	region?: string;
	/** Address type field */
	field?: 'ADDRESS_FIELD_UNSPECIFIED' | 'BILLING' | 'SHIPPING' | 'OTHER';
	/** An ISO 3166-2 Country Code (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) */
	country_code?: string;
	/** Postal or ZIP code. Maximum length is 15 characters for the BILLING and OTHER addresses and 20 characters for the SHIPPING address. */
	postal_code?: string;
	/** An ISO 3166-2 Province Code, such as one of the US States (https://en.wikipedia.org/wiki/ISO_3166-2:US) */
	region_code?: string;
	/** ZIP code (US). Maximum length is 15 characters for the BILLING and OTHER addresses and 20 characters for the SHIPPING address. */
	zip_code?: string;
	/** ZIP+4 extension. Maximum length is 10 characters. */
	zip_four?: string;
};

export type KeapAddressInformationInput = {
	line1?: string;
	line2?: string;
	locality?: string;
	region?: string;
	company?: string;
	phone?: string;
	zip_code?: string;
	zip_four?: string;
	country_code?: string;
	first_name?: string;
	middle_name?: string;
	last_name?: string;
	is_invoice_to_company?: boolean;
};

export type KeapAddressRequestInput = {
	line1?: string;
	line2?: string;
	/** The municipality to which the address belongs */
	locality?: string;
	/** Address type field */
	field?: 'ADDRESS_FIELD_UNSPECIFIED' | 'BILLING' | 'SHIPPING' | 'OTHER';
	/** An ISO 3166-2 Country Code (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) */
	country_code?: string;
	postal_code?: string;
	/** An ISO 3166-2 Province Code, such as one of the US States (https://en.wikipedia.org/wiki/ISO_3166-2:US) */
	region_code?: string;
};

export type KeapBasicCompanyInput = {
	/** Company ID */
	id?: string;
	/** Company name */
	company_name?: string;
};

export type KeapBusinessProfileAddressRequestInput = {
	line1: string;
	line2: string;
	/** The municipality to which the address belongs */
	locality: string;
	/** The long-name descriptive version of the Region Code */
	region: string;
	/** An ISO 3166-1 Country Code (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) */
	country_code: string;
	postal_code: string;
};

export type KeapCategoryDiscountCriteriaRequestInput = {
	/** Type of criteria: DATE_RANGE or PROMO_CODE */
	type?: 'DATE_RANGE' | 'PROMO_CODE';
	/** Promotional code for PROMO_CODE criteria */
	code?: string;
	/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_start_time?: string;
	/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_end_time?: string;
};

export type KeapCategoryReferenceInput = {
	/** The unique identifier for the tag category */
	id: string;
};

export type KeapCommissionItemRequestInput = {
	/** The percentage to be paid for Sale. */
	sale_percent?: string;
	/** The fixed dollar amount to be paid for Sale. */
	sale_amount?: string;
	/** The percentage to be paid for Lead. */
	lead_percent?: string;
	/** The fixed dollar amount to be paid for Lead. */
	lead_amount?: string;
};

export type KeapCreateContactUtmPropertiesRequestInput = {
	/** The formId */
	keap_source_id: string;
	/** UTM source information */
	utm_source?: string;
	/** UTM medium information */
	utm_medium?: string;
	/** UTM term information */
	utm_term?: string;
	/** UTM campaign information */
	utm_campaign?: string;
	/** UTM content information */
	utm_content?: string;
};

export type KeapCreateCustomFieldOptionRequestInput = {
	label?: string;
};

/** Request to create an email record */
export type KeapCreateEmailSentRequestInput = {
	/** The subject of the email */
	subject?: string;
	/** Email headers */
	headers?: string;
	/** The contact ID who received the email */
	contact_id?: string;
	/** The email address the email was sent to */
	sent_to_address: string;
	/** List of CC email addresses */
	sent_to_cc_address_list?: Array<string>;
	/** List of BCC email addresses */
	sent_to_bcc_address_list?: Array<string>;
	/** The sender's email address */
	sent_from_address?: string;
	/** The reply-to email address */
	sent_from_reply_address?: string;
	/** When the email was sent, in ISO-8601 format. If omitted, the stored sent_time will be null. */
	sent_time?: string;
	/** When the email was received, in ISO-8601 format */
	received_time?: string;
	/** When the email was opened, in ISO-8601 format */
	opened_time?: string;
	/** When a link in the email was clicked, in ISO-8601 format */
	clicked_time?: string;
	/** Base64 encoded text */
	plain_content?: string;
	/** Base64 encoded HTML */
	html_content?: string;
	/** Provider that sent the email, defaults to UNKNOWN */
	original_provider?: 'UNKNOWN' | 'INFUSIONSOFT' | 'MICROSOFT' | 'GOOGLE';
	/** Provider id that sent the email, must be unique when combined with provider. If omitted a UUID without dashes is autogenerated for the record. */
	original_provider_id?: string;
	/** The email address of the synced email account that generated this message. */
	provider_source_id?: string;
};

export type KeapCreateFreeTrialDiscountCriteriaInput = {
	/** Type of criteria: DATE_RANGE, PROMO_CODE, PRODUCT, SUBSCRIPTION_PLAN, or ORDER_TOTAL */
	type?:
		| 'DATE_RANGE'
		| 'PROMO_CODE'
		| 'PRODUCT'
		| 'SUBSCRIPTION_PLAN'
		| 'ORDER_TOTAL';
	/** Promotional code for PROMO_CODE criteria */
	code?: string;
	/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_start_time?: string;
	/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_end_time?: string;
	/** Product ID for PRODUCT criteria */
	product_id?: string;
	/** Minimum product quantity for PRODUCT criteria */
	product_quantity_min?: number;
	/** Maximum product quantity for PRODUCT criteria */
	product_quantity_max?: number;
	/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
	plan_id?: string;
	/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
	subscription_quantity?: number;
	/** Total amount threshold for ORDER_TOTAL criteria */
	total_amount?: number;
	/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
	operator?: 'LESS_THAN' | 'GREATER_THAN';
};

export type KeapCreateOpportunityStageChecklistItemInput = {
	description: string;
	required: boolean;
	/** Must be Numeric could be negative values as well for ordering */
	order: number;
};

export type KeapCreateOrderItemRequestInput = {
	/** The name of the order item. Must not be whitespace. If not specified, the product name will be used. */
	name?: string;
	/** The description of the order item. Must not be whitespace. */
	description?: string;
	/** The quantity. Must be greater than or equal to 1. */
	quantity: number;
	/** The notes for the order item. Must not be whitespace. */
	notes?: string;
	/** The discount details. Used only for discount item types; ignored for every other type. When omitted, discount_method defaults to AMOUNT and amount to 0. */
	discount?: KeapDiscountInput;
	/** The tax details. Only considered when item_type is TAX; ignored for every other type. */
	tax?: KeapTaxInput;
	/** The id of the product to be added to the order. Must be a valid product id. Required for item_type PRODUCT or SUBSCRIPTION. */
	product_id?: string;
	/** The id of the subscription plan to be added to the order. Must be a valid subscription plan id. Required only when the item_type is SUBSCRIPTION. */
	subscription_plan_id?: string;
	/** A short description of the subscription's schedule. Used only for item_type SUBSCRIPTION. Must not be whitespace. */
	subscription_plan_description?: string;
	/** The type of this order item. Will default to [PRODUCT] if omitted. */
	item_type?:
		| 'PRODUCT'
		| 'SHIPPING'
		| 'TAX'
		| 'FINANCE_CHARGE'
		| 'SUBSCRIPTION'
		| 'DISCOUNT'
		| 'DISCOUNT_FREE_TRIAL'
		| 'DISCOUNT_ORDER_TOTAL'
		| 'DISCOUNT_PRODUCT'
		| 'DISCOUNT_PRODUCT_CATEGORY'
		| 'DISCOUNT_SHIPPING'
		| 'OTHER'
		| 'FEE';
	/** The price per unit. For item_type PRODUCT or SUBSCRIPTION, if not specified, the product price will be used. */
	price_per_unit?: number;
	/** The cost per unit. Used only for item_type PRODUCT or SUBSCRIPTION. If not specified, the product cost will be used. */
	cost_per_unit?: number;
};

export type KeapCreateOrderTotalDiscountCriteriaInput = {
	/** Type of criteria: DATE_RANGE, PROMO_CODE, PRODUCT, SUBSCRIPTION_PLAN, or ORDER_TOTAL */
	type?:
		| 'DATE_RANGE'
		| 'PROMO_CODE'
		| 'PRODUCT'
		| 'SUBSCRIPTION_PLAN'
		| 'ORDER_TOTAL';
	/** Promotional code for PROMO_CODE criteria */
	code?: string;
	/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_start_time?: string;
	/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_end_time?: string;
	/** Product ID for PRODUCT criteria */
	product_id?: string;
	/** Minimum product quantity for PRODUCT criteria */
	product_quantity_min?: number;
	/** Maximum product quantity for PRODUCT criteria */
	product_quantity_max?: number;
	/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
	plan_id?: string;
	/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
	subscription_quantity?: number;
	/** Total amount threshold for ORDER_TOTAL criteria */
	total_amount?: number;
	/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
	operator?: 'LESS_THAN' | 'GREATER_THAN';
};

export type KeapCreateProductDiscountCriteriaInput = {
	/** Type of criteria: DATE_RANGE, PROMO_CODE, PRODUCT, SUBSCRIPTION_PLAN, or ORDER_TOTAL */
	type?:
		| 'DATE_RANGE'
		| 'PROMO_CODE'
		| 'PRODUCT'
		| 'SUBSCRIPTION_PLAN'
		| 'ORDER_TOTAL';
	/** Promotional code for PROMO_CODE criteria */
	code?: string;
	/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_start_time?: string;
	/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_end_time?: string;
	/** Product ID for PRODUCT criteria */
	product_id?: string;
	/** Minimum product quantity for PRODUCT criteria */
	product_quantity_min?: number;
	/** Maximum product quantity for PRODUCT criteria */
	product_quantity_max?: number;
	/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
	plan_id?: string;
	/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
	subscription_quantity?: number;
	/** Total amount threshold for ORDER_TOTAL criteria */
	total_amount?: number;
	/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
	operator?: 'LESS_THAN' | 'GREATER_THAN';
};

export type KeapCreateProductOptionListOptionInput = {
	/** The displayable name of the option item. Cannot be whitespace only. */
	item_label?: string;
	/** An internal code (e.g. sku) to associate the item option. */
	item_code?: string;
	/** The order in which this item will be displayed among other items. Minimum is 0. Lower values indicate higher priority in order. */
	item_display_order?: number;
	/** An amount to adjust to the product price is selected. Negative value indicates subtraction from price. */
	price_adjustment?: number;
};

export type KeapCreateProductOptionTextOptionInput = {
	/** Minimum allowable characters. Minimum is 0. */
	minimum_characters?: number;
	/** Maximum allowable characters. Minimum is 0. */
	maximum_characters?: number;
	/** Whether or not to allow whitespace in the text. */
	allow_spaces?: boolean;
	/** Restricts the text to start with certain character types. Valid values are NONE, LETTER, DIGIT, BOTH. */
	only_starts_with?: 'NONE' | 'LETTER' | 'DIGIT' | 'BOTH';
	/** Restricts the text to end with certain character types. Valid values are NONE, LETTER, DIGIT, BOTH. */
	only_ends_with?: 'NONE' | 'LETTER' | 'DIGIT' | 'BOTH';
	/** Restricts the text to contain certain character types. Valid values are NONE, LETTER, DIGIT, BOTH. */
	only_contains?: 'NONE' | 'LETTER' | 'DIGIT' | 'BOTH';
	/** An error message to display if any rules are broken. Cannot be whitespace only. */
	error_message?: string;
};

export type KeapCreateShippingDiscountCriteriaInput = {
	/** Type of criteria: DATE_RANGE, PROMO_CODE, PRODUCT, SUBSCRIPTION_PLAN, or ORDER_TOTAL */
	type?:
		| 'DATE_RANGE'
		| 'PROMO_CODE'
		| 'PRODUCT'
		| 'SUBSCRIPTION_PLAN'
		| 'ORDER_TOTAL';
	/** Promotional code for PROMO_CODE criteria */
	code?: string;
	/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_start_time?: string;
	/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_end_time?: string;
	/** Product ID for PRODUCT criteria */
	product_id?: string;
	/** Minimum product quantity for PRODUCT criteria */
	product_quantity_min?: number;
	/** Maximum product quantity for PRODUCT criteria */
	product_quantity_max?: number;
	/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
	plan_id?: string;
	/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
	subscription_quantity?: number;
	/** Total amount threshold for ORDER_TOTAL criteria */
	total_amount?: number;
	/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
	operator?: 'LESS_THAN' | 'GREATER_THAN';
};

export type KeapCustomFieldInput = {
	content?: KeapJsonValue;
	id?: string;
};

export type KeapCustomFieldOptionInput = {
	id?: string;
	label?: string;
};

export type KeapCustomFieldValueInput = {
	id?: string;
	/** The value of the custom field. Text custom field values have a maximum length of 65535 characters. */
	content?: KeapJsonValue;
};

export type KeapCustomFieldValueObjectInput = {
	id?: string;
	/** The value of the custom field. Text custom field values have a maximum length of 65535 characters. */
	content?: KeapJsonValue;
};

export type KeapDiscountInput = {
	/** Discount amount */
	amount?: number;
	/** Discount item ID */
	special_item_id?: string;
	/** Discount method */
	discount_method?: 'AMOUNT' | 'PERCENT';
};

export type KeapEmailAddressInput = {
	/** Email address. Maximum length is 75 characters for EMAIL1 and 100 characters for EMAIL2 and EMAIL3. */
	email?: string;
	/** Email address slot */
	field?: 'EMAIL_FIELD_UNSPECIFIED' | 'EMAIL1' | 'EMAIL2' | 'EMAIL3';
	/** Reason for opting in */
	opt_in_reason?: string;
	is_opt_in?: boolean;
	email_opt_status?:
		| 'UNENGAGED_MARKETABLE'
		| 'SINGLE_OPT_IN'
		| 'DOUBLE_OPT_IN'
		| 'CONFIRMED'
		| 'UNENGAGED_NON_MARKETABLE'
		| 'NON_MARKETABLE'
		| 'LOCKDOWN'
		| 'BOUNCE'
		| 'HARD_BOUNCE'
		| 'MANUAL'
		| 'ADMIN'
		| 'SYSTEM'
		| 'LIST_UNSUBSCRIBE'
		| 'FEEDBACK'
		| 'SPAM'
		| 'INVALID'
		| 'DEACTIVATED';
};

export type KeapEmailAddressRequestInput = {
	/** Email address. Maximum length is 75 characters for EMAIL1 and 100 characters for EMAIL2 and EMAIL3. */
	email?: string;
	/** Email address slot */
	field?: 'EMAIL_FIELD_UNSPECIFIED' | 'EMAIL1' | 'EMAIL2' | 'EMAIL3';
	/** Reason for opting in */
	opt_in_reason?: string;
};

/** An attachment for an email */
export type KeapEmailSendRequestAttachmentInput = {
	/** The filename of the attached file, including extension. The extension determines whether the attachment is accepted; only the following extensions are supported (case-insensitive): - Image: bmp, cdr, fpx, gif, jif, jiff, jp2, jpeg, jpg, jpx, j2k, pcd, pdf, png, psd, pspimage, thm, tif, tiff, yuv… */
	file_name: string;
	/** The content of the attachment, encoded in Base64 */
	file_data: string;
};

export type KeapFaxNumberInput = {
	/** Fax number */
	number?: string;
	/** Fax type */
	type?: string;
	/** Fax number slot */
	field?: 'FAX_NUMBER_FIELD_UNSPECIFIED' | 'FAX1' | 'FAX2';
};

export type KeapOriginRequestInput = {
	ip_address?: string;
};

export type KeapPhoneNumberInput = {
	/** Phone extension */
	extension?: string;
	/** Phone number. Maximum length is 40 characters for PHONE1-PHONE3 and 20 characters for PHONE4-PHONE5. */
	number?: string;
	/** Phone type */
	type?: string;
	/** Phone number slot */
	field?:
		| 'PHONE_NUMBER_FIELD_UNSPECIFIED'
		| 'PHONE1'
		| 'PHONE2'
		| 'PHONE3'
		| 'PHONE4'
		| 'PHONE5';
	/** Phone number in E.164 format */
	number_e164?: string;
};

export type KeapProductInventoryDetailInput = {
	/** The inventory limit for this product. Must be greater than or equal to 0. */
	inventory_limit?: number;
	/** The current inventory count for this product. Must be greater than or equal to 0. This field is omitted in List responses. */
	inventory_count?: number;
	/** The flag to enable out of stock inventory */
	out_of_stock_enabled?: boolean;
	/** The email address for notifications about inventory */
	email_for_inventory_notifications?: string;
};

export type KeapSocialAccountInput = {
	/** Social account username or handle. Maximum length is 255 characters. */
	name?: string;
	/** Social account type */
	type:
		| 'SOCIAL_ACCOUNT_TYPE_UNSPECIFIED'
		| 'FACEBOOK'
		| 'LINKED_IN'
		| 'TWITTER'
		| 'INSTAGRAM'
		| 'SNAPCHAT'
		| 'YOUTUBE'
		| 'PINTEREST';
};

export type KeapTaxInput = {
	/** Name/label of the tax being applied. Defaults to the order item's name if not specified. Cannot be blank. */
	name?: string;
	/** The tax rate in percent. Must be greater than 0 and less than or equal to 100. */
	rate?: number;
};

export type KeapUpdateFreeTrialDiscountCriteriaInput = {
	/** Type of criteria: DATE_RANGE, PROMO_CODE, PRODUCT, SUBSCRIPTION_PLAN, or ORDER_TOTAL */
	type?:
		| 'DATE_RANGE'
		| 'PROMO_CODE'
		| 'PRODUCT'
		| 'SUBSCRIPTION_PLAN'
		| 'ORDER_TOTAL';
	/** Promotional code for PROMO_CODE criteria */
	code?: string;
	/** Unique identifier for this criteria */
	criteria_id: string;
	/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_start_time?: string;
	/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_end_time?: string;
	/** Product ID for PRODUCT criteria */
	product_id?: string;
	/** Minimum product quantity for PRODUCT criteria */
	product_quantity_min?: number;
	/** Maximum product quantity for PRODUCT criteria */
	product_quantity_max?: number;
	/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
	plan_id?: string;
	/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
	subscription_quantity?: number;
	/** Total amount threshold for ORDER_TOTAL criteria */
	total_amount?: number;
	/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
	operator?: 'LESS_THAN' | 'GREATER_THAN';
};

export type KeapUpdateOpportunityStageChecklistItemInput = {
	/** Checklist item ID */
	id?: string;
	/** Item description */
	description: string;
	/** Whether item is required */
	required: boolean;
	/** Display order position */
	order: number;
};

export type KeapUpdateOrderTotalDiscountCriteriaInput = {
	/** Promotional code for PROMO_CODE criteria */
	code?: string;
	/** Unique identifier for this criteria */
	criteria_id: string;
	/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_start_time?: string;
	/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_end_time?: string;
	/** Product ID for PRODUCT criteria */
	product_id?: string;
	/** Minimum product quantity for PRODUCT criteria */
	product_quantity_min?: number;
	/** Maximum product quantity for PRODUCT criteria */
	product_quantity_max?: number;
	/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
	plan_id?: string;
	/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
	subscription_quantity?: number;
	/** Total amount threshold for ORDER_TOTAL criteria */
	total_amount?: number;
	/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
	operator?: 'LESS_THAN' | 'GREATER_THAN';
};

export type KeapUpdateProductDiscountCriteriaInput = {
	/** Promotional code for PROMO_CODE criteria */
	code?: string;
	/** Unique identifier for this criteria */
	criteria_id: string;
	/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_start_time?: string;
	/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_end_time?: string;
	/** Product ID for PRODUCT criteria */
	product_id?: string;
	/** Minimum product quantity for PRODUCT criteria */
	product_quantity_min?: number;
	/** Maximum product quantity for PRODUCT criteria */
	product_quantity_max?: number;
	/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
	plan_id?: string;
	/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
	subscription_quantity?: number;
	/** Total amount threshold for ORDER_TOTAL criteria */
	total_amount?: number;
	/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
	operator?: 'LESS_THAN' | 'GREATER_THAN';
};

export type KeapUpdateShippingDiscountCriteriaInput = {
	/** Promotional code for PROMO_CODE criteria */
	code?: string;
	/** Unique identifier for this criteria */
	criteria_id: string;
	/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_start_time?: string;
	/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_end_time?: string;
	/** Product ID for PRODUCT criteria */
	product_id?: string;
	/** Minimum product quantity for PRODUCT criteria */
	product_quantity_min?: number;
	/** Maximum product quantity for PRODUCT criteria */
	product_quantity_max?: number;
	/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
	plan_id?: string;
	/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
	subscription_quantity?: number;
	/** Total amount threshold for ORDER_TOTAL criteria */
	total_amount?: number;
	/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
	operator?: 'LESS_THAN' | 'GREATER_THAN';
};

export type KeapUpdatedPaymentPlanInput = {
	/** Whether to auto-charge payments */
	auto_charge?: boolean;
	/** Maximum charge attempts */
	max_charge_attempts?: number;
	/** Days between retry attempts */
	days_between_retries?: number;
	/** Payment method ID */
	payment_method_id?: string;
	/** Initial payment amount */
	initial_payment_amount?: number;
	/** ISO date of the initial payment in pay plan */
	initial_payment_date?: string;
	/** ISO date of the start of pay plan */
	plan_start_date?: string;
	/** Number of payments in the plan */
	number_of_payments?: number;
	/** Days between each payment */
	days_between_payments?: number;
};

/** Response containing the results of achieving a goal */
export type KeapAchieveGoalResponse = {
	/** List of results for each goal that was achieved. Contains information about flows started and stopped as a result. */
	results?: Array<KeapGoalEventResultDTO> | null;
};

export type KeapAchieveWordPressOptInGoalResult = {
	successful?: boolean | null;
};

export type KeapAddContactsToSequenceResponse = {
	/** A map containing the contact ID as key and the result of adding them to the sequence as value */
	add_to_sequence_results?: Record<string, string> | null;
};

export type KeapAddToAutomationSequenceResponse = {
	/** A map containing the contact ID as key and the result of adding them to the sequence as value */
	add_to_automation_sequence_results?: Record<string, string> | null;
};

export type KeapAddress = {
	/** Deprecated. The long-name descriptive version of the Country Code. Please use 'country_code' for POST/PATCH operations. Maximum length is 100 characters. */
	country?: string | null;
	/** Street address line 1. Maximum length is 75 characters for the BILLING address and 100 characters for the SHIPPING and OTHER addresses. */
	line1?: string | null;
	/** Street address line 2. Maximum length is 75 characters for the BILLING address and 100 characters for the SHIPPING and OTHER addresses. */
	line2?: string | null;
	/** The municipality to which the address belongs. Maximum length is 50 characters for the BILLING address and 100 characters for the SHIPPING and OTHER addresses. */
	locality?: string | null;
	/** The long-name descriptive version of the Region Code. Please use 'region_code' for POST/PATCH operations. Maximum length is 50 characters. */
	region?: string | null;
	/** Address type field */
	field?: string | null;
	/** An ISO 3166-2 Country Code (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) */
	country_code?: string | null;
	/** Postal or ZIP code. Maximum length is 15 characters for the BILLING and OTHER addresses and 20 characters for the SHIPPING address. */
	postal_code?: string | null;
	/** An ISO 3166-2 Province Code, such as one of the US States (https://en.wikipedia.org/wiki/ISO_3166-2:US) */
	region_code?: string | null;
	/** ZIP code (US). Maximum length is 15 characters for the BILLING and OTHER addresses and 20 characters for the SHIPPING address. */
	zip_code?: string | null;
	/** ZIP+4 extension. Maximum length is 10 characters. */
	zip_four?: string | null;
};

export type KeapAffiliateCommission = {
	/** Description of the product or line item associated with this commission */
	description?: string | null;
	/** Amount earned for this commission */
	amount_earned?: number | null;
	/** First name of the contact associated with this commission */
	contact_first_name?: string | null;
	/** Last name of the contact associated with this commission */
	contact_last_name?: string | null;
	/** ID of the invoice associated with this commission */
	invoice_id?: string | null;
	/** When the commission was earned. In ISO-8601 format */
	time_earned?: string | null;
	/** ID of the contact associated with this commission */
	contact_id?: string | null;
	/** ID of the sales affiliate */
	sales_affiliate_id?: string | null;
	/** The name of the sales affiliate */
	sales_affiliate_name?: string | null;
	/** Name of the product or line item associated with this commission */
	product_name?: string | null;
};

export type KeapAffiliateCommissionEarned = {
	/** Total commission earned by affiliate */
	affiliate_commission_total?: number | null;
	/** URL to view affiliate ledger */
	view_ledger_url?: string | null;
};

export type KeapAffiliateCommissionProgramResponse = {
	/** Commission program ID */
	id?: string | null;
	/** Program name */
	name?: string | null;
	/** Program notes */
	notes?: string | null;
	/** Program priority */
	priority?: number | null;
};

export type KeapAffiliateLink = {
	/** Affiliate link ID */
	id?: string | null;
	/** Link name */
	name?: string | null;
	/** URL code for tracking */
	code?: string | null;
	/** Associated affiliate ID */
	affiliate_id?: string | null;
	/** URL code for tracking. Deprecated: use 'code' instead. */
	local_url_code?: string | null;
	/** Destination URL. This field is deprecated. Use 'website_address' instead. */
	redirect_url?: string | null;
	/** Destination URL */
	website_address?: string | null;
	/** Associated program IDs */
	program_ids?: Array<string> | null;
	/** Date link was created (ISO-8601) */
	date_created?: string | null;
};

export type KeapAffiliateProgramResource = {
	/** The program resource identifier */
	id?: string | null;
	/** The program resource title */
	title?: string | null;
	/** The type of resource */
	type?: string | null;
	/** The resource notes. */
	notes?: string | null;
	/** The URL to the resource. */
	url?: string | null;
	/** The order which the resource to be displayed. Minimum value is 0. Lower values indicate higher priority. */
	order?: number | null;
	/** The contents of the PAGE or EMAIL. In HTML format. */
	content_html?: string | null;
	/** The width of the page for PAGE types, in pixels. */
	page_width?: number | null;
	/** The height of the page for PAGE types, in pixels. */
	page_height?: number | null;
	/** A list of commission programs using this resource. */
	commission_programs?: Array<KeapResourceCommissionProgram> | null;
};

export type KeapAffiliateProgramV2 = {
	/** Commission program ID */
	id?: string | null;
	/** The affiliate commission program name */
	name?: string | null;
	/** The Affiliate commission program priority */
	priority?: string | null;
	/** The affiliate commission program notes */
	notes?: string | null;
	/** The created time of affiliate commission program */
	create_time?: string | null;
	/** The list of affiliate_ids using this commission program */
	affiliate_ids?: Array<string> | null;
};

export type KeapAffiliateSummaryRecord = {
	affiliateId?: number | null;
	clawbacks?: number | null;
	balance?: number | null;
	amountEarned?: number | null;
};

export type KeapApplicationCompany = {
	name?: string | null;
	country?: string | null;
	email?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	phone?: string | null;
	website?: string | null;
	street_address_1?: string | null;
	street_address_2?: string | null;
	phone_ext?: string | null;
	caller_id_number?: string | null;
	web_logo_url?: string | null;
};

export type KeapApplicationConfigurationModuleAffiliate = {
	commission?: KeapApplicationConfigurationModuleAffiliateCommission | null;
	choose_affiliate?: boolean | null;
	custom_affiliate_url?: string | null;
	display_affiliate_ip_address?: boolean | null;
	do_not_notify_affiliate?: boolean | null;
	use_referral_history_if_no_tracking_cookie?: boolean | null;
	skip_pay_if_unused?: boolean | null;
};

export type KeapApplicationConfigurationModuleAffiliateCommission = {
	levels?: number | null;
	calculation_type?: string | null;
	participant_types?: string | null;
};

export type KeapApplicationConfigurationModuleApplication = {
	company?: KeapApplicationCompany | null;
	time_zone?: string | null;
	default_view_locale?: string | null;
	features_enabled?: KeapApplicationFeaturesEnabled | null;
};

export type KeapApplicationConfigurationModuleAppointment = {
	appointment_types?: string | null;
	share_opportunity_with_related_user?: boolean | null;
};

export type KeapApplicationConfigurationModuleContact = {
	title_types?: string | null;
	suffix_types?: string | null;
	contact_types?: string | null;
	phone_types?: string | null;
	fax_types?: string | null;
	address_labels?: KeapApplicationConfigurationModuleContactAddressLabels | null;
	disable_contact_edit_in_client_login?: boolean | null;
	default_new_contact_form?: string | null;
};

export type KeapApplicationConfigurationModuleContactAddressLabels = {
	line_1?: string | null;
	line_2?: string | null;
	line_3?: string | null;
};

export type KeapApplicationConfigurationModuleEcommerce = {
	currency?: string | null;
	default_country?: string | null;
	default_merchant?: string | null;
	credit_card_types?: string | null;
	default_tax?: string | null;
	payment_types?: string | null;
	default_to_auto_charge?: boolean | null;
	default_charge_max_retry_attempts?: number | null;
	default_number_of_days_between_charge_attempts?: number | null;
	merchant_account_max_retry_attempts?: number | null;
	promo_codes?: string | null;
	track_cost_per_unit?: boolean | null;
	track_inventory?: boolean | null;
};

export type KeapApplicationConfigurationModuleEmail = {
	default_opt_in_link?: string | null;
	default_opt_out_link?: string | null;
	whitelisted_domains?: string | null;
	hide_emails_to_and_from_domains?: string | null;
	append_contact_key_to_links?: boolean | null;
};

export type KeapApplicationConfigurationModuleForms = {
	spam_filters_enabled?: boolean | null;
};

export type KeapApplicationConfigurationModuleFulfillment = {
	default_message_to?: string | null;
	default_message_fields?: string | null;
};

export type KeapApplicationConfigurationModuleInvoice = {
	tax_label?: string | null;
};

export type KeapApplicationConfigurationModuleNote = {
	appointment_types?: string | null;
	share_opportunity_with_related_user?: boolean | null;
};

export type KeapApplicationConfigurationModuleOpportunity = {
	states?: KeapApplicationConfigurationModuleOpportunityStates | null;
	default_stage?: string | null;
};

export type KeapApplicationConfigurationModuleOpportunityStates = {
	active?: KeapApplicationConfigurationModuleOpportunityStatesActive | null;
	win?: KeapApplicationConfigurationModuleOpportunityStatesWin | null;
	loss?: KeapApplicationConfigurationModuleOpportunityStatesLoss | null;
};

export type KeapApplicationConfigurationModuleOpportunityStatesActive = {
	stages?: string | null;
};

export type KeapApplicationConfigurationModuleOpportunityStatesLoss = {
	reasons?: string | null;
	stage?: string | null;
};

export type KeapApplicationConfigurationModuleOpportunityStatesWin = {
	reasons?: string | null;
	stage?: string | null;
};

export type KeapApplicationConfigurationModuleTask = {
	appointment_types?: string | null;
	share_opportunity_with_related_user?: boolean | null;
};

export type KeapApplicationConfigurationModuleTemplate = {
	default_country_code?: number | null;
	default_user_id?: string | null;
};

export type KeapApplicationFeaturesEnabled = {
	marketing?: boolean | null;
};

/** Tag with application timestamp */
export type KeapAppliedTag = {
	/** The tag applied */
	tag?: KeapTag | null;
	/** The time the tag was applied to the contact, in ISO 8601 format */
	applied_time?: string | null;
};

export type KeapApplyTagsResponse = {
	results?: Record<string, string> | null;
};

export type KeapAssignedProducts = {
	/** The product category ID */
	product_category_id?: string | null;
	/** Assigned product IDs */
	product_ids?: Array<string> | null;
};

export type KeapAutomation = {
	/** The unique identifier of the automation */
	id?: string | null;
	/** The title of the automation */
	title?: string | null;
	/** List of category IDs associated with this automation */
	categories?: Array<string> | null;
	/** The publication status of the automation */
	status?: string | null;
	/** Whether the automation is locked for editing */
	locked?: boolean | null;
	/** Number of contacts currently active in this automation */
	active_contacts?: number | null;
	/** Error message if the automation has issues */
	error_message?: string | null;
	/** The date and time when the automation was published. In ISO-8601 format */
	published_date?: string | null;
	/** The user ID who published the automation */
	published_by?: string | null;
	/** The timezone used when publishing */
	published_timezone?: string | null;
	/** Current edit lock status information */
	current_edit_lock_status?: KeapAutomationLockStatus | null;
};

/** An automation category */
export type KeapAutomationCategory = {
	/** The unique identifier of the category */
	id?: string | null;
	/** The name of the category */
	name?: string | null;
	/** Number of automations in this category */
	automation_count?: number | null;
};

export type KeapAutomationLockStatus = {
	/** Whether the automation is currently locked */
	locked?: boolean | null;
	/** The ID of the user who has the lock */
	user_id?: string | null;
	/** The username of the user who has the lock */
	user_name?: string | null;
	/** The first name of the user who has the lock */
	user_firstname?: string | null;
};

export type KeapBasicCompany = {
	/** Company ID */
	id?: string | null;
	/** Company name */
	company_name?: string | null;
};

export type KeapBasicContact = {
	id?: string | null;
	email?: string | null;
	given_name?: string | null;
	family_name?: string | null;
};

export type KeapBasicUser = {
	/** User ID */
	id?: string | null;
	/** First name */
	given_name?: string | null;
	/** Last name */
	family_name?: string | null;
	/** Email address */
	email_address?: string | null;
};

export type KeapBusinessProfileAddressResponse = {
	line1?: string | null;
	line2?: string | null;
	/** The municipality to which the address belongs */
	locality?: string | null;
	/** The long-name descriptive version of the Region Code */
	region?: string | null;
	/** An ISO 3166-1 Country Code (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) */
	country_code?: string | null;
	postal_code?: string | null;
};

export type KeapCampaign = {
	/** The unique identifier of the campaign */
	id?: string | null;
	/** The name of the campaign */
	name?: string | null;
	/** Whether the campaign is locked for editing */
	locked?: boolean | null;
	/** The date and time when the campaign was created. In ISO-8601 format */
	date_created?: string | null;
	/** The date and time when the campaign was published. In ISO-8601 format */
	published_date?: string | null;
	/** Whether the campaign is published */
	published_status?: boolean | null;
	/** Error message if the campaign has issues */
	error_message?: string | null;
	/** The timezone of the campaign */
	time_zone?: string | null;
	/** The timezone used when the campaign was published */
	published_time_zone?: string | null;
	/** The global ID of the user who created the campaign */
	created_by_global_id?: string | null;
	/** Number of contacts currently active in this campaign */
	active_contact_count?: number | null;
	/** Number of contacts who have completed this campaign */
	completed_contact_count?: number | null;
};

export type KeapCardInfo = {
	brand?: string | null;
	/** A token that uniquely identifies the card info */
	fingerprint?: string | null;
	/** The card type. Valid values are: CREDIT, DEBIT, PREPAID. */
	card_type?: string | null;
	last_four?: string | null;
	/** Four-digit expiration year */
	expiration_year?: string | null;
	/** Two-digit expiration month */
	expiration_month?: string | null;
};

export type KeapCategoryDiscount = {
	/** Unique identifier for this category discount */
	id?: string | null;
	/** Name of the discount */
	name?: string | null;
	/** Description of the discount */
	description?: string | null;
	/** List of criteria that must be met for this discount to apply */
	criteria?: Array<KeapCategoryDiscountCriteriaResponse> | null;
	/** Percentage discount to apply (0-100) */
	discount_percent?: number | null;
	/** Whether to apply this discount to commission calculations */
	apply_to_commissions?: boolean | null;
	/** List of product category IDs this discount applies to */
	product_categories?: Array<string> | null;
};

export type KeapCategoryDiscountCriteriaResponse = {
	/** Type of criteria: DATE_RANGE or PROMO_CODE */
	type?: string | null;
	/** Promotional code for PROMO_CODE criteria */
	code?: string | null;
	/** Unique identifier for this criteria */
	criteria_id?: string | null;
	/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_start_time?: string | null;
	/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_end_time?: string | null;
};

export type KeapCategoryReference = {
	/** The unique identifier for the tag category */
	id?: string | null;
};

export type KeapCheckListItemDetails = {
	id?: number | null;
	description?: string | null;
	required?: boolean | null;
	instance_id?: number | null;
	item_order?: number | null;
	done_date?: string | null;
};

export type KeapChecklistItem = {
	/** Checklist item ID */
	id?: string | null;
	/** Item description */
	description?: string | null;
	/** Whether item is required */
	required?: boolean | null;
	/** Display order */
	order?: number | null;
};

export type KeapCommissionItem = {
	/** The percentage to be paid for Sale. */
	sale_percent?: number | null;
	/** The fixed dollar amount to be paid for Sale. */
	sale_amount?: number | null;
	/** The percentage to be paid for Lead. */
	lead_percent?: number | null;
	/** The fixed dollar amount to be paid for Lead. */
	lead_amount?: number | null;
};

export type KeapCompany = {
	/** Unique identifier */
	id?: string | null;
	/** The company's address */
	address?: KeapAddress | null;
	/** Notes about the company */
	notes?: string | null;
	/** The company's website URL */
	website?: string | null;
	/** Name suffix */
	suffix?: string | null;
	/** Name prefix or salutation */
	title?: string | null;
	/** Comma-delimited list of tag IDs applied to this company */
	groups?: string | null;
	/** The name of the company */
	company_name?: string | null;
	custom_fields?: Array<KeapCustomFieldValue> | null;
	email_address?: KeapEmailAddress | null;
	fax_number?: KeapFaxNumber | null;
	phone_number?: KeapPhoneNumber | null;
	/** Last update timestamp (ISO-8601) */
	update_time?: string | null;
	/** Creation timestamp (ISO-8601) */
	create_time?: string | null;
	/** The anniversary date */
	anniversary_date?: string | null;
	/** The name of the company contact's assistant */
	assistant_name?: string | null;
	/** The phone number of the company contact's assistant */
	assistant_phone?: string | null;
	/** Billing information for the company */
	billing_information?: string | null;
	/** The birth date */
	birth_date?: string | null;
	/** Type of contact */
	contact_type?: string | null;
	/** First name of the company contact */
	first_name?: string | null;
	/** Job title of the company contact */
	job_title?: string | null;
	/** Last name of the company contact */
	last_name?: string | null;
	/** Middle name of the company contact */
	middle_name?: string | null;
	/** Preferred name or nickname of the company contact */
	preferred_name?: string | null;
	/** ID of the user who owns this company */
	owner_id?: string | null;
	/** Referral code */
	referral_code?: string | null;
	/** Spouse's name */
	spouse_name?: string | null;
	/** The company's account ID */
	account_id?: string | null;
	/** ID of the user who created this company */
	created_by?: string | null;
	/** ID of the user who last updated this company */
	last_updated_by?: string | null;
};

export type KeapContact = {
	/** Unique identifier */
	id?: string | null;
	links?: Array<KeapLink> | null;
	addresses?: Array<KeapAddress> | null;
	/** Associated company */
	company?: KeapBasicCompany | null;
	origin?: KeapOrigin | null;
	/** Name prefix */
	prefix?: string | null;
	/** Name suffix */
	suffix?: string | null;
	/** Personal website URL */
	website?: string | null;
	groups?: string | null;
	/** Last update timestamp (ISO-8601) */
	update_time?: string | null;
	/** Creation timestamp (ISO-8601) */
	create_time?: string | null;
	/** Contact score value */
	score_value?: string | null;
	tag_ids?: Array<string> | null;
	/** The anniversary date */
	anniversary_date?: string | null;
	/** The birth date */
	birth_date?: string | null;
	/** Type of contact */
	contact_type?: string | null;
	custom_fields?: Array<KeapCustomFieldValue> | null;
	email_addresses?: Array<KeapEmailAddress> | null;
	/** Last name / surname */
	family_name?: string | null;
	fax_numbers?: Array<KeapFaxNumber> | null;
	/** First name */
	given_name?: string | null;
	/** Job title */
	job_title?: string | null;
	/** Lead source identifier */
	leadsource_id?: string | null;
	/** Middle name */
	middle_name?: string | null;
	/** ID of the user who owns this contact */
	owner_id?: string | null;
	phone_numbers?: Array<KeapPhoneNumber> | null;
	/** Preferred locale */
	preferred_locale?: string | null;
	/** Preferred name or nickname */
	preferred_name?: string | null;
	/** Referral code */
	referral_code?: string | null;
	social_accounts?: Array<KeapSocialAccount> | null;
	source_type?: string | null;
	/** Spouse's name */
	spouse_name?: string | null;
	/** Contact's timezone */
	time_zone?: string | null;
	utm_parameters?: Array<KeapContactUtmResponse> | null;
	account_id?: string | null;
	assistant_name?: string | null;
	assistant_phone?: string | null;
	billing_information?: string | null;
	created_by?: string | null;
	last_updated_by?: string | null;
};

export type KeapContactLink = {
	/** First contact ID in the link */
	contact1_id?: string | null;
	/** Second contact ID in the link */
	contact2_id?: string | null;
	/** Link type ID */
	link_type_id?: string | null;
	/** Link type name */
	link_type_name?: string | null;
};

export type KeapContactLinkType = {
	/** Link type ID */
	id?: string | null;
	/** Link type name */
	name?: string | null;
	/** Maximum number of links allowed */
	max_links?: number | null;
	/** Creation timestamp (ISO-8601) */
	create_time?: string | null;
};

export type KeapContactUtmResponse = {
	id?: number | null;
	keapSourceId?: string | null;
	utmSource?: string | null;
	utmMedium?: string | null;
	utmTerm?: string | null;
	utmCampaign?: string | null;
	utmContent?: string | null;
	firstTouch?: boolean | null;
	lastTouch?: boolean | null;
	dateCreated?: string | null;
};

export type KeapCountry = {
	codes?: KeapCountryCodes | null;
	name?: string | null;
};

export type KeapCountryCodes = {
	alpha2?: string | null;
	alpha3?: string | null;
};

export type KeapCreateCustomFieldResponse = {
	custom_field?: KeapCustomFieldMetaData | null;
};

/** Request to create an email record */
export type KeapCreateEmailSentRequest = {
	/** The subject of the email */
	subject?: string | null;
	/** Email headers */
	headers?: string | null;
	/** The contact ID who received the email */
	contact_id?: string | null;
	/** The email address the email was sent to */
	sent_to_address?: string | null;
	/** List of CC email addresses */
	sent_to_cc_address_list?: Array<string> | null;
	/** List of BCC email addresses */
	sent_to_bcc_address_list?: Array<string> | null;
	/** The sender's email address */
	sent_from_address?: string | null;
	/** The reply-to email address */
	sent_from_reply_address?: string | null;
	/** When the email was sent, in ISO-8601 format. If omitted, the stored sent_time will be null. */
	sent_time?: string | null;
	/** When the email was received, in ISO-8601 format */
	received_time?: string | null;
	/** When the email was opened, in ISO-8601 format */
	opened_time?: string | null;
	/** When a link in the email was clicked, in ISO-8601 format */
	clicked_time?: string | null;
	/** Base64 encoded text */
	plain_content?: string | null;
	/** Base64 encoded HTML */
	html_content?: string | null;
	/** Provider that sent the email, defaults to UNKNOWN */
	original_provider?: string | null;
	/** Provider id that sent the email, must be unique when combined with provider. If omitted a UUID without dashes is autogenerated for the record. */
	original_provider_id?: string | null;
	/** The email address of the synced email account that generated this message. */
	provider_source_id?: string | null;
};

export type KeapCurrencyValue = {
	/** The price amount in the smallest currency unit */
	amount?: number | null;
	/** Three-letter ISO currency code */
	currency_code?: string | null;
	/** The product amount formatted using the tenant's currency locale */
	formatted_amount?: string | null;
};

export type KeapCurrencyValueDetail = {
	/** The price amount in the smallest currency unit */
	amount?: number | null;
	/** Three-letter ISO currency code */
	currency_code?: string | null;
	/** The product amount formatted using the tenant's currency locale */
	formatted_amount?: string | null;
};

export type KeapCurrencyValueList = {
	/** The price amount in the smallest currency unit */
	amount?: number | null;
	/** Three-letter ISO currency code */
	currency_code?: string | null;
	/** The product amount formatted using the tenant's currency locale */
	formatted_amount?: string | null;
};

export type KeapCustomField = {
	content?: KeapJsonValue | null;
	id?: string | null;
};

export type KeapCustomFieldGroup = {
	id?: string | null;
	name?: string | null;
	order?: number | null;
	tab_id?: string | null;
	record_type?: string | null;
};

/** Metadata describing a custom field, including its type and options */
export type KeapCustomFieldMetaData = {
	/** The unique identifier of the custom field */
	id?: string | null;
	/** The display label of the custom field */
	label?: string | null;
	/** The list of available options for select/radio/multiselect/drilldown field types */
	options?: Array<KeapCustomFieldOption> | null;
	/** The entity type this custom field belongs to (e.g. CONTACT, COMPANY) */
	record_type?: string | null;
	/** The data type of the custom field (e.g. Text, Number, Date, Select) */
	field_type?: string | null;
	/** The default value for this custom field, if any */
	default_value?: string | null;
	/** The ID of the group this custom field belongs to */
	group_id?: string | null;
	/** The name of the group this custom field belongs to */
	group_name?: string | null;
	/** The database column name for this custom field. Use this value when filtering contacts (e.g. for field_name 'firstName1', filter with 'firstName1==John'). */
	field_name?: string | null;
};

export type KeapCustomFieldOption = {
	id?: string | null;
	label?: string | null;
};

export type KeapCustomFieldTab = {
	/** The unique identifier of the custom field tab */
	id?: string | null;
	/** The name of the custom field tab */
	name?: string | null;
	/** The display order of the tab */
	order?: number | null;
	/** The record type this tab belongs to (e.g., CONTACT, COMPANY, OPPORTUNITY, REFERRAL_PARTNER, ORDER, SUBSCRIPTION, TASK_NOTE_APPOINTMENT) */
	record_type?: string | null;
};

export type KeapCustomFieldValue = {
	id?: string | null;
	/** The value of the custom field. Text custom field values have a maximum length of 65535 characters. */
	content?: KeapJsonValue | null;
};

export type KeapCustomFieldValueObject = {
	id?: string | null;
	/** The value of the custom field. Text custom field values have a maximum length of 65535 characters. */
	content?: KeapJsonValue | null;
};

export type KeapDefaultCommission = {
	/** The payout type for this commission. */
	payout_type?: string | null;
	/** Level 1 fixed dollar amount to be paid for commission. This will be set for the Sale. This is deprecated for `level_1` */
	dollar_amount?: number | null;
	/** Level 1 percentage to be paid for commission (0-100). This will be set for the Sale. This is deprecated for `level_1` */
	percentage?: number | null;
	/** Payout rules for any unused commissions. */
	unused?: KeapCommissionItem | null;
	/** Payout rules for Level 1 recipients of the commission. */
	level_1?: KeapCommissionItem | null;
	/** Payout rules for Level 2 recipients of the commission. */
	level_2?: KeapCommissionItem | null;
};

/** Response from deleting email records */
export type KeapDeleteEmailsResponse = {
	/** Map of email ID to deletion result (SUCCESS, NO_PERMISSION, EMAIL_ID_NOT_FOUND) */
	results?: Record<string, string> | null;
};

export type KeapDiscount = {
	/** Discount amount */
	amount?: number | null;
	/** Discount item ID */
	special_item_id?: string | null;
	/** Discount method */
	discount_method?: string | null;
};

export type KeapDiscountCriteria = {
	/** Type of criteria: DATE_RANGE, PROMO_CODE, PRODUCT, SUBSCRIPTION_PLAN, or ORDER_TOTAL */
	type?: string | null;
	/** Promotional code for PROMO_CODE criteria */
	code?: string | null;
	/** Unique identifier for this criteria */
	criteria_id?: string | null;
	/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_start_time?: string | null;
	/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_end_time?: string | null;
	/** Product ID for PRODUCT criteria */
	product_id?: string | null;
	/** Minimum product quantity for PRODUCT criteria */
	product_quantity_min?: number | null;
	/** Maximum product quantity for PRODUCT criteria */
	product_quantity_max?: number | null;
	/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
	plan_id?: string | null;
	/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
	subscription_quantity?: number | null;
	/** Total amount threshold for ORDER_TOTAL criteria */
	total_amount?: number | null;
	/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
	operator?: string | null;
};

export type KeapEmailAddress = {
	/** Email address. Maximum length is 75 characters for EMAIL1 and 100 characters for EMAIL2 and EMAIL3. */
	email?: string | null;
	/** Email address slot */
	field?: string | null;
	/** Reason for opting in */
	opt_in_reason?: string | null;
	is_opt_in?: boolean | null;
	email_opt_status?: string | null;
};

/** A sent email record */
export type KeapEmailSent = {
	/** The unique identifier of the email */
	id?: string | null;
	/** The subject of the email */
	subject?: string | null;
	/** Email headers */
	headers?: string | null;
	/** The contact ID who received the email */
	contact_id?: string | null;
	/** The email address the email was sent to */
	sent_to_address?: string | null;
	/** List of CC email addresses */
	sent_to_cc_address_list?: Array<string> | null;
	/** List of BCC email addresses */
	sent_to_bcc_address_list?: Array<string> | null;
	/** The sender's email address */
	sent_from_address?: string | null;
	/** The reply-to email address */
	sent_from_reply_address?: string | null;
	/** When the email was sent, in ISO-8601 format */
	sent_time?: string | null;
	/** When the email was received, in ISO-8601 format */
	received_time?: string | null;
	/** When the email was opened, in ISO-8601 format */
	opened_time?: string | null;
	/** When a link in the email was clicked, in ISO-8601 format */
	clicked_time?: string | null;
	/** The original provider's message ID */
	original_provider_id?: string | null;
	/** The email provider that sent the email */
	original_provider?: string | null;
	/** The synced email account that generated this message */
	provider_source_id?: string | null;
};

/** Error that occurred when creating an email record */
export type KeapEmailSentCreateError = {
	/** Description of the error */
	error_message?: string | null;
	/** The email request that failed */
	email?: KeapCreateEmailSentRequest | null;
};

/** A sent email record with full content */
export type KeapEmailSentWithContent = {
	/** The unique identifier of the email */
	id?: string | null;
	/** The subject of the email */
	subject?: string | null;
	/** Email headers */
	headers?: string | null;
	/** The contact ID who received the email */
	contact_id?: string | null;
	/** The email address the email was sent to */
	sent_to_address?: string | null;
	/** List of CC email addresses */
	sent_to_cc_address_list?: Array<string> | null;
	/** List of BCC email addresses */
	sent_to_bcc_address_list?: Array<string> | null;
	/** The sender's email address */
	sent_from_address?: string | null;
	/** The reply-to email address */
	sent_from_reply_address?: string | null;
	/** When the email was sent, in ISO-8601 format */
	sent_time?: string | null;
	/** When the email was received, in ISO-8601 format */
	received_time?: string | null;
	/** When the email was opened, in ISO-8601 format */
	opened_time?: string | null;
	/** When a link in the email was clicked, in ISO-8601 format */
	clicked_time?: string | null;
	/** The original provider's message ID */
	original_provider_id?: string | null;
	/** The email provider that sent the email */
	original_provider?: string | null;
	/** The synced email account that generated this message */
	provider_source_id?: string | null;
	/** Base64 encoded plain text content */
	plain_content?: string | null;
	/** Base64 encoded HTML content */
	html_content?: string | null;
};

/** An email template */
export type KeapEmailTemplate = {
	/** The id of the template */
	id?: number | null;
	/** The title of the template */
	piece_title?: string | null;
	/** The categories associated with the email */
	categories?: Array<string> | null;
	/** The from address of the email */
	from_address?: string | null;
	/** The to address of the email */
	to_address?: string | null;
	/** The cc address of the email */
	cc_address?: string | null;
	/** The bcc address of the email */
	bcc_address?: string | null;
	/** The subject of the email */
	subject?: string | null;
	/** The text body of the email */
	text_body?: string | null;
	/** The HTML body of the email */
	html_body?: string | null;
	/** The content type of the email */
	content_type?: string | null;
	/** The merge context of the email */
	merge_context?: string | null;
};

/** Email template metadata returned by the list endpoint. Does not include body content; use GET /v2/emails/templates/{id} for full detail. */
export type KeapEmailTemplateSummary = {
	/** The id of the template */
	id?: number | null;
	/** The title of the template */
	piece_title?: string | null;
	/** The categories associated with the email */
	categories?: Array<string> | null;
	/** The from address of the email */
	from_address?: string | null;
	/** The to address of the email */
	to_address?: string | null;
	/** The cc address of the email */
	cc_address?: string | null;
	/** The bcc address of the email */
	bcc_address?: string | null;
	/** The subject of the email */
	subject?: string | null;
	/** The content type of the email */
	content_type?: string | null;
	/** The merge context of the email */
	merge_context?: string | null;
};

/** Response containing created emails and any errors */
export type KeapEmailsSentList = {
	/** Successfully created email records */
	emails?: Array<KeapEmailSentWithContent> | null;
	/** Errors that occurred during creation */
	errors?: Array<KeapEmailSentCreateError> | null;
};

export type KeapFaxNumber = {
	/** Fax number */
	number?: string | null;
	/** Fax type */
	type?: string | null;
	/** Fax number slot */
	field?: string | null;
};

export type KeapFileMetadata = {
	/** File ID */
	id?: string | null;
	/** File category */
	category?: string | null;
	/** File name with extension */
	file_name?: string | null;
	/** Whether file is publicly accessible */
	is_public?: boolean | null;
	/** Associated contact ID */
	contact_id?: string | null;
	/** ID of user who created the file */
	created_by_id?: string | null;
	/** Remote storage key */
	remote_file_key?: string | null;
	/** File box type */
	file_box_type?: string | null;
	/** File size in bytes */
	file_size?: number | null;
	/** Creation timestamp (ISO-8601) */
	created_time?: string | null;
	/** Last update timestamp (ISO-8601) */
	updated_time?: string | null;
};

/** Result of a flow being started or stopped */
export type KeapFlowEventResultDTO = {
	/** Whether the flow operation was successful */
	success?: boolean | null;
	/** A message with details about the flow operation */
	message?: string | null;
	/** The flow ID that was affected */
	flow_id?: number | null;
};

export type KeapFreeTrialDiscount = {
	/** Unique identifier for this free trial discount */
	id?: string | null;
	/** Name of the discount */
	name?: string | null;
	/** Description of the discount */
	description?: string | null;
	/** List of criteria that must be met for this discount to apply */
	criteria?: Array<KeapFreeTrialDiscountCriteriaResponse> | null;
	/** Whether to hide the price during the trial period */
	hide_price?: boolean | null;
	/** ID of the subscription plan this trial applies to */
	subscription_plan_id?: string | null;
	/** Number of days for the free trial period */
	free_trial_days?: number | null;
};

export type KeapFreeTrialDiscountCriteriaResponse = {
	/** Type of criteria: DATE_RANGE, PROMO_CODE, PRODUCT, SUBSCRIPTION_PLAN, or ORDER_TOTAL */
	type?: string | null;
	/** Promotional code for PROMO_CODE criteria */
	code?: string | null;
	/** Unique identifier for this criteria */
	criteria_id?: string | null;
	/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_start_time?: string | null;
	/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
	range_end_time?: string | null;
	/** Product ID for PRODUCT criteria */
	product_id?: string | null;
	/** Minimum product quantity for PRODUCT criteria */
	product_quantity_min?: number | null;
	/** Maximum product quantity for PRODUCT criteria */
	product_quantity_max?: number | null;
	/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
	plan_id?: string | null;
	/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
	subscription_quantity?: number | null;
	/** Total amount threshold for ORDER_TOTAL criteria */
	total_amount?: number | null;
	/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
	operator?: string | null;
};

export type KeapGetApplicationEnabledStatusResponse = {
	isEnabled?: boolean | null;
};

/** Profile information about the business that owns/uses this account */
export type KeapGetBusinessProfileResponse = {
	name?: string | null;
	email?: string | null;
	website?: string | null;
	phone?: string | null;
	address?: KeapBusinessProfileAddressResponse | null;
	time_zone?: string | null;
	logo_url?: string | null;
	/** ISO 4217 Currency Code */
	currency_code?: string | null;
	language_tag?: string | null;
	/** The type of business */
	business_type?: string | null;
	/** The goals of this business, ie. Grow Business, Convert more leads */
	business_goals?: Array<string> | null;
	business_primary_color?: string | null;
	business_secondary_color?: string | null;
};

export type KeapGetContactOptionTypesResponse = {
	option_types?: Array<string> | null;
};

export type KeapGetNoteResponse = {
	/** Note ID */
	id?: string | null;
	/** Note content */
	text?: string | null;
	/** Note title */
	title?: string | null;
	/** Note type */
	type?: string | null;
	/** Associated contact ID */
	contact_id?: string | null;
	/** User assigned to this note */
	assigned_to_user?: KeapBasicUser | null;
	/** Creation timestamp (ISO-8601) */
	create_time?: string | null;
	/** Last update timestamp (ISO-8601) */
	update_time?: string | null;
	/** ID of user who last updated */
	last_updated_by_user_id?: string | null;
	/** Pin timestamp (ISO-8601), null if not pinned */
	pinned_at?: string | null;
	/** ID of user who created */
	created_by_user_id?: string | null;
	/** Custom field values for the note */
	custom_fields?: Array<KeapCustomFieldValueObject> | null;
};

export type KeapGetRestCommissionProgram = {
	/** Commission program ID */
	id?: string | null;
	/** The affiliate commission program name */
	name?: string | null;
	/** The Affiliate commission program priority */
	priority?: string | null;
	/** The affiliate commission program notes */
	notes?: string | null;
	/** The created time of affiliate commission program */
	create_time?: string | null;
	/** The list of affiliate_ids using this commission program */
	affiliate_ids?: Array<string> | null;
	default_commission?: KeapDefaultCommission | null;
	product_commissions?: Array<KeapProductCommission> | null;
	subscription_commissions?: Array<KeapSubscriptionCommission> | null;
};

export type KeapGetSettingsResponse = {
	affiliate?: KeapApplicationConfigurationModuleAffiliate | null;
	appointment?: KeapApplicationConfigurationModuleAppointment | null;
	application?: KeapApplicationConfigurationModuleApplication | null;
	contact?: KeapApplicationConfigurationModuleContact | null;
	ecommerce?: KeapApplicationConfigurationModuleEcommerce | null;
	email?: KeapApplicationConfigurationModuleEmail | null;
	forms?: KeapApplicationConfigurationModuleForms | null;
	fulfillment?: KeapApplicationConfigurationModuleFulfillment | null;
	invoice?: KeapApplicationConfigurationModuleInvoice | null;
	note?: KeapApplicationConfigurationModuleNote | null;
	opportunity?: KeapApplicationConfigurationModuleOpportunity | null;
	task?: KeapApplicationConfigurationModuleTask | null;
	template?: KeapApplicationConfigurationModuleTemplate | null;
};

export type KeapGetTagCategoryResponse = {
	/** The unique identifier for this tag category */
	id?: string | null;
	/** The unique name of this tag category */
	name?: string | null;
	/** A description of this tag category */
	description?: string | null;
	/** The time this tag category was created, in ISO 8601 format */
	create_time?: string | null;
	/** The time this tag category was last updated, in ISO 8601 format */
	update_time?: string | null;
};

/** User information response */
export type KeapGetUserInfoResponse = {
	/** The user's email address */
	email?: string | null;
	/** The subject identifier */
	sub?: string | null;
	/** The global user identifier */
	id?: string | null;
	/** The keap user identifier */
	keap_id?: string | null;
	/** The user's last name */
	family_name?: string | null;
	/** The user's first name */
	given_name?: string | null;
	/** The user's middle name */
	middle_name?: string | null;
	/** The user's preferred name */
	preferred_name?: string | null;
	/** Whether the user is an admin */
	is_admin?: boolean | null;
	/** The tenant ID the user belongs to */
	tenant_id?: string | null;
};

export type KeapGoal = {
	/** The unique identifier of the goal */
	id?: string | null;
	/** The name of the goal */
	name?: string | null;
	/** The type of goal */
	type?: string | null;
	/** Historical contact counts for this goal */
	historical_contact_counts?: KeapHistoricalCounts | null;
	/** IDs of sequences that follow this goal */
	next_sequence_ids?: Array<string> | null;
	/** IDs of sequences that precede this goal */
	previous_sequence_ids?: Array<string> | null;
};

/** Result of achieving a specific goal */
export type KeapGoalEventResultDTO = {
	/** Whether the goal was successfully achieved */
	success?: boolean | null;
	/** A message with details about the result */
	message?: string | null;
	/** The automation ID where the goal was achieved */
	automation_id?: number | null;
	/** The goal ID that was achieved */
	goal_id?: number | null;
	/** List of flows that were started as a result of achieving this goal */
	flow_start_results?: Array<KeapFlowEventResultDTO> | null;
	/** List of flows that were stopped as a result of achieving this goal */
	flow_stop_results?: Array<KeapFlowEventResultDTO> | null;
};

export type KeapHistoricalCounts = {
	/** Number of contacts in the last 24 hours */
	'24_hours'?: number | null;
	/** Number of contacts in the last 30 days */
	'30_days'?: number | null;
};

export type KeapInvoiceFile = {
	file_id?: string | null;
};

export type KeapInvoiceOrderPayment = {
	/** The invoice order payment ID. */
	id?: string | null;
	/** The payment amount. */
	amount?: number | null;
	/** A note about the payment. */
	note?: string | null;
	/** The invoice ID. */
	invoice_id?: string | null;
	/** The payment ID. */
	payment_id?: string | null;
	/** The date and time of payment. */
	pay_time?: string | null;
	/** The payment status. */
	pay_status?: string | null;
	/** When this payment record was last updated. */
	last_updated_time?: string | null;
	/** Whether to skip commission for this payment. */
	skip_commission?: boolean | null;
	/** The refund invoice payment ID, if this is a refund. */
	refund_invoice_payment_id?: string | null;
};

export type KeapItem = {
	/** The unique identifier of the item */
	id?: string | null;
	/** The name of the item */
	name?: string | null;
	/** The type of flow item */
	type?: string | null;
	/** The ID of the next item in the sequence */
	next_item_id?: string | null;
	/** The ID of the previous item in the sequence */
	previous_item_id?: string | null;
};

export type KeapLeadScore = {
	/** Lead score value (flame count) */
	score?: string | null;
	/** Last updated timestamp (ISO-8601) */
	last_updated?: string | null;
};

export type KeapLeadSource = {
	/** The unique identifier for this lead source */
	id?: string | null;
	/** The name of the lead source */
	name?: string | null;
	/** The description of the lead source */
	description?: string | null;
	/** The vendor of the lead source */
	vendor?: string | null;
	/** The medium of the lead source */
	medium?: string | null;
	/** The message/content of the lead source */
	message?: string | null;
	/** The status of the lead source */
	status?: string | null;
	/** The ID of the category that the lead source belongs to */
	lead_source_category_id?: string | null;
	/** The time that this lead source started */
	start_time?: string | null;
	/** The time that this lead source will end */
	end_time?: string | null;
	/** The time that this lead source was created */
	create_time?: string | null;
	/** The time that this lead source was last updated */
	update_time?: string | null;
};

export type KeapLeadSourceCategory = {
	/** The unique identifier for the category */
	id?: string | null;
	/** The name of the category */
	name?: string | null;
	/** The description of the category */
	description?: string | null;
	/** The date the category was created */
	create_time?: string | null;
	/** The date the category was last updated */
	update_time?: string | null;
};

export type KeapLeadSourceExpense = {
	/** The unique identifier for the expense. */
	id?: string | null;
	/** The title of the expense */
	title?: string | null;
	/** The notes for the expense */
	notes?: string | null;
	/** The amount of the expense */
	amount?: KeapCurrencyValue | null;
	/** The ID of the lead source this expense belongs to */
	lead_source_id?: string | null;
	/** If this expense was incurred from a recurring expense, this is the ID of that recurring expense */
	lead_source_recurring_expense_id?: string | null;
	/** The date the expense was created */
	create_time?: string | null;
	/** The date the expense was last updated */
	update_time?: string | null;
	/** The date the expense was incurred */
	incurred_time?: string | null;
};

export type KeapLeadSourceRecurringExpense = {
	/** The ID of the lead source recurring expense */
	id?: string | null;
	/** The title of the lead source recurring expense */
	title?: string | null;
	/** The notes for the lead source recurring expense */
	notes?: string | null;
	/** The amount of the lead source recurring expense */
	amount?: KeapCurrencyValue | null;
	/** The ID of the lead source the recurring expense belongs to */
	lead_source_id?: string | null;
	/** The time this lead source recurring expense starts */
	start_time?: string | null;
	/** The time this lead source recurring expense ends */
	end_time?: string | null;
	/** The time this lead source recurring expense will incur a new expense */
	next_expense_time?: string | null;
	/** The time this lead source recurring expense was created */
	create_time?: string | null;
	/** The time this lead source recurring expense was last updated */
	update_time?: string | null;
};

export type KeapLink = {
	/** Link ID */
	id?: string | null;
	/** ID of the linked contact */
	linked_contact_id?: string | null;
	/** Link type ID */
	link_type_id?: string | null;
	/** Link type name */
	link_type_name?: string | null;
};

export type KeapListAffiliateCommissionProgramsResponse = {
	commission_programs?: Array<KeapAffiliateProgramV2> | null;
	next_page_token?: string | null;
};

export type KeapListAffiliateCommissionsResponse = {
	/** List of commissions for this affiliate */
	affiliate_commissions?: Array<KeapAffiliateCommission> | null;
	next_page_token?: string | null;
	/** Calculated total amount of clawbacks from the returned commissions. */
	clawbacks?: number | null;
	/** Calculated total commission amount (amount earned - amount clawbacks) from the returned commissions */
	commission_total?: number | null;
	/** Calculated total amount earned from the returned commissions. */
	amount_earned?: number | null;
};

export type KeapListAffiliateLinksResponse = {
	affiliate_links?: Array<KeapAffiliateLink> | null;
	next_page_token?: string | null;
};

export type KeapListAffiliatePaymentsResponse = {
	affiliate_payments?: Array<KeapRestAffiliatePayment> | null;
	next_page_token?: string | null;
};

export type KeapListAffiliateReferralsResponse = {
	referrals?: Array<KeapReferral> | null;
	next_page_token?: string | null;
};

export type KeapListAffiliateSummariesResponse = {
	affiliate_summaries?: Array<KeapAffiliateSummaryRecord> | null;
	next_page_token?: string | null;
};

export type KeapListAffiliatesResponse = {
	affiliates?: Array<KeapRestAffiliate> | null;
	next_page_token?: string | null;
};

export type KeapListAssignedProductsResponse = {
	assigned_product_categories?: Array<KeapAssignedProducts> | null;
	next_page_token?: string | null;
};

/** Response containing a list of automation categories */
export type KeapListAutomationCategoryResponse = {
	/** List of automation categories */
	automation_categories?: Array<KeapAutomationCategory> | null;
	next_page_token?: string | null;
};

/** Response containing a list of automation IDs */
export type KeapListAutomationIdsResponse = {
	/** List of automation IDs */
	automation_ids?: Array<string> | null;
	next_page_token?: string | null;
	/** List of automation IDs that are currently locked for editing */
	locked_automation_ids?: Array<string> | null;
};

export type KeapListAutomationResponse = {
	automations?: Array<KeapAutomation> | null;
	next_page_token?: string | null;
	automation_count?: number | null;
};

export type KeapListCampaignGoalsResponse = {
	goals?: Array<KeapGoal> | null;
	next_page_token?: string | null;
	campaign_id?: string | null;
};

export type KeapListCampaignSequenceResponse = {
	sequences?: Array<KeapSequence> | null;
	next_page_token?: string | null;
	campaign_id?: string | null;
};

export type KeapListCampaignsResponse = {
	campaigns?: Array<KeapCampaign> | null;
	next_page_token?: string | null;
};

export type KeapListCategoryDiscountsResponse = {
	discounts?: Array<KeapCategoryDiscount> | null;
	next_page_token?: string | null;
};

export type KeapListCompaniesResponse = {
	companies?: Array<KeapCompany> | null;
	next_page_token?: string | null;
};

/** List of tags applied to a company */
export type KeapListCompanyTagsResponse = {
	tags?: Array<KeapAppliedTag> | null;
	next_page_token?: string | null;
};

export type KeapListContactLinkTypesResponse = {
	contact_link_types?: Array<KeapContactLinkType> | null;
	next_page_token?: string | null;
};

export type KeapListContactLinksResponse = {
	links?: Array<KeapContactLink> | null;
	next_page_token?: string | null;
};

export type KeapListContactPaymentMethodsResponse = {
	records?: Array<KeapPaymentMethod> | null;
	next_page_token?: string | null;
};

export type KeapListContactTagAssociationsResponse = {
	tags?: Array<KeapTagContactAssociation> | null;
	next_page_token?: string | null;
};

/** List of tags applied to a contact */
export type KeapListContactTagsResponse = {
	tags?: Array<KeapAppliedTag> | null;
	next_page_token?: string | null;
};

export type KeapListContactsResponse = {
	contacts?: Array<KeapContact> | null;
	next_page_token?: string | null;
};

export type KeapListCountriesResponse = {
	/** A key-value pair of country code and country name. */
	countries?: Array<KeapCountry> | null;
	next_page_token?: string | null;
};

export type KeapListCustomFieldGroupsResponse = {
	groups?: Array<KeapCustomFieldGroup> | null;
};

export type KeapListCustomFieldTabsResponse = {
	tabs?: Array<KeapCustomFieldTab> | null;
};

export type KeapListEmailAddressStatusResponse = {
	email_addresses?: Array<KeapRestEmailAddressStatus> | null;
	next_page_token?: string | null;
};

export type KeapListEmailTemplatesResponse = {
	email_templates?: Array<KeapEmailTemplateSummary> | null;
	next_page_token?: string | null;
};

/** Response containing a list of sent emails */
export type KeapListEmailsSentResponse = {
	/** List of sent emails */
	emails?: Array<KeapEmailSent> | null;
	next_page_token?: string | null;
};

export type KeapListFilesResponse = {
	files?: Array<KeapFileMetadata> | null;
	next_page_token?: string | null;
};

export type KeapListFreeTrialDiscountsResponse = {
	discounts?: Array<KeapFreeTrialDiscount> | null;
	next_page_token?: string | null;
};

export type KeapListLeadSourceCategoriesResponse = {
	/** The lead source categories in the current page */
	lead_source_categories?: Array<KeapLeadSourceCategory> | null;
	next_page_token?: string | null;
};

export type KeapListLeadSourceExpensesResponse = {
	/** The lead source expenses in the current page */
	lead_source_expenses?: Array<KeapLeadSourceExpense> | null;
	next_page_token?: string | null;
};

export type KeapListLeadSourceRecurringExpensesResponse = {
	/** The lead source recurring expenses in the current page */
	lead_source_recurring_expenses?: Array<KeapLeadSourceRecurringExpense> | null;
	next_page_token?: string | null;
};

export type KeapListLeadSourcesResponse = {
	/** The lead sources in the current page */
	lead_sources?: Array<KeapLeadSource> | null;
	next_page_token?: string | null;
};

export type KeapListMerchantAccountResponse = {
	id?: string | null;
	name?: string | null;
	type?: string | null;
	is_test?: boolean | null;
};

export type KeapListMerchantsResponse = {
	default_merchant_account_id?: string | null;
	merchant_accounts?: Array<KeapListMerchantAccountResponse> | null;
	next_page_token?: string | null;
};

export type KeapListNoteTemplateResponse = {
	note_templates?: Array<KeapNoteTemplate> | null;
	next_page_token?: string | null;
};

export type KeapListNotesResponse = {
	notes?: Array<KeapNote> | null;
	next_page_token?: string | null;
};

export type KeapListOpportunitiesResponse = {
	opportunities?: Array<KeapRestV2Opportunity> | null;
	next_page_token?: string | null;
};

export type KeapListOpportunityStageMoveResponse = {
	stage_moves?: Array<KeapOpportunityStageMove> | null;
	next_page_token?: string | null;
};

export type KeapListOpportunityStagesResponse = {
	stages?: Array<KeapRestOpportunityStage> | null;
	next_page_token?: string | null;
};

export type KeapListOption = {
	/** The unique id of this option’s item value. */
	item_id?: string | null;
	/** The displayable name of the option item. */
	item_label?: string | null;
	/** An internal code (e.g. sku) to associate the item option. */
	item_code?: string | null;
	/** The order in which this item will be displayed among other items. Minimum is 0. Lower values indicate higher priority in order. */
	item_display_order?: number | null;
	/** An amount to adjust to the product price is selected. Negative value indicates subtraction from price. */
	price_adjustment?: number | null;
};

export type KeapListOrderPaymentsResponse = {
	invoice_order_payments?: Array<KeapInvoiceOrderPayment> | null;
	next_page_token?: string | null;
};

export type KeapListOrderTotalDiscountsResponse = {
	discounts?: Array<KeapOrderTotalDiscount> | null;
	next_page_token?: string | null;
};

export type KeapListOrders = {
	orders?: Array<KeapOrderV2> | null;
	next_page_token?: string | null;
};

export type KeapListPaymentMethodsResponse = {
	payment_methods?: Array<KeapPaymentMethod> | null;
	next_page_token?: string | null;
};

export type KeapListPayments = {
	payments?: Array<KeapPayment> | null;
	next_page_token?: string | null;
};

export type KeapListProductCategoriesResponse = {
	product_categories?: Array<KeapProductCategory> | null;
	next_page_token?: string | null;
};

export type KeapListProductDiscountsResponse = {
	discounts?: Array<KeapProductDiscount> | null;
	next_page_token?: string | null;
};

export type KeapListProductInterestBundleResponse = {
	product_interest_bundles?: Array<KeapProductInterestBundle> | null;
	next_page_token?: string | null;
};

export type KeapListProductOptionsResponse = {
	product_options?: Array<KeapProductOption> | null;
};

export type KeapListProductsResponseList = {
	products?: Array<KeapRestV2ProductList> | null;
	next_page_token?: string | null;
};

export type KeapListProgramResourcesResponse = {
	resources?: Array<KeapAffiliateProgramResource> | null;
	next_page_token?: string | null;
};

export type KeapListProvincesResponse = {
	/** A key-value pair of province code and province name. */
	provinces?: Array<KeapProvince> | null;
	next_page_token?: string | null;
};

export type KeapListReferralsResponse = {
	referrals?: Array<KeapReferral> | null;
	next_page_token?: string | null;
};

export type KeapListReportsResponse = {
	reports?: Array<KeapReport> | null;
	next_page_token?: string | null;
};

export type KeapListRestShippingMethodsResponse = {
	shipping_methods?: Array<KeapShippingMethod> | null;
};

export type KeapListShippingDiscountsResponse = {
	discounts?: Array<KeapShippingDiscount> | null;
	next_page_token?: string | null;
};

export type KeapListSubscriptionPlansResponse = {
	subscriptions?: Array<KeapSubscriptionPlan> | null;
	next_page_token?: string | null;
};

export type KeapListSubscriptionsResponse = {
	subscriptions?: Array<KeapSubscription> | null;
	next_page_token?: string | null;
};

export type KeapListTagCategoriesResponse = {
	tag_categories?: Array<KeapTagCategory> | null;
	next_page_token?: string | null;
};

export type KeapListTagContactAssociationsResponse = {
	contacts?: Array<KeapTagContactAssociation> | null;
	next_page_token?: string | null;
};

export type KeapListTaggedCompaniesResponse = {
	tagged_companies?: Array<KeapTaggedCompany> | null;
	next_page_token?: string | null;
};

export type KeapListTaggedContactsResponse = {
	contacts?: Array<KeapTaggedContact> | null;
	next_page_token?: string | null;
};

export type KeapListTagsResponse = {
	tags?: Array<KeapTag> | null;
	next_page_token?: string | null;
};

export type KeapListTaskAppointmentsResponse = {
	taskAppointments?: Array<KeapRestTaskAppointment> | null;
	next_page_token?: string | null;
};

export type KeapListTasksResponse = {
	tasks?: Array<KeapTask> | null;
	next_page_token?: string | null;
};

export type KeapListTransactions = {
	transactions?: Array<KeapTransactionV2> | null;
	next_page_token?: string | null;
};

/** Response containing a list of user groups */
export type KeapListUserGroupsResponse = {
	/** List of user groups */
	user_groups?: Array<KeapUserGroup> | null;
	next_page_token?: string | null;
};

/** Paginated response containing a list of users */
export type KeapListUsersPaginatedResponse = {
	/** List of users */
	users?: Array<KeapUser> | null;
	next_page_token?: string | null;
};

export type KeapListWebformsResponse = {
	/** The webforms in the current page */
	webforms?: Array<KeapWebform> | null;
	next_page_token?: string | null;
};

export type KeapListWordPressOptInOptionsResponse = {
	wordpress_opt_in_options?: Array<KeapWordPressOptInOption> | null;
	next_page_token?: string | null;
};

export type KeapNote = {
	/** Note ID */
	id?: string | null;
	/** Note content */
	text?: string | null;
	/** Note title */
	title?: string | null;
	/** Note type */
	type?: string | null;
	/** Associated contact ID */
	contact_id?: string | null;
	/** User assigned to this note */
	assigned_to_user?: KeapBasicUser | null;
	/** Creation timestamp (ISO-8601) */
	create_time?: string | null;
	/** Last update timestamp (ISO-8601) */
	update_time?: string | null;
	/** ID of user who last updated */
	last_updated_by_user_id?: string | null;
	/** Pin timestamp (ISO-8601), null if not pinned */
	pinned_at?: string | null;
	/** ID of user who created */
	created_by_user_id?: string | null;
	/** Custom field values for the note */
	custom_fields?: Array<KeapCustomFieldValueObject> | null;
};

export type KeapNoteTemplate = {
	/** Template ID */
	id?: string | null;
	/** Template title */
	title?: string | null;
	/** Template description */
	description?: string | null;
	/** Note action type */
	action_type?: string | null;
	/** Default assigned user ID */
	assignment_user_id?: number | null;
	/** List of user IDs to notify */
	notify_users?: Array<string> | null;
};

export type KeapObjectModel = {
	custom_fields?: Array<KeapCustomFieldMetaData> | null;
	/** These fields are not transmitted by default on this model, but can be requested by specifying them in a comma-separated list in the optional_properties query parameter. */
	optional_properties?: Array<string> | null;
};

export type KeapOpportunityContact = {
	/** Contact ID */
	id?: string | null;
	/** Email address */
	email?: string | null;
	/** City */
	city?: string | null;
	/** State */
	state?: string | null;
	/** First name */
	first_name?: string | null;
	/** Last name */
	last_name?: string | null;
	/** Company name */
	company_name?: string | null;
	/** Job title */
	job_title?: string | null;
	/** Phone number */
	phone_number?: string | null;
};

export type KeapOpportunityStage = {
	/** Stage ID */
	id?: string | null;
	/** Stage name */
	name?: string | null;
	/** Stage details */
	details?: KeapStageDetails | null;
	/** Stage change reasons */
	reasons?: Array<string> | null;
};

/** Historical record of an opportunity moving from one pipeline stage to another */
export type KeapOpportunityStageMove = {
	/** Unique ID of this stage-move record */
	id?: string | null;
	/** ID of the opportunity that was moved */
	opportunity_id?: string | null;
	/** Date-time when the move occurred (ISO-8601 UTC) */
	move_time?: string | null;
	/** ID of the stage moved FROM. 0 = no previous stage (first move) */
	move_from_stage_id?: string | null;
	/** ID of the stage moved TO */
	move_to_stage_id?: string | null;
	/** Date-time of the previous stage-move (ISO-8601 UTC). Null if first move. */
	prev_stage_move_time?: string | null;
	/** ID of the user associated with this move */
	user_id?: string | null;
	/** ID of the user who created this record */
	created_by?: string | null;
	/** Date-time this record was created (ISO-8601 UTC) */
	create_time?: string | null;
};

export type KeapOrderItem = {
	/** Unique identifier for the order item */
	id?: string | null;
	/** Name of the item */
	name?: string | null;
	/** Item description */
	description?: string | null;
	/** Additional notes */
	notes?: string | null;
	/** Quantity ordered */
	quantity?: number | null;
	/** If the order item is a discount type, this is the amount of the discount. */
	discount?: KeapCurrencyValue | null;
	/** If the line item is a discount type, the details about the discount. */
	special?: KeapDiscount | null;
	/** Product details */
	product?: KeapOrderItemProduct | null;
	/** If the order item is a tax type, the details about the tax. */
	tax?: KeapTax | null;
	/** If the order item is a subscription type, this refers to the subscription id that generated the order. */
	subscription_id?: string | null;
	/** The type of order item. */
	item_type?: string | null;
	/** Cost per unit */
	cost_per_unit?: KeapCurrencyValue | null;
	/** Price per unit charged to customer */
	price_per_unit?: KeapCurrencyValue | null;
	/** If the order item is a subscription type, the details of the subscription plan. */
	subscription_plan?: KeapSubscriptionPlan | null;
};

export type KeapOrderItemProduct = {
	/** Product ID */
	id?: string | null;
	/** Product name */
	name?: string | null;
	/** Stock keeping unit */
	sku?: string | null;
	/** Product description */
	description?: string | null;
	/** Whether product requires shipping */
	shippable?: boolean | null;
	/** Whether product is taxable */
	taxable?: boolean | null;
};

export type KeapOrderTotalDiscount = {
	/** Unique identifier for this order total discount */
	id?: string | null;
	/** Name of the discount */
	name?: string | null;
	/** Description of the discount */
	description?: string | null;
	/** List of criteria that must be met for this discount to apply */
	criteria?: Array<KeapDiscountCriteria> | null;
	/** Whether to apply this discount to commission calculations */
	apply_to_commissions?: boolean | null;
	/** Type of discount: AMOUNT (fixed amount) or PERCENT (percentage) */
	discount_type?: string | null;
	/** Value of the discount (amount or percentage depending on discount_type) */
	discount_value?: number | null;
	/** Strategy for applying discount: GROSS (before tax) or NET (after tax) */
	discount_strategy?: string | null;
};

export type KeapOrderV2 = {
	/** Unique identifier for the order */
	id?: string | null;
	/** Title of the order */
	title?: string | null;
	/** The order status. */
	status?: string | null;
	/** The full amount of the order (the sum of all order items, including any discounts, taxes and shipping). This value does not change as payments are made or as payment plan installments come due. The remaining balance of the order can be calculated as total - total_paid. */
	total?: KeapCurrencyValue | null;
	/** Contact associated with this order */
	contact?: KeapBasicContact | null;
	/** Internal notes for the order */
	notes?: string | null;
	/** Order terms and conditions */
	terms?: string | null;
	/** The order type. */
	order_type?: string | null;
	/** The source where the order was created. */
	source_type?: string | null;
	/** When this order was originally created. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
	creation_time?: string | null;
	/** When this order was changed. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
	modification_time?: string | null;
	/** A user-defined date and time of the order. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
	order_time?: string | null;
	/** ID of the lead affiliate */
	lead_affiliate_id?: string | null;
	/** ID of the sales affiliate */
	sales_affiliate_id?: string | null;
	/** The sum of all payments applied to the order, regardless of whether the order has a payment plan. */
	total_paid?: KeapCurrencyValue | null;
	/** The portion of the order total that has come due, before any payments are subtracted. This is not the current balance. Without a payment plan, this is equal to total. With a payment plan, this is the sum of the payment plan installments whose due date has passed (never more than total), as of… */
	total_due?: KeapCurrencyValue | null;
	/** Shipping details for the order */
	shipping_information?: KeapShippingInformation | null;
	/** Total amount refunded */
	refund_total?: KeapCurrencyValue | null;
	/** Whether or not card-related payments should be allowed on this order. Applies only to Keap Pro/Max edition. */
	allow_payment?: boolean | null;
	/** Whether or not PayPal payments should be allowed on this order. Applies only to Keap Pro/Max edition. */
	allow_paypal?: boolean | null;
	/** List of items in the order */
	order_items?: Array<KeapOrderItem> | null;
	/** Payment plan details if applicable */
	payment_plan?: KeapPaymentPlan | null;
	/** The associated invoice identifier. Applies only to Keap Pro/Max edition. Feature not yet supported. */
	invoice_number?: string | null;
	/** A list of attached files to this order. Applies only to Keap Pro/Max edition. */
	files?: Array<KeapInvoiceFile> | null;
	/** Credit status of the order */
	credit_status?: string | null;
	/** Promotional code applied */
	promo_code?: string | null;
	/** Refund status */
	refund_status?: string | null;
	/** Whether order is synced with external systems */
	synced?: boolean | null;
	/** Associated invoice ID */
	invoice_id?: string | null;
	/** List of custom field values applied to this order */
	custom_fields?: Array<KeapCustomFieldValue> | null;
	/** The date and time the invoice was sent. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
	sent_time?: string | null;
	/** The date and time the invoice is due. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
	due_time?: string | null;
	/** The external system user that created this order. */
	external_create_user?: string | null;
	/** The date and time the order was created in the external system. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
	external_create_time?: string | null;
	/** The date and time the order was last updated in the external system. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
	external_update_time?: string | null;
};

export type KeapOrigin = {
	date?: string | null;
	ip_address?: string | null;
};

export type KeapPayment = {
	/** The unique identifier of the payment. */
	id?: string | null;
	/** A label describing the type of payment made. */
	type?: string | null;
	/** The payment amount. */
	amount?: number | null;
	/** A note about the payment. */
	note?: string | null;
	/** Provides the current status of the payment, if available. */
	status?: string | null;
	/** Whether this payment had a commission. */
	commissioned?: boolean | null;
	/** Whether or not the data is synced externally. */
	synced?: boolean | null;
	/** When this payment was made. In ISO-8601 format. */
	payment_time?: string | null;
	/** If this payment had a refund, this refers to the id of the refund payment. */
	refund_payment_id?: string | null;
	/** The id of the contact the payment is associated with. */
	contact_id?: string | null;
	/** List of order ids the payment was made was against. */
	order_ids?: Array<string> | null;
	/** When this payment was updated. In ISO-8601 format. */
	update_time?: string | null;
	/** An external id - typically from a payment processor - that references this transaction. */
	external_transaction_id?: string | null;
	/** The merchant account id through which the transaction was made. */
	merchant_account_id?: string | null;
	/** The merchant account type through which the transaction was made. */
	merchant_account_type?: string | null;
	/** Details of the payment method used for this transaction. */
	payment_method?: KeapPaymentMethod | null;
};

export type KeapPaymentMethod = {
	/** The id of the contact the payment method is associated with. */
	contact_id?: string | null;
	/** The unique identifier of the payment method. */
	payment_method_id?: string | null;
	/** For backward-compatibility with v1 endpoints. If present, it's the credit card id this payment method refers to. */
	credit_card_id?: string | null;
	/** The merchant account type through which the payment method was tokenized. */
	merchant_account_type?: string | null;
	/** The merchant account id through which the payment method was tokenize. */
	merchant_account_id?: string | null;
	/** The type of payment method. For now, only CARD is supported. */
	payment_method_type?: string | null;
	/** When this payment method was made. In ISO-8601 format. */
	created_time?: string | null;
	/** If present, it provides additional details for payment methods of payment_method_type CARD. */
	card_info?: KeapCardInfo | null;
	/** Status of the payment method. Fow now, only EXPIRED is supported. */
	status?: string | null;
	/** Additional status details when the payment method status is invalid or otherwise requires explanation. */
	status_message?: string | null;
};

export type KeapPaymentMethodConfig = {
	/** A temporary session key required for rendering Keap's payment component. */
	session_key?: string | null;
};

export type KeapPaymentPlan = {
	/** Whether to auto-charge payments */
	auto_charge?: boolean | null;
	/** Maximum charge attempts */
	max_charge_attempts?: number | null;
	/** Days between retry attempts */
	days_between_retries?: number | null;
	/** Payment method ID to charge */
	payment_method_id?: string | null;
	/** Initial payment amount */
	initial_payment_amount?: KeapCurrencyValue | null;
	/** Initial payment as percentage */
	initial_payment_percent?: number | null;
	/** The initial payment date. In ISO-8601 date format (e.g. 2024-05-21) */
	initial_payment_date?: string | null;
	/** The start date of the payment plan. In ISO-8601 date format (e.g. 2024-05-21) */
	plan_start_date?: string | null;
	/** Number of payments in the plan */
	number_of_payments?: number | null;
	/** Days between each payment */
	days_between_payments?: number | null;
	/** List of scheduled payment items */
	payment_plan_items?: Array<KeapPaymentPlanItem> | null;
};

export type KeapPaymentPlanItem = {
	/** The status of the payment plan item. Possible values are: - `UNPAID_MANUAL` - The item is set for manual charge, and its `amount_due` has not been completely paid. - `UNPAID_AUTOCHARGE` - The item is set for auto-charge, and its `amount_due` has not been completely paid. - `PAID` - The item has… */
	status?: string | null;
	/** The due date in the application's timezone, as an ISO 8601 calendar date string (date only), in the format YYYY-MM-DD */
	due_date?: string | null;
	amount_due?: KeapCurrencyValue | null;
	amount_paid?: KeapCurrencyValue | null;
};

export type KeapPaymentResult = {
	/** Payment result ID */
	id?: string | null;
	/** Associated invoice ID */
	invoice_id?: string | null;
	/** Amount paid */
	payment_amount?: number | null;
	/** Payment status */
	payment_status_message?: string | null;
	/** Transaction ID from payment processor */
	transaction_id?: string | null;
};

export type KeapPhoneNumber = {
	/** Phone extension */
	extension?: string | null;
	/** Phone number. Maximum length is 40 characters for PHONE1-PHONE3 and 20 characters for PHONE4-PHONE5. */
	number?: string | null;
	/** Phone type */
	type?: string | null;
	/** Phone number slot */
	field?: string | null;
	/** Phone number in E.164 format */
	number_e164?: string | null;
};

export type KeapProductCategory = {
	/** The product category ID */
	id?: string | null;
	/** The category name */
	name?: string | null;
	/** Display order of the category */
	display_order_index?: number | null;
	/** Parent category ID for subcategories */
	parent_category_id?: string | null;
};

export type KeapProductCommission = {
	/** The payout type for this commission. */
	payout_type?: string | null;
	/** Level 1 fixed dollar amount to be paid for commission. This will be set for the Sale. This is deprecated for `level_1` */
	dollar_amount?: number | null;
	/** Level 1 percentage to be paid for commission (0-100). This will be set for the Sale. This is deprecated for `level_1` */
	percentage?: number | null;
	/** Payout rules for any unused commissions. */
	unused?: KeapCommissionItem | null;
	/** Payout rules for Level 1 recipients of the commission. */
	level_1?: KeapCommissionItem | null;
	/** Payout rules for Level 2 recipients of the commission. */
	level_2?: KeapCommissionItem | null;
	/** Product ID */
	product_id?: string | null;
	/** Product name */
	product_name?: string | null;
	/** Product price */
	product_price?: number | null;
};

export type KeapProductDiscount = {
	/** Unique identifier for this product discount */
	id?: string | null;
	/** Name of the discount */
	name?: string | null;
	/** Description of the discount */
	description?: string | null;
	/** List of criteria that must be met for this discount to apply */
	criteria?: Array<KeapDiscountCriteria> | null;
	/** Whether to apply this discount to commission calculations */
	apply_to_commissions?: boolean | null;
	/** ID of the product this discount applies to */
	product_id?: string | null;
	/** Type of discount: AMOUNT (fixed amount) or PERCENT (percentage) */
	discount_type?: string | null;
	/** Value of the discount (amount or percentage depending on discount_type) */
	discount_value?: number | null;
};

export type KeapProductFixedOptionDetail = {
	/** The displayable label given to the option */
	value?: string | null;
	/** An internal code to reference the option value */
	code?: string | null;
	/** Positive value indicates additional amount added to the original price. Negative value indicates subtraction from the original price. */
	price_adjustment?: number | null;
};

export type KeapProductFixedOptionList = {
	/** The displayable label given to the option */
	value?: string | null;
	/** An internal code to reference the option value */
	code?: string | null;
	/** Positive value indicates additional amount added to the original price. Negative value indicates subtraction from the original price. */
	price_adjustment?: number | null;
};

export type KeapProductInterest = {
	/** The product interest ID */
	id?: string | null;
	/** The product interest type */
	type?: string | null;
	/** The quantity of product. */
	quantity?: number | null;
	/** The price per unit of the product. */
	price?: KeapCurrencyValue | null;
	/** The interest ID */
	interest_id?: string | null;
	/** The percent to discount the product. Percent represented in a whole number, for example 10 is 10% */
	discount_percent?: number | null;
};

export type KeapProductInterestBundle = {
	/** The product interest bundle ID */
	id?: string | null;
	/** Product interest bundle name */
	name?: string | null;
	/** Product interest bundle description */
	description?: string | null;
	/** Product interests */
	product_interests?: Array<KeapProductInterest> | null;
	/** Subscription plan interests */
	subscription_plan_interests?: Array<KeapProductInterest> | null;
};

export type KeapProductInventoryDetail = {
	/** The inventory limit for this product. Must be greater than or equal to 0. */
	inventory_limit?: number | null;
	/** The current inventory count for this product. Must be greater than or equal to 0. This field is omitted in List responses. */
	inventory_count?: number | null;
	/** The flag to enable out of stock inventory */
	out_of_stock_enabled?: boolean | null;
	/** The email address for notifications about inventory */
	email_for_inventory_notifications?: string | null;
};

export type KeapProductInventoryList = {
	/** The inventory limit for this product. Must be greater than or equal to 0. */
	inventory_limit?: number | null;
	/** The flag to enable out of stock inventory */
	out_of_stock_enabled?: boolean | null;
	/** The email address for notifications about inventory */
	email_for_inventory_notifications?: string | null;
};

export type KeapProductOption = {
	/** The unique id of the product option */
	id?: string | null;
	/** Whether this option is required for product purchase. */
	required?: boolean | null;
	/** The displayable name of the option. E.g. Size */
	option_label?: string | null;
	/** The product id that this option belongs to. */
	product_id?: string | null;
	/** The type of option. Possible valid values are LIST and TEXT. */
	option_type?: string | null;
	/** The order in which this option will be displayed among other options. Minimum is 0. Lower values indicate higher priority in order. */
	display_order?: number | null;
	/** Appears only for option_type of LIST. A fixed list of available selectable items for this product option. e.g (Medium) */
	list_items?: Array<KeapListOption> | null;
	/** The option is a user-defined free-form field. The settings define the restrictions on what can be entered. */
	text_rules?: KeapTextOption | null;
};

export type KeapProductOptionsDetail = {
	/** The option name */
	name?: string | null;
	/** The option type. If FIXED, then fixed_options will be returned. If VARIABLE, then variable_setting will be returned. */
	type?: string | null;
	/** If the user is required to select/fill in an option for the product */
	required?: boolean | null;
	/** List of option values for the fixed option */
	fixed_options?: Array<KeapProductFixedOptionDetail> | null;
	/** The option is a user-defined free-form field. The settings define the restrictions on what can be entered. */
	variable_setting?: KeapProductVariableSettingDetail | null;
};

export type KeapProductOptionsList = {
	/** The option name */
	name?: string | null;
	/** The option type. If FIXED, then fixed_options will be returned. If VARIABLE, then variable_setting will be returned. */
	type?: string | null;
	/** If the user is required to select/fill in an option for the product */
	required?: boolean | null;
	/** List of option values for the fixed option */
	fixed_options?: Array<KeapProductFixedOptionList> | null;
	/** The option is a user-defined free-form field. The settings define the restrictions on what can be entered. */
	variable_setting?: KeapProductVariableSettingList | null;
};

export type KeapProductVariableSettingDetail = {
	/** Requires the value (excluding start and end) to contain given type. */
	contains?: string | null;
	/** Minimum allowable characters */
	min_chars?: number | null;
	/** Max allowable chars. Its value must be greater than min_chars */
	max_chars?: number | null;
	/** If spaces are allowed for the option */
	contain_spaces?: boolean | null;
	/** Requires the value to start with the given type. */
	start_with?: string | null;
	/** Requires the value to end with the given type. */
	end_with?: string | null;
	/** Customized validation message to display when option criteria aren't met */
	validation_msg?: string | null;
};

export type KeapProductVariableSettingList = {
	/** Requires the value (excluding start and end) to contain given type. */
	contains?: string | null;
	/** Minimum allowable characters */
	min_chars?: number | null;
	/** Max allowable chars. Its value must be greater than min_chars */
	max_chars?: number | null;
	/** If spaces are allowed for the option */
	contain_spaces?: boolean | null;
	/** Requires the value to start with the given type. */
	start_with?: string | null;
	/** Requires the value to end with the given type. */
	end_with?: string | null;
	/** Customized validation message to display when option criteria aren't met */
	validation_msg?: string | null;
};

export type KeapProvince = {
	code?: string | null;
	name?: string | null;
	country?: string | null;
};

export type KeapReferral = {
	/** The unique identifier for this referral. */
	id?: string | null;
	/** The referral description. */
	description?: string | null;
	/** The source for the referral. */
	source?: string | null;
	/** The referral's contact_id. */
	contact_id?: string | null;
	/** The referring affiliate ID. */
	referral_partner_id?: string | null;
	/** The time of the referral. */
	referral_time?: string | null;
	/** The time when the referral expires. */
	expiration_time?: string | null;
	/** The IP address of the referral. */
	ip_address?: string | null;
	/** The referral type. */
	referral_type?: string | null;
};

export type KeapRemoveContactsFromSequenceResponse = {
	/** A map containing the contact ID as key and the result of removing them from the sequence as value */
	remove_from_sequence_results?: Record<string, string> | null;
};

export type KeapReport = {
	/** The unique identifier of the report (Saved Search) */
	id?: string | null;
	/** The name of the report */
	name?: string | null;
	/** The last update timestamp */
	updated_time?: string | null;
	/** The creation timestamp */
	created_time?: string | null;
	/** A list of Users who have access to this Saved Search, or ALL_USERS if visible to all */
	user_ids?: Array<string> | null;
};

export type KeapReportEntryRecord = {
	/** The set of column values for this record */
	columns?: Array<KeapReportEntryValue> | null;
};

export type KeapReportEntryValue = {
	/** The name of the field/column */
	field_name?: string | null;
	/** The value of the field */
	value?: string | null;
};

export type KeapReportExecutionResult = {
	/** The list of report result records */
	results?: Array<KeapReportEntryRecord> | null;
	/** Token for retrieving the next page of results */
	page_token?: string | null;
};

export type KeapReportField = {
	/** The field name as accepted by the report execution `fields` parameter */
	name?: string | null;
	/** The human-readable label for the field */
	label?: string | null;
};

export type KeapReportModel = {
	/** The list of fields available for this Report (Saved Search) */
	fields?: Array<KeapReportField> | null;
};

export type KeapResourceCommissionProgram = {
	/** The commission program identifier */
	commission_program_id?: string | null;
};

export type KeapRestAffiliate = {
	/** The AffiliateId */
	id?: string | null;
	/** The Affiliate Code */
	code?: string | null;
	/** The Affiliate Name */
	name?: string | null;
	/** The Affiliate Status */
	status?: string | null;
	/** The ContactID */
	contact_id?: string | null;
	/** The Affiliate PortalSite Id */
	unique_site_id?: string | null;
	/** Date affiliate was created (ISO-8601) */
	date_created?: string | null;
	/** The Parent Affiliate Id */
	parent_affiliate_id?: string | null;
	/** Whether to notify on sale events */
	notify_on_sale?: boolean | null;
	/** Whether to notify on lead events */
	notify_on_lead?: boolean | null;
	/** Number of days to track leads */
	track_leads_days?: number | null;
	/** List of custom field values applied to this affiliate */
	custom_fields?: Array<KeapCustomFieldValue> | null;
};

export type KeapRestAffiliatePayment = {
	/** Payment ID */
	id?: string | null;
	/** Payment date (ISO-8601) */
	pay_date?: string | null;
	/** Payment notes */
	pay_notes?: string | null;
	/** Payment amount */
	pay_amount?: number | null;
	/** Payment type */
	pay_type?: string | null;
	/** Record creation time (ISO-8601) */
	create_time?: string | null;
};

/** Email address opt-in status information */
export type KeapRestEmailAddressStatus = {
	/** The email address */
	email?: string | null;
	/** Whether the email address is opted in for marketing */
	opted_in?: boolean | null;
	/** The opt-in status of the email address */
	status?: string | null;
	/** When the email status was first recorded, in ISO-8601 format */
	create_time?: string | null;
	/** The most recent click on an email sent to this address, in ISO-8601 format */
	last_click_time?: string | null;
	/** The most recent open of an email sent to this address, in ISO-8601 format */
	last_open_time?: string | null;
	/** The most recent time an email was sent to this address, in ISO-8601 format */
	last_sent_time?: string | null;
};

export type KeapRestOpportunityStage = {
	/** Stage ID */
	id?: string | null;
	/** Stage name */
	name?: string | null;
	/** Stage order in pipeline */
	order?: number | null;
	/** Target days in stage */
	target_number_days?: number | null;
	/** Win probability (0-100) */
	probability?: number | null;
	/** Creation timestamp (ISO-8601) */
	created_time?: string | null;
	/** Last update timestamp (ISO-8601) */
	updated_time?: string | null;
	/** Stage checklist items */
	checklist_items?: Array<KeapChecklistItem> | null;
};

export type KeapRestTaskAppointment = {
	/** The Appointment ID */
	id?: string | null;
	/** The appointment title */
	title?: string | null;
	/** The appointment description/notes */
	description?: string | null;
	/** The appointment location */
	location?: string | null;
	/** The associated Contact ID */
	contact_id?: string | null;
	/** The ID of the user the appointment is assigned to */
	user_id?: string | null;
	/** Appointment start date/time (ISO-8601) */
	start_time?: string | null;
	/** Appointment end date/time (ISO-8601) */
	end_time?: string | null;
	/** Date the appointment was created (ISO-8601) */
	create_time?: string | null;
	/** Date the appointment was last updated (ISO-8601) */
	update_time?: string | null;
};

export type KeapRestV2Opportunity = {
	/** Opportunity ID */
	id?: string | null;
	contact?: KeapOpportunityContact | null;
	stage?: KeapOpportunityStage | null;
	user?: KeapRestV2User | null;
	/** Opportunity title */
	opportunity_title?: string | null;
	/** Next action timestamp (ISO-8601) */
	next_action_time?: string | null;
	/** Notes for next action */
	next_action_notes?: string | null;
	/** General notes */
	opportunity_notes?: string | null;
	/** Estimated close timestamp (ISO-8601) */
	estimated_close_time?: string | null;
	/** Include in sales forecast */
	include_in_forecast?: boolean | null;
	/** Low revenue estimate */
	projected_revenue_low?: number | null;
	/** High revenue estimate */
	projected_revenue_high?: number | null;
	custom_fields?: Array<KeapCustomField> | null;
	/** Creation timestamp (ISO-8601) */
	created_time?: string | null;
	/** Last update timestamp (ISO-8601) */
	last_updated_time?: string | null;
	/** Affiliate ID */
	affiliate_id?: string | null;
	/** Lead source */
	lead_source?: string | null;
	/** Monthly recurring revenue */
	monthly_revenue?: number | null;
	/** Order revenue */
	order_revenue?: number | null;
	/** Objection reason */
	objection?: string | null;
	/** Status name */
	status?: string | null;
	/** Status ID */
	status_id?: string | null;
	/** Timestamp when the opportunity entered its current stage (ISO-8601) */
	stage_entrance_time?: string | null;
	/** User who last updated the opportunity record */
	last_updated_by?: string | null;
	/** User who created the opportunity record */
	created_by?: string | null;
};

export type KeapRestV2ProductDetail = {
	/** The product ID */
	id?: string | null;
	/** Product name */
	name?: string | null;
	/** The product price */
	price?: KeapCurrencyValueDetail | null;
	/** True means active, False means inactive */
	active?: boolean | null;
	/** Product long description */
	description?: string | null;
	/** Product SKU */
	sku?: string | null;
	/** If the product requires shipping */
	shippable?: boolean | null;
	/** Product weight */
	weight?: number | null;
	/** Whether or not the product should be taxed */
	taxable?: boolean | null;
	/** List of category ids to indicate which categories this product will belong to. Can be empty. */
	categories?: Array<string> | null;
	/** List of product options. Can be empty. */
	options?: Array<KeapProductOptionsDetail> | null;
	/** The inventory details for this product */
	inventory?: KeapProductInventoryDetail | null;
	/** Product short description */
	short_description?: string | null;
	/** If the product is a subscription-only product */
	subscription_only?: boolean | null;
	/** If the product should not be shown in the storefront */
	storefront_hidden?: boolean | null;
	/** If country-based taxes should be applied to this product */
	country_taxable?: boolean | null;
	/** If state-based taxes should be applied to this product */
	state_taxable?: boolean | null;
	/** If city-based taxes should be applied to this product */
	city_taxable?: boolean | null;
	/** List of subscription plans associated with the product. Can be empty. */
	subscription_plans?: Array<KeapSubscriptionPlanDetail> | null;
	top_html?: string | null;
	bottom_html?: string | null;
	is_package?: boolean | null;
	needs_digital_delivery?: boolean | null;
	has_legacy_image?: boolean | null;
	delivery_description?: string | null;
	create_time?: string | null;
	update_time?: string | null;
};

export type KeapRestV2ProductList = {
	/** The product ID */
	id?: string | null;
	/** Product name */
	name?: string | null;
	/** The product price */
	price?: KeapCurrencyValueList | null;
	/** True means active, False means inactive */
	active?: boolean | null;
	/** Product long description */
	description?: string | null;
	/** Product SKU */
	sku?: string | null;
	/** If the product requires shipping */
	shippable?: boolean | null;
	/** Product weight */
	weight?: number | null;
	/** Whether or not the product should be taxed */
	taxable?: boolean | null;
	/** List of category ids to indicate which categories this product will belong to. Can be empty. */
	categories?: Array<string> | null;
	/** List of product options. Can be empty. */
	options?: Array<KeapProductOptionsList> | null;
	/** The inventory details for this product */
	inventory?: KeapProductInventoryList | null;
	/** Product short description */
	short_description?: string | null;
	/** If the product is a subscription-only product */
	subscription_only?: boolean | null;
	/** If the product should not be shown in the storefront */
	storefront_hidden?: boolean | null;
	/** If country-based taxes should be applied to this product */
	country_taxable?: boolean | null;
	/** If state-based taxes should be applied to this product */
	state_taxable?: boolean | null;
	/** If city-based taxes should be applied to this product */
	city_taxable?: boolean | null;
	/** List of subscription plans associated with the product. Can be empty. */
	subscription_plans?: Array<KeapSubscriptionPlanList> | null;
	top_html?: string | null;
	bottom_html?: string | null;
	is_package?: boolean | null;
	needs_digital_delivery?: boolean | null;
	has_legacy_image?: boolean | null;
	delivery_description?: string | null;
	create_time?: string | null;
	update_time?: string | null;
};

export type KeapRestV2User = {
	/** User ID */
	id?: string | null;
	/** First name */
	first_name?: string | null;
	/** Last name */
	last_name?: string | null;
};

export type KeapSequence = {
	/** The unique identifier of the sequence */
	id?: string | null;
	/** The name of the sequence */
	name?: string | null;
	/** List of paths in this sequence */
	paths?: Array<KeapSequencePath> | null;
	/** Number of contacts currently in this sequence */
	active_contact_count?: number | null;
	/** Number of contacts who have completed this sequence */
	active_contact_count_completed?: number | null;
	/** Historical contact counts for this sequence */
	historical_contact_count?: KeapHistoricalCounts | null;
};

export type KeapSequencePath = {
	/** The unique identifier of the sequence path */
	id?: string | null;
	/** List of items in this sequence path */
	items?: Array<KeapItem> | null;
};

export type KeapShippingDiscount = {
	/** Unique identifier for this shipping discount */
	id?: string | null;
	/** Name of the discount */
	name?: string | null;
	/** Description of the discount */
	description?: string | null;
	/** List of criteria that must be met for this discount to apply */
	criteria?: Array<KeapDiscountCriteria> | null;
	/** Type of discount: AMOUNT (fixed amount) or PERCENT (percentage) */
	discount_type?: string | null;
	/** Value of the discount (amount or percentage depending on discount_type) */
	discount_value?: number | null;
};

export type KeapShippingInformation = {
	/** Shipping information ID */
	id?: string | null;
	/** Shipping address */
	address?: KeapAddress | null;
	/** Company name */
	company?: string | null;
	/** First name */
	given_name?: string | null;
	/** Last name */
	family_name?: string | null;
	/** Phone number */
	phone_number?: string | null;
	/** Whether to invoice to company */
	invoice_to_company?: boolean | null;
};

export type KeapShippingMethod = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	type?: string | null;
	status?: string | null;
	international?: boolean | null;
	settings?: KeapShippingMethodSettings | null;
};

export type KeapShippingMethodSettings = KeapJsonValue;

export type KeapSocialAccount = {
	/** Social account username or handle. Maximum length is 255 characters. */
	name?: string | null;
	/** Social account type */
	type?: string | null;
};

export type KeapStageDetails = {
	/** Win probability (0-100) */
	probability?: number | null;
	/** Stage order in pipeline */
	stage_order?: number | null;
	/** Target days in stage */
	target_num_days?: number | null;
	/** Stage checklist items */
	checklist_items?: Array<KeapCheckListItemDetails> | null;
};

export type KeapSubscription = {
	/** Id of the subscription. */
	id?: string | null;
	/** The subscription quantity. */
	quantity?: number | null;
	/** If the subscription is active or not. */
	active?: boolean | null;
	/** Id of the contact associated with the subscription. */
	contact_id?: string | null;
	/** Id of the product associated with the subscription. */
	product_id?: string | null;
	/** Id of the product subscription plan. */
	subscription_plan_id?: string | null;
	/** The billing amount. */
	billing_amount?: number | null;
	/** If the subscription should auto charge on the next billing date. */
	auto_charge?: boolean | null;
	/** The billing frequency in days. */
	billing_frequency?: number | null;
	/** The billing cycle of the subscription. */
	billing_cycle?: string | null;
	/** The first day the subscription will bill. */
	start_date?: string | null;
	/** The last date the subscription was billed. */
	last_bill_date?: string | null;
	/** The next date the subscription will bill. */
	next_bill_date?: string | null;
	/** The last date the subscription will bill. */
	end_date?: string | null;
	/** The merchant account id associated with the subscription. */
	merchant_account_id?: string | null;
	/** Id associated with the payment method. */
	payment_method_id?: string | null;
	/** If the subscription allows tax. */
	allow_tax?: boolean | null;
	/** Maximum number of charge attempts. */
	max_charge_attempts?: number | null;
	/** Number of days between charge attempts. */
	days_between_retries?: number | null;
	/** The affiliate id for the lead of the subscription. */
	lead_affiliate_id?: string | null;
	/** The affiliate id for the sale of the subscription. */
	sale_affiliate_id?: string | null;
	/** The shipping address for the subscription. */
	shipping_address?: KeapAddress | null;
	/** The promo code for the subscription. */
	promo_code?: string | null;
	/** The shipping option ID for the subscription. */
	shipping_option_id?: string | null;
	/** The reason the subscription is no longer active. */
	reason_stopped?: string | null;
	/** The date and time the subscription was last modified. */
	modification_time?: string | null;
	/** List of custom field values applied to this subscription */
	custom_fields?: Array<KeapCustomFieldValue> | null;
};

export type KeapSubscriptionCommission = {
	/** The payout type for this commission. */
	payout_type?: string | null;
	/** Level 1 fixed dollar amount to be paid for commission. This will be set for the Sale. This is deprecated for `level_1` */
	dollar_amount?: number | null;
	/** Level 1 percentage to be paid for commission (0-100). This will be set for the Sale. This is deprecated for `level_1` */
	percentage?: number | null;
	/** Payout rules for any unused commissions. */
	unused?: KeapCommissionItem | null;
	/** Payout rules for Level 1 recipients of the commission. */
	level_1?: KeapCommissionItem | null;
	/** Payout rules for Level 2 recipients of the commission. */
	level_2?: KeapCommissionItem | null;
	/** Subscription name */
	name?: string | null;
	/** Subscription ID */
	subscription_id?: string | null;
	/** Plan price */
	plan_price?: number | null;
};

export type KeapSubscriptionPlan = {
	/** Subscription plan ID */
	id?: string | null;
	/** Interval at which a customer receives a product or service as part of a subscription plan. */
	frequency?: number | null;
	/** If the subscription plan is active or not. */
	active?: boolean | null;
	/** Plan name */
	subscription_plan_name?: string | null;
	/** The cycle type of the subscription plan. */
	cycle_type?: string | null;
	/** Total number of cycles the plan will run before ending. Value of 0 indicates plan will never end. */
	total_cycles?: number | null;
	/** Price of the plan */
	plan_price?: KeapCurrencyValue | null;
	/** The order index where this plan will be displayed on a page against other plans. Smaller number indicates plan will be displayed higher in the list. */
	display_order_index?: number | null;
};

export type KeapSubscriptionPlanDetail = {
	/** The subscription plan id */
	id?: string | null;
	/** If the subscription plan should be active/available for purchase */
	active?: boolean | null;
	/** If the subscription plan should allow prorating */
	prorate?: boolean | null;
	/** How frequent to bill. */
	billing_cycle?: string | null;
	/** How many times per billing cycle to bill */
	billing_frequency?: number | null;
	/** How many billing cycles to bill. Optional field i.e. can be no value or 0. */
	number_of_cycles?: number | null;
	/** The price of the subscription plan */
	plan_price?: KeapCurrencyValueDetail | null;
	/** Determines the order in which the plan will be displayed */
	order_index?: number | null;
};

export type KeapSubscriptionPlanList = {
	/** The subscription plan id */
	id?: string | null;
	/** If the subscription plan should be active/available for purchase */
	active?: boolean | null;
	/** If the subscription plan should allow prorating */
	prorate?: boolean | null;
	/** How frequent to bill. */
	billing_cycle?: string | null;
	/** How many times per billing cycle to bill */
	billing_frequency?: number | null;
	/** How many billing cycles to bill. Optional field i.e. can be no value or 0. */
	number_of_cycles?: number | null;
	/** The price of the subscription plan */
	plan_price?: KeapCurrencyValueList | null;
	/** Determines the order in which the plan will be displayed */
	order_index?: number | null;
};

export type KeapTag = {
	/** The unique identifier for this tag */
	id?: string | null;
	/** The unique name of this tag */
	name?: string | null;
	/** A description of this tag */
	description?: string | null;
	/** The category this tag belongs to */
	category?: KeapCategoryReference | null;
	/** The time this tag was created, in ISO 8601 format */
	create_time?: string | null;
	/** The time this tag was last updated, in ISO 8601 format */
	update_time?: string | null;
};

export type KeapTagCategory = {
	/** The unique identifier for this tag category */
	id?: string | null;
	/** The unique name of this tag category */
	name?: string | null;
	/** A description of this tag category */
	description?: string | null;
	/** The time this tag category was created, in ISO 8601 format */
	create_time?: string | null;
	/** The time this tag category was last updated, in ISO 8601 format */
	update_time?: string | null;
};

export type KeapTagContactAssociation = {
	/** The contact ID */
	contact_id?: string | null;
	/** The tag ID */
	tag_id?: string | null;
	/** The time the tag was applied to the contact, in ISO 8601 format. */
	applied_at?: string | null;
};

/** The count of Contacts associated with a Tag */
export type KeapTagContactCount = {
	/** Number of Contacts for the Tag matching the active filters. */
	count?: number | null;
};

export type KeapTaggedCompany = {
	/** The company the tag is applied to */
	company?: KeapCompany | null;
	/** The time the tag was applied to the company, in ISO 8601 format. */
	applied_time?: string | null;
};

export type KeapTaggedContact = {
	id?: string | null;
	email?: string | null;
	given_name?: string | null;
	family_name?: string | null;
	/** The time the tag was applied to the contact, in ISO 8601 format. */
	applied_time?: string | null;
};

export type KeapTask = {
	/** Task ID */
	id?: string | null;
	/** Task title */
	title?: string | null;
	/** Task description. Legacy XML-RPC name for this field was `CreationNotes` */
	description?: string | null;
	/** Task type */
	type?: string | null;
	/** Task priority */
	priority?: string | null;
	/** Whether task is completed */
	completed?: boolean | null;
	/** Creation timestamp (ISO-8601) */
	create_time?: string | null;
	/** Last modification timestamp (ISO-8601) */
	modification_time?: string | null;
	/** Completion timestamp (ISO-8601) */
	completion_time?: string | null;
	/** Due date/time (ISO-8601) */
	due_time?: string | null;
	/** Reminder minutes before due. */
	remind_time_mins?: number | null;
	/** Assigned user ID */
	assigned_to_user_id?: string | null;
	/** Creator user ID */
	created_by_user_id?: string | null;
	/** User who last updated the task. */
	last_updated_by_user_id?: string | null;
	/** Associated contact ID */
	contact_id?: string | null;
	/** Associated opportunity ID */
	opportunity_id?: string | null;
	/** Whether the task has been accepted */
	accepted?: boolean | null;
	/** Custom field values for the task */
	custom_fields?: Array<KeapCustomFieldValueObject> | null;
};

export type KeapTax = {
	/** Name/label of the tax being applied. Defaults to the order item's name if not specified. Cannot be blank. */
	name?: string | null;
	/** The tax rate in percent. Must be greater than 0 and less than or equal to 100. */
	rate?: number | null;
};

export type KeapTextOption = {
	/** Minimum allowable characters. Minimum is 0. */
	minimum_characters?: number | null;
	/** Maximum allowable characters. Minimum is 0. */
	maximum_characters?: number | null;
	/** Whether or not to allow whitespace in the text. */
	allow_spaces?: boolean | null;
	/** Restricts the text to start with certain character types. Valid values are NONE, LETTER, DIGIT, BOTH. */
	only_starts_with?: string | null;
	/** Restricts the text to end with certain character types. Valid values are NONE, LETTER, DIGIT, BOTH. */
	only_ends_with?: string | null;
	/** Restricts the text to contain certain character types. Valid values are NONE, LETTER, DIGIT, BOTH. */
	only_contains?: string | null;
	/** An error message to display if any rules are broken. */
	error_message?: string | null;
};

export type KeapTransactionV2 = {
	/** The amount of the transaction. */
	amount?: number | null;
	/** The resulting status of the transaction. */
	status?: string | null;
	/** A description of the transaction. */
	description?: string | null;
	/** Contact associated with this order */
	contact?: KeapBasicContact | null;
	/** List of order ids transaction was against. */
	order_ids?: Array<string> | null;
	/** The id of the contact the transaction was for. */
	contact_id?: string | null;
	/** The method of transaction. */
	transaction_method?: string | null;
	/** When this transaction was made. In ISO-8601 format. */
	transaction_time?: string | null;
	/** An external reference id - typically from a payment processor - that references this transaction. */
	external_reference_id?: string | null;
	/** An external response code generated by payment processor */
	external_response_code?: string | null;
	/** Any details if the transaction failed. */
	error_details?: string | null;
	/** Identifier of an order/invoice payment created by the transaction. */
	payment_id?: string | null;
	/** If the transaction completed in a successful state. PENDING transactions are treated `false`. */
	is_successful?: boolean | null;
	/** The merchant account id through which the transaction was made. */
	merchant_account_id?: string | null;
	/** The merchant account id through which the transaction was made. */
	merchant_account_type?: string | null;
	/** Details of the payment method used for this transaction. */
	payment_method?: KeapPaymentMethod | null;
};

export type KeapUpdateNoteResponse = {
	/** Note ID */
	id?: string | null;
	/** Note content */
	text?: string | null;
	/** Note title */
	title?: string | null;
	/** Note type */
	type?: string | null;
	/** Associated contact ID */
	contact_id?: string | null;
	/** User assigned to this note */
	assigned_to_user?: KeapBasicUser | null;
	/** Creation timestamp (ISO-8601) */
	create_time?: string | null;
	/** Last update timestamp (ISO-8601) */
	update_time?: string | null;
	/** ID of user who last updated */
	last_updated_by_user_id?: string | null;
	/** Pin timestamp (ISO-8601), null if not pinned */
	pinned_at?: string | null;
	/** ID of user who created */
	created_by_user_id?: string | null;
	/** Custom field values for the note */
	custom_fields?: Array<KeapCustomFieldValueObject> | null;
};

export type KeapUpdateTagCategoryResponse = {
	/** The unique identifier for this tag category */
	id?: string | null;
	/** The unique name of this tag category */
	name?: string | null;
	/** A description of this tag category */
	description?: string | null;
	/** The time this tag category was created, in ISO 8601 format */
	create_time?: string | null;
	/** The time this tag category was last updated, in ISO 8601 format */
	update_time?: string | null;
};

export type KeapUpdateTagResponse = {
	/** The unique identifier for this tag */
	id?: string | null;
	/** The unique name of this tag */
	name?: string | null;
	/** A description of this tag */
	description?: string | null;
	/** The category this tag belongs to */
	category?: KeapCategoryReference | null;
	/** The time this tag was created, in ISO 8601 format */
	create_time?: string | null;
	/** The time this tag was last updated, in ISO 8601 format */
	update_time?: string | null;
};

export type KeapUpdateTaskResponse = {
	/** Task ID */
	id?: string | null;
	/** Task title */
	title?: string | null;
	/** Task description. Legacy XML-RPC name for this field was `CreationNotes` */
	description?: string | null;
	/** Task type */
	type?: string | null;
	/** Task priority */
	priority?: string | null;
	/** Whether task is completed */
	completed?: boolean | null;
	/** Creation timestamp (ISO-8601) */
	create_time?: string | null;
	/** Last modification timestamp (ISO-8601) */
	modification_time?: string | null;
	/** Completion timestamp (ISO-8601) */
	completion_time?: string | null;
	/** Due date/time (ISO-8601) */
	due_time?: string | null;
	/** Reminder minutes before due. */
	remind_time_mins?: number | null;
	/** Assigned user ID */
	assigned_to_user_id?: string | null;
	/** Creator user ID */
	created_by_user_id?: string | null;
	/** User who last updated the task. */
	last_updated_by_user_id?: string | null;
	/** Associated contact ID */
	contact_id?: string | null;
	/** Associated opportunity ID */
	opportunity_id?: string | null;
	/** Whether the task has been accepted */
	accepted?: boolean | null;
	/** Custom field values for the task */
	custom_fields?: Array<KeapCustomFieldValueObject> | null;
};

/** A user in the system */
export type KeapUser = {
	/** The user's address */
	address?: KeapAddress | null;
	/** The user's job title */
	title?: string | null;
	/** The user's website URL */
	website?: string | null;
	/** Whether the user is a partner */
	partner?: boolean | null;
	/** Whether the user is an admin */
	admin?: boolean | null;
	/** The user's status */
	status?: string | null;
	/** The unique identifier of the user */
	id?: string | null;
	/** The global user identifier across tenants */
	global_user_id?: string | null;
	/** The Keap ID of the user */
	keap_id?: string | null;
	/** The user's first name */
	given_name?: string | null;
	/** The user's last name */
	family_name?: string | null;
	/** The user's middle name */
	middle_name?: string | null;
	/** The user's nickname or preferred name */
	nickname?: string | null;
	/** The name of the user's spouse */
	spouse_name?: string | null;
	/** The user's name suffix */
	suffix?: string | null;
	/** List of user's phone numbers */
	phone_numbers?: Array<KeapPhoneNumber> | null;
	/** List of user's fax numbers */
	fax_numbers?: Array<KeapFaxNumber> | null;
	/** List of user's email addresses */
	email_addresses?: Array<KeapEmailAddress> | null;
	/** List of user's social media accounts */
	social_accounts?: Array<KeapSocialAccount> | null;
	/** The user's company name */
	company_name?: string | null;
	/** ID of the user who created this user */
	created_by?: number | null;
	/** When the user was created, in ISO-8601 format */
	create_time?: string | null;
	/** ID of the user who last updated this user */
	updated_by?: number | null;
	/** When the user was last updated, in ISO-8601 format */
	update_time?: string | null;
};

/** A user group in the application */
export type KeapUserGroup = {
	/** The unique identifier for this user group. */
	id?: string | null;
	/** The name of this user group. */
	name?: string | null;
};

export type KeapWebform = {
	/** The unique identifier for this webform */
	id?: string | null;
	/** The public unique identifier for this webform, used in webform URLs */
	xid?: string | null;
	/** The name of this webform */
	name?: string | null;
	/** The id of the funnel this webform belongs to, if any */
	funnel_id?: string | null;
	/** The custom slug of the webform. Used in pretty webform URLs */
	custom_slug?: string | null;
	/** The URL for this webform that uses the xid to identify it */
	webform_url?: string | null;
	/** The URL for this webform that uses the custom slug to identify it */
	pretty_webform_url?: string | null;
	/** The URL of the thank you page for this webform */
	thank_you_page_url?: string | null;
	/** The option that determines if the lead submitted through the form is a duplicate or not. If it's a duplicate, then the lead will be merged with the existing contact record */
	duplicate_check_option?: string | null;
	/** The option that determines what happens after the form is submitted */
	exit_option?: string | null;
	/** The type of webform this is */
	webform_type?: string | null;
	/** When the webform was created */
	create_time?: string | null;
	/** When the webform was last updated */
	update_time?: string | null;
};

export type KeapWordPressOptInOption = {
	key?: string | null;
	name?: string | null;
};

export type KeapOperationInputs = {
	'affiliates.assignProductCommissionProgram': {
		commission_program_id: string;
		/** Level 1 percentage to be paid for commission (0-100). This will be set for the Sale. This is deprecated for `level_1` */
		percentage?: string;
		/** Payout rules for any unused commissions. */
		unused?: KeapCommissionItemRequestInput;
		/** Level 1 fixed dollar amount to be paid for commission. This will be set for the Sale. This is deprecated for `level_1` */
		dollar_amount?: string;
		/** Payout rules for Level 1 recipients of the commission. */
		level_1?: KeapCommissionItemRequestInput;
		/** Payout rules for Level 2 recipients of the commission. */
		level_2?: KeapCommissionItemRequestInput;
		/** The payout type for this commission. */
		payout_type?: 'UPFRONT' | 'PAYMENT_RECEIVED';
		/** Product ID to assign commission */
		product_id?: string;
	};
	'affiliates.assignSubscriptionCommissionProgram': {
		commission_program_id: string;
		/** Level 1 percentage to be paid for commission (0-100). This will be set for the Sale. This is deprecated for `level_1` */
		percentage?: string;
		/** Payout rules for any unused commissions. */
		unused?: KeapCommissionItemRequestInput;
		/** Level 1 fixed dollar amount to be paid for commission. This will be set for the Sale. This is deprecated for `level_1` */
		dollar_amount?: string;
		/** Payout rules for Level 1 recipients of the commission. */
		level_1?: KeapCommissionItemRequestInput;
		/** Payout rules for Level 2 recipients of the commission. */
		level_2?: KeapCommissionItemRequestInput;
		/** The payout type for this commission. */
		payout_type?: 'UPFRONT' | 'PAYMENT_RECEIVED';
		/** Subscription ID to assign commission */
		subscription_id?: string;
	};
	'affiliates.assignToProgram': {
		id: string;
		affiliate_program_id?: string;
	};
	'affiliates.create': {
		/** The Affiliate code which have some validations. 1. The code should not have white spaces 2. The code should starts with letters 3. The code minimum 4 characters length */
		code: string;
		/** The Affiliate Status */
		status?: 'ACTIVE' | 'INACTIVE';
		/** The Affiliate name will be derived from the Contact, when not explicitly provided */
		name?: string;
		/** The contactId identifier , Must be a positive number */
		contact_id: string;
		/** The Parent Affiliate Id */
		parent_affiliate_id?: string;
		/** Whether to notify on sale events */
		notify_on_sale?: boolean;
		/** Whether to notify on lead events */
		notify_on_lead?: boolean;
		/** Number of days to track leads */
		track_leads_days?: number;
		/** Affiliate portal password */
		password?: string;
		/** List of custom field values to apply to this affiliate */
		custom_fields?: Array<KeapCustomFieldValueInput>;
	};
	'affiliates.createCommissionProgram': {
		/** The name of the Commission Program */
		name: string;
		/** The notes of the Commission Program */
		notes?: string;
		/** The priority of the Commission Program */
		priority: number;
	};
	'affiliates.createCommissionProgramResource': {
		/** The program resource title */
		title: string;
		/** The type of resource */
		type: 'EMAIL' | 'BANNER' | 'PAGE';
		/** The resource notes. */
		notes?: string;
		/** The URL to the resource. */
		url?: string;
		/** The order in which the resource is displayed. Minimum value is 0. Defaults to 0. Lower values indicate higher priority. */
		order?: number;
		/** The contents of the PAGE or EMAIL. In HTML format. */
		content_html?: string;
		/** The width of the page for PAGE types, in pixels. Minimum value is 0. Defaults to 0 */
		page_width?: number;
		/** The height of the page for PAGE types, in pixels. Minimum value is 0. Defaults to 0 */
		page_height?: number;
		/** A list of commission program ids that will use this resource. */
		commission_program_ids: Array<string>;
	};
	'affiliates.createCustomField': {
		label: string;
		options?: Array<KeapCreateCustomFieldOptionRequestInput>;
		field_type:
			| 'CURRENCY'
			| 'DATE'
			| 'DATE_TIME'
			| 'DAY_OF_WEEK'
			| 'DECIMAL_NUMBER'
			| 'DRILLDOWN'
			| 'DROPDOWN'
			| 'EMAIL'
			| 'LIST_BOX'
			| 'MONTH'
			| 'NAME'
			| 'PERCENT'
			| 'PHONE_NUMBER'
			| 'RADIO'
			| 'SOCIAL_SECURITY_NUMBER'
			| 'STATE'
			| 'TEXT'
			| 'TEXT_AREA'
			| 'USER'
			| 'USER_LIST_BOX'
			| 'WEBSITE'
			| 'WHOLE_NUMBER'
			| 'YEAR'
			| 'YES_NO';
		/** An optional tab group to place the field under in the interface. If not specified, will default to the 'Custom Fields' tab. */
		group_id?: string;
		/** An optional user group to choose from when selecting values for User or UserListBox fields. */
		user_group_id?: string;
	};
	'affiliates.createCustomFieldGroup': {
		name?: string;
		tab_id?: string;
	};
	'affiliates.createCustomFieldTab': {
		name?: string;
	};
	'affiliates.createDefaultCommissionProgram': {
		commission_program_id: string;
		/** Level 1 percentage to be paid for commission (0-100). This will be set for the Sale. This is deprecated for `level_1` */
		percentage?: string;
		/** Payout rules for any unused commissions. */
		unused?: KeapCommissionItemRequestInput;
		/** Level 1 fixed dollar amount to be paid for commission. This will be set for the Sale. This is deprecated for `level_1` */
		dollar_amount?: string;
		/** Payout rules for Level 1 recipients of the commission. */
		level_1?: KeapCommissionItemRequestInput;
		/** Payout rules for Level 2 recipients of the commission. */
		level_2?: KeapCommissionItemRequestInput;
		/** The payout type for this commission. */
		payout_type?: 'UPFRONT' | 'PAYMENT_RECEIVED';
	};
	'affiliates.createRedirectLink': {
		/** The Affiliate Link Name */
		name: string;
		/** Code */
		code: string;
		/** The AffiliateId */
		affiliate_id?: string;
		/** Website Address */
		website_address: string;
		/** Program IDs to associate */
		program_ids?: Array<string>;
	};
	'affiliates.delete': {
		id: string;
	};
	'affiliates.deleteCommissionProgram': {
		commission_program_id: string;
	};
	'affiliates.deleteCommissionProgramResource': {
		resource_id: string;
	};
	'affiliates.deleteCustomField': {
		custom_field_id: string;
	};
	'affiliates.deleteCustomFieldGroup': {
		group_id: string;
	};
	'affiliates.deleteCustomFieldTab': {
		tab_id: string;
	};
	'affiliates.deleteRedirectLink': {
		redirect_id: string;
	};
	'affiliates.get': {
		id: string;
	};
	'affiliates.getCommissionProgram': {
		commission_program_id: string;
	};
	'affiliates.getCommissionTotal': {
		affiliate_id: string;
	};
	'affiliates.getCustomFieldGroup': {
		group_id: string;
	};
	'affiliates.getCustomFieldTab': {
		tab_id: string;
	};
	'affiliates.getModel': Record<string, never>;
	'affiliates.getRedirectLink': {
		redirect_id: string;
	};
	'affiliates.list': {
		/** Filter to apply, allowed fields are: - (String) `id` - Allowable operators: "==","<=", "<", ">=", ">", "!=" - (String) `name` - Wildcard matching allowed - (String) `contact_id` - (String) `referral_contact_id` - (String) `status` - (String) `code` - Wildcard matching allowed - (Custom) Custom… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `date_created` - `name` - `status` - `code` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'date_created'
			| 'date_created asc'
			| 'date_created desc'
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'status'
			| 'status asc'
			| 'status desc'
			| 'code'
			| 'code asc'
			| 'code desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'affiliates.listClawbacks': {
		affiliateId: string;
		/** Optional inclusive start date */
		since?: string;
		/** Optional inclusive end date */
		until?: string;
		/** Attribute to order items by */
		order?: 'DATE_EARNED';
		/** How to order the data i.e. ascending (A-Z) or descending (Z-A) */
		order_direction?: 'ASCENDING' | 'DESCENDING';
		/** Count to offset the returned results by */
		offset?: number;
		/** Sets a beginning range of items to return */
		limit?: number;
	};
	'affiliates.listCommissionProgramResources': {
		commission_program_id: string;
	};
	'affiliates.listCommissionPrograms': {
		/** Filter to apply, allowed fields are: - (String) `name` - (String) `affiliate_id` The plugin refuses a term on any other field. */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `date_created` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'date_created'
			| 'date_created asc'
			| 'date_created desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'affiliates.listCommissions': {
		affiliate_id: string;
		/** Filter to apply, allowed fields are: - (String) `since_time` - (String) `until_time` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For the filters listed above, here are some examples: -… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `invoice_id` - `time_earned` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'invoice_id'
			| 'invoice_id asc'
			| 'invoice_id desc'
			| 'time_earned'
			| 'time_earned asc'
			| 'time_earned desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'affiliates.listCustomFieldGroups': {
		/** Optional tab id to scope groups to a single tab */
		tab_id?: string;
	};
	'affiliates.listCustomFieldTabs': Record<string, never>;
	'affiliates.listPayments': {
		affiliate_id: string;
		/** Filter to apply, allowed fields are: - (String) `since_time` - (String) `until_time` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For the filters listed above, here are some examples: -… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `create_time` - `pay_date` - `pay_amount` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'pay_date'
			| 'pay_date asc'
			| 'pay_date desc'
			| 'pay_amount'
			| 'pay_amount asc'
			| 'pay_amount desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'affiliates.listRedirectLinks': {
		/** Filter to apply, allowed fields are: - (String) `name` - (String) `affiliate_id` The plugin refuses a term on any other field. */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `date_created` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'date_created'
			| 'date_created asc'
			| 'date_created desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'affiliates.listReferrals': {
		affiliate_id: string;
		/** Filter to apply, allowed fields are: - (String) `source` - Wildcard matching allowed You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For fields which allow wildcard matching, you may use the * wildcard… */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `referral_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'referral_time'
			| 'referral_time asc'
			| 'referral_time desc';
		/** Total number of items to return per page */
		page_size?: number;
	};
	'affiliates.listSummaries': {
		/** Filter to apply, allowed fields are: - (List[String]) `affiliate_ids` - (String) `since_time` - (String) `until_time` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For the filters listed above, here are… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `affiliate_id` - `amount_earned` - `balance` - `clawbacks` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'affiliate_id'
			| 'affiliate_id asc'
			| 'affiliate_id desc'
			| 'amount_earned'
			| 'amount_earned asc'
			| 'amount_earned desc'
			| 'balance'
			| 'balance asc'
			| 'balance desc'
			| 'clawbacks'
			| 'clawbacks asc'
			| 'clawbacks desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'affiliates.removeFromProgram': {
		id: string;
		affiliate_program_id?: string;
	};
	'affiliates.removeProductCommission': {
		commission_id: string;
		product_id?: string;
	};
	'affiliates.removeSubscriptionCommission': {
		commission_id: string;
		product_id?: string;
		subscription_plan_id?: string;
	};
	'affiliates.update': {
		id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'contact_id'
			| 'code'
			| 'name'
			| 'status'
			| 'parent_affiliate_id'
			| 'notify_on_sale'
			| 'notify_on_lead'
			| 'track_leads_days'
			| 'password'
			| 'custom_fields'
		>;
		/** The Affiliate code which have some validations. 1. The code should not have white spaces 2. The code should starts with letters 3. The code minimum 2 characters length */
		code?: string;
		/** The Affiliate name. */
		name?: string;
		/** The Affiliate Status */
		status?: 'ACTIVE' | 'INACTIVE';
		/** The contactId identifier. Must be a positive number */
		contact_id?: string;
		/** The Parent Affiliate Id */
		parent_affiliate_id?: string;
		/** Whether to notify on sale events */
		notify_on_sale?: boolean;
		/** Whether to notify on lead events */
		notify_on_lead?: boolean;
		/** Number of days to track leads */
		track_leads_days?: number;
		/** Affiliate portal password. */
		password?: string;
		/** List of custom field values to apply to this affiliate */
		custom_fields?: Array<KeapCustomFieldValueInput>;
	};
	'affiliates.updateCommissionProgram': {
		commission_program_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'name' | 'notes' | 'priority'>;
		/** The name of the Commission Program */
		name?: string;
		/** The notes of the Commission Program */
		notes?: string;
		/** The priority of the Commission Program */
		priority?: number;
	};
	'affiliates.updateCommissionProgramResource': {
		resource_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'title'
			| 'notes'
			| 'url'
			| 'order'
			| 'content_html'
			| 'page_width'
			| 'page_height'
			| 'commission_program_ids'
		>;
		/** The program resource title */
		title?: string;
		/** The resource notes. */
		notes?: string;
		/** The URL to the resource. */
		url?: string;
		/** The order in which the resource is displayed. Minimum value is 0. Lower values indicate higher priority. */
		order?: number;
		/** The contents of the PAGE or EMAIL. In HTML format. */
		content_html?: string;
		/** The width of the page for PAGE types, in pixels. Minimum value is 0. */
		page_width?: number;
		/** The height of the page for PAGE types, in pixels. Minimum value is 0. */
		page_height?: number;
		/** A list of commission program ids to use this resource. The values in this list will replace the existing list of commission program ids. */
		commission_program_ids?: Array<string>;
	};
	'affiliates.updateCustomField': {
		custom_field_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'group_id' | 'label' | 'options'>;
		label?: string;
		options?: Array<KeapCustomFieldOptionInput>;
		group_id: string;
	};
	'affiliates.updateCustomFieldGroup': {
		group_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'tab_id' | 'order'>;
		name?: string;
		order?: number;
		tab_id?: string;
	};
	'affiliates.updateCustomFieldTab': {
		tab_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'order'>;
		name?: string;
		order?: number;
	};
	'affiliates.updateDefaultCommissionProgram': {
		commission_program_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'percentage'
			| 'dollar_amount'
			| 'payout_type'
			| 'level_1'
			| 'level_2'
			| 'unused'
		>;
		/** Level 1 percentage to be paid for commission (0-100). This will be set for the Sale. This is deprecated for `level_1` */
		percentage?: string;
		/** Payout rules for any unused commissions. */
		unused?: KeapCommissionItemRequestInput;
		/** Level 1 fixed dollar amount to be paid for commission. This will be set for the Sale. This is deprecated for `level_1` */
		dollar_amount?: string;
		/** Payout rules for Level 1 recipients of the commission. */
		level_1?: KeapCommissionItemRequestInput;
		/** Payout rules for Level 2 recipients of the commission. */
		level_2?: KeapCommissionItemRequestInput;
		/** The payout type for this commission. */
		payout_type?: 'UPFRONT' | 'PAYMENT_RECEIVED';
	};
	'affiliates.updateProductCommissionProgram': {
		commission_program_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'percentage'
			| 'dollar_amount'
			| 'payout_type'
			| 'level_1'
			| 'level_2'
			| 'unused'
		>;
		/** Level 1 percentage to be paid for commission (0-100). This will be set for the Sale. This is deprecated for `level_1` */
		percentage?: string;
		/** Payout rules for any unused commissions. */
		unused?: KeapCommissionItemRequestInput;
		/** Level 1 fixed dollar amount to be paid for commission. This will be set for the Sale. This is deprecated for `level_1` */
		dollar_amount?: string;
		/** Payout rules for Level 1 recipients of the commission. */
		level_1?: KeapCommissionItemRequestInput;
		/** Payout rules for Level 2 recipients of the commission. */
		level_2?: KeapCommissionItemRequestInput;
		/** The payout type for this commission. */
		payout_type?: 'UPFRONT' | 'PAYMENT_RECEIVED';
		/** Product ID to assign commission */
		product_id: string;
	};
	'affiliates.updateRedirectLink': {
		redirect_id: string;
		/** The Affiliate Link Name */
		name: string;
		/** Code */
		code: string;
		/** The AffiliateId */
		affiliate_id?: string;
		/** Website Address */
		website_address: string;
		/** Program IDs to associate */
		program_ids?: Array<string>;
	};
	'affiliates.updateSubscriptionCommissionProgram': {
		commission_program_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'percentage'
			| 'dollar_amount'
			| 'payout_type'
			| 'level_1'
			| 'level_2'
			| 'unused'
		>;
		/** Level 1 percentage to be paid for commission (0-100). This will be set for the Sale. This is deprecated for `level_1` */
		percentage?: string;
		/** Payout rules for any unused commissions. */
		unused?: KeapCommissionItemRequestInput;
		/** Level 1 fixed dollar amount to be paid for commission. This will be set for the Sale. This is deprecated for `level_1` */
		dollar_amount?: string;
		/** Payout rules for Level 1 recipients of the commission. */
		level_1?: KeapCommissionItemRequestInput;
		/** Payout rules for Level 2 recipients of the commission. */
		level_2?: KeapCommissionItemRequestInput;
		/** The payout type for this commission. */
		payout_type?: 'UPFRONT' | 'PAYMENT_RECEIVED';
		/** Subscription ID to assign commission */
		subscription_id?: string;
	};
	'appointments.create': {
		title: string;
		description?: string;
		/** Required only for pop-up reminders */
		user?: number;
		location?: string;
		/** Required for pop-up reminders */
		contact_id?: number;
		start_date: string;
		end_date: string;
		/** Value in minutes before start_date to show pop-up reminder. */
		remind_time?: 5 | 10 | 15 | 30 | 60 | 120 | 240 | 480 | 1440 | 2880;
	};
	'appointments.createCustomField': {
		label: string;
		options?: Array<{
			label?: string;
		}>;
		field_type:
			| 'Currency'
			| 'Date'
			| 'DateTime'
			| 'DayOfWeek'
			| 'Drilldown'
			| 'Email'
			| 'Month'
			| 'ListBox'
			| 'Name'
			| 'WholeNumber'
			| 'DecimalNumber'
			| 'Percent'
			| 'PhoneNumber'
			| 'Radio'
			| 'Dropdown'
			| 'SocialSecurityNumber'
			| 'State'
			| 'Text'
			| 'TextArea'
			| 'User'
			| 'UserListBox'
			| 'Website'
			| 'Year'
			| 'YesNo';
		/** An optional tab group to place the field under in the interface. If not specified, will default to the 'Custom Fields' tab. */
		group_id?: number;
		/** An optional user group to choose from when selecting values for User or UserListBox fields. */
		user_group_id?: number;
	};
	'appointments.delete': {
		appointmentId: number;
	};
	'appointments.get': {
		appointmentId: number;
	};
	'appointments.getModel': Record<string, never>;
	'appointments.list': {
		since?: string;
		until?: string;
		limit?: number;
		offset?: number;
		contact_id?: number;
	};
	'appointments.replace': {
		appointmentId: number;
		title: string;
		description?: string;
		/** Required only for pop-up reminders */
		user?: number;
		location?: string;
		/** Required for pop-up reminders */
		contact_id?: number;
		start_date: string;
		end_date: string;
		/** Value in minutes before start_date to show pop-up reminder. */
		remind_time?: 5 | 10 | 15 | 30 | 60 | 120 | 240 | 480 | 1440 | 2880;
	};
	'appointments.update': {
		appointmentId: number;
		title: string;
		description?: string;
		/** Required only for pop-up reminders */
		user?: number;
		location?: string;
		/** Required for pop-up reminders */
		contact_id?: number;
		start_date: string;
		end_date: string;
		/** Value in minutes before start_date to show pop-up reminder. */
		remind_time?: 5 | 10 | 15 | 30 | 60 | 120 | 240 | 480 | 1440 | 2880;
	};
	'automationCategories.create': {
		/** The name of the category to create */
		name: string;
	};
	'automationCategories.delete': {
		ids: Array<number>;
	};
	'automationCategories.list': Record<string, never>;
	'automationCategories.update': {
		id: string;
		/** New name for the category */
		name?: string;
	};
	'automations.achieveGoal': {
		/** The integration name of the goal. Required when using integration/call_name approach. Use together with 'call_name'. Mutually exclusive with automation_id/goal_id. */
		integration?: string;
		/** The call name of the goal. Required when using integration/call_name approach. Use together with 'integration'. Mutually exclusive with automation_id/goal_id. */
		call_name?: string;
		/** The automation ID. Required when using automation_id/goal_id approach. Use together with 'goal_id'. Mutually exclusive with integration/call_name. */
		automation_id?: number;
		/** The goal ID within the automation. Required when using automation_id/goal_id approach. Use together with 'automation_id'. Mutually exclusive with integration/call_name. */
		goal_id?: number;
		/** The contact ID for whom to achieve the goal */
		contact_id: number;
	};
	'automations.addContactsToSequence': {
		automation_id: string;
		sequence_id: string;
		/** List of contact IDs to add to the automation sequence */
		contact_ids: Array<string>;
	};
	'automations.assignCategories': {
		/** List of category IDs to assign to the automations */
		category_ids?: Array<string>;
		/** The automations to change, by id. Keap reads `0` as every automation; the plugin refuses it, so name each one. */
		automation_ids?: Array<string>;
		/** If true, the categories will be applied to the automations. If false, the categories will be removed from the automations. */
		apply_category?: boolean;
	};
	'automations.bulkUnpublish': {
		/** List of automation IDs to unpublish */
		automation_ids: Array<string>;
		/** Custom message to display on forms when the automation is unpublished */
		unpublished_form_message?: string;
	};
	'automations.delete': {
		automation_ids: Array<number>;
	};
	'automations.get': {
		automation_id: string;
	};
	'automations.list': {
		/** Filter to apply, allowed fields are: - `name` (String): Filter by automation name. Supports the `==` operator with optional prefix wildcard (`foo*`). Without a wildcard, the search matches automations whose name contains the given text. With a prefix wildcard, it matches automations whose name… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `category` - `activeContacts` - `publishedDate` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'category'
			| 'category asc'
			| 'category desc'
			| 'activeContacts'
			| 'activeContacts asc'
			| 'activeContacts desc'
			| 'publishedDate'
			| 'publishedDate asc'
			| 'publishedDate desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'automations.listIds': {
		/** Filter to apply, allowed fields are: - `name` (String): Filter by automation name. Supports the `==` operator with optional prefix wildcard (`foo*`). Without a wildcard, the search matches automations whose name contains the given text. With a prefix wildcard, it matches automations whose name… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `category` - `activeContacts` - `publishedDate` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'category'
			| 'category asc'
			| 'category desc'
			| 'activeContacts'
			| 'activeContacts asc'
			| 'activeContacts desc'
			| 'publishedDate'
			| 'publishedDate asc'
			| 'publishedDate desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'automations.unpublish': {
		automation_id: string;
		/** Custom message to display on forms when the automation is unpublished */
		unpublished_form_message?: string;
	};
	'businessProfile.get': Record<string, never>;
	'businessProfile.update': {
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'name'
			| 'email'
			| 'website'
			| 'phone'
			| 'address'
			| 'currency_code'
			| 'business_goals'
			| 'business_primary_color'
			| 'business_secondary_color'
		>;
		name?: string;
		email?: string;
		website?: string;
		phone?: string;
		address?: KeapBusinessProfileAddressRequestInput;
		/** ISO 4217 Currency Code */
		currency_code?: string;
		/** The goals of this business, ie. Grow Business, Convert more leads */
		business_goals?: Array<string>;
		business_primary_color?: string;
		business_secondary_color?: string;
	};
	'campaigns.addContactsToSequence': {
		campaign_id: string;
		sequence_id: string;
		/** List of contact IDs to add to the sequence */
		contact_ids: Array<string>;
	};
	'campaigns.get': {
		campaign_id: string;
	};
	'campaigns.list': {
		/** Filter to apply, allowed fields are: - (String) `name` You will need to apply the `==` operator to check the equality of the filter with your searched text, in the encoded form `%3D%3D`. The search will look for the text anywhere in the campaign name. - `filter=name%3D%3DSpring Campaign` -… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `publisheddate` - `id` - `completedContactCount` - `activeContacts` - `datecreated` - `lastupdated` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'publisheddate'
			| 'publisheddate asc'
			| 'publisheddate desc'
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'completedContactCount'
			| 'completedContactCount asc'
			| 'completedContactCount desc'
			| 'activeContacts'
			| 'activeContacts asc'
			| 'activeContacts desc'
			| 'datecreated'
			| 'datecreated asc'
			| 'datecreated desc'
			| 'lastupdated'
			| 'lastupdated asc'
			| 'lastupdated desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'campaigns.listGoals': {
		campaign_id: string;
	};
	'campaigns.listSequences': {
		campaign_id: string;
	};
	'campaigns.removeContactsFromSequence': {
		campaign_id: string;
		sequence_id: string;
		/** List of contact IDs to remove from the sequence */
		contact_ids: Array<string>;
	};
	'companies.applyTag': {
		company_id: string;
		tag_id: string;
	};
	'companies.create': {
		/** The company's address */
		address?: KeapAddressInput;
		/** Notes about the company */
		notes?: string;
		/** The company's website URL */
		website?: string;
		/** Name suffix */
		suffix?: string;
		/** Name prefix or salutation */
		title?: string;
		/** The name of the company */
		company_name?: string;
		custom_fields?: Array<KeapCustomFieldValueInput>;
		email_address?: KeapEmailAddressInput;
		fax_number?: KeapFaxNumberInput;
		phone_number?: KeapPhoneNumberInput;
		/** The anniversary date */
		anniversary_date?: string;
		/** The name of the company contact's assistant */
		assistant_name?: string;
		/** The phone number of the company contact's assistant */
		assistant_phone?: string;
		/** Billing information for the company */
		billing_information?: string;
		/** The birth date */
		birth_date?: string;
		/** Type of contact */
		contact_type?: string;
		/** First name of the company contact */
		first_name?: string;
		/** Job title of the company contact */
		job_title?: string;
		/** Last name of the company contact */
		last_name?: string;
		/** Middle name of the company contact */
		middle_name?: string;
		/** Preferred name or nickname of the company contact */
		preferred_name?: string;
		/** ID of the user who owns this company */
		owner_id?: string;
		/** Referral code */
		referral_code?: string;
		/** Spouse's name */
		spouse_name?: string;
	};
	'companies.createCustomField': {
		label: string;
		options?: Array<KeapCreateCustomFieldOptionRequestInput>;
		field_type:
			| 'CURRENCY'
			| 'DATE'
			| 'DATE_TIME'
			| 'DAY_OF_WEEK'
			| 'DECIMAL_NUMBER'
			| 'DRILLDOWN'
			| 'DROPDOWN'
			| 'EMAIL'
			| 'LIST_BOX'
			| 'MONTH'
			| 'NAME'
			| 'PERCENT'
			| 'PHONE_NUMBER'
			| 'RADIO'
			| 'SOCIAL_SECURITY_NUMBER'
			| 'STATE'
			| 'TEXT'
			| 'TEXT_AREA'
			| 'USER'
			| 'USER_LIST_BOX'
			| 'WEBSITE'
			| 'WHOLE_NUMBER'
			| 'YEAR'
			| 'YES_NO';
		/** An optional tab group to place the field under in the interface. If not specified, will default to the 'Custom Fields' tab. */
		group_id?: string;
		/** An optional user group to choose from when selecting values for User or UserListBox fields. */
		user_group_id?: string;
	};
	'companies.createCustomFieldGroup': {
		name?: string;
		tab_id?: string;
	};
	'companies.createCustomFieldTab': {
		name?: string;
	};
	'companies.delete': {
		company_id: string;
	};
	'companies.deleteCustomField': {
		custom_field_id: string;
	};
	'companies.deleteCustomFieldGroup': {
		group_id: string;
	};
	'companies.deleteCustomFieldTab': {
		tab_id: string;
	};
	'companies.get': {
		company_id: string;
		/** Comma-delimited list of Company properties to include in the response. (Available fields are: `address`, `custom_fields`, `email_address`, `fax_number`, `phone_number`, `website`, `notes`) */
		fields?: Array<
			| 'address'
			| 'custom_fields'
			| 'email_address'
			| 'fax_number'
			| 'phone_number'
			| 'website'
			| 'notes'
		>;
	};
	'companies.getCustomFieldGroup': {
		group_id: string;
	};
	'companies.getCustomFieldTab': {
		tab_id: string;
	};
	'companies.getModel': Record<string, never>;
	'companies.list': {
		/** Comma-delimited list of Company properties to include in the response. (Fields such as `notes`, `fax_number`, `address`, `email_address`, `phone_number`, `update_time`, `create_time` and `custom_fields` aren't included, by default.) */
		fields?: Array<string>;
		/** Filter to apply, allowed fields are: - (String) `company_name` - exact match on company name (equality only) - (String) `name` - company name with support for a wildcard at the end (e.g. `smith*`) - (String) `email` - exact match on email - (String) `city` - company city (Contact.City) with… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `create_time` - `name` - `email` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'email'
			| 'email asc'
			| 'email desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'companies.listCustomFieldGroups': {
		/** Optional tab id to scope groups to a single tab */
		tab_id?: string;
	};
	'companies.listCustomFieldTabs': Record<string, never>;
	'companies.listTags': {
		/** Company identifier */
		company_id: string;
		/** Filter to apply, allowed fields are: - (String) `name` - (String) `description` - (String) `category_id` (use `category_id==NONE` to filter tags not assigned to any category) - (String) `since_applied_time` - (String) `until_applied_time` - (String) `since_create_time` - (String)… */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `create_time` - `update_time` - `applied_time` - `category_id` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc'
			| 'applied_time'
			| 'applied_time asc'
			| 'applied_time desc'
			| 'category_id'
			| 'category_id asc'
			| 'category_id desc';
		/** Total number of items to return per page */
		page_size?: number;
	};
	'companies.removeTag': {
		company_id: string;
		tag_id: string;
	};
	'companies.update': {
		company_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'id'
			| 'company_name'
			| 'address'
			| 'phone_number'
			| 'fax_number'
			| 'email_address'
			| 'notes'
			| 'website'
			| 'custom_fields'
			| 'create_time'
			| 'update_time'
			| 'anniversary_date'
			| 'assistant_name'
			| 'assistant_phone'
			| 'billing_information'
			| 'birth_date'
			| 'contact_type'
			| 'first_name'
			| 'job_title'
			| 'last_name'
			| 'middle_name'
			| 'preferred_name'
			| 'owner_id'
			| 'referral_code'
			| 'spouse_name'
			| 'suffix'
			| 'title'
			| 'account_id'
			| 'created_by'
			| 'groups'
			| 'last_updated_by'
		>;
		/** The company's address */
		address?: KeapAddressInput;
		/** Notes about the company */
		notes?: string;
		/** The company's website URL */
		website?: string;
		/** Name suffix */
		suffix?: string;
		/** Name prefix or salutation */
		title?: string;
		/** The name of the company */
		company_name?: string;
		custom_fields?: Array<KeapCustomFieldValueInput>;
		email_address?: KeapEmailAddressInput;
		fax_number?: KeapFaxNumberInput;
		phone_number?: KeapPhoneNumberInput;
		/** The anniversary date */
		anniversary_date?: string;
		/** The name of the company contact's assistant */
		assistant_name?: string;
		/** The phone number of the company contact's assistant */
		assistant_phone?: string;
		/** Billing information for the company */
		billing_information?: string;
		/** The birth date */
		birth_date?: string;
		/** Type of contact */
		contact_type?: string;
		/** First name of the company contact */
		first_name?: string;
		/** Job title of the company contact */
		job_title?: string;
		/** Last name of the company contact */
		last_name?: string;
		/** Middle name of the company contact */
		middle_name?: string;
		/** Preferred name or nickname of the company contact */
		preferred_name?: string;
		/** ID of the user who owns this company */
		owner_id?: string;
		/** Referral code */
		referral_code?: string;
		/** Spouse's name */
		spouse_name?: string;
	};
	'companies.updateCustomField': {
		custom_field_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'group_id' | 'label' | 'options'>;
		label?: string;
		options?: Array<KeapCustomFieldOptionInput>;
		group_id: string;
	};
	'companies.updateCustomFieldGroup': {
		group_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'tab_id' | 'order'>;
		name?: string;
		order?: number;
		tab_id?: string;
	};
	'companies.updateCustomFieldTab': {
		tab_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'order'>;
		name?: string;
		order?: number;
	};
	'contacts.addUtm': {
		/** ID of the contact to insert UTMs for */
		contactId: number;
		/** The formId */
		keapSourceId: string;
		/** UTM source information */
		utmSource?: string;
		/** UTM medium information */
		utmMedium?: string;
		/** UTM term information */
		utmTerm?: string;
		/** UTM campaign information */
		utmCampaign?: string;
		/** UTM content information */
		utmContent?: string;
	};
	'contacts.create': {
		/** Comma-delimited list of Contact properties to include in the response. (Available fields are: addresses,anniversary_date,birth_date,company,contact_type,create_time, custom_fields,email_addresses,family_name,fax_numbers,given_name,id,job_title,leadsource_id,… */
		fields?: Array<
			| 'addresses'
			| 'anniversary_date'
			| 'birth_date'
			| 'company'
			| 'contact_type'
			| 'create_time'
			| 'custom_fields'
			| 'email_addresses'
			| 'family_name'
			| 'fax_numbers'
			| 'given_name'
			| 'id'
			| 'job_title'
			| 'leadsource_id'
			| 'links'
			| 'middle_name'
			| 'notes'
			| 'origin'
			| 'owner_id'
			| 'phone_numbers'
			| 'preferred_locale'
			| 'preferred_name'
			| 'prefix'
			| 'referral_code'
			| 'score_value'
			| 'social_accounts'
			| 'source_type'
			| 'spouse_name'
			| 'suffix'
			| 'tag_ids'
			| 'time_zone'
			| 'update_time'
			| 'utm_parameters'
			| 'website'
			| 'account_id'
			| 'assistant_name'
			| 'assistant_phone'
			| 'billing_information'
			| 'created_by'
			| 'groups'
			| 'last_updated_by'
		>;
		/** Duplicate check strategy. If provided, performs duplicate checking and updates the existing contact if a match is found. */
		duplicate_option?: 'Email' | 'EmailAndName' | 'EmailAndNameAndCompany';
		/** Any item not listed here will be removed if it already exists. If an empty array is specified, all existing values will be removed. */
		addresses?: Array<KeapAddressInput>;
		company?: KeapBasicCompanyInput;
		origin?: KeapOriginRequestInput;
		/** Name prefix */
		prefix?: string;
		/** Name suffix */
		suffix?: string;
		/** Personal website URL */
		website?: string;
		/** The anniversary date */
		anniversary_date?: string;
		/** The birth date */
		birth_date?: string;
		/** Type of contact */
		contact_type?: string;
		/** Any item not listed here will be removed if it already exists. If an empty array is specified, all existing values will be removed. */
		custom_fields?: Array<KeapCustomFieldValueInput>;
		/** Any item not listed here will be removed if it already exists. If an empty array is specified, all existing values will be removed. */
		email_addresses?: Array<KeapEmailAddressRequestInput>;
		/** Last name / surname */
		family_name?: string;
		/** Any item not listed here will be removed if it already exists. If an empty array is specified, all existing values will be removed. */
		fax_numbers?: Array<KeapFaxNumberInput>;
		/** First name */
		given_name?: string;
		/** Job title */
		job_title?: string;
		/** Lead source identifier */
		leadsource_id?: string;
		/** Middle name */
		middle_name?: string;
		/** ID of the user who owns this contact */
		owner_id?: string;
		/** Any item not listed here will be removed if it already exists. If an empty array is specified, all existing values will be removed. */
		phone_numbers?: Array<KeapPhoneNumberInput>;
		/** Preferred locale */
		preferred_locale?: string;
		/** Preferred name or nickname */
		preferred_name?: string;
		/** Referral code */
		referral_code?: string;
		/** Any item not listed here will be removed if it already exists. If an empty array is specified, all existing values will be removed. */
		social_accounts?: Array<KeapSocialAccountInput>;
		source_type?:
			| 'SOURCE_TYPE_UNSPECIFIED'
			| 'API'
			| 'APPOINTMENT'
			| 'FORM_API_HOSTED'
			| 'FORM_API_INTERNAL'
			| 'IMPORT'
			| 'INTERNAL_FORM'
			| 'LANDING_PAGE'
			| 'MANUAL'
			| 'OTHER'
			| 'UNKNOWN'
			| 'WEBFORM';
		/** Spouse's name */
		spouse_name?: string;
		/** Contact's timezone */
		time_zone?: string;
		utm_parameters?: KeapCreateContactUtmPropertiesRequestInput;
		/** Assistant's name */
		assistant_name?: string;
		/** Assistant's phone number */
		assistant_phone?: string;
		/** Billing information */
		billing_information?: string;
	};
	'contacts.createCustomField': {
		label: string;
		options?: Array<KeapCreateCustomFieldOptionRequestInput>;
		field_type:
			| 'CURRENCY'
			| 'DATE'
			| 'DATE_TIME'
			| 'DAY_OF_WEEK'
			| 'DECIMAL_NUMBER'
			| 'DRILLDOWN'
			| 'DROPDOWN'
			| 'EMAIL'
			| 'LIST_BOX'
			| 'MONTH'
			| 'NAME'
			| 'PERCENT'
			| 'PHONE_NUMBER'
			| 'RADIO'
			| 'SOCIAL_SECURITY_NUMBER'
			| 'STATE'
			| 'TEXT'
			| 'TEXT_AREA'
			| 'USER'
			| 'USER_LIST_BOX'
			| 'WEBSITE'
			| 'WHOLE_NUMBER'
			| 'YEAR'
			| 'YES_NO';
		/** An optional tab group to place the field under in the interface. If not specified, will default to the 'Custom Fields' tab. */
		group_id?: string;
		/** An optional user group to choose from when selecting values for User or UserListBox fields. */
		user_group_id?: string;
	};
	'contacts.createCustomFieldGroup': {
		name?: string;
		tab_id?: string;
	};
	'contacts.createCustomFieldTab': {
		name?: string;
	};
	'contacts.createLinkType': {
		/** Link type name */
		name?: string;
		/** Maximum number of links allowed (must be > 0) */
		max_links?: number;
	};
	'contacts.createNote': {
		contact_id: string;
		/** Comma-delimited list of optional Note properties to include in the response. Allowed values: custom_fields */
		fields?: Array<'custom_fields'>;
		/** A value for either `title` or `type` is required. */
		title?: string;
		/** Note content */
		text?: string;
		/** A value for either `title` or `type` is required. The value may be one of `Appointment`, `Call`, `Email`, `Fax`, `Letter` or `Other` in Keap Max/Pro, or an admin-configured value in Classic. */
		type?: string;
		/** ID of user creating the note */
		user_id: string;
		/** Whether to pin this note */
		is_pinned?: boolean;
		/** Custom field values for the note. An empty array resets all custom fields to their defaults. */
		custom_fields?: Array<KeapCustomFieldValueObjectInput>;
	};
	'contacts.deactivatePaymentMethod': {
		/** ID of the contact to which the payment method belongs. */
		contact_id: string;
		/** ID of the payment method to be deactivated. */
		payment_method_id: string;
	};
	'contacts.delete': {
		contact_id: string;
	};
	'contacts.deleteCustomField': {
		custom_field_id: string;
	};
	'contacts.deleteCustomFieldGroup': {
		group_id: string;
	};
	'contacts.deleteCustomFieldTab': {
		tab_id: string;
	};
	'contacts.deleteLinkType': {
		/** Contact Link type identifier */
		link_type_id: string;
	};
	'contacts.deleteNote': {
		contact_id: string;
		note_id: string;
	};
	'contacts.deletePaymentMethod': {
		/** ID of the contact to which the payment method belongs. */
		contact_id: string;
		/** ID of the payment method to be deleted. */
		payment_method_id: string;
	};
	'contacts.get': {
		contact_id: string;
		/** Comma-delimited list of Contact properties to include in the response. (Available fields are: addresses,anniversary_date,birth_date,company,contact_type,create_time, custom_fields,email_addresses,family_name,fax_numbers,given_name,id,job_title,leadsource_id,… */
		fields?: Array<
			| 'addresses'
			| 'anniversary_date'
			| 'birth_date'
			| 'company'
			| 'contact_type'
			| 'create_time'
			| 'custom_fields'
			| 'email_addresses'
			| 'family_name'
			| 'fax_numbers'
			| 'given_name'
			| 'id'
			| 'job_title'
			| 'leadsource_id'
			| 'links'
			| 'middle_name'
			| 'notes'
			| 'origin'
			| 'owner_id'
			| 'phone_numbers'
			| 'preferred_locale'
			| 'preferred_name'
			| 'prefix'
			| 'referral_code'
			| 'score_value'
			| 'social_accounts'
			| 'source_type'
			| 'spouse_name'
			| 'suffix'
			| 'tag_ids'
			| 'time_zone'
			| 'update_time'
			| 'utm_parameters'
			| 'website'
			| 'account_id'
			| 'assistant_name'
			| 'assistant_phone'
			| 'billing_information'
			| 'created_by'
			| 'groups'
			| 'last_updated_by'
		>;
	};
	'contacts.getCustomFieldGroup': {
		group_id: string;
	};
	'contacts.getCustomFieldTab': {
		tab_id: string;
	};
	'contacts.getLeadScore': {
		contact_id: string;
	};
	'contacts.getModel': Record<string, never>;
	'contacts.getNote': {
		contact_id: string;
		note_id: string;
		/** Comma-delimited list of optional Note properties to include in the response. Allowed values: custom_fields */
		fields?: Array<'custom_fields'>;
	};
	'contacts.link': {
		/** First contact ID to link */
		contact1_id?: string;
		/** Link type ID */
		link_type_id?: string;
		/** Second contact ID to link */
		contact2_id?: string;
	};
	'contacts.list': {
		/** Comma-delimited list of Contact properties to include in the response. (Available fields are: addresses,anniversary_date,birth_date,company,contact_type,create_time, custom_fields,email_addresses,family_name,fax_numbers,given_name,id,job_title,leadsource_id,… */
		fields?: Array<
			| 'addresses'
			| 'anniversary_date'
			| 'birth_date'
			| 'company'
			| 'contact_type'
			| 'create_time'
			| 'custom_fields'
			| 'email_addresses'
			| 'family_name'
			| 'fax_numbers'
			| 'given_name'
			| 'id'
			| 'job_title'
			| 'leadsource_id'
			| 'links'
			| 'middle_name'
			| 'notes'
			| 'origin'
			| 'owner_id'
			| 'phone_numbers'
			| 'preferred_locale'
			| 'preferred_name'
			| 'prefix'
			| 'referral_code'
			| 'score_value'
			| 'social_accounts'
			| 'source_type'
			| 'spouse_name'
			| 'suffix'
			| 'tag_ids'
			| 'time_zone'
			| 'update_time'
			| 'utm_parameters'
			| 'website'
			| 'account_id'
			| 'assistant_name'
			| 'assistant_phone'
			| 'billing_information'
			| 'created_by'
			| 'groups'
			| 'last_updated_by'
		>;
		/** Filter to apply, allowed fields are: - (String) `email` — supports wildcard (e.g. `email==john*`) - (String) `given_name` — supports wildcard (e.g. `given_name==Mar*`) - (String) `family_name` — supports wildcard (e.g. `family_name==Smi*`) - (String) `middle_name` — supports wildcard (e.g.… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `create_time` - `email` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'email'
			| 'email asc'
			| 'email desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'contacts.listCustomFieldGroups': {
		/** Optional tab id to scope groups to a single tab */
		tab_id?: string;
	};
	'contacts.listCustomFieldTabs': Record<string, never>;
	'contacts.listLinkTypes': {
		/** Filter to apply, allowed fields are: - (String) `name` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For the filters listed above, here are some examples: - `filter=name%3D%3DexpectedValue` The plugin… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `max_links` - `create_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'max_links'
			| 'max_links asc'
			| 'max_links desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'contacts.listLinks': {
		contact_id: string;
	};
	'contacts.listNotes': {
		contact_id: string;
		/** Filter to apply. Allowed fields and operators: - (String) `id` — supports `==`, `!=`, `>`, `<`, `>=`, `<=` - (String list) `ids` — comma-separated note ids, supports `==` only (e.g. `ids==1,2,3`) - (String) `title` — supports `==`. Bare value matches anywhere in the title (contains). Wildcard… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `create_time` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
		/** Comma-delimited list of optional Note properties to include in the response. Allowed values: custom_fields */
		fields?: Array<'custom_fields'>;
	};
	'contacts.listPaymentMethods': {
		/** ID of the contact to which the payment method belongs. */
		contact_id: string;
		/** Filter to apply, allowed fields are: - (String) `merchant_account_id` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. - `filter=merchant_account_id%3D%3D123` The plugin refuses a term on any other field. */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `created_time` One of the following directions: - `desc` - `asc` */
		order_by?: 'created_time' | 'created_time desc' | 'created_time asc';
		/** Total number of items to return per page */
		page_size?: number;
	};
	'contacts.listTagAssociations': {
		/** Filter to apply (at least one is required). Allowed fields: - (List[String]) `contact_ids` (max 100) - (ISO-8601) `since_applied_time` - (ISO-8601) `until_applied_time` The plugin refuses a term on any other field. */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `applied_time` One of the following directions: - `asc` - `desc` Field and direction are space-separated, e.g. `applied_time desc`. */
		order_by?: 'applied_time' | 'applied_time asc' | 'applied_time desc';
		/** Total number of items to return per page */
		page_size?: number;
	};
	'contacts.listTags': {
		/** Contact identifier */
		contact_id: string;
		/** Filter to apply, allowed fields are: - (String) `name` - (String) `description` - (String) `category_id` (use `category_id==NONE` to filter tags not assigned to any category) - (String) `since_applied_time` - (String) `until_applied_time` - (String) `since_create_time` - (String)… */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `create_time` - `update_time` - `applied_time` - `category_id` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc'
			| 'applied_time'
			| 'applied_time asc'
			| 'applied_time desc'
			| 'category_id'
			| 'category_id asc'
			| 'category_id desc';
		/** Total number of items to return per page */
		page_size?: number;
	};
	'contacts.merge': {
		/** Comma-delimited list of Contact properties to include in the response. (Available fields are: addresses,anniversary_date,birth_date,company,contact_type,create_time, custom_fields,email_addresses,family_name,fax_numbers,given_name,id,job_title,leadsource_id,… */
		fields?: Array<
			| 'addresses'
			| 'anniversary_date'
			| 'birth_date'
			| 'company'
			| 'contact_type'
			| 'create_time'
			| 'custom_fields'
			| 'email_addresses'
			| 'family_name'
			| 'fax_numbers'
			| 'given_name'
			| 'id'
			| 'job_title'
			| 'leadsource_id'
			| 'links'
			| 'middle_name'
			| 'notes'
			| 'origin'
			| 'owner_id'
			| 'phone_numbers'
			| 'preferred_locale'
			| 'preferred_name'
			| 'prefix'
			| 'referral_code'
			| 'score_value'
			| 'social_accounts'
			| 'source_type'
			| 'spouse_name'
			| 'suffix'
			| 'tag_ids'
			| 'time_zone'
			| 'update_time'
			| 'utm_parameters'
			| 'website'
			| 'account_id'
			| 'assistant_name'
			| 'assistant_phone'
			| 'billing_information'
			| 'created_by'
			| 'groups'
			| 'last_updated_by'
		>;
		/** Primary contact ID to merge into */
		contact_id: string;
		/** Duplicate contact ID to merge from */
		duplicate_contact_id: string;
	};
	'contacts.unlink': {
		/** First contact ID to link */
		contact1_id?: string;
		/** Link type ID */
		link_type_id?: string;
		/** Second contact ID to link */
		contact2_id?: string;
	};
	'contacts.update': {
		contact_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'addresses'
			| 'anniversary_date'
			| 'birth_date'
			| 'company'
			| 'contact_type'
			| 'create_time'
			| 'custom_fields'
			| 'email_addresses'
			| 'family_name'
			| 'fax_numbers'
			| 'given_name'
			| 'id'
			| 'job_title'
			| 'leadsource_id'
			| 'links'
			| 'middle_name'
			| 'notes'
			| 'origin'
			| 'owner_id'
			| 'phone_numbers'
			| 'preferred_locale'
			| 'preferred_name'
			| 'prefix'
			| 'referral_code'
			| 'score_value'
			| 'social_accounts'
			| 'source_type'
			| 'spouse_name'
			| 'suffix'
			| 'time_zone'
			| 'update_time'
			| 'utm_parameters'
			| 'website'
			| 'account_id'
			| 'assistant_name'
			| 'assistant_phone'
			| 'billing_information'
			| 'created_by'
			| 'groups'
			| 'last_updated_by'
		>;
		/** Comma-delimited list of Contact properties to include in the response. (Available fields are: addresses,anniversary_date,birth_date,company,contact_type,create_time, custom_fields,email_addresses,family_name,fax_numbers,given_name,id,job_title,leadsource_id,… */
		fields?: Array<
			| 'addresses'
			| 'anniversary_date'
			| 'birth_date'
			| 'company'
			| 'contact_type'
			| 'create_time'
			| 'custom_fields'
			| 'email_addresses'
			| 'family_name'
			| 'fax_numbers'
			| 'given_name'
			| 'id'
			| 'job_title'
			| 'leadsource_id'
			| 'links'
			| 'middle_name'
			| 'notes'
			| 'origin'
			| 'owner_id'
			| 'phone_numbers'
			| 'preferred_locale'
			| 'preferred_name'
			| 'prefix'
			| 'referral_code'
			| 'score_value'
			| 'social_accounts'
			| 'source_type'
			| 'spouse_name'
			| 'suffix'
			| 'tag_ids'
			| 'time_zone'
			| 'update_time'
			| 'utm_parameters'
			| 'website'
			| 'account_id'
			| 'assistant_name'
			| 'assistant_phone'
			| 'billing_information'
			| 'created_by'
			| 'groups'
			| 'last_updated_by'
		>;
		/** Any item not listed here will be removed if it already exists. If an empty array is specified, all existing values will be removed. */
		addresses?: Array<KeapAddressInput>;
		company?: KeapBasicCompanyInput;
		origin?: KeapOriginRequestInput;
		/** Name prefix */
		prefix?: string;
		/** Name suffix */
		suffix?: string;
		/** Personal website URL */
		website?: string;
		/** The anniversary date */
		anniversary_date?: string;
		/** The birth date */
		birth_date?: string;
		/** Type of contact */
		contact_type?: string;
		/** Any item not listed here will be removed if it already exists. If an empty array is specified, all existing values will be removed. */
		custom_fields?: Array<KeapCustomFieldValueInput>;
		/** Any item not listed here will be removed if it already exists. If an empty array is specified, all existing values will be removed. */
		email_addresses?: Array<KeapEmailAddressRequestInput>;
		/** Last name / surname */
		family_name?: string;
		/** Any item not listed here will be removed if it already exists. If an empty array is specified, all existing values will be removed. */
		fax_numbers?: Array<KeapFaxNumberInput>;
		/** First name */
		given_name?: string;
		/** Job title */
		job_title?: string;
		/** Lead source identifier */
		leadsource_id?: string;
		/** Middle name */
		middle_name?: string;
		/** ID of the user who owns this contact */
		owner_id?: string;
		/** Any item not listed here will be removed if it already exists. If an empty array is specified, all existing values will be removed. */
		phone_numbers?: Array<KeapPhoneNumberInput>;
		/** Preferred locale */
		preferred_locale?: string;
		/** Preferred name or nickname */
		preferred_name?: string;
		/** Referral code */
		referral_code?: string;
		/** Any item not listed here will be removed if it already exists. If an empty array is specified, all existing values will be removed. */
		social_accounts?: Array<KeapSocialAccountInput>;
		source_type?:
			| 'SOURCE_TYPE_UNSPECIFIED'
			| 'API'
			| 'APPOINTMENT'
			| 'FORM_API_HOSTED'
			| 'FORM_API_INTERNAL'
			| 'IMPORT'
			| 'INTERNAL_FORM'
			| 'LANDING_PAGE'
			| 'MANUAL'
			| 'OTHER'
			| 'UNKNOWN'
			| 'WEBFORM';
		/** Spouse's name */
		spouse_name?: string;
		/** Contact's timezone */
		time_zone?: string;
		utm_parameters?: KeapCreateContactUtmPropertiesRequestInput;
		/** Assistant's name */
		assistant_name?: string;
		/** Assistant's phone number */
		assistant_phone?: string;
		/** Billing information */
		billing_information?: string;
	};
	'contacts.updateCustomFieldGroup': {
		group_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'tab_id' | 'order'>;
		name?: string;
		order?: number;
		tab_id?: string;
	};
	'contacts.updateCustomFieldTab': {
		tab_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'order'>;
		name?: string;
		order?: number;
	};
	'contacts.updateLinkType': {
		/** Contact Link type identifier */
		link_type_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'max_links'>;
		/** Link type name */
		name?: string;
		/** Maximum number of links allowed (must be > 0) */
		max_links?: number;
	};
	'contacts.updateNote': {
		contact_id: string;
		note_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'contact_id'
			| 'title'
			| 'text'
			| 'type'
			| 'user_id'
			| 'is_pinned'
			| 'custom_fields'
		>;
		/** Comma-delimited list of optional Note properties to include in the response. Allowed values: custom_fields */
		fields?: Array<'custom_fields'>;
		/** A value for either `title` or `type` is required. */
		title?: string;
		/** Note content */
		text?: string;
		/** A value for either `title` or `type` is required. The value may be one of `Appointment`, `Call`, `Email`, `Fax`, `Letter` or `Other` in Keap Max/Pro, or an admin-configured value in Classic. */
		type?: string;
		/** ID of user creating the note */
		user_id: string;
		/** Whether to pin this note */
		is_pinned?: boolean;
		/** Custom field values for the note. An empty array resets all custom fields to their defaults. */
		custom_fields?: Array<KeapCustomFieldValueObjectInput>;
	};
	'contacts.upsert': {
		addresses?: Array<{
			line1?: string;
			line2?: string;
			locality?: string;
			region?: string;
			field: 'BILLING' | 'SHIPPING' | 'OTHER';
			/** Field used to store postal codes containing a combination of letters and numbers ex. 'EC1A', 'S1 2HE', '75000' */
			postal_code?: string;
			/** Mainly used in the United States, this is typically numeric. ex. '85001', '90002' Note: this is to be used instead of 'postal_code', not in addition to. */
			zip_code?: string;
			/** Last four of a full zip code ex. '8244', '4320'. This field is supplemental to the zip_code field, otherwise will be ignored. */
			zip_four?: string;
			country_code?: string;
		}>;
		birthday?: string;
		prefix?: string;
		suffix?: string;
		website?: string;
		anniversary?: string;
		email_addresses?: Array<{
			email?: string;
			field: 'EMAIL1' | 'EMAIL2' | 'EMAIL3';
		}>;
		phone_numbers?: Array<{
			number?: string;
			extension?: string;
			field: 'PHONE1' | 'PHONE2' | 'PHONE3' | 'PHONE4' | 'PHONE5';
			type?: string;
			number_e164?: string;
		}>;
		fax_numbers?: Array<{
			number?: string;
			field: 'FAX1' | 'FAX2';
			type?: string;
		}>;
		social_accounts?: Array<{
			name?: string;
			type?:
				| 'Facebook'
				| 'Twitter'
				| 'LinkedIn'
				| 'Instagram'
				| 'Snapchat'
				| 'YouTube'
				| 'Pinterest';
		}>;
		contact_type?: string;
		lead_source_id?: number;
		given_name?: string;
		family_name?: string;
		middle_name?: string;
		preferred_name?: string;
		time_zone?: string;
		owner_id?: number;
		job_title?: string;
		preferred_locale?: string;
		source_type?:
			| 'APPOINTMENT'
			| 'FORMAPIHOSTED'
			| 'FORMAPIINTERNAL'
			| 'WEBFORM'
			| 'INTERNALFORM'
			| 'LANDINGPAGE'
			| 'IMPORT'
			| 'MANUAL'
			| 'API'
			| 'OTHER'
			| 'UNKNOWN';
		custom_fields?: Array<{
			id?: number;
			/** Free-form value. */
			content?: KeapJsonValue;
		}>;
		spouse_name?: string;
		company?: {
			id?: number;
		};
		origin?: {
			ip_address: string;
		};
		opt_in_reason?: string;
		/** How Keap finds an existing contact to update: `Email` matches the email address, `EmailAndName` the email address and name. Without a match a new contact is created. */
		duplicate_option?: 'Email' | 'EmailAndName';
	};
	'dateExpressions.query': {
		time_zone?: string | null;
		query?: string | null;
	};
	'dealCustomFields.create': {
		/** The name of the custom field. This field is required. */
		name: string;
		/** The type of the custom field. This field is optional. */
		type?: {
			/** The base primitive type of the custom field. This field is required. */
			primitive_type:
				| 'ARRAY'
				| 'BOOLEAN'
				| 'CURRENCY'
				| 'DATE'
				| 'FLEXI_DATE'
				| 'DATETIME'
				| 'DAY_OF_WEEK'
				| 'DECIMAL'
				| 'DURATION'
				| 'EMAIL'
				| 'INTEGER'
				| 'LONG_TEXT'
				| 'MONTH'
				| 'NAME'
				| 'NUMBER'
				| 'OBJECT'
				| 'PERCENT'
				| 'PHONE'
				| 'REF'
				| 'SEMVER'
				| 'TEXT'
				| 'TIME'
				| 'URL'
				| 'YEAR';
			/** The discriminator for the model property type. This field is required. */
			discriminator: 'SIMPLE' | 'REF' | 'ARRAY';
			/** The array property type of the custom field. This field is optional. */
			array?: {
				/** The type of the list contained in the array property. This field is required. */
				list_type: KeapJsonValue;
			} | null;
			/** The reference property type of the custom field. This field is optional. */
			ref?: {
				/** The reference type for the custom field. This field is required. */
				reference_type: {
					/** The category of the custom field reference type. */
					category?: string | null;
					/** The name of the custom field reference type. */
					name?: string | null;
				};
				/** The list of fields for the reference custom field. */
				fields?: Array<string> | null;
			} | null;
		} | null;
		/** The label of the custom field. This field is optional. */
		label?: string | null;
		/** The description of the custom field. This field is optional. */
		description?: string | null;
		/** The default value of the custom field. */
		example_value?: Record<string, KeapJsonValue> | null;
		/** The helper text for the custom field. This field is optional and is serialized to JSON as "helper_text". */
		helper_text?: string | null;
		/** The default value of the custom field. This field is optional. */
		default_value?: Record<string, KeapJsonValue> | null;
		/** The display options for the custom field. This field is optional. */
		display_options?: {
			/** The type of display options. This field is required. */
			type: 'ARRAY' | 'BOOLEAN' | 'DATE_TIME' | 'DEFAULT' | 'DURATION' | 'REF';
			/** Indicates whether the custom field is hidden. */
			hidden: boolean;
			/** The display options for array type custom fields. This field is optional. */
			array_display_options?: {
				/** Indicates if the array is sortable. */
				sortable: boolean;
				/** Display options for the items in the array. This field is required. */
				item_options: KeapJsonValue;
			};
			/** The display options for reference type custom fields. This field is optional. */
			reference_type_display_options?: {
				/** Indicates whether the reference custom field is hidden. */
				hidden?: boolean | null;
				/** The card display options for the reference custom field. This field is optional. */
				card_options?: {
					/** The properties of the card custom field. */
					card_properties?: Array<{
						/** The name of the property. */
						property_name?: string | null;
						/** The display styles associated with the property. */
						styles?: Array<
							| 'QUOTE'
							| 'BOLD'
							| 'ALIGN_END'
							| 'ITALIC'
							| 'LARGE'
							| 'MEDIUM'
							| 'SMALL'
							| 'XS'
							| 'CENTER'
							| 'HYPHENATED'
							| 'LABELED'
						> | null;
					}> | null;
				} | null;
				/** The title property for the reference custom field. */
				title_property?: string | null;
				/** The description property for the reference custom field. */
				description_property?: string | null;
				/** The display type for the reference custom field. This field is optional. */
				reference_display_type?: 'CARD' | 'DROPDOWN' | null;
				/** The empty state content for the reference custom field. This field is optional. */
				empty_state?: {
					/** The list of titles for the empty state. */
					title: Array<string>;
					/** The list of descriptions for the empty state. */
					description: Array<string>;
				} | null;
				/** The component name for the reference custom field. */
				component_name?: string | null;
			};
			/** The display options for date and time type custom fields. This field is optional. */
			date_time_display_options?: {
				/** Indicates whether past dates are allowed. */
				allow_past_dates?: boolean | null;
				/** Indicates whether future dates are allowed. */
				allow_future_dates?: boolean | null;
			};
			/** The display options for boolean type custom fields. This field is optional. */
			boolean_display_options?: {
				/** The display type for the boolean custom field. This field is required. */
				display_type: 'RADIO' | 'CHECKBOX' | 'TOGGLE' | 'TOGGLE_BUTTON';
			};
			/** The display options for duration type custom fields. This field is optional. */
			duration?: {
				/** The list of duration units for the custom field. This field is optional. */
				duration_units?: Array<
					'MINUTES' | 'HOURS' | 'DAYS' | 'MONTHS' | 'YEARS'
				>;
			};
		} | null;
		/** The options for the custom field. This field is optional. */
		options?: {
			/** The default option ID for the custom field. */
			default_option_id?: string | null;
			/** The display type of the custom field options. This field is required. */
			display_type: 'DROPDOWN' | 'RADIO' | 'CHECKBOX';
			/** The source of the custom field options. This field is optional. */
			option_source?: {
				/** The category of the custom field reference type. */
				category?: string | null;
				/** The name of the custom field reference type. */
				name?: string | null;
			} | null;
			/** The list of custom field option groups. */
			groups: Array<{
				/** The header of the custom field option group. */
				header?: string | null;
				/** The list of custom field options in the group. */
				options: Array<{
					/** The identifier of the custom field option. */
					id: string;
					/** The title of the custom field option. */
					title: string;
					/** The subtitle of the custom field option. */
					subtitle: string;
					/** The sort order of the custom field option. */
					sort_order: number;
				}>;
				/** The sort order of the custom field option group. */
				sort_order: number;
			}>;
		} | null;
		/** The list of validators for the custom field. This field is optional and must be a list of valid PipelineCustomFieldPropertyValidator. */
		validators?: Array<{
			/** The size validator for the custom field. This field is required. */
			size: {
				/** The type of size validation for the custom field. This field is required. */
				size_type: 'MIN' | 'MAX';
				/** The size value for the custom field. */
				size: number;
			};
			/** Indicates whether the custom field is required. */
			required: boolean;
		}> | null;
	};
	'dealCustomFields.delete': {
		/** the identifier of the custom field to delete */
		id: string;
	};
	'dealCustomFields.list': {
		/** Search filter to apply to results */
		filter?: string | null;
		/** Page token */
		page_token?: string | null;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string | null;
		/** Total number of items to return per page */
		page_size?: number | null;
	};
	'dealCustomFields.update': {
		/** the identifier of the custom field to update */
		id: string;
		/** The label of the custom field. */
		label?: string | null;
		/** The description of the custom field. */
		description?: string | null;
		/** The hint for the custom field. */
		hint?: string | null;
		/** The helper text for the custom field. */
		helper_text?: string | null;
		/** The default value of the custom field. */
		default_value?: Record<string, KeapJsonValue> | null;
		/** The display options for the custom field. */
		display_options?: {
			/** The type of display options. This field is required. */
			type: 'ARRAY' | 'BOOLEAN' | 'DATE_TIME' | 'DEFAULT' | 'DURATION' | 'REF';
			/** Indicates whether the custom field is hidden. */
			hidden: boolean;
			/** The display options for array type custom fields. This field is optional. */
			array_display_options?: {
				/** Indicates if the array is sortable. */
				sortable: boolean;
				/** Display options for the items in the array. This field is required. */
				item_options: KeapJsonValue;
			};
			/** The display options for reference type custom fields. This field is optional. */
			reference_type_display_options?: {
				/** Indicates whether the reference custom field is hidden. */
				hidden?: boolean | null;
				/** The card display options for the reference custom field. This field is optional. */
				card_options?: {
					/** The properties of the card custom field. */
					card_properties?: Array<{
						/** The name of the property. */
						property_name?: string | null;
						/** The display styles associated with the property. */
						styles?: Array<
							| 'QUOTE'
							| 'BOLD'
							| 'ALIGN_END'
							| 'ITALIC'
							| 'LARGE'
							| 'MEDIUM'
							| 'SMALL'
							| 'XS'
							| 'CENTER'
							| 'HYPHENATED'
							| 'LABELED'
						> | null;
					}> | null;
				} | null;
				/** The title property for the reference custom field. */
				title_property?: string | null;
				/** The description property for the reference custom field. */
				description_property?: string | null;
				/** The display type for the reference custom field. This field is optional. */
				reference_display_type?: 'CARD' | 'DROPDOWN' | null;
				/** The empty state content for the reference custom field. This field is optional. */
				empty_state?: {
					/** The list of titles for the empty state. */
					title: Array<string>;
					/** The list of descriptions for the empty state. */
					description: Array<string>;
				} | null;
				/** The component name for the reference custom field. */
				component_name?: string | null;
			};
			/** The display options for date and time type custom fields. This field is optional. */
			date_time_display_options?: {
				/** Indicates whether past dates are allowed. */
				allow_past_dates?: boolean | null;
				/** Indicates whether future dates are allowed. */
				allow_future_dates?: boolean | null;
			};
			/** The display options for boolean type custom fields. This field is optional. */
			boolean_display_options?: {
				/** The display type for the boolean custom field. This field is required. */
				display_type: 'RADIO' | 'CHECKBOX' | 'TOGGLE' | 'TOGGLE_BUTTON';
			};
			/** The display options for duration type custom fields. This field is optional. */
			duration?: {
				/** The list of duration units for the custom field. This field is optional. */
				duration_units?: Array<
					'MINUTES' | 'HOURS' | 'DAYS' | 'MONTHS' | 'YEARS'
				>;
			};
		} | null;
		/** The options for the custom field. */
		options?: {
			/** The default option ID for the custom field. */
			default_option_id?: string | null;
			/** The display type of the custom field options. This field is required. */
			display_type: 'DROPDOWN' | 'RADIO' | 'CHECKBOX';
			/** The source of the custom field options. This field is optional. */
			option_source?: {
				/** The category of the custom field reference type. */
				category?: string | null;
				/** The name of the custom field reference type. */
				name?: string | null;
			} | null;
			/** The list of custom field option groups. */
			groups: Array<{
				/** The header of the custom field option group. */
				header?: string | null;
				/** The list of custom field options in the group. */
				options: Array<{
					/** The identifier of the custom field option. */
					id: string;
					/** The title of the custom field option. */
					title: string;
					/** The subtitle of the custom field option. */
					subtitle: string;
					/** The sort order of the custom field option. */
					sort_order: number;
				}>;
				/** The sort order of the custom field option group. */
				sort_order: number;
			}>;
		} | null;
		/** The validators for the custom field. */
		validators?: Array<{
			/** The size validator for the custom field. This field is required. */
			size: {
				/** The type of size validation for the custom field. This field is required. */
				size_type: 'MIN' | 'MAX';
				/** The size value for the custom field. */
				size: number;
			};
			/** Indicates whether the custom field is required. */
			required: boolean;
		}> | null;
		/** Indicates whether the custom field is deleted. */
		deleted?: boolean | null;
	};
	'deals.bulkCreate': {
		/** The list of requests to create deals. This field is required. */
		create_deal_requests: Array<{
			/** The name of the deal. This field is required and must have at least one character. */
			name: string;
			/** The monetary value of the deal. This field is required and must be valid. */
			value: {
				/** The amount of money. This field is required. */
				amount: number;
				/** The currency of the money. This field is required. */
				currency: string;
			};
			/** The list of contacts associated with the deal. This field is required. */
			contacts: Array<{
				/** Unique identifier for the model. */
				id?: string;
				/** Indicates if this contact is the primary contact. This field is required. */
				primary_contact: boolean;
			}>;
			/** The id of the stage tied to the deal. This field is required and must be valid. */
			stage_id: string;
			/** The list of owners of the deal. This field is required. */
			owners: Array<{
				/** Unique identifier for the model. */
				id?: string;
			}>;
			/** The ID of the owner of the deal. This field is optional. */
			owner_id?: string | null;
			/** The list of task IDs associated with the deal. This field is required. */
			task_ids: Array<string>;
			/** The status of the deal. This field is required. */
			status: string;
			/** The estimated close time of the deal. This field is optional. */
			estimated_close_time?: string | null;
			external_system_id: string;
			/** The custom fields associated with the deal. This field is optional. */
			custom_fields?: Record<string, KeapJsonValue> | null;
		}>;
	};
	'deals.bulkCreateNotes': {
		/** List of requests to create deal notes. Each request must not be null and must contain valid data. */
		create_note_requests: Array<{
			/** The body of the note. Must not be blank and must be between 1 and 5000 characters. */
			body: string;
			/** The creator of the note. Must not be blank and must be between 1 and 255 characters. */
			created_by: string;
			/** The ID of the deal to which the note is associated. Must not be blank. */
			deal_id: string;
		}>;
	};
	'deals.bulkDelete': {
		/** each ID of each deal to delete */
		id: Array<string>;
	};
	'deals.count': {
		/** Search filter to apply to results */
		filter?: string | null;
		/** Total number of items to return per page */
		page_size?: number | null;
		/** Page token */
		page_token?: string | null;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string | null;
		/** the deal IDs to list */
		id: string;
	};
	'deals.create': {
		/** The name of the deal. This field is required and must have at least one character. */
		name: string;
		/** The monetary value of the deal. This field is required and must be valid. */
		value: {
			/** The amount of money. This field is required. */
			amount: number;
			/** The currency of the money. This field is required. */
			currency: string;
		};
		/** The list of contacts associated with the deal. This field is required. */
		contacts: Array<{
			/** Unique identifier for the model. */
			id?: string;
			/** Indicates if this contact is the primary contact. This field is required. */
			primary_contact: boolean;
		}>;
		/** The ID of the stage tied to the deal. This field is required and must be valid. */
		stage_id: string;
		/** The list of owners of the deal. This field is required. */
		owners: Array<{
			/** Unique identifier for the model. */
			id?: string;
		}>;
		/** The ID of the owner of the deal. This field is optional. */
		owner_id?: string | null;
		/** The list of task IDs associated with the deal. This field is required. */
		task_ids: Array<string>;
		/** The status of the deal. This field is required. */
		status: string;
		/** The estimated close time of the deal. This field is optional. */
		estimated_close_time?: string | null;
		/** The custom fields associated with the deal. This field is optional. */
		custom_fields?: Record<string, KeapJsonValue> | null;
	};
	'deals.createNote': {
		/** the deal ID to associate the new note with */
		id: string;
		/** The body of the note. Must not be blank and must be between 1 and 5000 characters. */
		body: string;
		/** The creator of the note. Must not be blank and must be between 1 and 255 characters. */
		created_by: string;
	};
	'deals.delete': {
		/** the entity identifier */
		id: string;
	};
	'deals.deleteNote': {
		/** the ID of the note to delete */
		note_id: string;
	};
	'deals.get': {
		/** the entity identifier */
		id: string;
	};
	'deals.getNote': {
		/** the ID of the note to retrieve */
		note_id: string;
	};
	'deals.list': {
		/** Search filter to apply to results */
		filter?: string | null;
		/** Page token */
		page_token?: string | null;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string | null;
		/** Total number of items to return per page */
		page_size?: number | null;
	};
	'deals.listByIds': {
		/** the deal IDs to list */
		id: Array<string>;
	};
	'deals.listForContact': {
		/** Search filter to apply to results */
		filter?: string | null;
		/** Total number of items to return per page */
		page_size?: number | null;
		/** Page token */
		page_token?: string | null;
		/** the contact ID to list deals for */
		contact_id: string;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string | null;
	};
	'deals.listNotes': {
		/** the deal ID to list notes for */
		id: string;
		/** Search filter to apply to results */
		filter?: string | null;
		/** Total number of items to return per page */
		page_size?: number | null;
		/** Page token */
		page_token?: string | null;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string | null;
	};
	'deals.move': {
		/** the ID of the deal to move */
		id: string;
		/** The id of the stage to move the deal to. */
		stage_id: string;
	};
	'deals.moveForContacts': {
		/** List of IDs of the contacts whose active deals need to be moved. */
		contact_ids: Array<string>;
		/** The ID of the stage from which the deals should be moved. */
		from_stage: string;
		/** The ID of the stage to which the deals should be moved. */
		to_stage: string;
	};
	'deals.update': {
		/** the entity identifier */
		id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<string>;
		name?: string;
		amount?: number;
		currency_code?: string;
		contacts?: Array<{
			/** Unique identifier for the model. */
			id?: string;
			/** Indicates if this contact is the primary contact. This field is required. */
			primary_contact: boolean;
		}>;
		stage_id: string;
		owners?: Array<{
			/** Unique identifier for the model. */
			id?: string;
		}>;
		owner_id?: string;
		task_ids?: Array<string>;
		previous_deal_id?: string;
		next_deal_id?: string;
		status: string;
		estimated_close_date?: string;
		closed_date?: string;
		custom_fields?: Record<string, KeapJsonValue>;
	};
	'deals.updateNote': {
		/** the ID of the note to update */
		note_id: string;
		/** The body of the note. Must not be blank and must be between 1 and 5000 characters. */
		body: string;
	};
	'deals.validateCustomFields': {
		/** the ID of the deal to move */
		id: string;
		custom_fields: Record<string, KeapJsonValue>;
	};
	'discounts.createCategory': {
		/** Name of the discount */
		name: string;
		/** Description of the discount */
		description?: string;
		/** List of criteria that must be met for this discount to apply */
		criteria?: Array<KeapCategoryDiscountCriteriaRequestInput>;
		/** Whether to apply this discount to commission calculations */
		apply_to_commissions: boolean;
		/** Percentage discount to apply. Must be greater than or equal to 0. */
		discount_percent: number;
		/** List of product category IDs this discount applies to */
		product_category_ids: Array<string>;
	};
	'discounts.createCategoryCriteria': {
		discount_id: string;
		/** Type of criteria: DATE_RANGE or PROMO_CODE */
		type?: 'DATE_RANGE' | 'PROMO_CODE';
		/** Promotional code for PROMO_CODE criteria */
		code?: string;
		/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
		range_start_time?: string;
		/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
		range_end_time?: string;
	};
	'discounts.createFreeTrial': {
		/** Name of the discount */
		name: string;
		/** Description of the discount */
		description?: string;
		/** List of criteria that must be met for this discount to apply */
		criteria?: Array<KeapCreateFreeTrialDiscountCriteriaInput>;
		/** Whether to hide the price during the trial period */
		hide_price?: boolean;
		/** ID of the subscription plan this trial applies to */
		subscription_plan_id: string;
		/** Number of free trial days. Must be a positive number. Defaults to 0. */
		free_trial_days?: number;
	};
	'discounts.createFreeTrialCriteria': {
		discount_id: string;
		/** Type of criteria: DATE_RANGE, PROMO_CODE, PRODUCT, SUBSCRIPTION_PLAN, or ORDER_TOTAL */
		type?:
			| 'DATE_RANGE'
			| 'PROMO_CODE'
			| 'PRODUCT'
			| 'SUBSCRIPTION_PLAN'
			| 'ORDER_TOTAL';
		/** Promotional code for PROMO_CODE criteria */
		code?: string;
		/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
		range_start_time?: string;
		/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
		range_end_time?: string;
		/** Product ID for PRODUCT criteria */
		product_id?: string;
		/** Minimum product quantity for PRODUCT criteria */
		product_quantity_min?: number;
		/** Maximum product quantity for PRODUCT criteria */
		product_quantity_max?: number;
		/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
		plan_id?: string;
		/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
		subscription_quantity?: number;
		/** Total amount threshold for ORDER_TOTAL criteria */
		total_amount?: number;
		/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
		operator?: 'LESS_THAN' | 'GREATER_THAN';
	};
	'discounts.createOrderTotal': {
		/** Name of the discount */
		name: string;
		/** Description of the discount */
		description?: string;
		/** List of criteria that must be met for this discount to apply */
		criteria?: Array<KeapCreateOrderTotalDiscountCriteriaInput>;
		/** Whether to apply this discount to commission calculations */
		apply_to_commissions?: boolean;
		/** Type of discount: AMOUNT (fixed amount) or PERCENT (percentage) */
		discount_type: 'AMOUNT' | 'PERCENT';
		/** Value of the discount (amount or percentage depending on discount_type) */
		discount_value: number;
		/** Strategy for applying discount: GROSS (before tax) or NET (after tax) */
		discount_strategy?: 'GROSS' | 'NET';
	};
	'discounts.createOrderTotalCriteria': {
		discount_id: string;
		/** Type of criteria: DATE_RANGE, PROMO_CODE, PRODUCT, SUBSCRIPTION_PLAN, or ORDER_TOTAL */
		type?:
			| 'DATE_RANGE'
			| 'PROMO_CODE'
			| 'PRODUCT'
			| 'SUBSCRIPTION_PLAN'
			| 'ORDER_TOTAL';
		/** Promotional code for PROMO_CODE criteria */
		code?: string;
		/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
		range_start_time?: string;
		/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
		range_end_time?: string;
		/** Product ID for PRODUCT criteria */
		product_id?: string;
		/** Minimum product quantity for PRODUCT criteria */
		product_quantity_min?: number;
		/** Maximum product quantity for PRODUCT criteria */
		product_quantity_max?: number;
		/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
		plan_id?: string;
		/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
		subscription_quantity?: number;
		/** Total amount threshold for ORDER_TOTAL criteria */
		total_amount?: number;
		/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
		operator?: 'LESS_THAN' | 'GREATER_THAN';
	};
	'discounts.createProduct': {
		/** Name of the discount */
		name: string;
		/** Description of the discount */
		description?: string;
		/** List of criteria that must be met for this discount to apply */
		criteria?: Array<KeapCreateProductDiscountCriteriaInput>;
		/** Whether to apply this discount to commission calculations */
		apply_to_commissions?: boolean;
		/** ID of the product this discount applies to */
		product_id: string;
		/** Type of discount: AMOUNT (fixed amount) or PERCENT (percentage) */
		discount_type: 'AMOUNT' | 'PERCENT';
		/** Value of the discount (amount or percentage depending on discount_type) */
		discount_value: number;
	};
	'discounts.createProductCriteria': {
		discount_id: string;
		/** Type of criteria: DATE_RANGE, PROMO_CODE, PRODUCT, SUBSCRIPTION_PLAN, or ORDER_TOTAL */
		type?:
			| 'DATE_RANGE'
			| 'PROMO_CODE'
			| 'PRODUCT'
			| 'SUBSCRIPTION_PLAN'
			| 'ORDER_TOTAL';
		/** Promotional code for PROMO_CODE criteria */
		code?: string;
		/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
		range_start_time?: string;
		/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
		range_end_time?: string;
		/** Product ID for PRODUCT criteria */
		product_id?: string;
		/** Minimum product quantity for PRODUCT criteria */
		product_quantity_min?: number;
		/** Maximum product quantity for PRODUCT criteria */
		product_quantity_max?: number;
		/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
		plan_id?: string;
		/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
		subscription_quantity?: number;
		/** Total amount threshold for ORDER_TOTAL criteria */
		total_amount?: number;
		/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
		operator?: 'LESS_THAN' | 'GREATER_THAN';
	};
	'discounts.createShipping': {
		/** Name of the discount */
		name: string;
		/** Description of the discount */
		description?: string;
		/** List of criteria that must be met for this discount to apply */
		criteria?: Array<KeapCreateShippingDiscountCriteriaInput>;
		/** Type of discount: AMOUNT (fixed amount) or PERCENT (percentage) */
		discount_type: 'AMOUNT' | 'PERCENT';
		/** Value of the discount (amount or percentage depending on discount_type) */
		discount_value: number;
	};
	'discounts.createShippingCriteria': {
		discount_id: string;
		/** Type of criteria: DATE_RANGE, PROMO_CODE, PRODUCT, SUBSCRIPTION_PLAN, or ORDER_TOTAL */
		type?:
			| 'DATE_RANGE'
			| 'PROMO_CODE'
			| 'PRODUCT'
			| 'SUBSCRIPTION_PLAN'
			| 'ORDER_TOTAL';
		/** Promotional code for PROMO_CODE criteria */
		code?: string;
		/** Start date/time for DATE_RANGE criteria (ISO-8601 format) */
		range_start_time?: string;
		/** End date/time for DATE_RANGE criteria (ISO-8601 format) */
		range_end_time?: string;
		/** Product ID for PRODUCT criteria */
		product_id?: string;
		/** Minimum product quantity for PRODUCT criteria */
		product_quantity_min?: number;
		/** Maximum product quantity for PRODUCT criteria */
		product_quantity_max?: number;
		/** Subscription plan ID for SUBSCRIPTION_PLAN criteria */
		plan_id?: string;
		/** Subscription quantity for SUBSCRIPTION_PLAN criteria */
		subscription_quantity?: number;
		/** Total amount threshold for ORDER_TOTAL criteria */
		total_amount?: number;
		/** Comparison operator for ORDER_TOTAL criteria: LESS_THAN or GREATER_THAN */
		operator?: 'LESS_THAN' | 'GREATER_THAN';
	};
	'discounts.deleteCategory': {
		discount_id: string;
	};
	'discounts.deleteCategoryCriteria': {
		discount_id: string;
		criteria_id: string;
	};
	'discounts.deleteFreeTrial': {
		discount_id: string;
	};
	'discounts.deleteFreeTrialCriteria': {
		discount_id: string;
		criteria_id: string;
	};
	'discounts.deleteOrderTotal': {
		discount_id: string;
	};
	'discounts.deleteOrderTotalCriteria': {
		discount_id: string;
		criteria_id: string;
	};
	'discounts.deleteProduct': {
		discount_id: string;
	};
	'discounts.deleteProductCriteria': {
		discount_id: string;
		criteria_id: string;
	};
	'discounts.deleteShipping': {
		discount_id: string;
	};
	'discounts.deleteShippingCriteria': {
		discount_id: string;
		criteria_id: string;
	};
	'discounts.getCategory': {
		discount_id: string;
	};
	'discounts.getFreeTrial': {
		discount_id: string;
	};
	'discounts.getOrderTotal': {
		discount_id: string;
	};
	'discounts.getProduct': {
		discount_id: string;
	};
	'discounts.getShipping': {
		discount_id: string;
	};
	'discounts.listCategories': {
		/** Filter to apply, the allowed field is: - (String) `id` - Allowable operators: "==","<=", "<", ">=", ">", "!=" - (List[String]) `ids` - (String) `name` - Wildcard matching allowed - (String) `description` - Wildcard matching allowed - (String) `product_category_id` You will need to apply the `==`… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `name` One of the following directions: - `asc` - `desc` */
		order_by?: 'id' | 'id asc' | 'id desc' | 'name' | 'name asc' | 'name desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'discounts.listFreeTrials': {
		/** Filter to apply, allowed fields are: - (Integer) `free_trial_days` - (Boolean) `hide_price` - (String) `subscription_plan_id` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For the filters listed above,… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `free_trial_days` - `hide_price` - `id` - `name` - `subscription_plan_id` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'free_trial_days'
			| 'free_trial_days asc'
			| 'free_trial_days desc'
			| 'hide_price'
			| 'hide_price asc'
			| 'hide_price desc'
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'subscription_plan_id'
			| 'subscription_plan_id asc'
			| 'subscription_plan_id desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'discounts.listOrderTotals': {
		/** Filter to apply, allowed fields are: - (Boolean) `apply_to_commissions` - (DiscountStrategy) `discount_strategy`: GROSS or NET - (DiscountType) `discount_type`: AMOUNT or PERCENT - (Double) `discount_value` You will need to apply the `==` operator to check the equality of one of the filters with… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `apply_to_commissions` - `discount_strategy` - `discount_type` - `discount_value` - `id` - `name` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'apply_to_commissions'
			| 'apply_to_commissions asc'
			| 'apply_to_commissions desc'
			| 'discount_strategy'
			| 'discount_strategy asc'
			| 'discount_strategy desc'
			| 'discount_type'
			| 'discount_type asc'
			| 'discount_type desc'
			| 'discount_value'
			| 'discount_value asc'
			| 'discount_value desc'
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'name'
			| 'name asc'
			| 'name desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'discounts.listProducts': {
		/** Filter to apply, allowed fields are: - (Boolean) `apply_to_commissions` - (DiscountType) `discount_type`: AMOUNT or PERCENT - (Double) `discount_value` - (String) `product_id` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `apply_to_commissions` - `discount_type` - `discount_value` - `id` - `name` - `product_id` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'apply_to_commissions'
			| 'apply_to_commissions asc'
			| 'apply_to_commissions desc'
			| 'discount_type'
			| 'discount_type asc'
			| 'discount_type desc'
			| 'discount_value'
			| 'discount_value asc'
			| 'discount_value desc'
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'product_id'
			| 'product_id asc'
			| 'product_id desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'discounts.listShipping': {
		/** Filter to apply, allowed fields are: - (DiscountType) `discount_type`: AMOUNT or PERCENT - (Double) `discount_value` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For the filters listed above, here are… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `discount_type` - `discount_value` - `id` - `name` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'discount_type'
			| 'discount_type asc'
			| 'discount_type desc'
			| 'discount_value'
			| 'discount_value asc'
			| 'discount_value desc'
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'name'
			| 'name asc'
			| 'name desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'discounts.updateCategory': {
		discount_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'name'
			| 'description'
			| 'discount_percent'
			| 'apply_to_commissions'
			| 'criteria'
			| 'product_category_ids'
		>;
		/** Name of the discount */
		name?: string;
		/** Description of the discount */
		description?: string;
		/** List of criteria that must be met for this discount to apply */
		criteria?: Array<KeapCategoryDiscountCriteriaRequestInput>;
		/** Whether to apply this discount to commission calculations */
		apply_to_commissions?: boolean;
		/** Percentage discount to apply. Must be greater than or equal to 0. */
		discount_percent?: number;
		/** List of product category IDs this discount applies to */
		product_category_ids?: Array<string>;
	};
	'discounts.updateFreeTrial': {
		discount_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'name'
			| 'description'
			| 'free_trial_days'
			| 'hide_price'
			| 'subscription_plan_id'
			| 'criteria'
		>;
		/** Name of the discount */
		name?: string;
		/** Description of the discount */
		description?: string;
		/** List of criteria that must be met for this discount to apply */
		criteria?: Array<KeapUpdateFreeTrialDiscountCriteriaInput>;
		/** Number of free trial days */
		free_trial_days?: number;
		/** Whether to hide the price during the trial period */
		hide_price?: boolean;
		/** ID of the subscription plan this trial applies to */
		subscription_plan_id?: string;
	};
	'discounts.updateOrderTotal': {
		discount_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'name'
			| 'description'
			| 'apply_to_commissions'
			| 'discount_type'
			| 'discount_value'
			| 'discount_strategy'
			| 'criteria'
		>;
		/** Name of the discount */
		name?: string;
		/** Description of the discount */
		description?: string;
		/** List of criteria that must be met for this discount to apply */
		criteria?: Array<KeapUpdateOrderTotalDiscountCriteriaInput>;
		/** Whether to apply this discount to commission calculations */
		apply_to_commissions?: boolean;
		/** Type of discount: AMOUNT (fixed amount) or PERCENT (percentage) */
		discount_type?: 'AMOUNT' | 'PERCENT';
		/** Value of the discount (amount or percentage depending on discount_type) */
		discount_value?: number;
		/** Strategy for applying discount: GROSS (before tax) or NET (after tax) */
		discount_strategy?: 'GROSS' | 'NET';
	};
	'discounts.updateProduct': {
		discount_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'name'
			| 'description'
			| 'apply_to_commissions'
			| 'discount_type'
			| 'discount_value'
			| 'product_id'
			| 'criteria'
		>;
		/** Name of the discount */
		name?: string;
		/** Description of the discount */
		description?: string;
		/** List of criteria that must be met for this discount to apply */
		criteria?: Array<KeapUpdateProductDiscountCriteriaInput>;
		/** Whether to apply this discount to commission calculations */
		apply_to_commissions?: boolean;
		/** ID of the product this discount applies to */
		product_id?: string;
		/** Type of discount: AMOUNT (fixed amount) or PERCENT (percentage) */
		discount_type?: 'AMOUNT' | 'PERCENT';
		/** Value of the discount (amount or percentage depending on discount_type) */
		discount_value?: number;
	};
	'discounts.updateShipping': {
		discount_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			'name' | 'description' | 'discount_type' | 'discount_value' | 'criteria'
		>;
		/** Name of the discount */
		name?: string;
		/** Description of the discount */
		description?: string;
		/** List of criteria that must be met for this discount to apply */
		criteria?: Array<KeapUpdateShippingDiscountCriteriaInput>;
		/** Type of discount: AMOUNT (fixed amount) or PERCENT (percentage) */
		discount_type?: 'AMOUNT' | 'PERCENT';
		/** Value of the discount (amount or percentage depending on discount_type) */
		discount_value?: number;
	};
	'emailAddresses.getStatus': {
		email: string;
	};
	'emailAddresses.listStatuses': {
		/** Filter to apply, allowed fields are: - (Set[String]) `emails` - (Set[EmailOptStatus]) `statuses` - (Boolean) `opted_in` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For the filters listed above, here… */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `email` - `status` - `create_time` - `last_click_time` - `last_open_time` - `last_sent_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'email'
			| 'email asc'
			| 'email desc'
			| 'status'
			| 'status asc'
			| 'status desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'last_click_time'
			| 'last_click_time asc'
			| 'last_click_time desc'
			| 'last_open_time'
			| 'last_open_time asc'
			| 'last_open_time desc'
			| 'last_sent_time'
			| 'last_sent_time asc'
			| 'last_sent_time desc';
		/** Total number of items to return per page */
		page_size?: number;
	};
	'emailAddresses.updateStatus': {
		email: string;
		/** Reason for the opt-in status change */
		reason: string;
		/** Whether to opt-in the email address */
		opted_in: boolean;
	};
	'emails.batchCreate': {
		/** Collection of email records to create, maximum 1000 */
		emails: Array<KeapCreateEmailSentRequestInput>;
	};
	'emails.batchDelete': {
		/** List of email IDs to delete */
		email_ids: Array<string>;
	};
	'emails.create': {
		/** The subject of the email */
		subject?: string;
		/** Email headers */
		headers?: string;
		/** The contact ID who received the email */
		contact_id?: string;
		/** The email address the email was sent to */
		sent_to_address: string;
		/** List of CC email addresses */
		sent_to_cc_address_list?: Array<string>;
		/** List of BCC email addresses */
		sent_to_bcc_address_list?: Array<string>;
		/** The sender's email address */
		sent_from_address?: string;
		/** The reply-to email address */
		sent_from_reply_address?: string;
		/** When the email was sent, in ISO-8601 format. If omitted, the stored sent_time will be null. */
		sent_time?: string;
		/** When the email was received, in ISO-8601 format */
		received_time?: string;
		/** When the email was opened, in ISO-8601 format */
		opened_time?: string;
		/** When a link in the email was clicked, in ISO-8601 format */
		clicked_time?: string;
		/** Base64 encoded text */
		plain_content?: string;
		/** Base64 encoded HTML */
		html_content?: string;
		/** Provider that sent the email, defaults to UNKNOWN */
		original_provider?: 'UNKNOWN' | 'INFUSIONSOFT' | 'MICROSOFT' | 'GOOGLE';
		/** Provider id that sent the email, must be unique when combined with provider. If omitted a UUID without dashes is autogenerated for the record. */
		original_provider_id?: string;
		/** The email address of the synced email account that generated this message. */
		provider_source_id?: string;
	};
	'emails.delete': {
		id: string;
	};
	'emails.get': {
		id: string;
	};
	'emails.getTemplate': {
		email_template_id: string;
	};
	'emails.list': {
		/** Filter to apply, allowed fields are: - (String) contact_id - (String) email - (String) start_created_time - (String) end_created_time The plugin refuses a term on any other field. */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `created_time` One of the following directions: - `asc` - `desc` */
		order_by?: 'created_time' | 'created_time asc' | 'created_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'emails.listTemplates': {
		/** Search filter to apply to results */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` One of the following directions: - `asc` - `desc` */
		order_by?: 'id' | 'id asc' | 'id desc';
		/** Total number of items to return per page */
		page_size?: number;
	};
	'emails.send': {
		/** An array of Contact Ids to receive the email */
		contacts: Array<string>;
		/** The subject line of the email */
		subject: string;
		/** Attachments to be sent with each copy of the email, maximum of 10 with size of 1MB each */
		attachments?: Array<KeapEmailSendRequestAttachmentInput>;
		/** The user ID to send the email on behalf of. Exactly one of user_id or from_address is required. */
		user_id?: string;
		/** The authenticated sender email address to send from. Exactly one of user_id or from_address is required. */
		from_address?: string;
		/** The HTML-formatted content of the email, encoded in Base64 */
		html_content?: string;
		/** The plain-text content of the email, encoded in Base64 */
		plain_content?: string;
		/** Email field of each Contact record to address the email to, such as 'Email', 'EmailAddress2', 'EmailAddress3' or '_CustomFieldName', defaulting to the contact's primary email. Values are case-sensitive. */
		address_field?: string;
	};
	'emails.sendTemplate': {
		/** Template ID */
		template_id: string;
		/** List of contact IDs to send the email to */
		contact_ids: Array<string>;
		/** The user ID to send the email on behalf of */
		user_id: string;
		/** Email field of each Contact record to address the email to, such as 'Email', 'EmailAddress2', 'EmailAddress3' or '_CustomFieldName', defaulting to the contact's primary email. Values are case-sensitive. */
		address_field?: string;
	};
	'files.create': {
		/** File to upload */
		file: FileInput;
		/** File name */
		file_name: string;
		/** Contact ID. Required if the `file_association` is CONTACT */
		contact_id?: string;
		/** Is public */
		is_public?: string;
		/** File association */
		file_association: string;
	};
	'files.delete': {
		file_id: string;
	};
	'files.get': {
		file_id: string;
	};
	'files.getData': {
		file_id: string;
	};
	'files.list': {
		/** Filter to apply, allowed fields are: - (Boolean) `is_public` — `true` (public) or `false` (private) - (String) `contact_id` - (String) `user_id` - (FileBoxCategory) `category` — one of: `ATTACHMENTS`, `CART`, `DOCUMENTS`, `HIDDEN`, `INVOICE`, `LOGO`, `TICKETS`, `WEB_FORM`, `FUNNEL` -… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `file_name` - `updated_time` - ... One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'file_name'
			| 'file_name asc'
			| 'file_name desc'
			| 'updated_time'
			| 'updated_time asc'
			| 'updated_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'files.update': {
		file_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'file' | 'file_name' | 'is_public'>;
		/** File to upload */
		file?: FileInput;
		/** File name */
		file_name?: string;
		/** Is public */
		is_public?: boolean;
	};
	'formFieldTemplates.get': {
		/** the ID of the form field template */
		form_field_template_id: string;
	};
	'formFieldTemplates.list': Record<string, never>;
	'forms.create': {
		/** Whether to include the form field input details in the response */
		include_field_input_details?: boolean | null;
		/** The kind of form being created. Determines how the form may be used. */
		form_type: 'INTERNAL' | 'LEAD' | 'CHECKOUT' | 'LANDING_PAGE';
		/** URL-safe identifier used in the form's hosted address. Generated when omitted. */
		slug?: string | null;
		/** The title of the form */
		title?: string | null;
		/** Internal description of the form's purpose. Not shown to form visitors. */
		description?: string | null;
		/** Heading displayed to visitors above the form's fields. */
		headline?: string | null;
		/** Text displayed on the form's submit button. */
		button_label?: string | null;
		/** Publication state of the form. Defaults to NOT_PUBLISHED when omitted. */
		status?: 'NOT_PUBLISHED' | 'PUBLISHED' | null;
		/** Where a visitor is sent after successfully submitting the form. */
		redirect?: {
			/** The type of redirect */
			type:
				| 'APPOINTMENT_BOOKING_PAGE'
				| 'CHECKOUT_FORM'
				| 'CUSTOM_URL'
				| 'LANDING_PAGE'
				| 'PUBLIC_FORM';
			/** The URL to redirect to */
			url: string;
		} | null;
		/** The form's fields, in the order they are displayed to visitors. Each entry's type determines which additional properties apply. */
		fields?: Array<{
			type:
				| 'CONTACT_STANDARD'
				| 'CONTACT_CUSTOM'
				| 'CONTACT_PHONE_GROUP'
				| 'CONTACT_ADDRESS_GROUP'
				| 'STANDARD_CONTACT_RELATED'
				| 'FORM_ONLY'
				| 'ADDITIONAL_CONTENT';
			/** The label for this field. If null, falls back to a default label based on field type. Blank values (empty strings) are accepted and will be used as-is. */
			label?: string | null;
			/** The definition of an helperText */
			helper_text?: {
				/** The helper text of the form field */
				text?: string | null;
				/** The value that determines if the helper text is visible */
				always_visible?: boolean | null;
			} | null;
		}> | null;
	};
	'forms.delete': {
		/** the identifier of the form to delete */
		form_id: string;
	};
	'forms.get': {
		/** the ID of the form */
		form_id: string;
		/** Whether to include the form field input details in the response */
		include_field_input_details?: boolean | null;
	};
	'forms.getStyle': {
		/** The ID of the form whose style is retrieved */
		form_id: string;
	};
	'forms.list': {
		/** Filter to apply, allowed fields are: - (String) `form_type` - (String) `status` - (String) `title` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For the filters listed above, here are some examples: -… */
		filter?: string | null;
		/** Attribute and direction to order items. One of the following fields: - `title` - `create_time` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?: string | null;
		/** Number of items per page (1–1000, default 1000) */
		page_size?: number | null;
		/** Pagination cursor token from a previous response */
		page_token?: string | null;
	};
	'forms.submit': {
		/** the ID of the form to submit */
		form_id: string;
		/** The data of the form submission */
		data: Record<string, KeapJsonValue>;
		/** The ID of the entity being updated with this form submission. For example, this is the contactId when formType is 'LEAD'. If omitted, a new entity will be created. */
		target_id?: string | null;
		/** The ID of the submission source. For example if the submission is coming from a lead page, this would be the ID of the lead page. */
		source_id?: string | null;
		/** The URL of the page where the form is being submitted from */
		source_url?: string | null;
		/** The type of the submission source display */
		source_display_type?: 'HOSTED' | 'IFRAME' | 'IN_APP' | 'EMBEDDED' | null;
		/** ID of the site containing the form that was submitted */
		site_id?: string | null;
		/** ID of the page containing the form that was submitted */
		page_id?: string | null;
		/** ID of the visitor that submitted the form */
		visitor_id?: string | null;
		/** ID of the visit that included the form submission */
		visit_id?: string | null;
		/** UTM source info that included the form submission */
		utm_source?: string | null;
		/** UTM medium info that included the form submission */
		utm_medium?: string | null;
		/** UTM term info that included the form submission */
		utm_term?: string | null;
		/** UTM campaign info that included the form submission */
		utm_campaign?: string | null;
		/** UTM content info that included the form submission */
		utm_content?: string | null;
	};
	'forms.update': {
		/** the ID of the form to update */
		form_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: string;
		/** Whether to include the form field input details in the response */
		include_field_input_details?: boolean | null;
		/** The slug of the form */
		slug?: string | null;
		/** The type of form */
		form_type?: 'INTERNAL' | 'LEAD' | 'CHECKOUT' | 'LANDING_PAGE' | null;
		/** The title of the form */
		title?: string | null;
		/** The description of the form */
		description?: string | null;
		/** The headline of the form */
		headline?: string | null;
		/** The fields of the form */
		fields?: Array<{
			type:
				| 'CONTACT_STANDARD'
				| 'CONTACT_CUSTOM'
				| 'CONTACT_PHONE_GROUP'
				| 'CONTACT_ADDRESS_GROUP'
				| 'STANDARD_CONTACT_RELATED'
				| 'FORM_ONLY'
				| 'ADDITIONAL_CONTENT';
			/** The label for this field. If null, falls back to a default label based on field type. Blank values (empty strings) are accepted and will be used as-is. */
			label?: string | null;
			/** The definition of an helperText */
			helper_text?: {
				/** The helper text of the form field */
				text?: string | null;
				/** The value that determines if the helper text is visible */
				always_visible?: boolean | null;
			} | null;
		}> | null;
		/** The button label of a form */
		button_label?: string | null;
		/** The status of the form */
		status?: 'NOT_PUBLISHED' | 'PUBLISHED' | null;
		/** The destination to show after submitting the form; if null the default thank-you page is shown */
		redirect?: {
			/** The type of redirect */
			type:
				| 'APPOINTMENT_BOOKING_PAGE'
				| 'CHECKOUT_FORM'
				| 'CUSTOM_URL'
				| 'LANDING_PAGE'
				| 'PUBLIC_FORM';
			/** The URL to redirect to */
			url: string;
		} | null;
	};
	'forms.updateStyle': {
		/** The ID of the form whose style is updated */
		form_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: string;
		/** Form style properties to update */
		properties?: {
			/** Submit button styling properties to update */
			submit_button?: {
				/** Alignment of the submit button. Allowed values: LEFT, RIGHT, CENTER, FULL_WIDTH (checkout only) */
				alignment?: 'LEFT' | 'RIGHT' | 'CENTER' | 'FULL_WIDTH' | null;
				/** Background color of the submit button (hex code) */
				background_color?: string | null;
				/** Text color of the submit button (hex code) */
				text_color?: string | null;
			} | null;
			/** Form page styling properties to update */
			form_page?: {
				/** Background color of the form page (hex code) */
				background_color?: string | null;
			} | null;
		} | null;
		/** Form style options to update */
		options?: {
			/** Whether to hide the logo on the form */
			hide_logo?: boolean | null;
		} | null;
	};
	'hooks.create': {
		/** The event to subscribe to, such as `contact.add`, `contact.edit`, `order.add` or `invoice.payment.add` (hooks.listEventKeys lists every key the app offers). */
		eventKey: string;
		/** The HTTPS URL Keap posts this event to: Corsair's webhook route. The plugin sets its `tenantId` query value to the calling tenant (none for the default tenant). On the origin of the `webhookUrl` plugin option it also adds the tenant's webhook secret as a `secret` query value, which answers show as `[REDACTED]`; a URL on any other host gets no secret. */
		hookUrl: string;
	};
	'hooks.delete': {
		key: string;
	};
	'hooks.get': {
		key: string;
	};
	'hooks.list': Record<string, never>;
	'hooks.listEventKeys': Record<string, never>;
	'hooks.update': {
		key: string;
		/** The event to subscribe to, such as `contact.add`, `contact.edit`, `order.add` or `invoice.payment.add` (hooks.listEventKeys lists every key the app offers). */
		eventKey: string;
		/** The HTTPS URL Keap posts this event to: Corsair's webhook route. The plugin sets its `tenantId` query value to the calling tenant (none for the default tenant). On the origin of the `webhookUrl` plugin option it also adds the tenant's webhook secret as a `secret` query value, which answers show as `[REDACTED]`; a URL on any other host gets no secret. */
		hookUrl: string;
	};
	'hooks.verify': {
		key: string;
	};
	'hooks.verifyDelayed': {
		key: string;
		/** The `X-Hook-Secret` value Keap posted to the hook URL when it checked the subscription. */
		hook_secret: string;
	};
	'integrations.achieveWordPressOptInGoal': {
		option_key: string;
		/** The Contact Id to Opt-In */
		contact_id?: string;
	};
	'integrations.createWordPressOptIn': {
		/** The unique identifier of the opt-in option, which must be an alphanumeric string */
		key?: string;
		/** The display name of the opt-in option */
		name?: string;
	};
	'integrations.deleteWordPressOptIn': {
		option_key: string;
	};
	'integrations.listWordPressOptIns': Record<string, never>;
	'leadSourceCategories.create': {
		/** The name of the category, must be unique */
		name?: string;
		/** The description of the category */
		description?: string;
	};
	'leadSourceCategories.delete': {
		/** The ID of a lead source category */
		lead_source_category_id: string;
	};
	'leadSourceCategories.get': {
		/** The ID of a lead source category */
		lead_source_category_id: string;
	};
	'leadSourceCategories.list': {
		/** Filter to apply, allowed fields are: - (String) `name` - Wildcard matching allowed - (String) `description` - Wildcard matching allowed You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For fields which… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` One of the following directions: - `asc` - `desc` */
		order_by?: 'name' | 'name asc' | 'name desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'leadSourceCategories.update': {
		/** The ID of a lead source category */
		lead_source_category_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'name' | 'description'>;
		/** The name of the category, must be unique */
		name?: string;
		/** The description of the category */
		description?: string;
	};
	'leadSources.create': {
		/** The name of the lead source */
		name?: string;
		/** A description of the lead source */
		description?: string;
		/** The vendor of the lead source */
		vendor?: string;
		/** The medium of the lead source */
		medium?: string;
		/** A message on the lead source */
		message?: string;
		/** The status of the lead source */
		status?: 'ACTIVE' | 'INACTIVE';
		/** The lead source category that the lead source belongs to */
		lead_source_category_id?: string;
		/** When the lead source starts */
		start_time?: string;
		/** When the lead source ends */
		end_time?: string;
	};
	'leadSources.createExpense': {
		/** The ID of the lead source this expense belongs to */
		lead_source_id: string;
		/** The title of the lead source expense */
		title?: string;
		/** The notes for the lead source expense */
		notes?: string;
		/** The cost of the lead source expense. The value should be in the smallest unit of currency for your currency locale. For example, if your currency locale is USD, then the smallest unit of currency is in cents, $225.50 would be provided in the request as 22550. */
		amount: number;
		/** The time that the lead source expense was incurred. */
		incurred_time?: string;
	};
	'leadSources.createRecurringExpense': {
		/** The ID of the lead source this recurring expense belongs to */
		lead_source_id: string;
		/** The title of the lead source recurring expense */
		title?: string;
		/** The notes for the lead source recurring expense */
		notes?: string;
		/** The monthly cost of the lead source recurring expense. The value should be in the smallest unit of currency for your currency locale. For example, if your currency locale is USD, then the smallest unit of currency is in cents, $225.50 would be provided in the request as 22550. */
		amount: number;
		/** The time the lead source recurring expense starts */
		start_time?: string;
		/** The time the lead source recurring expense ends */
		end_time?: string;
	};
	'leadSources.delete': {
		/** The ID of a lead source */
		lead_source_id: string;
	};
	'leadSources.deleteExpense': {
		/** The ID of a lead source expense */
		lead_source_expense_id: string;
		/** The ID of the lead source this expense belongs to */
		lead_source_id: string;
	};
	'leadSources.deleteRecurringExpense': {
		/** The ID of the lead source this recurring expense belongs to */
		lead_source_id: string;
		/** The ID of a lead source recurring expense */
		lead_source_recurring_expense_id: string;
	};
	'leadSources.get': {
		/** The ID of a lead source */
		lead_source_id: string;
	};
	'leadSources.getExpense': {
		/** The ID of a lead source expense */
		lead_source_expense_id: string;
		/** The ID of the lead source this expense belongs to */
		lead_source_id: string;
	};
	'leadSources.getRecurringExpense': {
		/** The ID of the lead source this recurring expense belongs to */
		lead_source_id: string;
		/** The ID of a lead source recurring expense */
		lead_source_recurring_expense_id: string;
	};
	'leadSources.list': {
		/** Filter to apply, allowed fields are: - (String) `id` - Must be a positive integer. Allowable operators: "==", "<=", "<", ">=", ">", "!=". Values that are zero, negative, or non-integer return a 400. - (String) `name` - Wildcard matching allowed - (String) `status` - (String)… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `status` - `vendor` - `medium` - `start_time` - `end_time` - `create_time` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'status'
			| 'status asc'
			| 'status desc'
			| 'vendor'
			| 'vendor asc'
			| 'vendor desc'
			| 'medium'
			| 'medium asc'
			| 'medium desc'
			| 'start_time'
			| 'start_time asc'
			| 'start_time desc'
			| 'end_time'
			| 'end_time asc'
			| 'end_time desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'leadSources.listExpenses': {
		/** Filter to apply, allowed fields are: - (String) `title` - (Long) `amount` - (String) `incurred_time` - (String) `create_time` - (String) `update_time` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For… */
		filter?: string;
		/** The ID of the lead source this expense belongs to. Use '-' as a wildcard (e.g. /v2/leadSources/-/expenses). */
		lead_source_id: string;
		/** Attribute and direction to order items. One of the following fields: - `title` - `amount` - `incurred_time` - `create_time` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'title'
			| 'title asc'
			| 'title desc'
			| 'amount'
			| 'amount asc'
			| 'amount desc'
			| 'incurred_time'
			| 'incurred_time asc'
			| 'incurred_time desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'leadSources.listExpensesOfRecurringExpense': {
		/** Filter to apply, allowed fields are: - (String) `title` - (Long) `amount` - (String) `incurred_time` - (String) `create_time` - (String) `update_time` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For… */
		filter?: string;
		/** The ID of the lead source this recurring expense belongs to */
		lead_source_id: string;
		/** The ID of a lead source recurring expense */
		lead_source_recurring_expense_id: string;
		/** Attribute and direction to order items. One of the following fields: - `title` - `amount` - `incurred_time` - `create_time` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'title'
			| 'title asc'
			| 'title desc'
			| 'amount'
			| 'amount asc'
			| 'amount desc'
			| 'incurred_time'
			| 'incurred_time asc'
			| 'incurred_time desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'leadSources.listRecurringExpenses': {
		/** Filter to apply, allowed fields are: - (String) `title` - (Long) `amount` - (String) `start_time` - (String) `end_time` - (String) `next_expense_time` - (String) `create_time` - (String) `update_time` You will need to apply the `==` operator to check the equality of one of the filters with your… */
		filter?: string;
		/** The ID of the lead source this recurring expense belongs to. Use '-' as a wildcard to list recurring expenses across all lead sources. */
		lead_source_id: string;
		/** Attribute and direction to order items. One of the following fields: - `title` - `amount` - `start_time` - `end_time` - `next_expense_time` - `create_time` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'title'
			| 'title asc'
			| 'title desc'
			| 'amount'
			| 'amount asc'
			| 'amount desc'
			| 'start_time'
			| 'start_time asc'
			| 'start_time desc'
			| 'end_time'
			| 'end_time asc'
			| 'end_time desc'
			| 'next_expense_time'
			| 'next_expense_time asc'
			| 'next_expense_time desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'leadSources.update': {
		/** The ID of a lead source */
		lead_source_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'name'
			| 'description'
			| 'vendor'
			| 'medium'
			| 'message'
			| 'start_time'
			| 'end_time'
			| 'status'
			| 'lead_source_category_id'
		>;
		/** The name of the lead source */
		name?: string;
		/** A description of the lead source */
		description?: string;
		/** The vendor of the lead source */
		vendor?: string;
		/** The medium of the lead source */
		medium?: string;
		/** A message on the lead source */
		message?: string;
		/** The status of the lead source */
		status?: 'ACTIVE' | 'INACTIVE';
		/** The lead source category that the lead source belongs to */
		lead_source_category_id?: string;
		/** When the lead source starts */
		start_time?: string;
		/** When the lead source ends */
		end_time?: string;
	};
	'leadSources.updateExpense': {
		/** The ID of a lead source expense */
		lead_source_expense_id: string;
		/** The ID of the lead source this expense belongs to */
		lead_source_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'title' | 'notes' | 'amount' | 'incurred_time'>;
		/** The title of the lead source expense */
		title?: string;
		/** The notes for the lead source expense */
		notes?: string;
		/** The cost of the lead source expense. The value should be in the smallest unit of currency for your currency locale. For example, if your currency locale is USD, then the smallest unit of currency is in cents, $225.50 would be provided in the request as 22550. */
		amount?: number;
		/** The time that the lead source expense was incurred. */
		incurred_time?: string;
	};
	'leadSources.updateRecurringExpense': {
		/** The ID of the lead source this recurring expense belongs to */
		lead_source_id: string;
		/** The ID of a lead source recurring expense */
		lead_source_recurring_expense_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			'title' | 'notes' | 'amount' | 'start_time' | 'end_time'
		>;
		/** The title of the lead source recurring expense */
		title?: string;
		/** The notes for the lead source recurring expense */
		notes?: string;
		/** The monthly cost of the lead source recurring expense. The value should be in the smallest unit of currency for your currency locale. For example, if your currency locale is USD, then the smallest unit of currency is in cents, $225.50 would be provided in the request as 22550. */
		amount?: number;
		/** The time the lead source recurring expense starts */
		start_time?: string;
		/** The time the lead source recurring expense ends */
		end_time?: string;
	};
	'locales.getCountry': {
		/** The ISO 3166-2 alpha-2 code, alpha-3 code, or name of the country to be retrieved */
		country_code: string;
	};
	'locales.getDefaultOptions': Record<string, never>;
	'locales.getProvince': {
		/** The ISO 3166-1 alpha-2 code, alpha-3 code, or name of the country to be retrieved */
		country_code: string;
		/** The ISO 3166-2 code or name of the province to be retrieved */
		province_code: string;
	};
	'locales.listCountries': Record<string, never>;
	'locales.listProvinces': {
		country_code: string;
	};
	'merchants.list': {
		/** Filter to apply, allowed fields are: - (String) `id` - (String) `name` - (String) `type` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For the filters listed above, here are some examples: -… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `name` One of the following directions: - `asc` - `desc` */
		order_by?: 'id' | 'id asc' | 'id desc' | 'name' | 'name asc' | 'name desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'notes.createCustomField': {
		label: string;
		options?: Array<KeapCreateCustomFieldOptionRequestInput>;
		field_type:
			| 'CURRENCY'
			| 'DATE'
			| 'DATE_TIME'
			| 'DAY_OF_WEEK'
			| 'DECIMAL_NUMBER'
			| 'DRILLDOWN'
			| 'DROPDOWN'
			| 'EMAIL'
			| 'LIST_BOX'
			| 'MONTH'
			| 'NAME'
			| 'PERCENT'
			| 'PHONE_NUMBER'
			| 'RADIO'
			| 'SOCIAL_SECURITY_NUMBER'
			| 'STATE'
			| 'TEXT'
			| 'TEXT_AREA'
			| 'USER'
			| 'USER_LIST_BOX'
			| 'WEBSITE'
			| 'WHOLE_NUMBER'
			| 'YEAR'
			| 'YES_NO';
		/** An optional tab group to place the field under in the interface. If not specified, will default to the 'Custom Fields' tab. */
		group_id?: string;
		/** An optional user group to choose from when selecting values for User or UserListBox fields. */
		user_group_id?: string;
	};
	'notes.createCustomFieldGroup': {
		name?: string;
		tab_id?: string;
	};
	'notes.createCustomFieldTab': {
		name?: string;
	};
	'notes.deleteCustomField': {
		custom_field_id: string;
	};
	'notes.deleteCustomFieldGroup': {
		group_id: string;
	};
	'notes.deleteCustomFieldTab': {
		tab_id: string;
	};
	'notes.getCustomFieldGroup': {
		group_id: string;
	};
	'notes.getCustomFieldTab': {
		tab_id: string;
	};
	'notes.getModel': Record<string, never>;
	'notes.list': {
		/** Filter to apply. Allowed fields and operators: - (String) `id` — supports `==`, `!=`, `>`, `<`, `>=`, `<=` - (String list) `ids` — comma-separated note ids, supports `==` only (e.g. `ids==1,2,3`) - (String) `title` — supports `==`. Bare value matches anywhere in the title (contains). Wildcard… */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `create_time` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Comma-delimited list of optional Note properties to include in the response. Allowed values: custom_fields */
		fields?: Array<'custom_fields'>;
	};
	'notes.listCustomFieldGroups': {
		/** Optional tab id to scope groups to a single tab */
		tab_id?: string;
	};
	'notes.listCustomFieldTabs': Record<string, never>;
	'notes.listTemplates': {
		/** Search filter to apply to results */
		filter?: string;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string;
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'notes.updateCustomField': {
		custom_field_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'group_id' | 'label' | 'options'>;
		label?: string;
		options?: Array<KeapCustomFieldOptionInput>;
		group_id: string;
	};
	'notes.updateCustomFieldGroup': {
		group_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'tab_id' | 'order'>;
		name?: string;
		order?: number;
		tab_id?: string;
	};
	'notes.updateCustomFieldTab': {
		tab_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'order'>;
		name?: string;
		order?: number;
	};
	'oauth.getUserInfo': Record<string, never>;
	'opportunities.create': {
		/** Comma-delimited list of optional Opportunities properties to include in the response. Legacy field names are supported for optional fields only if legacy opportunities feature is enabled. Allowed optional values: custom_fields,created_by,last_updated_by,status_id. Allowed legacy optional values:… */
		fields?: Array<
			| 'custom_fields'
			| 'created_by'
			| 'last_updated_by'
			| 'status_id'
			| 'monthly_revenue'
			| 'order_revenue'
			| 'objection'
			| 'status'
			| 'stage_entrance_time'
		>;
		/** Opportunity title */
		opportunity_title: string;
		/** Next action timestamp (ISO-8601) */
		next_action_time?: string;
		/** Notes for next action */
		next_action_notes?: string;
		/** General notes */
		opportunity_notes?: string;
		/** Estimated close timestamp (ISO-8601) */
		estimated_close_time?: string;
		/** Include in sales forecast */
		include_in_forecast?: boolean;
		/** Low revenue estimate */
		projected_revenue_low?: number;
		/** High revenue estimate */
		projected_revenue_high?: number;
		/** Associated contact ID */
		contact_id: string;
		/** Pipeline stage ID */
		stage_id: string;
		/** Assigned user ID */
		user_id?: string;
		custom_fields?: Array<KeapCustomFieldInput>;
		/** Affiliate ID */
		affiliate_id?: string;
	};
	'opportunities.createCustomField': {
		label: string;
		options?: Array<KeapCreateCustomFieldOptionRequestInput>;
		field_type:
			| 'CURRENCY'
			| 'DATE'
			| 'DATE_TIME'
			| 'DAY_OF_WEEK'
			| 'DECIMAL_NUMBER'
			| 'DRILLDOWN'
			| 'DROPDOWN'
			| 'EMAIL'
			| 'LIST_BOX'
			| 'MONTH'
			| 'NAME'
			| 'PERCENT'
			| 'PHONE_NUMBER'
			| 'RADIO'
			| 'SOCIAL_SECURITY_NUMBER'
			| 'STATE'
			| 'TEXT'
			| 'TEXT_AREA'
			| 'USER'
			| 'USER_LIST_BOX'
			| 'WEBSITE'
			| 'WHOLE_NUMBER'
			| 'YEAR'
			| 'YES_NO';
		/** An optional tab group to place the field under in the interface. If not specified, will default to the 'Custom Fields' tab. */
		group_id?: string;
		/** An optional user group to choose from when selecting values for User or UserListBox fields. */
		user_group_id?: string;
	};
	'opportunities.createCustomFieldGroup': {
		name?: string;
		tab_id?: string;
	};
	'opportunities.createCustomFieldTab': {
		name?: string;
	};
	'opportunities.createStage': {
		name: string;
		order: number;
		target_number_days: number;
		probability: number;
		checklist_items?: Array<KeapCreateOpportunityStageChecklistItemInput>;
	};
	'opportunities.delete': {
		opportunity_id: string;
	};
	'opportunities.deleteCustomField': {
		custom_field_id: string;
	};
	'opportunities.deleteCustomFieldGroup': {
		group_id: string;
	};
	'opportunities.deleteCustomFieldTab': {
		tab_id: string;
	};
	'opportunities.deleteStage': {
		stage_id: string;
	};
	'opportunities.get': {
		opportunity_id: string;
		/** Comma-delimited list of optional Opportunities properties to include in the response. Legacy field names are supported for optional fields only if legacy opportunities feature is enabled. Allowed optional values: custom_fields,created_by,last_updated_by,status_id. Allowed legacy optional values:… */
		fields?: Array<
			| 'custom_fields'
			| 'created_by'
			| 'last_updated_by'
			| 'status_id'
			| 'monthly_revenue'
			| 'order_revenue'
			| 'objection'
			| 'status'
			| 'stage_entrance_time'
		>;
	};
	'opportunities.getCustomFieldGroup': {
		group_id: string;
	};
	'opportunities.getCustomFieldTab': {
		tab_id: string;
	};
	'opportunities.getModel': Record<string, never>;
	'opportunities.getStage': {
		stage_id: string;
	};
	'opportunities.getStageMove': {
		stage_move_id: string;
	};
	'opportunities.list': {
		/** Comma-delimited list of optional Opportunities properties to include in the response. Legacy field names are supported for optional fields only if legacy opportunities feature is enabled. Allowed optional values: custom_fields,created_by,last_updated_by,status_id. Allowed legacy optional values:… */
		fields?: Array<
			| 'custom_fields'
			| 'created_by'
			| 'last_updated_by'
			| 'status_id'
			| 'monthly_revenue'
			| 'order_revenue'
			| 'objection'
			| 'status'
			| 'stage_entrance_time'
		>;
		/** Filter to apply, allowed fields are: - (String) `stage_id` - (String) `user_id` - (String) `contact_id` - (String) `opportunity_title` — supports wildcard prefix search (e.g. `opportunity_title==Deal*`) - (String) `lead_source_name` — supports wildcard prefix search (e.g.… */
		filter?: string;
		/** Attribute and direction to opportunities items. One of the following fields: - `next_action_time` - `contact_name` - `opportunity_title` - `created_time` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'next_action_time'
			| 'next_action_time asc'
			| 'next_action_time desc'
			| 'contact_name'
			| 'contact_name asc'
			| 'contact_name desc'
			| 'opportunity_title'
			| 'opportunity_title asc'
			| 'opportunity_title desc'
			| 'created_time'
			| 'created_time asc'
			| 'created_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'opportunities.listCustomFieldGroups': {
		/** Optional tab id to scope groups to a single tab */
		tab_id?: string;
	};
	'opportunities.listCustomFieldTabs': Record<string, never>;
	'opportunities.listStageMoves': {
		/** Filter to apply. Allowed fields: - (Id) `opportunity_id` — supports `==` - (Id) `user_id` — supports `==` Separate multiple filters with semicolons: `opportunity_id==7;user_id==1` The plugin refuses a term on any other field. */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Field and direction to order results. Supported fields: `move_date`, `id` Directions: `asc` | `desc` Example: `move_date desc` */
		order_by?: string;
		/** Total number of items to return per page */
		page_size?: number;
	};
	'opportunities.listStages': {
		/** Filter to apply, allowed fields are: - (String) `opportunity_stage_name` — supports wildcard prefix search (e.g. `opportunity_stage_name==Qualified*`) - (String) `opportunity_stage_id` — supports comparison operators: `==`, `>`, `<`, `>=`, `<=` (e.g. `opportunity_stage_id>5`) The plugin refuses… */
		filter?: string;
		/** Attribute and direction to order stage items. One of the following fields: - `stage_order` One of the following directions: - `asc` - `desc` */
		order_by?: 'stage_order' | 'stage_order asc' | 'stage_order desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'opportunities.update': {
		opportunity_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'opportunity_title'
			| 'next_action_time'
			| 'next_action_notes'
			| 'opportunity_notes'
			| 'estimated_close_time'
			| 'include_in_forecast'
			| 'projected_revenue_low'
			| 'projected_revenue_high'
			| 'contact_id'
			| 'stage_id'
			| 'user_id'
			| 'custom_fields'
			| 'affiliate_id'
		>;
		/** Comma-delimited list of optional Opportunities properties to include in the response. Legacy field names are supported for optional fields only if legacy opportunities feature is enabled. Allowed optional values: custom_fields,created_by,last_updated_by,status_id. Allowed legacy optional values:… */
		fields?: Array<
			| 'custom_fields'
			| 'created_by'
			| 'last_updated_by'
			| 'status_id'
			| 'monthly_revenue'
			| 'order_revenue'
			| 'objection'
			| 'status'
			| 'stage_entrance_time'
		>;
		/** Opportunity title */
		opportunity_title?: string;
		/** Next action timestamp (ISO-8601) */
		next_action_time?: string;
		/** Notes for next action */
		next_action_notes?: string;
		/** General notes */
		opportunity_notes?: string;
		/** Estimated close timestamp (ISO-8601) */
		estimated_close_time?: string;
		/** Include in sales forecast */
		include_in_forecast?: boolean;
		/** Low revenue estimate */
		projected_revenue_low?: number;
		/** High revenue estimate */
		projected_revenue_high?: number;
		/** Associated contact ID */
		contact_id?: string;
		/** Pipeline stage ID */
		stage_id?: string;
		/** Assigned user ID */
		user_id?: string;
		custom_fields?: Array<KeapCustomFieldInput>;
		/** Affiliate ID */
		affiliate_id?: string;
	};
	'opportunities.updateCustomField': {
		custom_field_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'group_id' | 'label' | 'options'>;
		label?: string;
		options?: Array<KeapCustomFieldOptionInput>;
		group_id: string;
	};
	'opportunities.updateCustomFieldGroup': {
		group_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'tab_id' | 'order'>;
		name?: string;
		order?: number;
		tab_id?: string;
	};
	'opportunities.updateCustomFieldTab': {
		tab_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'order'>;
		name?: string;
		order?: number;
	};
	'opportunities.updateStage': {
		stage_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'name'
			| 'order'
			| 'target_number_days'
			| 'probability'
			| 'checklist_items'
		>;
		name?: string;
		order?: number;
		/** must be an integer between 0 and 100. */
		probability?: number;
		/** Value should be >=0. */
		target_number_days?: number;
		checklist_items?: Array<KeapUpdateOpportunityStageChecklistItemInput>;
	};
	'orders.applyItemCommission': {
		order_id: string;
		order_item_id: string;
		/** The affiliate id */
		affiliate_id: string;
		/** Commission percentage */
		pay_percent?: number;
		/** Fixed commission amount */
		commission_amount?: number;
		/** The payout type */
		payout_type: 'UPFRONT' | 'PAYMENT_RECEIVED';
		/** Commission description */
		description?: string;
		/** Date of the commission */
		commission_date?: string;
	};
	'orders.applyTax': {
		order_id: string;
	};
	'orders.attachFile': {
		order_id: string;
		file_id: string;
	};
	'orders.create': {
		/** Internal notes */
		notes?: string;
		/** Order terms */
		terms?: string;
		/** A title for the invoice */
		title?: string;
		/** ID of the contact for this order */
		contact_id: string;
		/** List of items to include in the order */
		order_items?: Array<KeapCreateOrderItemRequestInput>;
		/** Title for the order */
		order_title: string;
		/** The date and time of the order. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		order_time: string;
		/** The order type. */
		order_type: 'ONLINE' | 'OFFLINE';
		/** Uses multiple strings as promo codes. The corresponding discount will be applied to the order. */
		promo_codes?: Array<string>;
		/** Lead affiliate ID */
		lead_affiliate_id?: string;
		/** Sales affiliate ID */
		sales_affiliate_id?: string;
		/** Shipping address for the order */
		shipping_address?: KeapAddressInformationInput;
		/** List of custom field values to apply to this order */
		custom_fields?: Array<KeapCustomFieldValueInput>;
		/** The date and time the invoice was sent. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		sent_time?: string;
		/** The date and time the invoice is due. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		due_time?: string;
		/** Invoice number */
		invoice_number?: string;
		/** The external system user that created this order. */
		external_create_user?: string;
		/** The date and time the order was created in the external system. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		external_create_time?: string;
		/** The date and time the order was last updated in the external system. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		external_update_time?: string;
	};
	'orders.createCustomField': {
		label: string;
		options?: Array<KeapCreateCustomFieldOptionRequestInput>;
		field_type:
			| 'CURRENCY'
			| 'DATE'
			| 'DATE_TIME'
			| 'DAY_OF_WEEK'
			| 'DECIMAL_NUMBER'
			| 'DRILLDOWN'
			| 'DROPDOWN'
			| 'EMAIL'
			| 'LIST_BOX'
			| 'MONTH'
			| 'NAME'
			| 'PERCENT'
			| 'PHONE_NUMBER'
			| 'RADIO'
			| 'SOCIAL_SECURITY_NUMBER'
			| 'STATE'
			| 'TEXT'
			| 'TEXT_AREA'
			| 'USER'
			| 'USER_LIST_BOX'
			| 'WEBSITE'
			| 'WHOLE_NUMBER'
			| 'YEAR'
			| 'YES_NO';
		/** An optional tab group to place the field under in the interface. If not specified, will default to the 'Custom Fields' tab. */
		group_id?: string;
		/** An optional user group to choose from when selecting values for User or UserListBox fields. */
		user_group_id?: string;
	};
	'orders.createCustomFieldGroup': {
		name?: string;
		tab_id?: string;
	};
	'orders.createCustomFieldTab': {
		name?: string;
	};
	'orders.createItem': {
		order_id: string;
		/** The name of the order item. Must not be whitespace. If not specified, the product name will be used. */
		name?: string;
		/** The description of the order item. Must not be whitespace. */
		description?: string;
		/** The quantity. Must be greater than or equal to 1. */
		quantity: number;
		/** The notes for the order item. Must not be whitespace. */
		notes?: string;
		/** The discount details. Used only for discount item types; ignored for every other type. When omitted, discount_method defaults to AMOUNT and amount to 0. */
		discount?: KeapDiscountInput;
		/** The tax details. Only considered when item_type is TAX; ignored for every other type. */
		tax?: KeapTaxInput;
		/** The id of the product to be added to the order. Must be a valid product id. Required for item_type PRODUCT or SUBSCRIPTION. */
		product_id?: string;
		/** The id of the subscription plan to be added to the order. Must be a valid subscription plan id. Required only when the item_type is SUBSCRIPTION. */
		subscription_plan_id?: string;
		/** A short description of the subscription's schedule. Used only for item_type SUBSCRIPTION. Must not be whitespace. */
		subscription_plan_description?: string;
		/** The type of this order item. Will default to [PRODUCT] if omitted. */
		item_type?:
			| 'PRODUCT'
			| 'SHIPPING'
			| 'TAX'
			| 'FINANCE_CHARGE'
			| 'SUBSCRIPTION'
			| 'DISCOUNT'
			| 'DISCOUNT_FREE_TRIAL'
			| 'DISCOUNT_ORDER_TOTAL'
			| 'DISCOUNT_PRODUCT'
			| 'DISCOUNT_PRODUCT_CATEGORY'
			| 'DISCOUNT_SHIPPING'
			| 'OTHER'
			| 'FEE';
		/** The price per unit. For item_type PRODUCT or SUBSCRIPTION, if not specified, the product price will be used. */
		price_per_unit?: number;
		/** The cost per unit. Used only for item_type PRODUCT or SUBSCRIPTION. If not specified, the product cost will be used. */
		cost_per_unit?: number;
	};
	'orders.createPayment': {
		order_id: string;
		/** The notes for this payment. */
		notes?: string;
		/** The payment method id to charge immediately against this order. At least one of payment_method_id or payment_method_type is required. If payment_method_id is provided, payment_method_type is ignored. Omit if you want to add a payment record instead. */
		payment_method_id?: string;
		/** The manual payment method type for manually recording a payment. At least one of payment_method_id or payment_method_type is required. Ignored if payment_method_id is provided. Value must exactly match one of the Manual Payment Types configured for your application under Ecommerce Settings >… */
		payment_method_type?: string;
		/** The date and time of payment. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		payment_time?: string;
		/** The amount to pay. Must not exceed the current balance of the order. Must be greater than 0 if charging with a payment_method_id */
		payment_amount: number;
		/** Whether to apply this payment to commissions. */
		apply_to_commissions: boolean;
		/** The external source type of this payment. */
		external_source?: string;
		/** The external source value of this payment. */
		external_source_value?: string;
		/** The external status value of this payment. */
		external_status_value?: string;
		/** The external creation timestamp of this payment. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		external_create_time?: string;
		/** The external update timestamp of this payment. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		external_update_time?: string;
		/** The user who created this payment externally. */
		external_create_user?: string;
	};
	'orders.delete': {
		order_id: string;
	};
	'orders.deleteCustomField': {
		custom_field_id: string;
	};
	'orders.deleteCustomFieldGroup': {
		group_id: string;
	};
	'orders.deleteCustomFieldTab': {
		tab_id: string;
	};
	'orders.deleteItem': {
		order_id: string;
		order_item_id: string;
	};
	'orders.detachFile': {
		order_id: string;
		file_id: string;
	};
	'orders.get': {
		order_id: string;
	};
	'orders.getCustomFieldGroup': {
		group_id: string;
	};
	'orders.getCustomFieldTab': {
		tab_id: string;
	};
	'orders.getItem': {
		order_id: string;
		order_item_id: string;
	};
	'orders.getModel': Record<string, never>;
	'orders.list': {
		/** Filter to apply, allowed fields are: - (String) `id` - Allowable operators: "==","<=", "<", ">=", ">", "!=" - (List[String]) `ids` - (String) `product_id` - (String) `contact_id` - (String) `invoice_id` - (String) `invoice_xid` - (Boolean) `paid` - (String) `created_since_time` - (String)… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `order_time` - `modification_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'order_time'
			| 'order_time asc'
			| 'order_time desc'
			| 'modification_time'
			| 'modification_time asc'
			| 'modification_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'orders.listCustomFieldGroups': {
		/** Optional tab id to scope groups to a single tab */
		tab_id?: string;
	};
	'orders.listCustomFieldTabs': Record<string, never>;
	'orders.listPayments': {
		/** Filter to apply, allowed fields are: - (String) `invoice_id` - (String) `payment_id` - (String) `amount` - (String) `pay_status` - (Boolean) `skip_commission` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `invoice_id` - `payment_id` - `amount` - `pay_time` - `pay_status` - `skip_commission` - `last_updated_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'invoice_id'
			| 'invoice_id asc'
			| 'invoice_id desc'
			| 'payment_id'
			| 'payment_id asc'
			| 'payment_id desc'
			| 'amount'
			| 'amount asc'
			| 'amount desc'
			| 'pay_time'
			| 'pay_time asc'
			| 'pay_time desc'
			| 'pay_status'
			| 'pay_status asc'
			| 'pay_status desc'
			| 'skip_commission'
			| 'skip_commission asc'
			| 'skip_commission desc'
			| 'last_updated_time'
			| 'last_updated_time asc'
			| 'last_updated_time desc';
		order_id: string;
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'orders.replacePaymentPlan': {
		orderId: number;
		auto_charge?: boolean;
		credit_card_id?: number;
		payment_gateway?: {
			merchant_account_id?: number;
			use_default?: boolean;
		};
		initial_payment_amount?: number;
		initial_payment_date?: string;
		plan_start_date: string;
		number_of_payments: number;
		days_between_payments: number;
	};
	'orders.update': {
		order_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'contact_id'
			| 'order_items'
			| 'order_title'
			| 'order_time'
			| 'order_type'
			| 'promo_codes'
			| 'lead_affiliate_id'
			| 'sales_affiliate_id'
			| 'shipping_address'
			| 'notes'
			| 'terms'
			| 'payment_plan'
			| 'custom_fields'
			| 'sent_time'
			| 'title'
			| 'due_time'
			| 'invoice_number'
			| 'external_create_user'
			| 'external_create_time'
			| 'external_update_time'
		>;
		/** Internal notes */
		notes?: string;
		/** Order terms */
		terms?: string;
		/** A title for the invoice */
		title?: string;
		/** ID of the contact for this order */
		contact_id?: string;
		/** Title for the order */
		order_title?: string;
		/** The date and time of the order. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		order_time?: string;
		/** The order type. */
		order_type?: 'ONLINE' | 'OFFLINE';
		/** Uses multiple strings as promo codes. The corresponding discount will be applied to the order. */
		promo_codes?: Array<string>;
		/** Lead affiliate ID */
		lead_affiliate_id?: string;
		/** Sales affiliate ID */
		sales_affiliate_id?: string;
		/** Shipping address for the order */
		shipping_address?: KeapAddressInformationInput;
		/** Payment plan details */
		payment_plan?: KeapUpdatedPaymentPlanInput;
		/** List of custom field values to apply to this order */
		custom_fields?: Array<KeapCustomFieldValueInput>;
		/** The date and time the invoice was sent. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		sent_time?: string;
		/** The date and time the invoice is due. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		due_time?: string;
		/** Invoice number */
		invoice_number?: string;
		/** The external system user that created this order. */
		external_create_user?: string;
		/** The date and time the order was created in the external system. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		external_create_time?: string;
		/** The date and time the order was last updated in the external system. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		external_update_time?: string;
	};
	'orders.updateCustomField': {
		custom_field_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'group_id' | 'label' | 'options'>;
		label?: string;
		options?: Array<KeapCustomFieldOptionInput>;
		group_id: string;
	};
	'orders.updateCustomFieldGroup': {
		group_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'tab_id' | 'order'>;
		name?: string;
		order?: number;
		tab_id?: string;
	};
	'orders.updateCustomFieldTab': {
		tab_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'order'>;
		name?: string;
		order?: number;
	};
	'orders.updateItem': {
		order_id: string;
		order_item_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'name'
			| 'description'
			| 'notes'
			| 'quantity'
			| 'price_per_unit'
			| 'cost_per_unit'
			| 'product_id'
			| 'subscription_plan_id'
			| 'subscription_plan_description'
			| 'discount'
			| 'tax_name'
			| 'tax_rate'
		>;
		/** The name of the order item. Must not be whitespace. */
		name?: string;
		/** The description of the order item. Must not be whitespace. */
		description?: string;
		/** The quantity. Must be greater than or equal to 1. */
		quantity?: number;
		/** The notes for the order item. Must not be whitespace. */
		notes?: string;
		/** The discount details. Used only for discount item types; ignored for every other type. */
		discount?: KeapDiscountInput;
		/** The id of the product. Must be a valid product id. Used only for item_type PRODUCT or SUBSCRIPTION. */
		product_id?: string;
		/** The id of the subscription plan. Must be a valid subscription plan id. Used only for item_type SUBSCRIPTION. */
		subscription_plan_id?: string;
		/** A short description of the subscription's schedule. Used only for item_type SUBSCRIPTION. Must not be whitespace. */
		subscription_plan_description?: string;
		/** The price per unit. */
		price_per_unit?: number;
		/** The cost per unit. Used for item_type PRODUCT or SUBSCRIPTION. */
		cost_per_unit?: number;
		/** Name/label of the tax being applied. Used only for item_type TAX. Must not be whitespace. */
		tax_name?: string;
		/** The tax rate in percent. Used only for item_type TAX. Must be greater than 0 and less than or equal to 100. */
		tax_rate?: number;
	};
	'orders.updatePayment': {
		order_id: string;
		payment_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'external_source'
			| 'external_source_value'
			| 'external_status_value'
			| 'external_create_time'
			| 'external_update_time'
			| 'external_create_user'
			| 'notes'
			| 'payment_time'
			| 'payment_amount'
		>;
		/** The external source type of this payment. */
		external_source?: string;
		/** The external source value of this payment. */
		external_source_value?: string;
		/** The external status value of this payment. */
		external_status_value?: string;
		/** The external creation timestamp of this payment. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		external_create_time?: string;
		/** The external update timestamp of this payment. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z) */
		external_update_time?: string;
		/** The user who created this payment externally. */
		external_create_user?: string;
		/** Notes or description for the payment. */
		notes?: string;
		/** The date and time of payment. In ISO-8601 format (e.g. 2024-05-21T23:00:00Z). Can only be modified for manually recorded payments. */
		payment_time?: string;
		/** The payment amount. Can only be modified for manually recorded payments. */
		payment_amount?: number;
	};
	'paymentMethodConfigs.create': {
		contact_id?: string;
	};
	'paymentMethods.list': {
		/** Filter to apply, allowed fields are: - (String) `payment_method_id` - (String) `credit_card_id` - (String) `contact_id` - (String) `merchant_account_id` - (String) `since_time` - (String) `until_time` You will need to apply the `==` operator to check the equality of one of the filters with your… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `payment_method_id` - `created_time` - `contact_id` - `merchant_account_id` One of the following directions: - `desc` - `asc` */
		order_by?:
			| 'payment_method_id'
			| 'payment_method_id desc'
			| 'payment_method_id asc'
			| 'created_time'
			| 'created_time desc'
			| 'created_time asc'
			| 'contact_id'
			| 'contact_id desc'
			| 'contact_id asc'
			| 'merchant_account_id'
			| 'merchant_account_id desc'
			| 'merchant_account_id asc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'pipelineStages.countDeals': {
		/** the stage identifier */
		id: string;
	};
	'pipelineStages.create': {
		/** The name of the stage. */
		name: string;
		/** The ID of the pipeline to which the stage belongs. */
		pipeline_id: string;
	};
	'pipelineStages.delete': {
		/** the new stage identifier, can be null */
		new_stage_id?: string | null;
		/** the stage identifier */
		id: string;
	};
	'pipelineStages.get': {
		/** the entity identifier */
		id: string;
	};
	'pipelineStages.list': {
		/** Search filter to apply to results */
		filter?: string | null;
		/** Page token */
		page_token?: string | null;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string | null;
		/** Total number of items to return per page */
		page_size?: number | null;
	};
	'pipelineStages.listDeals': {
		/** Search filter to apply to results */
		filter?: string | null;
		/** Total number of items to return per page */
		page_size?: number | null;
		/** Page token */
		page_token?: string | null;
		/** the stage identifier */
		id: string;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string | null;
	};
	'pipelineStages.update': {
		/** the entity identifier */
		id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<string>;
		/** The name of the stage. */
		name: string | null;
		/** The ID of the previous stage. */
		previous_stage_id: string | null;
		/** The ID of the next stage. */
		next_stage_id: string | null;
		/** The ID of the pipeline. */
		pipeline_id: string | null;
	};
	'pipelines.bulkUpdateDeals': {
		/** the pipeline ID */
		id: string;
		bulk_deal_update_type: string;
		new_value: string;
		deal_ids?: Array<string>;
		exclude_deal_ids_specified: boolean;
		filters: Array<{
			/** The key of the filter entry. */
			key: string;
			/** The operator of the filter entry. */
			operator:
				| 'EQUALS'
				| 'NOT_EQUALS'
				| 'GREATER_THAN'
				| 'GREATER_THAN_OR_EQUAL'
				| 'LESS_THAN'
				| 'LESS_THAN_OR_EQUAL'
				| 'IN'
				| 'NOT_IN'
				| 'INCLUDES_ANY'
				| 'EXCLUDES_ANY'
				| 'BETWEEN'
				| 'CONTAINS';
			/** The value of the filter entry. */
			value: string;
		}>;
	};
	'pipelines.countDeals': {
		/** the pipeline identifier */
		id: string;
		/** Search filter to apply to results */
		filter?: string | null;
	};
	'pipelines.create': {
		/** The name of the pipeline. */
		name: string;
		/** The stages of the pipeline. */
		stages: Array<string>;
	};
	'pipelines.delete': {
		/** the new stage identifier, can be null */
		new_stage_id?: string | null;
		/** the pipeline identifier */
		id: string;
		/** flag indicating whether cleanup is allowed, can be null */
		allow_cleanup?: boolean | null;
	};
	'pipelines.get': {
		/** the entity identifier */
		id: string;
	};
	'pipelines.getDisplayForm': {
		/** the ID of the pipeline containing the form */
		id: string;
	};
	'pipelines.getOutcomeLabels': {
		/** the pipeline identifier */
		id: string;
		/** Search filter to apply to results */
		filter?: string | null;
		/** Total number of items to return per page */
		page_size?: number | null;
		/** Page token */
		page_token?: string | null;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string | null;
	};
	'pipelines.list': {
		/** Search filter to apply to results */
		filter?: string | null;
		/** Page token */
		page_token?: string | null;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string | null;
		/** Total number of items to return per page */
		page_size?: number | null;
	};
	'pipelines.listDeals': {
		/** the pipeline identifier */
		id: string;
		/** Search filter to apply to results */
		filter?: string | null;
		/** Total number of items to return per page */
		page_size?: number | null;
		/** Page token */
		page_token?: string | null;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string | null;
	};
	'pipelines.listStages': {
		/** the pipeline identifier */
		id: string;
		/** Search filter to apply to results */
		filter?: string | null;
		/** Total number of items to return per page */
		page_size?: number | null;
		/** Page token */
		page_token?: string | null;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string | null;
	};
	'pipelines.listSummaries': {
		/** Search filter to apply to results */
		filter?: string | null;
		/** Total number of items to return per page */
		page_size?: number | null;
		/** Page token */
		page_token?: string | null;
		/** Attribute and direction to order items by. E.g. `given_name desc` */
		order_by?: string | null;
	};
	'pipelines.setOutcomeLabels': {
		/** the pipeline identifier */
		id: string;
		/** List of outcome labels to be updated. */
		outcome_labels: Array<{
			/** The status of the deal. This field is required. */
			value: 'ACTIVE' | 'WON' | 'LOST';
			/** The label for the outcome. This field is optional but must have at least one character if provided. */
			label?: string | null;
		}>;
	};
	'pipelines.update': {
		/** the entity identifier */
		id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<string>;
		/** The name of the pipeline. */
		name: string;
	};
	'pipelines.updateDisplayForm': {
		/** the ID of the pipeline containing the form */
		id: string;
		/** Groups of properties to display on the form. */
		groups: Array<{
			/** Determines the order for where this display group shows up on the form. */
			sort_order?: number;
			/** The title of the display group. */
			title: string;
			/** The description of the display group. */
			description?: string;
			/** A list of properties that will be displayed in this group. */
			properties: Array<{
				/** Determines the order for where this display property shows up on the group. */
				sort_order?: number;
				/** Identifies the custom field that is tied to this display property. */
				id?: string;
				/** Indicates whether this display property is a system or custom field. */
				source: 'SYSTEM' | 'CUSTOM';
				/** Represents the domain (e.g., pipeline, contact) that this display property belongs to. */
				system_field_record?: string;
				/** Represents the identifier of the system field that is in that displayProperty. The source of this field will depend on the domain (e. g., "dealName" in pipelines) */
				system_field_id?: string;
				/** The label to display on this property to help users identify it */
				label?: string;
				/** Documentation that explains the purpose of this property */
				description?: string;
				/** More detailed explanation of the property to be shown if a user requests more information about it */
				helper_text?: string;
				/** The value of this property if a value is not explicitly provided */
				default_value?: KeapJsonValue;
				/** Allowed values for this property */
				display_options?: {
					/** The type of display options. This field is required. */
					type:
						| 'ARRAY'
						| 'BOOLEAN'
						| 'DATE_TIME'
						| 'DEFAULT'
						| 'DURATION'
						| 'REF';
					/** Indicates whether the custom field is hidden. */
					hidden: boolean;
					/** The display options for array type custom fields. This field is optional. */
					array_display_options?: {
						/** Indicates if the array is sortable. */
						sortable: boolean;
						/** Display options for the items in the array. This field is required. */
						item_options: KeapJsonValue;
					};
					/** The display options for reference type custom fields. This field is optional. */
					reference_type_display_options?: {
						/** Indicates whether the reference custom field is hidden. */
						hidden?: boolean | null;
						/** The card display options for the reference custom field. This field is optional. */
						card_options?: {
							/** The properties of the card custom field. */
							card_properties?: Array<{
								/** The name of the property. */
								property_name?: string | null;
								/** The display styles associated with the property. */
								styles?: Array<
									| 'QUOTE'
									| 'BOLD'
									| 'ALIGN_END'
									| 'ITALIC'
									| 'LARGE'
									| 'MEDIUM'
									| 'SMALL'
									| 'XS'
									| 'CENTER'
									| 'HYPHENATED'
									| 'LABELED'
								> | null;
							}> | null;
						} | null;
						/** The title property for the reference custom field. */
						title_property?: string | null;
						/** The description property for the reference custom field. */
						description_property?: string | null;
						/** The display type for the reference custom field. This field is optional. */
						reference_display_type?: 'CARD' | 'DROPDOWN' | null;
						/** The empty state content for the reference custom field. This field is optional. */
						empty_state?: {
							/** The list of titles for the empty state. */
							title: Array<string>;
							/** The list of descriptions for the empty state. */
							description: Array<string>;
						} | null;
						/** The component name for the reference custom field. */
						component_name?: string | null;
					};
					/** The display options for date and time type custom fields. This field is optional. */
					date_time_display_options?: {
						/** Indicates whether past dates are allowed. */
						allow_past_dates?: boolean | null;
						/** Indicates whether future dates are allowed. */
						allow_future_dates?: boolean | null;
					};
					/** The display options for boolean type custom fields. This field is optional. */
					boolean_display_options?: {
						/** The display type for the boolean custom field. This field is required. */
						display_type: 'RADIO' | 'CHECKBOX' | 'TOGGLE' | 'TOGGLE_BUTTON';
					};
					/** The display options for duration type custom fields. This field is optional. */
					duration?: {
						/** The list of duration units for the custom field. This field is optional. */
						duration_units?: Array<
							'MINUTES' | 'HOURS' | 'DAYS' | 'MONTHS' | 'YEARS'
						>;
					};
				};
			}>;
		}>;
	};
	'productCategories.assignProducts': {
		category_id: string;
		product_ids: Array<string>;
	};
	'productCategories.create': {
		/** The category name */
		name: string;
		/** Display order of the category */
		display_order_index?: number;
		/** Parent category ID for subcategories */
		parent_category_id?: string;
	};
	'productCategories.createImage': {
		category_id: string;
		/** File to upload */
		file: FileInput;
	};
	'productCategories.delete': {
		category_id: string;
	};
	'productCategories.deleteImage': {
		category_id: string;
	};
	'productCategories.get': {
		category_id: string;
	};
	'productCategories.list': {
		/** Filter to apply, allowed fields are: - (String) `product_id` - (String) `name` - Wildcard matching allowed - (Number) `product_category_id` - supports comparison operators: `==`,`!=`, `>`, `<`, `>=`, `<=` You will need to apply the `==` operator to check the equality of one of the filters with… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` One of the following directions: - `asc` - `desc` */
		order_by?: 'id' | 'id asc' | 'id desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'productCategories.listAssignedProducts': {
		/** Filter to apply, allowed fields are: - (List[String]) `product_ids` - (List[String]) `product_category_ids` The plugin refuses a term on any other field. */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `product_category_id` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'product_category_id'
			| 'product_category_id asc'
			| 'product_category_id desc';
		/** Total number of items to return per page */
		page_size?: number;
	};
	'productCategories.update': {
		category_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'name' | 'display_order_index' | 'parent_category_id'>;
		/** The category name */
		name?: string;
		/** Display order of the category */
		display_order_index?: number;
		/** Parent category ID for subcategories */
		parent_category_id?: string;
	};
	'productInterestBundles.create': {
		/** Product interest bundle name */
		name: string;
		/** Product interest bundle description */
		description: string;
	};
	'productInterestBundles.createInterest': {
		id: string;
		/** The product interest type. */
		type: 'PRODUCT' | 'SUBSCRIPTION_PLAN';
		/** The `product_id` (when the `type` is set to `PRODUCT`) or the `subscription_plan_id` (when the `type` is set to `SUBSCRIPTION_PLAN`). */
		entity_id: string;
		/** The price per unit of the product. */
		price: number;
		/** Defaults to `1`. */
		quantity?: number;
		/** Defaults to `0`. */
		discount_percent?: number;
	};
	'productInterestBundles.delete': {
		id: string;
	};
	'productInterestBundles.deleteInterest': {
		id: string;
		interest_id: string;
	};
	'productInterestBundles.get': {
		id: string;
	};
	'productInterestBundles.list': {
		/** Filter to apply, allowed fields are: - (String) `name` The plugin refuses a term on any other field. */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` One of the following directions: - `asc` - `desc` */
		order_by?: 'name' | 'name asc' | 'name desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'productInterestBundles.update': {
		id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'name' | 'description'>;
		/** Product interest bundle name */
		name?: string;
		/** Product interest bundle description */
		description?: string;
	};
	'productInterestBundles.updateInterest': {
		id: string;
		interest_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'quantity' | 'price' | 'discount_percent'>;
		/** The price per unit of the product. */
		price?: number;
		/** The quantity of product. */
		quantity?: number;
		/** The percent to discount the product. */
		discount_percent?: number;
	};
	'products.adjustInventory': {
		/** product_id */
		product_id: string;
		type?: 'INCREASE' | 'DECREASE';
		quantity?: number;
	};
	'products.create': {
		/** Product name */
		name: string;
		/** Product SKU */
		sku?: string;
		/** The product price. The value is in the currency's smallest unit. e.g. $12.50 is 1250. Must be greater than or equal to 0. */
		price: number;
		/** True means active, False means inactive */
		active?: boolean;
		/** Product long description */
		description?: string;
		/** If the product requires shipping */
		shippable?: boolean;
		/** The product weight. Must be greater than or equal to 0. */
		weight?: number;
		/** Whether or not the product should be taxed */
		taxable?: boolean;
		/** The inventory details for this product */
		inventory?: KeapProductInventoryDetailInput;
		/** Product short description */
		short_description: string;
		/** If the product is a subscription-only product */
		subscription_only?: boolean;
		/** If the product should not be shown in the storefront */
		storefront_hidden?: boolean;
		/** If country-based taxes should be applied to this product */
		country_taxable?: boolean;
		/** If state-based taxes should be applied to this product */
		state_taxable?: boolean;
		/** If city-based taxes should be applied to this product */
		city_taxable?: boolean;
		top_html?: string;
		bottom_html?: string;
		is_package?: boolean;
		needs_digital_delivery?: boolean;
		delivery_description?: string;
	};
	'products.createImage': {
		/** The product ID */
		product_id: string;
		/** Set to 'true' if the product image should also be used in legacy cart features. Only one image is allowed. If an image already exists, it will be replaced by the current image. */
		legacy?: boolean;
		/** The image file to upload */
		file: FileInput;
	};
	'products.createOption': {
		/** product_id */
		product_id: string;
		/** Whether this option is required for product purchase. */
		required?: boolean;
		/** The type of option. Possible valid values are LIST and TEXT. */
		option_type: 'LIST' | 'TEXT';
		/** The displayable name of the option (e.g. Size). Cannot be whitespace only. */
		option_label?: string;
		/** The order in which this option will be displayed among other options. Minimum is 0. Lower values indicate higher priority in order. */
		display_order?: number;
		/** Appears only for option_type of LIST. A fixed list of available selectable items for this product option. */
		list_items?: Array<KeapCreateProductOptionListOptionInput>;
		/** The option is a user-defined free-form field. The settings define the restrictions on what can be entered. */
		text_rules?: KeapCreateProductOptionTextOptionInput;
	};
	'products.createOptionListItem': {
		/** product_id */
		product_id: string;
		/** product_option_id */
		product_option_id: string;
		items: Array<KeapCreateProductOptionListOptionInput>;
	};
	'products.createSubscriptionPlan': {
		product_id: string;
		/** Whether the subscription plan is active. */
		active?: boolean;
		/** The frequency of the subscription plan. Must be greater than 0. Default is 1. */
		frequency?: number;
		/** Allow prorating of the subscription plan. */
		allow_prorating?: boolean;
		/** The cycle type of the subscription plan. */
		cycle_type: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';
		/** The order that this plan will be displayed to the user. Lower values indicate higher priority in order. */
		display_order_index?: number;
		/** The price of the subscription plan in the smallest currency unit. Must be greater than or equal to 0. */
		plan_price: number;
		/** How many cycles the subscription plan will have. 0 means infinite. */
		total_cycles?: number;
	};
	'products.delete': {
		/** product_id */
		product_id: string;
	};
	'products.deleteImage': {
		/** product_id */
		product_id: string;
	};
	'products.deleteOption': {
		/** product_id */
		product_id: string;
		/** product_option_id */
		product_option_id: string;
	};
	'products.deleteOptionListItem': {
		/** product_id */
		product_id: string;
		/** product_option_id */
		product_option_id: string;
		/** item_id */
		item_id: string;
	};
	'products.deleteSubscriptionPlan': {
		/** product_id */
		product_id: string;
		/** subscription_plan_id */
		subscription_plan_id: string;
	};
	'products.get': {
		/** product_id */
		product_id: string;
	};
	'products.getLegacyImageData': {
		/** product_id */
		product_id: string;
	};
	'products.getOption': {
		/** product_id */
		product_id: string;
		/** product_option_id */
		product_option_id: string;
	};
	'products.getSubscriptionPlan': {
		/** product_id */
		product_id: string;
		/** subscription_plan_id */
		subscription_plan_id: string;
	};
	'products.list': {
		/** Filter to apply, allowed fields are: - (String) `name` - Wildcard matching allowed - (String) `sku` - Wildcard matching allowed - (String) `description` - Wildcard matching allowed - (String) `short_description` - Wildcard matching allowed - (String) `product_id` - supports comparison operators:… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `sku` - `last_updated_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'sku'
			| 'sku asc'
			| 'sku desc'
			| 'last_updated_time'
			| 'last_updated_time asc'
			| 'last_updated_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'products.listOptions': {
		/** product_id */
		product_id: string;
	};
	'products.listSubscriptionPlans': {
		/** Filter to apply, allowed fields are: - (Boolean) `active`: true or false - (BillingCycle) `cycle_type`: DAILY, WEEKLY, MONTHLY, YEARLY You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For the filters… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `product_id` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'product_id'
			| 'product_id asc'
			| 'product_id desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
		/** product_id */
		product_id: string;
	};
	'products.listSync': {
		/** The `sync_token` of the last answer. Leave it out on the first call. */
		sync_token?: string;
		/** How many products to return. */
		limit?: number;
		/** How many products to skip. */
		offset?: number;
	};
	'products.update': {
		/** product_id */
		product_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'active'
			| 'name'
			| 'description'
			| 'price'
			| 'sku'
			| 'shippable'
			| 'short_description'
			| 'subscription_only'
			| 'storefront_hidden'
			| 'weight'
			| 'taxable'
			| 'country_taxable'
			| 'city_taxable'
			| 'state_taxable'
			| 'inventory_limit'
			| 'out_of_stock_enabled'
			| 'email_for_inventory_notifications'
			| 'top_html'
			| 'bottom_html'
			| 'is_package'
			| 'needs_digital_delivery'
			| 'delivery_description'
		>;
		/** Product name */
		name?: string;
		/** Product SKU */
		sku?: string;
		/** The product price. The value is in the currency's smallest unit. e.g. $12.50 is 1250. Must be greater than or equal to 0. */
		price?: number;
		/** True means active, False means inactive */
		active?: boolean;
		/** Product long description */
		description?: string;
		/** If the product requires shipping */
		shippable?: boolean;
		/** The product weight. Must be greater than or equal to 0. */
		weight?: number;
		/** Whether or not the product should be taxed */
		taxable?: boolean;
		/** Product short description */
		short_description?: string;
		/** If the product is a subscription-only product */
		subscription_only?: boolean;
		/** If the product should not be shown in the storefront */
		storefront_hidden?: boolean;
		/** If country-based taxes should be applied to this product */
		country_taxable?: boolean;
		/** If state-based taxes should be applied to this product */
		state_taxable?: boolean;
		/** If city-based taxes should be applied to this product */
		city_taxable?: boolean;
		/** The inventory limit for this product. Must be greater than or equal to 0. */
		inventory_limit?: number;
		/** The flag to enable out of stock inventory */
		out_of_stock_enabled?: boolean;
		/** The email address for notifications about inventory */
		email_for_inventory_notifications?: string;
		top_html?: string;
		bottom_html?: string;
		is_package?: boolean;
		needs_digital_delivery?: boolean;
		delivery_description?: string;
	};
	'products.updateOption': {
		/** product_id */
		product_id: string;
		/** product_option_id */
		product_option_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'option_label'
			| 'display_order'
			| 'required'
			| 'minimum_characters'
			| 'maximum_characters'
			| 'allow_spaces'
			| 'only_starts_with'
			| 'only_ends_with'
			| 'only_contains'
			| 'error_message'
		>;
		/** Whether this option is required for product purchase. */
		required?: boolean;
		/** The displayable name of the option (e.g. Size). Cannot be whitespace only. */
		option_label?: string;
		/** The order in which this option will be displayed among other options. Minimum is 0. Lower values indicate higher priority in order. */
		display_order?: number;
		/** Used only for option_type of `TEXT`. Minimum allowable characters. Minimum is 0. */
		minimum_characters?: number;
		/** Used only for option_type of `TEXT`. Maximum allowable characters. Minimum is 0. */
		maximum_characters?: number;
		/** Used only for option_type of `TEXT`. Whether or not to allow whitespace in the text. */
		allow_spaces?: boolean;
		/** Used only for option_type of `TEXT`. Restricts the text to start with certain character types. Valid values are NONE, LETTER, DIGIT, BOTH. */
		only_starts_with?: 'NONE' | 'LETTER' | 'DIGIT' | 'BOTH';
		/** Used only for option_type of `TEXT`. Restricts the text to end with certain character types. Valid values are NONE, LETTER, DIGIT, BOTH. */
		only_ends_with?: 'NONE' | 'LETTER' | 'DIGIT' | 'BOTH';
		/** Used only for option_type of `TEXT`. Restricts the text to contain certain character types. Valid values are NONE, LETTER, DIGIT, BOTH. */
		only_contains?: 'NONE' | 'LETTER' | 'DIGIT' | 'BOTH';
		/** Used only for option_type of `TEXT`. An error message to display if any rules are broken. Cannot be whitespace only. */
		error_message?: string;
	};
	'products.updateOptionListItem': {
		/** product_id */
		product_id: string;
		/** product_option_id */
		product_option_id: string;
		/** item_id */
		item_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			'item_label' | 'item_code' | 'item_display_order' | 'price_adjustment'
		>;
		/** The displayable name of the option item. Cannot be whitespace only. */
		item_label?: string;
		/** An internal code (e.g. sku) to associate the item option. */
		item_code?: string;
		/** The order in which this item will be displayed among other items. Minimum is 0. Lower values indicate higher priority in order. */
		item_display_order?: number;
		/** An amount to adjust to the product price is selected. Negative value indicates subtraction from price. */
		price_adjustment?: number;
	};
	'products.updateSubscriptionPlan': {
		/** product_id */
		product_id: string;
		/** subscription_plan_id */
		subscription_plan_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'active'
			| 'allow_prorating'
			| 'cycle_type'
			| 'display_order_index'
			| 'frequency'
			| 'plan_price'
			| 'total_cycles'
		>;
		/** Whether the subscription plan is active. */
		active?: boolean;
		/** The frequency of the subscription plan. Must be greater than 0. */
		frequency?: number;
		/** Allow prorating of the subscription plan. */
		allow_prorating?: boolean;
		/** The cycle type of the subscription plan. */
		cycle_type: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';
		/** The order that this plan will be displayed to the user. */
		display_order_index?: number;
		/** The price of the subscription plan in the smallest currency unit. Must be greater than or equal to 0. */
		plan_price: number;
		/** How many cycles the subscription plan will have. 0 means infinite. */
		total_cycles?: number;
	};
	'referrals.create': {
		/** The referral description. */
		description?: string;
		/** The source for the referral. */
		source?: string;
		/** The referral's contact ID. */
		contact_id: string;
		/** The referring affiliate ID. */
		referral_partner_id?: string;
		/** The time of the referral. */
		referral_time?: string;
		/** When the referral expires. */
		expiration_time?: string;
		/** The IP address of the referral. */
		ip_address?: string;
		/** The referral type. */
		referral_type?: 'COOKIE' | 'MANUAL' | 'PERMANENT';
	};
	'referrals.list': {
		/** Filter to apply, allowed fields are: - (String) `referral_partner_id` - Allowable operators: "==", "<=", "<", ">=", ">", "!=" - (String) `contact_id` - Allowable operators: "==", "<=", "<", ">=", ">", "!=" - (String) `source` - Wildcard matching allowed - (String) `description` - Wildcard… */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `referral_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'referral_time'
			| 'referral_time asc'
			| 'referral_time desc';
		/** Total number of items to return per page */
		page_size?: number;
	};
	'reports.get': {
		/** The unique identifier of the report (Saved Search) */
		report_id: string;
	};
	'reports.getModel': {
		/** The unique identifier of the report (Saved Search) */
		report_id: string;
	};
	'reports.list': {
		/** Filter to apply, allowed fields are: - (String) `name` - (DateTime) `since_created_time` - (DateTime) `until_created_time` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. For the filters listed above,… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `created_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'created_time'
			| 'created_time asc'
			| 'created_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'reports.run': {
		/** The unique identifier of the report (Saved Search) to execute */
		report_id: string;
		/** `page_token` of the runReportRequest. */
		page_token?: string;
		/** `order_by` of the runReportRequest. */
		order_by?: string;
		/** `page_size` of the runReportRequest. */
		page_size?: number;
		/** `fields` of the runReportRequest. */
		fields?: string;
	};
	'sales.getTransaction': {
		/** The transaction id. */
		transactionId: number;
	};
	'sales.listPayments': {
		/** Filter to apply, allowed fields are: - (String) `id` - Allowable operators: "==",">",">=","<","<=" - (List[String]) `ids` - (String) `amount` - Allowable operators: "==","<=", "<", ">=", ">", "!=" - (String) `order_id` - (List[String]) `order_ids` - (String) `contact_id` - (String) `since_time`… */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `amount` - `payment_time` - `contact_id` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'amount'
			| 'amount asc'
			| 'amount desc'
			| 'payment_time'
			| 'payment_time asc'
			| 'payment_time desc'
			| 'contact_id'
			| 'contact_id asc'
			| 'contact_id desc';
		/** Total number of items to return per page */
		page_size?: number;
	};
	'sales.listTransactions': {
		/** Filter to apply, allowed fields are: - (String) `amount` - Allowable operators: "==","<=", "<", ">=", ">", "!=" - (String) `order_id` - (String) `contact_id` - (String) `since_time` - (String) `until_time` - (String) `merchant_account_id` - (String) `merchant_account_type` - (String) `status` -… */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `amount` - `transaction_time` - `contact_id` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'amount'
			| 'amount asc'
			| 'amount desc'
			| 'transaction_time'
			| 'transaction_time asc'
			| 'transaction_time desc'
			| 'contact_id'
			| 'contact_id asc'
			| 'contact_id desc';
		/** Total number of items to return per page */
		page_size?: number;
	};
	'sales.setDefaultMerchant': {
		id: string;
	};
	'settings.getApplicationConfiguration': {
		/** By default, only application data is returned. In addition to that, data is returned for the fields that are mentioned in the query. */
		fields?: Array<
			| 'AFFILIATE'
			| 'APPOINTMENT'
			| 'CONTACT'
			| 'ECOMMERCE'
			| 'EMAIL'
			| 'FORMS'
			| 'FULFILLMENT'
			| 'INVOICE'
			| 'NOTE'
			| 'OPPORTUNITY'
			| 'TASK'
			| 'TEMPLATE'
		>;
	};
	'settings.getContactOptionTypes': Record<string, never>;
	'settings.isApplicationEnabled': Record<string, never>;
	'shipping.listMethods': Record<string, never>;
	'subscriptions.cancel': {
		subscription_id: string;
		/** The reason for cancelling the subscription. */
		reason?: string;
	};
	'subscriptions.create': {
		/** The subscription quantity. Must be 1 or greater. Default is 1. */
		quantity?: number;
		/** If the subscription is active or not. Default is true */
		active?: boolean;
		/** Id of the contact to create the subscription for. */
		contact_id: string;
		/** Id of the product subscription plan. */
		subscription_plan_id: string;
		/** The billing amount. Must be 0 or greater. Default is the price in the product subscription plan. */
		billing_amount?: number;
		/** If the subscription should auto charge on the next billing date. Default is true. */
		auto_charge?: boolean;
		/** Maximum number of charge attempts. Must be 1 or greater. Default is the configured [Max Retries] value. */
		max_charge_attempts?: number;
		/** Number of days between charge attempts. Must be 1 or greater. Default is the configured [Num Days Between Retries] value. */
		days_between_retries?: number;
		/** The first day the subscription will bill. Must not be in the past. Default is today. */
		start_date?: string;
		/** Id associated with the payment method. Default is the contact's most recently used card, if auto charge is true. Default is 0 otherwise. */
		payment_method_id?: string;
		/** Only works if the product associated with the product subscription is taxable. Default is false. */
		allow_tax?: boolean;
		/** If true, it will disable the check to see if there is already an identical subscription for the contact. Default is false. */
		allow_duplicate?: boolean;
		/** The affiliate id for the lead of the subscription. Default is 0. */
		lead_affiliate_id?: string;
		/** The affiliate id for the sale of the subscription. Default is 0. */
		sale_affiliate_id?: string;
		/** The shipping address for the subscription. */
		shipping_address?: KeapAddressRequestInput;
		/** The promo code for the subscription. */
		promo_code?: string;
		/** The shipping option ID for the subscription. */
		shipping_option_id?: string;
		/** The reason the subscription is no longer active. */
		reason_stopped?: string;
		/** List of custom field values to apply to this subscription */
		custom_fields?: Array<KeapCustomFieldValueInput>;
	};
	'subscriptions.createCustomField': {
		label: string;
		options?: Array<KeapCreateCustomFieldOptionRequestInput>;
		field_type:
			| 'CURRENCY'
			| 'DATE'
			| 'DATE_TIME'
			| 'DAY_OF_WEEK'
			| 'DECIMAL_NUMBER'
			| 'DRILLDOWN'
			| 'DROPDOWN'
			| 'EMAIL'
			| 'LIST_BOX'
			| 'MONTH'
			| 'NAME'
			| 'PERCENT'
			| 'PHONE_NUMBER'
			| 'RADIO'
			| 'SOCIAL_SECURITY_NUMBER'
			| 'STATE'
			| 'TEXT'
			| 'TEXT_AREA'
			| 'USER'
			| 'USER_LIST_BOX'
			| 'WEBSITE'
			| 'WHOLE_NUMBER'
			| 'YEAR'
			| 'YES_NO';
		/** An optional tab group to place the field under in the interface. If not specified, will default to the 'Custom Fields' tab. */
		group_id?: string;
		/** An optional user group to choose from when selecting values for User or UserListBox fields. */
		user_group_id?: string;
	};
	'subscriptions.createCustomFieldGroup': {
		name?: string;
		tab_id?: string;
	};
	'subscriptions.createCustomFieldTab': {
		name?: string;
	};
	'subscriptions.deleteCustomField': {
		custom_field_id: string;
	};
	'subscriptions.deleteCustomFieldGroup': {
		group_id: string;
	};
	'subscriptions.deleteCustomFieldTab': {
		tab_id: string;
	};
	'subscriptions.get': {
		subscription_id: string;
	};
	'subscriptions.getCustomFieldGroup': {
		group_id: string;
	};
	'subscriptions.getCustomFieldTab': {
		tab_id: string;
	};
	'subscriptions.getModel': Record<string, never>;
	'subscriptions.invoice': {
		subscription_id: string;
	};
	'subscriptions.list': {
		/** Filter to apply, allowed fields are: - (String) `contact_id` - (String) `subscription_plan_id` - (String) `status` - (String) `id` - Allowable operators: "==", "<=", "<", ">=", ">", "!=" - (String) `billing_amount` - Allowable operators: "==", "<=", "<", ">=", ">", "!=" - (List[String]) `ids` -… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `contact_id` - `subscription_plan_id` - `modification_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'contact_id'
			| 'contact_id asc'
			| 'contact_id desc'
			| 'subscription_plan_id'
			| 'subscription_plan_id asc'
			| 'subscription_plan_id desc'
			| 'modification_time'
			| 'modification_time asc'
			| 'modification_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'subscriptions.listCustomFieldGroups': {
		/** Optional tab id to scope groups to a single tab */
		tab_id?: string;
	};
	'subscriptions.listCustomFieldTabs': Record<string, never>;
	'subscriptions.update': {
		subscription_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'contact_id'
			| 'subscription_plan_id'
			| 'quantity'
			| 'billing_amount'
			| 'auto_charge'
			| 'max_charge_attempts'
			| 'days_between_retries'
			| 'active'
			| 'billing_frequency'
			| 'billing_cycle'
			| 'next_bill_date'
			| 'end_date'
			| 'payment_method_id'
			| 'allow_tax'
			| 'lead_affiliate_id'
			| 'sale_affiliate_id'
			| 'promo_code'
			| 'shipping_option_id'
			| 'reason_stopped'
			| 'shipping_address'
			| 'custom_fields'
		>;
		/** The subscription quantity. Must be 1 or greater. */
		quantity?: number;
		/** If the subscription is active or not. */
		active?: boolean;
		/** Id of the contact associated with the subscription. */
		contact_id?: string;
		/** Id of the product subscription plan. */
		subscription_plan_id?: string;
		/** The billing amount. Must be 0 or greater. */
		billing_amount?: number;
		/** If the subscription should auto charge on the next billing date. */
		auto_charge?: boolean;
		/** Maximum number of charge attempts. Must be 1 or greater. */
		max_charge_attempts?: number;
		/** Number of days between charge attempts. Must be 1 or greater. */
		days_between_retries?: number;
		/** The number of days between billing cycles. Must be 1 or greater. */
		billing_frequency?: number;
		/** The billing cycle for the subscription. */
		billing_cycle?: 'YEAR' | 'MONTH' | 'WEEK' | 'DAY';
		/** The next date the subscription will bill. Must not be in the past. */
		next_bill_date?: string;
		/** The date the subscription will end. Must not be in the past. */
		end_date?: string;
		/** Id associated with the payment method. */
		payment_method_id?: string;
		/** Only works if the product associated with the product subscription is taxable. */
		allow_tax?: boolean;
		/** The affiliate id for the lead of the subscription. */
		lead_affiliate_id?: string;
		/** The affiliate id for the sale of the subscription. */
		sale_affiliate_id?: string;
		/** The shipping address for the subscription. */
		shipping_address?: KeapAddressRequestInput;
		/** The promo code for the subscription. */
		promo_code?: string;
		/** The shipping option ID for the subscription. */
		shipping_option_id?: string;
		/** The reason the subscription is no longer active. */
		reason_stopped?: string;
		/** List of custom field values to apply to this subscription */
		custom_fields?: Array<KeapCustomFieldValueInput>;
	};
	'subscriptions.updateCustomField': {
		custom_field_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'group_id' | 'label' | 'options'>;
		label?: string;
		options?: Array<KeapCustomFieldOptionInput>;
		group_id: string;
	};
	'subscriptions.updateCustomFieldGroup': {
		group_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'tab_id' | 'order'>;
		name?: string;
		order?: number;
		tab_id?: string;
	};
	'subscriptions.updateCustomFieldTab': {
		tab_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'order'>;
		name?: string;
		order?: number;
	};
	'tags.applyToContacts': {
		tag_id: string;
		/** The IDs of the contacts to apply/remove the tag to/from */
		contact_ids: Array<string>;
	};
	'tags.countContacts': {
		/** The ID of the tag whose contacts are counted */
		tag_id: string;
		/** Filter to apply, allowed fields are: - (String) `given_name` - (String) `family_name` - (String) `email` - (String) `since_applied_time` - (String) `until_applied_time` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded… */
		filter?: string;
	};
	'tags.create': {
		/** Name of the tag, up to 255 characters will be saved */
		name?: string;
		/** Description of the tag */
		description?: string;
		/** Category of the tag. If not provided, the tag will not be assigned to a category. */
		category?: KeapCategoryReferenceInput;
	};
	'tags.createCategory': {
		/** The name of the tag category, must be unique */
		name?: string;
		/** A description of the tag category */
		description?: string;
	};
	'tags.delete': {
		tag_id: string;
	};
	'tags.deleteCategory': {
		tag_category_id: string;
	};
	'tags.get': {
		tag_id: string;
	};
	'tags.getCategory': {
		tag_category_id: string;
	};
	'tags.list': {
		/** Filter to apply, allowed fields are: - (String) `name` - (String) `description` - (String) `category_id` - (String) `tag_ids` - (String) `since_create_time` - (String) `until_create_time` - (String) `since_update_time` - (String) `until_update_time` You will need to apply the `==` operator to… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `create_time` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'tags.listCategories': {
		/** Filter to apply, allowed fields are: - (String) `name` - (String) `description` - (String) `since_create_time` - (String) `until_create_time` - (String) `since_update_time` - (String) `until_update_time` You will need to apply the `==` operator to check the equality of one of the filters with… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `create_time` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'tags.listCompanies': {
		/** Filter to apply, allowed fields are: - (String) `company_name` - (String) `email` - (String) `since_applied_time` - (String) `until_applied_time` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded form `%3D%3D`. If NONE is… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `company_name` - `email` - `applied_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'company_name'
			| 'company_name asc'
			| 'company_name desc'
			| 'email'
			| 'email asc'
			| 'email desc'
			| 'applied_time'
			| 'applied_time asc'
			| 'applied_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
		tag_id: string;
	};
	'tags.listContactAssociations': {
		/** Filter to apply (at least one is required). Allowed fields: - (List[String]) `tag_ids` (max 100) - (ISO-8601) `since_applied_time` - (ISO-8601) `until_applied_time` The plugin refuses a term on any other field. */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items (best-effort for cross-collection reads). Field: - `applied_time` Direction: - `asc` - `desc` Field and direction are space-separated, e.g. `applied_time desc`. */
		order_by?: string;
		/** Total number of items to return per page */
		page_size?: number;
	};
	'tags.listContacts': {
		/** Filter to apply, allowed fields are: - (String) `given_name` - (String) `family_name` - (String) `email` - (String) `since_applied_time` - (String) `until_applied_time` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `given_name` - `family_name` - `email` - `applied_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'given_name'
			| 'given_name asc'
			| 'given_name desc'
			| 'family_name'
			| 'family_name asc'
			| 'family_name desc'
			| 'email'
			| 'email asc'
			| 'email desc'
			| 'applied_time'
			| 'applied_time asc'
			| 'applied_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
		tag_id: string;
	};
	'tags.removeFromContacts': {
		tag_id: string;
		/** The IDs of the contacts to apply/remove the tag to/from */
		contact_ids: Array<string>;
	};
	'tags.update': {
		tag_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'name' | 'description' | 'category'>;
		/** Name of the tag, up to 255 characters will be saved */
		name?: string;
		/** Description of the tag */
		description?: string;
		/** Category of the tag. If not provided, the tag will not be assigned to a category. */
		category?: KeapCategoryReferenceInput;
	};
	'tags.updateCategory': {
		tag_category_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'name' | 'description'>;
		/** The name of the tag category, must be unique */
		name?: string;
		/** A description of the tag category */
		description?: string;
	};
	'taskAppointments.list': {
		/** Filter to apply. Allowed fields: - `contact_id`, `user_id` - `start_time`, `end_time`, `create_time`, `update_time` - ISO 8601 date/time - Custom field names - reference a custom field by its name (e.g. `priority`, `location_type`). Standard field names take precedence over a custom field… */
		filter?: string;
		/** Page token */
		page_token?: string;
		/** Attribute and direction to order items. One of the following fields: - `start_time` - `end_time` - `create_time` - `update_time` One of the following directions: - `asc` - `desc` Example: `order_by=start_time asc` If omitted, appointments are returned in a stable default order (ascending by… */
		order_by?:
			| 'start_time'
			| 'start_time asc'
			| 'start_time desc'
			| 'end_time'
			| 'end_time asc'
			| 'end_time desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
	};
	'tasks.create': {
		/** Comma-delimited list of optional Task properties to include in the response. Allowed values: custom_fields */
		fields?: Array<'custom_fields'>;
		/** Task title */
		title?: string;
		/** Task description */
		description?: string;
		/** Task type */
		type?: string;
		/** Task priority */
		priority?: 'CRITICAL' | 'ESSENTIAL' | 'NONESSENTIAL';
		/** Whether task is completed */
		completed?: boolean;
		/** Completion timestamp (ISO-8601) */
		completion_time?: string;
		/** Due date/time (ISO-8601) */
		due_time?: string;
		/** Value in minutes before start_date to show pop-up reminder. */
		remind_time_mins?: 5 | 10 | 15 | 30 | 60 | 120 | 240 | 480 | 1440 | 2880;
		/** Assigned user ID */
		assigned_to_user_id: string;
		/** Associated contact ID */
		contact_id?: string;
		/** Associated opportunity ID */
		opportunity_id?: string;
		/** Whether the task has been accepted. */
		accepted?: boolean;
		/** Custom field values for the task. An empty array resets all custom fields to their defaults. */
		custom_fields?: Array<KeapCustomFieldValueObjectInput>;
	};
	'tasks.createCustomField': {
		label: string;
		options?: Array<KeapCreateCustomFieldOptionRequestInput>;
		field_type:
			| 'CURRENCY'
			| 'DATE'
			| 'DATE_TIME'
			| 'DAY_OF_WEEK'
			| 'DECIMAL_NUMBER'
			| 'DRILLDOWN'
			| 'DROPDOWN'
			| 'EMAIL'
			| 'LIST_BOX'
			| 'MONTH'
			| 'NAME'
			| 'PERCENT'
			| 'PHONE_NUMBER'
			| 'RADIO'
			| 'SOCIAL_SECURITY_NUMBER'
			| 'STATE'
			| 'TEXT'
			| 'TEXT_AREA'
			| 'USER'
			| 'USER_LIST_BOX'
			| 'WEBSITE'
			| 'WHOLE_NUMBER'
			| 'YEAR'
			| 'YES_NO';
		/** An optional tab group to place the field under in the interface. If not specified, will default to the 'Custom Fields' tab. */
		group_id?: string;
		/** An optional user group to choose from when selecting values for User or UserListBox fields. */
		user_group_id?: string;
	};
	'tasks.createCustomFieldGroup': {
		name?: string;
		tab_id?: string;
	};
	'tasks.createCustomFieldTab': {
		name?: string;
	};
	'tasks.delete': {
		task_id: string;
	};
	'tasks.deleteCustomField': {
		custom_field_id: string;
	};
	'tasks.deleteCustomFieldGroup': {
		group_id: string;
	};
	'tasks.deleteCustomFieldTab': {
		tab_id: string;
	};
	'tasks.get': {
		task_id: string;
		/** Comma-delimited list of optional Task properties to include in the response. Allowed values: custom_fields */
		fields?: Array<'custom_fields'>;
	};
	'tasks.getCustomFieldGroup': {
		group_id: string;
	};
	'tasks.getCustomFieldTab': {
		tab_id: string;
	};
	'tasks.getModel': Record<string, never>;
	'tasks.list': {
		/** Filter to apply, allowed fields are: - (String) `contact_id` - (String) `has_due_date` - (String) `is_completed` - (String) `user_id` - (String) `opportunity_id` - (String) `task_ids` - (String) `priority` — one of `CRITICAL`, `ESSENTIAL`, `NONESSENTIAL` - (String) `since_time` - (String)… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `id` - `create_time` - `due_time` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'id'
			| 'id asc'
			| 'id desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'due_time'
			| 'due_time asc'
			| 'due_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
		/** Comma-delimited list of optional Task properties to include in the response. Allowed values: custom_fields */
		fields?: Array<'custom_fields'>;
	};
	'tasks.listCustomFieldGroups': {
		/** Optional tab id to scope groups to a single tab */
		tab_id?: string;
	};
	'tasks.listCustomFieldTabs': Record<string, never>;
	'tasks.update': {
		task_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'id'
			| 'title'
			| 'description'
			| 'type'
			| 'priority'
			| 'completion_time'
			| 'due_time'
			| 'remind_time_mins'
			| 'assigned_to_user_id'
			| 'last_updated_by_user_id'
			| 'contact_id'
			| 'opportunity_id'
			| 'accepted'
			| 'completed'
			| 'custom_fields'
		>;
		/** Comma-delimited list of optional Task properties to include in the response. Allowed values: custom_fields */
		fields?: Array<'custom_fields'>;
		/** Task title */
		title?: string;
		/** Task description */
		description?: string;
		/** Task type */
		type?: string;
		/** Task priority */
		priority?: 'CRITICAL' | 'ESSENTIAL' | 'NONESSENTIAL';
		/** Whether task is completed */
		completed?: boolean;
		/** Completion timestamp (ISO-8601) */
		completion_time?: string;
		/** Due date/time (ISO-8601) */
		due_time?: string;
		/** Value in minutes before start_date to show pop-up reminder. */
		remind_time_mins?: 5 | 10 | 15 | 30 | 60 | 120 | 240 | 480 | 1440 | 2880;
		/** Assigned user ID */
		assigned_to_user_id?: string;
		/** Associated contact ID */
		contact_id?: string;
		/** Associated opportunity ID */
		opportunity_id?: string;
		/** Whether the task has been accepted. Defaults to false */
		accepted?: boolean;
		/** Custom field values for the task. An empty array resets all custom fields to their defaults. */
		custom_fields?: Array<KeapCustomFieldValueObjectInput>;
	};
	'tasks.updateCustomField': {
		custom_field_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<'group_id' | 'label' | 'options'>;
		label?: string;
		options?: Array<KeapCustomFieldOptionInput>;
		group_id: string;
	};
	'tasks.updateCustomFieldGroup': {
		group_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'tab_id' | 'order'>;
		name?: string;
		order?: number;
		tab_id?: string;
	};
	'tasks.updateCustomFieldTab': {
		tab_id: string;
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask: Array<'name' | 'order'>;
		name?: string;
		order?: number;
	};
	'userGroups.get': {
		user_group_id: string;
	};
	'userGroups.list': Record<string, never>;
	'users.create': {
		email: string;
		partner?: boolean;
		admin?: boolean;
		given_name: string;
	};
	'users.get': {
		user_id: string;
	};
	'users.getSignature': {
		user_id: string;
	};
	'users.list': {
		/** Filter to apply, allowed fields are: - (String) `email` - (String) `given_name` - (Boolean) `include_inactive` - (Boolean) `include_partners` - (Set[String]) `user_ids` You will need to apply the `==` operator to check the equality of one of the filters with your searched word, in the encoded… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `create_time` - `email` - `name` (sorts by family name / last name; uses User ID as tiebreaker for stable pagination) One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'email'
			| 'email asc'
			| 'email desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
	'users.update': {
		/** The fields to change. Only these are updated and the rest are kept (Keap: "If set, only the provided properties will be updated and others will be skipped"); a list field named here is replaced as a whole. */
		update_mask?: Array<
			| 'address'
			| 'company_name'
			| 'email_address'
			| 'family_name'
			| 'fax_numbers'
			| 'given_name'
			| 'job_title'
			| 'phone_numbers'
			| 'time_zone'
			| 'website'
		>;
		user_id: string;
		/** The user's address */
		address?: KeapAddressInput;
		/** The user's job title */
		title?: string;
		/** The user's website URL */
		website?: string;
		/** The user's company name */
		company_name?: string;
		/** The user's email address */
		email_address?: KeapEmailAddressRequestInput;
		/** The user's last name */
		family_name?: string;
		/** List of user's fax numbers */
		fax_numbers?: Array<KeapFaxNumberInput>;
		/** The user's first name */
		given_name?: string;
		/** List of user's phone numbers */
		phone_numbers?: Array<KeapPhoneNumberInput>;
		/** The user's timezone in IANA format */
		time_zone?: string;
	};
	'webforms.getHtml': {
		webform_id: string;
	};
	'webforms.list': {
		/** Filter to apply, allowed fields are: - (String) `name` - (String) `webform_type` - (String) `since_create_time` - (String) `until_create_time` - (String) `since_update_time` - (String) `until_update_time` You will need to apply the `==` operator to check the equality of one of the filters with… */
		filter?: string;
		/** Attribute and direction to order items. One of the following fields: - `name` - `webform_type` - `create_time` - `update_time` One of the following directions: - `asc` - `desc` */
		order_by?:
			| 'name'
			| 'name asc'
			| 'name desc'
			| 'webform_type'
			| 'webform_type asc'
			| 'webform_type desc'
			| 'create_time'
			| 'create_time asc'
			| 'create_time desc'
			| 'update_time'
			| 'update_time asc'
			| 'update_time desc';
		/** Total number of items to return per page */
		page_size?: number;
		/** Page token */
		page_token?: string;
	};
};

export type KeapOperationOutputs = {
	'affiliates.assignProductCommissionProgram': KeapGetRestCommissionProgram;
	'affiliates.assignSubscriptionCommissionProgram': KeapGetRestCommissionProgram;
	'affiliates.assignToProgram': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'affiliates.create': KeapRestAffiliate;
	'affiliates.createCommissionProgram': KeapAffiliateCommissionProgramResponse;
	'affiliates.createCommissionProgramResource': KeapAffiliateProgramResource;
	'affiliates.createCustomField': KeapCustomFieldMetaData;
	'affiliates.createCustomFieldGroup': KeapCustomFieldGroup;
	'affiliates.createCustomFieldTab': KeapCustomFieldTab;
	'affiliates.createDefaultCommissionProgram': KeapGetRestCommissionProgram;
	'affiliates.createRedirectLink': KeapAffiliateLink;
	'affiliates.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'affiliates.deleteCommissionProgram': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'affiliates.deleteCommissionProgramResource': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'affiliates.deleteCustomField': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'affiliates.deleteCustomFieldGroup': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'affiliates.deleteCustomFieldTab': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'affiliates.deleteRedirectLink': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'affiliates.get': KeapRestAffiliate;
	'affiliates.getCommissionProgram': KeapGetRestCommissionProgram;
	'affiliates.getCommissionTotal': KeapAffiliateCommissionEarned;
	'affiliates.getCustomFieldGroup': KeapCustomFieldGroup;
	'affiliates.getCustomFieldTab': KeapCustomFieldTab;
	'affiliates.getModel': KeapObjectModel;
	'affiliates.getRedirectLink': KeapAffiliateLink;
	'affiliates.list': KeapListAffiliatesResponse;
	'affiliates.listClawbacks': {
		clawbacks?: Array<{
			sale_affiliate_id?: number | null;
			amount?: number | null;
			contact_id?: number | null;
			given_name?: string | null;
			family_name?: string | null;
			invoice_id?: number | null;
			date_earned?: string | null;
			sold_by_given_name?: string | null;
			sold_by_family_name?: string | null;
			product_name?: string | null;
			description?: string | null;
			subscription_plan_name?: string | null;
		}> | null;
		count?: number | null;
		next?: string | null;
		previous?: string | null;
	};
	'affiliates.listCommissionProgramResources': KeapListProgramResourcesResponse;
	'affiliates.listCommissionPrograms': KeapListAffiliateCommissionProgramsResponse;
	'affiliates.listCommissions': KeapListAffiliateCommissionsResponse;
	'affiliates.listCustomFieldGroups': KeapListCustomFieldGroupsResponse;
	'affiliates.listCustomFieldTabs': KeapListCustomFieldTabsResponse;
	'affiliates.listPayments': KeapListAffiliatePaymentsResponse;
	'affiliates.listRedirectLinks': KeapListAffiliateLinksResponse;
	'affiliates.listReferrals': KeapListAffiliateReferralsResponse;
	'affiliates.listSummaries': KeapListAffiliateSummariesResponse;
	'affiliates.removeFromProgram': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'affiliates.removeProductCommission': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'affiliates.removeSubscriptionCommission': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'affiliates.update': KeapRestAffiliate;
	'affiliates.updateCommissionProgram': KeapAffiliateCommissionProgramResponse;
	'affiliates.updateCommissionProgramResource': KeapAffiliateProgramResource;
	'affiliates.updateCustomField': KeapCustomFieldMetaData;
	'affiliates.updateCustomFieldGroup': KeapCustomFieldGroup;
	'affiliates.updateCustomFieldTab': KeapCustomFieldTab;
	'affiliates.updateDefaultCommissionProgram': KeapGetRestCommissionProgram;
	'affiliates.updateProductCommissionProgram': KeapGetRestCommissionProgram;
	'affiliates.updateRedirectLink': KeapAffiliateLink;
	'affiliates.updateSubscriptionCommissionProgram': KeapGetRestCommissionProgram;
	'appointments.create': {
		title?: string | null;
		description?: string | null;
		/** Required only for pop-up reminders */
		user?: number | null;
		location?: string | null;
		/** Required for pop-up reminders */
		contact_id?: number | null;
		start_date?: string | null;
		end_date?: string | null;
		/** Value in minutes before start_date to show pop-up reminder. */
		remind_time?: number | null;
	};
	'appointments.createCustomField': {
		id?: number | null;
		label?: string | null;
		options?: Array<{
			id?: string | null;
			label?: string | null;
		}> | null;
		record_type?: string | null;
		field_type?: string | null;
		field_name?: string | null;
		default_value?: string | null;
	};
	'appointments.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'appointments.get': {
		title?: string | null;
		description?: string | null;
		/** Required only for pop-up reminders */
		user?: number | null;
		location?: string | null;
		/** Required for pop-up reminders */
		contact_id?: number | null;
		start_date?: string | null;
		end_date?: string | null;
		/** Value in minutes before start_date to show pop-up reminder. */
		remind_time?: number | null;
	};
	'appointments.getModel': {
		custom_fields?: Array<{
			id?: number | null;
			label?: string | null;
			options?: Array<{
				id?: string | null;
				label?: string | null;
			}> | null;
			record_type?: string | null;
			field_type?: string | null;
			field_name?: string | null;
			default_value?: string | null;
		}> | null;
		optional_properties?: Array<string> | null;
	};
	'appointments.list': {
		appointments?: Array<{
			title?: string | null;
			description?: string | null;
			/** Required only for pop-up reminders */
			user?: number | null;
			location?: string | null;
			/** Required for pop-up reminders */
			contact_id?: number | null;
			start_date?: string | null;
			end_date?: string | null;
			/** Value in minutes before start_date to show pop-up reminder. */
			remind_time?: number | null;
		}> | null;
		count?: number | null;
		next?: string | null;
		previous?: string | null;
		sync_token?: string | null;
	};
	'appointments.replace': {
		title?: string | null;
		description?: string | null;
		/** Required only for pop-up reminders */
		user?: number | null;
		location?: string | null;
		/** Required for pop-up reminders */
		contact_id?: number | null;
		start_date?: string | null;
		end_date?: string | null;
		/** Value in minutes before start_date to show pop-up reminder. */
		remind_time?: number | null;
	};
	'appointments.update': {
		title?: string | null;
		description?: string | null;
		/** Required only for pop-up reminders */
		user?: number | null;
		location?: string | null;
		/** Required for pop-up reminders */
		contact_id?: number | null;
		start_date?: string | null;
		end_date?: string | null;
		/** Value in minutes before start_date to show pop-up reminder. */
		remind_time?: number | null;
	};
	'automationCategories.create': KeapAutomationCategory;
	'automationCategories.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'automationCategories.list': KeapListAutomationCategoryResponse;
	'automationCategories.update': KeapAutomationCategory;
	'automations.achieveGoal': KeapAchieveGoalResponse;
	'automations.addContactsToSequence': KeapAddToAutomationSequenceResponse;
	'automations.assignCategories': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'automations.bulkUnpublish': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'automations.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'automations.get': KeapAutomation;
	'automations.list': KeapListAutomationResponse;
	'automations.listIds': KeapListAutomationIdsResponse;
	'automations.unpublish': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'businessProfile.get': KeapGetBusinessProfileResponse;
	'businessProfile.update': KeapGetBusinessProfileResponse;
	'campaigns.addContactsToSequence': KeapAddContactsToSequenceResponse;
	'campaigns.get': KeapCampaign;
	'campaigns.list': KeapListCampaignsResponse;
	'campaigns.listGoals': KeapListCampaignGoalsResponse;
	'campaigns.listSequences': KeapListCampaignSequenceResponse;
	'campaigns.removeContactsFromSequence': KeapRemoveContactsFromSequenceResponse;
	'companies.applyTag': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'companies.create': KeapCompany;
	'companies.createCustomField': KeapCustomFieldMetaData;
	'companies.createCustomFieldGroup': KeapCustomFieldGroup;
	'companies.createCustomFieldTab': KeapCustomFieldTab;
	'companies.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'companies.deleteCustomField': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'companies.deleteCustomFieldGroup': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'companies.deleteCustomFieldTab': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'companies.get': KeapCompany;
	'companies.getCustomFieldGroup': KeapCustomFieldGroup;
	'companies.getCustomFieldTab': KeapCustomFieldTab;
	'companies.getModel': KeapObjectModel;
	'companies.list': KeapListCompaniesResponse;
	'companies.listCustomFieldGroups': KeapListCustomFieldGroupsResponse;
	'companies.listCustomFieldTabs': KeapListCustomFieldTabsResponse;
	'companies.listTags': KeapListCompanyTagsResponse;
	'companies.removeTag': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'companies.update': KeapCompany;
	'companies.updateCustomField': KeapCustomFieldMetaData;
	'companies.updateCustomFieldGroup': KeapCustomFieldGroup;
	'companies.updateCustomFieldTab': KeapCustomFieldTab;
	'contacts.addUtm': {
		/** The contactUtmId identifier */
		contactUtmId?: number | null;
		/** The formId */
		keapSourceId?: string | null;
		/** UTM source information */
		utmSource?: string | null;
		/** UTM medium information */
		utmMedium?: string | null;
		/** UTM term information */
		utmTerm?: string | null;
		/** UTM campaign information */
		utmCampaign?: string | null;
		/** UTM content information */
		utmContent?: string | null;
	};
	'contacts.create': KeapContact;
	'contacts.createCustomField': KeapCustomFieldMetaData;
	'contacts.createCustomFieldGroup': KeapCustomFieldGroup;
	'contacts.createCustomFieldTab': KeapCustomFieldTab;
	'contacts.createLinkType': KeapContactLinkType;
	'contacts.createNote': KeapNote;
	'contacts.deactivatePaymentMethod': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.deleteCustomField': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.deleteCustomFieldGroup': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.deleteCustomFieldTab': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.deleteLinkType': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.deleteNote': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.deletePaymentMethod': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': KeapContact;
	'contacts.getCustomFieldGroup': KeapCustomFieldGroup;
	'contacts.getCustomFieldTab': KeapCustomFieldTab;
	'contacts.getLeadScore': KeapLeadScore;
	'contacts.getModel': KeapObjectModel;
	'contacts.getNote': KeapGetNoteResponse;
	'contacts.link': KeapContactLink;
	'contacts.list': KeapListContactsResponse;
	'contacts.listCustomFieldGroups': KeapListCustomFieldGroupsResponse;
	'contacts.listCustomFieldTabs': KeapListCustomFieldTabsResponse;
	'contacts.listLinkTypes': KeapListContactLinkTypesResponse;
	'contacts.listLinks': KeapListContactLinksResponse;
	'contacts.listNotes': KeapListNotesResponse;
	'contacts.listPaymentMethods': KeapListContactPaymentMethodsResponse;
	'contacts.listTagAssociations': KeapListContactTagAssociationsResponse;
	'contacts.listTags': KeapListContactTagsResponse;
	'contacts.merge': KeapContact;
	'contacts.unlink': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.update': KeapContact;
	'contacts.updateCustomFieldGroup': KeapCustomFieldGroup;
	'contacts.updateCustomFieldTab': KeapCustomFieldTab;
	'contacts.updateLinkType': KeapContactLinkType;
	'contacts.updateNote': KeapUpdateNoteResponse;
	'contacts.upsert': {
		addresses?: Array<{
			line1?: string | null;
			line2?: string | null;
			locality?: string | null;
			region?: string | null;
			field?: string | null;
			/** Field used to store postal codes containing a combination of letters and numbers ex. 'EC1A', 'S1 2HE', '75000' */
			postal_code?: string | null;
			/** Mainly used in the United States, this is typically numeric. ex. '85001', '90002' Note: this is to be used instead of 'postal_code', not in addition to. */
			zip_code?: string | null;
			/** Last four of a full zip code ex. '8244', '4320'. This field is supplemental to the zip_code field, otherwise will be ignored. */
			zip_four?: string | null;
			country_code?: string | null;
		}> | null;
		birthday?: string | null;
		prefix?: string | null;
		suffix?: string | null;
		website?: string | null;
		anniversary?: string | null;
		email_addresses?: Array<{
			email?: string | null;
			field?: string | null;
		}> | null;
		phone_numbers?: Array<{
			number?: string | null;
			extension?: string | null;
			field?: string | null;
			type?: string | null;
			number_e164?: string | null;
		}> | null;
		fax_numbers?: Array<{
			number?: string | null;
			field?: string | null;
			type?: string | null;
		}> | null;
		social_accounts?: Array<{
			name?: string | null;
			type?: string | null;
		}> | null;
		contact_type?: string | null;
		lead_source_id?: number | null;
		given_name?: string | null;
		family_name?: string | null;
		middle_name?: string | null;
		preferred_name?: string | null;
		time_zone?: string | null;
		owner_id?: number | null;
		job_title?: string | null;
		preferred_locale?: string | null;
		source_type?: string | null;
		custom_fields?: Array<{
			id?: number | null;
			/** Free-form value. */
			content?: KeapJsonValue | null;
		}> | null;
		spouse_name?: string | null;
		origin?: {
			date?: string | null;
			ip_address?: string | null;
		} | null;
		relationships?: Array<{
			id?: number | null;
			linked_contact_id?: number | null;
			relationship_type_id?: number | null;
		}> | null;
		company_name?: string | null;
		opt_in_reason?: string | null;
		tag_ids?: Array<number> | null;
	};
	'dateExpressions.query': {
		results?: Array<{
			query?: string | null;
			/** Where in the expression this date exists (start) */
			parse_start?: number | null;
			/** Where in the expression this date exists */
			parse_end?: number | null;
			/** Whether the date portion of the results has been inferred (and can be ignored) */
			date_inferred?: boolean | null;
			/** Whether the time portion of the results has been inferred (and can be ignored) */
			time_inferred?: boolean | null;
			result?: {
				dates?: Array<string> | null;
				chain?: string | null;
			} | null;
			/** Whether the results are recurring */
			recurring?: boolean | null;
			/** If recurring, when the recurrence ends */
			recurse_until?: {
				dates?: Array<string> | null;
				chain?: string | null;
			} | null;
			complete_match?: boolean | null;
		}> | null;
	};
	'dealCustomFields.create': {
		/** The identifier of the custom field. */
		id?: string | null;
		/** The name of the custom field. This field is optional. */
		name?: string | null;
		/** The type of the custom field. This field is optional and must be a valid PipelineCustomFieldType. */
		type?: {
			/** The base primitive type of the custom field. This field is required. */
			primitive_type?: string | null;
			/** The discriminator for the model property type. This field is required. */
			discriminator?: string | null;
			/** The array property type of the custom field. This field is optional. */
			array?: {
				/** The type of the list contained in the array property. This field is required. */
				list_type?: KeapJsonValue | null;
			} | null;
			/** The reference property type of the custom field. This field is optional. */
			ref?: {
				/** The reference type for the custom field. This field is required. */
				reference_type?: {
					/** The category of the custom field reference type. */
					category?: string | null;
					/** The name of the custom field reference type. */
					name?: string | null;
				} | null;
				/** The list of fields for the reference custom field. */
				fields?: Array<string> | null;
			} | null;
		} | null;
		/** The label of the custom field. This field is optional. */
		label?: string | null;
		/** The description of the custom field. This field is optional. */
		description?: string | null;
		/** The helper text for the custom field. This field is optional and is serialized to JSON as "helper_text". */
		helper_text?: string | null;
		/** The default value of the custom field. This field is optional and must be a valid Object. */
		default_value?: Record<string, KeapJsonValue> | null;
		/** The list of validators for the custom field. This field is optional and must be a list of valid PipelineCustomFieldPropertyValidator. */
		validators?: Array<{
			/** The size validator for the custom field. This field is required. */
			size?: {
				/** The type of size validation for the custom field. This field is required. */
				size_type?: string | null;
				/** The size value for the custom field. */
				size?: number | null;
			} | null;
			/** Indicates whether the custom field is required. */
			required?: boolean | null;
		}> | null;
		/** The display options for the custom field. This field is optional and must be a valid DisplayOptions. */
		display_options?: {
			/** The type of display options. This field is required. */
			type?: string | null;
			/** Indicates whether the custom field is hidden. */
			hidden?: boolean | null;
			/** The display options for array type custom fields. This field is optional. */
			array_display_options?: {
				/** Indicates if the array is sortable. */
				sortable?: boolean | null;
				/** Display options for the items in the array. This field is required. */
				item_options?: KeapJsonValue | null;
			} | null;
			/** The display options for reference type custom fields. This field is optional. */
			reference_type_display_options?: {
				/** Indicates whether the reference custom field is hidden. */
				hidden?: boolean | null;
				/** The card display options for the reference custom field. This field is optional. */
				card_options?: {
					/** The properties of the card custom field. */
					card_properties?: Array<{
						/** The name of the property. */
						property_name?: string | null;
						/** The display styles associated with the property. */
						styles?: Array<string> | null;
					}> | null;
				} | null;
				/** The title property for the reference custom field. */
				title_property?: string | null;
				/** The description property for the reference custom field. */
				description_property?: string | null;
				/** The display type for the reference custom field. This field is optional. */
				reference_display_type?: string | null;
				/** The empty state content for the reference custom field. This field is optional. */
				empty_state?: {
					/** The list of titles for the empty state. */
					title?: Array<string> | null;
					/** The list of descriptions for the empty state. */
					description?: Array<string> | null;
				} | null;
				/** The component name for the reference custom field. */
				component_name?: string | null;
			} | null;
			/** The display options for date and time type custom fields. This field is optional. */
			date_time_display_options?: {
				/** Indicates whether past dates are allowed. */
				allow_past_dates?: boolean | null;
				/** Indicates whether future dates are allowed. */
				allow_future_dates?: boolean | null;
			} | null;
			/** The display options for boolean type custom fields. This field is optional. */
			boolean_display_options?: {
				/** The display type for the boolean custom field. This field is required. */
				display_type?: string | null;
			} | null;
			/** The display options for duration type custom fields. This field is optional. */
			duration?: {
				/** The list of duration units for the custom field. This field is optional. */
				duration_units?: Array<string> | null;
			} | null;
		} | null;
		/** The options for the custom field. This field is optional and must be a valid PipelineCustomFieldOptions. */
		options?: {
			/** The default option ID for the custom field. */
			default_option_id?: string | null;
			/** The display type of the custom field options. This field is required. */
			display_type?: string | null;
			/** The source of the custom field options. This field is optional. */
			option_source?: {
				/** The category of the custom field reference type. */
				category?: string | null;
				/** The name of the custom field reference type. */
				name?: string | null;
			} | null;
			/** The list of custom field option groups. */
			groups?: Array<{
				/** The header of the custom field option group. */
				header?: string | null;
				/** The list of custom field options in the group. */
				options?: Array<{
					/** The identifier of the custom field option. */
					id?: string | null;
					/** The title of the custom field option. */
					title?: string | null;
					/** The subtitle of the custom field option. */
					subtitle?: string | null;
					/** The sort order of the custom field option. */
					sort_order?: number | null;
				}> | null;
				/** The sort order of the custom field option group. */
				sort_order?: number | null;
			}> | null;
		} | null;
	};
	'dealCustomFields.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'dealCustomFields.list': {
		/** Token for the next page of results. */
		next_page_token?: string | null;
		/** The list of custom fields. */
		custom_fields?: Array<{
			/** The identifier of the custom field. */
			id?: string | null;
			/** The name of the custom field. This field is optional. */
			name?: string | null;
			/** The type of the custom field. This field is optional and must be a valid PipelineCustomFieldType. */
			type?: {
				/** The base primitive type of the custom field. This field is required. */
				primitive_type?: string | null;
				/** The discriminator for the model property type. This field is required. */
				discriminator?: string | null;
				/** The array property type of the custom field. This field is optional. */
				array?: {
					/** The type of the list contained in the array property. This field is required. */
					list_type?: KeapJsonValue | null;
				} | null;
				/** The reference property type of the custom field. This field is optional. */
				ref?: {
					/** The reference type for the custom field. This field is required. */
					reference_type?: {
						/** The category of the custom field reference type. */
						category?: string | null;
						/** The name of the custom field reference type. */
						name?: string | null;
					} | null;
					/** The list of fields for the reference custom field. */
					fields?: Array<string> | null;
				} | null;
			} | null;
			/** The label of the custom field. This field is optional. */
			label?: string | null;
			/** The description of the custom field. This field is optional. */
			description?: string | null;
			/** The helper text for the custom field. This field is optional and is serialized to JSON as "helper_text". */
			helper_text?: string | null;
			/** The default value of the custom field. This field is optional and must be a valid Object. */
			default_value?: Record<string, KeapJsonValue> | null;
			/** The list of validators for the custom field. This field is optional and must be a list of valid PipelineCustomFieldPropertyValidator. */
			validators?: Array<{
				/** The size validator for the custom field. This field is required. */
				size?: {
					/** The type of size validation for the custom field. This field is required. */
					size_type?: string | null;
					/** The size value for the custom field. */
					size?: number | null;
				} | null;
				/** Indicates whether the custom field is required. */
				required?: boolean | null;
			}> | null;
			/** The display options for the custom field. This field is optional and must be a valid DisplayOptions. */
			display_options?: {
				/** The type of display options. This field is required. */
				type?: string | null;
				/** Indicates whether the custom field is hidden. */
				hidden?: boolean | null;
				/** The display options for array type custom fields. This field is optional. */
				array_display_options?: {
					/** Indicates if the array is sortable. */
					sortable?: boolean | null;
					/** Display options for the items in the array. This field is required. */
					item_options?: KeapJsonValue | null;
				} | null;
				/** The display options for reference type custom fields. This field is optional. */
				reference_type_display_options?: {
					/** Indicates whether the reference custom field is hidden. */
					hidden?: boolean | null;
					/** The card display options for the reference custom field. This field is optional. */
					card_options?: {
						/** The properties of the card custom field. */
						card_properties?: Array<{
							/** The name of the property. */
							property_name?: string | null;
							/** The display styles associated with the property. */
							styles?: Array<string> | null;
						}> | null;
					} | null;
					/** The title property for the reference custom field. */
					title_property?: string | null;
					/** The description property for the reference custom field. */
					description_property?: string | null;
					/** The display type for the reference custom field. This field is optional. */
					reference_display_type?: string | null;
					/** The empty state content for the reference custom field. This field is optional. */
					empty_state?: {
						/** The list of titles for the empty state. */
						title?: Array<string> | null;
						/** The list of descriptions for the empty state. */
						description?: Array<string> | null;
					} | null;
					/** The component name for the reference custom field. */
					component_name?: string | null;
				} | null;
				/** The display options for date and time type custom fields. This field is optional. */
				date_time_display_options?: {
					/** Indicates whether past dates are allowed. */
					allow_past_dates?: boolean | null;
					/** Indicates whether future dates are allowed. */
					allow_future_dates?: boolean | null;
				} | null;
				/** The display options for boolean type custom fields. This field is optional. */
				boolean_display_options?: {
					/** The display type for the boolean custom field. This field is required. */
					display_type?: string | null;
				} | null;
				/** The display options for duration type custom fields. This field is optional. */
				duration?: {
					/** The list of duration units for the custom field. This field is optional. */
					duration_units?: Array<string> | null;
				} | null;
			} | null;
			/** The options for the custom field. This field is optional and must be a valid PipelineCustomFieldOptions. */
			options?: {
				/** The default option ID for the custom field. */
				default_option_id?: string | null;
				/** The display type of the custom field options. This field is required. */
				display_type?: string | null;
				/** The source of the custom field options. This field is optional. */
				option_source?: {
					/** The category of the custom field reference type. */
					category?: string | null;
					/** The name of the custom field reference type. */
					name?: string | null;
				} | null;
				/** The list of custom field option groups. */
				groups?: Array<{
					/** The header of the custom field option group. */
					header?: string | null;
					/** The list of custom field options in the group. */
					options?: Array<{
						/** The identifier of the custom field option. */
						id?: string | null;
						/** The title of the custom field option. */
						title?: string | null;
						/** The subtitle of the custom field option. */
						subtitle?: string | null;
						/** The sort order of the custom field option. */
						sort_order?: number | null;
					}> | null;
					/** The sort order of the custom field option group. */
					sort_order?: number | null;
				}> | null;
			} | null;
		}> | null;
	};
	'dealCustomFields.update': {
		/** The identifier of the custom field. */
		id?: string | null;
		/** The name of the custom field. This field is optional. */
		name?: string | null;
		/** The type of the custom field. This field is optional and must be a valid PipelineCustomFieldType. */
		type?: {
			/** The base primitive type of the custom field. This field is required. */
			primitive_type?: string | null;
			/** The discriminator for the model property type. This field is required. */
			discriminator?: string | null;
			/** The array property type of the custom field. This field is optional. */
			array?: {
				/** The type of the list contained in the array property. This field is required. */
				list_type?: KeapJsonValue | null;
			} | null;
			/** The reference property type of the custom field. This field is optional. */
			ref?: {
				/** The reference type for the custom field. This field is required. */
				reference_type?: {
					/** The category of the custom field reference type. */
					category?: string | null;
					/** The name of the custom field reference type. */
					name?: string | null;
				} | null;
				/** The list of fields for the reference custom field. */
				fields?: Array<string> | null;
			} | null;
		} | null;
		/** The label of the custom field. This field is optional. */
		label?: string | null;
		/** The description of the custom field. This field is optional. */
		description?: string | null;
		/** The helper text for the custom field. This field is optional and is serialized to JSON as "helper_text". */
		helper_text?: string | null;
		/** The default value of the custom field. This field is optional and must be a valid Object. */
		default_value?: Record<string, KeapJsonValue> | null;
		/** The list of validators for the custom field. This field is optional and must be a list of valid PipelineCustomFieldPropertyValidator. */
		validators?: Array<{
			/** The size validator for the custom field. This field is required. */
			size?: {
				/** The type of size validation for the custom field. This field is required. */
				size_type?: string | null;
				/** The size value for the custom field. */
				size?: number | null;
			} | null;
			/** Indicates whether the custom field is required. */
			required?: boolean | null;
		}> | null;
		/** The display options for the custom field. This field is optional and must be a valid DisplayOptions. */
		display_options?: {
			/** The type of display options. This field is required. */
			type?: string | null;
			/** Indicates whether the custom field is hidden. */
			hidden?: boolean | null;
			/** The display options for array type custom fields. This field is optional. */
			array_display_options?: {
				/** Indicates if the array is sortable. */
				sortable?: boolean | null;
				/** Display options for the items in the array. This field is required. */
				item_options?: KeapJsonValue | null;
			} | null;
			/** The display options for reference type custom fields. This field is optional. */
			reference_type_display_options?: {
				/** Indicates whether the reference custom field is hidden. */
				hidden?: boolean | null;
				/** The card display options for the reference custom field. This field is optional. */
				card_options?: {
					/** The properties of the card custom field. */
					card_properties?: Array<{
						/** The name of the property. */
						property_name?: string | null;
						/** The display styles associated with the property. */
						styles?: Array<string> | null;
					}> | null;
				} | null;
				/** The title property for the reference custom field. */
				title_property?: string | null;
				/** The description property for the reference custom field. */
				description_property?: string | null;
				/** The display type for the reference custom field. This field is optional. */
				reference_display_type?: string | null;
				/** The empty state content for the reference custom field. This field is optional. */
				empty_state?: {
					/** The list of titles for the empty state. */
					title?: Array<string> | null;
					/** The list of descriptions for the empty state. */
					description?: Array<string> | null;
				} | null;
				/** The component name for the reference custom field. */
				component_name?: string | null;
			} | null;
			/** The display options for date and time type custom fields. This field is optional. */
			date_time_display_options?: {
				/** Indicates whether past dates are allowed. */
				allow_past_dates?: boolean | null;
				/** Indicates whether future dates are allowed. */
				allow_future_dates?: boolean | null;
			} | null;
			/** The display options for boolean type custom fields. This field is optional. */
			boolean_display_options?: {
				/** The display type for the boolean custom field. This field is required. */
				display_type?: string | null;
			} | null;
			/** The display options for duration type custom fields. This field is optional. */
			duration?: {
				/** The list of duration units for the custom field. This field is optional. */
				duration_units?: Array<string> | null;
			} | null;
		} | null;
		/** The options for the custom field. This field is optional and must be a valid PipelineCustomFieldOptions. */
		options?: {
			/** The default option ID for the custom field. */
			default_option_id?: string | null;
			/** The display type of the custom field options. This field is required. */
			display_type?: string | null;
			/** The source of the custom field options. This field is optional. */
			option_source?: {
				/** The category of the custom field reference type. */
				category?: string | null;
				/** The name of the custom field reference type. */
				name?: string | null;
			} | null;
			/** The list of custom field option groups. */
			groups?: Array<{
				/** The header of the custom field option group. */
				header?: string | null;
				/** The list of custom field options in the group. */
				options?: Array<{
					/** The identifier of the custom field option. */
					id?: string | null;
					/** The title of the custom field option. */
					title?: string | null;
					/** The subtitle of the custom field option. */
					subtitle?: string | null;
					/** The sort order of the custom field option. */
					sort_order?: number | null;
				}> | null;
				/** The sort order of the custom field option group. */
				sort_order?: number | null;
			}> | null;
		} | null;
	};
	'deals.bulkCreate': {
		/** Map of created deals. Keys: Each external_system_id specified in the CreateDealsInBulkRequest request. Values: The result of the corresponding request to create a deal. */
		created_deals?: Record<
			string,
			{
				deal_id?: string | null;
				create_success?: boolean | null;
				error_message?: string | null;
			}
		> | null;
	};
	'deals.bulkCreateNotes': {
		/** List of responses for each deal note creation request. Each response contains details about the creation status and any associated error messages. */
		create_note_responses?: Array<{
			/** Unique identifier for the note. */
			id?: string | null;
			/** The body content of the note. */
			body?: string | null;
			/** The ID of the deal associated with the note. */
			deal_id?: string | null;
			/** The ID of the user who created the note. */
			created_by?: string | null;
			/** The timestamp when the note was created. Formatted as a string according to the pattern "yyyy-MM-dd'T'HH:mm:ss.SSSXXX". */
			created_time?: string | null;
			/** The timestamp when the note was last modified. Formatted as a string according to the pattern "yyyy-MM-dd'T'HH:mm:ss.SSSXXX". */
			modified_time?: string | null;
			/** Indicates whether the note was created successfully. */
			create_success?: boolean | null;
			/** If the note creation was not successful, this field contains the error message. */
			error_message?: string | null;
		}> | null;
	};
	'deals.bulkDelete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'deals.count': number;
	'deals.create': {
		/** Unique identifier for the model. */
		id?: string | null;
		/** The name of the deal. This field is required and must have at least one character. */
		name?: string | null;
		/** The monetary value of the deal. This field is required and must be valid. */
		value?: {
			/** The amount of money. This field is required. */
			amount?: number | null;
			/** The currency of the money. This field is required. */
			currency?: string | null;
		} | null;
		/** The list of IDs of contacts associated with the deal. This field is required. */
		contact_ids?: Array<string> | null;
		/** The stage of the deal. This field is required and must be valid. */
		stage_id?: string | null;
		/** The time when the deal was assigned to the current stage. This field is required. */
		stage_assignment_time?: string | null;
		/** The list of IDs of owners of the deal. This field is required. */
		owner_ids?: Array<string> | null;
		/** The list of task IDs associated with the deal. This field is required. */
		task_ids?: Array<string> | null;
		/** The order of the deal. This field is optional. */
		order_id?: string | null;
		/** The status of the deal. This field is required. */
		status?: string | null;
		/** The estimated close time of the deal. This field is optional. */
		estimated_close_time?: string | null;
		/** The actual close time of the deal. This field is optional. */
		closed_time?: string | null;
		/** The custom fields associated with the deal. This field is optional. */
		custom_fields?: Record<string, KeapJsonValue> | null;
	};
	'deals.createNote': {
		/** Unique identifier for the model. */
		id?: string | null;
		/** The ID of the deal associated with the note. */
		deal_id?: string | null;
		/** The body content of the note. */
		body?: string | null;
		/** The ID of the user who created the note. */
		created_by?: string | null;
		/** The timestamp when the note was created. Formatted as a string according to the pattern "yyyy-MM-dd'T'HH:mm:ss.SSSXXX". */
		created_time?: string | null;
		/** The timestamp when the note was last modified. Formatted as a string according to the pattern "yyyy-MM-dd'T'HH:mm:ss.SSSXXX". */
		modified_time?: string | null;
	};
	'deals.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'deals.deleteNote': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'deals.get': {
		/** Unique identifier for the model. */
		id?: string | null;
		/** The name of the deal. This field is required and must have at least one character. */
		name?: string | null;
		/** The monetary value of the deal. This field is required and must be valid. */
		value?: {
			/** The amount of money. This field is required. */
			amount?: number | null;
			/** The currency of the money. This field is required. */
			currency?: string | null;
		} | null;
		/** The list of IDs of contacts associated with the deal. This field is required. */
		contact_ids?: Array<string> | null;
		/** The stage of the deal. This field is required and must be valid. */
		stage_id?: string | null;
		/** The time when the deal was assigned to the current stage. This field is required. */
		stage_assignment_time?: string | null;
		/** The list of IDs of owners of the deal. This field is required. */
		owner_ids?: Array<string> | null;
		/** The list of task IDs associated with the deal. This field is required. */
		task_ids?: Array<string> | null;
		/** The order of the deal. This field is optional. */
		order_id?: string | null;
		/** The status of the deal. This field is required. */
		status?: string | null;
		/** The estimated close time of the deal. This field is optional. */
		estimated_close_time?: string | null;
		/** The actual close time of the deal. This field is optional. */
		closed_time?: string | null;
		/** The custom fields associated with the deal. This field is optional. */
		custom_fields?: Record<string, KeapJsonValue> | null;
	};
	'deals.getNote': {
		/** Unique identifier for the model. */
		id?: string | null;
		/** The ID of the deal associated with the note. */
		deal_id?: string | null;
		/** The body content of the note. */
		body?: string | null;
		/** The ID of the user who created the note. */
		created_by?: string | null;
		/** The timestamp when the note was created. Formatted as a string according to the pattern "yyyy-MM-dd'T'HH:mm:ss.SSSXXX". */
		created_time?: string | null;
		/** The timestamp when the note was last modified. Formatted as a string according to the pattern "yyyy-MM-dd'T'HH:mm:ss.SSSXXX". */
		modified_time?: string | null;
	};
	'deals.list': {
		/** Token for the next page of results. */
		next_page_token?: string | null;
		/** The list of Deals. */
		deals?: Array<{
			/** Unique identifier for the model. */
			id?: string | null;
			/** The name of the deal. This field is required and must have at least one character. */
			name?: string | null;
			/** The monetary value of the deal. This field is required and must be valid. */
			value?: {
				/** The amount of money. This field is required. */
				amount?: number | null;
				/** The currency of the money. This field is required. */
				currency?: string | null;
			} | null;
			/** The list of IDs of contacts associated with the deal. This field is required. */
			contact_ids?: Array<string> | null;
			/** The stage of the deal. This field is required and must be valid. */
			stage_id?: string | null;
			/** The time when the deal was assigned to the current stage. This field is required. */
			stage_assignment_time?: string | null;
			/** The list of IDs of owners of the deal. This field is required. */
			owner_ids?: Array<string> | null;
			/** The list of task IDs associated with the deal. This field is required. */
			task_ids?: Array<string> | null;
			/** The order of the deal. This field is optional. */
			order_id?: string | null;
			/** The status of the deal. This field is required. */
			status?: string | null;
			/** The estimated close time of the deal. This field is optional. */
			estimated_close_time?: string | null;
			/** The actual close time of the deal. This field is optional. */
			closed_time?: string | null;
			/** The custom fields associated with the deal. This field is optional. */
			custom_fields?: Record<string, KeapJsonValue> | null;
		}> | null;
	};
	'deals.listByIds': Array<{
		/** Unique identifier for the model. */
		id?: string | null;
		/** The name of the deal. This field is required and must have at least one character. */
		name?: string | null;
		/** The monetary value of the deal. This field is required and must be valid. */
		value?: {
			/** The amount of money. This field is required. */
			amount?: number | null;
			/** The currency of the money. This field is required. */
			currency?: string | null;
		} | null;
		/** The list of IDs of contacts associated with the deal. This field is required. */
		contact_ids?: Array<string> | null;
		/** The stage of the deal. This field is required and must be valid. */
		stage_id?: string | null;
		/** The time when the deal was assigned to the current stage. This field is required. */
		stage_assignment_time?: string | null;
		/** The list of IDs of owners of the deal. This field is required. */
		owner_ids?: Array<string> | null;
		/** The list of task IDs associated with the deal. This field is required. */
		task_ids?: Array<string> | null;
		/** The order of the deal. This field is optional. */
		order_id?: string | null;
		/** The status of the deal. This field is required. */
		status?: string | null;
		/** The estimated close time of the deal. This field is optional. */
		estimated_close_time?: string | null;
		/** The actual close time of the deal. This field is optional. */
		closed_time?: string | null;
		/** The custom fields associated with the deal. This field is optional. */
		custom_fields?: Record<string, KeapJsonValue> | null;
	}>;
	'deals.listForContact': {
		/** Token for the next page of results. */
		next_page_token?: string | null;
		/** The list of Deals. */
		deals?: Array<{
			/** Unique identifier for the model. */
			id?: string | null;
			/** The name of the deal. This field is required and must have at least one character. */
			name?: string | null;
			/** The monetary value of the deal. This field is required and must be valid. */
			value?: {
				/** The amount of money. This field is required. */
				amount?: number | null;
				/** The currency of the money. This field is required. */
				currency?: string | null;
			} | null;
			/** The list of IDs of contacts associated with the deal. This field is required. */
			contact_ids?: Array<string> | null;
			/** The stage of the deal. This field is required and must be valid. */
			stage_id?: string | null;
			/** The time when the deal was assigned to the current stage. This field is required. */
			stage_assignment_time?: string | null;
			/** The list of IDs of owners of the deal. This field is required. */
			owner_ids?: Array<string> | null;
			/** The list of task IDs associated with the deal. This field is required. */
			task_ids?: Array<string> | null;
			/** The order of the deal. This field is optional. */
			order_id?: string | null;
			/** The status of the deal. This field is required. */
			status?: string | null;
			/** The estimated close time of the deal. This field is optional. */
			estimated_close_time?: string | null;
			/** The actual close time of the deal. This field is optional. */
			closed_time?: string | null;
			/** The custom fields associated with the deal. This field is optional. */
			custom_fields?: Record<string, KeapJsonValue> | null;
		}> | null;
	};
	'deals.listNotes': {
		/** Token for the next page of results. */
		next_page_token?: string | null;
		/** The list of Note entities. */
		notes?: Array<{
			/** Unique identifier for the model. */
			id?: string | null;
			/** The ID of the deal associated with the note. */
			deal_id?: string | null;
			/** The body content of the note. */
			body?: string | null;
			/** The ID of the user who created the note. */
			created_by?: string | null;
			/** The timestamp when the note was created. Formatted as a string according to the pattern "yyyy-MM-dd'T'HH:mm:ss.SSSXXX". */
			created_time?: string | null;
			/** The timestamp when the note was last modified. Formatted as a string according to the pattern "yyyy-MM-dd'T'HH:mm:ss.SSSXXX". */
			modified_time?: string | null;
		}> | null;
	};
	'deals.move': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'deals.moveForContacts': {
		/** List of IDs of the deals that have been moved. */
		moved_deal_ids?: Array<string> | null;
	};
	'deals.update': {
		/** Unique identifier for the model. */
		id?: string | null;
		/** The name of the deal. This field is required and must have at least one character. */
		name?: string | null;
		/** The monetary value of the deal. This field is required and must be valid. */
		value?: {
			/** The amount of money. This field is required. */
			amount?: number | null;
			/** The currency of the money. This field is required. */
			currency?: string | null;
		} | null;
		/** The list of IDs of contacts associated with the deal. This field is required. */
		contact_ids?: Array<string> | null;
		/** The stage of the deal. This field is required and must be valid. */
		stage_id?: string | null;
		/** The time when the deal was assigned to the current stage. This field is required. */
		stage_assignment_time?: string | null;
		/** The list of IDs of owners of the deal. This field is required. */
		owner_ids?: Array<string> | null;
		/** The list of task IDs associated with the deal. This field is required. */
		task_ids?: Array<string> | null;
		/** The order of the deal. This field is optional. */
		order_id?: string | null;
		/** The status of the deal. This field is required. */
		status?: string | null;
		/** The estimated close time of the deal. This field is optional. */
		estimated_close_time?: string | null;
		/** The actual close time of the deal. This field is optional. */
		closed_time?: string | null;
		/** The custom fields associated with the deal. This field is optional. */
		custom_fields?: Record<string, KeapJsonValue> | null;
	};
	'deals.updateNote': {
		/** Unique identifier for the model. */
		id?: string | null;
		/** The ID of the deal associated with the note. */
		deal_id?: string | null;
		/** The body content of the note. */
		body?: string | null;
		/** The ID of the user who created the note. */
		created_by?: string | null;
		/** The timestamp when the note was created. Formatted as a string according to the pattern "yyyy-MM-dd'T'HH:mm:ss.SSSXXX". */
		created_time?: string | null;
		/** The timestamp when the note was last modified. Formatted as a string according to the pattern "yyyy-MM-dd'T'HH:mm:ss.SSSXXX". */
		modified_time?: string | null;
	};
	'deals.validateCustomFields': {
		errors?: Array<{
			path?: Array<Record<string, KeapJsonValue>> | null;
			error_code?: string | null;
			message?: string | null;
			/** To trace this error in the logs */
			args?: KeapJsonValue | null;
			logref?: string | null;
		}> | null;
		warnings?: Array<{
			path?: Array<Record<string, KeapJsonValue>> | null;
			error_code?: string | null;
			message?: string | null;
			/** To trace this error in the logs */
			args?: KeapJsonValue | null;
			logref?: string | null;
		}> | null;
	};
	'discounts.createCategory': KeapCategoryDiscount;
	'discounts.createCategoryCriteria': KeapDiscountCriteria;
	'discounts.createFreeTrial': KeapFreeTrialDiscount;
	'discounts.createFreeTrialCriteria': KeapDiscountCriteria;
	'discounts.createOrderTotal': KeapOrderTotalDiscount;
	'discounts.createOrderTotalCriteria': KeapDiscountCriteria;
	'discounts.createProduct': KeapProductDiscount;
	'discounts.createProductCriteria': KeapDiscountCriteria;
	'discounts.createShipping': KeapShippingDiscount;
	'discounts.createShippingCriteria': KeapDiscountCriteria;
	'discounts.deleteCategory': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'discounts.deleteCategoryCriteria': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'discounts.deleteFreeTrial': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'discounts.deleteFreeTrialCriteria': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'discounts.deleteOrderTotal': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'discounts.deleteOrderTotalCriteria': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'discounts.deleteProduct': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'discounts.deleteProductCriteria': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'discounts.deleteShipping': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'discounts.deleteShippingCriteria': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'discounts.getCategory': KeapCategoryDiscount;
	'discounts.getFreeTrial': KeapFreeTrialDiscount;
	'discounts.getOrderTotal': KeapOrderTotalDiscount;
	'discounts.getProduct': KeapProductDiscount;
	'discounts.getShipping': KeapShippingDiscount;
	'discounts.listCategories': KeapListCategoryDiscountsResponse;
	'discounts.listFreeTrials': KeapListFreeTrialDiscountsResponse;
	'discounts.listOrderTotals': KeapListOrderTotalDiscountsResponse;
	'discounts.listProducts': KeapListProductDiscountsResponse;
	'discounts.listShipping': KeapListShippingDiscountsResponse;
	'discounts.updateCategory': KeapCategoryDiscount;
	'discounts.updateFreeTrial': KeapFreeTrialDiscount;
	'discounts.updateOrderTotal': KeapOrderTotalDiscount;
	'discounts.updateProduct': KeapProductDiscount;
	'discounts.updateShipping': KeapShippingDiscount;
	'emailAddresses.getStatus': KeapRestEmailAddressStatus;
	'emailAddresses.listStatuses': KeapListEmailAddressStatusResponse;
	'emailAddresses.updateStatus': KeapRestEmailAddressStatus;
	'emails.batchCreate': KeapEmailsSentList;
	'emails.batchDelete': KeapDeleteEmailsResponse;
	'emails.create': KeapEmailSentWithContent;
	'emails.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'emails.get': KeapEmailSentWithContent;
	'emails.getTemplate': KeapEmailTemplate;
	'emails.list': KeapListEmailsSentResponse;
	'emails.listTemplates': KeapListEmailTemplatesResponse;
	'emails.send': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'emails.sendTemplate': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'files.create': KeapFileMetadata;
	'files.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'files.get': KeapFileMetadata;
	'files.getData': string;
	'files.list': KeapListFilesResponse;
	'files.update': KeapFileMetadata;
	'formFieldTemplates.get': {
		/** The ID of the form field template */
		id?: string | null;
		/** The name of the form field template */
		name?: string | null;
		/** The description of the form field template */
		description?: string | null;
		/** The type of form */
		form_type?: string | null;
		/** The fields of the form field template */
		fields?: Array<{
			/** The unique ID of the field (e.g., 'standard.givenName', 'custom.123', 'formOnly.favoriteColor') */
			id?: string | null;
			type?: string | null;
			/** The label for this field. If null, falls back to a default label based on field type. Blank values (empty strings) are accepted and will be used as-is. */
			label?: string | null;
			/** The definition of an helperText */
			helper_text?: {
				/** The helper text of the form field */
				text?: string | null;
				/** The value that determines if the helper text is visible */
				always_visible?: boolean | null;
			} | null;
			/** The input type of this field (e.g., Text, Email, Select, Radio, Checkboxes). Indicates how the field should be rendered by consumers. */
			input_type?: string | null;
		}> | null;
	};
	'formFieldTemplates.list': {
		/** List of form field templates */
		form_field_templates?: Array<{
			/** The ID of the form field template */
			id?: string | null;
			/** The name of the form field template */
			name?: string | null;
			/** The description of the form field template */
			description?: string | null;
			/** The type of form */
			form_type?: string | null;
			/** The fields of the form field template */
			fields?: Array<{
				/** The unique ID of the field (e.g., 'standard.givenName', 'custom.123', 'formOnly.favoriteColor') */
				id?: string | null;
				type?: string | null;
				/** The label for this field. If null, falls back to a default label based on field type. Blank values (empty strings) are accepted and will be used as-is. */
				label?: string | null;
				/** The definition of an helperText */
				helper_text?: {
					/** The helper text of the form field */
					text?: string | null;
					/** The value that determines if the helper text is visible */
					always_visible?: boolean | null;
				} | null;
				/** The input type of this field (e.g., Text, Email, Select, Radio, Checkboxes). Indicates how the field should be rendered by consumers. */
				input_type?: string | null;
			}> | null;
		}> | null;
		/** The next pagination token. An empty value means no more results. */
		next_page_token?: string | null;
	};
	'forms.create': {
		/** The ID of the form */
		id?: string | null;
		/** The slug of the form */
		slug?: string | null;
		/** The ID of the account that owns the form */
		tenant_id?: string | null;
		/** The type of form */
		form_type?: string | null;
		/** The title of the form */
		title?: string | null;
		/** The description of the form */
		description?: string | null;
		/** The headline of the form */
		headline?: string | null;
		/** The fields of the form */
		fields?: Array<{
			/** The unique ID of the field (e.g., 'standard.givenName', 'custom.123', 'formOnly.favoriteColor') */
			id?: string | null;
			type?: string | null;
			/** The label for this field. If null, falls back to a default label based on field type. Blank values (empty strings) are accepted and will be used as-is. */
			label?: string | null;
			/** The definition of an helperText */
			helper_text?: {
				/** The helper text of the form field */
				text?: string | null;
				/** The value that determines if the helper text is visible */
				always_visible?: boolean | null;
			} | null;
			/** The input type of this field (e.g., Text, Email, Select, Radio, Checkboxes). Indicates how the field should be rendered by consumers. */
			input_type?: string | null;
		}> | null;
		/** The button label of a form */
		button_label?: string | null;
		/** The status of the form */
		status?: string | null;
		/** Whether the form has ever been published before */
		ever_published?: boolean | null;
		/** The time when the status of the form was last changed */
		last_status_change_time?: string | null;
		/** The destination to show after submitting the form; if null the default thank-you page is shown */
		redirect?: {
			/** The type of redirect */
			type?: string | null;
			/** The URL to redirect to */
			url?: string | null;
		} | null;
		/** When the form was created */
		create_time?: string | null;
		/** The ID of the user who created the form */
		created_by?: string | null;
		/** When the form was last updated */
		update_time?: string | null;
		/** The ID of the user who last updated the form */
		updated_by?: string | null;
		/** HTML embed snippet for embedding this form on external websites. Only present for published Lead forms with a slug. */
		embed_code?: string | null;
		/** Direct URL to the publicly hosted form. Only present for published Lead forms with a slug. */
		hosted_url?: string | null;
	};
	'forms.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'forms.get': {
		/** The ID of the form */
		id?: string | null;
		/** The slug of the form */
		slug?: string | null;
		/** The ID of the account that owns the form */
		tenant_id?: string | null;
		/** The type of form */
		form_type?: string | null;
		/** The title of the form */
		title?: string | null;
		/** The description of the form */
		description?: string | null;
		/** The headline of the form */
		headline?: string | null;
		/** The fields of the form */
		fields?: Array<{
			/** The unique ID of the field (e.g., 'standard.givenName', 'custom.123', 'formOnly.favoriteColor') */
			id?: string | null;
			type?: string | null;
			/** The label for this field. If null, falls back to a default label based on field type. Blank values (empty strings) are accepted and will be used as-is. */
			label?: string | null;
			/** The definition of an helperText */
			helper_text?: {
				/** The helper text of the form field */
				text?: string | null;
				/** The value that determines if the helper text is visible */
				always_visible?: boolean | null;
			} | null;
			/** The input type of this field (e.g., Text, Email, Select, Radio, Checkboxes). Indicates how the field should be rendered by consumers. */
			input_type?: string | null;
		}> | null;
		/** The button label of a form */
		button_label?: string | null;
		/** The status of the form */
		status?: string | null;
		/** Whether the form has ever been published before */
		ever_published?: boolean | null;
		/** The time when the status of the form was last changed */
		last_status_change_time?: string | null;
		/** The destination to show after submitting the form; if null the default thank-you page is shown */
		redirect?: {
			/** The type of redirect */
			type?: string | null;
			/** The URL to redirect to */
			url?: string | null;
		} | null;
		/** When the form was created */
		create_time?: string | null;
		/** The ID of the user who created the form */
		created_by?: string | null;
		/** When the form was last updated */
		update_time?: string | null;
		/** The ID of the user who last updated the form */
		updated_by?: string | null;
		/** HTML embed snippet for embedding this form on external websites. Only present for published Lead forms with a slug. */
		embed_code?: string | null;
		/** Direct URL to the publicly hosted form. Only present for published Lead forms with a slug. */
		hosted_url?: string | null;
	};
	'forms.getStyle': {
		/** The tenant that owns the form style */
		tenant_id?: string | null;
		/** Form style properties */
		properties?: {
			/** Submit button styling properties */
			submit_button?: {
				/** Alignment of the submit button. Allowed values: LEFT, RIGHT, CENTER, FULL_WIDTH (checkout only) */
				alignment?: string | null;
				/** Background color of the submit button (hex code) */
				background_color?: string | null;
				/** Text color of the submit button (hex code) */
				text_color?: string | null;
			} | null;
			/** Form page styling properties */
			form_page?: {
				/** Background color of the form page (hex code) */
				background_color?: string | null;
			} | null;
		} | null;
		/** Form style options */
		options?: {
			/** Whether to hide the logo on the form */
			hide_logo?: boolean | null;
		} | null;
		/** When the form style was created */
		create_time?: string | null;
		/** The ID of the user who created the form style */
		created_by_id?: string | null;
		/** When the form style was last updated */
		update_time?: string | null;
		/** The ID of the user who last updated the form style */
		updated_by_id?: string | null;
	};
	'forms.list': {
		/** List of forms */
		forms?: Array<{
			/** The ID of the form */
			id?: string | null;
			/** The slug of the form */
			slug?: string | null;
			/** The ID of the account that owns the form */
			tenant_id?: string | null;
			/** The type of form */
			form_type?: string | null;
			/** The title of the form */
			title?: string | null;
			/** The description of the form */
			description?: string | null;
			/** The headline of the form */
			headline?: string | null;
			/** The fields of the form */
			fields?: Array<{
				/** The unique ID of the field (e.g., 'standard.givenName', 'custom.123', 'formOnly.favoriteColor') */
				id?: string | null;
				type?: string | null;
				/** The label for this field. If null, falls back to a default label based on field type. Blank values (empty strings) are accepted and will be used as-is. */
				label?: string | null;
				/** The definition of an helperText */
				helper_text?: {
					/** The helper text of the form field */
					text?: string | null;
					/** The value that determines if the helper text is visible */
					always_visible?: boolean | null;
				} | null;
				/** The input type of this field (e.g., Text, Email, Select, Radio, Checkboxes). Indicates how the field should be rendered by consumers. */
				input_type?: string | null;
			}> | null;
			/** The button label of a form */
			button_label?: string | null;
			/** The status of the form */
			status?: string | null;
			/** Whether the form has ever been published before */
			ever_published?: boolean | null;
			/** The time when the status of the form was last changed */
			last_status_change_time?: string | null;
			/** The destination to show after submitting the form; if null the default thank-you page is shown */
			redirect?: {
				/** The type of redirect */
				type?: string | null;
				/** The URL to redirect to */
				url?: string | null;
			} | null;
			/** When the form was created */
			create_time?: string | null;
			/** The ID of the user who created the form */
			created_by?: string | null;
			/** When the form was last updated */
			update_time?: string | null;
			/** The ID of the user who last updated the form */
			updated_by?: string | null;
			/** HTML embed snippet for embedding this form on external websites. Only present for published Lead forms with a slug. */
			embed_code?: string | null;
			/** Direct URL to the publicly hosted form. Only present for published Lead forms with a slug. */
			hosted_url?: string | null;
		}> | null;
		/** The next pagination token. An empty value means no more results. */
		next_page_token?: string | null;
	};
	'forms.submit': {
		/** The ID of the submission */
		id?: string | null;
		/** The ID of the form that was submitted */
		form_id?: string | null;
		/** The type of form that was submitted */
		form_type?: string | null;
		/** The tenant ID of the form that was submitted */
		tenant_id?: string | null;
		/** The ID of the target object (contact) associated with the form submission */
		target_id?: string | null;
		/** Data of the submitted form */
		data?: Record<string, KeapJsonValue> | null;
		/** Data returned by the target after submitting the form */
		target_response?: string | null;
		/** Whether a new contact was created from this submission */
		new_contact_created?: boolean | null;
		/** Status of the submission */
		status?: string | null;
		/** Date of the submission */
		create_time?: string | null;
		/** The ID of the user who created the form submission */
		created_by?: string | null;
		/** The ID of the submission source. For example if the submission is coming from a lead page, this would be the ID of the lead page. */
		source_id?: string | null;
		/** The type of the submission source, valid values are INTERNAL, LEAD, CHECKOUT, LANDING_PAGE */
		source_type?: string | null;
		/** The URL of the page where the form is being submitted from */
		source_url?: string | null;
		/** The type of the submission source display */
		source_display_type?: string | null;
		/** ID of the site containing the form that was submitted */
		site_id?: string | null;
		/** ID of the page containing the form that was submitted */
		page_id?: string | null;
		/** ID of the visitor that submitted the form */
		visitor_id?: string | null;
		/** ID of the visit that included the form submission */
		visit_id?: string | null;
		/** UTM source info that included the form submission */
		utm_source?: string | null;
		/** UTM medium info that included the form submission */
		utm_medium?: string | null;
		/** UTM term info that included the form submission */
		utm_term?: string | null;
		/** UTM campaign info that included the form submission */
		utm_campaign?: string | null;
		/** UTM content info that included the form submission */
		utm_content?: string | null;
	};
	'forms.update': {
		/** The ID of the form */
		id?: string | null;
		/** The slug of the form */
		slug?: string | null;
		/** The ID of the account that owns the form */
		tenant_id?: string | null;
		/** The type of form */
		form_type?: string | null;
		/** The title of the form */
		title?: string | null;
		/** The description of the form */
		description?: string | null;
		/** The headline of the form */
		headline?: string | null;
		/** The fields of the form */
		fields?: Array<{
			/** The unique ID of the field (e.g., 'standard.givenName', 'custom.123', 'formOnly.favoriteColor') */
			id?: string | null;
			type?: string | null;
			/** The label for this field. If null, falls back to a default label based on field type. Blank values (empty strings) are accepted and will be used as-is. */
			label?: string | null;
			/** The definition of an helperText */
			helper_text?: {
				/** The helper text of the form field */
				text?: string | null;
				/** The value that determines if the helper text is visible */
				always_visible?: boolean | null;
			} | null;
			/** The input type of this field (e.g., Text, Email, Select, Radio, Checkboxes). Indicates how the field should be rendered by consumers. */
			input_type?: string | null;
		}> | null;
		/** The button label of a form */
		button_label?: string | null;
		/** The status of the form */
		status?: string | null;
		/** Whether the form has ever been published before */
		ever_published?: boolean | null;
		/** The time when the status of the form was last changed */
		last_status_change_time?: string | null;
		/** The destination to show after submitting the form; if null the default thank-you page is shown */
		redirect?: {
			/** The type of redirect */
			type?: string | null;
			/** The URL to redirect to */
			url?: string | null;
		} | null;
		/** When the form was created */
		create_time?: string | null;
		/** The ID of the user who created the form */
		created_by?: string | null;
		/** When the form was last updated */
		update_time?: string | null;
		/** The ID of the user who last updated the form */
		updated_by?: string | null;
		/** HTML embed snippet for embedding this form on external websites. Only present for published Lead forms with a slug. */
		embed_code?: string | null;
		/** Direct URL to the publicly hosted form. Only present for published Lead forms with a slug. */
		hosted_url?: string | null;
	};
	'forms.updateStyle': {
		/** The tenant that owns the form style */
		tenant_id?: string | null;
		/** Form style properties */
		properties?: {
			/** Submit button styling properties */
			submit_button?: {
				/** Alignment of the submit button. Allowed values: LEFT, RIGHT, CENTER, FULL_WIDTH (checkout only) */
				alignment?: string | null;
				/** Background color of the submit button (hex code) */
				background_color?: string | null;
				/** Text color of the submit button (hex code) */
				text_color?: string | null;
			} | null;
			/** Form page styling properties */
			form_page?: {
				/** Background color of the form page (hex code) */
				background_color?: string | null;
			} | null;
		} | null;
		/** Form style options */
		options?: {
			/** Whether to hide the logo on the form */
			hide_logo?: boolean | null;
		} | null;
		/** When the form style was created */
		create_time?: string | null;
		/** The ID of the user who created the form style */
		created_by_id?: string | null;
		/** When the form style was last updated */
		update_time?: string | null;
		/** The ID of the user who last updated the form style */
		updated_by_id?: string | null;
	};
	'hooks.create': {
		key?: string | null;
		eventKey?: string | null;
		hookUrl?: string | null;
		status?: string | null;
	};
	'hooks.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'hooks.get': {
		key?: string | null;
		eventKey?: string | null;
		hookUrl?: string | null;
		status?: string | null;
	};
	'hooks.list': Array<{
		key?: string | null;
		eventKey?: string | null;
		hookUrl?: string | null;
		status?: string | null;
	}>;
	'hooks.listEventKeys': Array<string>;
	'hooks.update': {
		key?: string | null;
		eventKey?: string | null;
		hookUrl?: string | null;
		status?: string | null;
	};
	'hooks.verify': {
		key?: string | null;
		eventKey?: string | null;
		hookUrl?: string | null;
		status?: string | null;
	};
	'hooks.verifyDelayed': {
		key?: string | null;
		eventKey?: string | null;
		hookUrl?: string | null;
		status?: string | null;
	};
	'integrations.achieveWordPressOptInGoal': KeapAchieveWordPressOptInGoalResult;
	'integrations.createWordPressOptIn': KeapWordPressOptInOption;
	'integrations.deleteWordPressOptIn': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'integrations.listWordPressOptIns': KeapListWordPressOptInOptionsResponse;
	'leadSourceCategories.create': KeapLeadSourceCategory;
	'leadSourceCategories.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'leadSourceCategories.get': KeapLeadSourceCategory;
	'leadSourceCategories.list': KeapListLeadSourceCategoriesResponse;
	'leadSourceCategories.update': KeapLeadSourceCategory;
	'leadSources.create': KeapLeadSource;
	'leadSources.createExpense': KeapLeadSourceExpense;
	'leadSources.createRecurringExpense': KeapLeadSourceRecurringExpense;
	'leadSources.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'leadSources.deleteExpense': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'leadSources.deleteRecurringExpense': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'leadSources.get': KeapLeadSource;
	'leadSources.getExpense': KeapLeadSourceExpense;
	'leadSources.getRecurringExpense': KeapLeadSourceRecurringExpense;
	'leadSources.list': KeapListLeadSourcesResponse;
	'leadSources.listExpenses': KeapListLeadSourceExpensesResponse;
	'leadSources.listExpensesOfRecurringExpense': KeapListLeadSourceExpensesResponse;
	'leadSources.listRecurringExpenses': KeapListLeadSourceRecurringExpensesResponse;
	'leadSources.update': KeapLeadSource;
	'leadSources.updateExpense': KeapLeadSourceExpense;
	'leadSources.updateRecurringExpense': KeapLeadSourceRecurringExpense;
	'locales.getCountry': KeapCountry;
	'locales.getDefaultOptions': {
		contact_types?: Array<string> | null;
		title_types?: Array<string> | null;
		suffix_types?: Array<string> | null;
		phone_types?: Array<string> | null;
		fax_types?: Array<string> | null;
	};
	'locales.getProvince': KeapProvince;
	'locales.listCountries': KeapListCountriesResponse;
	'locales.listProvinces': KeapListProvincesResponse;
	'merchants.list': KeapListMerchantsResponse;
	'notes.createCustomField': KeapCustomFieldMetaData;
	'notes.createCustomFieldGroup': KeapCustomFieldGroup;
	'notes.createCustomFieldTab': KeapCustomFieldTab;
	'notes.deleteCustomField': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'notes.deleteCustomFieldGroup': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'notes.deleteCustomFieldTab': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'notes.getCustomFieldGroup': KeapCustomFieldGroup;
	'notes.getCustomFieldTab': KeapCustomFieldTab;
	'notes.getModel': KeapObjectModel;
	'notes.list': KeapListNotesResponse;
	'notes.listCustomFieldGroups': KeapListCustomFieldGroupsResponse;
	'notes.listCustomFieldTabs': KeapListCustomFieldTabsResponse;
	'notes.listTemplates': KeapListNoteTemplateResponse;
	'notes.updateCustomField': KeapCustomFieldMetaData;
	'notes.updateCustomFieldGroup': KeapCustomFieldGroup;
	'notes.updateCustomFieldTab': KeapCustomFieldTab;
	'oauth.getUserInfo': KeapGetUserInfoResponse;
	'opportunities.create': KeapRestV2Opportunity;
	'opportunities.createCustomField': KeapCustomFieldMetaData;
	'opportunities.createCustomFieldGroup': KeapCustomFieldGroup;
	'opportunities.createCustomFieldTab': KeapCustomFieldTab;
	'opportunities.createStage': KeapRestOpportunityStage;
	'opportunities.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.deleteCustomField': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.deleteCustomFieldGroup': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.deleteCustomFieldTab': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.deleteStage': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.get': KeapRestV2Opportunity;
	'opportunities.getCustomFieldGroup': KeapCustomFieldGroup;
	'opportunities.getCustomFieldTab': KeapCustomFieldTab;
	'opportunities.getModel': KeapObjectModel;
	'opportunities.getStage': KeapRestOpportunityStage;
	'opportunities.getStageMove': KeapOpportunityStageMove;
	'opportunities.list': KeapListOpportunitiesResponse;
	'opportunities.listCustomFieldGroups': KeapListCustomFieldGroupsResponse;
	'opportunities.listCustomFieldTabs': KeapListCustomFieldTabsResponse;
	'opportunities.listStageMoves': KeapListOpportunityStageMoveResponse;
	'opportunities.listStages': KeapListOpportunityStagesResponse;
	'opportunities.update': KeapRestV2Opportunity;
	'opportunities.updateCustomField': KeapCustomFieldMetaData;
	'opportunities.updateCustomFieldGroup': KeapCustomFieldGroup;
	'opportunities.updateCustomFieldTab': KeapCustomFieldTab;
	'opportunities.updateStage': KeapRestOpportunityStage;
	'orders.applyItemCommission': KeapOrderItem;
	'orders.applyTax': KeapOrderV2;
	'orders.attachFile': KeapOrderV2;
	'orders.create': KeapOrderV2;
	'orders.createCustomField': KeapCustomFieldMetaData;
	'orders.createCustomFieldGroup': KeapCustomFieldGroup;
	'orders.createCustomFieldTab': KeapCustomFieldTab;
	'orders.createItem': KeapOrderItem;
	'orders.createPayment': KeapPaymentResult;
	'orders.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'orders.deleteCustomField': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'orders.deleteCustomFieldGroup': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'orders.deleteCustomFieldTab': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'orders.deleteItem': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'orders.detachFile': KeapOrderV2;
	'orders.get': KeapOrderV2;
	'orders.getCustomFieldGroup': KeapCustomFieldGroup;
	'orders.getCustomFieldTab': KeapCustomFieldTab;
	'orders.getItem': KeapOrderItem;
	'orders.getModel': KeapObjectModel;
	'orders.list': KeapListOrders;
	'orders.listCustomFieldGroups': KeapListCustomFieldGroupsResponse;
	'orders.listCustomFieldTabs': KeapListCustomFieldTabsResponse;
	'orders.listPayments': KeapListOrderPaymentsResponse;
	'orders.replacePaymentPlan': {
		auto_charge?: boolean | null;
		credit_card_id?: number | null;
		payment_gateway?: {
			merchant_account_id?: number | null;
			use_default?: boolean | null;
		} | null;
		initial_payment_amount?: number | null;
		initial_payment_date?: string | null;
		plan_start_date?: string | null;
		number_of_payments?: number | null;
		days_between_payments?: number | null;
	};
	'orders.update': KeapOrderV2;
	'orders.updateCustomField': KeapCustomFieldMetaData;
	'orders.updateCustomFieldGroup': KeapCustomFieldGroup;
	'orders.updateCustomFieldTab': KeapCustomFieldTab;
	'orders.updateItem': KeapOrderItem;
	'orders.updatePayment': KeapInvoiceOrderPayment;
	'paymentMethodConfigs.create': KeapPaymentMethodConfig;
	'paymentMethods.list': KeapListPaymentMethodsResponse;
	'pipelineStages.countDeals': number;
	'pipelineStages.create': {
		/** Unique identifier for the model. */
		id?: string | null;
		/** The name of the stage. */
		name?: string | null;
		/** The ID of the pipeline. */
		pipeline_id?: string | null;
	};
	'pipelineStages.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'pipelineStages.get': {
		/** Unique identifier for the model. */
		id?: string | null;
		/** The name of the stage. */
		name?: string | null;
		/** The ID of the pipeline. */
		pipeline_id?: string | null;
	};
	'pipelineStages.list': {
		/** Token for the next page of results. */
		next_page_token?: string | null;
		/** The list of stages. */
		stages?: Array<{
			/** Unique identifier for the model. */
			id?: string | null;
			/** The name of the stage. */
			name?: string | null;
			/** The ID of the pipeline. */
			pipeline_id?: string | null;
		}> | null;
	};
	'pipelineStages.listDeals': {
		/** Token for the next page of results. */
		next_page_token?: string | null;
		/** The list of deals in a stage. */
		deals?: Array<{
			/** Unique identifier for the model. */
			id?: string | null;
			/** The name of the deal. This field is required and must have at least one character. */
			name?: string | null;
			/** The monetary value of the deal. This field is required and must be valid. */
			value?: {
				/** The amount of money. This field is required. */
				amount?: number | null;
				/** The currency of the money. This field is required. */
				currency?: string | null;
			} | null;
			/** The list of IDs of contacts associated with the deal. This field is required. */
			contact_ids?: Array<string> | null;
			/** The stage of the deal. This field is required and must be valid. */
			stage_id?: string | null;
			/** The time when the deal was assigned to the current stage. This field is required. */
			stage_assignment_time?: string | null;
			/** The list of IDs of owners of the deal. This field is required. */
			owner_ids?: Array<string> | null;
			/** The list of task IDs associated with the deal. This field is required. */
			task_ids?: Array<string> | null;
			/** The order of the deal. This field is optional. */
			order_id?: string | null;
			/** The status of the deal. This field is required. */
			status?: string | null;
			/** The estimated close time of the deal. This field is optional. */
			estimated_close_time?: string | null;
			/** The actual close time of the deal. This field is optional. */
			closed_time?: string | null;
			/** The custom fields associated with the deal. This field is optional. */
			custom_fields?: Record<string, KeapJsonValue> | null;
		}> | null;
	};
	'pipelineStages.update': {
		/** Unique identifier for the model. */
		id?: string | null;
		/** The name of the stage. */
		name?: string | null;
		/** The ID of the pipeline. */
		pipeline_id?: string | null;
	};
	'pipelines.bulkUpdateDeals': {
		/** Indicates whether the stage move was successful. */
		stage_move_success?: boolean | null;
		/** Error message if the stage move was not successful. */
		error_message?: string | null;
	};
	'pipelines.countDeals': number;
	'pipelines.create': {
		/** Unique identifier for the model. */
		id?: string | null;
		/** The name of the pipeline. */
		name?: string | null;
	};
	'pipelines.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'pipelines.get': {
		/** Unique identifier for the model. */
		id?: string | null;
		/** The name of the pipeline. */
		name?: string | null;
	};
	'pipelines.getDisplayForm': {
		/** Groups of properties to display on the form. */
		groups?: Array<{
			/** Unique identifier for the display group. */
			id?: string | null;
			/** Determines the order for where this display group shows up on the form. */
			sort_order?: number | null;
			/** The title of the display group. */
			title?: string | null;
			/** The description of the display group. */
			description?: string | null;
			/** A list of properties that will be displayed in this group. */
			properties?: Array<{
				/** Unique identifier for the display property. */
				id?: string | null;
				/** The custom field that defines this display property. */
				property?: {
					/** The identifier of the custom field. */
					id?: string | null;
					/** The name of the custom field. This field is optional. */
					name?: string | null;
					/** The type of the custom field. This field is optional and must be a valid PipelineCustomFieldType. */
					type?: {
						/** The base primitive type of the custom field. This field is required. */
						primitive_type?: string | null;
						/** The discriminator for the model property type. This field is required. */
						discriminator?: string | null;
						/** The array property type of the custom field. This field is optional. */
						array?: {
							/** The type of the list contained in the array property. This field is required. */
							list_type?: KeapJsonValue | null;
						} | null;
						/** The reference property type of the custom field. This field is optional. */
						ref?: {
							/** The reference type for the custom field. This field is required. */
							reference_type?: {
								/** The category of the custom field reference type. */
								category?: string | null;
								/** The name of the custom field reference type. */
								name?: string | null;
							} | null;
							/** The list of fields for the reference custom field. */
							fields?: Array<string> | null;
						} | null;
					} | null;
					/** The label of the custom field. This field is optional. */
					label?: string | null;
					/** The description of the custom field. This field is optional. */
					description?: string | null;
					/** The helper text for the custom field. This field is optional and is serialized to JSON as "helper_text". */
					helper_text?: string | null;
					/** The default value of the custom field. This field is optional and must be a valid Object. */
					default_value?: Record<string, KeapJsonValue> | null;
					/** The list of validators for the custom field. This field is optional and must be a list of valid PipelineCustomFieldPropertyValidator. */
					validators?: Array<{
						/** The size validator for the custom field. This field is required. */
						size?: {
							/** The type of size validation for the custom field. This field is required. */
							size_type?: string | null;
							/** The size value for the custom field. */
							size?: number | null;
						} | null;
						/** Indicates whether the custom field is required. */
						required?: boolean | null;
					}> | null;
					/** The display options for the custom field. This field is optional and must be a valid DisplayOptions. */
					display_options?: {
						/** The type of display options. This field is required. */
						type?: string | null;
						/** Indicates whether the custom field is hidden. */
						hidden?: boolean | null;
						/** The display options for array type custom fields. This field is optional. */
						array_display_options?: {
							/** Indicates if the array is sortable. */
							sortable?: boolean | null;
							/** Display options for the items in the array. This field is required. */
							item_options?: KeapJsonValue | null;
						} | null;
						/** The display options for reference type custom fields. This field is optional. */
						reference_type_display_options?: {
							/** Indicates whether the reference custom field is hidden. */
							hidden?: boolean | null;
							/** The card display options for the reference custom field. This field is optional. */
							card_options?: {
								/** The properties of the card custom field. */
								card_properties?: Array<{
									/** The name of the property. */
									property_name?: string | null;
									/** The display styles associated with the property. */
									styles?: Array<string> | null;
								}> | null;
							} | null;
							/** The title property for the reference custom field. */
							title_property?: string | null;
							/** The description property for the reference custom field. */
							description_property?: string | null;
							/** The display type for the reference custom field. This field is optional. */
							reference_display_type?: string | null;
							/** The empty state content for the reference custom field. This field is optional. */
							empty_state?: {
								/** The list of titles for the empty state. */
								title?: Array<string> | null;
								/** The list of descriptions for the empty state. */
								description?: Array<string> | null;
							} | null;
							/** The component name for the reference custom field. */
							component_name?: string | null;
						} | null;
						/** The display options for date and time type custom fields. This field is optional. */
						date_time_display_options?: {
							/** Indicates whether past dates are allowed. */
							allow_past_dates?: boolean | null;
							/** Indicates whether future dates are allowed. */
							allow_future_dates?: boolean | null;
						} | null;
						/** The display options for boolean type custom fields. This field is optional. */
						boolean_display_options?: {
							/** The display type for the boolean custom field. This field is required. */
							display_type?: string | null;
						} | null;
						/** The display options for duration type custom fields. This field is optional. */
						duration?: {
							/** The list of duration units for the custom field. This field is optional. */
							duration_units?: Array<string> | null;
						} | null;
					} | null;
					/** The options for the custom field. This field is optional and must be a valid PipelineCustomFieldOptions. */
					options?: {
						/** The default option ID for the custom field. */
						default_option_id?: string | null;
						/** The display type of the custom field options. This field is required. */
						display_type?: string | null;
						/** The source of the custom field options. This field is optional. */
						option_source?: {
							/** The category of the custom field reference type. */
							category?: string | null;
							/** The name of the custom field reference type. */
							name?: string | null;
						} | null;
						/** The list of custom field option groups. */
						groups?: Array<{
							/** The header of the custom field option group. */
							header?: string | null;
							/** The list of custom field options in the group. */
							options?: Array<{
								/** The identifier of the custom field option. */
								id?: string | null;
								/** The title of the custom field option. */
								title?: string | null;
								/** The subtitle of the custom field option. */
								subtitle?: string | null;
								/** The sort order of the custom field option. */
								sort_order?: number | null;
							}> | null;
							/** The sort order of the custom field option group. */
							sort_order?: number | null;
						}> | null;
					} | null;
				} | null;
				/** The source of the display property. */
				source?: string | null;
				/** Represents the domain (e.g., pipeline, contact) that this display property belongs to. */
				system_field_record?: string | null;
				/** Represents the identifier of the system field that is in that displayProperty. The source of this field will depend on the domain (e. g., "dealName" in pipelines) */
				system_field_id?: string | null;
				/** The label to display on this property to help users identify it */
				label?: string | null;
				/** Documentation that explains the purpose of this property */
				description?: string | null;
				/** More detailed explanation of the property to be shown if a user requests more information about it */
				helper_text?: string | null;
				/** The value of this property if a value is not explicitly provided */
				default_value?: KeapJsonValue | null;
				/** Allowed values for this property */
				display_options?: {
					/** The type of display options. This field is required. */
					type?: string | null;
					/** Indicates whether the custom field is hidden. */
					hidden?: boolean | null;
					/** The display options for array type custom fields. This field is optional. */
					array_display_options?: {
						/** Indicates if the array is sortable. */
						sortable?: boolean | null;
						/** Display options for the items in the array. This field is required. */
						item_options?: KeapJsonValue | null;
					} | null;
					/** The display options for reference type custom fields. This field is optional. */
					reference_type_display_options?: {
						/** Indicates whether the reference custom field is hidden. */
						hidden?: boolean | null;
						/** The card display options for the reference custom field. This field is optional. */
						card_options?: {
							/** The properties of the card custom field. */
							card_properties?: Array<{
								/** The name of the property. */
								property_name?: string | null;
								/** The display styles associated with the property. */
								styles?: Array<string> | null;
							}> | null;
						} | null;
						/** The title property for the reference custom field. */
						title_property?: string | null;
						/** The description property for the reference custom field. */
						description_property?: string | null;
						/** The display type for the reference custom field. This field is optional. */
						reference_display_type?: string | null;
						/** The empty state content for the reference custom field. This field is optional. */
						empty_state?: {
							/** The list of titles for the empty state. */
							title?: Array<string> | null;
							/** The list of descriptions for the empty state. */
							description?: Array<string> | null;
						} | null;
						/** The component name for the reference custom field. */
						component_name?: string | null;
					} | null;
					/** The display options for date and time type custom fields. This field is optional. */
					date_time_display_options?: {
						/** Indicates whether past dates are allowed. */
						allow_past_dates?: boolean | null;
						/** Indicates whether future dates are allowed. */
						allow_future_dates?: boolean | null;
					} | null;
					/** The display options for boolean type custom fields. This field is optional. */
					boolean_display_options?: {
						/** The display type for the boolean custom field. This field is required. */
						display_type?: string | null;
					} | null;
					/** The display options for duration type custom fields. This field is optional. */
					duration?: {
						/** The list of duration units for the custom field. This field is optional. */
						duration_units?: Array<string> | null;
					} | null;
				} | null;
			}> | null;
		}> | null;
	};
	'pipelines.getOutcomeLabels': {
		/** Token for the next page of results. */
		next_page_token?: string | null;
		/** The list of outcome labels. */
		outcome_labels?: Array<{
			/** The status of the deal. This field is required. */
			value?: string | null;
			/** The label for the outcome. This field is optional but must have at least one character if provided. */
			label?: string | null;
		}> | null;
	};
	'pipelines.list': {
		/** Token for the next page of results. */
		next_page_token?: string | null;
		/** The list of pipelines. */
		pipelines?: Array<{
			/** Unique identifier for the model. */
			id?: string | null;
			/** The name of the pipeline. */
			name?: string | null;
		}> | null;
	};
	'pipelines.listDeals': {
		/** Token for the next page of results. */
		next_page_token?: string | null;
		/** The list of deals. */
		deals?: Array<{
			id?: string | null;
			name?: string | null;
			/** Represents a monetary value with an amount and currency. */
			value?: {
				/** The amount of money. This field is required. */
				amount?: number | null;
				/** The currency of the money. This field is required. */
				currency?: string | null;
			} | null;
			stage_id?: string | null;
			stage_name?: string | null;
			stage_assignment_time?: string | null;
			close_time?: string | null;
			estimated_close_time?: string | null;
			contact_ids?: Array<string> | null;
			owner_ids?: Array<string> | null;
			task_ids?: Array<string> | null;
			/** Enum representing the status of a deal. */
			status?: string | null;
			order?: string | null;
		}> | null;
	};
	'pipelines.listStages': {
		/** Token for the next page of results. */
		next_page_token?: string | null;
		/** The list of stages. */
		stages?: Array<{
			/** Unique identifier for the model. */
			id?: string | null;
			/** The name of the stage. */
			name?: string | null;
			/** The ID of the pipeline. */
			pipeline_id?: string | null;
		}> | null;
	};
	'pipelines.listSummaries': {
		/** Token for the next page of results. */
		next_page_token?: string | null;
		/** The list of pipeline summaries. */
		pipeline_summaries?: Array<{
			/** The ID of the pipeline. Can be null and must be a string of digits if present. */
			pipeline_id?: string | null;
			/** The name of the pipeline. Must be a non-null string with a length between 1 and 255 characters. */
			pipeline_name?: string | null;
			/** The total count of deals in the pipeline. Can be null. */
			stat_total_deal_count?: number | null;
			/** The count of new deals in the pipeline. Can be null. */
			stat_new_deal_count?: number | null;
		}> | null;
	};
	'pipelines.setOutcomeLabels': {
		/** Token for the next page of results. */
		next_page_token?: string | null;
		/** The list of outcome labels. */
		outcome_labels?: Array<{
			/** The status of the deal. This field is required. */
			value?: string | null;
			/** The label for the outcome. This field is optional but must have at least one character if provided. */
			label?: string | null;
		}> | null;
	};
	'pipelines.update': {
		/** Unique identifier for the model. */
		id?: string | null;
		/** The name of the pipeline. */
		name?: string | null;
	};
	'pipelines.updateDisplayForm': {
		/** Groups of properties to display on the form. */
		groups?: Array<{
			/** Unique identifier for the display group. */
			id?: string | null;
			/** Determines the order for where this display group shows up on the form. */
			sort_order?: number | null;
			/** The title of the display group. */
			title?: string | null;
			/** The description of the display group. */
			description?: string | null;
			/** A list of properties that will be displayed in this group. */
			properties?: Array<{
				/** Unique identifier for the display property. */
				id?: string | null;
				/** The custom field that defines this display property. */
				property?: {
					/** The identifier of the custom field. */
					id?: string | null;
					/** The name of the custom field. This field is optional. */
					name?: string | null;
					/** The type of the custom field. This field is optional and must be a valid PipelineCustomFieldType. */
					type?: {
						/** The base primitive type of the custom field. This field is required. */
						primitive_type?: string | null;
						/** The discriminator for the model property type. This field is required. */
						discriminator?: string | null;
						/** The array property type of the custom field. This field is optional. */
						array?: {
							/** The type of the list contained in the array property. This field is required. */
							list_type?: KeapJsonValue | null;
						} | null;
						/** The reference property type of the custom field. This field is optional. */
						ref?: {
							/** The reference type for the custom field. This field is required. */
							reference_type?: {
								/** The category of the custom field reference type. */
								category?: string | null;
								/** The name of the custom field reference type. */
								name?: string | null;
							} | null;
							/** The list of fields for the reference custom field. */
							fields?: Array<string> | null;
						} | null;
					} | null;
					/** The label of the custom field. This field is optional. */
					label?: string | null;
					/** The description of the custom field. This field is optional. */
					description?: string | null;
					/** The helper text for the custom field. This field is optional and is serialized to JSON as "helper_text". */
					helper_text?: string | null;
					/** The default value of the custom field. This field is optional and must be a valid Object. */
					default_value?: Record<string, KeapJsonValue> | null;
					/** The list of validators for the custom field. This field is optional and must be a list of valid PipelineCustomFieldPropertyValidator. */
					validators?: Array<{
						/** The size validator for the custom field. This field is required. */
						size?: {
							/** The type of size validation for the custom field. This field is required. */
							size_type?: string | null;
							/** The size value for the custom field. */
							size?: number | null;
						} | null;
						/** Indicates whether the custom field is required. */
						required?: boolean | null;
					}> | null;
					/** The display options for the custom field. This field is optional and must be a valid DisplayOptions. */
					display_options?: {
						/** The type of display options. This field is required. */
						type?: string | null;
						/** Indicates whether the custom field is hidden. */
						hidden?: boolean | null;
						/** The display options for array type custom fields. This field is optional. */
						array_display_options?: {
							/** Indicates if the array is sortable. */
							sortable?: boolean | null;
							/** Display options for the items in the array. This field is required. */
							item_options?: KeapJsonValue | null;
						} | null;
						/** The display options for reference type custom fields. This field is optional. */
						reference_type_display_options?: {
							/** Indicates whether the reference custom field is hidden. */
							hidden?: boolean | null;
							/** The card display options for the reference custom field. This field is optional. */
							card_options?: {
								/** The properties of the card custom field. */
								card_properties?: Array<{
									/** The name of the property. */
									property_name?: string | null;
									/** The display styles associated with the property. */
									styles?: Array<string> | null;
								}> | null;
							} | null;
							/** The title property for the reference custom field. */
							title_property?: string | null;
							/** The description property for the reference custom field. */
							description_property?: string | null;
							/** The display type for the reference custom field. This field is optional. */
							reference_display_type?: string | null;
							/** The empty state content for the reference custom field. This field is optional. */
							empty_state?: {
								/** The list of titles for the empty state. */
								title?: Array<string> | null;
								/** The list of descriptions for the empty state. */
								description?: Array<string> | null;
							} | null;
							/** The component name for the reference custom field. */
							component_name?: string | null;
						} | null;
						/** The display options for date and time type custom fields. This field is optional. */
						date_time_display_options?: {
							/** Indicates whether past dates are allowed. */
							allow_past_dates?: boolean | null;
							/** Indicates whether future dates are allowed. */
							allow_future_dates?: boolean | null;
						} | null;
						/** The display options for boolean type custom fields. This field is optional. */
						boolean_display_options?: {
							/** The display type for the boolean custom field. This field is required. */
							display_type?: string | null;
						} | null;
						/** The display options for duration type custom fields. This field is optional. */
						duration?: {
							/** The list of duration units for the custom field. This field is optional. */
							duration_units?: Array<string> | null;
						} | null;
					} | null;
					/** The options for the custom field. This field is optional and must be a valid PipelineCustomFieldOptions. */
					options?: {
						/** The default option ID for the custom field. */
						default_option_id?: string | null;
						/** The display type of the custom field options. This field is required. */
						display_type?: string | null;
						/** The source of the custom field options. This field is optional. */
						option_source?: {
							/** The category of the custom field reference type. */
							category?: string | null;
							/** The name of the custom field reference type. */
							name?: string | null;
						} | null;
						/** The list of custom field option groups. */
						groups?: Array<{
							/** The header of the custom field option group. */
							header?: string | null;
							/** The list of custom field options in the group. */
							options?: Array<{
								/** The identifier of the custom field option. */
								id?: string | null;
								/** The title of the custom field option. */
								title?: string | null;
								/** The subtitle of the custom field option. */
								subtitle?: string | null;
								/** The sort order of the custom field option. */
								sort_order?: number | null;
							}> | null;
							/** The sort order of the custom field option group. */
							sort_order?: number | null;
						}> | null;
					} | null;
				} | null;
				/** The source of the display property. */
				source?: string | null;
				/** Represents the domain (e.g., pipeline, contact) that this display property belongs to. */
				system_field_record?: string | null;
				/** Represents the identifier of the system field that is in that displayProperty. The source of this field will depend on the domain (e. g., "dealName" in pipelines) */
				system_field_id?: string | null;
				/** The label to display on this property to help users identify it */
				label?: string | null;
				/** Documentation that explains the purpose of this property */
				description?: string | null;
				/** More detailed explanation of the property to be shown if a user requests more information about it */
				helper_text?: string | null;
				/** The value of this property if a value is not explicitly provided */
				default_value?: KeapJsonValue | null;
				/** Allowed values for this property */
				display_options?: {
					/** The type of display options. This field is required. */
					type?: string | null;
					/** Indicates whether the custom field is hidden. */
					hidden?: boolean | null;
					/** The display options for array type custom fields. This field is optional. */
					array_display_options?: {
						/** Indicates if the array is sortable. */
						sortable?: boolean | null;
						/** Display options for the items in the array. This field is required. */
						item_options?: KeapJsonValue | null;
					} | null;
					/** The display options for reference type custom fields. This field is optional. */
					reference_type_display_options?: {
						/** Indicates whether the reference custom field is hidden. */
						hidden?: boolean | null;
						/** The card display options for the reference custom field. This field is optional. */
						card_options?: {
							/** The properties of the card custom field. */
							card_properties?: Array<{
								/** The name of the property. */
								property_name?: string | null;
								/** The display styles associated with the property. */
								styles?: Array<string> | null;
							}> | null;
						} | null;
						/** The title property for the reference custom field. */
						title_property?: string | null;
						/** The description property for the reference custom field. */
						description_property?: string | null;
						/** The display type for the reference custom field. This field is optional. */
						reference_display_type?: string | null;
						/** The empty state content for the reference custom field. This field is optional. */
						empty_state?: {
							/** The list of titles for the empty state. */
							title?: Array<string> | null;
							/** The list of descriptions for the empty state. */
							description?: Array<string> | null;
						} | null;
						/** The component name for the reference custom field. */
						component_name?: string | null;
					} | null;
					/** The display options for date and time type custom fields. This field is optional. */
					date_time_display_options?: {
						/** Indicates whether past dates are allowed. */
						allow_past_dates?: boolean | null;
						/** Indicates whether future dates are allowed. */
						allow_future_dates?: boolean | null;
					} | null;
					/** The display options for boolean type custom fields. This field is optional. */
					boolean_display_options?: {
						/** The display type for the boolean custom field. This field is required. */
						display_type?: string | null;
					} | null;
					/** The display options for duration type custom fields. This field is optional. */
					duration?: {
						/** The list of duration units for the custom field. This field is optional. */
						duration_units?: Array<string> | null;
					} | null;
				} | null;
			}> | null;
		}> | null;
	};
	'productCategories.assignProducts': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'productCategories.create': KeapProductCategory;
	'productCategories.createImage': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'productCategories.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'productCategories.deleteImage': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'productCategories.get': KeapProductCategory;
	'productCategories.list': KeapListProductCategoriesResponse;
	'productCategories.listAssignedProducts': KeapListAssignedProductsResponse;
	'productCategories.update': KeapProductCategory;
	'productInterestBundles.create': KeapProductInterestBundle;
	'productInterestBundles.createInterest': KeapProductInterest;
	'productInterestBundles.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'productInterestBundles.deleteInterest': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'productInterestBundles.get': KeapProductInterestBundle;
	'productInterestBundles.list': KeapListProductInterestBundleResponse;
	'productInterestBundles.update': KeapProductInterestBundle;
	'productInterestBundles.updateInterest': KeapProductInterest;
	'products.adjustInventory': KeapRestV2ProductDetail;
	'products.create': KeapRestV2ProductDetail;
	'products.createImage': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'products.createOption': KeapProductOption;
	'products.createOptionListItem': KeapProductOption;
	'products.createSubscriptionPlan': KeapSubscriptionPlan;
	'products.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'products.deleteImage': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'products.deleteOption': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'products.deleteOptionListItem': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'products.deleteSubscriptionPlan': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'products.get': KeapRestV2ProductDetail;
	'products.getLegacyImageData': string;
	'products.getOption': KeapProductOption;
	'products.getSubscriptionPlan': KeapSubscriptionPlan;
	'products.list': KeapListProductsResponseList;
	'products.listOptions': KeapListProductOptionsResponse;
	'products.listSubscriptionPlans': KeapListSubscriptionPlansResponse;
	'products.listSync': {
		product_statuses?: Array<{
			status?: string | null;
			product?: {
				id?: number | null;
				sku?: string | null;
				url?: string | null;
				status?: number | null;
				product_name?: string | null;
				product_desc?: string | null;
				product_price?: number | null;
				product_short_desc?: string | null;
				subscription_only?: boolean | null;
				product_options?: Array<{
					id?: number | null;
					name?: string | null;
					label?: string | null;
					required?: boolean | null;
					type?: string | null;
					values?: Array<{
						id?: number | null;
						label?: string | null;
						sku?: string | null;
						index?: number | null;
						is_default?: boolean | null;
						price_adjustment?: number | null;
					}> | null;
					min_chars?: number | null;
					max_chars?: number | null;
					allow_spaces?: boolean | null;
					can_end_with_character?: boolean | null;
					can_end_with_number?: boolean | null;
					can_contain_character?: boolean | null;
					can_contain_number?: boolean | null;
					can_start_with_character?: boolean | null;
					can_start_with_number?: boolean | null;
					text_message?: string | null;
					display_index?: number | null;
				}> | null;
				subscription_plans?: Array<{
					id?: number | null;
					cycle?: number | null;
					frequency?: number | null;
					url?: string | null;
					active?: boolean | null;
					subscription_plan_name?: string | null;
					number_of_cycles?: number | null;
					plan_price?: number | null;
					subscription_plan_index?: number | null;
				}> | null;
			} | null;
		}> | null;
		count?: number | null;
		next?: string | null;
		previous?: string | null;
		sync_token?: string | null;
	};
	'products.update': KeapRestV2ProductDetail;
	'products.updateOption': KeapProductOption;
	'products.updateOptionListItem': KeapProductOption;
	'products.updateSubscriptionPlan': KeapSubscriptionPlan;
	'referrals.create': KeapReferral;
	'referrals.list': KeapListReferralsResponse;
	'reports.get': KeapReport;
	'reports.getModel': KeapReportModel;
	'reports.list': KeapListReportsResponse;
	'reports.run': KeapReportExecutionResult;
	'sales.getTransaction': {
		id?: number | null;
		test?: boolean | null;
		amount?: number | null;
		currency?: string | null;
		gateway?: string | null;
		paymentDate?: string | null;
		type?: string | null;
		status?: string | null;
		errors?: string | null;
		orders?: Array<{
			id?: number | null;
			title?: string | null;
			status?: string | null;
			recurring?: boolean | null;
			total?: number | null;
			contact?: {
				id?: number | null;
				email?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				company_name?: string | null;
				job_title?: string | null;
			} | null;
			notes?: string | null;
			terms?: string | null;
			order_type?: string | null;
			source_type?: string | null;
			creation_date?: string | null;
			modification_date?: string | null;
			order_date?: string | null;
			lead_affiliate_id?: number | null;
			sales_affiliate_id?: number | null;
			total_paid?: number | null;
			total_due?: number | null;
			shipping_information?: {
				id?: number | null;
				first_name?: string | null;
				middle_name?: string | null;
				last_name?: string | null;
				company?: string | null;
				phone?: string | null;
				street1?: string | null;
				street2?: string | null;
				city?: string | null;
				state?: string | null;
				zip?: string | null;
				country?: string | null;
				invoiceToCompany?: boolean | null;
			} | null;
			refund_total?: number | null;
			allow_payment?: boolean | null;
			allow_paypal?: boolean | null;
			order_items?: Array<{
				id?: number | null;
				jobRecurringId?: number | null;
				name?: string | null;
				description?: string | null;
				type?: string | null;
				notes?: string | null;
				quantity?: number | null;
				cost?: number | null;
				price?: number | null;
				discount?: number | null;
				specialId?: number | null;
				specialAmount?: number | null;
				specialPctOrAmt?: number | null;
				product?: {
					id?: number | null;
					name?: string | null;
					sku?: string | null;
					description?: string | null;
					shippable?: boolean | null;
					taxable?: boolean | null;
				} | null;
				subscriptionPlan?: {
					id?: number | null;
					cycle?: number | null;
					frequency?: number | null;
					active?: boolean | null;
					prorate?: boolean | null;
					subscription_plan_name?: string | null;
					number_of_cycles?: number | null;
					plan_price?: number | null;
					subscription_plan_index?: number | null;
				} | null;
			}> | null;
			payment_plan?: {
				auto_charge?: boolean | null;
				credit_card_id?: number | null;
				days_between_payments?: number | null;
				initial_payment_amount?: number | null;
				initial_payment_percent?: number | null;
				initial_payment_date?: string | null;
				number_of_payments?: number | null;
				payment_gateway?: {
					merchant_account_id?: number | null;
					use_default?: boolean | null;
					merchant_account_name?: string | null;
				} | null;
				plan_start_date?: string | null;
				payment_method_id?: string | null;
				max_charge_attempts?: number | null;
				days_between_retries?: number | null;
			} | null;
			invoice_number?: number | null;
			contact_id?: string | null;
			product_id?: string | null;
		}> | null;
		contact_id?: number | null;
		transaction_date?: string | null;
		gateway_account_name?: string | null;
		order_ids?: string | null;
		collection_method?: string | null;
	};
	'sales.listPayments': KeapListPayments;
	'sales.listTransactions': KeapListTransactions;
	'sales.setDefaultMerchant': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'settings.getApplicationConfiguration': KeapGetSettingsResponse;
	'settings.getContactOptionTypes': KeapGetContactOptionTypesResponse;
	'settings.isApplicationEnabled': KeapGetApplicationEnabledStatusResponse;
	'shipping.listMethods': KeapListRestShippingMethodsResponse;
	'subscriptions.cancel': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.create': KeapSubscription;
	'subscriptions.createCustomField': KeapCustomFieldMetaData;
	'subscriptions.createCustomFieldGroup': KeapCustomFieldGroup;
	'subscriptions.createCustomFieldTab': KeapCustomFieldTab;
	'subscriptions.deleteCustomField': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.deleteCustomFieldGroup': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.deleteCustomFieldTab': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.get': KeapSubscription;
	'subscriptions.getCustomFieldGroup': KeapCustomFieldGroup;
	'subscriptions.getCustomFieldTab': KeapCustomFieldTab;
	'subscriptions.getModel': KeapObjectModel;
	'subscriptions.invoice': KeapOrderV2;
	'subscriptions.list': KeapListSubscriptionsResponse;
	'subscriptions.listCustomFieldGroups': KeapListCustomFieldGroupsResponse;
	'subscriptions.listCustomFieldTabs': KeapListCustomFieldTabsResponse;
	'subscriptions.update': KeapSubscription;
	'subscriptions.updateCustomField': KeapCustomFieldMetaData;
	'subscriptions.updateCustomFieldGroup': KeapCustomFieldGroup;
	'subscriptions.updateCustomFieldTab': KeapCustomFieldTab;
	'tags.applyToContacts': KeapApplyTagsResponse;
	'tags.countContacts': KeapTagContactCount;
	'tags.create': KeapTag;
	'tags.createCategory': KeapTagCategory;
	'tags.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'tags.deleteCategory': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'tags.get': KeapTag;
	'tags.getCategory': KeapGetTagCategoryResponse;
	'tags.list': KeapListTagsResponse;
	'tags.listCategories': KeapListTagCategoriesResponse;
	'tags.listCompanies': KeapListTaggedCompaniesResponse;
	'tags.listContactAssociations': KeapListTagContactAssociationsResponse;
	'tags.listContacts': KeapListTaggedContactsResponse;
	'tags.removeFromContacts': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'tags.update': KeapUpdateTagResponse;
	'tags.updateCategory': KeapUpdateTagCategoryResponse;
	'taskAppointments.list': KeapListTaskAppointmentsResponse;
	'tasks.create': KeapTask;
	'tasks.createCustomField': KeapCreateCustomFieldResponse;
	'tasks.createCustomFieldGroup': KeapCustomFieldGroup;
	'tasks.createCustomFieldTab': KeapCustomFieldTab;
	'tasks.delete': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.deleteCustomField': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.deleteCustomFieldGroup': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.deleteCustomFieldTab': {
		/** Keap accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': KeapTask;
	'tasks.getCustomFieldGroup': KeapCustomFieldGroup;
	'tasks.getCustomFieldTab': KeapCustomFieldTab;
	'tasks.getModel': KeapObjectModel;
	'tasks.list': KeapListTasksResponse;
	'tasks.listCustomFieldGroups': KeapListCustomFieldGroupsResponse;
	'tasks.listCustomFieldTabs': KeapListCustomFieldTabsResponse;
	'tasks.update': KeapUpdateTaskResponse;
	'tasks.updateCustomField': KeapCustomFieldMetaData;
	'tasks.updateCustomFieldGroup': KeapCustomFieldGroup;
	'tasks.updateCustomFieldTab': KeapCustomFieldTab;
	'userGroups.get': KeapUserGroup;
	'userGroups.list': KeapListUserGroupsResponse;
	'users.create': {
		address?: {
			line1?: string | null;
			line2?: string | null;
			locality?: string | null;
			region?: string | null;
			zip_code?: string | null;
			zip_four?: string | null;
			country_code?: string | null;
		} | null;
		website?: string | null;
		partner?: boolean | null;
		status?: string | null;
		company_name?: string | null;
		email_address?: string | null;
		phone_numbers?: Array<{
			number?: string | null;
			extension?: string | null;
			field?: string | null;
			type?: string | null;
			number_e164?: string | null;
		}> | null;
		fax_numbers?: Array<{
			number?: string | null;
			field?: string | null;
			type?: string | null;
		}> | null;
		given_name?: string | null;
		family_name?: string | null;
		middle_name?: string | null;
		preferred_name?: string | null;
		time_zone?: string | null;
		job_title?: string | null;
		infusionsoft_id?: string | null;
		date_created?: string | null;
		created_by?: number | null;
		last_updated?: string | null;
		last_updated_by?: number | null;
		global_user_id?: number | null;
		id?: number | null;
	};
	'users.get': KeapUser;
	'users.getSignature': string;
	'users.list': KeapListUsersPaginatedResponse;
	'users.update': KeapUser;
	'webforms.getHtml': {
		/** The response body as text. */
		text: string;
		/** The content type Keap answered with. */
		contentType: string | null;
	};
	'webforms.list': KeapListWebformsResponse;
};
