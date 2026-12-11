// Generated from Sellsy's OpenAPI spec (https://docs.sellsy.com/api/v2/dist/sellsy.v2.latest.yaml,
// fetched 2026-12-11); sellsy-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type SellsyJsonValue =
	| null
	| boolean
	| number
	| string
	| SellsyJsonValue[]
	| { [key: string]: SellsyJsonValue | undefined };

export const SELLSY_OPERATION_IDS = [
	'accountingCodes.create',
	'accountingCodes.delete',
	'accountingCodes.list',
	'accountingCodes.searchAccountingCodes',
	'accountingJournal.create',
	'accountingJournal.exportAccountingJournal',
	'accountingJournal.get',
	'accountingJournal.list',
	'accounts.activateConformities',
	'accounts.getConformities',
	'accounts.getDocuments',
	'activities.create',
	'activities.exportCrm',
	'activities.getCrm',
	'activities.metaCrmMetas',
	'activities.searchCrm',
	'addresses.list',
	'ai.extractExtraction',
	'assignedStaffLabels.list',
	'calendarEvents.create',
	'calendarEvents.delete',
	'calendarEvents.get',
	'calendarEvents.getLabels',
	'calendarEvents.list',
	'calendarEvents.searchCalendarEvents',
	'calendarEvents.update',
	'calendars.list',
	'checkLabels.list',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.list',
	'comments.searchComments',
	'comments.update',
	'companies.convert',
	'companies.create',
	'companies.createAddresses',
	'companies.createPayments',
	'companies.delete',
	'companies.deleteAddresses',
	'companies.exportCompanies',
	'companies.get',
	'companies.getAddresses',
	'companies.getCompanyAddress',
	'companies.getContacts',
	'companies.getCustomFields',
	'companies.getFavouriteFilters',
	'companies.getFiles',
	'companies.getSmartTags',
	'companies.linkContacts',
	'companies.linkSmartTags',
	'companies.list',
	'companies.searchCompanies',
	'companies.setSharing',
	'companies.unlinkContacts',
	'companies.update',
	'companies.updateAddresses',
	'companies.updateContacts',
	'companies.updateCustomFields',
	'contacts.create',
	'contacts.createAddresses',
	'contacts.delete',
	'contacts.deleteAddresses',
	'contacts.exportContacts',
	'contacts.get',
	'contacts.getAddresses',
	'contacts.getCompanies',
	'contacts.getContactAddress',
	'contacts.getCustomFields',
	'contacts.getFavouriteFilters',
	'contacts.getFiles',
	'contacts.getSmartTags',
	'contacts.linkSmartTags',
	'contacts.list',
	'contacts.searchContacts',
	'contacts.setSharing',
	'contacts.update',
	'contacts.updateAddresses',
	'contacts.updateCustomFields',
	'countries.list',
	'creditNotes.compute',
	'creditNotes.create',
	'creditNotes.get',
	'creditNotes.getCustomFields',
	'creditNotes.getFavouriteFilters',
	'creditNotes.getFiles',
	'creditNotes.getInvoices',
	'creditNotes.getPayments',
	'creditNotes.getSmartTags',
	'creditNotes.linkDiscountInclTaxes',
	'creditNotes.linkInvoices',
	'creditNotes.linkPayments',
	'creditNotes.linkSmartTags',
	'creditNotes.list',
	'creditNotes.searchCreditNotes',
	'creditNotes.setSharing',
	'creditNotes.unlinkDiscountInclTaxes',
	'creditNotes.unlinkInvoices',
	'creditNotes.unlinkPayments',
	'creditNotes.update',
	'creditNotes.updateCustomFields',
	'creditNotes.validate',
	'currencies.list',
	'customActivities.create',
	'customActivities.delete',
	'customActivities.get',
	'customActivities.list',
	'customActivities.search',
	'customActivities.update',
	'customActivityTypes.create',
	'customActivityTypes.get',
	'customActivityTypes.list',
	'customActivityTypes.update',
	'customFields.create',
	'customFields.get',
	'customFields.list',
	'deliveries.create',
	'deliveries.get',
	'deliveries.list',
	'deliveries.setSharing',
	'depositInvoices.compute',
	'depositInvoices.create',
	'depositInvoices.get',
	'depositInvoices.getCreditNotes',
	'depositInvoices.getCustomFields',
	'depositInvoices.getFiles',
	'depositInvoices.getPayments',
	'depositInvoices.getSmartTags',
	'depositInvoices.linkPayments',
	'depositInvoices.linkSmartTags',
	'depositInvoices.list',
	'depositInvoices.prepare',
	'depositInvoices.quickCreate',
	'depositInvoices.searchDepositInvoices',
	'depositInvoices.setSharing',
	'depositInvoices.unlinkPayments',
	'depositInvoices.update',
	'depositInvoices.updateCustomFields',
	'depositInvoices.validate',
	'directories.create',
	'directories.delete',
	'directories.get',
	'directories.getFiles',
	'directories.update',
	'discountInclTaxes.create',
	'discountInclTaxes.delete',
	'discountInclTaxes.get',
	'discountInclTaxes.list',
	'discountInclTaxes.update',
	'documentLayouts.list',
	'documents.convertModels',
	'documents.createModels',
	'documents.deleteModels',
	'documents.getModel',
	'documents.getModels',
	'documents.getModelsTags',
	'documents.searchModels',
	'documents.setSharingModels',
	'documents.updateModels',
	'email.create',
	'email.getAuthenticate',
	'email.getEmailTemplate',
	'email.getEmailTemplateWithContent',
	'email.getSystemTemplates',
	'email.getTemplates',
	'email.getTemplatesTags',
	'email.validateDomain',
	'emails.get',
	'emails.getThreads',
	'estimates.cancelEsignEstimate',
	'estimates.compute',
	'estimates.create',
	'estimates.createSignature',
	'estimates.exportEstimates',
	'estimates.get',
	'estimates.getCustomFields',
	'estimates.getEsignEstimate',
	'estimates.getFavouriteFilters',
	'estimates.getFiles',
	'estimates.getPayments',
	'estimates.getSmartTags',
	'estimates.linkDiscountInclTaxes',
	'estimates.linkPayments',
	'estimates.linkSmartTags',
	'estimates.list',
	'estimates.searchEstimates',
	'estimates.setSharing',
	'estimates.unlinkDiscountInclTaxes',
	'estimates.unlinkPayments',
	'estimates.update',
	'estimates.updateCustomFields',
	'estimates.updateStatus',
	'files.delete',
	'files.get',
	'files.update',
	'fiscalYears.list',
	'groups.list',
	'individuals.convert',
	'individuals.create',
	'individuals.createAddresses',
	'individuals.createPayments',
	'individuals.delete',
	'individuals.deleteAddresses',
	'individuals.get',
	'individuals.getAddresses',
	'individuals.getContacts',
	'individuals.getCustomFields',
	'individuals.getFavouriteFilters',
	'individuals.getFiles',
	'individuals.getIndividualAddress',
	'individuals.getSmartTags',
	'individuals.linkSmartTags',
	'individuals.list',
	'individuals.searchIndividuals',
	'individuals.setSharing',
	'individuals.update',
	'individuals.updateAddresses',
	'individuals.updateCustomFields',
	'invoices.compute',
	'invoices.create',
	'invoices.exportInvoices',
	'invoices.get',
	'invoices.getCreditNotes',
	'invoices.getCustomFields',
	'invoices.getFavouriteFilters',
	'invoices.getFiles',
	'invoices.getPayments',
	'invoices.getSmartTags',
	'invoices.linkCreditNotes',
	'invoices.linkDiscountInclTaxes',
	'invoices.linkPayments',
	'invoices.linkSmartTags',
	'invoices.list',
	'invoices.searchInvoices',
	'invoices.setSharing',
	'invoices.unlinkCreditNotes',
	'invoices.unlinkDiscountInclTaxes',
	'invoices.unlinkPayments',
	'invoices.update',
	'invoices.updateCustomFields',
	'invoices.validate',
	'items.create',
	'items.createDeclinationsPriceExceptions',
	'items.createPriceExceptions',
	'items.delete',
	'items.deleteDeclinationsPriceExceptions',
	'items.deletePriceExceptions',
	'items.get',
	'items.getCustomFields',
	'items.getDeclinations',
	'items.getDeclinationsPriceExceptions',
	'items.getDeclinationsPrices',
	'items.getFavouriteFilters',
	'items.getPriceExceptions',
	'items.getPrices',
	'items.list',
	'items.putPrices',
	'items.searchBarcodes',
	'items.searchDeclinations',
	'items.searchDeclinationsPriceExceptions',
	'items.searchItems',
	'items.searchPriceExceptions',
	'items.update',
	'items.updateCustomFields',
	'items.updateDeclinationsPriceExceptions',
	'items.updatePriceExceptions',
	'languages.list',
	'listings.exportExports',
	'listings.getExports',
	'listings.listExports',
	'listings.rescheduleExports',
	'listings.searchExports',
	'listings.updateExports',
	'notifications.create',
	'notifications.delete',
	'notifications.getSettings',
	'notifications.list',
	'notifications.markMarkAllAsRead',
	'notifications.markMarkAsRead',
	'notifications.putSettings',
	'ocr.getPurInvoice',
	'ocr.getPurInvoiceMetas',
	'ocr.searchPurInvoice',
	'opportunities.create',
	'opportunities.delete',
	'opportunities.exportOpportunities',
	'opportunities.get',
	'opportunities.getCategories',
	'opportunities.getCategoriesSources',
	'opportunities.getCustomFields',
	'opportunities.getFavouriteFilters',
	'opportunities.getFiles',
	'opportunities.getOpportunitiesCategory',
	'opportunities.getPipelines',
	'opportunities.getPipelinesSteps',
	'opportunities.getSmartTags',
	'opportunities.getSources',
	'opportunities.linkSmartTags',
	'opportunities.list',
	'opportunities.patchOpportunity',
	'opportunities.searchOpportunities',
	'opportunities.searchPipelines',
	'opportunities.searchPipelinesSteps',
	'opportunities.searchSources',
	'opportunities.searchSteps',
	'opportunities.setSharing',
	'opportunities.update',
	'opportunities.updateCustomFields',
	'opportunities.updateStepRank',
	'orders.cancelEsignOrder',
	'orders.compute',
	'orders.create',
	'orders.createSignature',
	'orders.get',
	'orders.getCustomFields',
	'orders.getEsignOrder',
	'orders.getFavouriteFilters',
	'orders.getFiles',
	'orders.getPayments',
	'orders.getSmartTags',
	'orders.linkDiscountInclTaxes',
	'orders.linkPayments',
	'orders.linkSmartTags',
	'orders.list',
	'orders.searchOrders',
	'orders.setSharing',
	'orders.unlinkDiscountInclTaxes',
	'orders.unlinkPayments',
	'orders.update',
	'orders.updateCustomFields',
	'paymentTerms.list',
	'payments.create',
	'payments.delete',
	'payments.get',
	'payments.getMethods',
	'payments.getPaymentMethods',
	'payments.list',
	'payments.searchMethods',
	'phoneCalls.create',
	'phoneCalls.delete',
	'phoneCalls.get',
	'phoneCalls.list',
	'phoneCalls.searchPhoneCalls',
	'phoneCalls.update',
	'profiles.list',
	'proformaInvoices.getCustomFields',
	'proformaInvoices.setSharing',
	'progressInvoices.compute',
	'progressInvoices.create',
	'progressInvoices.setSharing',
	'progressInvoices.update',
	'proposals.cancelEsignProposalDocument',
	'proposals.createSignatureDocuments',
	'proposals.generateModelsGenerateDocument',
	'proposals.getDocuments',
	'proposals.getEsignProposalDocument',
	'proposals.getModels',
	'proposals.getProposalModel',
	'proposals.searchModels',
	'quotas.get',
	'rateCategories.create',
	'rateCategories.delete',
	'rateCategories.get',
	'rateCategories.list',
	'rateCategories.update',
	'scopes.getTree',
	'scopes.list',
	'search.list',
	'settings.getAccountingCharts',
	'settings.getEmail',
	'settings.getEmailTags',
	'settings.getSubscription',
	'settings.putAccountingCharts',
	'settings.putEmail',
	'smartTags.delete',
	'smartTags.list',
	'staffs.create',
	'staffs.deleteLicenses',
	'staffs.get',
	'staffs.list',
	'staffs.putLicenses',
	'staffs.searchStaffs',
	'staffs.update',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.deletePaymentInstallments',
	'subscriptions.get',
	'subscriptions.getPaymentInstallments',
	'subscriptions.list',
	'subscriptions.patchPaymentInstallments',
	'subscriptions.searchPaymentInstallments',
	'subscriptions.searchSubscriptions',
	'subscriptions.update',
	'subscriptions.updatePaymentInstallments',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.getLabels',
	'tasks.list',
	'tasks.searchTasks',
	'tasks.update',
	'taxes.create',
	'taxes.delete',
	'taxes.get',
	'taxes.getAccountingCodes',
	'taxes.getTaxAccountingChart',
	'taxes.list',
	'taxes.searchTaxes',
	'taxes.update',
	'taxes.updateAccountingCodes',
	'teams.list',
	'timeline.create',
	'units.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.getEvents',
	'webhooks.list',
	'webhooks.searchWebhooks',
	'webhooks.update',
] as const;

export type SellsyOperationId = (typeof SELLSY_OPERATION_IDS)[number];

/** Entity type */
export type SellsyActivityFiltersFragment182Input =
	| 'email'
	| 'calendar_event'
	| 'staff'
	| 'task'
	| 'comment'
	| 'snippettracking'
	| 'phonecall'
	| 'contact'
	| 'prospect'
	| 'opportunity'
	| 'campaign'
	| 'client'
	| 'supplier'
	| 'invoice'
	| 'estimate';

/** Staff schemas according of current user level of visibility on staffs */
export type SellsyActivityFragment14Input = SellsyStaffFragment15Input & {
	/** Staff phone number */
	phone_number?: string | null;
	/** Staff mobile number */
	mobile_number?: string | null;
	/** Staff fax number */
	fax_number?: string | null;
	/** Civility of staff */
	civility?: 'mr' | 'mrs' | 'ms' | null;
	/** Staff privilège profile */
	profile?: number;
	/** Staff team position */
	team?: {
		id?: number;
		name?: string;
	} | null;
	/** Staff job */
	job?: {
		id?: number;
		name?: string;
	} | null;
	/** Staff time zone */
	timezone?: string;
	/** Staff language */
	language?: string;
};

export type SellsyActivityFragment17Input = {
	/** Company can be updated */
	can_be_updated?: boolean | null;
	/** Company can be delete */
	can_be_deleted?: boolean | null;
	/** Company Addresses can be listed */
	view_companies_addresses?: boolean | null;
	/** Company Addresses can be created */
	create_companies_addresses?: boolean | null;
	/** Company Addresses can be updated */
	update_companies_addresses?: boolean | null;
	/** Company Addresses can be deleted */
	delete_companies_addresses?: boolean | null;
};

export type SellsyActivityFragment54Input = {
	/** Contact can be updated */
	can_be_updated?: boolean | null;
	/** Contact can be deleted */
	can_be_deleted?: boolean | null;
	/** Contact Addresses can be listed */
	view_contacts_addresses?: boolean | null;
	/** Contact Addresses can be created */
	create_contacts_addresses?: boolean | null;
	/** Contact Addresses can be updated */
	update_contacts_addresses?: boolean | null;
	/** Contact Addresses can be deleted */
	delete_contacts_addresses?: boolean | null;
};

export type SellsyCommentFiltersFragment120Input = {
	type:
		| 'opportunity'
		| 'company'
		| 'individual'
		| 'contact'
		| 'item'
		| 'estimate'
		| 'creditnote'
		| 'order'
		| 'delivery'
		| 'proforma'
		| 'invoice'
		| 'model'
		| 'purchase-order'
		| 'purchase-delivery'
		| 'purchase-invoice'
		| 'purchase-creditnote'
		| 'redactor-template'
		| 'redactor-document'
		| 'campaign';
	id: number;
};

/** Timetracking details (requires the timetracking plugin) */
export type SellsyCommentUpdateItemFragment119Input = {
	/** Timetracking duration in seconds */
	duration: number;
	/** Timetracking service ID related */
	service: number;
};

export type SellsyCompanyFragment2Input = {
	/** Company Siret */
	siret?: string | null;
	/** Company Siren */
	siren?: string | null;
	/** VAT number */
	vat?: string | null;
	/** APE/NAF Code */
	ape_naf_code?: string | null;
	/** Company type */
	company_type?: string | null;
	/** RCS immatriculation code */
	rcs_immatriculation?: string | null;
	/** The company declares it has no French legal identifiers — SIREN, SIRET and VAT requirements are skipped for electronic invoicing */
	force_vat_exempt?: boolean;
};

export type SellsyCompanyFragment3Input = {
	/** Twitter account */
	twitter?: string | null;
	/** Facebook account */
	facebook?: string | null;
	/** Linkedin account */
	linkedin?: string | null;
	/** Instagram account */
	instagram?: string | null;
};

export type SellsyContactCreateItemFragment10Input =
	SellsyContactItemFragment11Input & {
		_embed?: SellsyContactItemFragment12Input;
	};

/** Custom fields */
export type SellsyContactCreateItemFragment104Input = Array<{
	/** Custom Field id */
	id: number;
	value: SellsySellsyParameterFragment105Input;
}>;

/** Optional custom field values, saved with the contact in the same request (same format as the custom-fields route). They are validated along with the contact: on any error, nothing is saved. When this key is sent, every required contact custom field must be in it, unless the contact already has a… */
export type SellsyContactCreateItemFragment122Input = Array<{
	/** Custom Field id */
	id: number;
	value: SellsySellsyParameterFragment105Input;
}>;

/** Id of favourite filters <br><i>(see endpoint to list favourite filters)</i> */
export type SellsyContactFiltersFragment56Input = number;

export type SellsyContactItemFragment11Input = {
	/** Civility of staff */
	civility?: 'mr' | 'mrs' | 'ms' | null;
	/** Contact first name */
	first_name?: string | null;
	/** Contact name */
	last_name?: string | null;
	/** Contact email */
	email?: string | null;
	/** Contact website */
	website?: string | null;
	/** Contact phone number */
	phone_number?: string | null;
	/** Contact mobile number */
	mobile_number?: string | null;
	/** Contact Fax number */
	fax_number?: string | null;
	/** Contact job */
	position?: string | null;
	/** Contact birth date */
	birth_date?: string | null;
	/** Contact avatar */
	avatar?: string | null;
	/** Note on contact */
	note?: string;
	social?: SellsyCompanyFragment3Input;
	sync?: {
		/** Activate the mailchimp synchronization */
		mailchimp?: boolean;
		/** Activate the mailjet synchronization */
		mailjet?: boolean;
		/** Activate the simplemail synchronization */
		simplemail?: boolean;
	};
	/** Datetime of creating contact */
	created?: string;
	/** Status archived or not */
	is_archived?: boolean;
	/** list of campaign type subcribed */
	marketing_campaigns_subscriptions?: Array<
		'sms' | 'phone' | 'email' | 'postal_mail' | 'custom'
	>;
	/** Whether the contact consents to email tracking */
	email_tracking_optin?: boolean;
};

export type SellsyContactItemFragment12Input = {
	/** Invoicing address */
	invoicing_address?: SellsySaleEmbedFragment7Input | null;
	/** Delivery address */
	delivery_address?: SellsySaleEmbedFragment7Input | null;
	/** Count of opportunities */
	opportunities?: number | null;
	/** Count of estimates */
	estimates?: number | null;
	/** Count of invoices */
	invoices?: number | null;
	/** Count of orders */
	orders?: number | null;
	/** Count of deliveries */
	deliveries?: number | null;
	/** Count of proposals */
	proposals?: number | null;
	/** Ids of the linked proposals, sorted by ascending id */
	proposals_ids?: Array<number> | null;
	/** Smart-tags linked */
	smart_tags?: SellsySaleEmbedFragment13Input | null;
	owner?:
		| (SellsyActivityFragment14Input & Record<string, SellsyJsonValue>)
		| null;
	/** Companies linked to the contact */
	company?: Array<
		SellsySaleEmbedFragment1Input & {
			_embed?: SellsySellsyParameterFragment16Input | null;
		}
	> | null;
} & SellsySaleEmbedFragment18Input &
	SellsySaleEmbedFragment5Input & {
		/** Contact ACL */
		acl?: SellsyActivityFragment54Input | null;
	};

/** Whether the document uses the eco tax of its catalog rows. Set at creation only (ignored on update). When not provided, inherited from the parent document (document model or converted document), otherwise true. The compute only reads this field: when not provided, it keeps the eco tax of the… */
export type SellsyCreateModelFragment100Input = boolean;

/** Precision for decimal numbers. On create, update and compute, each field is optional: a missing field keeps the current value (the company one on create and compute), and the compute rounds with the resulting precisions. In the response, unit_price and quantity give the precision in use, never… */
export type SellsyCreateModelFragment101Input = {
	/** Precision of unit price, null to use the main precision */
	unit_price?: number | null;
	/** Precision of quantity, null to use the main precision */
	quantity?: number | null;
	/** Main precision of the document. Could be overrided for unit_price/quantity */
	main?: number;
};

/** Display format of the amounts on the document. On create and update, each field is optional and a missing field keeps the current value, but the two separators must be sent together. */
export type SellsyCreateModelFragment102Input = {
	/** Position of the currency symbol around the amounts. On invoices and credit notes subject to the e-invoicing display rules, none is replaced by the company currency position (right when it is none as well). */
	currency_position?: 'both' | 'left' | 'right' | 'none';
	/** Decimal separator, sent with thousands_separator */
	decimal_separator?: '.' | ',';
	/** Thousands separator, sent with decimal_separator and different from it */
	thousands_separator?: ' ' | '.' | ',';
};

/** Optional custom field values, saved with the document in the same request (same format as the custom-fields route). They are validated along with the document: on any error, nothing is saved. When this key is sent, every required document custom field must be in it, unless the document already… */
export type SellsyCreateModelFragment103Input =
	SellsyContactCreateItemFragment104Input;

export type SellsyCreateModelFragment91Input =
	| ({
			type?: 'single';
			/** Row description <br><br><b>Note:</b> Date variables, called "tag", can be integrated in this property, they will be replaced by the real value when converting the document template to a document <br>> Refer to endpoint's description of list available tags for document model. */
			description?: SellsyJsonValue;
	  } & SellsyInvoiceOneFragment92Input)
	| SellsyInvoiceOneFragment93Input
	| ({
			type?: 'catalog';
			/** Row description <br><br><b>Note:</b> Date variables, called "tag", can be integrated in this property, they will be replaced by the real value when converting the document template to a document <br>> Refer to endpoint's description of list available tags for document model. */
			description?: SellsyJsonValue;
	  } & SellsyInvoiceOneFragment94Input)
	| ({
			type?: 'comment';
			/** Comment content <br><br><b>Note:</b> Date variables, called "tag", can be integrated in this property, they will be replaced by the real value when converting the document template to a document <br>> Refer to endpoint's description of list available tags for document model. */
			text?: SellsyJsonValue;
	  } & SellsyInvoiceOneFragment95Input)
	| SellsyInvoiceOneFragment96Input
	| SellsyInvoiceOneFragment97Input
	| SellsyInvoiceOneFragment98Input
	| SellsyInvoiceOneFragment99Input;

/** Filter the list by e-invoicing lifecycle status code, as returned by the `lifecycle_status.status` field. Applies on top of `status`, which targets the classic status: a request setting both returns documents matching each of them. The `Status` column is the label returned alongside the code in… */
export type SellsyCreditNoteFiltersFragment206Input = Array<
	| 200
	| 201
	| 202
	| 203
	| 204
	| 205
	| 206
	| 207
	| 208
	| 209
	| 210
	| 211
	| 212
	| 213
	| 214
	| 220
	| 221
	| 224
	| 227
	| 501
	| 900
	| 1000
>;

/** The filter by due date */
export type SellsyDealsFiltersFragment149Input = {
	start?: string;
	end?: string;
} | null;

/** The filter by event labels */
export type SellsyDealsFiltersFragment150Input = Array<number> | null;

/** The filter by task labels */
export type SellsyDealsFiltersFragment151Input = Array<number> | null;

/** The filter by phonecall labels */
export type SellsyDealsFiltersFragment152Input = Array<number> | null;

/** Objects linked to the deposit invoice : - Contact is the contact of company linked to the deposit invoice. There may be no or one contact. */
export type SellsyDepositInvoiceCreateFragment208Input = Array<{
	/** ID of related */
	id?: number;
	/** Type of related */
	type?: 'contact';
}>;

/** Payment terms of the invoice */
export type SellsyDepositInvoiceCreateFragment209Input =
	| {
			/** Payment terms id */
			id: number;
			/** Payment terms code */
			code?: 'onorder';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Payment terms code */
			code?: 'endmonth';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Payment terms code */
			code?: 'received';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Payment terms code */
			code?: 'oninvoice';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Payment terms code */
			code?: 'nextmonth';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Is pay deadlines at end of the month */
			end_of_month: boolean;
			/** Payment terms code */
			code?: '30days';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Is pay deadlines at end of the month */
			end_of_month: boolean;
			/** Payment terms code */
			code?: '45days';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Is pay deadlines at end of the month */
			end_of_month: boolean;
			/** Payment terms code */
			code?: '60days';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Number of days for pay deadlines */
			x_days: number;
			code?: 'xdays';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Number of days for pay deadlines */
			x_days: number;
			/** Details of payment terms */
			description: string;
			code?: 'scaled';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Due date of the payment term */
			due_date: string;
			code?: 'custom';
	  };

/** Document settings detail */
export type SellsyDepositInvoiceCreateFragment210Input = {
	/** Payment modules options */
	payments?: {
		payment_modules: Array<'stripe' | 'atos' | 'paypal' | 'adyen' | 'stancer'>;
		direct_debit_module: 'stripe' | 'gocardless' | null;
	} | null;
	/** PDF generation option. When the electronic invoicing reform applies, the following fields are forced to `true` and any provided value will be ignored: `show_vat_number`, `show_siren`, `show_quantity_column`, `show_unit_cost_column`, `show_amount_column`, `show_taxes_column`,… */
	pdf_display?: {
		/** Show bank account information */
		show_bank_account?: boolean;
		/** Show check label information */
		show_check_label?: boolean;
		/** Show siret */
		show_siret?: boolean;
		/** Show siren */
		show_siren?: boolean;
		/** Show vat number */
		show_vat_number?: boolean;
		/** Show company reference */
		show_company_reference?: boolean;
		/** Show payment methods */
		show_payment_methods?: boolean;
		/** Show payment terms */
		show_payment_terms?: boolean;
		/** Show payment deadlines */
		show_payment_deadlines?: boolean;
		/** Show contact name */
		show_contact_name?: boolean;
		/** Show legal text dedicated to European VAT */
		show_vat_law_text?: boolean;
		/** Show legal text on late payment interests */
		show_late_penalty_warning_text?: boolean;
		/** Show the early payment discount mention */
		show_early_payment_discount_mention?: boolean;
		/** Show sale type column on documents */
		show_sale_type?: boolean;
		/** Show terms and conditions text page */
		show_terms_and_conditions_text?: boolean;
	};
	/** Assigned staff label displayed on document. */
	assigned_staff_label_id?: number | null;
};

export type SellsyDepositInvoiceCreateFragment211Input =
	| {
			/** Estimate must be in the statuses: draft, sent, read, accepted, refused, expired */
			type?: 'estimate';
			/** Parent object id */
			id?: number;
	  }
	| {
			/** Order must be in the statuses: draft, sent, read, accepted, refused, expired */
			type?: 'order';
			/** Parent object id */
			id?: number;
	  }
	| {
			/** Proforma must be in the statuses: draft, sent, read, accepted, refused, expired */
			type?: 'proforma';
			/** Parent object id */
			id?: number;
	  };

export type SellsyDepositInvoiceCreateFragment212Input = {
	type: 'deposit';
	/** Amount or percent of the deposit row. The amount is expressed including VAT. <br/> Amount is based on the remaining amount of parent : <br/> <ul> <li>If the parent document has 100€ at 20% VAT and there is already a deposit invoice of 60€, the due amount is 40€. </li> <li>Thus, the amount cannot… */
	amount: {
		type: 'amount' | 'percent';
		/** Value of the deposit row */
		value: string;
	};
	/** Tax identifier. Must be one of the VAT rates in the parent document */
	tax_id: number;
	/** Row description */
	description?: string;
};

export type SellsyDepositInvoiceUpdateFragment126Input = {
	/** Row Identifier */
	id: number;
	text?: string;
};

export type SellsyDepositInvoiceUpdateFragment127Input = {
	/** Row Identifier */
	id: number;
	text?: string;
};

export type SellsyDepositInvoiceUpdateFragment213Input = {
	/** Row identifier */
	id: number;
	/** Amount or percent of the deposit row. The amount is expressed including VAT. <br/> Amount is based on the remaining amount of parent : <br/> <ul> <li>If the parent document has 100€ at 20% VAT and there is already a deposit invoice of 60€, the due amount is 40€. </li> <li>Thus, the amount cannot… */
	amount?: {
		type: 'amount' | 'percent';
		/** Value of the deposit row */
		value: string;
	};
	/** Row description */
	description?: string;
};

/** Object type */
export type SellsyEmailSendBodyFragment184Input =
	| 'company'
	| 'contact'
	| 'client'
	| 'supplier'
	| 'prospect'
	| 'individual'
	| 'estimate'
	| 'invoice'
	| 'delivery'
	| 'order'
	| 'creditnote'
	| 'proforma'
	| 'opportunity'
	| 'purInvoice'
	| 'purCreditNote'
	| 'purOrder'
	| 'purDelivery'
	| 'staff'
	| 'proposal';

export type SellsyEmailSendBodyFragment185Input = {
	/** Participant name */
	name?: string | null;
	/** Participant email */
	email: string;
	/** Related objects */
	related?: Array<{
		/** Object id */
		id: number;
		type: SellsyEmailSendBodyFragment184Input;
	}>;
};

/** The email attachment info */
export type SellsyEmailSendBodyFragment186Input = {
	/** Attachment filename without extension */
	name: string;
	/** Deprecated, no longer use. Attachment file size in byte */
	size?: number;
	/** Content type of the attached file in rfc6838 format (MIME types) */
	content_type: string;
	/** Attachment file content disposition */
	content_disposition: 'attachment' | 'inline';
	/** Attachment file extension */
	extension: string;
	/** Type of the linked object */
	relatedType?: 'estimate' | 'invoice';
	/** Id of the linked object */
	relatedId?: number;
};

/** Total weight of product to ship */
export type SellsyEstimateComputeFragment123Input = {
	/** Unit of the weight */
	unit?: 'g' | 'kg' | 'oz' | 'lb';
	/** weight */
	value?: string;
} | null;

/** Payment terms of the invoice */
export type SellsyEstimateCreateFragment125Input =
	| {
			/** Payment terms id */
			id: number;
			/** Payment terms code */
			code?: 'onorder';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Payment terms code */
			code?: 'endmonth';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Payment terms code */
			code?: 'received';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Payment terms code */
			code?: 'oninvoice';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Payment terms code */
			code?: 'nextmonth';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Is pay deadlines at end of the month */
			end_of_month: boolean;
			/** Payment terms code */
			code?: '30days';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Is pay deadlines at end of the month */
			end_of_month: boolean;
			/** Payment terms code */
			code?: '45days';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Is pay deadlines at end of the month */
			end_of_month: boolean;
			/** Payment terms code */
			code?: '60days';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Number of days for pay deadlines */
			x_days: number;
			code?: 'xdays';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Number of days for pay deadlines */
			x_days: number;
			/** Details of payment terms */
			description: string;
			code?: 'scaled';
	  }
	| {
			/** Payment terms id */
			id: number;
			/** Due date of the payment term */
			due_date: string;
			code?: 'custom';
	  }
	| {
			/** Payment terms id */
			id: number;
			code?: 'deadlines';
			/** List of deadlines. In update, existing deadlines are replaced by the new ones. Amounts of deadlines should be equal to the total amount of the invoice. */
			deadlines: Array<{
				/** due date */
				date: string;
				/** Total amount */
				amount: string;
			}>;
	  };

/** Save the settings of this document as the preferences of the company or individual in related. Only the payment methods, bank account, currency, global discount and language are then used by default for its next documents; the other settings, such as the number format, layout and PDF display,… */
export type SellsyEstimateCreateFragment131Input = boolean;

/** Document settings detail */
export type SellsyEstimateCreateFragment132Input = {
	/** Payment modules options */
	payments?: {
		payment_modules: Array<'stripe' | 'atos' | 'paypal' | 'adyen' | 'stancer'>;
		direct_debit_module: 'stripe' | 'gocardless' | null;
	} | null;
	/** PDF generation option. When the electronic invoicing reform applies, the following fields are forced to `true` and any provided value will be ignored: `show_vat_number`, `show_siren`, `show_quantity_column`, `show_unit_cost_column`, `show_amount_column`, `show_taxes_column`,… */
	pdf_display?: {
		/** Deprecated field: vat mention is now always shown on PDF */
		show_vat_mention?: boolean;
		/** Show bank account information */
		show_bank_account?: boolean;
		/** Show check label information */
		show_check_label?: boolean;
		/** Show contact name */
		show_contact_name?: boolean;
		/** Show siret */
		show_siret?: boolean;
		/** Show siren */
		show_siren?: boolean;
		/** Show vat number */
		show_vat_number?: boolean;
		/** Show company reference */
		show_company_reference?: boolean;
		/** Show payment methods */
		show_payment_methods?: boolean;
		/** Show payment terms */
		show_payment_terms?: boolean;
		/** Show payment deadlines */
		show_payment_deadlines?: boolean;
		/** Show company phone number */
		show_company_phone_number?: boolean;
		/** Show delivery address */
		show_delivery_address?: boolean;
		/** Show barcode values */
		show_barcode_values?: boolean;
		/** Show barcode image */
		show_barcode_images?: boolean;
		/** Show reference column */
		show_reference_column?: boolean;
		/** Show quantity column */
		show_quantity_column?: boolean;
		/** Show image column */
		show_image_column?: boolean;
		/** Show unit cost column */
		show_unit_cost_column?: boolean;
		/** Show amount column */
		show_amount_column?: boolean;
		/** Show taxes column */
		show_taxes_column?: boolean;
		/** Show discount column */
		show_discount_column?: boolean;
		/** Show legal text dedicated to European VAT */
		show_vat_law_text?: boolean;
		/** Show legal text on late payment interests */
		show_late_penalty_warning_text?: boolean;
		/** Show the early payment discount mention */
		show_early_payment_discount_mention?: boolean;
		/** Show sale type column on documents */
		show_sale_type?: boolean;
		/** Show terms and conditions text page */
		show_terms_and_conditions_text?: boolean;
	};
	shipping?: {
		/** Number of parcels */
		parcel_count: number | null;
		/** Tracking URL */
		tracking_url: string | null;
		/** Tracking number */
		tracking_number: string | null;
	};
	/** Assigned staff label displayed on document. */
	assigned_staff_label_id?: number | null;
};

export type SellsyEstimateCreateFragment137Input =
	| SellsyInvoiceOneFragment92Input
	| SellsyInvoiceOneFragment93Input
	| SellsyInvoiceOneFragment94Input
	| SellsyInvoiceOneFragment95Input
	| SellsyInvoiceOneFragment96Input
	| SellsyInvoiceOneFragment97Input
	| SellsyInvoiceOneFragment98Input
	| SellsyInvoiceOneFragment99Input;

export type SellsyEstimateCreateFragment207Input = {
	type?: 'model';
	/** Parent object id */
	id?: number;
};

export type SellsyEstimateUpdateFragment233Input =
	| SellsyInvoiceOneFragment92Input
	| SellsyInvoiceOneFragment93Input
	| SellsyInvoiceOneFragment94Input
	| SellsyInvoiceOneFragment95Input
	| SellsyInvoiceOneFragment96Input
	| SellsyInvoiceOneFragment97Input
	| SellsyInvoiceOneFragment98Input
	| SellsyInvoiceOneFragment99Input
	| {
			/** Row Identifier */
			id: number;
			/** Id of unit of measurement of quantity */
			unit?: number;
			/** Id of unit of measurement of quantity */
			unit_id?: number;
			/** Purchase amount */
			purchase_amount?: string;
			/** Unit amount without tax. */
			unit_amount?: string;
			/** Tax identifier */
			tax_id?: number;
			/** Tax identifier. This field will be removed on 1 July 2022, use tax_id instead */
			tax?: number;
			/** Quantity */
			quantity?: string;
			/** Row reference */
			reference?: string;
			/** Row description */
			description?: string | null;
			/** Discount applied on the row */
			discount?: {
				type?: 'percent' | 'amount';
				value?: string;
			} | null;
			/** Ignored, use accounting_code_id instead */
			accounting_code?: number;
			/** Accounting code id of row */
			accounting_code_id?: number;
			/** Analytic code of row */
			analytic_code?: string | null;
			/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
			is_optional?: boolean;
	  }
	| {
			/** Row Identifier */
			id: number;
			/** Unit amount without tax. */
			unit_amount?: string;
			/** Tax identifier */
			tax_id?: number;
			/** Quantity */
			quantity?: string;
			/** Row reference */
			reference?: string;
			/** Row description */
			description?: string | null;
			/** Discount applied on the row */
			discount?: {
				type?: 'percent' | 'amount';
				value?: string;
			} | null;
			/** Accouting code id of row */
			accounting_code_id?: number;
			/** Analytic code of row */
			analytic_code?: string | null;
			/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
			is_optional?: boolean;
	  }
	| {
			/** Row Identifier */
			id: number;
			/** Unit amount */
			unit_amount?: string;
			/** Eco tax applied on the row */
			eco_tax?: {
				type?: 'inc' | 'excl';
				value?: string;
			} | null;
			/** Purchase amount */
			purchase_amount?: string;
			/** Also update the purchase amount of the related item in the catalog with the purchase amount of the row. On a declination row, the purchase amount of the declination is updated. Requires the right to edit this item, or this declination. */
			update_item_purchase_amount?: boolean;
			/** Id of unit of measurement of quantity */
			unit?: number;
			/** Id of unit of measurement of quantity */
			unit_id?: number;
			/** Warehouse identifier */
			warehouse_id?: number | null;
			/** Bar code id */
			sku_id?: number | null;
			/** Tax identifier */
			tax_id?: number;
			/** Tax identifier. This field will be removed on 1 July 2022, use tax_id instead */
			tax?: number;
			/** Quantity */
			quantity?: string;
			/** Row reference */
			reference?: string;
			/** Row description */
			description?: string | null;
			/** Discount applied on the row */
			discount?: {
				type?: 'percent' | 'amount';
				value?: string;
			} | null;
			/** Ignored, use accounting_code_id instead */
			accounting_code?: number;
			/** Accounting code id of row */
			accounting_code_id?: number;
			/** Analytic code of row */
			analytic_code?: string | null;
			/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
			is_optional?: boolean;
	  }
	| SellsyDepositInvoiceUpdateFragment126Input
	| SellsyDepositInvoiceUpdateFragment127Input
	| SellsyProgressInvoiceComputeFragment128Input
	| SellsyProgressInvoiceUpdateFragment129Input
	| SellsyProgressInvoiceUpdateFragment130Input;

export type SellsyInvoiceFiltersFragment216Input = {
	/** Filter the invoice list by creation date */
	created?: {
		start?: string;
		end?: string;
	};
	/** Filter the invoice list by last update date */
	updated?: {
		start?: string;
		end?: string;
	};
	/** Filter the invoice list by owner (staff id) */
	owners?: Array<number>;
	/** Filter the invoice list by date */
	date?: {
		start?: string;
		end?: string;
	};
	related_objects?: Array<{
		type?: 'company' | 'individual' | 'opportunity';
		id?: number;
	}>;
	/** Filter the invoice list by contact (contact id) */
	contacts?: Array<number>;
	/** Filter the invoice list by assigned staffs (staff id) */
	assigned_staff_ids?: Array<number>;
	/** Filter the invoice list by status */
	status?: Array<
		'draft' | 'due' | 'payinprogress' | 'paid' | 'late' | 'cancelled'
	>;
	lifecycle_status?: SellsyCreditNoteFiltersFragment206Input;
	/** Filter the invoice list by number (exact search) */
	number?: string;
	/** Currency code (exact search) */
	currency?: string;
	/** Filter the invoice list by linked credit note */
	credit_note_id?: number;
	favourite_filter?: SellsyContactFiltersFragment56Input;
};

export type SellsyInvoiceOneFragment92Input = {
	type: 'single';
	/** Id of unit of measurement of quantity */
	unit_id?: number;
	/** Purchase amount */
	purchase_amount?: string;
	/** Unit amount without tax. */
	unit_amount: string;
	/** Tax identifier */
	tax_id?: number;
	/** Quantity */
	quantity: string;
	/** Row reference */
	reference?: string;
	/** Row description */
	description?: string | null;
	/** Discount applied on the row */
	discount?: {
		/** Type of the discount. Express her in percentage or with an amount */
		type?: 'percent' | 'amount';
		value?: string;
	} | null;
	/** Accounting code id of row */
	accounting_code_id?: number;
	/** Analytic code of row */
	analytic_code?: string | null;
	/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
	is_optional?: boolean;
};

/** By default take value of related item */
export type SellsyInvoiceOneFragment93Input = {
	type: 'shipping' | 'packaging';
	/** Related shipping or packaging */
	related: {
		/** item identifier */
		id: number;
		/** Type of item */
		type: 'shipping' | 'packaging';
	};
	/** Unit amount without tax. */
	unit_amount?: string;
	/** Tax identifier */
	tax_id?: number;
	/** Quantity */
	quantity: string;
	/** Row reference - get name of shipping/packaging */
	reference?: string;
	/** No row description for this type */
	description?: string | null;
	/** Discount applied on the row */
	discount?: {
		/** Type of the discount. Express her in percentage or with an amount */
		type?: 'percent' | 'amount';
		value?: string;
	} | null;
	/** Accouting code id of row */
	accounting_code_id?: number;
	/** Analytic code of row */
	analytic_code?: string | null;
	/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
	is_optional?: boolean;
};

/** By default take value of related item */
export type SellsyInvoiceOneFragment94Input = {
	type: 'catalog';
	/** Related product or service */
	related: {
		/** item identifier */
		id: number;
		/** Type of item */
		type: 'product' | 'service';
		/** declination identifier */
		declination_id?: number | null;
	};
	/** Unit amount */
	unit_amount?: string;
	/** Eco tax applied on the row */
	eco_tax?: {
		type?: 'inc' | 'excl';
		value?: string;
	} | null;
	/** Purchase amount */
	purchase_amount?: string;
	/** Also update the purchase amount of the related item in the catalog with the purchase amount of the row. On a declination row, the purchase amount of the declination is updated. Requires the right to edit this item, or this declination. */
	update_item_purchase_amount?: boolean;
	/** Id of unit of measurement of quantity */
	unit_id?: number;
	/** Warehouse identifier */
	warehouse_id?: number | null;
	/** Bar code id */
	sku_id?: number | null;
	/** Tax identifier */
	tax_id?: number;
	/** Quantity */
	quantity: string;
	/** Row reference */
	reference?: string;
	/** Row description */
	description?: string | null;
	/** Discount applied on the row */
	discount?: {
		type?: 'percent' | 'amount';
		value?: string;
	} | null;
	/** Accouting code id of row */
	accounting_code_id?: number;
	/** Analytic code of row */
	analytic_code?: string | null;
	/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
	is_optional?: boolean;
};

export type SellsyInvoiceOneFragment95Input = {
	type: 'comment';
	text?: string;
};

export type SellsyInvoiceOneFragment96Input = {
	type: 'title';
	text?: string;
};

export type SellsyInvoiceOneFragment97Input = {
	type: 'sub-total';
};

export type SellsyInvoiceOneFragment98Input = {
	type: 'break-line';
};

export type SellsyInvoiceOneFragment99Input = {
	type: 'break-page';
};

/** Price of an item */
export type SellsyItemInputPriceInput = {
	/** Unique ID */
	rate_category_id?: number;
	/** <ul><li>For rate category without taxes, amount must exclude them but for rate category with taxes, it should include them</li> <li>You can update the amount for rates categories with amount type</li> <li>You can't update percent rate categories</li></ul> */
	amount?: string;
};

export type SellsyLicenseEditInput = Array<{
	/** License identifier */
	id?: string;
}>;

export type SellsyModelFragment4Input = Record<string, SellsyJsonValue>;

/** Staffs and groups the object is shared with. Requires the `staffs.read` scope. */
export type SellsyModelOneFragment6Input = {
	/** IDs of the staffs the object is shared with */
	staff_ids?: Array<number>;
	/** IDs of the groups the object is shared with */
	group_ids?: Array<number>;
};

export type SellsyOpportunityItemFragment9Input =
	SellsyContactCreateItemFragment10Input;

/** Related objects : - There can be only one company or one individual at a time (required) - Contact should be linked to company/individual linked */
export type SellsyOpportunityUpdateFragment112Input = Array<{
	id: number;
	type: 'company' | 'individual' | 'contact';
}>;

export type SellsyProgressInvoiceComputeFragment128Input = {
	/** Row Identifier */
	id: number;
};

export type SellsyProgressInvoiceComputeFragment230Input = {
	/** ID of the progress invoice row */
	id: number;
	/** Progress percentage, rounded to 2 decimal places */
	progress_percentage?: string;
	/** Accounting code id of row */
	accounting_code_id?: number;
	/** Row reference */
	reference?: string;
	/** Row description */
	description?: string | null;
	/** Analytic */
	analytic_code?: string | null;
};

export type SellsyProgressInvoiceComputeFragment283Input = {
	/** ID of the progress invoice row */
	id: number;
	/** Progress percentage, rounded to 2 decimal places */
	progress_percentage?: string;
	/** Accounting code id of row */
	accounting_code_id?: number;
	/** Row reference */
	reference?: string;
	/** Row description */
	description?: string | null;
	/** Analytic */
	analytic_code?: string | null;
} & {
	/** Purchase amount */
	purchase_amount?: string;
	/** Bar code ID for progress-catalog row */
	sku_id?: number | null;
};

export type SellsyProgressInvoiceComputeFragment284Input =
	SellsyProgressInvoiceComputeFragment230Input & {
		/** Purchase amount */
		purchase_amount?: string;
	};

export type SellsyProgressInvoiceComputeFragment285Input =
	SellsyProgressInvoiceComputeFragment230Input;

export type SellsyProgressInvoiceCreateFragment226Input = {
	/** Progress percentage, rounded to 2 decimal places */
	progress_percentage: string;
	/** Parent row identifier */
	parent_row_id: number;
	/** Accounting code id of row */
	accounting_code_id?: number;
	/** Row reference */
	reference?: string;
	/** Row description */
	description?: string | null;
	/** Analytic */
	analytic_code?: string | null;
};

export type SellsyProgressInvoiceCreateFragment227Input = {
	/** Progress percentage, rounded to 2 decimal places */
	progress_percentage: string;
	/** Parent row identifier */
	parent_row_id: number;
	/** Accounting code id of row */
	accounting_code_id?: number;
	/** Row reference */
	reference?: string;
	/** Row description */
	description?: string | null;
	/** Analytic */
	analytic_code?: string | null;
} & {
	type?: 'progress-catalog';
	/** Purchase amount */
	purchase_amount?: string;
	/** Bar code ID for progress-catalog row */
	sku_id?: number | null;
};

export type SellsyProgressInvoiceCreateFragment228Input =
	SellsyProgressInvoiceCreateFragment226Input & {
		type?: 'progress-single';
		/** Purchase amount */
		purchase_amount?: string;
	};

export type SellsyProgressInvoiceCreateFragment229Input =
	SellsyProgressInvoiceCreateFragment226Input & {
		type?: 'progress-shipping' | 'progress-packaging';
	};

/** Validation options for the progress invoice. When the account is set up for e-invoicing, the client must carry a complete billing address (street, postal code, city and country). A company must additionally have a valid SIREN and SIRET in France, or a valid EU VAT number elsewhere in the EU.… */
export type SellsyProgressInvoiceCreateFragment286Input = {
	/** If true the invoice will be validated with definitive number and will not be editable. */
	status: boolean;
	/** E-invoicing flow applied when validating the invoice. Optional — when omitted, the recommended flow will be used. When provided, the value is checked against the recommended flow: - if the invoice is out of the e-invoicing scope, a validation error is returned; - if the detected flow is forced… */
	flow?: 'einvoicing' | 'ereporting';
};

/** Document settings detail */
export type SellsyProgressInvoiceCreateFragment287Input = {
	/** Payment modules options */
	payments?: {
		payment_modules: Array<'stripe' | 'atos' | 'paypal' | 'adyen' | 'stancer'>;
		direct_debit_module: 'stripe' | 'gocardless' | null;
	} | null;
	/** PDF generation option. When the electronic invoicing reform applies, the following fields are forced to `true` and any provided value will be ignored: `show_vat_number`, `show_siren`, `show_quantity_column`, `show_unit_cost_column`, `show_amount_column`, `show_taxes_column`,… */
	pdf_display?: {
		/** Deprecated field: vat mention is now always shown on PDF */
		show_vat_mention?: boolean;
		/** Show bank account information */
		show_bank_account?: boolean;
		/** Show check label information */
		show_check_label?: boolean;
		/** Show contact name */
		show_contact_name?: boolean;
		/** Show siret */
		show_siret?: boolean;
		/** Show siren */
		show_siren?: boolean;
		/** Show vat number */
		show_vat_number?: boolean;
		/** Show company reference */
		show_company_reference?: boolean;
		/** Show payment methods */
		show_payment_methods?: boolean;
		/** Show payment terms */
		show_payment_terms?: boolean;
		/** Show payment deadlines */
		show_payment_deadlines?: boolean;
		/** Show company phone number */
		show_company_phone_number?: boolean;
		/** Show delivery address */
		show_delivery_address?: boolean;
		/** Show barcode values */
		show_barcode_values?: boolean;
		/** Show barcode image */
		show_barcode_images?: boolean;
		/** Show reference column */
		show_reference_column?: boolean;
		/** Show quantity column */
		show_quantity_column?: boolean;
		/** Show image column */
		show_image_column?: boolean;
		/** Show unit cost column */
		show_unit_cost_column?: boolean;
		/** Show amount column */
		show_amount_column?: boolean;
		/** Show taxes column */
		show_taxes_column?: boolean;
		/** Show discount column */
		show_discount_column?: boolean;
		/** Show legal text dedicated to European VAT */
		show_vat_law_text?: boolean;
		/** Show legal text on late payment interests */
		show_late_penalty_warning_text?: boolean;
		/** Show the early payment discount mention */
		show_early_payment_discount_mention?: boolean;
		/** Show sale type column on documents */
		show_sale_type?: boolean;
		/** Show progress invoice summary */
		show_progress_invoice_summary?: boolean;
		/** Show terms and conditions text page */
		show_terms_and_conditions_text?: boolean;
	};
	shipping?: {
		/** Number of parcels */
		parcel_count: number | null;
		/** Tracking URL */
		tracking_url: string | null;
		/** Tracking number */
		tracking_number: string | null;
	};
	/** Assigned staff label displayed on document. */
	assigned_staff_label_id?: number | null;
};

export type SellsyProgressInvoiceUpdateFragment129Input = {
	/** Row Identifier */
	id: number;
};

export type SellsyProgressInvoiceUpdateFragment130Input = {
	/** Row Identifier */
	id: number;
};

export type SellsySaleEmbedFragment1Input = {
	/** Unique ID */
	id?: number;
	type?: 'prospect' | 'client' | 'supplier';
	/** Company name */
	name?: string;
	/** Company email */
	email?: string | null;
	/** Company website */
	website?: string | null;
	/** Company phone number */
	phone_number?: string | null;
	/** Company mobile number */
	mobile_number?: string | null;
	/** Company Fax number */
	fax_number?: string | null;
	legal_france?: SellsyCompanyFragment2Input;
	/** Company Capital */
	capital?: string | null;
	/** Company reference */
	reference?: string | null;
	/** Note on company */
	note?: string;
	/** Auxiliary code */
	auxiliary_code?: string | null;
	social?: SellsyCompanyFragment3Input;
	/** Company Rate category id */
	rate_category_id?: number | null;
	/** Main contact unique ID */
	main_contact_id?: number | null;
	/** Dunning contact unique ID */
	dunning_contact_id?: number | null;
	/** Invoicing contact unique ID */
	invoicing_contact_id?: number | null;
	/** Invoicing address unique ID */
	invoicing_address_id?: number | null;
	/** Delivery address unique ID */
	delivery_address_id?: number | null;
	/** Company accounting code id */
	accounting_code_id?: number | null;
	/** Company accouting purchase code id */
	accounting_purchase_code_id?: number | null;
	owner?: SellsyModelFragment4Input;
	/** Datetime of creating company */
	created?: string;
	/** Datetime of the last update of the company */
	updated_at?: string;
	/** Status archived or not */
	is_archived?: boolean;
	/** Company business segment */
	business_segment?: {
		id?: number;
		label?: string;
	} | null;
	/** Number of employees of company */
	number_of_employees?: {
		id?: number;
		label?: string;
	} | null;
	/** Description of the company main activity */
	main_activity_description?: string | null;
	/** list of campaign type subcribed */
	marketing_campaigns_subscriptions?: Array<
		'sms' | 'phone' | 'email' | 'postal_mail' | 'custom'
	>;
	/** Default e-invoicing routing address identifier */
	einvoicing_electronic_address?: string | null;
};

export type SellsySaleEmbedFragment13Input = Array<{
	/** value of smart tags */
	value?: string;
	/** id of smart tags */
	id?: number;
}>;

export type SellsySaleEmbedFragment18Input = {
	/** Custom-fields values requested */
	custom_fields?: Array<
		| SellsySellsyParameterFragment19Input
		| SellsySellsyParameterFragment21Input
		| SellsySellsyParameterFragment24Input
		| SellsySellsyParameterFragment26Input
		| SellsySellsyParameterFragment28Input
		| SellsySellsyParameterFragment30Input
		| SellsySellsyParameterFragment32Input
		| SellsySellsyParameterFragment34Input
		| SellsySellsyParameterFragment36Input
		| SellsySellsyParameterFragment38Input
		| SellsySellsyParameterFragment40Input
		| SellsySellsyParameterFragment42Input
		| SellsySellsyParameterFragment44Input
		| SellsySellsyParameterFragment46Input
		| SellsySellsyParameterFragment48Input
		| SellsySellsyParameterFragment50Input
		| SellsySellsyParameterFragment52Input
	> | null;
};

export type SellsySaleEmbedFragment5Input = {
	share?: SellsyModelOneFragment6Input;
};

export type SellsySaleEmbedFragment7Input = {
	/** Address name */
	name?: string;
	/** Address line one */
	address_line_1?: string | null;
	/** Address line two */
	address_line_2?: string | null;
	/** Address line three */
	address_line_3?: string | null;
	/** Address line four */
	address_line_4?: string | null;
	/** Address postal code */
	postal_code?: string | null;
	/** Address city name */
	city?: string;
	/** Address country */
	country?: string | null;
	/** Address country code */
	country_code?: string;
	geocode?: {
		lat?: number | null;
		lng?: number | null;
	};
};

/** Electronic invoicing routing address listed in the French electronic invoicing directory. */
export type SellsyScanFetchFragment8Input = {
	/** Routing address identifier. */
	id: string;
	/** Whether the routing address is active. */
	is_active: boolean;
};

export type SellsySellsyParameterFragment105Input =
	| (
			| string
			| null
			| {
					/** Amount. Will use the default one if null. Numeric value */
					amount: string | null;
					/** Currency (ISO 4217). Will use the default one if null */
					currency: string | null;
			  }
			| null
			| {
					/** Value of custom field. Numeric value */
					number: string | null;
					/** Unit ID */
					unit_id: number | null;
			  }
			| null
			| number
			| null
			| Array<number>
			| null
			| boolean
			| null
	  )
	| null;

/** Optional objects added through the embed parameter */
export type SellsySellsyParameterFragment16Input =
	SellsySaleEmbedFragment5Input & {
		/** Invocing address */
		invoicing_address?: SellsySaleEmbedFragment7Input | null;
		/** Delivery address */
		delivery_address?: SellsySaleEmbedFragment7Input | null;
		/** Electronic invoicing status from the French electronic invoicing directory. */
		e_invoicing?: {
			/** Registration status of the entity in the French e-invoicing directory. - `unregistered`: Not registered in the e-invoicing directory. - `registered_active`: Registered with a valid e-invoicing routing address. - `registered_inactive`: Registered but without a valid e-invoicing routing address. -… */
			einvoicing_status?:
				| 'registered_inactive'
				| 'registered_active'
				| 'registered_no_pa'
				| 'unregistered'
				| null;
			/** E-invoicing routing addresses listed for the company in the French e-invoicing directory. Null when no routing address is available. */
			einvoicing_electronic_addresses?: Array<SellsyScanFetchFragment8Input> | null;
		} | null;
		/** Main contact */
		main_contact?: SellsyOpportunityItemFragment9Input | null;
		/** Dunning contact */
		dunning_contact?: SellsyOpportunityItemFragment9Input | null;
		/** Invoicing contact */
		invoicing_contact?: SellsyOpportunityItemFragment9Input | null;
		/** Count of opportunities */
		opportunities?: number | null;
		/** Count of estimates */
		estimates?: number | null;
		/** Count of invoices */
		invoices?: number | null;
		/** Count of orders */
		orders?: number | null;
		/** Count of deliveries */
		deliveries?: number | null;
		/** Count of proposals */
		proposals?: number | null;
		/** Ids of the linked proposals, sorted by ascending id */
		proposals_ids?: Array<number> | null;
		/** Company acl */
		acl?: SellsyActivityFragment17Input | null;
		/** Smart-tags linked */
		smart_tags?: SellsySaleEmbedFragment13Input | null;
		owner?:
			| (SellsyActivityFragment14Input & Record<string, SellsyJsonValue>)
			| null;
	} & SellsySaleEmbedFragment18Input;

export type SellsySellsyParameterFragment19Input =
	| (SellsySellsyParameterFragment20Input & {
			/** Value of custom field */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment20Input = {
	/** Name of custom field */
	name?: string;
	/** Machine name of custom field */
	code?: string;
	/** Description of custom field */
	description?: string;
	/** Custom field must be completed or not */
	mandatory?: boolean;
	/** Rank of custom field in group */
	rank?: number;
	/** List of objects the custom field can be used on */
	related_object?: Array<
		| 'document'
		| 'contact'
		| 'client'
		| 'prospect'
		| 'supplier'
		| 'product'
		| 'service'
		| 'ticket'
		| 'task'
		| 'purchase'
		| 'opportunity'
		| 'project'
		| 'staff'
		| 'site'
	>;
	/** Full custom field group object */
	customfield_group?: {
		/** Group name */
		name?: string;
		/** Group code */
		code?: string;
		/** Group is open by default or not */
		open_by_default?: boolean;
	};
	/** Custom field is displayed on PDF or not */
	show_on_pdf?: boolean;
} & {
	/** Simple text */
	type?: 'simple-text';
	/** Field type parameters */
	parameters?: {
		/** Default value */
		default_value?: string | null;
		/** Min characters */
		char_min?: number | null;
		/** Max characters */
		char_max?: number | null;
	};
};

export type SellsySellsyParameterFragment21Input =
	| (SellsySellsyParameterFragment22Input & {
			/** Value of custom field */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment22Input =
	SellsySellsyParameterFragment23Input & {
		/** Rich text */
		type?: 'rich-text';
		/** Field type parameters */
		parameters?: {
			/** Default value */
			default_value?: string | null;
			/** Min characters */
			char_min?: number | null;
			/** Max characters */
			char_max?: number | null;
		};
	};

export type SellsySellsyParameterFragment23Input = {
	/** Name of custom field */
	name?: string;
	/** Machine name of custom field */
	code?: string;
	/** Description of custom field */
	description?: string;
	/** Custom field must be completed or not */
	mandatory?: boolean;
	/** Rank of custom field in group */
	rank?: number;
	/** List of objects the custom field can be used on */
	related_object?: Array<
		| 'document'
		| 'contact'
		| 'client'
		| 'prospect'
		| 'supplier'
		| 'product'
		| 'service'
		| 'ticket'
		| 'task'
		| 'purchase'
		| 'opportunity'
		| 'project'
		| 'staff'
		| 'site'
	>;
	/** Full custom field group object */
	customfield_group?: {
		/** Group name */
		name?: string;
		/** Group code */
		code?: string;
		/** Group is open by default or not */
		open_by_default?: boolean;
	};
	/** Custom field is displayed on PDF or not */
	show_on_pdf?: boolean;
};

export type SellsySellsyParameterFragment24Input =
	| (SellsySellsyParameterFragment25Input & {
			/** Email */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment25Input =
	SellsySellsyParameterFragment23Input & {
		/** Email address */
		type?: 'email';
		/** Field type parameters */
		parameters?: {
			/** Default value */
			default_value?: string | null;
		};
	};

export type SellsySellsyParameterFragment26Input =
	| (SellsySellsyParameterFragment27Input & {
			/** URL */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment27Input =
	SellsySellsyParameterFragment23Input & {
		/** Url */
		type?: 'url';
		/** Field type parameters */
		parameters?: {
			/** Default value */
			default_value?: string | null;
		};
	};

export type SellsySellsyParameterFragment28Input =
	| (SellsySellsyParameterFragment29Input & {
			/** Value of custom field, numeric value */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment29Input =
	SellsySellsyParameterFragment23Input & {
		/** Numeric value */
		type?: 'numeric';
		/** Field type parameters */
		parameters?: {
			/** Default value, numeric value only */
			default_value?: string | null;
			/** Min value, numeric value only */
			min_value?: string | null;
			/** Max value, numeric value only */
			max_value?: string | null;
		};
	};

export type SellsySellsyParameterFragment30Input =
	| (SellsySellsyParameterFragment31Input & {
			/** Date */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment31Input =
	SellsySellsyParameterFragment23Input & {
		/** Date */
		type?: 'date';
		/** Field type parameters */
		parameters?: {
			/** Min date */
			min_date?: string | null;
			/** Max date */
			max_date?: string | null;
		};
	};

export type SellsySellsyParameterFragment32Input =
	| (SellsySellsyParameterFragment33Input & {
			/** Time */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment33Input =
	SellsySellsyParameterFragment23Input & {
		/** Time */
		type?: 'time';
		/** Field type parameters */
		parameters?: {
			/** Min hour */
			min_hour?: string | null;
			/** Max hour */
			max_hour?: string | null;
		};
	};

export type SellsySellsyParameterFragment34Input =
	| (SellsySellsyParameterFragment35Input & {
			value?: {
				/** Amount, numeric value */
				amount?: string | null;
				/** Currency (ISO 4217) */
				currency?: string | null;
			};
	  })
	| null;

export type SellsySellsyParameterFragment35Input =
	SellsySellsyParameterFragment23Input & {
		/** Amount with currency */
		type?: 'amount';
		/** Field type parameters */
		parameters?: {
			/** Default value, numeric value only */
			default_value?: string | null;
			/** Min value, numeric value only */
			min_value?: string | null;
			/** Max value, numeric value only */
			max_value?: string | null;
			/** Currency (ISO 4217) */
			currency?: string | null;
		};
	};

export type SellsySellsyParameterFragment36Input =
	| (SellsySellsyParameterFragment37Input & {
			value?: {
				/** Value of custom field, numeric value */
				number?: string | null;
				/** Unit ID */
				unit_id?: number | null;
			};
	  })
	| null;

export type SellsySellsyParameterFragment37Input =
	SellsySellsyParameterFragment23Input & {
		/** Numeric field with unit */
		type?: 'numeric-with-unit';
		/** Field type parameters */
		parameters?: {
			/** Default value, numeric value only */
			default_value?: string | null;
			/** Min value, numeric value only */
			min_value?: string | null;
			/** Max value, numeric value only */
			max_value?: string | null;
			/** Type of unit */
			unit?:
				| 'unit'
				| 'package'
				| 'm2'
				| 'm3'
				| 'ton'
				| 'kg'
				| 'g'
				| 'metres'
				| 'days'
				| 'hour'
				| 'minutes'
				| null;
		};
	};

export type SellsySellsyParameterFragment38Input =
	| (SellsySellsyParameterFragment39Input & {
			/** Selected choice */
			value?: number | null;
	  })
	| null;

export type SellsySellsyParameterFragment39Input =
	SellsySellsyParameterFragment23Input & {
		/** Radio button */
		type?: 'radio';
		/** Available values list */
		parameters?: {
			/** Values list */
			items?: Array<{
				/** Id of label */
				id?: number;
				/** Label of checkbox item */
				label?: string;
				/** Checked */
				checked?: boolean;
				/** Rank of item */
				rank?: number;
			}>;
		};
	};

export type SellsySellsyParameterFragment40Input =
	| (SellsySellsyParameterFragment41Input & {
			/** Value of custom field */
			value?: number | null;
	  })
	| null;

export type SellsySellsyParameterFragment41Input =
	SellsySellsyParameterFragment23Input & {
		/** Select */
		type?: 'select';
		/** Available values list */
		parameters?: {
			/** Values list */
			items?: Array<{
				/** Id of label */
				id?: number;
				/** Label of checkbox item */
				label?: string;
				/** Checked */
				checked?: boolean;
				/** Rank of item */
				rank?: number;
			}>;
		};
	};

export type SellsySellsyParameterFragment42Input =
	| (SellsySellsyParameterFragment43Input & {
			/** List of selected choice */
			value?: Array<number> | null;
	  })
	| null;

export type SellsySellsyParameterFragment43Input =
	SellsySellsyParameterFragment23Input & {
		/** Multiple choice */
		type?: 'checkbox';
		/** Available values list */
		parameters?: {
			/** Number minimum of checked values */
			min?: number | null;
			/** Number maximum of checked values */
			max?: number | null;
			/** Values list */
			items?: Array<{
				/** Id of label */
				id?: number;
				/** Label of checkbox item */
				label?: string;
				/** Checked */
				checked?: boolean;
				/** Rank of item */
				rank?: number;
			}>;
		};
	};

export type SellsySellsyParameterFragment44Input =
	| (SellsySellsyParameterFragment45Input & {
			/** Value of custom field */
			value?: boolean | null;
	  })
	| null;

export type SellsySellsyParameterFragment45Input =
	SellsySellsyParameterFragment23Input & {
		/** Yes / No */
		type?: 'boolean';
		/** Field type parameters */
		parameters?: {
			/** Default value */
			default_value?: boolean | null;
		};
	};

export type SellsySellsyParameterFragment46Input =
	| (SellsySellsyParameterFragment47Input & {
			/** List of company/inviduals */
			value?: Array<{
				/** company/individual's type */
				type?: string;
				/** company/individual's ID */
				id?: number;
			}> | null;
			_embed?: {
				value_details?: Array<
					| {
							/** company's ID */
							id?: number;
							/** company's name */
							name?: string;
							/** company type */
							type?: 'company';
					  }
					| {
							/** individual's ID */
							id?: number;
							/** individual's first name */
							first_name?: string;
							/** individual's last name */
							last_name?: string;
							/** individual's type */
							type?: 'individual';
					  }
				>;
			};
	  })
	| null;

export type SellsySellsyParameterFragment47Input =
	SellsySellsyParameterFragment23Input & {
		/** Client/Prospect/Supplier */
		type?: 'company-individual';
		/** Custom settings for this field type */
		parameters?: {
			/** Between 1 and 10 */
			number_of_values?: number;
			/** Enabled for client-type companies */
			client?: boolean;
			/** Enabled for prospect-type companies */
			prospect?: boolean;
			/** Enabled for supplier-type companies */
			supplier?: boolean;
			/** Add address information on PDFs */
			address_on_pdf?: boolean;
			/** Add email information on PDFs */
			email_on_pdf?: boolean;
			/** Add phone information on PDFs */
			phone_on_pdf?: boolean;
			/** Add mobile information on PDFs */
			mobile_on_pdf?: boolean;
		};
	};

export type SellsySellsyParameterFragment48Input =
	| (SellsySellsyParameterFragment49Input & {
			/** List of Contact IDs */
			value?: Array<number> | null;
			_embed?: {
				value_details?: Array<{
					/** contact's ID */
					id?: number;
					/** contact's first name */
					first_name?: string;
					/** contact's last name */
					last_name?: string;
				}>;
			};
	  })
	| null;

export type SellsySellsyParameterFragment49Input =
	SellsySellsyParameterFragment23Input & {
		/** Contact */
		type?: 'contact';
		/** Custom settings for this field type */
		parameters?: {
			/** Between 1 and 10 */
			number_of_values?: number;
			/** Add address information on PDFs */
			address_on_pdf?: boolean;
			/** Add email information on PDFs */
			email_on_pdf?: boolean;
			/** Add phone information on PDFs */
			phone_on_pdf?: boolean;
			/** Add mobile information on PDFs */
			mobile_on_pdf?: boolean;
		};
	};

export type SellsySellsyParameterFragment50Input =
	| (SellsySellsyParameterFragment51Input & {
			/** List of Staff IDs */
			value?: Array<number> | null;
			_embed?: {
				value_details?: Array<{
					/** staff's ID */
					id?: number;
					/** staff's first name */
					first_name?: string;
					/** staff's last name */
					last_name?: string;
				}>;
			};
	  })
	| null;

export type SellsySellsyParameterFragment51Input =
	SellsySellsyParameterFragment23Input & {
		/** Staff member */
		type?: 'staff';
		/** Custom settings for this field type */
		parameters?: {
			/** Between 1 and 10 */
			number_of_values?: number;
			/** Add email information on PDFs */
			email_on_pdf?: boolean;
			/** Add phone information on PDFs */
			phone_on_pdf?: boolean;
			/** Add mobile information on PDFs */
			mobile_on_pdf?: boolean;
		};
	};

export type SellsySellsyParameterFragment52Input =
	| (SellsySellsyParameterFragment53Input & {
			/** List of Item IDs */
			value?: Array<number> | null;
			_embed?: {
				value_details?: Array<{
					/** company's ID */
					id?: number;
					/** product/service's number */
					number?: string;
					/** product/service's name */
					name?: string | null;
				}>;
			};
	  })
	| null;

export type SellsySellsyParameterFragment53Input =
	SellsySellsyParameterFragment23Input & {
		/** Products/services */
		type?: 'item';
		/** Custom settings for this field type */
		parameters?: {
			/** Between 1 and 10 */
			number_of_values?: number;
			/** Enabled for product-type items */
			product?: boolean;
			/** Enabled for service-type items */
			service?: boolean;
		};
	};

export type SellsySellsyParameterFragment57Input = {
	/** Company Siret. Setting or changing it triggers an automatic enrichment of the company, see the create and update company routes */
	siret?: string | null;
	/** Company Siren */
	siren?: string | null;
	/** VAT number */
	vat?: string | null;
	/** APE/NAF Code */
	ape_naf_code?: string | null;
	/** Company type */
	company_type?: string | null;
	/** RCS immatriculation code */
	rcs_immatriculation?: string | null;
	/** The company declares it has no French legal identifiers — SIREN, SIRET and VAT requirements are skipped for electronic invoicing */
	force_vat_exempt?: boolean;
};

/** Each custom field value could be requested as an embed object by specifiying it identifier in the query, prefixed by "cf." string. _(example: `embed[]=cf.123` for the value of the custom field of identifier `123`)<br/>`custom-fields.read` oauth2 scope is required_ */
export type SellsySellsyParameterFragment60Input = string;

/** Custom fields */
export type SellsySellsyParameterFragment63Input = Array<{
	/** Custom Field id */
	id: number;
	value:
		| (
				| string
				| null
				| {
						/** Amount. Will use the default one if null. Numeric value */
						amount: string | null;
						/** Currency (ISO 4217). Will use the default one if null */
						currency: string | null;
				  }
				| null
				| {
						/** Value of custom field. Numeric value */
						number: string | null;
						/** Unit ID */
						unit_id: number | null;
				  }
				| null
				| number
				| null
				| Array<number>
				| null
				| boolean
				| null
		  )
		| null;
}>;

export type SellsySellsyParameterFragment64Input = Array<
	| {
			/** value of smart tags */
			value: string;
	  }
	| {
			/** id of smart tags */
			id: number;
	  }
> | null;

/** Default layouts */
export type SellsySellsyParameterFragment77Input = {
	/** Estimates layout id */
	estimates?: number | null;
	/** Invoices layout id */
	invoices?: number | null;
	/** Credit notes layout id */
	credit_notes?: number | null;
	/** Models layout id */
	models?: number | null;
	/** Deliveries layout id */
	deliveries?: number | null;
	/** Orders layout id */
	orders?: number | null;
	/** Proformas layout id */
	proformas?: number | null;
};

/** Price type value */
export type SellsySellsyParameterFragment78Input = {
	/** Set an amount per product */
	type: 'value';
};

/** Price type percent */
export type SellsySellsyParameterFragment79Input = {
	/** Apply a percentage to the reference price of the product */
	type: 'percent';
	/** Price value */
	value: string;
};

export type SellsyStaffFragment15Input = {
	/** Staff last name */
	lastname?: string | null;
	/** Staff first name */
	firstname?: string | null;
	/** Staff email address */
	email?: string;
	/** Staff position */
	position?: string | null;
};

/** Email sending configuration */
export type SellsySubscriptionCreateFragment255Input = {
	/** Once the invoice has been generated, from subscription deadline, if sending mode is automatic, email will be sent to all recipients, otherwise, if it's manual, email should be send manually */
	mode: 'automatic' | 'manual';
	/** Email recipients */
	recipients?: Array<
		| {
				/** Id of recipient */
				id?: number;
				/** Type of recipient */
				type?: 'company' | 'individual' | 'contact' | 'staff';
		  }
		| {
				/** Email of recipient */
				email?: string;
		  }
	>;
	/** Id of email template. If not specified, the default email layout will be used */
	email_template?: number | null;
};

/** Weekly interval */
export type SellsySubscriptionOneFragment256Input = {
	type: 'weekly';
	value:
		| 'monday'
		| 'tuesday'
		| 'wednesday'
		| 'thursday'
		| 'friday'
		| 'saturday'
		| 'sunday';
};

/** Monthly interval */
export type SellsySubscriptionOneFragment257Input = {
	type: 'monthly' | 'bimonthly' | 'quarterly' | 'biannual' | 'annual';
	value:
		| 'first_monday'
		| 'first_tuesday'
		| 'first_wednesday'
		| 'first_thursday'
		| 'first_friday'
		| 'first_saturday'
		| 'first_sunday'
		| '1'
		| '2'
		| '3'
		| '4'
		| '5'
		| '6'
		| '7'
		| '8'
		| '9'
		| '10'
		| '11'
		| '12'
		| '13'
		| '14'
		| '15'
		| '16'
		| '17'
		| '18'
		| '19'
		| '20'
		| '21'
		| '22'
		| '23'
		| '24'
		| '25'
		| '26'
		| '27'
		| '28'
		| '29'
		| '30'
		| '31'
		| 'last_monday'
		| 'last_tuesday'
		| 'last_wednesday'
		| 'last_thursday'
		| 'last_friday'
		| 'last_saturday'
		| 'last_sunday';
};

/** Every days interval */
export type SellsySubscriptionOneFragment258Input = {
	type: 'every_days';
	value: number;
};

/** Describe all events to enable as a key */
export type SellsyWebhookReadItemFragment197Input = Array<{
	/** Event id (fetch from /webhooks/events) */
	id?: string;
	/** Event enabled on webhook */
	is_enabled?: boolean;
	/** Slack channel */
	channel?: string | null;
}>;

/** Describe all events to enable as a key */
export type SellsyWebhookReadItemFragment198Input = Array<{
	/** Event id (fetch from /webhooks/events) */
	id?: string;
	/** Event enabled on webhook */
	is_enabled?: boolean;
}>;

export type SellsyAccountDocumentCollection = {
	/** The pagination */
	pagination?: {
		limit?: number | null;
		total?: number | null;
		count?: number | null;
		offset?: (number | string) | null;
	} | null;
	data?: Array<{
		/** Date of the document */
		date?: string | null;
		/** Status of the invoice and credit note */
		status?: string | null;
		/** Document number */
		number?: string | null;
		/** Total amount with taxes */
		amount?: string | null;
		/** Public link of document */
		public_link?: string | null;
		/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
		pdf_link?: string | null;
	}> | null;
};

/** The pagination */
export type SellsyAccountDocumentCollectionFragment110 = {
	limit?: number | null;
	total?: number | null;
	count?: number | null;
	offset?: (number | string) | null;
};

/** The accounting aggregations */
export type SellsyAccountingAggregations = {
	/** Count debit/credit */
	credit_debit?: {
		debit?: string | null;
		credit?: string | null;
	} | null;
};

export type SellsyAccountingCode = {
	/** Id of accounting code */
	id?: number | null;
	/** accounting code */
	code?: string | null;
	/** Label of accounting code */
	label?: string | null;
	/** List of views where accounting code is usable */
	views?: Array<string> | null;
};

export type SellsyAccountingJournal = {
	/** Id of accounting entry */
	id?: number | null;
	/** Objects linked to the accounting entry */
	related?: Array<{
		/** Object type */
		type?: string | null;
		/** Object ID */
		id?: number | null;
	}> | null;
	/** Analytic code */
	analytic_code?: string | null;
	/** Amount of the accounting entry */
	amount?: {
		/** Direction of the accounting entry (debit or credit) */
		direction?: string | null;
		/** Amount value of the accounting entry */
		value?: string | null;
	} | null;
	/** Accounting code */
	code?: {
		/** Label of accounting code */
		label?: string | null;
		/** Accounting code */
		value?: string | null;
	} | null;
	type?: string | null;
	/** Date of accounting entry */
	date?: string | null;
	/** Label of accounting entry */
	label?: string | null;
	/** Accounting entry has ben exported or not */
	recorded?: boolean | null;
	/** Type of accounting (for Sage export) */
	accounting_type?: number | null;
	/** Analytic plan number (for Sage export) */
	analytic_plan?: number | null;
	/** Auxiliary code */
	auxiliary_code?: string | null;
	document?: {
		/** Document type */
		type?: string | null;
		/** Unique ID */
		id?: number | null;
		/** Document number */
		number?: string | null;
		due_date?: string | null;
		/** Document Subject */
		subject?: string | null;
		/** Public link of document */
		public_link?: string | null;
		/** Service start date of document */
		service_start_date?: string | null;
		/** Service end date of document */
		service_end_date?: string | null;
		/** Currency of document */
		currency?: string | null;
		/** External reference of document */
		external_reference?: string | null;
	} | null;
	/** Documents linked to the accounting entry */
	documents?: Array<SellsyAccountingJournalFragment155> | null;
	/** Companies linked to the accounting entry */
	companies?: Array<{
		/** id of company */
		id?: number | null;
		/** Name of company */
		name?: string | null;
		/** Company reference */
		reference?: string | null;
	}> | null;
	/** Individuals linked to the accounting entry */
	individuals?: Array<{
		/** id of individual */
		id?: number | null;
		/** Name of individual */
		name?: string | null;
		/** Individual reference */
		reference?: string | null;
	}> | null;
};

/** Document linked to the accounting entry */
export type SellsyAccountingJournalFragment155 = {
	/** Document type */
	type?: string | null;
	/** Unique ID */
	id?: number | null;
	/** Document number */
	number?: string | null;
	due_date?: string | null;
	/** Document Subject */
	subject?: string | null;
	/** Public link of document */
	public_link?: string | null;
	/** Service start date of document */
	service_start_date?: string | null;
	/** Service end date of document */
	service_end_date?: string | null;
	/** Currency of document */
	currency?: string | null;
	/** External reference of document */
	external_reference?: string | null;
} | null;

/** The listing meta */
export type SellsyAccountingMetas = {
	/** The permissions */
	permissions?: {
		/** Can access to export */
		favorite?: boolean | null;
		/** Can access to favorite */
		export?: boolean | null;
	} | null;
	/** List of codes */
	codes?: Array<{
		/** Label of code */
		label?: string | null;
		/** Id of code */
		value?: string | null;
	}> | null;
	/** List of currencies */
	currencies?: Array<{
		/** Label of currency */
		label?: string | null;
		/** Id of currency */
		value?: string | null;
	}> | null;
};

/** The activity object */
export type SellsyActivity = {
	/** Id of activity */
	id?: string | null;
	/** Event type */
	event?: string | null;
	author?: {
		type?: string | null;
		id?: number | null;
	} | null;
	/** Date of activity */
	event_date?: string | null;
	/** Due date of activity */
	due_date?: string | null;
	/** Details of events */
	event_details?: Record<string, SellsyJsonValue> | null;
	/** Additional informations */
	event_more?: Record<string, SellsyJsonValue> | null;
	/** Event object of activity */
	object?: {
		type?: string | null;
		id?: (string | number) | null;
		model?:
			| (
					| SellsySaleEmbedFragment1
					| SellsySaleEmbedFragment111
					| SellsyDealsFragment116
					| SellsyContactItemFragment11
					| SellsySaleEmbedFragment67
					| SellsyCommentItemFragment179
					| SellsyDealsFragment176
					| SellsyDealsFragment180
			  )
			| null;
	} | null;
	/** List all direct and indirect relations of the activity’s main object */
	related?: Array<{
		id?: SellsyActivityFragment181 | null;
		type?: string | null;
	}> | null;
	/** Embed objects for activity logs */
	_embed?: {
		/** Add the direct relation of the activity’s main object to the response (partially described in object.model.related) */
		object_related?: Array<
			| SellsySaleEmbedFragment1
			| SellsySaleEmbedFragment67
			| SellsyContactItemFragment11
			| SellsySaleEmbedFragment111
			| SellsyDealsFragment116
		> | null;
		individual?: SellsySaleEmbedFragment67 | null;
		company?: SellsySaleEmbedFragment1 | null;
		/** Staff schemas according of current user level of visibility on staffs */
		author?:
			| (SellsyStaffFragment15 & {
					/** Staff phone number */
					phone_number?: string | null;
					/** Staff mobile number */
					mobile_number?: string | null;
					/** Staff fax number */
					fax_number?: string | null;
					/** Staff groups */
					groups?: Array<{
						id?: number | null;
						name?: string | null;
					}> | null;
					/** Civility of staff */
					civility?: string | null;
					/** Creation date of the staff */
					created?: string | null;
					/** Staff privilège profile */
					profile?: number | null;
					/** Staff team position */
					team?: {
						id?: number | null;
						name?: string | null;
					} | null;
					/** Staff job */
					job?: {
						id?: number | null;
						name?: string | null;
					} | null;
					/** Staff time zone */
					timezone?: string | null;
					/** Staff language */
					language?: string | null;
			  })
			| null;
		/** Activity's main object's ACL */
		acl?:
			| (
					| {
							/** Company can be updated */
							can_be_updated?: boolean | null;
							/** Company can be delete */
							can_be_deleted?: boolean | null;
							/** Company Addresses can be listed */
							view_companies_addresses?: boolean | null;
							/** Company Addresses can be created */
							create_companies_addresses?: boolean | null;
							/** Company Addresses can be updated */
							update_companies_addresses?: boolean | null;
							/** Company Addresses can be deleted */
							delete_companies_addresses?: boolean | null;
					  }
					| {
							/** Contact can be updated */
							can_be_updated?: boolean | null;
							/** Contact can be deleted */
							can_be_deleted?: boolean | null;
							/** Contact Addresses can be listed */
							view_contacts_addresses?: boolean | null;
							/** Contact Addresses can be created */
							create_contacts_addresses?: boolean | null;
							/** Contact Addresses can be updated */
							update_contacts_addresses?: boolean | null;
							/** Contact Addresses can be deleted */
							delete_contacts_addresses?: boolean | null;
					  }
					| {
							/** Individual can be updated */
							can_be_updated?: boolean | null;
							/** Individual can be delete */
							can_be_deleted?: boolean | null;
							/** Individual Addresses can be listed */
							view_individuals_addresses?: boolean | null;
							/** Individual Addresses can be created */
							create_individuals_addresses?: boolean | null;
							/** Individual Addresses can be updated */
							update_individuals_addresses?: boolean | null;
							/** Individual Addresses can be deleted */
							delete_individuals_addresses?: boolean | null;
					  }
					| {
							/** Task can be updated */
							can_be_updated?: boolean | null;
							/** Task can be delete */
							can_be_deleted?: boolean | null;
					  }
					| {
							/** Comment can be updated */
							can_be_updated?: boolean | null;
							/** Comment can be deleted */
							can_be_deleted?: boolean | null;
					  }
					| {
							/** Opportunity can be updated */
							can_be_updated?: boolean | null;
							/** Opportunity can be deleted */
							can_be_deleted?: boolean | null;
							/** Can link invoicing documents */
							link_invoicing_docs?: boolean | null;
					  }
					| {
							/** Calendar Event can be updated */
							can_be_updated?: boolean | null;
							/** Calendar Event can be delete */
							can_be_deleted?: boolean | null;
					  }
			  )
			| null;
	} | null;
};

export type SellsyActivityFragment115 = {
	/** Opportunity can be updated */
	can_be_updated?: boolean | null;
	/** Opportunity can be deleted */
	can_be_deleted?: boolean | null;
	/** Can link invoicing documents */
	link_invoicing_docs?: boolean | null;
};

export type SellsyActivityFragment118 = {
	/** Comment can be updated */
	can_be_updated?: boolean | null;
	/** Comment can be deleted */
	can_be_deleted?: boolean | null;
};

/** Staff schemas according of current user level of visibility on staffs */
export type SellsyActivityFragment14 = SellsyStaffFragment15 & {
	/** Staff phone number */
	phone_number?: string | null;
	/** Staff mobile number */
	mobile_number?: string | null;
	/** Staff fax number */
	fax_number?: string | null;
	/** Staff groups */
	groups?: Array<{
		id?: number | null;
		name?: string | null;
	}> | null;
	/** Civility of staff */
	civility?: string | null;
	/** Creation date of the staff */
	created?: string | null;
	/** Staff privilège profile */
	profile?: number | null;
	/** Staff team position */
	team?: {
		id?: number | null;
		name?: string | null;
	} | null;
	/** Staff job */
	job?: {
		id?: number | null;
		name?: string | null;
	} | null;
	/** Staff time zone */
	timezone?: string | null;
	/** Staff language */
	language?: string | null;
};

export type SellsyActivityFragment168 = {
	/** Task can be updated */
	can_be_updated?: boolean | null;
	/** Task can be delete */
	can_be_deleted?: boolean | null;
};

export type SellsyActivityFragment17 = {
	/** Company can be updated */
	can_be_updated?: boolean | null;
	/** Company can be delete */
	can_be_deleted?: boolean | null;
	/** Company Addresses can be listed */
	view_companies_addresses?: boolean | null;
	/** Company Addresses can be created */
	create_companies_addresses?: boolean | null;
	/** Company Addresses can be updated */
	update_companies_addresses?: boolean | null;
	/** Company Addresses can be deleted */
	delete_companies_addresses?: boolean | null;
};

export type SellsyActivityFragment177 = {
	/** Calendar Event can be updated */
	can_be_updated?: boolean | null;
	/** Calendar Event can be delete */
	can_be_deleted?: boolean | null;
};

export type SellsyActivityFragment181 = string | number;

export type SellsyActivityFragment54 = {
	/** Contact can be updated */
	can_be_updated?: boolean | null;
	/** Contact can be deleted */
	can_be_deleted?: boolean | null;
	/** Contact Addresses can be listed */
	view_contacts_addresses?: boolean | null;
	/** Contact Addresses can be created */
	create_contacts_addresses?: boolean | null;
	/** Contact Addresses can be updated */
	update_contacts_addresses?: boolean | null;
	/** Contact Addresses can be deleted */
	delete_contacts_addresses?: boolean | null;
};

export type SellsyActivityFragment68 = {
	/** Individual can be updated */
	can_be_updated?: boolean | null;
	/** Individual can be delete */
	can_be_deleted?: boolean | null;
	/** Individual Addresses can be listed */
	view_individuals_addresses?: boolean | null;
	/** Individual Addresses can be created */
	create_individuals_addresses?: boolean | null;
	/** Individual Addresses can be updated */
	update_individuals_addresses?: boolean | null;
	/** Individual Addresses can be deleted */
	delete_individuals_addresses?: boolean | null;
};

export type SellsyAddress = {
	/** Unique ID */
	id?: number | null;
	/** Address name */
	name?: string | null;
	/** Address line one */
	address_line_1?: string | null;
	/** Address line two */
	address_line_2?: string | null;
	/** Address line three */
	address_line_3?: string | null;
	/** Address line four */
	address_line_4?: string | null;
	/** Address postal code */
	postal_code?: string | null;
	/** Address city name */
	city?: string | null;
	/** Address country */
	country?: string | null;
	/** Address country code */
	country_code?: string | null;
	is_invoicing_address?: boolean | null;
	is_delivery_address?: boolean | null;
	geocode?: {
		lat?: number | null;
		lng?: number | null;
	} | null;
};

export type SellsyAssignedStaffLabel = {
	/** Label id */
	id?: number | null;
	/** Label */
	label?: string | null;
	/** Label rank */
	rank?: number | null;
	/** Whether the label is active */
	is_active?: boolean | null;
	_embed?: {
		/** Assigned staff translations */
		translations?: Array<{
			/** Translation id */
			id?: number | null;
			/** Lang id */
			lang_id?: number | null;
			/** Translation value */
			value?: string | null;
		}> | null;
	} | null;
};

export type SellsyBarcodeReadItem = {
	/** Barcode ID */
	id?: number | null;
	/** Barcode value */
	code?: string | null;
	/** Barcode label */
	label?: string | null;
};

export type SellsyCalendarEventItem = SellsyDealsFragment176 & {
	_embed?: {
		company?: SellsySaleEmbedFragment1 | null;
		contact?: SellsyContactItemFragment11 | null;
		individual?: SellsySaleEmbedFragment67 | null;
		owner?: SellsyCrmActivityFragment114 | null;
		/** Objects linked to the event */
		related?: Array<
			| SellsySaleEmbedFragment1
			| SellsySaleEmbedFragment67
			| SellsyContactItemFragment11
			| SellsySaleEmbedFragment111
			| SellsyEstimateOneFragment133
			| SellsyInvoiceOneFragment157
			| SellsyCreditNoteOneFragment159
		> | null;
		participants?: Array<
			SellsyContactItemFragment11 | SellsyCrmActivityFragment114
		> | null;
		acl?: SellsyActivityFragment177 | null;
	} | null;
};

/** Objects add to response. Use embed parameter */
export type SellsyCalendarEventItemFragment178 = {
	company?: SellsySaleEmbedFragment1 | null;
	contact?: SellsyContactItemFragment11 | null;
	individual?: SellsySaleEmbedFragment67 | null;
	owner?: SellsyCrmActivityFragment114 | null;
	/** Objects linked to the event */
	related?: Array<
		| SellsySaleEmbedFragment1
		| SellsySaleEmbedFragment67
		| SellsyContactItemFragment11
		| SellsySaleEmbedFragment111
		| SellsyEstimateOneFragment133
		| SellsyInvoiceOneFragment157
		| SellsyCreditNoteOneFragment159
	> | null;
	participants?: Array<
		SellsyContactItemFragment11 | SellsyCrmActivityFragment114
	> | null;
	acl?: SellsyActivityFragment177 | null;
};

export type SellsyCheckLabel = {
	/** id of label */
	id?: number | null;
	/** check label */
	label?: string | null;
	/** rank of label */
	rank?: number | null;
	_embed?: {
		/** Check labels translations */
		translations?: Array<{
			/** Translation id */
			id?: number | null;
			/** Lang id */
			lang_id?: number | null;
			/** Translation value */
			value?: string | null;
		}> | null;
	} | null;
};

/** Contains all properties + _embed for an Item endpoint */
export type SellsyCommentItem = {
	/** Internal Comment ID */
	id?: number | null;
	/** Owner of the comment */
	owner?: {
		id?: number | null;
		type?: string | null;
	} | null;
	/** Comment content */
	description?: string | null;
	/** Modification date of the comment */
	updated?: string | null;
	/** Creation date of the comment */
	created?: string | null;
	/** Comment parent ID */
	parent_id?: number | null;
	/** Main object related to the comment (limit to 1) */
	related?: Array<{
		id?: number | null;
		type?: string | null;
	}> | null;
	/** Company linked to the comment */
	company_id?: number | null;
	/** Individual linked to the comment */
	individual_id?: number | null;
	/** Contact linked to the comment */
	contact_id?: number | null;
	timetracking?: {
		/** Timetracking duration in seconds */
		duration?: number | null;
		/** Timetracking service ID related */
		service?: number | null;
		/** Timetracking service name */
		name?: string | null;
	} | null;
} & {
	_embed?: {
		owner?: (SellsyActivityFragment14 & Record<string, SellsyJsonValue>) | null;
		/** Objects linked to the comment */
		related?: Array<
			| SellsySaleEmbedFragment1
			| SellsySaleEmbedFragment67
			| SellsyContactItemFragment11
			| SellsySaleEmbedFragment111
			| SellsyDealsFragment116
		> | null;
		company?:
			| (SellsySaleEmbedFragment1 & Record<string, SellsyJsonValue>)
			| null;
		individual?:
			| (SellsySaleEmbedFragment67 & Record<string, SellsyJsonValue>)
			| null;
		contact?:
			| (SellsyContactItemFragment11 & Record<string, SellsyJsonValue>)
			| null;
		acl?: (Record<string, SellsyJsonValue> & SellsyActivityFragment118) | null;
	} | null;
};

/** Contains all properties that are shared between an Item endpoint and a Collection Item endpoint, except _embed property */
export type SellsyCommentItemFragment179 = {
	/** Internal Comment ID */
	id?: number | null;
	/** Owner of the comment */
	owner?: {
		id?: number | null;
		type?: string | null;
	} | null;
	/** Comment content */
	description?: string | null;
	/** Modification date of the comment */
	updated?: string | null;
	/** Creation date of the comment */
	created?: string | null;
	/** Comment parent ID */
	parent_id?: number | null;
	/** Main object related to the comment (limit to 1) */
	related?: Array<{
		id?: number | null;
		type?: string | null;
	}> | null;
	/** Company linked to the comment */
	company_id?: number | null;
	/** Individual linked to the comment */
	individual_id?: number | null;
	/** Contact linked to the comment */
	contact_id?: number | null;
	timetracking?: {
		/** Timetracking duration in seconds */
		duration?: number | null;
		/** Timetracking service ID related */
		service?: number | null;
		/** Timetracking service name */
		name?: string | null;
	} | null;
};

export type SellsyCompany = {
	/** Unique ID */
	id?: number | null;
	type?: string | null;
	/** Company name */
	name?: string | null;
	/** Company email */
	email?: string | null;
	/** Company website */
	website?: string | null;
	/** Company phone number */
	phone_number?: string | null;
	/** Company mobile number */
	mobile_number?: string | null;
	/** Company Fax number */
	fax_number?: string | null;
	legal_france?: {
		/** Company Siret */
		siret?: string | null;
		/** Company Siren */
		siren?: string | null;
		/** VAT number */
		vat?: string | null;
		/** APE/NAF Code */
		ape_naf_code?: string | null;
		/** Company type */
		company_type?: string | null;
		/** RCS immatriculation code */
		rcs_immatriculation?: string | null;
		/** The company declares it has no French legal identifiers — SIREN, SIRET and VAT requirements are skipped for electronic invoicing */
		force_vat_exempt?: boolean | null;
	} | null;
	/** Company Capital */
	capital?: string | null;
	/** Company reference */
	reference?: string | null;
	/** Note on company */
	note?: string | null;
	/** Auxiliary code */
	auxiliary_code?: string | null;
	social?: {
		/** Twitter account */
		twitter?: string | null;
		/** Facebook account */
		facebook?: string | null;
		/** Linkedin account */
		linkedin?: string | null;
		/** Instagram account */
		instagram?: string | null;
	} | null;
	/** Company Rate category id */
	rate_category_id?: number | null;
	/** Main contact unique ID */
	main_contact_id?: number | null;
	/** Dunning contact unique ID */
	dunning_contact_id?: number | null;
	/** Invoicing contact unique ID */
	invoicing_contact_id?: number | null;
	/** Invoicing address unique ID */
	invoicing_address_id?: number | null;
	/** Delivery address unique ID */
	delivery_address_id?: number | null;
	/** Company accounting code id */
	accounting_code_id?: number | null;
	/** Company accouting purchase code id */
	accounting_purchase_code_id?: number | null;
	owner?: SellsyModelFragment4 | null;
	/** Datetime of creating company */
	created?: string | null;
	/** Datetime of the last update of the company */
	updated_at?: string | null;
	/** Status archived or not */
	is_archived?: boolean | null;
	/** Company business segment */
	business_segment?: {
		id?: number | null;
		label?: string | null;
	} | null;
	/** Number of employees of company */
	number_of_employees?: {
		id?: number | null;
		label?: string | null;
	} | null;
	/** Description of the company main activity */
	main_activity_description?: string | null;
	/** list of campaign type subcribed */
	marketing_campaigns_subscriptions?: Array<string> | null;
	/** Default e-invoicing routing address identifier */
	einvoicing_electronic_address?: string | null;
};

export type SellsyCompanyFragment2 = {
	/** Company Siret */
	siret?: string | null;
	/** Company Siren */
	siren?: string | null;
	/** VAT number */
	vat?: string | null;
	/** APE/NAF Code */
	ape_naf_code?: string | null;
	/** Company type */
	company_type?: string | null;
	/** RCS immatriculation code */
	rcs_immatriculation?: string | null;
	/** The company declares it has no French legal identifiers — SIREN, SIRET and VAT requirements are skipped for electronic invoicing */
	force_vat_exempt?: boolean | null;
};

export type SellsyCompanyFragment3 = {
	/** Twitter account */
	twitter?: string | null;
	/** Facebook account */
	facebook?: string | null;
	/** Linkedin account */
	linkedin?: string | null;
	/** Instagram account */
	instagram?: string | null;
};

export type SellsyCompanyPreferencesFragment72 = {
	/** Id of tax */
	id?: number | null;
	/** Rate of tax */
	rate?: number | null;
	/** Label of tax */
	label?: string | null;
	/** Is the tax enabled or not */
	is_active?: boolean | null;
	/** Is the tax an ecotax */
	is_ecotax?: boolean | null;
	/** Category of tax following UNTDID 5305 code list */
	category?: string | null;
	/** Exemption code following peppol VATEX code list : https://docs.peppol.eu/poacc/billing/3.0/codelist/vatex/ */
	vatex?: string | null;
	/** Is the tax compliant with e-invoicing regulations */
	is_einvoicing_compliant?: boolean | null;
	/** System label of tax */
	system_label?: string | null;
};

export type SellsyComputedProgresssInvoice = {
	/** Computed rows of the progress invoice */
	rows?: Array<
		| {
				/** Row ID */
				id?: number | null;
				type?: string | null;
				/** Parent row id */
				parent_row_id?: number | null;
				/** Global progress percentage of the parent row */
				global_progress_percentage?: string | null;
				/** Global previous progress percentage of the parent row */
				global_previous_progress_percentage?: string | null;
				/** Unit amount */
				current_unit_amount?: string | null;
				/** Unit amount discounted */
				current_unit_amount_discounted?: string | null;
				/** Current amount without taxes. */
				current_amount_without_taxes?: string | null;
				/** Current amount with taxes. */
				current_amount_with_taxes?: string | null;
				/** Current ecotax amount without taxes. */
				current_ecotax_amount_without_taxes?: string | null;
				/** Current ecotax amount with taxes. */
				current_ecotax_amount_with_taxes?: string | null;
				/** Current ecotax type. */
				current_ecotax_type?: string | null;
		  }
		| {
				/** Row Identifier */
				id?: number | null;
				type?: string | null;
				/** Amount without taxes of the sub-total */
				amount_without_taxes?: string | null;
				/** Amount with taxes of the sub-total */
				amount_with_taxes?: string | null;
		  }
	> | null;
	/** Total summary */
	total?: {
		/** Is the parent amount totally invoiced */
		is_totally_invoiced?: boolean | null;
		/** Global progress percentage (every existing progress invoices and current one). */
		global_progress_percentage?: string | null;
		/** Global previous progress percentage (every existing progress invoices except the current one). */
		global_previous_progress_percentage?: string | null;
		/** Total remaining amount without taxes. */
		global_remaining_amount_without_taxes?: string | null;
		/** Total remaining amount with taxes. */
		global_remaining_amount_with_taxes?: string | null;
		/** Total invoiced amount without taxes from parent document. */
		global_invoiced_amount_without_taxes?: string | null;
		/** Total invoiced amount with taxes from parent document. */
		global_invoiced_amount_with_taxes?: string | null;
		/** Progress percentage of the current progress invoice. */
		current_progress_percentage?: string | null;
		/** Total amount without taxes and discounts of the current progress invoice. Does not include transport and packaging costs. */
		current_raw_amount_without_taxes?: string | null;
		/** Total taxed amount and without discounts of the current progress invoice. Does not include transport and packaging costs. */
		current_raw_amount_with_taxes?: string | null;
		/** Total net without tax of the current progress invoice. Including transport and packaging costs. Discount is applied if any. */
		current_amount_without_taxes?: string | null;
		/** Total amount with taxes of the current progress invoice. */
		current_amount_with_taxes?: string | null;
		/** Total current ecotax amount without taxes of the current progress invoice. */
		current_ecotax_amount_without_taxes?: string | null;
		/** Total current ecotax amount with taxes of the current progress invoice. */
		current_ecotax_amount_with_taxes?: string | null;
		/** Total amount of shipping costs of the current progress invoice. */
		current_shipping_amount?: string | null;
		/** Total amount of packaging costs of the current progress invoice. */
		current_packaging_amount?: string | null;
		/** Total amount of global discount. */
		current_global_discount_amount?: string | null;
		/** Total percent of global discount. */
		current_global_discount_percentage?: string | null;
	} | null;
	/** Total taxes amount for each tax of the progress invoice */
	taxes?: Array<{
		/** Tax ID */
		id?: number | null;
		/** Tax Rate */
		rate?: string | null;
		/** Tax label */
		label?: string | null;
		/** Tax amount */
		amount?: string | null;
		/** Tax category code (EN 16931), e.g. K for intra-community VAT. Null when the tax has no category. */
		category?: string | null;
	}> | null;
	deposits?: Array<{
		/** Progress invoice Ids */
		progress_invoice_ids?: Array<number> | null;
		/** Deposit ID */
		id?: number | null;
		/** Deposit date */
		date?: string | null;
		/** Deposit amount */
		amount?: string | null;
		/** Deposit number */
		number?: string | null;
	}> | null;
	/** Summary of all document history (includes current document) */
	summary?: Array<
		{
			/** Document ID */
			id?: number | null;
			/** Document type */
			type?: string | null;
			/** Document rank */
			rank?: number | null;
			/** Total amount without tax */
			amount_without_taxes?: string | null;
			/** Total amount with tax */
			amount_with_taxes?: string | null;
			/** Total with taxes amount */
			taxes_amount?: string | null;
			/** Document number */
			number?: string | null;
			/** Progress invoice number */
			progress_invoice_number?: number | null;
			/** Date of the document */
			date?: string | null;
			/** Progress percentage of the invoice */
			progress_percentage?: string | null;
		} & {
			/** Credit notes linked to the invoice */
			credit_notes?: Array<SellsyComputedProgresssInvoiceFragment231> | null;
		}
	> | null;
};

export type SellsyComputedProgresssInvoiceFragment231 = {
	/** Document ID */
	id?: number | null;
	/** Document type */
	type?: string | null;
	/** Document rank */
	rank?: number | null;
	/** Total amount without tax */
	amount_without_taxes?: string | null;
	/** Total amount with tax */
	amount_with_taxes?: string | null;
	/** Total with taxes amount */
	taxes_amount?: string | null;
	/** Document number */
	number?: string | null;
	/** Progress invoice number */
	progress_invoice_number?: number | null;
	/** Date of the document */
	date?: string | null;
	/** Progress percentage of the invoice */
	progress_percentage?: string | null;
};

export type SellsyContactCollectionItem = SellsyContactItemFragment11 & {
	_embed?: (SellsyContactItemFragment121 & SellsySaleEmbedFragment5) | null;
};

export type SellsyContactCreateItemFragment10 = SellsyContactItemFragment11 & {
	_embed?: SellsyContactItemFragment12 | null;
};

export type SellsyContactItem = {
	/** Unique ID */
	id?: number | null;
	/** Civility of staff */
	civility?: string | null;
	/** Contact first name */
	first_name?: string | null;
	/** Contact name */
	last_name?: string | null;
	/** Contact email */
	email?: string | null;
	/** Contact website */
	website?: string | null;
	/** Contact phone number */
	phone_number?: string | null;
	/** Contact mobile number */
	mobile_number?: string | null;
	/** Contact Fax number */
	fax_number?: string | null;
	/** Contact job */
	position?: string | null;
	/** Contact birth date */
	birth_date?: string | null;
	/** Contact avatar */
	avatar?: string | null;
	/** Note on contact */
	note?: string | null;
	/** Invoicing address unique ID */
	invoicing_address_id?: number | null;
	/** Delivery address unique ID */
	delivery_address_id?: number | null;
	social?: SellsyCompanyFragment3 | null;
	sync?: {
		/** Activate the mailchimp synchronization */
		mailchimp?: boolean | null;
		/** Activate the mailjet synchronization */
		mailjet?: boolean | null;
		/** Activate the simplemail synchronization */
		simplemail?: boolean | null;
	} | null;
	owner?: SellsyModelFragment4 | null;
	/** Datetime of creating contact */
	created?: string | null;
	/** Datetime of updating contact */
	updated?: string | null;
	/** Status archived or not */
	is_archived?: boolean | null;
	/** list of campaign type subcribed */
	marketing_campaigns_subscriptions?: Array<string> | null;
	/** Whether the contact consents to email tracking */
	email_tracking_optin?: boolean | null;
} & {
	_embed?:
		| ({
				/** Invoicing address */
				invoicing_address?: SellsySaleEmbedFragment7 | null;
				/** Delivery address */
				delivery_address?: SellsySaleEmbedFragment7 | null;
				/** Count of opportunities */
				opportunities?: number | null;
				/** Count of estimates */
				estimates?: number | null;
				/** Count of invoices */
				invoices?: number | null;
				/** Count of orders */
				orders?: number | null;
				/** Count of deliveries */
				deliveries?: number | null;
				/** Count of proposals */
				proposals?: number | null;
				/** Ids of the linked proposals, sorted by ascending id */
				proposals_ids?: Array<number> | null;
				/** Smart-tags linked */
				smart_tags?: SellsySaleEmbedFragment13 | null;
				owner?:
					| (SellsyActivityFragment14 & Record<string, SellsyJsonValue>)
					| null;
				/** Companies linked to the contact */
				company?: Array<
					SellsySaleEmbedFragment1 & {
						_embed?: SellsySellsyParameterFragment16 | null;
					}
				> | null;
		  } & SellsySaleEmbedFragment18 &
				SellsySaleEmbedFragment5 & {
					/** Contact ACL */
					acl?: SellsyActivityFragment54 | null;
				})
		| null;
};

export type SellsyContactItemFragment11 = {
	/** Unique ID */
	id?: number | null;
	/** Civility of staff */
	civility?: string | null;
	/** Contact first name */
	first_name?: string | null;
	/** Contact name */
	last_name?: string | null;
	/** Contact email */
	email?: string | null;
	/** Contact website */
	website?: string | null;
	/** Contact phone number */
	phone_number?: string | null;
	/** Contact mobile number */
	mobile_number?: string | null;
	/** Contact Fax number */
	fax_number?: string | null;
	/** Contact job */
	position?: string | null;
	/** Contact birth date */
	birth_date?: string | null;
	/** Contact avatar */
	avatar?: string | null;
	/** Note on contact */
	note?: string | null;
	/** Invoicing address unique ID */
	invoicing_address_id?: number | null;
	/** Delivery address unique ID */
	delivery_address_id?: number | null;
	social?: SellsyCompanyFragment3 | null;
	sync?: {
		/** Activate the mailchimp synchronization */
		mailchimp?: boolean | null;
		/** Activate the mailjet synchronization */
		mailjet?: boolean | null;
		/** Activate the simplemail synchronization */
		simplemail?: boolean | null;
	} | null;
	owner?: SellsyModelFragment4 | null;
	/** Datetime of creating contact */
	created?: string | null;
	/** Datetime of updating contact */
	updated?: string | null;
	/** Status archived or not */
	is_archived?: boolean | null;
	/** list of campaign type subcribed */
	marketing_campaigns_subscriptions?: Array<string> | null;
	/** Whether the contact consents to email tracking */
	email_tracking_optin?: boolean | null;
};

export type SellsyContactItemFragment12 = {
	/** Invoicing address */
	invoicing_address?: SellsySaleEmbedFragment7 | null;
	/** Delivery address */
	delivery_address?: SellsySaleEmbedFragment7 | null;
	/** Count of opportunities */
	opportunities?: number | null;
	/** Count of estimates */
	estimates?: number | null;
	/** Count of invoices */
	invoices?: number | null;
	/** Count of orders */
	orders?: number | null;
	/** Count of deliveries */
	deliveries?: number | null;
	/** Count of proposals */
	proposals?: number | null;
	/** Ids of the linked proposals, sorted by ascending id */
	proposals_ids?: Array<number> | null;
	/** Smart-tags linked */
	smart_tags?: SellsySaleEmbedFragment13 | null;
	owner?: (SellsyActivityFragment14 & Record<string, SellsyJsonValue>) | null;
	/** Companies linked to the contact */
	company?: Array<
		SellsySaleEmbedFragment1 & {
			_embed?: SellsySellsyParameterFragment16 | null;
		}
	> | null;
} & SellsySaleEmbedFragment18 &
	SellsySaleEmbedFragment5 & {
		/** Contact ACL */
		acl?: SellsyActivityFragment54 | null;
	};

/** Objects add to response. Use embed parameter */
export type SellsyContactItemFragment121 = {
	/** Invoicing address */
	invoicing_address?: SellsySaleEmbedFragment7 | null;
	/** Delivery address */
	delivery_address?: SellsySaleEmbedFragment7 | null;
	/** Count of opportunities */
	opportunities?: number | null;
	/** Count of estimates */
	estimates?: number | null;
	/** Count of invoices */
	invoices?: number | null;
	/** Count of orders */
	orders?: number | null;
	/** Count of deliveries */
	deliveries?: number | null;
	/** Count of proposals */
	proposals?: number | null;
	/** Ids of the linked proposals, sorted by ascending id */
	proposals_ids?: Array<number> | null;
	/** Smart-tags linked */
	smart_tags?: SellsySaleEmbedFragment13 | null;
	owner?: (SellsyActivityFragment14 & Record<string, SellsyJsonValue>) | null;
	/** Companies linked to the contact */
	company?: Array<
		SellsySaleEmbedFragment1 & {
			_embed?: SellsySellsyParameterFragment16 | null;
		}
	> | null;
} & SellsySaleEmbedFragment18;

export type SellsyCountry = {
	/** Internal code */
	code?: string | null;
	/** ISO alpha 2 */
	'iso-alpha-2'?: string | null;
	/** ISO alpha 3 */
	'iso-alpha-3'?: string | null;
	/** Country name */
	name?: string | null;
};

/** Whether the document uses the eco tax of its catalog rows. Set at creation only (ignored on update). When not provided, inherited from the parent document (document model or converted document), otherwise true. The compute only reads this field: when not provided, it keeps the eco tax of the… */
export type SellsyCreateModelFragment100 = boolean;

/** Precision for decimal numbers. On create, update and compute, each field is optional: a missing field keeps the current value (the company one on create and compute), and the compute rounds with the resulting precisions. In the response, unit_price and quantity give the precision in use, never… */
export type SellsyCreateModelFragment101 = {
	/** Precision of unit price, null to use the main precision */
	unit_price?: number | null;
	/** Precision of quantity, null to use the main precision */
	quantity?: number | null;
	/** Main precision of the document. Could be overrided for unit_price/quantity */
	main?: number | null;
};

/** Display format of the amounts on the document. On create and update, each field is optional and a missing field keeps the current value, but the two separators must be sent together. */
export type SellsyCreateModelFragment102 = {
	/** Position of the currency symbol around the amounts. On invoices and credit notes subject to the e-invoicing display rules, none is replaced by the company currency position (right when it is none as well). */
	currency_position?: string | null;
	/** Decimal separator, sent with thousands_separator */
	decimal_separator?: string | null;
	/** Thousands separator, sent with decimal_separator and different from it */
	thousands_separator?: string | null;
};

export type SellsyCreditNote = {
	/** Credit Note ID */
	id?: number | null;
	/** Credit Note number */
	number?: string | null;
	/** Status of the credit note */
	status?: string | null;
	/** Date of the credit note */
	date?: string | null;
	/** Created date of credit note */
	created?: string | null;
	/** Amounts of credit note, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
		/** Remaining amount to be paid */
		total_remaining_due_incl_tax?: string | null;
		/** Total of primes added on document */
		total_primes_incl_tax?: string | null;
	} | null;
	/** Currency code of the credit note */
	currency?: string | null;
	/** List of taxes used on the credit note */
	taxes?: Array<{
		/** Tax label */
		label?: string | null;
		/** Tax id */
		id?: number | null;
		/** Tax rate */
		rate?: string | null;
		/** Tax amount */
		amount?: string | null;
	}> | null;
	/** Global discount applied on the credit note */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Objects linked to the credit note : - There can be only one company or one individual at a time - Contact is the contact of company linked to the credit note. There may be no or one contact. */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Public link of the credit note */
	public_link?: {
		/** Public link is enabled */
		enabled?: boolean | null;
		/** Url to public link */
		url?: string | null;
	} | null;
	owner?: SellsyModelFragment4 | null;
	/** ID of the credit note's fiscal year */
	fiscal_year_id?: number | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Subject of the credit note */
	subject?: string | null;
	/** Credit note is deposit */
	is_deposit?: boolean | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	use_ecotax?: SellsyCreateModelFragment100 | null;
	number_format?: SellsyCreateModelFragment102 | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Contact of company linked to the credit note */
	contact_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** Issuer address, by default take main account address. */
	issuer_address_id?: number | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Notes of the credit note */
	note?: string | null;
	/** If the credit note is sent to accounting */
	is_sent_to_accounting?: boolean | null;
	/** Total weight of product to ship */
	shipping_weight?: {
		/** Unit of the weight */
		unit?: string | null;
		/** weight */
		value?: string | null;
	} | null;
	/** Company or individual reference displayed on the document. */
	company_reference?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
	/** Analytic code of document */
	analytic_code?: string | null;
	/** Sale type of the document: product (goods), service, or mixed */
	sale_type?: string | null;
	/** Document layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** payments methods allowed on the credit note */
	payment_method_ids?: Array<number> | null;
	/** E-invoicing routing address identifier for this document */
	einvoicing_electronic_address?: string | null;
	/** Contract number referenced by the credit note */
	contract_number?: string | null;
	/** E-invoicing flow applied when the document was validated */
	einvoicing_flow?: string | null;
	/** Last known e-invoicing lifecycle status of the document */
	lifecycle_status?: {
		/** Lifecycle status code: an AFNOR XP Z12-012 code, or a Sellsy-internal value outside the AFNOR range: `900`, whose `label` reads `Non acheminé`, when the platform accepted the document but could not route it to the recipient; `1000`, whose `label` reads `Non déposé`, when the deposit failed on… */
		status?: number | null;
		/** Localized lifecycle status label */
		label?: string | null;
	} | null;
	_embed?:
		| (SellsySaleEmbedFragment5 &
				SellsyInvoiceFragment161 &
				SellsySaleEmbedFragment18 & {
					fiscal_year?: SellsySaleEmbedFragment136 | null;
					currency?: SellsyInvoiceFragment162 | null;
					owner?: SellsyCrmActivityFragment114 | null;
					acl?: {
						/** Credit note can be updated */
						can_be_updated?: boolean | null;
						/** Credit note can be deleted */
						can_be_deleted?: boolean | null;
						/** Credit note can be validated */
						can_be_validated?: boolean | null;
					} | null;
					/** Smart-tags linked */
					smart_tags?: SellsySaleEmbedFragment13 | null;
					invoicing_address?: SellsySaleEmbedFragment7 | null;
					delivery_address?: SellsySaleEmbedFragment7 | null;
					issuer_address?: SellsySaleEmbedFragment7 | null;
					payment_method_ids?: SellsySaleEmbedFragment107 | null;
					rate_category?: SellsySaleEmbedFragment109 | null;
					/** Count of proposals */
					proposals?: number | null;
					/** Ids of the linked proposals, sorted by ascending id */
					proposals_ids?: Array<number> | null;
				})
		| null;
};

export type SellsyCreditNoteCompute = {
	/** Status of the credit note */
	status?: string | null;
	/** Date of the credit note */
	date?: string | null;
	/** Subject of the credit note */
	subject?: string | null;
	/** Amounts of credit note, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
	} | null;
	/** Currency code of the credit note */
	currency?: string | null;
	/** List of taxes used on the credit note */
	taxes?: Array<{
		/** Tax label */
		label?: string | null;
		/** Tax id */
		id?: number | null;
		/** Tax rate */
		rate?: string | null;
		/** Tax amount */
		amount?: string | null;
	}> | null;
	/** Global discount applied on the credit note */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Objects linked to the credit note : - There can be only one company or one individual at a time - Contact is the contact of company linked to the credit note. There may be no or one contact. */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	owner?: SellsyModelFragment4 | null;
	rows?: Array<SellsyEstimateComputeFragment106> | null;
};

export type SellsyCreditNoteFragment160 = SellsySaleEmbedFragment5 &
	SellsyInvoiceFragment161 &
	SellsySaleEmbedFragment18 & {
		fiscal_year?: SellsySaleEmbedFragment136 | null;
		currency?: SellsyInvoiceFragment162 | null;
		owner?: SellsyCrmActivityFragment114 | null;
		acl?: {
			/** Credit note can be updated */
			can_be_updated?: boolean | null;
			/** Credit note can be deleted */
			can_be_deleted?: boolean | null;
			/** Credit note can be validated */
			can_be_validated?: boolean | null;
		} | null;
		/** Smart-tags linked */
		smart_tags?: SellsySaleEmbedFragment13 | null;
		invoicing_address?: SellsySaleEmbedFragment7 | null;
		delivery_address?: SellsySaleEmbedFragment7 | null;
		issuer_address?: SellsySaleEmbedFragment7 | null;
		payment_method_ids?: SellsySaleEmbedFragment107 | null;
		rate_category?: SellsySaleEmbedFragment109 | null;
		/** Count of proposals */
		proposals?: number | null;
		/** Ids of the linked proposals, sorted by ascending id */
		proposals_ids?: Array<number> | null;
	};

export type SellsyCreditNoteOne = {
	/** Credit Note ID */
	id?: number | null;
	/** Credit Note number */
	number?: string | null;
	/** Status of the credit note */
	status?: string | null;
	/** Date of the credit note */
	date?: string | null;
	/** Created date of credit note */
	created?: string | null;
	/** Amounts of credit note, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
		/** Remaining amount to be paid */
		total_remaining_due_incl_tax?: string | null;
		/** Total of primes added on document */
		total_primes_incl_tax?: string | null;
	} | null;
	/** Currency code of the credit note */
	currency?: string | null;
	/** List of taxes used on the credit note */
	taxes?: Array<{
		/** Tax label */
		label?: string | null;
		/** Tax id */
		id?: number | null;
		/** Tax rate */
		rate?: string | null;
		/** Tax amount */
		amount?: string | null;
	}> | null;
	/** Global discount applied on the credit note */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Objects linked to the credit note : - There can be only one company or one individual at a time - Contact is the contact of company linked to the credit note. There may be no or one contact. */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Public link of the credit note */
	public_link?: {
		/** Public link is enabled */
		enabled?: boolean | null;
		/** Url to public link */
		url?: string | null;
	} | null;
	/** Credit note's owner */
	owner?: SellsyModelFragment4 | null;
	/** ID of the credit note's fiscal year */
	fiscal_year_id?: number | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Subject of the credit note */
	subject?: string | null;
	/** Credit note is deposit */
	is_deposit?: boolean | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	use_ecotax?: SellsyCreateModelFragment100 | null;
	number_format?: SellsyCreateModelFragment102 | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Contact of company linked to the credit note */
	contact_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** Issuer address, by default take main account address. */
	issuer_address_id?: number | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Notes of the credit note */
	note?: string | null;
	/** If the credit note is sent to accounting */
	is_sent_to_accounting?: boolean | null;
	/** Total weight of product to ship */
	shipping_weight?: {
		/** Unit of the weight */
		unit?: string | null;
		/** weight */
		value?: string | null;
	} | null;
	/** Company or individual reference displayed on the document. */
	company_reference?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
	/** Analytic code of document */
	analytic_code?: string | null;
	/** Sale type of the document: product (goods), service, or mixed */
	sale_type?: string | null;
	/** Document layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** payments methods allowed on the credit note */
	payment_method_ids?: Array<number> | null;
	/** E-invoicing routing address identifier for this document */
	einvoicing_electronic_address?: string | null;
	/** Contract number referenced by the credit note */
	contract_number?: string | null;
	/** E-invoicing flow applied when the document was validated */
	einvoicing_flow?: string | null;
	/** Last known e-invoicing lifecycle status of the document */
	lifecycle_status?: {
		/** Lifecycle status code: an AFNOR XP Z12-012 code, or a Sellsy-internal value outside the AFNOR range: `900`, whose `label` reads `Non acheminé`, when the platform accepted the document but could not route it to the recipient; `1000`, whose `label` reads `Non déposé`, when the deposit failed on… */
		status?: number | null;
		/** Localized lifecycle status label */
		label?: string | null;
	} | null;
	_embed?: SellsyCreditNoteFragment160 | null;
} & {
	rows?: Array<SellsyEstimateCreateFragment137> | null;
	_embed?:
		| (SellsyCreditNoteFragment160 &
				SellsyEstimateOneEmbedFragment138 & {
					file?: SellsyEstimateOneEmbedFragment140 | null;
				})
		| null;
};

export type SellsyCreditNoteOneFragment159 = {
	/** Credit Note ID */
	id?: number | null;
	/** Credit Note number */
	number?: string | null;
	/** Status of the credit note */
	status?: string | null;
	/** Date of the credit note */
	date?: string | null;
	/** Created date of credit note */
	created?: string | null;
	/** Amounts of credit note, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
		/** Remaining amount to be paid */
		total_remaining_due_incl_tax?: string | null;
		/** Total of primes added on document */
		total_primes_incl_tax?: string | null;
	} | null;
	/** Currency code of the credit note */
	currency?: string | null;
	/** List of taxes used on the credit note */
	taxes?: Array<{
		/** Tax label */
		label?: string | null;
		/** Tax id */
		id?: number | null;
		/** Tax rate */
		rate?: string | null;
		/** Tax amount */
		amount?: string | null;
	}> | null;
	/** Global discount applied on the credit note */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Objects linked to the credit note : - There can be only one company or one individual at a time - Contact is the contact of company linked to the credit note. There may be no or one contact. */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Public link of the credit note */
	public_link?: {
		/** Public link is enabled */
		enabled?: boolean | null;
		/** Url to public link */
		url?: string | null;
	} | null;
	/** Credit note's owner */
	owner?: SellsyModelFragment4 | null;
	/** ID of the credit note's fiscal year */
	fiscal_year_id?: number | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Subject of the credit note */
	subject?: string | null;
	/** Credit note is deposit */
	is_deposit?: boolean | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	use_ecotax?: SellsyCreateModelFragment100 | null;
	number_format?: SellsyCreateModelFragment102 | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Contact of company linked to the credit note */
	contact_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** Issuer address, by default take main account address. */
	issuer_address_id?: number | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Notes of the credit note */
	note?: string | null;
	/** If the credit note is sent to accounting */
	is_sent_to_accounting?: boolean | null;
	/** Total weight of product to ship */
	shipping_weight?: {
		/** Unit of the weight */
		unit?: string | null;
		/** weight */
		value?: string | null;
	} | null;
	/** Company or individual reference displayed on the document. */
	company_reference?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
	/** Analytic code of document */
	analytic_code?: string | null;
	/** Sale type of the document: product (goods), service, or mixed */
	sale_type?: string | null;
	/** Document layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** payments methods allowed on the credit note */
	payment_method_ids?: Array<number> | null;
	/** E-invoicing routing address identifier for this document */
	einvoicing_electronic_address?: string | null;
	/** Contract number referenced by the credit note */
	contract_number?: string | null;
	/** E-invoicing flow applied when the document was validated */
	einvoicing_flow?: string | null;
	/** Last known e-invoicing lifecycle status of the document */
	lifecycle_status?: {
		/** Lifecycle status code: an AFNOR XP Z12-012 code, or a Sellsy-internal value outside the AFNOR range: `900`, whose `label` reads `Non acheminé`, when the platform accepted the document but could not route it to the recipient; `1000`, whose `label` reads `Non déposé`, when the deposit failed on… */
		status?: number | null;
		/** Localized lifecycle status label */
		label?: string | null;
	} | null;
	_embed?: SellsyCreditNoteFragment160 | null;
};

/** The CRM activity */
export type SellsyCrmActivity = {
	/** Id of activity */
	id?: string | null;
	/** Due date of activity */
	due_date?: string | null;
	/** Date of activity */
	date?: string | null;
	/** Related object of activity */
	related?: {
		type?: string | null;
		name?: string | null;
		id?: (string | number | Array<string | number>) | null;
	} | null;
	/** Related companies of activity */
	companies?: Array<{
		type?: string | null;
		id?: number | null;
		name?: string | null;
	}> | null;
	/** Related people of activity */
	people?: {
		id?: number | null;
		name?: string | null;
	} | null;
	/** Event type */
	event?: string | null;
	author?: SellsyActivityFragment14 | null;
	/** Event object of activity */
	object?: {
		type?: string | null;
		id?: (string | number | Array<string | number>) | null;
	} | null;
	/** Additional informations */
	more?: Record<string, SellsyJsonValue> | null;
};

/** The activity aggregations */
export type SellsyCrmActivityAggregations = {
	/** Count activity by event */
	by_event?: {
		'email.sent'?: number | null;
		'email.link.sent'?: number | null;
		'calendar_event.created'?: number | null;
		'phonecall.created'?: number | null;
		'task.completed'?: number | null;
	} | null;
	/** Count activity by month and by event. Key are the first day of the month */
	by_month_and_event?: Record<string, SellsyJsonValue> | null;
	/** Count activity by week and by event. Key are the first day of the week */
	by_week_and_event?: Record<string, SellsyJsonValue> | null;
	/** Count activity by day and by event. */
	by_day_and_event?: Record<string, SellsyJsonValue> | null;
	/** Count activity by author and event. */
	by_author_and_event?: Record<string, SellsyJsonValue> | null;
	/** Count activity by author and event then by label id. */
	by_author_and_label?: Record<string, SellsyJsonValue> | null;
};

export type SellsyCrmActivityFragment114 = SellsyActivityFragment14;

/** The listing meta */
export type SellsyCrmActivityMetas = {
	/** List of authors */
	authors?: Array<SellsyCrmActivityFragment114> | null;
	/** The task metas */
	task?: {
		/** List of event labels */
		labels?: Array<{
			/** Label identifier */
			id?: number | null;
			/** Label */
			label?: string | null;
			/** Color of label */
			color?: string | null;
		}> | null;
	} | null;
	/** The event metas */
	event?: {
		/** List of event labels */
		labels?: Array<SellsyCrmActivityMetasFragment153> | null;
	} | null;
	/** The phonecall metas */
	phonecall?: {
		/** List of phonecall labels */
		labels?: Array<{
			/** Label identifier */
			id?: number | null;
			/** Label */
			label?: string | null;
			/** Color of label */
			color?: string | null;
			/** Is default label */
			is_default?: boolean | null;
		}> | null;
		/** List of statuses */
		statuses?: Array<{
			/** Label identifier */
			id?: string | null;
			/** Label */
			label?: string | null;
		}> | null;
	} | null;
	/** The permissions */
	permissions?: {
		/** Can access to export */
		favorite?: boolean | null;
		/** Can access to favorite */
		export?: boolean | null;
	} | null;
	/** The working days (Sunday - Saturday : 0 - 6) */
	working_days?: Array<number> | null;
	/** The working hours */
	working_hours?: {
		/** The start time */
		start_time?: string | null;
		/** The end time */
		end_time?: string | null;
	} | null;
};

/** The label */
export type SellsyCrmActivityMetasFragment153 = {
	/** Label identifier */
	id?: number | null;
	/** Label */
	label?: string | null;
	/** Color of label */
	color?: string | null;
};

export type SellsyCurrency = {
	/** Currency Identifier */
	id?: number | null;
	/** Currency code (EUR, USD..) */
	code?: string | null;
	/** Currency symbol (€, $) */
	symbol?: string | null;
	/** Is default currency? */
	is_default?: boolean | null;
};

/** Custom Activity Object */
export type SellsyCustomActivity = {
	id?: string | null;
	/** Activity type identifier */
	type_id?: string | null;
	action?: string | null;
	/** Object linked to custom activity */
	relation?: {
		type?: string | null;
		id?: number | null;
	} | null;
	/** Date of activity (ISO 8601) */
	date?: string | null;
	/** Author of the custom activity */
	author?: {
		type?: string | null;
		id?: number | null;
	} | null;
	/** Creation date of custom activity (ISO 8601) */
	created?: string | null;
	/** Updated date of custom activity (ISO 8601) */
	updated?: string | null;
};

/** Represents a type of custom activity */
export type SellsyCustomActivityType = {
	/** Activity type identifier */
	id?: string | null;
	/** Activity type name */
	name?: string | null;
	/** Creation date of custom activity type (ISO 8601) */
	created?: string | null;
	/** Updated date of custom activity type (ISO 8601) */
	updated?: string | null;
	/** Author of the custom activity type */
	author?: {
		type?: string | null;
		id?: number | null;
	} | null;
};

/** Task base object */
export type SellsyDealsFragment116 = {
	/** Task ID */
	id?: number | null;
	/** Task title */
	title?: string | null;
	/** Task description */
	description?: string | null;
	/** Task status */
	status?: string | null;
	/** Task is private or public. A private task is only returned to its owner and to the staffs assigned to it. */
	is_private?: boolean | null;
	/** due date and time of task */
	due_date?: string | null;
	assigned_staff_ids?: Array<number> | null;
	label?: SellsyLabelBaseItemFragment117 | null;
	/** Updated date of task (system) */
	updated?: string | null;
	/** Created date of task (system) */
	created?: string | null;
	/** Task reminders */
	reminders?: Array<{
		/** Medium through which the reminder will be sent */
		medium?: string | null;
		/** Delay before sending the reminder, relative to the task time */
		delay?: string | null;
		/** Date and time when the reminder will be sent */
		send_at?: string | null;
	}> | null;
	/** Main object related to the task (limit to 1). */
	related?: Array<{
		id?: number | null;
		type?: string | null;
	}> | null;
	/** Owner of the task */
	owner?: {
		/** owner type */
		type?: string | null;
		/** Owner id */
		id?: number | null;
	} | null;
	/** Company linked to the task */
	company_id?: number | null;
	/** Individual linked to the task */
	individual_id?: number | null;
	/** Contact linked to the task */
	contact_id?: number | null;
	/** Priority level of the task */
	priority?: number | null;
};

export type SellsyDealsFragment176 = {
	/** Id of calendar event */
	id?: number | null;
	/** provider id of calendar event */
	provider_id?: string | null;
	owner?: SellsyModelFragment4 | null;
	/** Title of calendar event */
	title?: string | null;
	/** Description for calendar event */
	description?: string | null;
	/** Calendar Event is private or public */
	is_private?: boolean | null;
	/** Calendar event is scheduled for the whole day */
	all_day?: boolean | null;
	/** Calendar Event starting date / hour */
	datetime_start?: string | null;
	/** Calendar Event ending date / hour */
	datetime_end?: string | null;
	/** Participants (Staff, Contact or External Participants) */
	participants?: Array<{
		/** Id of participant */
		id?: (number | string) | null;
		/** Type of participant */
		type?: string | null;
	}> | null;
	label?: SellsyUnavailableCalendarEventItemFragment147 | null;
	/** Creation date / hour */
	created?: string | null;
	/** Last update date / hour */
	updated?: string | null;
	/** Calendar */
	provider_calendar?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** Main object related to the calendar event (limit to 1). */
	related?: Array<{
		id?: number | null;
		type?: string | null;
	}> | null;
	/** Company linked to calendar event */
	company_id?: number | null;
	/** Individual linked to calendar event */
	individual_id?: number | null;
	/** Contact linked to calendar event */
	contact_id?: number | null;
	/** Priority level of the calendar event */
	priority?: number | null;
	/** Meet link for the calendar event */
	meet_link?: string | null;
};

export type SellsyDealsFragment180 = SellsyEmailItemFragment148 & {
	/** Short description */
	snippet?: string | null;
};

export type SellsyDeclinationRead = {
	/** Declination id */
	id?: number | null;
	/** Item name */
	name?: string | null;
	/** Declination name */
	reference?: string | null;
	/** Item ID */
	item_id?: number | null;
	/** Item tax ID */
	tax_id?: number | null;
	/** Declination description */
	description?: string | null;
	/** Declination's purchase price excluding taxes */
	purchase_amount?: string | null;
	/** Add the name to the description */
	is_name_included_in_description?: boolean | null;
	/** Currency code */
	currency?: string | null;
	/** Declination's reference price excluding taxes */
	reference_price_taxes_exc?: string | null;
	/** Declination is e-invoicing compliant or not */
	is_einvoicing_compliant?: boolean | null;
};

export type SellsyDelivery = {
	/** Delivery ID */
	id?: number | null;
	/** Delivery number */
	number?: string | null;
	/** Status of the delivery */
	status?: string | null;
	/** Status of the delivery state */
	delivery_status?: string | null;
	/** Date of the delivery */
	date?: string | null;
	/** Created date of delivery */
	created?: string | null;
	/** Subject of the delivery */
	subject?: string | null;
	/** Amounts of delivery, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
	} | null;
	/** Currency code of the delivery */
	currency?: string | null;
	/** List of taxes used on the delivery */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the delivery */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	/** Objects linked to the document */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Sellsy file ID */
	file_id?: number | null;
	/** Public link of the delivery */
	public_link?: {
		/** Public link is enabled */
		enabled?: boolean | null;
		/** Url to public link */
		url?: string | null;
	} | null;
	owner?: (SellsyModelFragment4 & Record<string, SellsyJsonValue>) | null;
	/** ID of the delivery's fiscal year */
	fiscal_year_id?: number | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** Issuer address, by default take main account address. */
	issuer_address_id?: number | null;
	/** Contact of company linked to the delivery */
	contact_id?: number | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Notes of the delivery */
	note?: string | null;
	/** Company or individual reference. */
	company_reference?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
	/** Analytic code of document */
	analytic_code?: string | null;
	/** Sale type of the document: product (goods), service, or mixed */
	sale_type?: string | null;
	/** Bank account ID */
	bank_account_id?: number | null;
	/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
	eco_tax_id?: number | null;
	/** Check label ID */
	check_label_id?: number | null;
	/** Document layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** VAT Mode */
	vat_mode?: string | null;
	/** Deprecated field: a default mention is now applied, depending on the VAT mode of the delivery. */
	vat_mention?: string | null;
	shipping_weight?: SellsyEstimateComputeFragment123 | null;
	/** Total volume of product to ship in m3 */
	shipping_volume?: string | null;
	_embed?:
		| (SellsySaleEmbedFragment5 &
				SellsyInvoiceFragment161 &
				SellsySaleEmbedFragment18 & {
					acl?: {
						/** Delivery can be updated */
						can_be_updated?: boolean | null;
						/** Delivery can be deleted */
						can_be_deleted?: boolean | null;
					} | null;
					owner?: SellsyCrmActivityFragment114 | null;
					fiscal_year?: SellsySaleEmbedFragment136 | null;
					currency?: SellsyInvoiceFragment162 | null;
					/** Smart-tags linked */
					smart_tags?: SellsySaleEmbedFragment13 | null;
					invoicing_address?: SellsySaleEmbedFragment7 | null;
					delivery_address?: SellsySaleEmbedFragment7 | null;
					issuer_address?: SellsySaleEmbedFragment7 | null;
					settings?: SellsySaleEmbedFragment108 | null;
					rate_category?: SellsySaleEmbedFragment109 | null;
					/** Count of proposals */
					proposals?: number | null;
					/** Ids of the linked proposals, sorted by ascending id */
					proposals_ids?: Array<number> | null;
				} & Record<string, SellsyJsonValue>)
		| null;
};

export type SellsyDeliveryFragment236 = SellsySaleEmbedFragment5 &
	SellsyInvoiceFragment161 &
	SellsySaleEmbedFragment18 & {
		acl?: {
			/** Delivery can be updated */
			can_be_updated?: boolean | null;
			/** Delivery can be deleted */
			can_be_deleted?: boolean | null;
		} | null;
		owner?: SellsyCrmActivityFragment114 | null;
		fiscal_year?: SellsySaleEmbedFragment136 | null;
		currency?: SellsyInvoiceFragment162 | null;
		/** Smart-tags linked */
		smart_tags?: SellsySaleEmbedFragment13 | null;
		invoicing_address?: SellsySaleEmbedFragment7 | null;
		delivery_address?: SellsySaleEmbedFragment7 | null;
		issuer_address?: SellsySaleEmbedFragment7 | null;
		settings?: SellsySaleEmbedFragment108 | null;
		rate_category?: SellsySaleEmbedFragment109 | null;
		/** Count of proposals */
		proposals?: number | null;
		/** Ids of the linked proposals, sorted by ascending id */
		proposals_ids?: Array<number> | null;
	};

export type SellsyDeliveryOne = {
	/** Delivery ID */
	id?: number | null;
	/** Delivery number */
	number?: string | null;
	/** Status of the delivery */
	status?: string | null;
	/** Status of the delivery state */
	delivery_status?: string | null;
	/** Date of the delivery */
	date?: string | null;
	/** Created date of delivery */
	created?: string | null;
	/** Subject of the delivery */
	subject?: string | null;
	/** Amounts of delivery, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
	} | null;
	/** Currency code of the delivery */
	currency?: string | null;
	/** List of taxes used on the delivery */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the delivery */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	/** Objects linked to the document */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Sellsy file ID */
	file_id?: number | null;
	/** Public link of the delivery */
	public_link?: {
		/** Public link is enabled */
		enabled?: boolean | null;
		/** Url to public link */
		url?: string | null;
	} | null;
	owner?: (SellsyModelFragment4 & Record<string, SellsyJsonValue>) | null;
	/** ID of the delivery's fiscal year */
	fiscal_year_id?: number | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** Issuer address, by default take main account address. */
	issuer_address_id?: number | null;
	/** Contact of company linked to the delivery */
	contact_id?: number | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Notes of the delivery */
	note?: string | null;
	/** Company or individual reference. */
	company_reference?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
	/** Analytic code of document */
	analytic_code?: string | null;
	/** Sale type of the document: product (goods), service, or mixed */
	sale_type?: string | null;
	/** Bank account ID */
	bank_account_id?: number | null;
	/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
	eco_tax_id?: number | null;
	/** Check label ID */
	check_label_id?: number | null;
	/** Document layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** VAT Mode */
	vat_mode?: string | null;
	/** Deprecated field: a default mention is now applied, depending on the VAT mode of the delivery. */
	vat_mention?: string | null;
	shipping_weight?: SellsyEstimateComputeFragment123 | null;
	/** Total volume of product to ship in m3 */
	shipping_volume?: string | null;
	_embed?: (SellsyDeliveryFragment236 & Record<string, SellsyJsonValue>) | null;
} & {
	rows?: Array<SellsyEstimateCreateFragment137> | null;
	_embed?:
		| (SellsyDeliveryFragment236 & {
				file?: SellsyEstimateOneEmbedFragment140 | null;
		  })
		| null;
};

export type SellsyDepositInvoiceComputeOutput = {
	parent?: {
		/** Totals from the parent document */
		totals?: {
			/** Parent document total amount excluding taxes */
			parent_amount_without_taxes?: string | null;
			/** Parent document total amount including taxes */
			parent_amount_with_taxes?: string | null;
			/** Amount (incl. taxes) available to be used for a deposit invoice */
			amount_available_for_deposit?: string | null;
			/** Remaining amount (incl. taxes) available to be used for a deposit invoice */
			remaining_amount_available_for_deposit?: string | null;
		} | null;
		/** Parent document breakdown by tax (VAT) */
		taxes?: Array<{
			/** Tax identifier */
			tax_id?: number | null;
			/** Total amount excluding taxes for this tax */
			total_amount_without_taxes?: string | null;
			/** Total amount including taxes for this tax */
			total_amount_with_taxes?: string | null;
			/** Tax rate */
			tax_rate?: string | null;
			/** Tax label */
			tax_label?: string | null;
			/** Remaining amount (incl. taxes) available for a deposit invoice for this tax */
			remaining_amount_available_for_deposit?: string | null;
		}> | null;
	} | null;
	deposit?: {
		/** Deposit invoice identifier, if already existing */
		id?: number | null;
		/** Computed deposit invoice rows (one per tax) */
		rows?: Array<{
			/** Tax identifier */
			tax_id?: number | null;
			/** Amount excluding taxes processed by the deposit invoice for this tax */
			amount_processed_without_taxes?: string | null;
			/** Amount including taxes processed by the deposit invoice for this tax */
			amount_processed_with_taxes?: string | null;
			/** Deposit percentage applied for this tax */
			percent?: string | null;
			/** Remaining amount (incl. taxes) available for this tax after applying the deposit invoice */
			remaining_amount_available_for_deposit?: string | null;
			/** Tax rate */
			tax_rate?: string | null;
		}> | null;
		/** Computed deposit invoice totals */
		totals?: {
			/** Total amount excluding taxes processed by the deposit invoice */
			amount_processed_without_taxes?: string | null;
			/** Total amount including taxes processed by the deposit invoice */
			amount_processed_with_taxes?: string | null;
			/** Remaining amount (incl. taxes) still available for the deposit invoice */
			remaining_amount_available_for_deposit?: string | null;
		} | null;
	} | null;
};

export type SellsyDepositInvoiceOne = SellsyInvoiceOneFragment157 & {
	rows?: Array<
		| SellsyInvoiceOneFragment214
		| SellsyInvoiceOneFragment95
		| SellsyInvoiceOneFragment96
	> | null;
	_embed?: SellsyInvoiceOneFragment215 | null;
};

export type SellsyDepositInvoicePrepareOutput = {
	/** Parent document to which the deposit will be linked */
	parent?: {
		type?: string | null;
		/** Parent object id */
		id?: number | null;
	} | null;
	/** Rows of the deposit invoice. There are as many deposit lines as there are VAT rates in the parent document. For example, if the parent document has products with VAT rates of 20% and 5.5%, there will be two 'deposit' rows." */
	rows?: Array<{
		type?: string | null;
		/** Amount of the deposit row. The amount is expressed including VAT. <br/> */
		amount?: {
			type?: string | null;
			/** Value of the deposit row */
			value?: string | null;
		} | null;
		/** Tax identifier. Must be one of the VAT rates in the parent document */
		tax_id?: number | null;
		/** Row description */
		description?: string | null;
	}> | null;
};

/** Discount including taxes */
export type SellsyDiscountInclTaxesOutput = {
	/** identifier of discount */
	id?: number | null;
	/** Reference of discount */
	reference?: string | null;
	/** Name of discount */
	name?: string | null;
	/** Description visible on the document */
	description?: string | null;
	/** Unit id */
	unit_id?: number | null;
	/** Amount of unit */
	amount?: string | null;
	/** <ul><li>If the accounting code is not empty, we use it.</li> <li>If the accounting code is empty AND if the account has activated dedicated accounting codes for discounts including VAT, we use it.</li> <li>Otherwise, we use the default accounting code for companies.</li></ul> */
	accounting_code_id?: number | null;
};

export type SellsyDocumentLayoutsCollection = {
	pagination?: SellsyAccountDocumentCollectionFragment110 | null;
	data?: Array<{
		id?: number | null;
		/** Name of the document layout */
		label?: string | null;
		/** True if the document layout is the default one */
		is_default?: boolean | null;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.) */
		lang_id?: number | null;
	}> | null;
};

/** Attachment file extension */
export type SellsyEmailAttachmentOutputFragment141 = string;

export type SellsyEmailAuthenticationItem = {
	/** Indicates if this is a valid domain */
	valid?: boolean | null;
	/** Domain for which the DNS information is retrieved */
	domain?: string | null;
	/** DNS records */
	dns?: {
		/** The CNAME for your sending domain */
		mail_cname?: {
			/** Indicates if this is a valid CNAME */
			valid?: boolean | null;
			/** The type of DNS record */
			type?: string | null;
			/** The domain that this CNAME is created for */
			host?: string | null;
			/** The CNAME record */
			data?: string | null;
		} | null;
		/** DNS record */
		dkim1?: {
			/** Indicates if this is a valid DNS record */
			valid?: boolean | null;
			/** The type of DNS record */
			type?: string | null;
			/** The domain that this DNS record was created for */
			host?: string | null;
			/** The DNS record */
			data?: string | null;
		} | null;
		dkim2?: SellsyEmailAuthenticationItemFragment187 | null;
	} | null;
};

/** DNS record */
export type SellsyEmailAuthenticationItemFragment187 = {
	/** Indicates if this is a valid DNS record */
	valid?: boolean | null;
	/** The type of DNS record */
	type?: string | null;
	/** The domain that this DNS record was created for */
	host?: string | null;
	/** The DNS record */
	data?: string | null;
};

/** The email object */
export type SellsyEmailEngineItem = {
	/** Email Identifier */
	id?: string | null;
	owner?: SellsyModelFragment4 | null;
	/** Subject of email */
	subject?: string | null;
	/** Content of email */
	content?: string | null;
	/** Has been open or not */
	is_open?: boolean | null;
	/** Has been scheduled or immediate send */
	is_scheduled?: boolean | null;
	/** Date and time when the email should be sent */
	scheduled_at?: string | null;
	from?: {
		/** Recipient's email */
		email?: string | null;
		/** Recipient's name */
		name?: string | null;
	} | null;
	/** An array of name+email pairs the message was sent to. */
	to?: Array<SellsyEmailEngineItemFragment183> | null;
	/** An array of name+email pairs the message was cc'd to. */
	cc?: Array<SellsyEmailEngineItemFragment183> | null;
	/** An array of name+email pairs the message was bcc'd to. For received mail this is nearly always empty. */
	bcc?: Array<SellsyEmailEngineItemFragment183> | null;
	/** Private email or not */
	is_private?: boolean | null;
	/** Creation date / hour */
	created?: string | null;
	/** Last update date / hour */
	updated?: string | null;
	/** Main object related to the email. */
	related?: Array<{
		id?: number | null;
		type?: string | null;
	}> | null;
	/** Email message identifier */
	message_id?: string | null;
	/** Email thread identifier */
	thread_id?: string | null;
	/** Linked to the email object */
	linked_object?: string | null;
	/** Attachment objects */
	attachments?: Array<{
		/** Attachment file name */
		name?: string | null;
		extension?: SellsyEmailAttachmentOutputFragment141 | null;
		/** Attachment file size */
		size?: number | null;
		/** Attachment file content id */
		content_id?: string | null;
		/** Attachment file content disposition */
		content_disposition?: string | null;
		/** URL to file */
		public_link?: string | null;
	}> | null;
	/** Status of the email */
	status?: string | null;
	/** Error details if the email failed to send */
	error?: {
		/** Error code */
		code?: number | null;
		/** Error reason */
		reason?: string | null;
		/** Error message */
		message?: string | null;
	} | null;
};

export type SellsyEmailEngineItemFragment183 = {
	/** Recipient's email */
	email?: string | null;
	/** Recipient's name */
	name?: string | null;
};

export type SellsyEmailItem = {
	/** Email Identifier */
	id?: string | null;
	/** Owner of the email */
	owner?: SellsyModelFragment4 | null;
	/** Subject of email */
	subject?: string | null;
	/** Has been open or not */
	is_open?: boolean | null;
	/** Has been scheduled or immediate send */
	is_scheduled?: boolean | null;
	/** From email */
	from?: string | null;
	/** Email addresses of destinators */
	participants?: Array<string> | null;
	/** Private email or not */
	is_private?: boolean | null;
	/** Creation date / hour */
	created?: string | null;
	/** Last update date / hour */
	updated?: string | null;
	/** Main object related to the email (limit to 1). */
	related?: Array<{
		id?: number | null;
		type?: string | null;
	}> | null;
	/** Company linked to email */
	company_id?: number | null;
	/** Individual linked to email */
	individual_id?: number | null;
	/** Contact linked to email */
	contact_id?: number | null;
	/** Email thread identifier */
	thread_id?: (string | number) | null;
} & {
	/** Full email content */
	content?: string | null;
	/** Short description */
	snippet?: string | null;
};

/** The email object */
export type SellsyEmailItemFragment148 = {
	/** Email Identifier */
	id?: string | null;
	/** Owner of the email */
	owner?: SellsyModelFragment4 | null;
	/** Subject of email */
	subject?: string | null;
	/** Has been open or not */
	is_open?: boolean | null;
	/** Has been scheduled or immediate send */
	is_scheduled?: boolean | null;
	/** From email */
	from?: string | null;
	/** Email addresses of destinators */
	participants?: Array<string> | null;
	/** Private email or not */
	is_private?: boolean | null;
	/** Creation date / hour */
	created?: string | null;
	/** Last update date / hour */
	updated?: string | null;
	/** Main object related to the email (limit to 1). */
	related?: Array<{
		id?: number | null;
		type?: string | null;
	}> | null;
	/** Company linked to email */
	company_id?: number | null;
	/** Individual linked to email */
	individual_id?: number | null;
	/** Contact linked to email */
	contact_id?: number | null;
	/** Email thread identifier */
	thread_id?: (string | number) | null;
};

export type SellsyEmailSettings = {
	/** The email signature object */
	signature?: {
		/** Email signature mode */
		mode?: string | null;
		/** HTML manual signature content */
		html_content?: string | null;
		/** Parsed HTML manual signature content. "contact" tags will not be replaced */
		computed?: string | null;
	} | null;
	/** The email connection object */
	connection?: {
		/** Email connection */
		email?: string | null;
		/** Email type */
		type?: string | null;
		/** Email status */
		status?: string | null;
		/** Return true if emails are send by corporation */
		emails_sent_from_corp?: boolean | null;
		/** Return true if email onboarding finished */
		onboarding_setup?: boolean | null;
	} | null;
	/** Return true if emails are in private mode */
	private_mode?: boolean | null;
	/** Return true if the sender is added to the email as a recipient by default */
	add_sender_to_email?: boolean | null;
	/** Return true if the document is automatically attached to the email */
	automatically_attach_document?: boolean | null;
	/** List of email addresses automatically added as CC recipients */
	cc_emails?: Array<string> | null;
};

export type SellsyEmailTemplateItemOutput = {
	/** Template id */
	id?: number | null;
	/** Template name */
	name?: string | null;
	/** Template subject */
	subject?: string | null;
	/** Template message */
	message?: string | null;
	/** Attachment objects */
	attachments?: Array<SellsyEstimateOneEmbedFragment140> | null;
	/** Template used in automation */
	is_used_in_automation?: boolean | null;
	/** AI tags description - `id` and `title` should refer to those provided in `message` */
	related_ai?: Array<{
		id?: string | null;
		title?: string | null;
		prompt?: string | null;
	}> | null;
};

/** List of email templates */
export type SellsyEmailTemplateListItemOutput = Array<{
	/** Template id */
	id?: number | null;
	/** Template name */
	name?: string | null;
	/** Are there document tags */
	hasDocumentTags?: boolean | null;
	/** Are there contact tags */
	hasContactTags?: boolean | null;
	/** Are there company tags */
	hasCompanyTags?: boolean | null;
	/** Are there staff tags */
	hasStaffTags?: boolean | null;
	/** Are there opportunity tags */
	hasOppTags?: boolean | null;
	/** Are there third company tags */
	hasThirdCompanyTags?: boolean | null;
	/** Are there proposal tags */
	hasProposalTags?: boolean | null;
	/** Are there AI */
	hasAi?: boolean | null;
	/** Are there custom fields tags */
	hasCustomFields?: boolean | null;
}>;

export type SellsyEmailTemplateOutput = {
	/** Subject of template */
	subject?: string | null;
	/** Content of template */
	content?: string | null;
	attachments?: SellsyEstimateOneEmbedFragment140 | null;
	/** Content to call AI */
	related_ai?: Array<{
		id?: string | null;
		title?: string | null;
		prompt?: string | null;
	}> | null;
};

export type SellsyEmailValidationItem = {
	/** Indicates if this is a valid domain */
	valid?: boolean | null;
	/** Domain for which the DNS information is retrieved */
	domain?: string | null;
	/** DNS records */
	validation_results?: {
		mail_cname?: {
			/** If the check passed or not */
			valid?: boolean | null;
			/** The error message */
			reason?: string | null;
		} | null;
		dkim1?: SellsyEmailValidationItemFragment188 | null;
		dkim2?: SellsyEmailValidationItemFragment188 | null;
		spf?: SellsyEmailValidationItemFragment188 | null;
	} | null;
};

export type SellsyEmailValidationItemFragment188 = {
	/** If the check passed or not */
	valid?: boolean | null;
	/** The error message */
	reason?: string | null;
} | null;

export type SellsyEstimateAggregations = {
	/** Total amount of document by status, require `currency` filter */
	amount_sum_by_status?: Record<string, SellsyJsonValue> | null;
	/** Number of document by status */
	count_by_status?: Record<string, SellsyJsonValue> | null;
};

export type SellsyEstimateCollection = {
	pagination?: SellsyAccountDocumentCollectionFragment110 | null;
	data?: Array<
		SellsyEstimateOneFragment133 & {
			_embed?:
				| (SellsySaleEmbedFragment5 &
						SellsySaleEmbedFragment135 & {
							company?: SellsySaleEmbedFragment1 | null;
							individual?: SellsySaleEmbedFragment67 | null;
							contact?: SellsyContactItemFragment11 | null;
							opportunities?: Array<SellsySaleEmbedFragment111> | null;
							invoicing_address?: SellsySaleEmbedFragment7 | null;
							delivery_address?: SellsySaleEmbedFragment7 | null;
							issuer_address?: SellsySaleEmbedFragment7 | null;
							currency?: SellsySaleEmbedFragment75 | null;
							acl?: {
								/** Document can be updated */
								can_be_updated?: boolean | null;
								/** Document can be deleted */
								can_be_deleted?: boolean | null;
							} | null;
							payment_method_ids?: SellsySaleEmbedFragment107 | null;
							fiscal_year?: SellsySaleEmbedFragment136 | null;
							settings?: SellsySaleEmbedFragment108 | null;
							/** Smart-tags linked */
							smart_tags?: SellsySaleEmbedFragment13 | null;
							rate_category?: SellsySaleEmbedFragment109 | null;
							/** Count of proposals */
							proposals?: number | null;
							/** Ids of the linked proposals, sorted by ascending id */
							proposals_ids?: Array<number> | null;
						} & SellsySaleEmbedFragment18)
				| null;
		}
	> | null;
};

export type SellsyEstimateCompute = {
	owner?: {
		type?: string | null;
		id?: number | null;
	} | null;
	rows?: Array<
		| {
				type?: string | null;
				/** Id of unit of measurement of quantity */
				unit_id?: number | null;
				/** Purchase amount */
				purchase_amount?: string | null;
				/** Unit amount without tax. */
				unit_amount?: string | null;
				/** Tax identifier */
				tax_id?: number | null;
				/** Quantity */
				quantity?: string | null;
				/** Row reference */
				reference?: string | null;
				/** Row description */
				description?: string | null;
				/** Discount applied on the row */
				discount?: {
					/** Type of the discount. Express her in percentage or with an amount */
					type?: string | null;
					value?: string | null;
					/** Total of all discount for this row */
					total?: string | null;
				} | null;
				/** Tax rate */
				tax_rate?: string | null;
				/** Tax amount */
				tax_amount?: string | null;
				/** Tax label */
				tax_label?: string | null;
				/** total amount of row tax included */
				amount_tax_inc?: string | null;
				/** total amount of row without tax */
				amount_tax_exc?: string | null;
				/** Accouting code id of row */
				accounting_code_id?: number | null;
				/** Analytic code of row */
				analytic_code?: string | null;
		  }
		| {
				type?: string | null;
				/** Related shipping or packaging */
				related?: {
					/** item identifier */
					id?: number | null;
					/** Type of item */
					type?: string | null;
				} | null;
				/** Unit amount without tax. */
				unit_amount?: string | null;
				/** Tax identifier */
				tax_id?: number | null;
				/** Quantity */
				quantity?: string | null;
				/** Row reference */
				reference?: string | null;
				/** Row description */
				description?: string | null;
				/** Discount applied on the row */
				discount?: {
					/** Type of the discount. Express her in percentage or with an amount */
					type?: string | null;
					value?: string | null;
					/** Total of all discount for this row */
					total?: string | null;
				} | null;
				/** Accouting code id of row */
				accounting_code_id?: number | null;
				/** Analytic code of row */
				analytic_code?: string | null;
				/** Tax rate */
				tax_rate?: string | null;
				/** Tax amount */
				tax_amount?: string | null;
				/** Tax label */
				tax_label?: string | null;
				/** total amount of row tax included */
				amount_tax_inc?: string | null;
				/** total amount of row without tax */
				amount_tax_exc?: string | null;
		  }
		| {
				type?: string | null;
				/** Related product or service */
				related?: {
					/** item identifier */
					id?: number | null;
					/** Type of item */
					type?: string | null;
				} | null;
				/** Unit amount */
				unit_amount?: string | null;
				/** Eco tax applied on the row */
				eco_tax?: {
					type?: string | null;
					value?: string | null;
				} | null;
				/** Purchase amount */
				purchase_amount?: string | null;
				/** Id of unit of measurement of quantity */
				unit_id?: number | null;
				/** Warehouse identifier */
				warehouse_id?: number | null;
				/** Bar code id */
				sku_id?: number | null;
				/** Tax identifier */
				tax_id?: number | null;
				/** Quantity */
				quantity?: string | null;
				/** Row reference */
				reference?: string | null;
				/** Row description */
				description?: string | null;
				/** Discount applied on the row */
				discount?: {
					type?: string | null;
					value?: string | null;
					/** Total of all discount for this row */
					total?: string | null;
				} | null;
				/** Tax rate */
				tax_rate?: string | null;
				/** Tax amount */
				tax_amount?: string | null;
				/** Tax label */
				tax_label?: string | null;
				/** total amount of row tax included */
				amount_tax_inc?: string | null;
				/** total amount of row without tax */
				amount_tax_exc?: string | null;
				/** Accouting code id of row */
				accounting_code_id?: number | null;
				/** Analytic code of row */
				analytic_code?: string | null;
		  }
		| {
				type?: string | null;
				text?: string | null;
		  }
		| {
				type?: string | null;
				/** Amount of the sub-total */
				amount?: string | null;
		  }
		| {
				type?: string | null;
		  }
	> | null;
	/** Date of the estimate */
	date?: string | null;
	/** Objects linked to the estimate : - You must provide at least one company, individual or opportunity - For a company or an individual, only of type `client` or `prospect` - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as… */
	related?: Array<{
		type?: string | null;
		id?: number | null;
	}> | null;
	/** Contact of company linked to the estimate */
	contact_id?: number | null;
	/** Staff in charge of the estimate */
	assigned_staff_id?: number | null;
	/** Status of the estimate (draft if not provided at the creation) */
	status?: string | null;
	/** Estimate number */
	number?: string | null;
	/** Amounts of estimate with and without taxe */
	amounts?: {
		/** Total shipping amount */
		shipping?: string | null;
		/** Total packaging amount */
		packaging?: string | null;
		/** Total without tax and without global discount */
		total_raw_excl_tax?: string | null;
		/** Total without tax and after discount applied */
		total_after_discount_excl_tax?: string | null;
		/** Total net without tax */
		total_excl_tax?: string | null;
		/** Total amount with taxes */
		total?: string | null;
	} | null;
	/** Currency code of estimate */
	currency?: string | null;
	/** Subject of estimate */
	subject?: string | null;
	/** Public link of estimate */
	public_link?: string | null;
	/** Public link is enabled */
	public_link_enabled?: boolean | null;
	/** payments methods allowed on the estimate */
	payment_method_ids?: Array<number> | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	/** Link to the pdf of estimate. /!\ Link is regenerate after an update of estimate */
	pdf_link?: string | null;
	/** Expiry date of the estimate */
	expiry_date?: string | null;
	/** List of taxes used on the estimate */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the document */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Total weight of product to ship */
	shipping_weight?: {
		/** Unit of the weight */
		unit?: string | null;
		/** weight */
		value?: string | null;
	} | null;
};

export type SellsyEstimateComputeFragment106 =
	| {
			type?: string | null;
			/** Id of unit of measurement of quantity */
			unit_id?: number | null;
			/** Purchase amount */
			purchase_amount?: string | null;
			/** Unit amount without tax. */
			unit_amount?: string | null;
			/** Tax identifier */
			tax_id?: number | null;
			/** Quantity */
			quantity?: string | null;
			/** Row reference */
			reference?: string | null;
			/** Row description */
			description?: string | null;
			/** Discount applied on the row */
			discount?: {
				/** Type of the discount. Express her in percentage or with an amount */
				type?: string | null;
				value?: string | null;
				/** Total of all discount for this row */
				total?: string | null;
			} | null;
			/** Tax rate */
			tax_rate?: string | null;
			/** Tax amount */
			tax_amount?: string | null;
			/** Tax label */
			tax_label?: string | null;
			/** total amount of row tax included */
			amount_tax_inc?: string | null;
			/** total amount of row without tax */
			amount_tax_exc?: string | null;
			/** Accouting code id of row */
			accounting_code_id?: number | null;
			/** Analytic code of row */
			analytic_code?: string | null;
	  }
	| {
			type?: string | null;
			/** Related shipping or packaging */
			related?: {
				/** item identifier */
				id?: number | null;
				/** Type of item */
				type?: string | null;
			} | null;
			/** Unit amount without tax. */
			unit_amount?: string | null;
			/** Tax identifier */
			tax_id?: number | null;
			/** Quantity */
			quantity?: string | null;
			/** Row reference */
			reference?: string | null;
			/** Row description */
			description?: string | null;
			/** Discount applied on the row */
			discount?: {
				/** Type of the discount. Express her in percentage or with an amount */
				type?: string | null;
				value?: string | null;
				/** Total of all discount for this row */
				total?: string | null;
			} | null;
			/** Accouting code id of row */
			accounting_code_id?: number | null;
			/** Analytic code of row */
			analytic_code?: string | null;
			/** Tax rate */
			tax_rate?: string | null;
			/** Tax amount */
			tax_amount?: string | null;
			/** Tax label */
			tax_label?: string | null;
			/** total amount of row tax included */
			amount_tax_inc?: string | null;
			/** total amount of row without tax */
			amount_tax_exc?: string | null;
	  }
	| {
			type?: string | null;
			/** Related product or service */
			related?: {
				/** item identifier */
				id?: number | null;
				/** Type of item */
				type?: string | null;
			} | null;
			/** Unit amount */
			unit_amount?: string | null;
			/** Eco tax applied on the row */
			eco_tax?: {
				type?: string | null;
				value?: string | null;
			} | null;
			/** Purchase amount */
			purchase_amount?: string | null;
			/** Id of unit of measurement of quantity */
			unit_id?: number | null;
			/** Warehouse identifier */
			warehouse_id?: number | null;
			/** Bar code id */
			sku_id?: number | null;
			/** Tax identifier */
			tax_id?: number | null;
			/** Quantity */
			quantity?: string | null;
			/** Row reference */
			reference?: string | null;
			/** Row description */
			description?: string | null;
			/** Discount applied on the row */
			discount?: {
				type?: string | null;
				value?: string | null;
				/** Total of all discount for this row */
				total?: string | null;
			} | null;
			/** Tax rate */
			tax_rate?: string | null;
			/** Tax amount */
			tax_amount?: string | null;
			/** Tax label */
			tax_label?: string | null;
			/** total amount of row tax included */
			amount_tax_inc?: string | null;
			/** total amount of row without tax */
			amount_tax_exc?: string | null;
			/** Accouting code id of row */
			accounting_code_id?: number | null;
			/** Analytic code of row */
			analytic_code?: string | null;
	  }
	| {
			type?: string | null;
			text?: string | null;
	  }
	| {
			type?: string | null;
			/** Amount of the sub-total */
			amount?: string | null;
	  }
	| {
			type?: string | null;
	  };

/** Total weight of product to ship */
export type SellsyEstimateComputeFragment123 = {
	/** Unit of the weight */
	unit?: string | null;
	/** weight */
	value?: string | null;
} | null;

export type SellsyEstimateCreateFragment137 =
	| SellsyInvoiceOneFragment92
	| SellsyInvoiceOneFragment93
	| SellsyInvoiceOneFragment94
	| SellsyInvoiceOneFragment95
	| SellsyInvoiceOneFragment96
	| SellsyInvoiceOneFragment97
	| SellsyInvoiceOneFragment98
	| SellsyInvoiceOneFragment99;

export type SellsyEstimateFragment124 = {
	/** Date of the estimate */
	date?: string | null;
	/** Objects linked to the estimate : - You must provide at least one company, individual or opportunity - For a company or an individual, only of type `client` or `prospect` - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as… */
	related?: Array<{
		type?: string | null;
		id?: number | null;
	}> | null;
	/** Contact of company linked to the estimate */
	contact_id?: number | null;
	/** Staff in charge of the estimate */
	assigned_staff_id?: number | null;
	/** Status of the estimate (draft if not provided at the creation) */
	status?: string | null;
	/** Estimate number */
	number?: string | null;
	/** Amounts of estimate with and without taxe */
	amounts?: {
		/** Total shipping amount */
		shipping?: string | null;
		/** Total packaging amount */
		packaging?: string | null;
		/** Total without tax and without global discount */
		total_raw_excl_tax?: string | null;
		/** Total without tax and after discount applied */
		total_after_discount_excl_tax?: string | null;
		/** Total net without tax */
		total_excl_tax?: string | null;
		/** Total amount with taxes */
		total?: string | null;
		/** Total of primes added on document */
		total_primes_incl_tax?: string | null;
	} | null;
	/** Currency code of estimate */
	currency?: string | null;
	/** Subject of estimate */
	subject?: string | null;
	/** Public link of estimate */
	public_link?: string | null;
	/** Public link is enabled */
	public_link_enabled?: boolean | null;
	/** payments methods allowed on the estimate */
	payment_method_ids?: Array<number> | null;
	decimal_number?: SellsyCreateModelFragment101 | null;
	number_format?: SellsyCreateModelFragment102 | null;
	/** Link to the pdf of estimate. /!\ Link is regenerate after an update of estimate */
	pdf_link?: string | null;
	/** Expiry date of the estimate */
	expiry_date?: string | null;
	/** Acceptance of terms and conditions */
	payment_conditions_acceptance?: {
		/** Acceptance is required to pay or sign the document* */
		enabled?: boolean | null;
	} | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** Issuer address, by default take main account address. */
	issuer_address_id?: number | null;
	/** Notes of the estimate */
	note?: string | null;
	/** Date of the shipping */
	shipping_date?: string | null;
	/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
	company_reference?: string | null;
	/** Bank account ID */
	bank_account_id?: number | null;
	/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
	eco_tax_id?: number | null;
	use_ecotax?: SellsyCreateModelFragment100 | null;
	/** Check label ID */
	check_label_id?: number | null;
	/** Document layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** VAT Mode */
	vat_mode?: string | null;
	/** Deprecated field: a default mention is now applied, depending on the VAT mode of the invoice. */
	vat_mention?: string | null;
	/** Analytic code of document */
	analytic_code?: string | null;
	/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
	sale_type?: string | null;
	shipping_weight?: SellsyEstimateComputeFragment123 | null;
	/** Total volume of product to ship in m3 */
	shipping_volume?: string | null;
};

/** Global deposit configuration defined on the document */
export type SellsyEstimateFragment134 = {
	/** Deposit unit type */
	type?: string | null;
	/** Deposit value (percentage or amount, depending on type) */
	value?: string | null;
} | null;

export type SellsyEstimateMetadataFragment170 = {
	/** Custom language ID */
	id?: number | null;
	/** Custom language name */
	lang?: string | null;
	/** Custom language flag label */
	flag?: string | null;
};

export type SellsyEstimateMetadataFragment83 = {
	/** Item id */
	id?: number | null;
	/** Item type */
	type?: string | null;
	/** Item name */
	name?: string | null;
	/** Item reference */
	reference?: string | null;
	/** Item reference price <br/>>This field is deprecated, refer to `is_reference_price_taxes_free` to use either `reference_price_taxes_inc` or `reference_price_taxes_exc` instead */
	reference_price?: string | null;
	/** Item's reference price excluding taxes */
	reference_price_taxes_exc?: string | null;
	/** Item's purchase price excluding taxes */
	purchase_amount?: string | null;
	/** Item's reference price including taxes */
	reference_price_taxes_inc?: string | null;
	/** Item is reference price has taxes free */
	is_reference_price_taxes_free?: boolean | null;
	/** Tax id */
	tax_id?: number | null;
	/** Unit id */
	unit_id?: number | null;
	/** Category id (only for product and service types) */
	category_id?: number | null;
	/** Item's price excluding taxes <br/>>This field is deprecated, base on `is_reference_price_taxes_free` to use either `reference_price_taxes_inc` or `reference_price_taxes_exc` instead */
	price_excl_tax?: string | null;
	/** Currency code */
	currency?: string | null;
	/** Standard quantity */
	standard_quantity?: string | null;
	/** Description of item */
	description?: string | null;
	/** To add the name of item in description */
	is_name_included_in_description?: boolean | null;
	/** Accounting code id */
	accounting_code_id?: number | null;
	/** Accounting purchase code id */
	accounting_purchase_code_id?: number | null;
	/** Accounting analytic code */
	accounting_analytic_code?: string | null;
	/** Status archived or not */
	is_archived?: boolean | null;
	/** Item declined or not */
	is_declined?: boolean | null;
	/** Item is e-invoicing compliant or not */
	is_einvoicing_compliant?: boolean | null;
	/** URL of the default image of the item, null when the item has no image */
	image?: string | null;
};

export type SellsyEstimateOne = SellsyEstimateFragment124 & {
	/** Document ID */
	id?: number | null;
	owner?: {
		type?: string | null;
		id?: number | null;
	} | null;
	/** Date of creation of document */
	created?: string | null;
	/** Global discount applied on the document */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	deposit?: SellsyEstimateFragment134 | null;
	/** ID of the estimate's fiscal year */
	fiscal_year_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** List of taxes used on the estimate */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Date of the shipping */
	shipping_date?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
} & {
	rows?: Array<SellsyEstimateCreateFragment137> | null;
};

/** Objects add to response. Use embed parameter */
export type SellsyEstimateOneEmbed = {
	_embed?:
		| (SellsySaleEmbedFragment5 &
				SellsySaleEmbedFragment135 & {
					/** Discount including taxes of document */
					discount_incl_taxes?: {
						/** identifier of discount */
						id?: number | null;
						/** Reference of discount */
						reference?: string | null;
						/** Name of discount */
						name?: string | null;
						/** Description visible on the document */
						description?: string | null;
						/** Unit id */
						unit_id?: number | null;
						/** Amount of unit */
						unit_amount?: string | null;
						/** Quantity of discounts */
						quantity?: number | null;
						/** Unit amount multiplied by quantity */
						total_amount?: string | null;
						/** <ul><li>If the accounting code is not empty, we use it.</li> <li>If the accounting code is empty AND if the account has activated dedicated accounting codes for discounts including VAT, we use it.</li> <li>Otherwise, we use the default accounting code for companies.</li></ul> */
						accounting_code_id?: number | null;
					} | null;
				} & {
					company?: SellsySaleEmbedFragment1 | null;
					individual?: SellsySaleEmbedFragment67 | null;
					contact?: SellsyContactItemFragment11 | null;
					opportunities?: Array<SellsySaleEmbedFragment111> | null;
					invoicing_address?: SellsyJsonValue | null;
					delivery_address?: SellsySaleEmbedFragment7 | null;
					currency?: SellsySaleEmbedFragment75 | null;
					acl?: {
						/** Document can be updated */
						can_be_updated?: boolean | null;
						/** Document can be deleted */
						can_be_deleted?: boolean | null;
					} | null;
					payment_method_ids?: SellsySaleEmbedFragment107 | null;
					fiscal_year?: SellsySaleEmbedFragment136 | null;
					settings?: SellsySaleEmbedFragment108 | null;
					/** Smart-tags linked */
					smart_tags?: SellsySaleEmbedFragment13 | null;
					/** File schema */
					file?: {
						/** File ID */
						id?: number | null;
						/** File type */
						type?: string | null;
						/** File name */
						name?: string | null;
						/** Creation date of file */
						created?: string | null;
						/** File size in octet */
						size?: number | null;
						extension?: SellsyEmailAttachmentOutputFragment141 | null;
						/** URL to file */
						public_link?: string | null;
						/** Objects linked to the file */
						related?: Array<{
							/** Object type */
							type?: string | null;
							/** Object ID */
							id?: number | null;
						}> | null;
						/** Current file location. The first element is the direct parent of the file */
						breadcrumbs?: Array<SellsyFileOutputFragment88> | null;
					} | null;
					rate_category?: SellsySaleEmbedFragment109 | null;
					/** Count of proposals */
					proposals?: number | null;
					/** Ids of the linked proposals, sorted by ascending id */
					proposals_ids?: Array<number> | null;
				} & SellsySaleEmbedFragment18)
		| null;
};

export type SellsyEstimateOneEmbedFragment138 = {
	/** Discount including taxes of document */
	discount_incl_taxes?: {
		/** identifier of discount */
		id?: number | null;
		/** Reference of discount */
		reference?: string | null;
		/** Name of discount */
		name?: string | null;
		/** Description visible on the document */
		description?: string | null;
		/** Unit id */
		unit_id?: number | null;
		/** Amount of unit */
		unit_amount?: string | null;
		/** Quantity of discounts */
		quantity?: number | null;
		/** Unit amount multiplied by quantity */
		total_amount?: string | null;
		/** <ul><li>If the accounting code is not empty, we use it.</li> <li>If the accounting code is empty AND if the account has activated dedicated accounting codes for discounts including VAT, we use it.</li> <li>Otherwise, we use the default accounting code for companies.</li></ul> */
		accounting_code_id?: number | null;
	} | null;
};

/** File schema */
export type SellsyEstimateOneEmbedFragment140 = {
	/** File ID */
	id?: number | null;
	/** File type */
	type?: string | null;
	/** File name */
	name?: string | null;
	/** Creation date of file */
	created?: string | null;
	/** File size in octet */
	size?: number | null;
	extension?: SellsyEmailAttachmentOutputFragment141 | null;
	/** URL to file */
	public_link?: string | null;
	/** Objects linked to the file */
	related?: Array<{
		/** Object type */
		type?: string | null;
		/** Object ID */
		id?: number | null;
	}> | null;
	/** Current file location. The first element is the direct parent of the file */
	breadcrumbs?: Array<SellsyFileOutputFragment88> | null;
};

export type SellsyEstimateOneFragment133 = SellsyEstimateFragment124 & {
	/** Document ID */
	id?: number | null;
	owner?: {
		type?: string | null;
		id?: number | null;
	} | null;
	/** Date of creation of document */
	created?: string | null;
	/** Global discount applied on the document */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	deposit?: SellsyEstimateFragment134 | null;
	/** ID of the estimate's fiscal year */
	fiscal_year_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** List of taxes used on the estimate */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Date of the shipping */
	shipping_date?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
};

/** Favourite filters for entity */
export type SellsyFavouriteFilters = Array<{
	/** Favourite filters name */
	type?: string | null;
	/** Favourite filters id */
	id?: number | null;
}>;

/** File schema */
export type SellsyFileOutput = {
	/** File ID */
	id?: number | null;
	/** File type */
	type?: string | null;
	/** File name */
	name?: string | null;
	/** Creation date of file */
	created?: string | null;
	/** File size in octet */
	size?: number | null;
	extension?: SellsyEmailAttachmentOutputFragment141 | null;
	/** URL to file */
	public_link?: string | null;
	/** Objects linked to the file */
	related?: Array<{
		/** Object type */
		type?: string | null;
		/** Object ID */
		id?: number | null;
	}> | null;
	/** Current file location. The first element is the direct parent of the file */
	breadcrumbs?: Array<{
		/** Parent type */
		type?: string | null;
		/** Parent ID */
		id?: number | null;
		/** Parent name */
		name?: string | null;
	}> | null;
};

export type SellsyFileOutputFragment88 = {
	/** Parent type */
	type?: string | null;
	/** Parent ID */
	id?: number | null;
	/** Parent name */
	name?: string | null;
};

export type SellsyFiscalYear = {
	/** Id of the fiscal year */
	id?: number | null;
	/** Name of the fiscal year. Naming follow the current scheme: N for the current fiscal year, N-1 for the last fiscal year, N-2, ... */
	name?: string | null;
	/** Start date of the fiscal year */
	start_at?: string | null;
	/** End date of the fiscal year */
	end_at?: string | null;
};

export type SellsyGroup = {
	/** Group id */
	id?: number | null;
	/** Group name */
	name?: string | null;
};

export type SellsyIndividual = {
	/** Unique ID */
	id?: number | null;
	type?: string | null;
	/** Individual contact lastname */
	last_name?: string | null;
	/** Individual contact firstname */
	first_name?: string | null;
	/** Civility of individual */
	civility?: string | null;
	/** Individual job title */
	position?: string | null;
	/** Individual email */
	email?: string | null;
	/** Individual website */
	website?: string | null;
	/** Phone number */
	phone_number?: string | null;
	/** Mobile number */
	mobile_number?: string | null;
	/** Fax number */
	fax_number?: string | null;
	/** Internal reference */
	reference?: string | null;
	/** Note on individual */
	note?: string | null;
	/** Auxiliary code */
	auxiliary_code?: string | null;
	social?: SellsyCompanyFragment3 | null;
	/** Rate category id */
	rate_category_id?: number | null;
	/** Main contact unique ID */
	main_contact_id?: number | null;
	/** Dunning contact unique ID */
	dunning_contact_id?: number | null;
	/** Invoicing contact unique ID */
	invoicing_contact_id?: number | null;
	/** Invoicing address unique ID */
	invoicing_address_id?: number | null;
	/** Delivery address unique ID */
	delivery_address_id?: number | null;
	/** Accounting code id */
	accounting_code_id?: number | null;
	/** Accouting purchase code id */
	accounting_purchase_code_id?: number | null;
	owner?: SellsyModelFragment4 | null;
	/** Datetime of creation */
	created?: string | null;
	/** Datetime of the last update of the individual */
	updated_at?: string | null;
	/** Status archived or not */
	is_archived?: boolean | null;
	/** list of campaign type subcribed */
	marketing_campaigns_subscriptions?: Array<string> | null;
	sync?: {
		/** Activate the mailchimp synchronization */
		mailchimp?: boolean | null;
		/** Activate the mailjet synchronization */
		mailjet?: boolean | null;
		/** Activate the simplemail synchronization */
		simplemail?: boolean | null;
	} | null;
};

export type SellsyInvoice = {
	/** Invoice ID */
	id?: number | null;
	/** Invoice number */
	number?: string | null;
	/** Status of the invoice */
	status?: string | null;
	/** Date of the invoice */
	date?: string | null;
	/** Due date of the invoice. */
	due_date?: string | null;
	/** Created date of invoice */
	created?: string | null;
	/** Subject of the invoice */
	subject?: string | null;
	/** Amounts of invoice, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
		/** Remaining amount to be paid */
		total_remaining_due_incl_tax?: string | null;
		/** Total of primes added on document */
		total_primes_incl_tax?: string | null;
	} | null;
	/** Currency code of the invoice */
	currency?: string | null;
	/** List of taxes used on the invoice */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the invoice */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Objects linked to the invoice : - You must provide at least one company, individual or opportunity - For a company or an individual, only `client` type - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as opportunities belong to… */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Public link of the invoice */
	public_link?: {
		/** Public link is enabled */
		enabled?: boolean | null;
		/** Url to public link */
		url?: string | null;
	} | null;
	/** Acceptance of terms and conditions */
	payment_conditions_acceptance?: {
		/** Acceptance is required to pay or sign the document */
		enabled?: boolean | null;
	} | null;
	owner?: (SellsyModelFragment4 & Record<string, SellsyJsonValue>) | null;
	/** ID of the invoice's fiscal year */
	fiscal_year_id?: number | null;
	/** Sellsy file ID */
	file_id?: number | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	use_ecotax?: SellsyCreateModelFragment100 | null;
	number_format?: SellsyCreateModelFragment102 | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Contact of company linked to the invoice */
	contact_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** Issuer address, by default take main account address. */
	issuer_address_id?: number | null;
	/** Parent object of the document */
	parent?: {
		/** Parent object id */
		id?: number | null;
		/** Parent object type */
		type?: string | null;
	} | null;
	/** Reference of the order */
	order_reference?: string | null;
	/** Invoice is deposit */
	is_deposit?: boolean | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Notes of the invoice */
	note?: string | null;
	/** Subscription id, if invoice is linked to one */
	subscription_id?: number | null;
	/** If the invoice is sent to accounting */
	is_sent_to_accounting?: boolean | null;
	_embed?:
		| (SellsySaleEmbedFragment5 & {
				related?: Array<
					| SellsySaleEmbedFragment1
					| SellsySaleEmbedFragment67
					| SellsyContactItemFragment11
				> | null;
				contact?: SellsyContactItemFragment11 | null;
				individual?: SellsySaleEmbedFragment67 | null;
				company?: SellsySaleEmbedFragment1 | null;
				opportunities?: Array<SellsySaleEmbedFragment111> | null;
		  } & SellsySaleEmbedFragment18 & {
					acl?: {
						/** Invoice can be updated */
						can_be_updated?: boolean | null;
						/** Invoice can be deleted */
						can_be_deleted?: boolean | null;
						/** Invoice can be validated */
						can_be_validated?: boolean | null;
					} | null;
					owner?: SellsyCrmActivityFragment114 | null;
					fiscal_year?: SellsySaleEmbedFragment136 | null;
					settings?: SellsySaleEmbedFragment108 | null;
					currency?: SellsyJsonValue | null;
					/** Smart-tags linked */
					smart_tags?: SellsySaleEmbedFragment13 | null;
					invoicing_address?: SellsySaleEmbedFragment7 | null;
					delivery_address?: SellsySaleEmbedFragment7 | null;
					issuer_address?: SellsySaleEmbedFragment7 | null;
					payment_method_ids?: SellsySaleEmbedFragment107 | null;
					rate_category?: SellsySaleEmbedFragment109 | null;
					/** Count of proposals */
					proposals?: number | null;
					/** Ids of the linked proposals, sorted by ascending id */
					proposals_ids?: Array<number> | null;
				} & {
					/** Deposits of document */
					deposits?: {
						/** Deposit ID */
						id?: number | null;
						type?: string | null;
						/** Deposit date */
						date?: string | null;
						/** Deposit number */
						number?: string | null;
						/** Deposit amount */
						amount?: string | null;
					} | null;
				} & Record<string, SellsyJsonValue>)
		| null;
	/** Date of the shipping */
	shipping_date?: string | null;
	/** Total volume of product to ship in m3 */
	shipping_volume?: string | null;
	shipping_weight?: SellsyEstimateComputeFragment123 | null;
	/** Company or individual reference displayed on the document. */
	company_reference?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
	/** layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** VAT Mode */
	vat_mode?: string | null;
	/** Deprecated field: a default mention is now applied, depending on the VAT mode of the invoice. */
	vat_mention?: string | null;
	/** Invoice is a progress invoice */
	is_progress_invoice?: boolean | null;
	/** Bank account ID */
	bank_account_id?: number | null;
	/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
	eco_tax_id?: number | null;
	/** payments methods allowed on the invoice */
	payment_method_ids?: Array<number> | null;
	/** Check label ID */
	check_label_id?: number | null;
	/** Analytic code of document */
	analytic_code?: string | null;
	/** Sale type of the document: product (goods), service, or mixed */
	sale_type?: string | null;
	/** E-invoicing routing address identifier for this document */
	einvoicing_electronic_address?: string | null;
	/** E-invoicing flow applied when the document was validated */
	einvoicing_flow?: string | null;
	/** Last known e-invoicing lifecycle status of the document */
	lifecycle_status?: {
		/** Lifecycle status code: an AFNOR XP Z12-012 code, or a Sellsy-internal value outside the AFNOR range: `900`, whose `label` reads `Non acheminée`, when the platform accepted the document but could not route it to the recipient; `1000`, whose `label` reads `Non déposée`, when the deposit failed on… */
		status?: number | null;
		/** Localized lifecycle status label */
		label?: string | null;
	} | null;
};

export type SellsyInvoiceCompute = {
	/** Status of the invoice */
	status?: string | null;
	/** date of the invoice */
	date?: string | null;
	/** Subject of the invoice */
	subject?: string | null;
	/** Amounts of invoice, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
	} | null;
	/** Currency code of the invoice */
	currency?: string | null;
	/** List of taxes used on the invoice */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Reference of the order */
	order_reference?: string | null;
	/** Global discount applied on the invoice */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Objects linked to the invoice : - You must provide at least one company, individual or opportunity - For a company or an individual, only `client` type - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as opportunities belong to… */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	owner?: (SellsyModelFragment4 & Record<string, SellsyJsonValue>) | null;
	/** payments methods allowed on the estimate */
	payment_method_ids?: Array<number> | null;
	rows?: Array<SellsyEstimateComputeFragment106> | null;
	shipping_weight?: SellsyEstimateComputeFragment123 | null;
};

export type SellsyInvoiceFragment158 = SellsySaleEmbedFragment5 & {
	related?: Array<
		| SellsySaleEmbedFragment1
		| SellsySaleEmbedFragment67
		| SellsyContactItemFragment11
	> | null;
	contact?: SellsyContactItemFragment11 | null;
	individual?: SellsySaleEmbedFragment67 | null;
	company?: SellsySaleEmbedFragment1 | null;
	opportunities?: Array<SellsySaleEmbedFragment111> | null;
} & SellsySaleEmbedFragment18 & {
		acl?: {
			/** Invoice can be updated */
			can_be_updated?: boolean | null;
			/** Invoice can be deleted */
			can_be_deleted?: boolean | null;
			/** Invoice can be validated */
			can_be_validated?: boolean | null;
		} | null;
		owner?: SellsyCrmActivityFragment114 | null;
		fiscal_year?: SellsySaleEmbedFragment136 | null;
		settings?: SellsySaleEmbedFragment108 | null;
		currency?: SellsyJsonValue | null;
		/** Smart-tags linked */
		smart_tags?: SellsySaleEmbedFragment13 | null;
		invoicing_address?: SellsySaleEmbedFragment7 | null;
		delivery_address?: SellsySaleEmbedFragment7 | null;
		issuer_address?: SellsySaleEmbedFragment7 | null;
		payment_method_ids?: SellsySaleEmbedFragment107 | null;
		rate_category?: SellsySaleEmbedFragment109 | null;
		/** Count of proposals */
		proposals?: number | null;
		/** Ids of the linked proposals, sorted by ascending id */
		proposals_ids?: Array<number> | null;
	} & {
		/** Deposits of document */
		deposits?: {
			/** Deposit ID */
			id?: number | null;
			type?: string | null;
			/** Deposit date */
			date?: string | null;
			/** Deposit number */
			number?: string | null;
			/** Deposit amount */
			amount?: string | null;
		} | null;
	};

export type SellsyInvoiceFragment161 = {
	related?: Array<
		| SellsySaleEmbedFragment1
		| SellsySaleEmbedFragment67
		| SellsyContactItemFragment11
	> | null;
	contact?: SellsyContactItemFragment11 | null;
	individual?: SellsySaleEmbedFragment67 | null;
	company?: SellsySaleEmbedFragment1 | null;
	opportunities?: Array<SellsySaleEmbedFragment111> | null;
};

export type SellsyInvoiceFragment162 = SellsyJsonValue;

export type SellsyInvoiceOne = {
	/** Invoice ID */
	id?: number | null;
	/** Invoice number */
	number?: string | null;
	/** Status of the invoice */
	status?: string | null;
	/** Date of the invoice */
	date?: string | null;
	/** Due date of the invoice. */
	due_date?: string | null;
	/** Created date of invoice */
	created?: string | null;
	/** Subject of the invoice */
	subject?: string | null;
	/** Amounts of invoice, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
		/** Remaining amount to be paid */
		total_remaining_due_incl_tax?: string | null;
		/** Total of primes added on document */
		total_primes_incl_tax?: string | null;
	} | null;
	/** Currency code of the invoice */
	currency?: string | null;
	/** List of taxes used on the invoice */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the invoice */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Objects linked to the invoice : - You must provide at least one company, individual or opportunity - For a company or an individual, only `client` type - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as opportunities belong to… */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Public link of the invoice */
	public_link?: {
		/** Public link is enabled */
		enabled?: boolean | null;
		/** Url to public link */
		url?: string | null;
	} | null;
	/** Acceptance of terms and conditions */
	payment_conditions_acceptance?: {
		/** Acceptance is required to pay or sign the document */
		enabled?: boolean | null;
	} | null;
	owner?: (SellsyModelFragment4 & Record<string, SellsyJsonValue>) | null;
	/** ID of the invoice's fiscal year */
	fiscal_year_id?: number | null;
	/** Sellsy file ID */
	file_id?: number | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	use_ecotax?: SellsyCreateModelFragment100 | null;
	number_format?: SellsyCreateModelFragment102 | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Contact of company linked to the invoice */
	contact_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** Issuer address, by default take main account address. */
	issuer_address_id?: number | null;
	/** Parent object of the document */
	parent?: {
		/** Parent object id */
		id?: number | null;
		/** Parent object type */
		type?: string | null;
	} | null;
	/** Reference of the order */
	order_reference?: string | null;
	/** Invoice is deposit */
	is_deposit?: boolean | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Notes of the invoice */
	note?: string | null;
	/** Subscription id, if invoice is linked to one */
	subscription_id?: number | null;
	/** If the invoice is sent to accounting */
	is_sent_to_accounting?: boolean | null;
	_embed?: (SellsyInvoiceFragment158 & Record<string, SellsyJsonValue>) | null;
	/** Date of the shipping */
	shipping_date?: string | null;
	/** Total volume of product to ship in m3 */
	shipping_volume?: string | null;
	shipping_weight?: SellsyEstimateComputeFragment123 | null;
	/** Company or individual reference displayed on the document. */
	company_reference?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
	/** layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** VAT Mode */
	vat_mode?: string | null;
	/** Deprecated field: a default mention is now applied, depending on the VAT mode of the invoice. */
	vat_mention?: string | null;
	/** Invoice is a progress invoice */
	is_progress_invoice?: boolean | null;
	/** Bank account ID */
	bank_account_id?: number | null;
	/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
	eco_tax_id?: number | null;
	/** payments methods allowed on the invoice */
	payment_method_ids?: Array<number> | null;
	/** Check label ID */
	check_label_id?: number | null;
	/** Analytic code of document */
	analytic_code?: string | null;
	/** Sale type of the document: product (goods), service, or mixed */
	sale_type?: string | null;
	/** E-invoicing routing address identifier for this document */
	einvoicing_electronic_address?: string | null;
	/** E-invoicing flow applied when the document was validated */
	einvoicing_flow?: string | null;
	/** Last known e-invoicing lifecycle status of the document */
	lifecycle_status?: {
		/** Lifecycle status code: an AFNOR XP Z12-012 code, or a Sellsy-internal value outside the AFNOR range: `900`, whose `label` reads `Non acheminée`, when the platform accepted the document but could not route it to the recipient; `1000`, whose `label` reads `Non déposée`, when the deposit failed on… */
		status?: number | null;
		/** Localized lifecycle status label */
		label?: string | null;
	} | null;
} & {
	rows?: Array<
		| {
				/** Row Identifier */
				id?: number | null;
				type?: string | null;
				/** Id of unit of measurement of quantity */
				unit_id?: number | null;
				/** Purchase amount */
				purchase_amount?: string | null;
				/** Unit amount without tax. */
				unit_amount?: string | null;
				/** Tax identifier */
				tax_id?: number | null;
				/** Quantity */
				quantity?: string | null;
				/** Row reference */
				reference?: string | null;
				/** Row description */
				description?: string | null;
				/** Discount applied on the row */
				discount?: {
					/** Type of the discount. Express her in percentage or with an amount */
					type?: string | null;
					value?: string | null;
					/** Total of all discount for this row */
					total?: string | null;
				} | null;
				/** Tax rate */
				tax_rate?: string | null;
				/** Tax amount */
				tax_amount?: string | null;
				/** Tax label */
				tax_label?: string | null;
				/** Total amount of row tax included */
				amount_tax_inc?: string | null;
				/** Total amount of row without tax */
				amount_tax_exc?: string | null;
				/** Accounting code id of row */
				accounting_code_id?: number | null;
				/** Analytic code of row */
				analytic_code?: string | null;
				/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
				is_optional?: boolean | null;
		  }
		| {
				/** Row Identifier */
				id?: number | null;
				type?: string | null;
				/** Related shipping or packaging */
				related?: {
					/** item identifier */
					id?: number | null;
					/** Type of item */
					type?: string | null;
				} | null;
				/** Unit amount without tax. */
				unit_amount?: string | null;
				/** Tax identifier */
				tax_id?: number | null;
				/** Quantity */
				quantity?: string | null;
				/** Row reference - get name of shipping/packaging */
				reference?: string | null;
				/** No row description for this type */
				description?: string | null;
				/** Discount applied on the row */
				discount?: {
					/** Type of the discount. Express her in percentage or with an amount */
					type?: string | null;
					value?: string | null;
					/** Total of all discount for this row */
					total?: string | null;
				} | null;
				/** Accouting code id of row */
				accounting_code_id?: number | null;
				/** Analytic code of row */
				analytic_code?: string | null;
				/** Tax rate */
				tax_rate?: string | null;
				/** Tax amount */
				tax_amount?: string | null;
				/** Tax label */
				tax_label?: string | null;
				/** total amount of row tax included */
				amount_tax_inc?: string | null;
				/** total amount of row without tax */
				amount_tax_exc?: string | null;
				/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
				is_optional?: boolean | null;
		  }
		| {
				/** Row Identifier */
				id?: number | null;
				type?: string | null;
				/** Related product or service */
				related?: {
					/** item identifier */
					id?: number | null;
					/** Type of item */
					type?: string | null;
					/** declination identifier */
					declination_id?: number | null;
				} | null;
				/** Unit amount */
				unit_amount?: string | null;
				/** Eco tax applied on the row */
				eco_tax?: {
					type?: string | null;
					value?: string | null;
				} | null;
				/** Purchase amount */
				purchase_amount?: string | null;
				/** Also update the purchase amount of the related item in the catalog with the purchase amount of the row. On a declination row, the purchase amount of the declination is updated. Requires the right to edit this item, or this declination. */
				update_item_purchase_amount?: boolean | null;
				/** Id of unit of measurement of quantity */
				unit_id?: number | null;
				/** Warehouse identifier */
				warehouse_id?: number | null;
				/** Bar code id */
				sku_id?: number | null;
				/** Tax identifier */
				tax_id?: number | null;
				/** Quantity */
				quantity?: string | null;
				/** Row reference */
				reference?: string | null;
				/** Row description */
				description?: string | null;
				/** Discount applied on the row */
				discount?: {
					type?: string | null;
					value?: string | null;
					/** Total of all discount for this row */
					total?: string | null;
				} | null;
				/** Tax rate */
				tax_rate?: string | null;
				/** Tax amount */
				tax_amount?: string | null;
				/** Tax label */
				tax_label?: string | null;
				/** total amount of row tax included */
				amount_tax_inc?: string | null;
				/** total amount of row without tax */
				amount_tax_exc?: string | null;
				/** Accouting code id of row */
				accounting_code_id?: number | null;
				/** Analytic code of row */
				analytic_code?: string | null;
				/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
				is_optional?: boolean | null;
		  }
		| {
				/** Row Identifier */
				id?: number | null;
				type?: string | null;
				text?: string | null;
		  }
		| {
				/** Row Identifier */
				id?: number | null;
				type?: string | null;
				/** Amount of the sub-total */
				amount?: string | null;
		  }
		| {
				/** Row Identifier */
				id?: number | null;
				type?: string | null;
		  }
	> | null;
	_embed?:
		| (SellsyInvoiceFragment158 & {
				/** Terms of payment of document */
				payment_terms?:
					| (SellsySaleEmbedFragment202 & {
							/** List of deadlines computed with the payment terms settings */
							computed_instalment_plan?: Array<{
								/** due date */
								date?: string | null;
								/** Total amount */
								amount?: string | null;
								/** Remaining due amount */
								due_amount?: string | null;
								/** Status of deadline */
								status?: string | null;
								/** Is the deadline late? */
								late?: boolean | null;
								/** Additional information depending on the payment term */
								description?: string | null;
							}> | null;
					  })
					| null;
		  } & SellsyEstimateOneEmbedFragment138 & {
					automatic_dunning?: {
						/** Automatic dunning is enabled on document */
						is_enabled?: boolean | null;
						/** Automatic dunning configuration is valid for document */
						is_valid?: boolean | null;
						/** List of the last 10 dunning notices sent on this invoice */
						sent?: Array<{
							reminder_name?: string | null;
							/** Dunning email date of sent */
							sent_at?: string | null;
							sender?: {
								/** Sender's type */
								type?: string | null;
								/** Sender's id */
								id?: number | null;
								/** Sender's email */
								email?: string | null;
							} | null;
							recipient?: {
								/** Recipient's type */
								type?: string | null;
								/** Recipient's id */
								id?: number | null;
								/** Recipient's email */
								email?: string | null;
							} | null;
							/** Related payment deadline id */
							deadline_id?: number | null;
						}> | null;
						/** List of the next 10 dunning notices to come on this invoice */
						upcoming?: Array<{
							reminder_name?: string | null;
							/** Dunning email estimated date of sent */
							due_at?: string | null;
							sender?: {
								/** Sender's type */
								type?: string | null;
								/** Sender's id */
								id?: number | null;
								/** Sender's email */
								email?: string | null;
							} | null;
							recipient?: {
								/** Recipient's type */
								type?: string | null;
								/** Recipient's id */
								id?: number | null;
								/** Recipient's email */
								email?: string | null;
							} | null;
							/** Related payment deadline id */
							deadline_id?: number | null;
						}> | null;
					} | null;
					settings?: SellsySaleEmbedFragment108 | null;
					file?: SellsyEstimateOneEmbedFragment140 | null;
				})
		| null;
};

export type SellsyInvoiceOneFragment157 = {
	/** Invoice ID */
	id?: number | null;
	/** Invoice number */
	number?: string | null;
	/** Status of the invoice */
	status?: string | null;
	/** Date of the invoice */
	date?: string | null;
	/** Due date of the invoice. */
	due_date?: string | null;
	/** Created date of invoice */
	created?: string | null;
	/** Subject of the invoice */
	subject?: string | null;
	/** Amounts of invoice, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
		/** Remaining amount to be paid */
		total_remaining_due_incl_tax?: string | null;
		/** Total of primes added on document */
		total_primes_incl_tax?: string | null;
	} | null;
	/** Currency code of the invoice */
	currency?: string | null;
	/** List of taxes used on the invoice */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the invoice */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Objects linked to the invoice : - You must provide at least one company, individual or opportunity - For a company or an individual, only `client` type - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as opportunities belong to… */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Public link of the invoice */
	public_link?: {
		/** Public link is enabled */
		enabled?: boolean | null;
		/** Url to public link */
		url?: string | null;
	} | null;
	/** Acceptance of terms and conditions */
	payment_conditions_acceptance?: {
		/** Acceptance is required to pay or sign the document */
		enabled?: boolean | null;
	} | null;
	owner?: (SellsyModelFragment4 & Record<string, SellsyJsonValue>) | null;
	/** ID of the invoice's fiscal year */
	fiscal_year_id?: number | null;
	/** Sellsy file ID */
	file_id?: number | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	use_ecotax?: SellsyCreateModelFragment100 | null;
	number_format?: SellsyCreateModelFragment102 | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Contact of company linked to the invoice */
	contact_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** Issuer address, by default take main account address. */
	issuer_address_id?: number | null;
	/** Parent object of the document */
	parent?: {
		/** Parent object id */
		id?: number | null;
		/** Parent object type */
		type?: string | null;
	} | null;
	/** Reference of the order */
	order_reference?: string | null;
	/** Invoice is deposit */
	is_deposit?: boolean | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Notes of the invoice */
	note?: string | null;
	/** Subscription id, if invoice is linked to one */
	subscription_id?: number | null;
	/** If the invoice is sent to accounting */
	is_sent_to_accounting?: boolean | null;
	_embed?: (SellsyInvoiceFragment158 & Record<string, SellsyJsonValue>) | null;
	/** Date of the shipping */
	shipping_date?: string | null;
	/** Total volume of product to ship in m3 */
	shipping_volume?: string | null;
	shipping_weight?: SellsyEstimateComputeFragment123 | null;
	/** Company or individual reference displayed on the document. */
	company_reference?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
	/** layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** VAT Mode */
	vat_mode?: string | null;
	/** Deprecated field: a default mention is now applied, depending on the VAT mode of the invoice. */
	vat_mention?: string | null;
	/** Invoice is a progress invoice */
	is_progress_invoice?: boolean | null;
	/** Bank account ID */
	bank_account_id?: number | null;
	/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
	eco_tax_id?: number | null;
	/** payments methods allowed on the invoice */
	payment_method_ids?: Array<number> | null;
	/** Check label ID */
	check_label_id?: number | null;
	/** Analytic code of document */
	analytic_code?: string | null;
	/** Sale type of the document: product (goods), service, or mixed */
	sale_type?: string | null;
	/** E-invoicing routing address identifier for this document */
	einvoicing_electronic_address?: string | null;
	/** E-invoicing flow applied when the document was validated */
	einvoicing_flow?: string | null;
	/** Last known e-invoicing lifecycle status of the document */
	lifecycle_status?: {
		/** Lifecycle status code: an AFNOR XP Z12-012 code, or a Sellsy-internal value outside the AFNOR range: `900`, whose `label` reads `Non acheminée`, when the platform accepted the document but could not route it to the recipient; `1000`, whose `label` reads `Non déposée`, when the deposit failed on… */
		status?: number | null;
		/** Localized lifecycle status label */
		label?: string | null;
	} | null;
};

export type SellsyInvoiceOneFragment203 = {
	/** Terms of payment of document */
	payment_terms?:
		| (SellsySaleEmbedFragment202 & {
				/** List of deadlines computed with the payment terms settings */
				computed_instalment_plan?: Array<{
					/** due date */
					date?: string | null;
					/** Total amount */
					amount?: string | null;
					/** Remaining due amount */
					due_amount?: string | null;
					/** Status of deadline */
					status?: string | null;
					/** Is the deadline late? */
					late?: boolean | null;
					/** Additional information depending on the payment term */
					description?: string | null;
				}> | null;
		  })
		| null;
};

export type SellsyInvoiceOneFragment204 = {
	/** Automatic dunning is enabled on document */
	is_enabled?: boolean | null;
	/** Automatic dunning configuration is valid for document */
	is_valid?: boolean | null;
	/** List of the last 10 dunning notices sent on this invoice */
	sent?: Array<{
		reminder_name?: string | null;
		/** Dunning email date of sent */
		sent_at?: string | null;
		sender?: {
			/** Sender's type */
			type?: string | null;
			/** Sender's id */
			id?: number | null;
			/** Sender's email */
			email?: string | null;
		} | null;
		recipient?: {
			/** Recipient's type */
			type?: string | null;
			/** Recipient's id */
			id?: number | null;
			/** Recipient's email */
			email?: string | null;
		} | null;
		/** Related payment deadline id */
		deadline_id?: number | null;
	}> | null;
	/** List of the next 10 dunning notices to come on this invoice */
	upcoming?: Array<{
		reminder_name?: string | null;
		/** Dunning email estimated date of sent */
		due_at?: string | null;
		sender?: {
			/** Sender's type */
			type?: string | null;
			/** Sender's id */
			id?: number | null;
			/** Sender's email */
			email?: string | null;
		} | null;
		recipient?: {
			/** Recipient's type */
			type?: string | null;
			/** Recipient's id */
			id?: number | null;
			/** Recipient's email */
			email?: string | null;
		} | null;
		/** Related payment deadline id */
		deadline_id?: number | null;
	}> | null;
};

export type SellsyInvoiceOneFragment214 = {
	/** Row Identifier */
	id?: number | null;
	type?: string | null;
	/** Id of unit of measurement of quantity */
	unit_id?: number | null;
	/** Purchase amount */
	purchase_amount?: string | null;
	/** Unit amount without tax. */
	unit_amount?: string | null;
	/** Tax identifier */
	tax_id?: number | null;
	/** Quantity */
	quantity?: string | null;
	/** Row reference */
	reference?: string | null;
	/** Row description */
	description?: string | null;
	/** Discount applied on the row */
	discount?: {
		/** Type of the discount. Express her in percentage or with an amount */
		type?: string | null;
		value?: string | null;
		/** Total of all discount for this row */
		total?: string | null;
	} | null;
	/** Tax rate */
	tax_rate?: string | null;
	/** Tax amount */
	tax_amount?: string | null;
	/** Tax label */
	tax_label?: string | null;
	/** Total amount of row tax included */
	amount_tax_inc?: string | null;
	/** Total amount of row without tax */
	amount_tax_exc?: string | null;
	/** Accounting code id of row */
	accounting_code_id?: number | null;
	/** Analytic code of row */
	analytic_code?: string | null;
	/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
	is_optional?: boolean | null;
};

export type SellsyInvoiceOneFragment215 = SellsyInvoiceFragment158 & {
	/** Terms of payment of document */
	payment_terms?:
		| (SellsySaleEmbedFragment202 & {
				/** List of deadlines computed with the payment terms settings */
				computed_instalment_plan?: Array<{
					/** due date */
					date?: string | null;
					/** Total amount */
					amount?: string | null;
					/** Remaining due amount */
					due_amount?: string | null;
					/** Status of deadline */
					status?: string | null;
					/** Is the deadline late? */
					late?: boolean | null;
					/** Additional information depending on the payment term */
					description?: string | null;
				}> | null;
		  })
		| null;
} & SellsyEstimateOneEmbedFragment138 & {
		automatic_dunning?: {
			/** Automatic dunning is enabled on document */
			is_enabled?: boolean | null;
			/** Automatic dunning configuration is valid for document */
			is_valid?: boolean | null;
			/** List of the last 10 dunning notices sent on this invoice */
			sent?: Array<{
				reminder_name?: string | null;
				/** Dunning email date of sent */
				sent_at?: string | null;
				sender?: {
					/** Sender's type */
					type?: string | null;
					/** Sender's id */
					id?: number | null;
					/** Sender's email */
					email?: string | null;
				} | null;
				recipient?: {
					/** Recipient's type */
					type?: string | null;
					/** Recipient's id */
					id?: number | null;
					/** Recipient's email */
					email?: string | null;
				} | null;
				/** Related payment deadline id */
				deadline_id?: number | null;
			}> | null;
			/** List of the next 10 dunning notices to come on this invoice */
			upcoming?: Array<{
				reminder_name?: string | null;
				/** Dunning email estimated date of sent */
				due_at?: string | null;
				sender?: {
					/** Sender's type */
					type?: string | null;
					/** Sender's id */
					id?: number | null;
					/** Sender's email */
					email?: string | null;
				} | null;
				recipient?: {
					/** Recipient's type */
					type?: string | null;
					/** Recipient's id */
					id?: number | null;
					/** Recipient's email */
					email?: string | null;
				} | null;
				/** Related payment deadline id */
				deadline_id?: number | null;
			}> | null;
		} | null;
		settings?: SellsySaleEmbedFragment108 | null;
		file?: SellsyEstimateOneEmbedFragment140 | null;
	};

export type SellsyInvoiceOneFragment92 = {
	/** Row Identifier */
	id?: number | null;
	type?: string | null;
	/** Id of unit of measurement of quantity */
	unit_id?: number | null;
	/** Purchase amount */
	purchase_amount?: string | null;
	/** Unit amount without tax. */
	unit_amount?: string | null;
	/** Tax identifier */
	tax_id?: number | null;
	/** Quantity */
	quantity?: string | null;
	/** Row reference */
	reference?: string | null;
	/** Row description */
	description?: string | null;
	/** Discount applied on the row */
	discount?: {
		/** Type of the discount. Express her in percentage or with an amount */
		type?: string | null;
		value?: string | null;
		/** Total of all discount for this row */
		total?: string | null;
	} | null;
	/** Tax rate */
	tax_rate?: string | null;
	/** Tax amount */
	tax_amount?: string | null;
	/** Tax label */
	tax_label?: string | null;
	/** Total amount of row tax included */
	amount_tax_inc?: string | null;
	/** Total amount of row without tax */
	amount_tax_exc?: string | null;
	/** Accounting code id of row */
	accounting_code_id?: number | null;
	/** Analytic code of row */
	analytic_code?: string | null;
	/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
	is_optional?: boolean | null;
};

/** By default take value of related item */
export type SellsyInvoiceOneFragment93 = {
	/** Row Identifier */
	id?: number | null;
	type?: string | null;
	/** Related shipping or packaging */
	related?: {
		/** item identifier */
		id?: number | null;
		/** Type of item */
		type?: string | null;
	} | null;
	/** Unit amount without tax. */
	unit_amount?: string | null;
	/** Tax identifier */
	tax_id?: number | null;
	/** Quantity */
	quantity?: string | null;
	/** Row reference - get name of shipping/packaging */
	reference?: string | null;
	/** No row description for this type */
	description?: string | null;
	/** Discount applied on the row */
	discount?: {
		/** Type of the discount. Express her in percentage or with an amount */
		type?: string | null;
		value?: string | null;
		/** Total of all discount for this row */
		total?: string | null;
	} | null;
	/** Accouting code id of row */
	accounting_code_id?: number | null;
	/** Analytic code of row */
	analytic_code?: string | null;
	/** Tax rate */
	tax_rate?: string | null;
	/** Tax amount */
	tax_amount?: string | null;
	/** Tax label */
	tax_label?: string | null;
	/** total amount of row tax included */
	amount_tax_inc?: string | null;
	/** total amount of row without tax */
	amount_tax_exc?: string | null;
	/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
	is_optional?: boolean | null;
};

/** By default take value of related item */
export type SellsyInvoiceOneFragment94 = {
	/** Row Identifier */
	id?: number | null;
	type?: string | null;
	/** Related product or service */
	related?: {
		/** item identifier */
		id?: number | null;
		/** Type of item */
		type?: string | null;
		/** declination identifier */
		declination_id?: number | null;
	} | null;
	/** Unit amount */
	unit_amount?: string | null;
	/** Eco tax applied on the row */
	eco_tax?: {
		type?: string | null;
		value?: string | null;
	} | null;
	/** Purchase amount */
	purchase_amount?: string | null;
	/** Also update the purchase amount of the related item in the catalog with the purchase amount of the row. On a declination row, the purchase amount of the declination is updated. Requires the right to edit this item, or this declination. */
	update_item_purchase_amount?: boolean | null;
	/** Id of unit of measurement of quantity */
	unit_id?: number | null;
	/** Warehouse identifier */
	warehouse_id?: number | null;
	/** Bar code id */
	sku_id?: number | null;
	/** Tax identifier */
	tax_id?: number | null;
	/** Quantity */
	quantity?: string | null;
	/** Row reference */
	reference?: string | null;
	/** Row description */
	description?: string | null;
	/** Discount applied on the row */
	discount?: {
		type?: string | null;
		value?: string | null;
		/** Total of all discount for this row */
		total?: string | null;
	} | null;
	/** Tax rate */
	tax_rate?: string | null;
	/** Tax amount */
	tax_amount?: string | null;
	/** Tax label */
	tax_label?: string | null;
	/** total amount of row tax included */
	amount_tax_inc?: string | null;
	/** total amount of row without tax */
	amount_tax_exc?: string | null;
	/** Accouting code id of row */
	accounting_code_id?: number | null;
	/** Analytic code of row */
	analytic_code?: string | null;
	/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
	is_optional?: boolean | null;
};

export type SellsyInvoiceOneFragment95 = {
	/** Row Identifier */
	id?: number | null;
	type?: string | null;
	text?: string | null;
};

export type SellsyInvoiceOneFragment96 = {
	/** Row Identifier */
	id?: number | null;
	type?: string | null;
	text?: string | null;
};

export type SellsyInvoiceOneFragment97 = {
	/** Row Identifier */
	id?: number | null;
	type?: string | null;
	/** Amount of the sub-total */
	amount?: string | null;
};

export type SellsyInvoiceOneFragment98 = {
	/** Row Identifier */
	id?: number | null;
	type?: string | null;
};

export type SellsyInvoiceOneFragment99 = {
	/** Row Identifier */
	id?: number | null;
	type?: string | null;
};

export type SellsyInvoiceOrProgressInvoiceOne =
	| SellsyInvoiceOne
	| (SellsyInvoiceOneFragment157 & {
			rows?: Array<
				| ({
						type?: string | null;
						/** Progress percentage, rounded to 2 decimal places */
						progress_percentage?: string | null;
						/** Parent document row id linked to this row */
						parent_row_id?: number | null;
				  } & SellsyInvoiceOneFragment92)
				| ({
						type?: string | null;
						/** Progress percentage, rounded to 2 decimal places */
						progress_percentage?: string | null;
						/** Parent document row id linked to this row */
						parent_row_id?: number | null;
				  } & SellsyInvoiceOneFragment93)
				| ({
						type?: string | null;
						/** Progress percentage, rounded to 2 decimal places */
						progress_percentage?: string | null;
						/** Parent document row id linked to this row */
						parent_row_id?: number | null;
				  } & SellsyInvoiceOneFragment94)
				| SellsyInvoiceOneFragment95
				| SellsyInvoiceOneFragment96
				| SellsyInvoiceOneFragment97
				| SellsyInvoiceOneFragment98
				| SellsyInvoiceOneFragment99
			> | null;
			/** The next available progress invoice number */
			next_progress_invoice_number?: number | null;
			_embed?:
				| (SellsyInvoiceFragment158 &
						SellsyInvoiceOneFragment203 &
						SellsyEstimateOneEmbedFragment138 & {
							automatic_dunning?: SellsyInvoiceOneFragment204 | null;
							settings?:
								| ({
										pdf_display?:
											| ({
													/** Show progress invoice summary */
													show_progress_invoice_summary?: boolean | null;
											  } & {
													/** Deprecated field: vat mention is now always shown on PDF */
													show_vat_mention?: boolean | null;
													/** Show bank account information */
													show_bank_account?: boolean | null;
													/** Show check label information */
													show_check_label?: boolean | null;
													/** Show contact name */
													show_contact_name?: boolean | null;
													/** Show siret */
													show_siret?: boolean | null;
													/** Show siren */
													show_siren?: boolean | null;
													/** Show vat number */
													show_vat_number?: boolean | null;
													/** Show company reference */
													show_company_reference?: boolean | null;
													/** Show payment methods */
													show_payment_methods?: boolean | null;
													/** Show payment terms */
													show_payment_terms?: boolean | null;
													/** Show payment deadlines */
													show_payment_deadlines?: boolean | null;
													/** Show company phone number */
													show_company_phone_number?: boolean | null;
													/** Show delivery address */
													show_delivery_address?: boolean | null;
													/** Show barcode values */
													show_barcode_values?: boolean | null;
													/** Show barcode image */
													show_barcode_images?: boolean | null;
													/** Show legal text dedicated to European VAT */
													show_vat_law_text?: boolean | null;
													/** Show legal text on late payment interests */
													show_late_penalty_warning_text?: boolean | null;
													/** Show the early payment discount mention */
													show_early_payment_discount_mention?: boolean | null;
													/** Show sale type column on documents */
													show_sale_type?: boolean | null;
													/** Show terms and conditions text page */
													show_terms_and_conditions_text?: boolean | null;
											  })
											| null;
								  } & SellsySaleEmbedFragment108)
								| null;
							file?: SellsyEstimateOneEmbedFragment140 | null;
						})
				| null;
	  });

export type SellsyInvoiceOrProgressInvoiceOneFragment205 =
	SellsyInvoiceOneFragment157 & {
		rows?: Array<
			| ({
					type?: string | null;
					/** Progress percentage, rounded to 2 decimal places */
					progress_percentage?: string | null;
					/** Parent document row id linked to this row */
					parent_row_id?: number | null;
			  } & SellsyInvoiceOneFragment92)
			| ({
					type?: string | null;
					/** Progress percentage, rounded to 2 decimal places */
					progress_percentage?: string | null;
					/** Parent document row id linked to this row */
					parent_row_id?: number | null;
			  } & SellsyInvoiceOneFragment93)
			| ({
					type?: string | null;
					/** Progress percentage, rounded to 2 decimal places */
					progress_percentage?: string | null;
					/** Parent document row id linked to this row */
					parent_row_id?: number | null;
			  } & SellsyInvoiceOneFragment94)
			| SellsyInvoiceOneFragment95
			| SellsyInvoiceOneFragment96
			| SellsyInvoiceOneFragment97
			| SellsyInvoiceOneFragment98
			| SellsyInvoiceOneFragment99
		> | null;
		/** The next available progress invoice number */
		next_progress_invoice_number?: number | null;
		_embed?:
			| (SellsyInvoiceFragment158 &
					SellsyInvoiceOneFragment203 &
					SellsyEstimateOneEmbedFragment138 & {
						automatic_dunning?: SellsyInvoiceOneFragment204 | null;
						settings?:
							| ({
									pdf_display?:
										| ({
												/** Show progress invoice summary */
												show_progress_invoice_summary?: boolean | null;
										  } & {
												/** Deprecated field: vat mention is now always shown on PDF */
												show_vat_mention?: boolean | null;
												/** Show bank account information */
												show_bank_account?: boolean | null;
												/** Show check label information */
												show_check_label?: boolean | null;
												/** Show contact name */
												show_contact_name?: boolean | null;
												/** Show siret */
												show_siret?: boolean | null;
												/** Show siren */
												show_siren?: boolean | null;
												/** Show vat number */
												show_vat_number?: boolean | null;
												/** Show company reference */
												show_company_reference?: boolean | null;
												/** Show payment methods */
												show_payment_methods?: boolean | null;
												/** Show payment terms */
												show_payment_terms?: boolean | null;
												/** Show payment deadlines */
												show_payment_deadlines?: boolean | null;
												/** Show company phone number */
												show_company_phone_number?: boolean | null;
												/** Show delivery address */
												show_delivery_address?: boolean | null;
												/** Show barcode values */
												show_barcode_values?: boolean | null;
												/** Show barcode image */
												show_barcode_images?: boolean | null;
												/** Show legal text dedicated to European VAT */
												show_vat_law_text?: boolean | null;
												/** Show legal text on late payment interests */
												show_late_penalty_warning_text?: boolean | null;
												/** Show the early payment discount mention */
												show_early_payment_discount_mention?: boolean | null;
												/** Show sale type column on documents */
												show_sale_type?: boolean | null;
												/** Show terms and conditions text page */
												show_terms_and_conditions_text?: boolean | null;
										  })
										| null;
							  } & SellsySaleEmbedFragment108)
							| null;
						file?: SellsyEstimateOneEmbedFragment140 | null;
					})
			| null;
	};

/** Invoice conformity state informations */
export type SellsyInvoicingConformityState = {
	/** Unique ID */
	id?: number | null;
	/** Invoice conformity state */
	active?: boolean | null;
	activated_by?: SellsyCrmActivityFragment114 | null;
	/** Activation date (ISO 8601) */
	activated_at?: string | null;
	/** PDF url */
	pdf?: string | null;
};

export type SellsyInvoicingPayment = {
	/** Payment id */
	id?: number | null;
	/** Payment identifier */
	number?: string | null;
	/** Payment date (ISO 8601) */
	paid_at?: string | null;
	/** Payment status */
	status?: string | null;
	/** Payment method id */
	payment_method_id?: number | null;
	/** Payment type */
	type?: string | null;
	amount?: {
		/** Amount */
		value?: string | null;
		/** Currency (ISO 4217) */
		currency?: string | null;
	} | null;
	/** Payment related entities */
	related?: Array<{
		/** Id of object */
		id?: number | null;
		/** Type of object */
		type?: string | null;
	}> | null;
};

/** Price of an item */
export type SellsyItemPrice = {
	/** Unique ID */
	rate_category_id?: number | null;
	/** Amount excluding taxes */
	amount_excl_tax?: string | null;
	/** Amount including taxes */
	amount_incl_tax?: string | null;
};

/** Unit amount exception granted to a company or an individual on an item */
export type SellsyItemPriceException = {
	/** Unique ID */
	id?: number | null;
	/** Item the exception applies to */
	item_id?: number | null;
	/** Declination the exception applies to, null when it applies to the item itself */
	declination_id?: number | null;
	/** Company or individual the exception is granted to */
	related?: {
		type?: string | null;
		id?: number | null;
	} | null;
	/** Exception unit amount, excluding taxes */
	amount?: string | null;
};

export type SellsyItemReadItem = {
	/** Item id */
	id?: number | null;
	/** Item type */
	type?: string | null;
	/** Item name */
	name?: string | null;
	/** Item reference */
	reference?: string | null;
	/** Item reference price <br/>>This field is deprecated, refer to `is_reference_price_taxes_free` to use either `reference_price_taxes_inc` or `reference_price_taxes_exc` instead */
	reference_price?: string | null;
	/** Item's reference price excluding taxes */
	reference_price_taxes_exc?: string | null;
	/** Item's purchase price excluding taxes */
	purchase_amount?: string | null;
	/** Item's reference price including taxes */
	reference_price_taxes_inc?: string | null;
	/** Item is reference price has taxes free */
	is_reference_price_taxes_free?: boolean | null;
	/** Tax id */
	tax_id?: number | null;
	/** Unit id */
	unit_id?: number | null;
	/** Category id (only for product and service types) */
	category_id?: number | null;
	/** Item's price excluding taxes <br/>>This field is deprecated, base on `is_reference_price_taxes_free` to use either `reference_price_taxes_inc` or `reference_price_taxes_exc` instead */
	price_excl_tax?: string | null;
	/** Currency code */
	currency?: string | null;
	/** Standard quantity */
	standard_quantity?: string | null;
	/** Description of item */
	description?: string | null;
	/** To add the name of item in description */
	is_name_included_in_description?: boolean | null;
	/** Accounting code id */
	accounting_code_id?: number | null;
	/** Accounting purchase code id */
	accounting_purchase_code_id?: number | null;
	/** Accounting analytic code */
	accounting_analytic_code?: string | null;
	/** Status archived or not */
	is_archived?: boolean | null;
	/** Item declined or not */
	is_declined?: boolean | null;
	/** Item is e-invoicing compliant or not */
	is_einvoicing_compliant?: boolean | null;
	/** URL of the default image of the item, null when the item has no image */
	image?: string | null;
};

/** Label */
export type SellsyLabel = {
	/** Label id */
	id?: number | null;
	/** Label title */
	name?: string | null;
	/** Color of label */
	color?: string | null;
	/** If label is active */
	is_active?: boolean | null;
	/** Label rank */
	rank?: number | null;
};

/** Label */
export type SellsyLabelBaseItemFragment117 = {
	/** Label id */
	id?: number | null;
	/** Label title */
	name?: string | null;
	/** Color of label */
	color?: string | null;
	/** If label is active */
	is_active?: boolean | null;
	/** Label rank */
	rank?: number | null;
};

export type SellsyLanguageCollection = {
	pagination?: SellsyAccountDocumentCollectionFragment110 | null;
	data?: Array<SellsyEstimateMetadataFragment170> | null;
};

export type SellsyLicenseRead = Array<{
	/** License identifier */
	id?: string | null;
	/** License code */
	code?: string | null;
	/** License enabled */
	enabled?: boolean | null;
}>;

export type SellsyListFilesOutput =
	| {
			/** Directory ID */
			id?: number | null;
			/** Directory type */
			type?: string | null;
			/** Directory name */
			name?: string | null;
			/** Directory description */
			description?: string | null;
			/** Creation date of directory */
			created?: string | null;
			/** Current directory location. The first element is the direct parent of the directory */
			breadcrumbs?: Array<SellsyFileOutputFragment88> | null;
	  }
	| SellsyEstimateOneEmbedFragment140;

export type SellsyListingExportItem = {
	/** Unique identifier for the export */
	id?: string | null;
	/** Export status */
	status?: string | null;
	/** Export progress in percentage */
	progress?: number | null;
	/** Name of the listing being exported */
	listing_name?: string | null;
	/** Custom name given to the export */
	custom_name?: string | null;
	/** Export start time */
	created_at?: string | null;
	/** Export start time */
	started_at?: string | null;
	/** Export end time (available only on failed & succeed status) */
	ended_at?: string | null;
	/** Total number of rows to export (might be not available at first, or null, while it's processing) */
	total_rows?: number | null;
	/** ID of the export owner */
	owner_id?: number | null;
	/** Whether an email notification will be sent when the export is complete */
	send_email?: boolean | null;
	/** Additional metadata used to build the export */
	metadata?: Record<string, SellsyJsonValue> | null;
	/** Download URL for the exported file. Also sent by email once the export completes. Available for 48 hours after completion */
	public_url?: string | null;
};

export type SellsyModel = {
	/** Identifier of model */
	id?: number | null;
	/** Name of model */
	number?: string | null;
	/** Created date of model */
	created?: string | null;
	/** Subject of model<br> > <i>the property can include custom tags, the list of available ones is available on response for endpoint `get./documents/models/tags`</i> */
	subject?: string | null;
	/** Amounts of invoice, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
	} | null;
	/** Currency code of the model */
	currency?: string | null;
	/** List of taxes used on the invoice */
	taxes?: Array<{
		id?: number | null;
		label?: string | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the invoice */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	/** Acceptance of terms and conditions */
	payment_conditions_acceptance?: {
		/** Acceptance is required to pay or sign the document */
		enabled?: boolean | null;
	} | null;
	owner?:
		| ({
				/** Unique ID */
				id?: number | null;
				/** Type of owner */
				type?: string | null;
		  } & Record<string, SellsyJsonValue>)
		| null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	use_ecotax?: SellsyCreateModelFragment100 | null;
	number_format?: SellsyCreateModelFragment102 | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Notes of the model */
	note?: string | null;
	/** Document layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** Model is e-invoicing compliant or not */
	is_einvoicing_compliant?: boolean | null;
};

export type SellsyModelFragment4 = {
	/** Unique ID */
	id?: number | null;
	/** Type of owner */
	type?: string | null;
};

export type SellsyModelOne = {
	/** Identifier of model */
	id?: number | null;
	/** Name of model */
	number?: string | null;
	/** Created date of model */
	created?: string | null;
	/** Subject of model<br> > <i>the property can include custom tags, the list of available ones is available on response for endpoint `get./documents/models/tags`</i> */
	subject?: string | null;
	/** Amounts of invoice, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
	} | null;
	/** Currency code of the model */
	currency?: string | null;
	/** List of taxes used on the invoice */
	taxes?: Array<{
		id?: number | null;
		label?: string | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the invoice */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	/** Acceptance of terms and conditions */
	payment_conditions_acceptance?: {
		/** Acceptance is required to pay or sign the document */
		enabled?: boolean | null;
	} | null;
	owner?: (SellsyModelFragment4 & Record<string, SellsyJsonValue>) | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	use_ecotax?: SellsyCreateModelFragment100 | null;
	number_format?: SellsyCreateModelFragment102 | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Notes of the model */
	note?: string | null;
	/** Document layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** Model is e-invoicing compliant or not */
	is_einvoicing_compliant?: boolean | null;
} & {
	rows?: Array<
		| ({
				/** Row description<br> > <i>the property can include custom tags, the list of available ones is available on response for endpoint `get./documents/models/tags`</i> */
				description?: string | null;
		  } & SellsyInvoiceOneFragment92)
		| SellsyInvoiceOneFragment93
		| ({
				/** Row description<br> > <i>the property can include custom tags, the list of available ones is available on response for endpoint `get./documents/models/tags`</i> */
				description?: string | null;
		  } & SellsyInvoiceOneFragment94)
		| ({
				/** Comment<br> > <i>the property can include custom tags, the list of available ones is available on response for endpoint `get./documents/models/tags`</i> */
				text?: string | null;
		  } & SellsyInvoiceOneFragment95)
		| SellsyInvoiceOneFragment96
		| SellsyInvoiceOneFragment97
		| SellsyInvoiceOneFragment98
		| SellsyInvoiceOneFragment99
	> | null;
	_embed?: {
		payment_method_ids?: SellsySaleEmbedFragment107 | null;
		settings?: SellsySaleEmbedFragment108 | null;
		rate_category?: SellsySaleEmbedFragment109 | null;
		/** Staffs and groups the object is shared with. Requires the `staffs.read` scope. */
		share?: {
			/** IDs of the staffs the object is shared with */
			staff_ids?: Array<number> | null;
			/** IDs of the groups the object is shared with */
			group_ids?: Array<number> | null;
		} | null;
	} | null;
};

export type SellsyModelOneFragment163 = {
	/** Identifier of model */
	id?: number | null;
	/** Name of model */
	number?: string | null;
	/** Created date of model */
	created?: string | null;
	/** Subject of model<br> > <i>the property can include custom tags, the list of available ones is available on response for endpoint `get./documents/models/tags`</i> */
	subject?: string | null;
	/** Amounts of invoice, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
	} | null;
	/** Currency code of the model */
	currency?: string | null;
	/** List of taxes used on the invoice */
	taxes?: Array<{
		id?: number | null;
		label?: string | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the invoice */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	/** Acceptance of terms and conditions */
	payment_conditions_acceptance?: {
		/** Acceptance is required to pay or sign the document */
		enabled?: boolean | null;
	} | null;
	owner?: (SellsyModelFragment4 & Record<string, SellsyJsonValue>) | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	use_ecotax?: SellsyCreateModelFragment100 | null;
	number_format?: SellsyCreateModelFragment102 | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Notes of the model */
	note?: string | null;
	/** Document layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** Model is e-invoicing compliant or not */
	is_einvoicing_compliant?: boolean | null;
};

/** Staffs and groups the object is shared with. Requires the `staffs.read` scope. */
export type SellsyModelOneFragment6 = {
	/** IDs of the staffs the object is shared with */
	staff_ids?: Array<number> | null;
	/** IDs of the groups the object is shared with */
	group_ids?: Array<number> | null;
};

export type SellsyNotification = {
	/** Unique ID */
	id?: number | null;
	/** Event name */
	event?: string | null;
	/** Event transport */
	transport?: string | null;
	recipient?: {
		/** Recipient id */
		id?: number | null;
		/** Recipient type */
		type?: string | null;
		/** Recipient first name */
		firstname?: string | null;
		/** Recipient last name */
		lastname?: string | null;
		/** Sender type */
		subtype?: string | null;
	} | null;
	related?: Array<{
		/** Related object id */
		id?: number | null;
		/** Related object type */
		type?: string | null;
		/** Related object name */
		name?: string | null;
	}> | null;
	sender?: {
		/** Sender id */
		id?: number | null;
		/** Sender type */
		type?: string | null;
		/** Sender first name */
		firstname?: string | null;
		/** Sender last name */
		lastname?: string | null;
		/** Sender type */
		subtype?: string | null;
		avatar?: {
			type?: string | null;
			/** initials or avatar url */
			value?: string | null;
			class?: number | null;
		} | null;
	} | null;
	/** Creation date of event */
	created?: string | null;
	/** Read date of event */
	read?: string | null;
	/** Event dispatch status */
	status?: string | null;
	/** Update date of event's status */
	status_updated?: string | null;
	/** Details of event */
	event_details?: Record<string, SellsyJsonValue> | null;
	targeted_staff?: {
		/** Targeted staff id */
		id?: number | null;
		/** Targeted staff first name */
		firstname?: string | null;
		/** Targeted staff last name */
		lastname?: string | null;
	} | null;
};

export type SellsyNotificationSettingsOutput = {
	/** array of notifications to subscribe, with enabled transports by notification */
	subscriptions?: Array<{
		/** notification name */
		name?: string | null;
		/** list of transports to enable for notification */
		transports?: Array<string> | null;
	}> | null;
	do_not_disturb?: {
		/** Do not disturb mode is enabled */
		enabled?: boolean | null;
	} | null;
};

/** Represents an OCR document */
export type SellsyOcr = {
	id?: number | null;
	/** ID of staff who created ocr document */
	staff_id?: number | null;
	/** File name of uploaded OCR document */
	file_name?: string | null;
	/** Type of linked object */
	linked_type?: string | null;
	/** Id of linked object */
	linked_id?: number | null;
	/** Creation date of OCR document (ISO 8601) */
	created_at?: string | null;
	/** Completion date of OCR process (ISO 8601) */
	completed_at?: string | null;
	/** state of OCR process */
	state?: string | null;
	/** Error code * `1` - Too many page error * `2` - Technical error * `3` - File error */
	error_code?: number | null;
	/** Source of the incoming document */
	source?: string | null;
	/** Supplier name */
	supplier?: string | null;
	/** Total amount excluding tax */
	total_excl_tax?: string | null;
	/** Currency code */
	currency?: string | null;
	/** Latest e-invoicing lifecycle event for the document, or null when none. */
	lifecycle?: {
		/** Lifecycle status code: an AFNOR XP Z12-012 code, or a Sellsy-internal value outside the AFNOR range - `200` : Déposée - `201` : Émise - `202` : Reçue - `203` : Mise à disposition - `204` : Prise en charge - `205` : Approuvée - `206` : Approuvée partiellement - `207` : En litige - `208` :… */
		status?: number | null;
		/** Lifecycle status label */
		label?: string | null;
	} | null;
};

export type SellsyOcrPurInvoiceMetas = {
	/** User can validate a purchase invoice */
	user_can_validate_pur_invoice?: boolean | null;
	/** User can create a payment */
	create_payment?: boolean | null;
	/** User can create a purchase invoice */
	create_pur_invoice?: boolean | null;
	/** User can create a purchase credit note */
	create_pur_credit_note?: boolean | null;
	/** User can create a fast purchase invoice */
	create_fast?: boolean | null;
	/** User can import a purchase invoice */
	import?: boolean | null;
};

export type SellsyOpportunitiesAggregations = {
	/** Potential amount of opportunities by status */
	amount_sum_by_status?: {
		/** Number and total amount of opportunities with status open */
		open?: {
			/** number of opportunities */
			number?: number | null;
			/** Total amount of opportunities */
			amount?: {
				/** Amount */
				value?: string | null;
				/** Currency code */
				currency?: string | null;
			} | null;
		} | null;
		/** Number and total amount of opportunities with status won */
		won?: {
			/** number of opportunities */
			number?: number | null;
			amount?: SellsyOpportunitiesAggregationsFragment156 | null;
		} | null;
		/** Number and total amount of opportunities with status lost */
		lost?: {
			/** number of opportunities */
			number?: number | null;
			amount?: SellsyOpportunitiesAggregationsFragment156 | null;
		} | null;
		/** Number and total amount of opportunities with status late */
		late?: {
			/** number of opportunities */
			number?: number | null;
			amount?: SellsyOpportunitiesAggregationsFragment156 | null;
		} | null;
		/** Number and total amount of opportunities with status cancelled */
		cancelled?: {
			/** number of opportunities */
			number?: number | null;
			amount?: SellsyOpportunitiesAggregationsFragment156 | null;
		} | null;
		/** Number and total amount of opportunities with status closed */
		closed?: {
			/** number of opportunities */
			number?: number | null;
			amount?: SellsyOpportunitiesAggregationsFragment156 | null;
		} | null;
	} | null;
	/** Potential amount of opportunities by status due this week */
	amount_sum_by_status_due_at_seven?: {
		/** Number and total amount of opportunities with status "open" */
		open?: {
			/** number of opportunities */
			number?: number | null;
			amount?: SellsyOpportunitiesAggregationsFragment156 | null;
		} | null;
		/** Number and total amount of opportunities with status "won" */
		won?: {
			/** number of opportunities */
			number?: number | null;
			amount?: SellsyOpportunitiesAggregationsFragment156 | null;
		} | null;
		/** Number and total amount of opportunities with status "lost" */
		lost?: {
			/** number of opportunities */
			number?: number | null;
			amount?: SellsyOpportunitiesAggregationsFragment156 | null;
		} | null;
		/** Number and total amount of opportunities with status "late" */
		late?: {
			/** number of opportunities */
			number?: number | null;
			amount?: SellsyOpportunitiesAggregationsFragment156 | null;
		} | null;
		/** Number and total amount of opportunities with status "cancelled" */
		cancelled?: {
			/** number of opportunities */
			number?: number | null;
			amount?: SellsyOpportunitiesAggregationsFragment156 | null;
		} | null;
		/** Number and total amount of opportunities with status "closed" */
		closed?: {
			/** number of opportunities */
			number?: number | null;
			amount?: SellsyOpportunitiesAggregationsFragment156 | null;
		} | null;
	} | null;
	/** number of opportunities by pipeline and step */
	number_by_pipeline_and_step?: Record<string, SellsyJsonValue> | null;
	/** Potential amount of opportunities */
	amount_sum?: {
		/** number of opportunities */
		number?: number | null;
		amount?: SellsyOpportunitiesAggregationsFragment156 | null;
	} | null;
};

/** Total amount of opportunities */
export type SellsyOpportunitiesAggregationsFragment156 = {
	/** Amount */
	value?: string | null;
	/** Currency code */
	currency?: string | null;
};

/** Opportunities Category */
export type SellsyOpportunitiesCategoryItem = {
	/** Opportunities category id */
	id?: number | null;
	/** Opportunities category label */
	label?: string | null;
	/** Opportunities category color */
	color?: string | null;
	/** Opportunities category icon */
	icon?: string | null;
	/** True if this opportunity category contains the default source */
	is_default?: boolean | null;
	_embed?: {
		/** Sources of the category */
		sources?: Array<{
			/** Internal Opportunity Source ID */
			id?: number | null;
			/** Opportunity Source name */
			name?: string | null;
			/** Is default source */
			is_default?: boolean | null;
			/** Is hidden source */
			is_hidden?: boolean | null;
			/** Source category */
			category_id?: number | null;
			/** Source rank */
			rank?: number | null;
		}> | null;
	} | null;
};

/** Describe opportunity object */
export type SellsyOpportunityItem = {
	/** Internal Opportunity ID */
	id?: number | null;
	/** External Opportunity ID */
	number?: string | null;
	/** Opportunity name */
	name?: string | null;
	/** Source of opportunity creation */
	source?: {
		id?: number | null;
		name?: string | null;
	} | null;
	/** Due date of the opportunity */
	due_date?: string | null;
	/** Creation date of the opportunity */
	created?: string | null;
	/** Date of last opportunity status update */
	updated_status?: string | null;
	/** Opportunity status */
	status?: string | null;
	/** Potential amount of the opportunity with the currency */
	amount?: {
		/** Amount */
		value?: string | null;
		/** Currency (ISO 4217) */
		currency?: string | null;
	} | null;
	/** Current pipeline */
	pipeline?: {
		id?: number | null;
		name?: string | null;
	} | null;
	/** Current step */
	step?: {
		id?: number | null;
		name?: string | null;
	} | null;
	/** Opportunity probability */
	probability?: number | null;
	/** Opportunity note */
	note?: string | null;
	/** Staff owning the opportunity */
	owner?: {
		id?: number | null;
		type?: string | null;
	} | null;
	/** Staff(s) ID assigned to the opportunity */
	assigned_staff_ids?: Array<number> | null;
	/** Contact(s) ID responsible for the opportunity */
	contact_ids?: Array<number> | null;
	/** Company linked to the opportunity */
	company_id?: number | null;
	/** Individual linked to the opportunity */
	individual_id?: number | null;
	/** Internal ID of the main opportunity document */
	main_doc_id?: number | null;
	related?: SellsyOpportunityUpdateFragment112 | null;
	/** Opportunity embed */
	_embed?:
		| (SellsySaleEmbedFragment5 & {
				/** Staff(s) assigned to the opportunity */
				assigned_staffs?: Array<SellsyCrmActivityFragment114> | null;
				/** Company object related to opportunity */
				company?: SellsySaleEmbedFragment1 | null;
				/** Contact(s) responsible for the opportunity */
				contacts?: Array<SellsyContactCreateItemFragment10> | null;
				/** Number of linked estimates */
				estimates?: number | null;
				/** Ids of the linked estimates, sorted by ascending id */
				estimates_ids?: Array<number> | null;
				/** Individual object related to opportunity object */
				individual?: SellsySaleEmbedFragment67 | null;
				/** Number of linked invoices */
				invoices?: number | null;
				/** Ids of the linked invoices, sorted by ascending id */
				invoices_ids?: Array<number> | null;
				/** Number of linked orders */
				orders?: number | null;
				/** Ids of the linked orders, sorted by ascending id */
				orders_ids?: Array<number> | null;
				/** Number of linked deliveries */
				deliveries?: number | null;
				/** Ids of the linked deliveries, sorted by ascending id */
				deliveries_ids?: Array<number> | null;
				/** Number of linked credit notes */
				creditnotes?: number | null;
				/** Ids of the linked credit notes, sorted by ascending id */
				creditnotes_ids?: Array<number> | null;
				/** Number of linked proforma */
				proformas?: number | null;
				/** Ids of the linked proforma, sorted by ascending id */
				proformas_ids?: Array<number> | null;
				/** Count of proposals */
				proposals?: number | null;
				/** Ids of the linked proposals, sorted by ascending id */
				proposals_ids?: Array<number> | null;
				/** Currency object related to opportunity */
				currency?: SellsySaleEmbedFragment75 | null;
				/** Opportunity ACL */
				acl?: SellsyActivityFragment115 | null;
				/** Smart-tags linked */
				smart_tags?: SellsySaleEmbedFragment13 | null;
		  } & SellsySaleEmbedFragment18)
		| null;
};

/** Opportunity embed */
export type SellsyOpportunityItemFragment113 = SellsySaleEmbedFragment5 & {
	/** Staff(s) assigned to the opportunity */
	assigned_staffs?: Array<SellsyCrmActivityFragment114> | null;
	/** Company object related to opportunity */
	company?: SellsySaleEmbedFragment1 | null;
	/** Contact(s) responsible for the opportunity */
	contacts?: Array<SellsyContactCreateItemFragment10> | null;
	/** Number of linked estimates */
	estimates?: number | null;
	/** Ids of the linked estimates, sorted by ascending id */
	estimates_ids?: Array<number> | null;
	/** Individual object related to opportunity object */
	individual?: SellsySaleEmbedFragment67 | null;
	/** Number of linked invoices */
	invoices?: number | null;
	/** Ids of the linked invoices, sorted by ascending id */
	invoices_ids?: Array<number> | null;
	/** Number of linked orders */
	orders?: number | null;
	/** Ids of the linked orders, sorted by ascending id */
	orders_ids?: Array<number> | null;
	/** Number of linked deliveries */
	deliveries?: number | null;
	/** Ids of the linked deliveries, sorted by ascending id */
	deliveries_ids?: Array<number> | null;
	/** Number of linked credit notes */
	creditnotes?: number | null;
	/** Ids of the linked credit notes, sorted by ascending id */
	creditnotes_ids?: Array<number> | null;
	/** Number of linked proforma */
	proformas?: number | null;
	/** Ids of the linked proforma, sorted by ascending id */
	proformas_ids?: Array<number> | null;
	/** Count of proposals */
	proposals?: number | null;
	/** Ids of the linked proposals, sorted by ascending id */
	proposals_ids?: Array<number> | null;
	/** Currency object related to opportunity */
	currency?: SellsySaleEmbedFragment75 | null;
	/** Opportunity ACL */
	acl?: SellsyActivityFragment115 | null;
	/** Smart-tags linked */
	smart_tags?: SellsySaleEmbedFragment13 | null;
} & SellsySaleEmbedFragment18;

export type SellsyOpportunityItemFragment9 = SellsyContactCreateItemFragment10;

/** Represents an Opportunity Pipeline */
export type SellsyOpportunityPipelineCollectionItem = {
	/** Internal Opportunity Pipeline ID */
	id?: number | null;
	/** Opportunity Pipeline name */
	name?: string | null;
	/** Is default pipeline define for account */
	is_default?: boolean | null;
	/** Count of steps */
	step?: number | null;
	/** Pipeline rank in preferences */
	rank?: number | null;
};

/** Represents an Opportunity Source */
export type SellsyOpportunitySourceCollectionItem = {
	/** Internal Opportunity Source ID */
	id?: number | null;
	/** Opportunity Source name */
	name?: string | null;
	/** Is default source */
	is_default?: boolean | null;
	/** Is hidden source */
	is_hidden?: boolean | null;
	/** Source category */
	category_id?: number | null;
	/** Source rank */
	rank?: number | null;
};

/** Related objects : - There can be only one company or one individual at a time (required) - Contact should be linked to company/individual linked */
export type SellsyOpportunityUpdateFragment112 = Array<{
	id?: number | null;
	type?: string | null;
}>;

export type SellsyOrder = {
	/** Order ID */
	id?: number | null;
	/** Order number */
	number?: string | null;
	/** Status of the order */
	status?: string | null;
	/** Status of the order state */
	order_status?: string | null;
	/** Date of the order */
	date?: string | null;
	/** Due date for signing the order */
	due_date?: string | null;
	/** Created date of order */
	created?: string | null;
	/** Subject of the order */
	subject?: string | null;
	/** Amounts of order, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
	} | null;
	/** Currency code of the order */
	currency?: string | null;
	/** List of taxes used on the order */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the order */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	deposit?: SellsyEstimateFragment134 | null;
	/** Objects linked to the order : - You must provide at least one company, individual or opportunity - For a company or an individual, only `client` type - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as opportunities belong to… */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Public link of the order */
	public_link?: {
		/** Public link is enabled */
		enabled?: boolean | null;
		/** Url to public link */
		url?: string | null;
	} | null;
	/** Acceptance of terms and conditions */
	payment_conditions_acceptance?: {
		/** Acceptance is required to pay or sign the document */
		enabled?: boolean | null;
	} | null;
	owner?: (SellsyModelFragment4 & Record<string, SellsyJsonValue>) | null;
	/** ID of the order's fiscal year */
	fiscal_year_id?: number | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	use_ecotax?: SellsyCreateModelFragment100 | null;
	number_format?: SellsyCreateModelFragment102 | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** Issuer address, by default take main account address. */
	issuer_address_id?: number | null;
	/** Document the order was converted from */
	parent?: {
		/** Parent object id */
		id?: number | null;
		/** Parent object type */
		type?: string | null;
	} | null;
	/** Contact of company linked to the order */
	contact_id?: number | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Notes of the order */
	note?: string | null;
	_embed?:
		| (SellsySaleEmbedFragment5 &
				SellsyInvoiceFragment161 &
				SellsySaleEmbedFragment18 & {
					acl?: {
						/** Order can be updated */
						can_be_updated?: boolean | null;
						/** Order can be deleted */
						can_be_deleted?: boolean | null;
					} | null;
					owner?: SellsyCrmActivityFragment114 | null;
					fiscal_year?: SellsySaleEmbedFragment136 | null;
					currency?: SellsyInvoiceFragment162 | null;
					/** Smart-tags linked */
					smart_tags?: SellsySaleEmbedFragment13 | null;
					settings?: SellsySaleEmbedFragment108 | null;
					payment_method_ids?: SellsySaleEmbedFragment107 | null;
					invoicing_address?: SellsySaleEmbedFragment7 | null;
					delivery_address?: SellsySaleEmbedFragment7 | null;
					issuer_address?: SellsySaleEmbedFragment7 | null;
					rate_category?: SellsySaleEmbedFragment109 | null;
					/** Count of proposals */
					proposals?: number | null;
					/** Ids of the linked proposals, sorted by ascending id */
					proposals_ids?: Array<number> | null;
				} & Record<string, SellsyJsonValue>)
		| null;
	/** Date of the shipping */
	shipping_date?: string | null;
	/** Company or individual reference displayed on the document. */
	company_reference?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
	/** Bank account ID */
	bank_account_id?: number | null;
	/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
	eco_tax_id?: number | null;
	/** Sale type of the document: product (goods), service, or mixed */
	sale_type?: string | null;
	/** Check label ID */
	check_label_id?: number | null;
	/** Document layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** VAT Mode */
	vat_mode?: string | null;
	/** Deprecated field: a default mention is now applied, depending on the VAT mode of the order. */
	vat_mention?: string | null;
	shipping_weight?: SellsyEstimateComputeFragment123 | null;
	/** Total volume of product to ship in m3 */
	shipping_volume?: string | null;
};

export type SellsyOrderCompute = {
	/** Status of the order */
	status?: string | null;
	/** Status of the order state */
	order_status?: string | null;
	/** Date of the order */
	date?: string | null;
	/** Subject of the order */
	subject?: string | null;
	/** Amounts of order, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
	} | null;
	/** Currency code of the order */
	currency?: string | null;
	/** List of taxes used on the order */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the order */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Objects linked to the order : - You must provide at least one company, individual or opportunity - For a company or an individual, only `client` type - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as opportunities belong to… */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	owner?: (SellsyModelFragment4 & Record<string, SellsyJsonValue>) | null;
	rows?: Array<SellsyEstimateComputeFragment106> | null;
	shipping_weight?: SellsyEstimateComputeFragment123 | null;
};

export type SellsyOrderFragment219 = SellsySaleEmbedFragment5 &
	SellsyInvoiceFragment161 &
	SellsySaleEmbedFragment18 & {
		acl?: {
			/** Order can be updated */
			can_be_updated?: boolean | null;
			/** Order can be deleted */
			can_be_deleted?: boolean | null;
		} | null;
		owner?: SellsyCrmActivityFragment114 | null;
		fiscal_year?: SellsySaleEmbedFragment136 | null;
		currency?: SellsyInvoiceFragment162 | null;
		/** Smart-tags linked */
		smart_tags?: SellsySaleEmbedFragment13 | null;
		settings?: SellsySaleEmbedFragment108 | null;
		payment_method_ids?: SellsySaleEmbedFragment107 | null;
		invoicing_address?: SellsySaleEmbedFragment7 | null;
		delivery_address?: SellsySaleEmbedFragment7 | null;
		issuer_address?: SellsySaleEmbedFragment7 | null;
		rate_category?: SellsySaleEmbedFragment109 | null;
		/** Count of proposals */
		proposals?: number | null;
		/** Ids of the linked proposals, sorted by ascending id */
		proposals_ids?: Array<number> | null;
	};

export type SellsyOrderOne = {
	/** Order ID */
	id?: number | null;
	/** Order number */
	number?: string | null;
	/** Status of the order */
	status?: string | null;
	/** Status of the order state */
	order_status?: string | null;
	/** Date of the order */
	date?: string | null;
	/** Due date for signing the order */
	due_date?: string | null;
	/** Created date of order */
	created?: string | null;
	/** Subject of the order */
	subject?: string | null;
	/** Amounts of order, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
	} | null;
	/** Currency code of the order */
	currency?: string | null;
	/** List of taxes used on the order */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the order */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	deposit?: SellsyEstimateFragment134 | null;
	/** Objects linked to the order : - You must provide at least one company, individual or opportunity - For a company or an individual, only `client` type - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as opportunities belong to… */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Public link of the order */
	public_link?: {
		/** Public link is enabled */
		enabled?: boolean | null;
		/** Url to public link */
		url?: string | null;
	} | null;
	/** Acceptance of terms and conditions */
	payment_conditions_acceptance?: {
		/** Acceptance is required to pay or sign the document */
		enabled?: boolean | null;
	} | null;
	owner?: (SellsyModelFragment4 & Record<string, SellsyJsonValue>) | null;
	/** ID of the order's fiscal year */
	fiscal_year_id?: number | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	use_ecotax?: SellsyCreateModelFragment100 | null;
	number_format?: SellsyCreateModelFragment102 | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** Issuer address, by default take main account address. */
	issuer_address_id?: number | null;
	/** Document the order was converted from */
	parent?: {
		/** Parent object id */
		id?: number | null;
		/** Parent object type */
		type?: string | null;
	} | null;
	/** Contact of company linked to the order */
	contact_id?: number | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Notes of the order */
	note?: string | null;
	_embed?: (SellsyOrderFragment219 & Record<string, SellsyJsonValue>) | null;
	/** Date of the shipping */
	shipping_date?: string | null;
	/** Company or individual reference displayed on the document. */
	company_reference?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
	/** Bank account ID */
	bank_account_id?: number | null;
	/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
	eco_tax_id?: number | null;
	/** Sale type of the document: product (goods), service, or mixed */
	sale_type?: string | null;
	/** Check label ID */
	check_label_id?: number | null;
	/** Document layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** VAT Mode */
	vat_mode?: string | null;
	/** Deprecated field: a default mention is now applied, depending on the VAT mode of the order. */
	vat_mention?: string | null;
	shipping_weight?: SellsyEstimateComputeFragment123 | null;
	/** Total volume of product to ship in m3 */
	shipping_volume?: string | null;
} & {
	rows?: Array<SellsyEstimateCreateFragment137> | null;
	_embed?:
		| (SellsySaleEmbedFragment5 &
				SellsyInvoiceFragment161 &
				SellsySaleEmbedFragment18 & {
					/** Terms of payment of document */
					payment_terms?:
						| (SellsySaleEmbedFragment202 & {
								/** List of deadlines computed with the payment terms settings */
								computed_instalment_plan?: Array<{
									/** due date */
									date?: string | null;
									/** Total amount */
									amount?: string | null;
									/** Additional information depending on the payment term */
									description?: string | null;
								}> | null;
						  })
						| null;
				} & SellsyEstimateOneEmbedFragment138 & {
					acl?: {
						/** Order can be updated */
						can_be_updated?: boolean | null;
						/** Order can be deleted */
						can_be_deleted?: boolean | null;
					} | null;
					owner?: SellsyCrmActivityFragment114 | null;
					fiscal_year?: SellsySaleEmbedFragment136 | null;
					currency?: SellsyInvoiceFragment162 | null;
					/** Smart-tags linked */
					smart_tags?: SellsySaleEmbedFragment13 | null;
					invoicing_address?: SellsySaleEmbedFragment7 | null;
					delivery_address?: SellsySaleEmbedFragment7 | null;
					issuer_address?: SellsySaleEmbedFragment7 | null;
					settings?: SellsySaleEmbedFragment108 | null;
					payment_method_ids?: SellsySaleEmbedFragment107 | null;
					file?: SellsyEstimateOneEmbedFragment140 | null;
					rate_category?: SellsySaleEmbedFragment109 | null;
					/** Count of proposals */
					proposals?: number | null;
					/** Ids of the linked proposals, sorted by ascending id */
					proposals_ids?: Array<number> | null;
				})
		| null;
};

/** The pagination */
export type SellsyPagination = {
	limit?: number | null;
	total?: number | null;
	count?: number | null;
	offset?: (number | string) | null;
};

export type SellsyPayment = {
	/** Payment id */
	id?: number | null;
	/** Payment reference */
	number?: string | null;
	/** Payment date (ISO 8601) */
	paid_at?: string | null;
	/** Payment status */
	status?: string | null;
	/** Payment method id _(cf `get./payments/methods`)_ */
	payment_method_id?: number | null;
	/** Payment type */
	type?: string | null;
	/** Amount informations */
	amounts?: {
		/** Total amount of payment */
		total?: string | null;
		/** Remaining amount of payment to be linked */
		remaining?: string | null;
	} | null;
	/** Currency code */
	currency?: string | null;
	/** Information on banking */
	bank_deposit?: {
		/** Depository bank id */
		bank_account_id?: number | null;
		/** Date of banking */
		date?: string | null;
	} | null;
	/** Company or individual linked */
	related?: {
		/** Id of object */
		id?: number | null;
		/** Type of object */
		type?: string | null;
	} | null;
	/** payment-related object */
	related_objects?: Array<{
		/** Id of object */
		id?: number | null;
		/** Type of object */
		type?: string | null;
		/** Amount related to the object */
		amount_linked?: string | null;
		/** Date of linking the payment to the object */
		linked_date?: string | null;
	}> | null;
	/** Note of payment */
	note?: string | null;
	/** Payment embed */
	_embed?: {
		/** Payment acl */
		acl?: {
			/** Can be update a payment */
			can_be_updated?: boolean | null;
			/** Can be delete a payment */
			can_be_deleted?: boolean | null;
		} | null;
		/** Company linked to payment */
		company?: SellsySaleEmbedFragment1 | null;
		/** Individual linked to payment */
		individual?: SellsySaleEmbedFragment67 | null;
	} | null;
};

export type SellsyPaymentMethod = {
	/** Unique ID */
	id?: number | null;
	/** Label of payment method */
	label?: string | null;
	/** specific parameters related to the payment method */
	parameters?: {
		/** UN/EDIFACT 4461 payment means code used in e-invoicing documents */
		code?: string | null;
	} | null;
	_embed?: {
		/** Payment method translations */
		translations?: Array<{
			/** Translation id */
			id?: number | null;
			/** Lang id */
			lang_id?: number | null;
			/** Translation value */
			value?: string | null;
		}> | null;
	} | null;
};

export type SellsyPaymentTerm = {
	/** Payment term identifier */
	id?: number | null;
	/** Payment term label */
	label?: string | null;
	/** Payment term rank */
	rank?: number | null;
	/** Payment term code */
	code?: string | null;
	/** Number of days before the due date */
	x_days?: number | null;
	/** If true, the due date is the end of the month applied after the x_days */
	end_of_month?: boolean | null;
	/** If true, the due date can be overriden */
	override_date?: boolean | null;
	_embed?: {
		/** Payment term translations */
		translations?: Array<{
			/** Translation id */
			id?: number | null;
			/** Lang id */
			lang_id?: number | null;
			/** Translation value */
			value?: string | null;
		}> | null;
	} | null;
};

export type SellsyPhoneCallCollectionItem = SellsyPhoneCallItemFragment174 & {
	_embed?: SellsyPhoneCallItemFragment175 | null;
};

export type SellsyPhoneCallItem = {
	id?: number | null;
	/** Incoming call or Outgoing call */
	source?: string | null;
	/** Description of the phone call */
	description?: string | null;
	/** Last update date / hour */
	updated?: string | null;
	/** Creation date / hour */
	created?: string | null;
	/** Total duration of call (in seconds) */
	duration?: number | null;
	/** Date and hour of phonecall */
	date?: string | null;
	/** Company linked to the phone call */
	company_id?: number | null;
	/** Individual linked to the phone call */
	individual_id?: number | null;
	/** Contact linked to the phone call */
	contact_id?: number | null;
	/** List objects related to the phone call */
	related?: Array<{
		id?: number | null;
		type?: string | null;
	}> | null;
	/** Priority level of the phone call */
	priority?: number | null;
} & {
	/** Owner of the phone call */
	owner?: SellsyModelFragment4 | null;
	/** Incoming call or Outgoing call */
	source?: string | null;
	/** Phone call topic */
	topic?: {
		id?: number | null;
		name?: string | null;
	} | null;
	/** Phone call result */
	result?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** Phonecall reminders */
	reminders?: Array<{
		/** Medium through which the reminder will be sent */
		medium?: string | null;
		/** Delay before sending the reminder, relative to the phonecall time */
		delay?: string | null;
		/** Date and time when the reminder will be sent */
		send_at?: string | null;
	}> | null;
} & {
	_embed?:
		| ({
				owner?: SellsyActivityFragment14 | null;
				/** Objects linked to the phone call */
				related?: Array<
					| (SellsySaleEmbedFragment1 & {
							/** type of related */
							_type?: string | null;
					  })
					| (SellsySaleEmbedFragment67 & {
							/** type of related */
							_type?: string | null;
					  })
					| (SellsyContactItemFragment11 & {
							/** type of related */
							_type?: string | null;
					  })
					| (SellsySaleEmbedFragment111 & {
							/** type of related */
							_type?: string | null;
					  })
				> | null;
				company?: SellsySaleEmbedFragment1 | null;
				individual?: SellsySaleEmbedFragment67 | null;
				contact?: SellsyContactItemFragment11 | null;
		  } & {
				acl?: {
					/** PhoneCall can be updated */
					can_be_updated?: boolean | null;
					/** PhoneCall can be deleted */
					can_be_deleted?: boolean | null;
				} | null;
		  })
		| null;
};

export type SellsyPhoneCallItemFragment174 = {
	id?: number | null;
	/** Incoming call or Outgoing call */
	source?: string | null;
	/** Description of the phone call */
	description?: string | null;
	/** Last update date / hour */
	updated?: string | null;
	/** Creation date / hour */
	created?: string | null;
	/** Total duration of call (in seconds) */
	duration?: number | null;
	/** Date and hour of phonecall */
	date?: string | null;
	/** Company linked to the phone call */
	company_id?: number | null;
	/** Individual linked to the phone call */
	individual_id?: number | null;
	/** Contact linked to the phone call */
	contact_id?: number | null;
	/** List objects related to the phone call */
	related?: Array<{
		id?: number | null;
		type?: string | null;
	}> | null;
	/** Priority level of the phone call */
	priority?: number | null;
} & {
	/** Owner of the phone call */
	owner?: SellsyModelFragment4 | null;
	/** Incoming call or Outgoing call */
	source?: string | null;
	/** Phone call topic */
	topic?: {
		id?: number | null;
		name?: string | null;
	} | null;
	/** Phone call result */
	result?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** Phonecall reminders */
	reminders?: Array<{
		/** Medium through which the reminder will be sent */
		medium?: string | null;
		/** Delay before sending the reminder, relative to the phonecall time */
		delay?: string | null;
		/** Date and time when the reminder will be sent */
		send_at?: string | null;
	}> | null;
};

export type SellsyPhoneCallItemFragment175 = {
	owner?: SellsyActivityFragment14 | null;
	/** Objects linked to the phone call */
	related?: Array<
		| (SellsySaleEmbedFragment1 & {
				/** type of related */
				_type?: string | null;
		  })
		| (SellsySaleEmbedFragment67 & {
				/** type of related */
				_type?: string | null;
		  })
		| (SellsyContactItemFragment11 & {
				/** type of related */
				_type?: string | null;
		  })
		| (SellsySaleEmbedFragment111 & {
				/** type of related */
				_type?: string | null;
		  })
	> | null;
	company?: SellsySaleEmbedFragment1 | null;
	individual?: SellsySaleEmbedFragment67 | null;
	contact?: SellsyContactItemFragment11 | null;
};

export type SellsyProfiles = {
	/** Profile id */
	id?: number | null;
	/** Profile name */
	name?: string | null;
	/** Indicates if this profile grants administrator privileges */
	is_administrator?: boolean | null;
};

export type SellsyProformaInvoiceOne = {
	/** proforma ID */
	id?: number | null;
	/** proforma number */
	number?: string | null;
	/** Status of the proforma */
	status?: string | null;
	/** Date of the proforma */
	date?: string | null;
	/** Due date for signing the proforma */
	due_date?: string | null;
	/** Created date of proforma */
	created?: string | null;
	/** Subject of the proforma */
	subject?: string | null;
	/** Amounts of proforma, with and without taxes */
	amounts?: {
		/** Total amount without taxes and discounts. Does not include transport and packaging costs. */
		total_raw_excl_tax?: string | null;
		/** Total discounted without tax. Does not include transport and packaging costs */
		total_after_discount_excl_tax?: string | null;
		/** Total amount of packaging costs. */
		total_packaging?: string | null;
		/** Total amount of shipping costs. */
		total_shipping?: string | null;
		/** Total net without tax. Including transport and packaging costs. Discount is applied if any. */
		total_excl_tax?: string | null;
		/** Total with tax */
		total_incl_tax?: string | null;
	} | null;
	/** Currency code of the proforma */
	currency?: string | null;
	/** List of taxes used on the proforma */
	taxes?: Array<{
		label?: string | null;
		id?: number | null;
		rate?: string | null;
		amount?: string | null;
	}> | null;
	/** Global discount applied on the proforma */
	discount?: {
		/** Percentage of the discount */
		percent?: string | null;
		/** Amount of the discount */
		amount?: string | null;
		/** Type of the global discount as defined on the document */
		type?: string | null;
	} | null;
	/** Basis used to calculate the document's totals: tax-included (true) or tax-excluded (false). */
	is_taxes_inc?: boolean | null;
	deposit?: SellsyEstimateFragment134 | null;
	/** Objects linked to the proforma : - You must provide at least one company, individual or opportunity - For a company or an individual, only `client` type - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as opportunities belong to… */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Public link of the proforma */
	public_link?: {
		/** Public link is enabled */
		enabled?: boolean | null;
		/** Url to public link */
		url?: string | null;
	} | null;
	/** Acceptance of terms and conditions */
	payment_conditions_acceptance?: {
		/** Acceptance is required to pay or sign the document */
		enabled?: boolean | null;
	} | null;
	owner?: (SellsyModelFragment4 & Record<string, SellsyJsonValue>) | null;
	/** ID of the proforma's fiscal year */
	fiscal_year_id?: number | null;
	/** Link to the pdf of document. /!\ Link is regenerate after an update of document */
	pdf_link?: string | null;
	/** Precision for decimal numbers */
	decimal_number?: {
		/** Precision of unit price */
		unit_price?: number | null;
		/** Precision of quantity */
		quantity?: number | null;
		/** Main precision of estimate. Could be overrided for unit_price/quantity */
		main?: number | null;
	} | null;
	/** The staff linked */
	assigned_staff_id?: number | null;
	/** Invoicing address, by default take invoicing address of company/individual. */
	invoicing_address_id?: number | null;
	/** Shipping address, by default take shipping address of company/individual. */
	delivery_address_id?: number | null;
	/** Issuer address, by default take main account address. */
	issuer_address_id?: number | null;
	/** Contact of company linked to the proforma */
	contact_id?: number | null;
	/** Rate Category applied on document */
	rate_category_id?: number | null;
	/** Service dates on the document if enabled */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service */
		end?: string | null;
	} | null;
	/** Notes of the proforma */
	note?: string | null;
	_embed?:
		| (SellsyInvoiceFragment161 &
				SellsySaleEmbedFragment18 & {
					acl?: {
						/** Proforma invoice can be updated */
						can_be_updated?: boolean | null;
						/** Proforma invoice can be deleted */
						can_be_deleted?: boolean | null;
					} | null;
					owner?: SellsyCrmActivityFragment114 | null;
					fiscal_year?: SellsySaleEmbedFragment136 | null;
					currency?: SellsyInvoiceFragment162 | null;
					/** Smart-tags linked */
					smart_tags?: SellsySaleEmbedFragment13 | null;
					settings?: SellsySaleEmbedFragment108 | null;
					payment_method_ids?: SellsySaleEmbedFragment107 | null;
					invoicing_address?: SellsySaleEmbedFragment7 | null;
					delivery_address?: SellsySaleEmbedFragment7 | null;
					issuer_address?: SellsySaleEmbedFragment7 | null;
				} & Record<string, SellsyJsonValue>)
		| null;
	/** Date of the shipping */
	shipping_date?: string | null;
	/** Company or individual reference. */
	company_reference?: string | null;
	/** Company name displayed on the document */
	company_name?: string | null;
	/** Bank account ID */
	bank_account_id?: number | null;
	/** Eco tax ID */
	eco_tax_id?: number | null;
	/** Check label ID */
	check_label_id?: number | null;
	/** Document layout ID */
	layout_id?: number | null;
	/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
	lang_id?: number | null;
	/** VAT Mode */
	vat_mode?: string | null;
	/** VAT Mention */
	vat_mention?: string | null;
	shipping_weight?: SellsyEstimateComputeFragment123 | null;
	/** Total volume of product to ship in m3 */
	shipping_volume?: string | null;
} & {
	rows?: Array<SellsyEstimateCreateFragment137> | null;
	_embed?:
		| (SellsyInvoiceFragment161 &
				SellsySaleEmbedFragment18 &
				SellsyEstimateOneEmbedFragment138 & {
					acl?: {
						/** Proforma invoice can be updated */
						can_be_updated?: boolean | null;
						/** Proforma invoice can be deleted */
						can_be_deleted?: boolean | null;
					} | null;
					owner?: SellsyCrmActivityFragment114 | null;
					fiscal_year?: SellsySaleEmbedFragment136 | null;
					currency?: SellsyInvoiceFragment162 | null;
					/** Smart-tags linked */
					smart_tags?: SellsySaleEmbedFragment13 | null;
					invoicing_address?: SellsySaleEmbedFragment7 | null;
					delivery_address?: SellsySaleEmbedFragment7 | null;
					issuer_address?: SellsySaleEmbedFragment7 | null;
					settings?: SellsySaleEmbedFragment108 | null;
					payment_method_ids?: SellsySaleEmbedFragment107 | null;
				})
		| null;
};

export type SellsyProgressInvoiceOne =
	SellsyInvoiceOrProgressInvoiceOneFragment205;

export type SellsyProposalDocument = SellsyProposalModelFragment288 & {
	/** Proposal document link */
	pdf_link?: string | null;
	/** Proposal document number */
	number?: string | null;
	/** Proposal document status */
	status?: string | null;
	/** Proposal model's related */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Sellsy file ID */
	file_id?: number | null;
	_embed?: {
		file?: SellsyEstimateOneEmbedFragment140 | null;
	} | null;
};

export type SellsyProposalModel = {
	id?: number | null;
	/** Proposal model's owner */
	owner?: SellsyModelFragment4 | null;
	/** Proposal model's name */
	name?: string | null;
	/** Status archived or not */
	is_archived?: boolean | null;
} & {
	/** Proposal model's related */
	related?: Array<string> | null;
};

/** Proposal base output */
export type SellsyProposalModelFragment288 = {
	id?: number | null;
	/** Proposal model's owner */
	owner?: SellsyModelFragment4 | null;
	/** Proposal model's name */
	name?: string | null;
	/** Status archived or not */
	is_archived?: boolean | null;
};

export type SellsyProviderCalendar = {
	/** Provider-specific calendar identifier (Google or Outlook). */
	id?: string | null;
	/** Human-readable calendar name. */
	name?: string | null;
	/** True when this calendar is the user's default for the connected provider. */
	is_default?: boolean | null;
	/** True when the user has write access on this calendar. */
	can_edit?: boolean | null;
};

export type SellsyQuotas = {
	email_marketing?:
		| (Record<string, SellsyJsonValue> & {
				/** Limit of quota that can be used <i>(<code>null</code> for unlimited quota)</i>. */
				limit?: number | null;
				/** Quotas used */
				used?: number | null;
		  })
		| null;
	firm_search?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	yousign?: (Record<string, SellsyJsonValue> & SellsyQuotasFragment200) | null;
	esker?: (Record<string, SellsyJsonValue> & SellsyQuotasFragment200) | null;
	sms_marketing?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	custom_fields?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	custom_field_groups?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	pipelines?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	privilege_profiles?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	api_rate_seconds?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	api_rate_minutes?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	api_rate_days?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	api_rate_months?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	estimate_dunning_plan?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	invoice_dunning_plan?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	proforma_dunning_plan?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	activity_report?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	bank_account_reconciliations?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	documents?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	document_invoices?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	file_storage?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	rate_categories?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	recurring?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	report_cards?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	catalog_items?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	marketing_emailing?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	marketing_transactional?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	marketing_sms?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
	sellsy_ai?:
		| (Record<string, SellsyJsonValue> & SellsyQuotasFragment200)
		| null;
};

export type SellsyQuotasFragment200 = {
	/** Limit of quota that can be used <i>(<code>null</code> for unlimited quota)</i>. */
	limit?: number | null;
	/** Quotas used */
	used?: number | null;
};

/** Objects add to response. Use embed parameter */
export type SellsySaleEmbed = {
	_embed?:
		| ({
				share?: SellsyModelOneFragment6 | null;
		  } & {
				/** Terms of payment of document */
				payment_terms?:
					| ({
							/** Description payment configuration applied to the document */
							settings?: {
								/** Type of payment terms generation method */
								type?: string | null;
								/** Parameters of payment terms */
								value?: {
									/** Id of payment terms setting */
									id?: number | null;
									/** label of payment terms setting */
									label?: string | null;
									/** Number of days added to document date for determine the due date */
									x_days?: number | null;
									/** Does the due date have to be fixed to the end of the month? (After the addition of x_days) */
									end_of_month?: boolean | null;
									/** Can the due date be overwritten in addition to the parameters ? */
									override_date?: boolean | null;
								} | null;
							} | null;
					  } & {
							/** List of deadlines computed with the payment terms settings */
							computed_instalment_plan?: Array<{
								/** Due date */
								date?: string | null;
								/** Total amount */
								amount?: string | null;
								/** Additional information depending on the payment term */
								description?: string | null;
							}> | null;
					  })
					| null;
		  } & {
				company?: {
					/** Unique ID */
					id?: number | null;
					type?: string | null;
					/** Company name */
					name?: string | null;
					/** Company email */
					email?: string | null;
					/** Company website */
					website?: string | null;
					/** Company phone number */
					phone_number?: string | null;
					/** Company mobile number */
					mobile_number?: string | null;
					/** Company Fax number */
					fax_number?: string | null;
					legal_france?: SellsyCompanyFragment2 | null;
					/** Company Capital */
					capital?: string | null;
					/** Company reference */
					reference?: string | null;
					/** Note on company */
					note?: string | null;
					/** Auxiliary code */
					auxiliary_code?: string | null;
					social?: SellsyCompanyFragment3 | null;
					/** Company Rate category id */
					rate_category_id?: number | null;
					/** Main contact unique ID */
					main_contact_id?: number | null;
					/** Dunning contact unique ID */
					dunning_contact_id?: number | null;
					/** Invoicing contact unique ID */
					invoicing_contact_id?: number | null;
					/** Invoicing address unique ID */
					invoicing_address_id?: number | null;
					/** Delivery address unique ID */
					delivery_address_id?: number | null;
					/** Company accounting code id */
					accounting_code_id?: number | null;
					/** Company accouting purchase code id */
					accounting_purchase_code_id?: number | null;
					owner?: SellsyModelFragment4 | null;
					/** Datetime of creating company */
					created?: string | null;
					/** Datetime of the last update of the company */
					updated_at?: string | null;
					/** Status archived or not */
					is_archived?: boolean | null;
					/** Company business segment */
					business_segment?: {
						id?: number | null;
						label?: string | null;
					} | null;
					/** Number of employees of company */
					number_of_employees?: {
						id?: number | null;
						label?: string | null;
					} | null;
					/** Description of the company main activity */
					main_activity_description?: string | null;
					/** list of campaign type subcribed */
					marketing_campaigns_subscriptions?: Array<string> | null;
					/** Default e-invoicing routing address identifier */
					einvoicing_electronic_address?: string | null;
				} | null;
				individual?: {
					/** Unique ID */
					id?: number | null;
					type?: string | null;
					/** Individual contact lastname */
					last_name?: string | null;
					/** Individual contact firstname */
					first_name?: string | null;
					/** Civility of individual */
					civility?: string | null;
					/** Individual job title */
					position?: string | null;
					/** Individual email */
					email?: string | null;
					/** Individual website */
					website?: string | null;
					/** Phone number */
					phone_number?: string | null;
					/** Mobile number */
					mobile_number?: string | null;
					/** Fax number */
					fax_number?: string | null;
					/** Internal reference */
					reference?: string | null;
					/** Note on individual */
					note?: string | null;
					/** Auxiliary code */
					auxiliary_code?: string | null;
					social?: SellsyCompanyFragment3 | null;
					/** Rate category id */
					rate_category_id?: number | null;
					/** Main contact unique ID */
					main_contact_id?: number | null;
					/** Dunning contact unique ID */
					dunning_contact_id?: number | null;
					/** Invoicing contact unique ID */
					invoicing_contact_id?: number | null;
					/** Invoicing address unique ID */
					invoicing_address_id?: number | null;
					/** Delivery address unique ID */
					delivery_address_id?: number | null;
					/** Accounting code id */
					accounting_code_id?: number | null;
					/** Accouting purchase code id */
					accounting_purchase_code_id?: number | null;
					owner?: SellsyModelFragment4 | null;
					/** Datetime of creation */
					created?: string | null;
					/** Datetime of the last update of the individual */
					updated_at?: string | null;
					/** Status archived or not */
					is_archived?: boolean | null;
					/** list of campaign type subcribed */
					marketing_campaigns_subscriptions?: Array<string> | null;
					sync?: {
						/** Activate the mailchimp synchronization */
						mailchimp?: boolean | null;
						/** Activate the mailjet synchronization */
						mailjet?: boolean | null;
						/** Activate the simplemail synchronization */
						simplemail?: boolean | null;
					} | null;
				} | null;
				contact?: SellsyContactItemFragment11 | null;
				opportunities?: Array<{
					/** Internal Opportunity ID */
					id?: number | null;
					/** External Opportunity ID */
					number?: string | null;
					/** Opportunity name */
					name?: string | null;
					/** Source of opportunity creation */
					source?: {
						id?: number | null;
						name?: string | null;
					} | null;
					/** Due date of the opportunity */
					due_date?: string | null;
					/** Creation date of the opportunity */
					created?: string | null;
					/** Date of last opportunity status update */
					updated_status?: string | null;
					/** Opportunity status */
					status?: string | null;
					/** Potential amount of the opportunity with the currency */
					amount?: {
						/** Amount */
						value?: string | null;
						/** Currency (ISO 4217) */
						currency?: string | null;
					} | null;
					/** Current pipeline */
					pipeline?: {
						id?: number | null;
						name?: string | null;
					} | null;
					/** Current step */
					step?: {
						id?: number | null;
						name?: string | null;
					} | null;
					/** Opportunity probability */
					probability?: number | null;
					/** Opportunity note */
					note?: string | null;
					/** Staff owning the opportunity */
					owner?: {
						id?: number | null;
						type?: string | null;
					} | null;
					/** Staff(s) ID assigned to the opportunity */
					assigned_staff_ids?: Array<number> | null;
					/** Contact(s) ID responsible for the opportunity */
					contact_ids?: Array<number> | null;
					/** Company linked to the opportunity */
					company_id?: number | null;
					/** Individual linked to the opportunity */
					individual_id?: number | null;
					/** Internal ID of the main opportunity document */
					main_doc_id?: number | null;
					related?: SellsyOpportunityUpdateFragment112 | null;
					_embed?: SellsyOpportunityItemFragment113 | null;
				}> | null;
				invoicing_address?: {
					/** Unique ID */
					id?: number | null;
					/** Address name */
					name?: string | null;
					/** Address line one */
					address_line_1?: string | null;
					/** Address line two */
					address_line_2?: string | null;
					/** Address line three */
					address_line_3?: string | null;
					/** Address line four */
					address_line_4?: string | null;
					/** Address postal code */
					postal_code?: string | null;
					/** Address city name */
					city?: string | null;
					/** Address country */
					country?: string | null;
					/** Address country code */
					country_code?: string | null;
					is_invoicing_address?: boolean | null;
					is_delivery_address?: boolean | null;
					geocode?: {
						lat?: number | null;
						lng?: number | null;
					} | null;
				} | null;
				delivery_address?: SellsySaleEmbedFragment7 | null;
				issuer_address?: SellsySaleEmbedFragment7 | null;
				currency?: {
					/** Currency Identifier */
					id?: number | null;
					/** Currency code (EUR, USD..) */
					code?: string | null;
					/** Currency symbol (€, $) */
					symbol?: string | null;
					/** Is default currency? */
					is_default?: boolean | null;
				} | null;
				acl?: {
					/** Document can be updated */
					can_be_updated?: boolean | null;
					/** Document can be deleted */
					can_be_deleted?: boolean | null;
				} | null;
				/** Payment methods of document */
				payment_method_ids?: Array<{
					/** Payment method identifier */
					id?: number | null;
					/** Payment method label */
					label?: string | null;
					/** Payment method system code */
					code?: string | null;
				}> | null;
				fiscal_year?: {
					/** Fiscal year's ID */
					id?: number | null;
					/** Start date of the fiscal yaer */
					start_at?: string | null;
					/** End date of the fiscal year */
					end_at?: string | null;
				} | null;
				/** Document settings detail */
				settings?: {
					/** Payment settings detail */
					payments?: {
						payment_modules?: Array<string> | null;
						direct_debit_module?: string | null;
					} | null;
					/** PDF generation option */
					pdf_display?: {
						/** Deprecated field: vat mention is now always shown on PDF */
						show_vat_mention?: boolean | null;
						/** Show bank account information */
						show_bank_account?: boolean | null;
						/** Show check label information */
						show_check_label?: boolean | null;
						/** Show contact name */
						show_contact_name?: boolean | null;
						/** Show siret */
						show_siret?: boolean | null;
						/** Show siren */
						show_siren?: boolean | null;
						/** Show vat number */
						show_vat_number?: boolean | null;
						/** Show company reference */
						show_company_reference?: boolean | null;
						/** Show payment methods */
						show_payment_methods?: boolean | null;
						/** Show payment terms */
						show_payment_terms?: boolean | null;
						/** Show payment deadlines */
						show_payment_deadlines?: boolean | null;
						/** Show company phone number */
						show_company_phone_number?: boolean | null;
						/** Show delivery address */
						show_delivery_address?: boolean | null;
						/** Show barcode values */
						show_barcode_values?: boolean | null;
						/** Show barcode image */
						show_barcode_images?: boolean | null;
						/** Show reference column */
						show_reference_column?: boolean | null;
						/** Show quantity column */
						show_quantity_column?: boolean | null;
						/** Show image column */
						show_image_column?: boolean | null;
						/** Show unit cost column */
						show_unit_cost_column?: boolean | null;
						/** Show amount excluding tax column */
						show_amount_column?: boolean | null;
						/** Show taxes column */
						show_taxes_column?: boolean | null;
						/** Show discount column */
						show_discount_column?: boolean | null;
						/** Show legal text dedicated to European VAT */
						show_vat_law_text?: boolean | null;
						/** Show legal text on late payment interests */
						show_late_penalty_warning_text?: boolean | null;
						/** Show the early payment discount mention */
						show_early_payment_discount_mention?: boolean | null;
						/** Show sale type column on documents */
						show_sale_type?: boolean | null;
						/** Show terms and conditions text page */
						show_terms_and_conditions_text?: boolean | null;
					} | null;
					/** Shipping settings detail */
					shipping?: {
						/** Number of parcels */
						parcel_count?: number | null;
						/** Tracking URL */
						tracking_url?: string | null;
						/** Tracking number */
						tracking_number?: string | null;
					} | null;
					/** Assigned staff label displayed on document. */
					assigned_staff_label_id?: number | null;
				} | null;
				/** Smart-tags linked */
				smart_tags?: Array<{
					/** value of smart tags */
					value?: string | null;
					/** id of smart tags */
					id?: number | null;
				}> | null;
				rate_category?: SellsyJsonValue | null;
				/** Count of proposals */
				proposals?: number | null;
				/** Ids of the linked proposals, sorted by ascending id */
				proposals_ids?: Array<number> | null;
		  } & {
				/** Custom-fields values requested */
				custom_fields?: Array<
					| SellsySellsyParameterFragment19
					| SellsySellsyParameterFragment21
					| SellsySellsyParameterFragment24
					| SellsySellsyParameterFragment26
					| SellsySellsyParameterFragment28
					| SellsySellsyParameterFragment30
					| SellsySellsyParameterFragment32
					| SellsySellsyParameterFragment34
					| SellsySellsyParameterFragment36
					| SellsySellsyParameterFragment38
					| SellsySellsyParameterFragment40
					| SellsySellsyParameterFragment42
					| SellsySellsyParameterFragment44
					| SellsySellsyParameterFragment46
					| SellsySellsyParameterFragment48
					| SellsySellsyParameterFragment50
					| SellsySellsyParameterFragment52
				> | null;
		  })
		| null;
};

export type SellsySaleEmbedFragment1 = {
	/** Unique ID */
	id?: number | null;
	type?: string | null;
	/** Company name */
	name?: string | null;
	/** Company email */
	email?: string | null;
	/** Company website */
	website?: string | null;
	/** Company phone number */
	phone_number?: string | null;
	/** Company mobile number */
	mobile_number?: string | null;
	/** Company Fax number */
	fax_number?: string | null;
	legal_france?: SellsyCompanyFragment2 | null;
	/** Company Capital */
	capital?: string | null;
	/** Company reference */
	reference?: string | null;
	/** Note on company */
	note?: string | null;
	/** Auxiliary code */
	auxiliary_code?: string | null;
	social?: SellsyCompanyFragment3 | null;
	/** Company Rate category id */
	rate_category_id?: number | null;
	/** Main contact unique ID */
	main_contact_id?: number | null;
	/** Dunning contact unique ID */
	dunning_contact_id?: number | null;
	/** Invoicing contact unique ID */
	invoicing_contact_id?: number | null;
	/** Invoicing address unique ID */
	invoicing_address_id?: number | null;
	/** Delivery address unique ID */
	delivery_address_id?: number | null;
	/** Company accounting code id */
	accounting_code_id?: number | null;
	/** Company accouting purchase code id */
	accounting_purchase_code_id?: number | null;
	owner?: SellsyModelFragment4 | null;
	/** Datetime of creating company */
	created?: string | null;
	/** Datetime of the last update of the company */
	updated_at?: string | null;
	/** Status archived or not */
	is_archived?: boolean | null;
	/** Company business segment */
	business_segment?: {
		id?: number | null;
		label?: string | null;
	} | null;
	/** Number of employees of company */
	number_of_employees?: {
		id?: number | null;
		label?: string | null;
	} | null;
	/** Description of the company main activity */
	main_activity_description?: string | null;
	/** list of campaign type subcribed */
	marketing_campaigns_subscriptions?: Array<string> | null;
	/** Default e-invoicing routing address identifier */
	einvoicing_electronic_address?: string | null;
};

/** Payment methods of document */
export type SellsySaleEmbedFragment107 = Array<{
	/** Payment method identifier */
	id?: number | null;
	/** Payment method label */
	label?: string | null;
	/** Payment method system code */
	code?: string | null;
}>;

/** Document settings detail */
export type SellsySaleEmbedFragment108 = {
	/** Payment settings detail */
	payments?: {
		payment_modules?: Array<string> | null;
		direct_debit_module?: string | null;
	} | null;
	/** PDF generation option */
	pdf_display?: {
		/** Deprecated field: vat mention is now always shown on PDF */
		show_vat_mention?: boolean | null;
		/** Show bank account information */
		show_bank_account?: boolean | null;
		/** Show check label information */
		show_check_label?: boolean | null;
		/** Show contact name */
		show_contact_name?: boolean | null;
		/** Show siret */
		show_siret?: boolean | null;
		/** Show siren */
		show_siren?: boolean | null;
		/** Show vat number */
		show_vat_number?: boolean | null;
		/** Show company reference */
		show_company_reference?: boolean | null;
		/** Show payment methods */
		show_payment_methods?: boolean | null;
		/** Show payment terms */
		show_payment_terms?: boolean | null;
		/** Show payment deadlines */
		show_payment_deadlines?: boolean | null;
		/** Show company phone number */
		show_company_phone_number?: boolean | null;
		/** Show delivery address */
		show_delivery_address?: boolean | null;
		/** Show barcode values */
		show_barcode_values?: boolean | null;
		/** Show barcode image */
		show_barcode_images?: boolean | null;
		/** Show reference column */
		show_reference_column?: boolean | null;
		/** Show quantity column */
		show_quantity_column?: boolean | null;
		/** Show image column */
		show_image_column?: boolean | null;
		/** Show unit cost column */
		show_unit_cost_column?: boolean | null;
		/** Show amount excluding tax column */
		show_amount_column?: boolean | null;
		/** Show taxes column */
		show_taxes_column?: boolean | null;
		/** Show discount column */
		show_discount_column?: boolean | null;
		/** Show legal text dedicated to European VAT */
		show_vat_law_text?: boolean | null;
		/** Show legal text on late payment interests */
		show_late_penalty_warning_text?: boolean | null;
		/** Show the early payment discount mention */
		show_early_payment_discount_mention?: boolean | null;
		/** Show sale type column on documents */
		show_sale_type?: boolean | null;
		/** Show terms and conditions text page */
		show_terms_and_conditions_text?: boolean | null;
	} | null;
	/** Shipping settings detail */
	shipping?: {
		/** Number of parcels */
		parcel_count?: number | null;
		/** Tracking URL */
		tracking_url?: string | null;
		/** Tracking number */
		tracking_number?: string | null;
	} | null;
	/** Assigned staff label displayed on document. */
	assigned_staff_label_id?: number | null;
};

export type SellsySaleEmbedFragment109 = SellsyJsonValue;

/** Describe opportunity object */
export type SellsySaleEmbedFragment111 = {
	/** Internal Opportunity ID */
	id?: number | null;
	/** External Opportunity ID */
	number?: string | null;
	/** Opportunity name */
	name?: string | null;
	/** Source of opportunity creation */
	source?: {
		id?: number | null;
		name?: string | null;
	} | null;
	/** Due date of the opportunity */
	due_date?: string | null;
	/** Creation date of the opportunity */
	created?: string | null;
	/** Date of last opportunity status update */
	updated_status?: string | null;
	/** Opportunity status */
	status?: string | null;
	/** Potential amount of the opportunity with the currency */
	amount?: {
		/** Amount */
		value?: string | null;
		/** Currency (ISO 4217) */
		currency?: string | null;
	} | null;
	/** Current pipeline */
	pipeline?: {
		id?: number | null;
		name?: string | null;
	} | null;
	/** Current step */
	step?: {
		id?: number | null;
		name?: string | null;
	} | null;
	/** Opportunity probability */
	probability?: number | null;
	/** Opportunity note */
	note?: string | null;
	/** Staff owning the opportunity */
	owner?: {
		id?: number | null;
		type?: string | null;
	} | null;
	/** Staff(s) ID assigned to the opportunity */
	assigned_staff_ids?: Array<number> | null;
	/** Contact(s) ID responsible for the opportunity */
	contact_ids?: Array<number> | null;
	/** Company linked to the opportunity */
	company_id?: number | null;
	/** Individual linked to the opportunity */
	individual_id?: number | null;
	/** Internal ID of the main opportunity document */
	main_doc_id?: number | null;
	related?: SellsyOpportunityUpdateFragment112 | null;
	_embed?: SellsyOpportunityItemFragment113 | null;
};

export type SellsySaleEmbedFragment13 = Array<{
	/** value of smart tags */
	value?: string | null;
	/** id of smart tags */
	id?: number | null;
}>;

export type SellsySaleEmbedFragment135 = {
	/** Terms of payment of document */
	payment_terms?:
		| ({
				/** Description payment configuration applied to the document */
				settings?: {
					/** Type of payment terms generation method */
					type?: string | null;
					/** Parameters of payment terms */
					value?: {
						/** Id of payment terms setting */
						id?: number | null;
						/** label of payment terms setting */
						label?: string | null;
						/** Number of days added to document date for determine the due date */
						x_days?: number | null;
						/** Does the due date have to be fixed to the end of the month? (After the addition of x_days) */
						end_of_month?: boolean | null;
						/** Can the due date be overwritten in addition to the parameters ? */
						override_date?: boolean | null;
					} | null;
				} | null;
		  } & {
				/** List of deadlines computed with the payment terms settings */
				computed_instalment_plan?: Array<{
					/** Due date */
					date?: string | null;
					/** Total amount */
					amount?: string | null;
					/** Additional information depending on the payment term */
					description?: string | null;
				}> | null;
		  })
		| null;
};

export type SellsySaleEmbedFragment136 = {
	/** Fiscal year's ID */
	id?: number | null;
	/** Start date of the fiscal yaer */
	start_at?: string | null;
	/** End date of the fiscal year */
	end_at?: string | null;
};

export type SellsySaleEmbedFragment18 = {
	/** Custom-fields values requested */
	custom_fields?: Array<
		| SellsySellsyParameterFragment19
		| SellsySellsyParameterFragment21
		| SellsySellsyParameterFragment24
		| SellsySellsyParameterFragment26
		| SellsySellsyParameterFragment28
		| SellsySellsyParameterFragment30
		| SellsySellsyParameterFragment32
		| SellsySellsyParameterFragment34
		| SellsySellsyParameterFragment36
		| SellsySellsyParameterFragment38
		| SellsySellsyParameterFragment40
		| SellsySellsyParameterFragment42
		| SellsySellsyParameterFragment44
		| SellsySellsyParameterFragment46
		| SellsySellsyParameterFragment48
		| SellsySellsyParameterFragment50
		| SellsySellsyParameterFragment52
	> | null;
};

export type SellsySaleEmbedFragment202 = {
	/** Description payment configuration applied to the document */
	settings?: {
		/** Type of payment terms generation method */
		type?: string | null;
		/** Parameters of payment terms */
		value?: {
			/** Id of payment terms setting */
			id?: number | null;
			/** label of payment terms setting */
			label?: string | null;
			/** Number of days added to document date for determine the due date */
			x_days?: number | null;
			/** Does the due date have to be fixed to the end of the month? (After the addition of x_days) */
			end_of_month?: boolean | null;
			/** Can the due date be overwritten in addition to the parameters ? */
			override_date?: boolean | null;
		} | null;
	} | null;
};

export type SellsySaleEmbedFragment5 = {
	share?: SellsyModelOneFragment6 | null;
};

export type SellsySaleEmbedFragment67 = {
	/** Unique ID */
	id?: number | null;
	type?: string | null;
	/** Individual contact lastname */
	last_name?: string | null;
	/** Individual contact firstname */
	first_name?: string | null;
	/** Civility of individual */
	civility?: string | null;
	/** Individual job title */
	position?: string | null;
	/** Individual email */
	email?: string | null;
	/** Individual website */
	website?: string | null;
	/** Phone number */
	phone_number?: string | null;
	/** Mobile number */
	mobile_number?: string | null;
	/** Fax number */
	fax_number?: string | null;
	/** Internal reference */
	reference?: string | null;
	/** Note on individual */
	note?: string | null;
	/** Auxiliary code */
	auxiliary_code?: string | null;
	social?: SellsyCompanyFragment3 | null;
	/** Rate category id */
	rate_category_id?: number | null;
	/** Main contact unique ID */
	main_contact_id?: number | null;
	/** Dunning contact unique ID */
	dunning_contact_id?: number | null;
	/** Invoicing contact unique ID */
	invoicing_contact_id?: number | null;
	/** Invoicing address unique ID */
	invoicing_address_id?: number | null;
	/** Delivery address unique ID */
	delivery_address_id?: number | null;
	/** Accounting code id */
	accounting_code_id?: number | null;
	/** Accouting purchase code id */
	accounting_purchase_code_id?: number | null;
	owner?: SellsyModelFragment4 | null;
	/** Datetime of creation */
	created?: string | null;
	/** Datetime of the last update of the individual */
	updated_at?: string | null;
	/** Status archived or not */
	is_archived?: boolean | null;
	/** list of campaign type subcribed */
	marketing_campaigns_subscriptions?: Array<string> | null;
	sync?: {
		/** Activate the mailchimp synchronization */
		mailchimp?: boolean | null;
		/** Activate the mailjet synchronization */
		mailjet?: boolean | null;
		/** Activate the simplemail synchronization */
		simplemail?: boolean | null;
	} | null;
};

export type SellsySaleEmbedFragment7 = {
	/** Unique ID */
	id?: number | null;
	/** Address name */
	name?: string | null;
	/** Address line one */
	address_line_1?: string | null;
	/** Address line two */
	address_line_2?: string | null;
	/** Address line three */
	address_line_3?: string | null;
	/** Address line four */
	address_line_4?: string | null;
	/** Address postal code */
	postal_code?: string | null;
	/** Address city name */
	city?: string | null;
	/** Address country */
	country?: string | null;
	/** Address country code */
	country_code?: string | null;
	is_invoicing_address?: boolean | null;
	is_delivery_address?: boolean | null;
	geocode?: {
		lat?: number | null;
		lng?: number | null;
	} | null;
};

export type SellsySaleEmbedFragment75 = {
	/** Currency Identifier */
	id?: number | null;
	/** Currency code (EUR, USD..) */
	code?: string | null;
	/** Currency symbol (€, $) */
	symbol?: string | null;
	/** Is default currency? */
	is_default?: boolean | null;
};

/** Electronic invoicing routing address listed in the French electronic invoicing directory. */
export type SellsyScanFetchFragment8 = {
	/** Routing address identifier. */
	id?: string | null;
	/** Whether the routing address is active. */
	is_active?: boolean | null;
};

/** Search Result Object */
export type SellsySearchResult = Array<
	| ({
			/** Unique ID */
			id?: string | null;
			/** Main object */
			object?: {
				type?: string | null;
				id?: number | null;
				sub_type?: string | null;
			} | null;
			owner?: SellsyModelFragment4 | null;
			/** Created datetime of object */
			created?: string | null;
			/** updated datetime of object */
			updated?: string | null;
			/** Status archived or not */
			is_archived?: boolean | null;
	  } & {
			/** Company name */
			name?: string | null;
			/** Company mobile number */
			mobile_number?: string | null;
			/** Company fax number */
			fax_number?: string | null;
			/** Company phone number */
			phone_number?: string | null;
			email?: string | null;
			invoicing_address?: {
				/** Unique ID */
				id?: number | null;
				/** Address line one */
				address_line_1?: string | null;
				/** Address line two */
				address_line_2?: string | null;
				/** Address line three */
				address_line_3?: string | null;
				/** Address line four */
				address_line_4?: string | null;
				/** Address postal code */
				postal_code?: string | null;
				/** Address city name */
				city?: string | null;
				/** Address country code */
				country_code?: string | null;
			} | null;
			delivery_address?: SellsySearchResultFragment171 | null;
			/** Company's main contact */
			main_contact?: {
				/** contact identifier */
				id?: number | null;
				/** Contact last name */
				last_name?: string | null;
				/** Contact first name */
				first_name?: string | null;
				/** Civility of individual */
				civility?: string | null;
			} | null;
			/** Company reference */
			reference?: string | null;
	  })
	| (SellsySearchResultFragment172 & {
			/** Individual first name */
			first_name?: string | null;
			/** Individual last name */
			last_name?: string | null;
			/** Civility of individual */
			civility?: string | null;
			/** Individual mobile number */
			mobile_number?: string | null;
			/** Individual fax number */
			fax_number?: string | null;
			/** Individual phone number */
			phone_number?: string | null;
			email?: string | null;
			invoicing_address?: SellsySearchResultFragment171 | null;
			delivery_address?: SellsySearchResultFragment171 | null;
			/** Individual reference */
			reference?: string | null;
	  })
	| (SellsySearchResultFragment172 & {
			/** Opportunity ident */
			number?: string | null;
			/** Opportunity name */
			name?: string | null;
			/** Opportunity status */
			status?: string | null;
			/** potential amount non formatted */
			amount?: number | null;
			related?:
				| ({
						id?: number | null;
				  } & (
						| {
								/** company name */
								name?: string | null;
								type?: string | null;
						  }
						| {
								type?: string | null;
								/** Individual first name */
								first_name?: string | null;
								/** Individual last name */
								last_name?: string | null;
								/** Civility of linked contact */
								civility?: string | null;
						  }
				  ))
				| null;
	  })
	| (SellsySearchResultFragment172 & {
			/** Contact first name */
			first_name?: string | null;
			/** Contact last name */
			last_name?: string | null;
			/** Civility of contact */
			civility?: string | null;
			/** Contact email */
			email?: string | null;
			/** Contact phone number */
			phone_number?: string | null;
			/** Contact mobile number */
			mobile_number?: string | null;
			/** Contact fax number */
			fax_number?: string | null;
			/** Contact job */
			position?: string | null;
			companies?: Array<{
				/** Company name */
				name?: string | null;
				/** Company id */
				id?: number | null;
			}> | null;
			invoicing_address?: SellsySearchResultFragment171 | null;
			delivery_address?: SellsySearchResultFragment171 | null;
	  })
	| (SellsySearchResultFragment172 & {
			/** Purchase status */
			status?: string | null;
			/** E-invoicing lifecycle status code. Present only for electronic documents, absent otherwise. */
			einvoicing_status?: number | null;
			/** Localized label of the e-invoicing lifecycle status. Present only for electronic documents, absent otherwise. */
			einvoicing_status_label?: string | null;
			/** Purchase number */
			number?: string | null;
			/** Purchase external number */
			external_number?: string | null;
			/** Purchase subject */
			name?: string | null;
			/** Total purchase amount, taxes included */
			amount?: number | null;
			/** Purchase currency */
			currency?: string | null;
			related?:
				| ({
						id?: number | null;
				  } & (
						| {
								/** company name */
								name?: string | null;
								type?: string | null;
						  }
						| {
								type?: string | null;
								/** Individual first name */
								first_name?: string | null;
								/** Individual last name */
								last_name?: string | null;
								/** Civility of linked contact */
								civility?: string | null;
						  }
				  ))
				| null;
	  })
	| (SellsySearchResultFragment172 & {
			/** Item number */
			number?: string | null;
			/** item name */
			name?: string | null;
			/** Item description */
			description?: string | null;
	  })
	| (SellsySearchResultFragment172 & {
			/** Item declination number */
			number?: string | null;
			/** item declination name */
			name?: string | null;
			/** Item declination description */
			description?: string | null;
			/** Original item related to this declination */
			related?: {
				id?: number | null;
				number?: string | null;
				name?: string | null;
			} | null;
	  })
	| (SellsySearchResultFragment172 & {
			/** Document status */
			status?: string | null;
			/** E-invoicing lifecycle status code. Present only for electronic documents, absent otherwise. */
			einvoicing_status?: number | null;
			/** Localized label of the e-invoicing lifecycle status. Present only for electronic documents, absent otherwise. */
			einvoicing_status_label?: string | null;
			/** Document number */
			number?: string | null;
			/** Document subject */
			name?: string | null;
			/** Total amount of document, taxes include */
			amount?: number | null;
			/** Document currency */
			currency?: string | null;
			related?:
				| ({
						id?: number | null;
				  } & (
						| {
								/** company name */
								name?: string | null;
								type?: string | null;
						  }
						| {
								type?: string | null;
								/** Individual first name */
								first_name?: string | null;
								/** Individual last name */
								last_name?: string | null;
								/** Civility of linked contact */
								civility?: string | null;
						  }
				  ))
				| null;
	  })
	| (SellsySearchResultFragment172 & {
			/** Staff's first name */
			first_name?: string | null;
			/** Staff's last name */
			last_name?: string | null;
			/** Staff's phone number */
			phone_number?: string | null;
			/** Staff's mobile number */
			mobile_number?: string | null;
			/** Staff's status */
			blocked?: boolean | null;
			/** Staff's email */
			email?: string | null;
			/** Staff's job */
			position?: string | null;
	  })
	| (SellsySearchResultFragment172 & {
			/** Ticket status */
			status?: string | null;
			/** Ticket subject */
			subject?: string | null;
			/** Ticket reference */
			index?: string | null;
			related?: Array<string> | null;
	  })
	| (SellsySearchResultFragment172 & {
			/** Redactor status */
			status?: string | null;
			/** Redactor step */
			step?: string | null;
			/** Redactor ident */
			ident?: string | null;
			related?: Array<string> | null;
	  })
	| (SellsySearchResultFragment172 & {
			/** Redactor template name */
			name?: string | null;
			/** Redactor template related object */
			related_object?: string | null;
			/** Redactor template linked object */
			linked_object?: string | null;
	  })
>;

/** Search Result Aggregations */
export type SellsySearchResultAggregations = {
	/** Count the number of objects by type */
	count_by_type?: {
		/** The 1st value corresponds to active objects, the 2nd to achived objects */
		company?: Array<number> | null;
		individual?: SellsySearchResultAggregationsFragment173 | null;
		contact?: SellsySearchResultAggregationsFragment173 | null;
		opportunity?: SellsySearchResultAggregationsFragment173 | null;
		purchase?: SellsySearchResultAggregationsFragment173 | null;
		item?: SellsySearchResultAggregationsFragment173 | null;
		declination?: SellsySearchResultAggregationsFragment173 | null;
		document?: SellsySearchResultAggregationsFragment173 | null;
		staff?: SellsySearchResultAggregationsFragment173 | null;
		ticket?: SellsySearchResultAggregationsFragment173 | null;
		redactor?: SellsySearchResultAggregationsFragment173 | null;
	} | null;
};

/** The 1st value corresponds to active objects, the 2nd to achived objects */
export type SellsySearchResultAggregationsFragment173 = Array<number>;

export type SellsySearchResultFragment171 = {
	/** Unique ID */
	id?: number | null;
	/** Address line one */
	address_line_1?: string | null;
	/** Address line two */
	address_line_2?: string | null;
	/** Address line three */
	address_line_3?: string | null;
	/** Address line four */
	address_line_4?: string | null;
	/** Address postal code */
	postal_code?: string | null;
	/** Address city name */
	city?: string | null;
	/** Address country code */
	country_code?: string | null;
} | null;

export type SellsySearchResultFragment172 = {
	/** Unique ID */
	id?: string | null;
	/** Main object */
	object?: {
		type?: string | null;
		id?: number | null;
		sub_type?: string | null;
	} | null;
	owner?: SellsyModelFragment4 | null;
	/** Created datetime of object */
	created?: string | null;
	/** updated datetime of object */
	updated?: string | null;
	/** Status archived or not */
	is_archived?: boolean | null;
};

/** Optional objects added through the embed parameter */
export type SellsySellsyParameterFragment16 = SellsySaleEmbedFragment5 & {
	/** Invocing address */
	invoicing_address?: SellsySaleEmbedFragment7 | null;
	/** Delivery address */
	delivery_address?: SellsySaleEmbedFragment7 | null;
	/** Electronic invoicing status from the French electronic invoicing directory. */
	e_invoicing?: {
		/** Registration status of the entity in the French e-invoicing directory. - `unregistered`: Not registered in the e-invoicing directory. - `registered_active`: Registered with a valid e-invoicing routing address. - `registered_inactive`: Registered but without a valid e-invoicing routing address. -… */
		einvoicing_status?: string | null;
		/** E-invoicing routing addresses listed for the company in the French e-invoicing directory. Null when no routing address is available. */
		einvoicing_electronic_addresses?: Array<SellsyScanFetchFragment8> | null;
	} | null;
	/** Main contact */
	main_contact?: SellsyOpportunityItemFragment9 | null;
	/** Dunning contact */
	dunning_contact?: SellsyOpportunityItemFragment9 | null;
	/** Invoicing contact */
	invoicing_contact?: SellsyOpportunityItemFragment9 | null;
	/** Count of opportunities */
	opportunities?: number | null;
	/** Count of estimates */
	estimates?: number | null;
	/** Count of invoices */
	invoices?: number | null;
	/** Count of orders */
	orders?: number | null;
	/** Count of deliveries */
	deliveries?: number | null;
	/** Count of proposals */
	proposals?: number | null;
	/** Ids of the linked proposals, sorted by ascending id */
	proposals_ids?: Array<number> | null;
	/** Company acl */
	acl?: SellsyActivityFragment17 | null;
	/** Smart-tags linked */
	smart_tags?: SellsySaleEmbedFragment13 | null;
	owner?: (SellsyActivityFragment14 & Record<string, SellsyJsonValue>) | null;
} & SellsySaleEmbedFragment18;

export type SellsySellsyParameterFragment19 =
	| (SellsySellsyParameterFragment20 & {
			/** Value of custom field */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment20 = {
	/** Customfield id */
	id?: number | null;
	/** Name of custom field */
	name?: string | null;
	/** Machine name of custom field */
	code?: string | null;
	/** Description of custom field */
	description?: string | null;
	/** Custom field must be completed or not */
	mandatory?: boolean | null;
	/** Rank of custom field in group */
	rank?: number | null;
	/** List of objects the custom field can be used on */
	related_object?: Array<string> | null;
	/** Full custom field group object */
	customfield_group?: {
		/** Group id */
		id?: number | null;
		/** Group name */
		name?: string | null;
		/** Group code */
		code?: string | null;
		/** Group is open by default or not */
		open_by_default?: boolean | null;
	} | null;
	/** Custom field is displayed on PDF or not */
	show_on_pdf?: boolean | null;
} & {
	/** Simple text */
	type?: string | null;
	/** Field type parameters */
	parameters?: {
		/** Default value */
		default_value?: string | null;
		/** Min characters */
		char_min?: number | null;
		/** Max characters */
		char_max?: number | null;
	} | null;
};

export type SellsySellsyParameterFragment21 =
	| (SellsySellsyParameterFragment22 & {
			/** Value of custom field */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment22 =
	SellsySellsyParameterFragment23 & {
		/** Rich text */
		type?: string | null;
		/** Field type parameters */
		parameters?: {
			/** Default value */
			default_value?: string | null;
			/** Min characters */
			char_min?: number | null;
			/** Max characters */
			char_max?: number | null;
		} | null;
	};

export type SellsySellsyParameterFragment23 = {
	/** Customfield id */
	id?: number | null;
	/** Name of custom field */
	name?: string | null;
	/** Machine name of custom field */
	code?: string | null;
	/** Description of custom field */
	description?: string | null;
	/** Custom field must be completed or not */
	mandatory?: boolean | null;
	/** Rank of custom field in group */
	rank?: number | null;
	/** List of objects the custom field can be used on */
	related_object?: Array<string> | null;
	/** Full custom field group object */
	customfield_group?: {
		/** Group id */
		id?: number | null;
		/** Group name */
		name?: string | null;
		/** Group code */
		code?: string | null;
		/** Group is open by default or not */
		open_by_default?: boolean | null;
	} | null;
	/** Custom field is displayed on PDF or not */
	show_on_pdf?: boolean | null;
};

export type SellsySellsyParameterFragment24 =
	| (SellsySellsyParameterFragment25 & {
			/** Email */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment25 =
	SellsySellsyParameterFragment23 & {
		/** Email address */
		type?: string | null;
		/** Field type parameters */
		parameters?: {
			/** Default value */
			default_value?: string | null;
		} | null;
	};

export type SellsySellsyParameterFragment26 =
	| (SellsySellsyParameterFragment27 & {
			/** URL */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment27 =
	SellsySellsyParameterFragment23 & {
		/** Url */
		type?: string | null;
		/** Field type parameters */
		parameters?: {
			/** Default value */
			default_value?: string | null;
		} | null;
	};

export type SellsySellsyParameterFragment28 =
	| (SellsySellsyParameterFragment29 & {
			/** Value of custom field, numeric value */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment29 =
	SellsySellsyParameterFragment23 & {
		/** Numeric value */
		type?: string | null;
		/** Field type parameters */
		parameters?: {
			/** Default value, numeric value only */
			default_value?: string | null;
			/** Min value, numeric value only */
			min_value?: string | null;
			/** Max value, numeric value only */
			max_value?: string | null;
		} | null;
	};

export type SellsySellsyParameterFragment30 =
	| (SellsySellsyParameterFragment31 & {
			/** Date */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment31 =
	SellsySellsyParameterFragment23 & {
		/** Date */
		type?: string | null;
		/** Field type parameters */
		parameters?: {
			/** Min date */
			min_date?: string | null;
			/** Max date */
			max_date?: string | null;
		} | null;
	};

export type SellsySellsyParameterFragment32 =
	| (SellsySellsyParameterFragment33 & {
			/** Time */
			value?: string | null;
	  })
	| null;

export type SellsySellsyParameterFragment33 =
	SellsySellsyParameterFragment23 & {
		/** Time */
		type?: string | null;
		/** Field type parameters */
		parameters?: {
			/** Min hour */
			min_hour?: string | null;
			/** Max hour */
			max_hour?: string | null;
		} | null;
	};

export type SellsySellsyParameterFragment34 =
	| (SellsySellsyParameterFragment35 & {
			value?: {
				/** Amount, numeric value */
				amount?: string | null;
				/** Currency (ISO 4217) */
				currency?: string | null;
			} | null;
	  })
	| null;

export type SellsySellsyParameterFragment35 =
	SellsySellsyParameterFragment23 & {
		/** Amount with currency */
		type?: string | null;
		/** Field type parameters */
		parameters?: {
			/** Default value, numeric value only */
			default_value?: string | null;
			/** Min value, numeric value only */
			min_value?: string | null;
			/** Max value, numeric value only */
			max_value?: string | null;
			/** Currency (ISO 4217) */
			currency?: string | null;
		} | null;
	};

export type SellsySellsyParameterFragment36 =
	| (SellsySellsyParameterFragment37 & {
			value?: {
				/** Value of custom field, numeric value */
				number?: string | null;
				/** Unit ID */
				unit_id?: number | null;
			} | null;
	  })
	| null;

export type SellsySellsyParameterFragment37 =
	SellsySellsyParameterFragment23 & {
		/** Numeric field with unit */
		type?: string | null;
		/** Field type parameters */
		parameters?: {
			/** Default value, numeric value only */
			default_value?: string | null;
			/** Min value, numeric value only */
			min_value?: string | null;
			/** Max value, numeric value only */
			max_value?: string | null;
			/** Type of unit */
			unit?: string | null;
		} | null;
	};

export type SellsySellsyParameterFragment38 =
	| (SellsySellsyParameterFragment39 & {
			/** Selected choice */
			value?: number | null;
	  })
	| null;

export type SellsySellsyParameterFragment39 =
	SellsySellsyParameterFragment23 & {
		/** Radio button */
		type?: string | null;
		/** Available values list */
		parameters?: {
			/** Values list */
			items?: Array<{
				/** Id of label */
				id?: number | null;
				/** Label of checkbox item */
				label?: string | null;
				/** Checked */
				checked?: boolean | null;
				/** Rank of item */
				rank?: number | null;
			}> | null;
		} | null;
	};

export type SellsySellsyParameterFragment40 =
	| (SellsySellsyParameterFragment41 & {
			/** Value of custom field */
			value?: number | null;
	  })
	| null;

export type SellsySellsyParameterFragment41 =
	SellsySellsyParameterFragment23 & {
		/** Select */
		type?: string | null;
		/** Available values list */
		parameters?: {
			/** Values list */
			items?: Array<{
				/** Id of label */
				id?: number | null;
				/** Label of checkbox item */
				label?: string | null;
				/** Checked */
				checked?: boolean | null;
				/** Rank of item */
				rank?: number | null;
			}> | null;
		} | null;
	};

export type SellsySellsyParameterFragment42 =
	| (SellsySellsyParameterFragment43 & {
			/** List of selected choice */
			value?: Array<number> | null;
	  })
	| null;

export type SellsySellsyParameterFragment43 =
	SellsySellsyParameterFragment23 & {
		/** Multiple choice */
		type?: string | null;
		/** Available values list */
		parameters?: {
			/** Number minimum of checked values */
			min?: number | null;
			/** Number maximum of checked values */
			max?: number | null;
			/** Values list */
			items?: Array<{
				/** Id of label */
				id?: number | null;
				/** Label of checkbox item */
				label?: string | null;
				/** Checked */
				checked?: boolean | null;
				/** Rank of item */
				rank?: number | null;
			}> | null;
		} | null;
	};

export type SellsySellsyParameterFragment44 =
	| (SellsySellsyParameterFragment45 & {
			/** Value of custom field */
			value?: boolean | null;
	  })
	| null;

export type SellsySellsyParameterFragment45 =
	SellsySellsyParameterFragment23 & {
		/** Yes / No */
		type?: string | null;
		/** Field type parameters */
		parameters?: {
			/** Default value */
			default_value?: boolean | null;
		} | null;
	};

export type SellsySellsyParameterFragment46 =
	| (SellsySellsyParameterFragment47 & {
			/** List of company/inviduals */
			value?: Array<{
				/** company/individual's type */
				type?: string | null;
				/** company/individual's ID */
				id?: number | null;
			}> | null;
			_embed?: {
				value_details?: Array<
					| {
							/** company's ID */
							id?: number | null;
							/** company's name */
							name?: string | null;
							/** company type */
							type?: string | null;
					  }
					| {
							/** individual's ID */
							id?: number | null;
							/** individual's first name */
							first_name?: string | null;
							/** individual's last name */
							last_name?: string | null;
							/** individual's type */
							type?: string | null;
					  }
				> | null;
			} | null;
	  })
	| null;

export type SellsySellsyParameterFragment47 =
	SellsySellsyParameterFragment23 & {
		/** Client/Prospect/Supplier */
		type?: string | null;
		/** Custom settings for this field type */
		parameters?: {
			/** Between 1 and 10 */
			number_of_values?: number | null;
			/** Enabled for client-type companies */
			client?: boolean | null;
			/** Enabled for prospect-type companies */
			prospect?: boolean | null;
			/** Enabled for supplier-type companies */
			supplier?: boolean | null;
			/** Add address information on PDFs */
			address_on_pdf?: boolean | null;
			/** Add email information on PDFs */
			email_on_pdf?: boolean | null;
			/** Add phone information on PDFs */
			phone_on_pdf?: boolean | null;
			/** Add mobile information on PDFs */
			mobile_on_pdf?: boolean | null;
		} | null;
	};

export type SellsySellsyParameterFragment48 =
	| (SellsySellsyParameterFragment49 & {
			/** List of Contact IDs */
			value?: Array<number> | null;
			_embed?: {
				value_details?: Array<{
					/** contact's ID */
					id?: number | null;
					/** contact's first name */
					first_name?: string | null;
					/** contact's last name */
					last_name?: string | null;
				}> | null;
			} | null;
	  })
	| null;

export type SellsySellsyParameterFragment49 =
	SellsySellsyParameterFragment23 & {
		/** Contact */
		type?: string | null;
		/** Custom settings for this field type */
		parameters?: {
			/** Between 1 and 10 */
			number_of_values?: number | null;
			/** Add address information on PDFs */
			address_on_pdf?: boolean | null;
			/** Add email information on PDFs */
			email_on_pdf?: boolean | null;
			/** Add phone information on PDFs */
			phone_on_pdf?: boolean | null;
			/** Add mobile information on PDFs */
			mobile_on_pdf?: boolean | null;
		} | null;
	};

export type SellsySellsyParameterFragment50 =
	| (SellsySellsyParameterFragment51 & {
			/** List of Staff IDs */
			value?: Array<number> | null;
			_embed?: {
				value_details?: Array<{
					/** staff's ID */
					id?: number | null;
					/** staff's first name */
					first_name?: string | null;
					/** staff's last name */
					last_name?: string | null;
				}> | null;
			} | null;
	  })
	| null;

export type SellsySellsyParameterFragment51 =
	SellsySellsyParameterFragment23 & {
		/** Staff member */
		type?: string | null;
		/** Custom settings for this field type */
		parameters?: {
			/** Between 1 and 10 */
			number_of_values?: number | null;
			/** Add email information on PDFs */
			email_on_pdf?: boolean | null;
			/** Add phone information on PDFs */
			phone_on_pdf?: boolean | null;
			/** Add mobile information on PDFs */
			mobile_on_pdf?: boolean | null;
		} | null;
	};

export type SellsySellsyParameterFragment52 =
	| (SellsySellsyParameterFragment53 & {
			/** List of Item IDs */
			value?: Array<number> | null;
			_embed?: {
				value_details?: Array<{
					/** company's ID */
					id?: number | null;
					/** product/service's number */
					number?: string | null;
					/** product/service's name */
					name?: string | null;
				}> | null;
			} | null;
	  })
	| null;

export type SellsySellsyParameterFragment53 =
	SellsySellsyParameterFragment23 & {
		/** Products/services */
		type?: string | null;
		/** Custom settings for this field type */
		parameters?: {
			/** Between 1 and 10 */
			number_of_values?: number | null;
			/** Enabled for product-type items */
			product?: boolean | null;
			/** Enabled for service-type items */
			service?: boolean | null;
		} | null;
	};

export type SellsySellsyParameterFragment55 = SellsySaleEmbedFragment1 & {
	_embed?:
		| (SellsySaleEmbedFragment5 & {
				/** Invocing address */
				invoicing_address?: SellsySaleEmbedFragment7 | null;
				/** Delivery address */
				delivery_address?: SellsySaleEmbedFragment7 | null;
				/** Electronic invoicing status from the French electronic invoicing directory. */
				e_invoicing?: {
					/** Registration status of the entity in the French e-invoicing directory. - `unregistered`: Not registered in the e-invoicing directory. - `registered_active`: Registered with a valid e-invoicing routing address. - `registered_inactive`: Registered but without a valid e-invoicing routing address. -… */
					einvoicing_status?: string | null;
					/** E-invoicing routing addresses listed for the company in the French e-invoicing directory. Null when no routing address is available. */
					einvoicing_electronic_addresses?: Array<SellsyScanFetchFragment8> | null;
				} | null;
				/** Main contact */
				main_contact?: SellsyOpportunityItemFragment9 | null;
				/** Dunning contact */
				dunning_contact?: SellsyOpportunityItemFragment9 | null;
				/** Invoicing contact */
				invoicing_contact?: SellsyOpportunityItemFragment9 | null;
				/** Count of opportunities */
				opportunities?: number | null;
				/** Count of estimates */
				estimates?: number | null;
				/** Count of invoices */
				invoices?: number | null;
				/** Count of orders */
				orders?: number | null;
				/** Count of deliveries */
				deliveries?: number | null;
				/** Count of proposals */
				proposals?: number | null;
				/** Ids of the linked proposals, sorted by ascending id */
				proposals_ids?: Array<number> | null;
				/** Company acl */
				acl?: SellsyActivityFragment17 | null;
				/** Smart-tags linked */
				smart_tags?: SellsySaleEmbedFragment13 | null;
				owner?:
					| (SellsyActivityFragment14 & Record<string, SellsyJsonValue>)
					| null;
		  } & SellsySaleEmbedFragment18)
		| null;
};

export type SellsySellsyParameterFragment58 = Array<{
	/** value of smart tags */
	value?: string | null;
	/** id of smart tags */
	id?: number | null;
}>;

export type SellsySellsyParameterFragment59 =
	| ({
			/** Customfield id */
			id?: number | null;
			/** Name of custom field */
			name?: string | null;
			/** Machine name of custom field */
			code?: string | null;
			/** Description of custom field */
			description?: string | null;
			/** Custom field must be completed or not */
			mandatory?: boolean | null;
			/** Rank of custom field in group */
			rank?: number | null;
			/** List of objects the custom field can be used on */
			related_object?: Array<string> | null;
			/** Full custom field group object */
			customfield_group?: {
				/** Group id */
				id?: number | null;
				/** Group name */
				name?: string | null;
				/** Group code */
				code?: string | null;
				/** Group is open by default or not */
				open_by_default?: boolean | null;
			} | null;
			/** Custom field is displayed on PDF or not */
			show_on_pdf?: boolean | null;
	  } & {
			/** Simple text */
			type?: string | null;
			/** Field type parameters */
			parameters?: {
				/** Default value */
				default_value?: string | null;
				/** Min characters */
				char_min?: number | null;
				/** Max characters */
				char_max?: number | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Rich text */
			type?: string | null;
			/** Field type parameters */
			parameters?: {
				/** Default value */
				default_value?: string | null;
				/** Min characters */
				char_min?: number | null;
				/** Max characters */
				char_max?: number | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Email address */
			type?: string | null;
			/** Field type parameters */
			parameters?: {
				/** Default value */
				default_value?: string | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Url */
			type?: string | null;
			/** Field type parameters */
			parameters?: {
				/** Default value */
				default_value?: string | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Numeric value */
			type?: string | null;
			/** Field type parameters */
			parameters?: {
				/** Default value, numeric value only */
				default_value?: string | null;
				/** Min value, numeric value only */
				min_value?: string | null;
				/** Max value, numeric value only */
				max_value?: string | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Date */
			type?: string | null;
			/** Field type parameters */
			parameters?: {
				/** Min date */
				min_date?: string | null;
				/** Max date */
				max_date?: string | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Time */
			type?: string | null;
			/** Field type parameters */
			parameters?: {
				/** Min hour */
				min_hour?: string | null;
				/** Max hour */
				max_hour?: string | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Amount with currency */
			type?: string | null;
			/** Field type parameters */
			parameters?: {
				/** Default value, numeric value only */
				default_value?: string | null;
				/** Min value, numeric value only */
				min_value?: string | null;
				/** Max value, numeric value only */
				max_value?: string | null;
				/** Currency (ISO 4217) */
				currency?: string | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Numeric field with unit */
			type?: string | null;
			/** Field type parameters */
			parameters?: {
				/** Default value, numeric value only */
				default_value?: string | null;
				/** Min value, numeric value only */
				min_value?: string | null;
				/** Max value, numeric value only */
				max_value?: string | null;
				/** Type of unit */
				unit?: string | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Radio button */
			type?: string | null;
			/** Available values list */
			parameters?: {
				/** Values list */
				items?: Array<{
					/** Id of label */
					id?: number | null;
					/** Label of checkbox item */
					label?: string | null;
					/** Checked */
					checked?: boolean | null;
					/** Rank of item */
					rank?: number | null;
				}> | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Select */
			type?: string | null;
			/** Available values list */
			parameters?: {
				/** Values list */
				items?: Array<{
					/** Id of label */
					id?: number | null;
					/** Label of checkbox item */
					label?: string | null;
					/** Checked */
					checked?: boolean | null;
					/** Rank of item */
					rank?: number | null;
				}> | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Multiple choice */
			type?: string | null;
			/** Available values list */
			parameters?: {
				/** Number minimum of checked values */
				min?: number | null;
				/** Number maximum of checked values */
				max?: number | null;
				/** Values list */
				items?: Array<{
					/** Id of label */
					id?: number | null;
					/** Label of checkbox item */
					label?: string | null;
					/** Checked */
					checked?: boolean | null;
					/** Rank of item */
					rank?: number | null;
				}> | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Yes / No */
			type?: string | null;
			/** Field type parameters */
			parameters?: {
				/** Default value */
				default_value?: boolean | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Client/Prospect/Supplier */
			type?: string | null;
			/** Custom settings for this field type */
			parameters?: {
				/** Between 1 and 10 */
				number_of_values?: number | null;
				/** Enabled for client-type companies */
				client?: boolean | null;
				/** Enabled for prospect-type companies */
				prospect?: boolean | null;
				/** Enabled for supplier-type companies */
				supplier?: boolean | null;
				/** Add address information on PDFs */
				address_on_pdf?: boolean | null;
				/** Add email information on PDFs */
				email_on_pdf?: boolean | null;
				/** Add phone information on PDFs */
				phone_on_pdf?: boolean | null;
				/** Add mobile information on PDFs */
				mobile_on_pdf?: boolean | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Contact */
			type?: string | null;
			/** Custom settings for this field type */
			parameters?: {
				/** Between 1 and 10 */
				number_of_values?: number | null;
				/** Add address information on PDFs */
				address_on_pdf?: boolean | null;
				/** Add email information on PDFs */
				email_on_pdf?: boolean | null;
				/** Add phone information on PDFs */
				phone_on_pdf?: boolean | null;
				/** Add mobile information on PDFs */
				mobile_on_pdf?: boolean | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Staff member */
			type?: string | null;
			/** Custom settings for this field type */
			parameters?: {
				/** Between 1 and 10 */
				number_of_values?: number | null;
				/** Add email information on PDFs */
				email_on_pdf?: boolean | null;
				/** Add phone information on PDFs */
				phone_on_pdf?: boolean | null;
				/** Add mobile information on PDFs */
				mobile_on_pdf?: boolean | null;
			} | null;
	  })
	| (SellsySellsyParameterFragment23 & {
			/** Products/services */
			type?: string | null;
			/** Custom settings for this field type */
			parameters?: {
				/** Between 1 and 10 */
				number_of_values?: number | null;
				/** Enabled for product-type items */
				product?: boolean | null;
				/** Enabled for service-type items */
				service?: boolean | null;
			} | null;
	  });

export type SellsySellsyParameterFragment62 =
	| (SellsySellsyParameterFragment20 & {
			/** Value of custom field */
			value?: string | null;
	  })
	| null
	| (SellsySellsyParameterFragment22 & {
			/** Value of custom field */
			value?: string | null;
	  })
	| null
	| (SellsySellsyParameterFragment25 & {
			/** Email */
			value?: string | null;
	  })
	| null
	| (SellsySellsyParameterFragment27 & {
			/** URL */
			value?: string | null;
	  })
	| null
	| (SellsySellsyParameterFragment29 & {
			/** Value of custom field, numeric value */
			value?: string | null;
	  })
	| null
	| (SellsySellsyParameterFragment31 & {
			/** Date */
			value?: string | null;
	  })
	| null
	| (SellsySellsyParameterFragment33 & {
			/** Time */
			value?: string | null;
	  })
	| null
	| (SellsySellsyParameterFragment35 & {
			value?: {
				/** Amount, numeric value */
				amount?: string | null;
				/** Currency (ISO 4217) */
				currency?: string | null;
			} | null;
	  })
	| null
	| (SellsySellsyParameterFragment37 & {
			value?: {
				/** Value of custom field, numeric value */
				number?: string | null;
				/** Unit ID */
				unit_id?: number | null;
			} | null;
	  })
	| null
	| (SellsySellsyParameterFragment39 & {
			/** Selected choice */
			value?: number | null;
	  })
	| null
	| (SellsySellsyParameterFragment41 & {
			/** Value of custom field */
			value?: number | null;
	  })
	| null
	| (SellsySellsyParameterFragment43 & {
			/** List of selected choice */
			value?: Array<number> | null;
	  })
	| null
	| (SellsySellsyParameterFragment45 & {
			/** Value of custom field */
			value?: boolean | null;
	  })
	| null
	| (SellsySellsyParameterFragment47 & {
			/** List of company/inviduals */
			value?: Array<{
				/** company/individual's type */
				type?: string | null;
				/** company/individual's ID */
				id?: number | null;
			}> | null;
			_embed?: {
				value_details?: Array<
					| {
							/** company's ID */
							id?: number | null;
							/** company's name */
							name?: string | null;
							/** company type */
							type?: string | null;
					  }
					| {
							/** individual's ID */
							id?: number | null;
							/** individual's first name */
							first_name?: string | null;
							/** individual's last name */
							last_name?: string | null;
							/** individual's type */
							type?: string | null;
					  }
				> | null;
			} | null;
	  })
	| null
	| (SellsySellsyParameterFragment49 & {
			/** List of Contact IDs */
			value?: Array<number> | null;
			_embed?: {
				value_details?: Array<{
					/** contact's ID */
					id?: number | null;
					/** contact's first name */
					first_name?: string | null;
					/** contact's last name */
					last_name?: string | null;
				}> | null;
			} | null;
	  })
	| null
	| (SellsySellsyParameterFragment51 & {
			/** List of Staff IDs */
			value?: Array<number> | null;
			_embed?: {
				value_details?: Array<{
					/** staff's ID */
					id?: number | null;
					/** staff's first name */
					first_name?: string | null;
					/** staff's last name */
					last_name?: string | null;
				}> | null;
			} | null;
	  })
	| null
	| (SellsySellsyParameterFragment53 & {
			/** List of Item IDs */
			value?: Array<number> | null;
			_embed?: {
				value_details?: Array<{
					/** company's ID */
					id?: number | null;
					/** product/service's number */
					number?: string | null;
					/** product/service's name */
					name?: string | null;
				}> | null;
			} | null;
	  })
	| null;

/** The Esign output */
export type SellsySellsyParameterFragment65 = {
	/** Esign id */
	id?: number | null;
	/** When your customers sign your documents, a verification code is sent to them to validate the signature.<br> You can choose how you want to receive this validation code. */
	auth_mode?: string | null;
	/** Esign status. An estimate signature stays `pending` until its PDF is generated. */
	status?: string | null;
	/** List of people who will receive requests for signatures */
	cosigners?: Array<{
		/** Cosigner id */
		id?: number | null;
		/** Cosigner last name */
		last_name?: string | null;
		/** Cosigner first name */
		first_name?: string | null;
		/** Cosigner email */
		email?: string | null;
		/** Cosigner phone number */
		phone_number?: string | null;
		/** Cosigner signature status. The cosigners of an estimate signature stay `pending` until its PDF is generated. */
		status?: string | null;
		/** Cosigner signature url, `null` while the signature is `pending` */
		signature_url?: string | null;
		/** Signature link, equivalent to the one available in the webapp. */
		public_link?: string | null;
	}> | null;
};

export type SellsySellsyParameterFragment69 = SellsySaleEmbedFragment67 & {
	_embed?:
		| (SellsySaleEmbedFragment5 & {
				/** Invoicing address */
				invoicing_address?: SellsySaleEmbedFragment7 | null;
				/** Delivery address */
				delivery_address?: SellsySaleEmbedFragment7 | null;
				/** Main contact */
				main_contact?: SellsyOpportunityItemFragment9 | null;
				/** Dunning contact */
				dunning_contact?: SellsyOpportunityItemFragment9 | null;
				/** Invoicing contact */
				invoicing_contact?: SellsyOpportunityItemFragment9 | null;
				/** Count of opportunities */
				opportunities?: number | null;
				/** Count of estimates */
				estimates?: number | null;
				/** Count of invoices */
				invoices?: number | null;
				/** Count of orders */
				orders?: number | null;
				/** Count of deliveries */
				deliveries?: number | null;
				/** Count of proposals */
				proposals?: number | null;
				/** Ids of the linked proposals, sorted by ascending id */
				proposals_ids?: Array<number> | null;
				/** Individual acl */
				acl?: SellsyActivityFragment68 | null;
				/** Smart-tags linked */
				smart_tags?: SellsySaleEmbedFragment13 | null;
				owner?:
					| (SellsyActivityFragment14 & Record<string, SellsyJsonValue>)
					| null;
		  } & SellsySaleEmbedFragment18)
		| null;
};

export type SellsySellsyParameterFragment73 =
	SellsyCompanyPreferencesFragment72 & {
		_embed?: {
			/** Tax acl */
			acl?: {
				/** Tax rate can be updated */
				rate_can_be_updated?: boolean | null;
				/** Tax can be deleted */
				can_be_deleted?: boolean | null;
			} | null;
			/** Tax translations */
			translations?: Array<{
				/** Translation id */
				id?: number | null;
				/** Lang id */
				lang_id?: number | null;
				/** Translation value */
				value?: string | null;
			}> | null;
			/** Usage statistics for a non-compliant e-invoicing tax */
			non_compliant_usage?: {
				/** Number of products using this non-compliant tax */
				products?: number | null;
				/** Number of services using this non-compliant tax */
				services?: number | null;
				/** Number of shippings using this non-compliant tax */
				shippings?: number | null;
				/** Number of packagings using this non-compliant tax */
				packagings?: number | null;
				/** Number of rate categories using this non-compliant tax */
				rate_categories?: number | null;
				/** Number of models using this non-compliant tax */
				models?: number | null;
			} | null;
		} | null;
	};

export type SellsySellsyParameterFragment74 = {
	/** Id of tax */
	id?: number | null;
	/** Rate of tax */
	rate?: number | null;
	/** Label of tax */
	label?: string | null;
	/** accounting codes applied to debit vat */
	debit_vat?: {
		/** Accounting code for collected vat */
		collected_vat?: {
			/** Accounting code id for collected vat */
			id?: number | null;
			/** Accounting code for collected vat */
			code?: string | null;
		} | null;
		/** Accounting code for deductible vat */
		deductible_vat?: {
			/** Accounting code id for deductible vat */
			id?: number | null;
			/** Accounting code for deductible vat */
			code?: string | null;
		} | null;
	} | null;
	/** accounting codes applied to collection vat */
	collection_vat?: {
		/** Accounting code for collected vat */
		collected_vat?: {
			/** Accounting code id for collected vat */
			id?: number | null;
			/** Accounting code for collected vat */
			code?: string | null;
		} | null;
		/** Accounting code for deductible vat */
		deductible_vat?: {
			/** Accounting code id for deductible vat */
			id?: number | null;
			/** Accounting code for deductible vat */
			code?: string | null;
		} | null;
	} | null;
};

export type SellsySellsyParameterFragment76 = {
	/** Id of rate category */
	id?: number | null;
	/** Label of rate category */
	label?: string | null;
	/** Are taxes included */
	includes_taxes?: boolean | null;
	/** Currency */
	currency?: string | null;
	/** Id of tax */
	tax_id?: number | null;
	/** Is the default rate category */
	is_default?: boolean | null;
	/** Accounting codes */
	accounting?: {
		/** Id of accounting code */
		accounting_code_id?: number | null;
		/** Id of discount accounting code */
		discount_accounting_code_id?: number | null;
	} | null;
	/** Default layouts */
	default_layouts?: {
		/** Estimates layout */
		estimates?: {
			/** Indicates if estimates are enabled */
			enabled?: boolean | null;
			/** Layout id */
			id?: number | null;
		} | null;
		/** Invoices layout */
		invoices?: {
			/** Indicates if invoices are enabled */
			enabled?: boolean | null;
			/** Layout id */
			id?: number | null;
		} | null;
		/** Credit notes layout */
		credit_notes?: {
			/** Indicates if credit notes are enabled */
			enabled?: boolean | null;
			/** Layout id */
			id?: number | null;
		} | null;
		/** Models layout */
		models?: {
			/** Indicates if models are enabled */
			enabled?: boolean | null;
			/** Layout id */
			id?: number | null;
		} | null;
		/** Deliveries layout */
		deliveries?: {
			/** Indicates if deliveries are enabled */
			enabled?: boolean | null;
			/** Layout id */
			id?: number | null;
		} | null;
		/** Orders layout */
		orders?: {
			/** Indicates if orders are enabled */
			enabled?: boolean | null;
			/** Layout id */
			id?: number | null;
		} | null;
		/** Proformas layout */
		proformas?: {
			/** Indicates if proformas are enabled */
			enabled?: boolean | null;
			/** Layout id */
			id?: number | null;
		} | null;
	} | null;
	/** Price rule */
	price?:
		| (
				| {
						/** Set an amount per product */
						type?: string | null;
				  }
				| {
						/** Apply a percentage to the reference price of the product */
						type?: string | null;
						/** Price value */
						value?: string | null;
				  }
		  )
		| null;
	/** indicates if the category is compliant with e-invoicing standards */
	is_einvoicing_compliant?: boolean | null;
} & {
	_embed?: {
		/** Rate category currency */
		currency?: SellsySaleEmbedFragment75 | null;
	} | null;
};

export type SellsySellsyParameterFragment80 = {
	/** Internal Opportunity Pipeline Step ID */
	id?: number | null;
	/** Opportunity Pipeline Step name */
	name?: string | null;
	/** Opportunity Pipeline Step probability */
	probability?: number | null;
	/** Pipeline rank in preferences */
	rank?: number | null;
} & {
	_embed?: {
		/** Number of opportunities on this step */
		opportunities_number?: number | null;
	} | null;
};

/** Optional objects added through the embed parameter */
export type SellsySellsyParameterFragment81 = {
	/** Staff preferences */
	preferences?: {
		/** Staff timezone */
		timezone?: string | null;
		/** display phone number format */
		format_phone_number?: string | null;
		/** display date format */
		format_date?: string | null;
		/** display hour format */
		format_hour?: string | null;
		/** current currency for staff */
		currency?: string | null;
	} | null;
	/** Staff acl */
	acl?: {
		/** Is allowed to view companies */
		view_companies?: boolean | null;
		/** Is allowed to create companies */
		create_companies?: boolean | null;
		/** Is allowed to update companies */
		update_companies?: boolean | null;
		/** Is allowed to delete companies */
		delete_companies?: boolean | null;
		/** Is allowed to view individuals */
		view_individuals?: boolean | null;
		/** Is allowed to create individuals */
		create_individuals?: boolean | null;
		/** Is allowed to update individuals */
		update_individuals?: boolean | null;
		/** Is allowed to delete individuals */
		delete_individuals?: boolean | null;
		/** Is allowed to view clients */
		view_clients?: boolean | null;
		/** Is allowed to create clients */
		create_clients?: boolean | null;
		/** Is allowed to update clients */
		update_clients?: boolean | null;
		/** Is allowed to delete clients */
		delete_clients?: boolean | null;
		/** Is allowed to view prospects */
		view_prospects?: boolean | null;
		/** Is allowed to create prospects */
		create_prospects?: boolean | null;
		/** Is allowed to update prospects */
		update_prospects?: boolean | null;
		/** Is allowed to delete prospects */
		delete_prospects?: boolean | null;
		/** Is allowed to view suppliers */
		view_suppliers?: boolean | null;
		/** Is allowed to create suppliers */
		create_suppliers?: boolean | null;
		/** Is allowed to update suppliers */
		update_suppliers?: boolean | null;
		/** Is allowed to delete suppliers */
		delete_suppliers?: boolean | null;
		/** Is allowed to view contacts */
		view_contacts?: boolean | null;
		/** Is allowed to create contacts */
		create_contacts?: boolean | null;
		/** Is allowed to update contacts */
		update_contacts?: boolean | null;
		/** Is allowed to delete contacts */
		delete_contacts?: boolean | null;
		/** Is allowed to view opportunities */
		view_opportunities?: boolean | null;
		/** Is allowed to create opportunities */
		create_opportunities?: boolean | null;
		/** Is allowed to update opportunities */
		update_opportunities?: boolean | null;
		/** Is allowed to delete opportunities */
		delete_opportunities?: boolean | null;
		/** Is allowed to view estimates */
		view_estimates?: boolean | null;
		/** Is allowed to create estimates */
		create_estimates?: boolean | null;
		/** Is allowed to update estimates */
		update_estimates?: boolean | null;
		/** Is allowed to delete estimates */
		delete_estimates?: boolean | null;
		/** Is allowed to view phone calls */
		view_phone_calls?: boolean | null;
		/** Is allowed to create phone calls */
		create_phone_calls?: boolean | null;
		/** Is allowed to update phone calls */
		update_phone_calls?: boolean | null;
		/** Is allowed to delete phone calls */
		delete_phone_calls?: boolean | null;
		/** Is allowed to view document models */
		view_document_models?: boolean | null;
		/** Is allowed to create document models */
		create_document_models?: boolean | null;
		/** Is allowed to update document models */
		update_document_models?: boolean | null;
		/** Is allowed to delete document models */
		delete_document_models?: boolean | null;
		/** Is allowed to view invoices */
		view_invoices?: boolean | null;
		/** Is allowed to create invoices */
		create_invoices?: boolean | null;
		/** Is allowed to update invoices */
		update_invoices?: boolean | null;
		/** Is allowed to delete invoices */
		delete_invoices?: boolean | null;
		/** Is allowed to validate invoices */
		validate_invoices?: boolean | null;
		/** Is allowed to view credit notes */
		view_credit_notes?: boolean | null;
		/** Is allowed to create credit notes */
		create_credit_notes?: boolean | null;
		/** Is allowed to update credit notes */
		update_credit_notes?: boolean | null;
		/** Is allowed to delete credit notes */
		delete_credit_notes?: boolean | null;
		/** Is allowed to validate credit notes */
		validate_credit_notes?: boolean | null;
		/** Is allowed to view orders */
		view_orders?: boolean | null;
		/** Is allowed to create orders */
		create_orders?: boolean | null;
		/** Is allowed to update orders */
		update_orders?: boolean | null;
		/** Is allowed to delete orders */
		delete_orders?: boolean | null;
		/** Is allowed to view deliveries */
		view_deliveries?: boolean | null;
		/** Is allowed to view proformas */
		view_proformas?: boolean | null;
		/** Is allowed to view purchase invoices */
		view_purchase_invoices?: boolean | null;
		/** Is allowed to view purchase credit notes */
		view_purchase_credit_notes?: boolean | null;
		/** Is allowed to view purchase deliveries */
		view_purchase_deliveries?: boolean | null;
		/** Is allowed to view purchase orders */
		view_purchase_orders?: boolean | null;
		/** Is allowed to view items */
		view_items?: boolean | null;
		/** Is allowed to create items */
		create_items?: boolean | null;
		/** Is allowed to update items */
		update_items?: boolean | null;
		/** Is allowed to delete items */
		delete_items?: boolean | null;
		/** Is allowed to view payments */
		view_payments?: boolean | null;
		/** Is allowed to create payments */
		create_payments?: boolean | null;
		/** Is allowed to update payments */
		update_payments?: boolean | null;
		/** Is allowed to delete payments */
		delete_payments?: boolean | null;
		/** Is allowed to attach existing payments to objects */
		attach_payments?: boolean | null;
		/** Is allowed to view subscriptions */
		view_subscriptions?: boolean | null;
		/** Is allowed to create subscriptions */
		create_subscriptions?: boolean | null;
		/** Is allowed to update subscriptions */
		update_subscriptions?: boolean | null;
		/** Is allowed to delete subscriptions */
		delete_subscriptions?: boolean | null;
		/** Is allowed to view cashflow */
		view_cashflow?: boolean | null;
		/** Is allowed to create cashflow */
		create_cashflow?: boolean | null;
		/** Is allowed to view files */
		view_files?: boolean | null;
		/** Is allowed to attach files */
		attach_files?: boolean | null;
		/** Is allowed to delete files */
		delete_files?: boolean | null;
		/** Is allowed to view support tickets */
		view_tickets?: boolean | null;
		/** Is allowed to update email privacy */
		update_email_privacy?: boolean | null;
		/** Is allowed to use the Sellsy MCP */
		use_sellsy_mcp?: boolean | null;
	} | null;
	/** Staff licenses */
	licenses?: Array<{
		/** License identifier */
		id?: string | null;
		/** License code */
		code?: string | null;
		/** License is enabled */
		enabled?: boolean | null;
	}> | null;
	/** Staff preferences calendar */
	preferences_calendar?: {
		/** display calendar provider */
		provider?: string | null;
	} | null;
};

export type SellsySellsyParameterFragment82 = SellsyActivityFragment14 & {
	_embed?: SellsySellsyParameterFragment81 | null;
};

export type SellsySellsyParameterFragment84 =
	SellsyEstimateMetadataFragment83 & {
		_embed?:
			| ({
					/** Count of proposals */
					proposals?: number | null;
					/** Ids of the linked proposals, sorted by ascending id */
					proposals_ids?: Array<number> | null;
			  } & SellsySaleEmbedFragment18)
			| null;
	};

export type SellsySellsyParameterFragment87 = {
	/** Accounting codes length */
	accounting_code_length?: number | null;
	/** Accounting code for deposits */
	deposit_accounting_code?: string | null;
	/** Discount */
	discount?: {
		/** True if discount enabled */
		enabled?: boolean | null;
		/** Sell discount code id */
		sell_discount_code_id?: number | null;
		/** Purchase discount code id */
		purchase_discount_code_id?: number | null;
	} | null;
	/** Default codes */
	default_codes?: {
		/** Thirds accounting code id */
		thirds?: number | null;
		/** Staffs accounting code id */
		staffs?: number | null;
		/** Suppliers accounting code id */
		suppliers?: number | null;
		/** Banks accounting code id */
		banks?: number | null;
		/** Pay mediums accounting code id */
		pay_mediums?: number | null;
		/** Products sales accounting code id */
		products_sales?: number | null;
		/** Services sales accounting code id */
		services_sales?: number | null;
		/** Products purchases accounting code id */
		products_purchases?: number | null;
		/** Services purchases accounting code id */
		services_purchases?: number | null;
		/** Commissions accounting code id */
		commissions?: number | null;
		/** Debit vat */
		debit_vat?: {
			/** Collected vat accounting code id */
			collected_vat?: number | null;
			/** Deductible vat accounting code id */
			deductible_vat?: number | null;
		} | null;
		/** Collection vat */
		collection_vat?: {
			/** Collected vat accounting code id */
			collected_vat?: number | null;
			/** Deductible vat accounting code id */
			deductible_vat?: number | null;
		} | null;
	} | null;
};

/** Directory schema */
export type SellsySellsyParameterFragment89 = {
	/** Directory ID */
	id?: number | null;
	/** Directory type */
	type?: string | null;
	/** Directory name */
	name?: string | null;
	/** Directory description */
	description?: string | null;
	/** Creation date of directory */
	created?: string | null;
	/** Current directory location. The first element is the direct parent of the directory */
	breadcrumbs?: Array<SellsyFileOutputFragment88> | null;
};

export type SellsySellsyParameterFragment90 = {
	/** Id of payment installment */
	id?: number | null;
	/** Status of payment installment */
	status?: string | null;
	/** Id of subscription */
	subscription_id?: number | null;
	/** Date of invoice generation */
	date?: string | null;
	/** Email sending configuration */
	sending?: {
		/** Once the invoice has been generated, from subscription payment install, if sending mode is automatic, email will be sent to all recipients, otherwise, if it's manual, email should be send manually */
		mode?: string | null;
	} | null;
	/** Document to use as a template for subscription payment installment */
	model?: {
		/** Template type */
		type?: string | null;
		/** Template id */
		id?: number | null;
	} | null;
	/** Objects linked to the subscription */
	related?: Array<{
		/** ID of related */
		id?: number | null;
		/** Type of related */
		type?: string | null;
	}> | null;
	/** Generated document, even if it's deleted */
	document?: {
		/** Type of document */
		type?: string | null;
		/** Id of document */
		id?: number | null;
		/** Status of the generated document. */
		status?: string | null;
		/** Number of the generated document. */
		number?: string | null;
		/** Last known e-invoicing lifecycle status of the generated document. Only set when the document was validated in the `einvoicing` flow, `null` otherwise. */
		lifecycle_status?: {
			/** Lifecycle status code: an AFNOR XP Z12-012 code, or a Sellsy-internal value outside the AFNOR range (`900` "Non acheminée": the platform could not route the document; `1000` "Non déposée": the deposit failed on our side). `0` while no status is known yet. */
			status?: number | null;
			/** Localized lifecycle status label */
			label?: string | null;
		} | null;
		/** Amounts of the generated document */
		amounts?: {
			/** Total amount including taxes */
			total_incl_tax?: string | null;
		} | null;
	} | null;
};

export type SellsyStaffFragment15 = {
	/** Unique ID */
	id?: number | null;
	/** Staff last name */
	lastname?: string | null;
	/** Staff first name */
	firstname?: string | null;
	/** Staff email address */
	email?: string | null;
	/** Avatar url */
	avatar?: string | null;
	/** Staff status */
	status?: string | null;
	/** Staff position */
	position?: string | null;
};

export type SellsyStaffRestrictedView = {
	/** Unique ID */
	id?: number | null;
	/** Staff last name */
	lastname?: string | null;
	/** Staff first name */
	firstname?: string | null;
	/** Staff email address */
	email?: string | null;
	/** Avatar url */
	avatar?: string | null;
	/** Staff status */
	status?: string | null;
	/** Staff position */
	position?: string | null;
};

export type SellsySubscription = {
	licenses?: Array<{
		/** License identifier */
		id?: string | null;
		/** License code */
		code?: string | null;
		/** Number of licenses available */
		available?: number | null;
		/** Total of licenses */
		total?: number | null;
	}> | null;
	plugins?: Record<string, boolean> | null;
	billing_contact?: {
		/** User's lastname */
		last_name?: string | null;
		/** User's firstname */
		first_name?: string | null;
		/** User's email */
		email?: string | null;
		/** User's phone */
		phone_number?: string | null;
	} | null;
	billing_settings?: {
		/** Date of start service */
		service_start_date?: string | null;
		/** Date of end service */
		service_end_date?: string | null;
		/** Payment method of subscription */
		payment_method?: string | null;
		/** Plan of subscription */
		plan?: string | null;
		amounts?: {
			monthly?: {
				/** Total of monthly amount */
				total?: number | null;
				/** Total of discount for monthly amount */
				total_discount?: number | null;
				/** Total after discount of monthly amount */
				total_discounted?: number | null;
			} | null;
			yearly?: {
				/** Total of yearly amount */
				total?: number | null;
				/** Total of discount for yearly amount */
				total_discount?: number | null;
				/** Total after discount of yearly amount */
				total_discounted?: number | null;
			} | null;
		} | null;
	} | null;
	billing_address?: {
		/** Corp name */
		client_name?: string | null;
		/** Address line one */
		address_line_1?: string | null;
		/** Address line two */
		address_line_2?: string | null;
		/** Address postal code */
		postal_code?: string | null;
		/** Address city name */
		city?: string | null;
		/** Address country */
		country?: string | null;
		/** Address country code */
		country_code?: string | null;
	} | null;
	/** Date of the next subscription payment */
	next_payment_date?: string | null;
	renew_cart?: {
		/** Cart id */
		id?: string | null;
		/** Date of the beginning of the cart */
		period_appliance_start?: string | null;
	} | null;
	/** Set of features available only to specific subscriptions, with a boolean indicating whether each function is accessible or blocked. </br> This array may be empty if your subscription does not include this notion. */
	features?: Record<string, SellsyJsonValue> | null;
};

/** Objects linked to the subscription */
export type SellsySubscriptionCreateFragment254 = {
	/** ID of related */
	id?: number | null;
	/** Type of related */
	type?: string | null;
};

/** Email sending configuration */
export type SellsySubscriptionCreateFragment255 = {
	/** Once the invoice has been generated, from subscription deadline, if sending mode is automatic, email will be sent to all recipients, otherwise, if it's manual, email should be send manually */
	mode?: string | null;
	/** Email recipients */
	recipients?: Array<
		| {
				/** Id of recipient */
				id?: number | null;
				/** Type of recipient */
				type?: string | null;
		  }
		| {
				/** Email of recipient */
				email?: string | null;
		  }
	> | null;
	/** Id of email template. If not specified, the default email layout will be used */
	email_template?: number | null;
};

export type SellsySubscriptionOne = {
	/** Id of subscription */
	id?: number | null;
	/** Created date */
	created?: string | null;
	/** Document to use as a template for subscription payment installments */
	model?: {
		type?: string | null;
		id?: number | null;
	} | null;
	/** Objects linked to the subscription : - A required company or individual - An optional contact linked to the provided company. */
	related?: Array<SellsySubscriptionCreateFragment254> | null;
	/** Email sending configuration */
	sending?: SellsySubscriptionCreateFragment255 | null;
	/** Source of payment preferences */
	preferences_source?: string | null;
	/** Subscription owner */
	owner?: {
		type?: string | null;
		id?: number | null;
	} | null;
	/** Conditions to generate subscription payment installment */
	conditions?: {
		/** Interval for subscription payment installments */
		interval?:
			| (
					| {
							type?: string | null;
							value?: string | null;
					  }
					| {
							type?: string | null;
							value?: number | null;
					  }
			  )
			| null;
	} | null;
	/** Id of billing address */
	billing_address?: number | null;
	/** Id of shipping address */
	shipping_address?: number | null;
	/** Order reference */
	order_reference?: string | null;
	/** Update prices according to the products or services in the catalog */
	has_updated_catalog_prices?: boolean | null;
	/** Take into account catalog promotions */
	has_catalog_promotions?: boolean | null;
	/** Display the next recurrence date on the invoice */
	has_display_of_next_deadline?: boolean | null;
	/** Display service dates on the invoice */
	has_service_dates?: boolean | null;
	/** Service dates on the invoice <br/><br/> - Prerequisite: `has_service_dates` should be true <br/> */
	service_dates?: {
		/** Start date for service */
		start?: string | null;
		/** End date for service <br/><br/> End date must be greater than start date */
		end?: string | null;
	} | null;
	/** Enable stock impact on new invoices generated by subscription <br/><br/> - Prerequisite: The Stock module must be enabled and configured on your account to use this option */
	has_impact_on_stock?: boolean | null;
	/** Specify the warehouse stock to be impacted once the invoice is generated <br/><br/> - Prerequisite: `has_impact_on_stock` should be true <br/> - Prerequisite: The Stock module must be enabled and configured on your account to use this option <br/><br/>If specified to null, the default warehouse… */
	warehouse_id?: number | null;
	/** Enable automatic payment by direct debit on new invoices generated by subscription <br/><br/> - Prerequisite: The Gocardless or Stripe module _(according to the one enabled on the document model used)_ must be enabled and configured on your account to use this option */
	payment_settings?: {
		/** Activate direct debit */
		direct_debit?: boolean | null;
		/** Required if the direct debit module on document model is GoCardless */
		mandate?: number | null;
		/** Payment installment invoice */
		payment_installment_invoice?: string | null;
	} | null;
	/** E-invoicing flow manually forced on the invoices generated by the subscription. Null when the recommended flow is resolved at each invoice generation. */
	einvoicing_flow?: string | null;
	/** E-invoicing routing address the invoices generated by the subscription are sent to */
	einvoicing_electronic_address?: string | null;
	/** Currency code of the invoice */
	currency?: string | null;
	/** First payment date. */
	first_payment_installment_date?: {
		date?: string | null;
		id?: number | null;
	} | null;
	/** Next payment date. If the value is `null`, the subscription is end. */
	next_payment_installment_date?: {
		date?: string | null;
		id?: number | null;
	} | null;
	/** Amounts of subscription */
	amounts?: {
		total_excl_tax?: string | null;
		total_incl_tax?: string | null;
	} | null;
	/** Total number of invoices */
	invoices_total_count?: number | null;
	/** Number of invoices generated */
	invoices_generated_count?: number | null;
	/** Number of remaining invoices */
	invoices_remaining_count?: number | null;
} & {
	_embed?: {
		/** Payment installments of the subscription, ordered by date */
		payment_installments?: Array<{
			/** Id of payment installment */
			id?: number | null;
			/** Status of payment installment */
			status?: string | null;
			/** Id of subscription */
			subscription_id?: number | null;
			/** Date of invoice generation */
			date?: string | null;
			/** Email sending configuration */
			sending?: {
				/** Once the invoice has been generated, from subscription payment install, if sending mode is automatic, email will be sent to all recipients, otherwise, if it's manual, email should be send manually */
				mode?: string | null;
			} | null;
			/** Document to use as a template for subscription payment installment */
			model?: {
				/** Template type */
				type?: string | null;
				/** Template id */
				id?: number | null;
			} | null;
			/** Objects linked to the subscription */
			related?: Array<{
				/** ID of related */
				id?: number | null;
				/** Type of related */
				type?: string | null;
			}> | null;
			/** Generated document, even if it's deleted */
			document?: {
				/** Type of document */
				type?: string | null;
				/** Id of document */
				id?: number | null;
				/** Status of the generated document. */
				status?: string | null;
				/** Number of the generated document. */
				number?: string | null;
				/** Last known e-invoicing lifecycle status of the generated document. Only set when the document was validated in the `einvoicing` flow, `null` otherwise. */
				lifecycle_status?: {
					/** Lifecycle status code: an AFNOR XP Z12-012 code, or a Sellsy-internal value outside the AFNOR range (`900` "Non acheminée": the platform could not route the document; `1000` "Non déposée": the deposit failed on our side). `0` while no status is known yet. */
					status?: number | null;
					/** Localized lifecycle status label */
					label?: string | null;
				} | null;
				/** Amounts of the generated document */
				amounts?: {
					/** Total amount including taxes */
					total_incl_tax?: string | null;
				} | null;
			} | null;
		}> | null;
	} | null;
};

export type SellsyTaskCollectionItem = SellsyDealsFragment116 & {
	_embed?: SellsyTaskItemFragment169 | null;
};

export type SellsyTaskItem = SellsyDealsFragment116 & {
	_embed?:
		| ({
				owner?: SellsyActivityFragment14 | null;
				assigned_staffs?: Array<SellsyActivityFragment14> | null;
				/** Objects linked to the task */
				related?: Array<
					| SellsySaleEmbedFragment1
					| SellsySaleEmbedFragment67
					| SellsyContactItemFragment11
					| SellsySaleEmbedFragment111
					| SellsyInvoiceOneFragment157
					| SellsyCreditNoteOneFragment159
					| SellsyEstimateOneFragment133
					| SellsyModelOneFragment163
					| SellsyPurCreditNoteOneFragment164
					| SellsyPurDeliveryOneFragment165
					| SellsyPurInvoiceOneFragment166
					| SellsyPurOrderOneFragment167
				> | null;
				company?: SellsySaleEmbedFragment1 | null;
				individual?: SellsySaleEmbedFragment67 | null;
				contact?: SellsyContactItemFragment11 | null;
		  } & {
				/** Task ACL */
				acl?: SellsyActivityFragment168 | null;
		  })
		| null;
};

/** Objects add to response. Use embed parameter */
export type SellsyTaskItemFragment169 = {
	owner?: SellsyActivityFragment14 | null;
	assigned_staffs?: Array<SellsyActivityFragment14> | null;
	/** Objects linked to the task */
	related?: Array<
		| SellsySaleEmbedFragment1
		| SellsySaleEmbedFragment67
		| SellsyContactItemFragment11
		| SellsySaleEmbedFragment111
		| SellsyInvoiceOneFragment157
		| SellsyCreditNoteOneFragment159
		| SellsyEstimateOneFragment133
		| SellsyModelOneFragment163
		| SellsyPurCreditNoteOneFragment164
		| SellsyPurDeliveryOneFragment165
		| SellsyPurInvoiceOneFragment166
		| SellsyPurOrderOneFragment167
	> | null;
	company?: SellsySaleEmbedFragment1 | null;
	individual?: SellsySaleEmbedFragment67 | null;
	contact?: SellsyContactItemFragment11 | null;
};

export type SellsyTeam = {
	/** Team id */
	id?: number | null;
	/** Team name */
	name?: string | null;
	/** List of Jobs */
	jobs?: {
		/** Label ID */
		id?: number | null;
		/** Name of label */
		name?: string | null;
	} | null;
};

/** Returned when the linked calendar provider (Google/Outlook) did not return the event. */
export type SellsyUnavailableCalendarEventItem = {
	/** Id of calendar event */
	id?: number | null;
	/** Provider id of the calendar event (Google/Outlook id) */
	provider_id?: string | null;
	sync_status?: string | null;
	/** Reason returned by the calendar provider when fetching this event failed. */
	sync_error?: {
		/** HTTP status code returned by the provider */
		code?: number | null;
		/** Human-readable message from the provider, when available */
		reason?: string | null;
	} | null;
	owner?: SellsyModelFragment4 | null;
	/** Calendar Event is private or public (from local DB) */
	is_private?: boolean | null;
	/** Calendar Event starting date / hour (from local DB) */
	datetime_start?: string | null;
	/** Calendar Event ending date / hour (from local DB) */
	datetime_end?: string | null;
	label?: SellsyLabelBaseItemFragment117 | null;
	/** Participants (Staff, Contact or External Participants) */
	participants?: Array<{
		/** Id of participant */
		id?: (number | string) | null;
		/** Type of participant */
		type?: string | null;
	}> | null;
	/** Calendar */
	provider_calendar?: {
		id?: string | null;
		name?: string | null;
	} | null;
	/** Main object related to the calendar event (limit to 1). */
	related?: Array<{
		id?: number | null;
		type?: string | null;
	}> | null;
	_embed?: SellsyCalendarEventItemFragment178 | null;
};

export type SellsyUnavailableCalendarEventItemFragment147 =
	SellsyLabelBaseItemFragment117;

export type SellsyUnit = {
	id?: number | null;
	label?: string | null;
	/** Is the unit enabled or not */
	is_active?: boolean | null;
	/** specific parameters related to the units */
	parameters?: {
		/** e-invoicing code used in documents to map the unit */
		code?: string | null;
	} | null;
	_embed?: {
		/** Unit translations */
		translations?: Array<{
			/** Translation id */
			id?: number | null;
			/** Lang id */
			lang_id?: number | null;
			/** Translation value */
			value?: string | null;
		}> | null;
	} | null;
};

/** List available webhook events */
export type SellsyWebhookEventsList = Array<
	| {
			/** Entity */
			id?: string | null;
			/** Entity label */
			description?: string | null;
			/** List available events for current entity */
			events?: Record<string, string> | null;
	  }
	| (SellsyWebhookEventsListFragment199 & {
			/** Entity */
			parent?: string | null;
	  })
>;

/** Describe a webhook event item */
export type SellsyWebhookEventsListFragment199 = {
	/** Entity */
	id?: string | null;
	/** Entity label */
	description?: string | null;
	/** List available events for current entity */
	events?: Record<string, string> | null;
};

export type SellsyWebhookReadItem =
	| ({
			/** Webhook status */
			is_enabled?: boolean | null;
			/** Webhook endpoint (either url for http type, either slack url for slack type) */
			endpoint?: string | null;
	  } & {
			id?: number | null;
			/** Webhook name */
			name?: string | null;
			/** Webhook type */
			type?: string | null;
			created?: string | null;
			updated?: string | null;
			last_succeeded?: string | null;
			last_failed?: string | null;
			nb_failures?: number | null;
	  } & {
			/** required for slack type webhook */
			default_channel?: string | null;
			/** Describe all events to enable as a key */
			configuration?: Array<{
				/** Event id (fetch from /webhooks/events) */
				id?: string | null;
				/** Event enabled on webhook */
				is_enabled?: boolean | null;
				/** Slack channel */
				channel?: string | null;
			}> | null;
	  })
	| (SellsyWebhookReadItemFragment196 & {
			/** Returns the complete object in the webhook payload */
			object_in_payload?: boolean | null;
			/** Use content type `application/json` instead of `application/x-www-form-urlencoded` */
			json_content_type?: boolean | null;
			/** Key used for signing webhooks */
			sign_key?: string | null;
			/** Describe all events to enable as a key */
			configuration?: Array<{
				/** Event id (fetch from /webhooks/events) */
				id?: string | null;
				/** Event enabled on webhook */
				is_enabled?: boolean | null;
			}> | null;
	  });

/** Webhook common schema for read context */
export type SellsyWebhookReadItemFragment196 = {
	/** Webhook status */
	is_enabled?: boolean | null;
	/** Webhook endpoint (either url for http type, either slack url for slack type) */
	endpoint?: string | null;
} & {
	id?: number | null;
	/** Webhook name */
	name?: string | null;
	/** Webhook type */
	type?: string | null;
	created?: string | null;
	updated?: string | null;
	last_succeeded?: string | null;
	last_failed?: string | null;
	nb_failures?: number | null;
};

export type SellsyPurCreditNoteOneFragment164 = {
	/** Purchase credit note ID */
	id?: number | null;
	/** Purchase credit note number */
	number?: string | null;
	/** Amounts of the purchase credit note */
	amounts?: {
		/** Total amount without taxes */
		total_excl_tax?: string | null;
		/** Total amount including taxes */
		total_incl_tax?: string | null;
	} | null;
	/** Objects linked to the purchase credit note : - There can be only one company or one individual at a time (required) - For Company & Individual, only `supplier` type is allowed - Contact is the contact of company linked to the purchase credit note. There may be no or one contact. - Opportunity is… */
	related?: Array<{
		/** ID of the related */
		id?: number | null;
		/** Type of the related */
		type?: string | null;
	}> | null;
	/** Status of the purchase credit note */
	status?: string | null;
};

export type SellsyPurDeliveryOneFragment165 = {
	/** Purchase delivery ID */
	id?: number | null;
	/** Purchase delivery number */
	number?: string | null;
	/** Amounts of the purchase delivery */
	amounts?: {
		/** Total amount without taxes */
		total_excl_tax?: string | null;
		/** Total amount including taxes */
		total_incl_tax?: string | null;
	} | null;
	/** Objects linked to the purchase delivery : - There can be only one company or one individual at a time (required) - For Company & Individual, only `supplier` type is allowed - Contact is the contact of company linked to the purchase delivery. There may be no or one contact. - Opportunity is the… */
	related?: Array<{
		/** ID of the related */
		id?: number | null;
		/** Type of the related */
		type?: string | null;
	}> | null;
	/** Status of the purchase delivery */
	status?: string | null;
};

export type SellsyPurInvoiceOneFragment166 = {
	/** Purchase invoice ID */
	id?: number | null;
	/** Purchase invoice number */
	number?: string | null;
	/** Amounts of the purchase invoice */
	amounts?: {
		/** Total amount without taxes */
		total_excl_tax?: string | null;
		/** Total amount including taxes */
		total_incl_tax?: string | null;
	} | null;
	/** Objects linked to the purchase invoice : - There can be only one company or one individual at a time (required) - For Company & Individual, only `supplier` type is allowed - Contact is the contact of company linked to the purchase invoice. There may be no or one contact. - Opportunity is the… */
	related?: Array<{
		/** ID of the related */
		id?: number | null;
		/** Type of the related */
		type?: string | null;
	}> | null;
	/** Status of the purchase invoice */
	status?: string | null;
};

export type SellsyPurOrderOneFragment167 = {
	/** Purchase order ID */
	id?: number | null;
	/** Purchase order number */
	number?: string | null;
	/** Amounts of the purchase order */
	amounts?: {
		/** Total amount without taxes */
		total_excl_tax?: string | null;
		/** Total amount including taxes */
		total_incl_tax?: string | null;
	} | null;
	/** Objects linked to the purchase order : - There can be only one company or one individual at a time (required) - For Company & Individual, only `supplier` type is allowed - Contact is the contact of company linked to the purchase order. There may be no or one contact. - Opportunity is the… */
	related?: Array<{
		/** ID of the related */
		id?: number | null;
		/** Type of the related */
		type?: string | null;
	}> | null;
	/** Status of the purchase order */
	status?: string | null;
};

export type SellsyOperationInputs = {
	'accountingCodes.create': {
		/** accounting code */
		code: string;
		/** Label of accounting code */
		label?: string;
		/** List of views where accounting code is usable */
		views?: Array<'third' | 'purchase' | 'sell' | 'bank' | 'reconciliation'>;
	};
	'accountingCodes.delete': {
		/** ID of the accounting code */
		id: number;
	};
	'accountingCodes.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** The order field */
		order?: 'code';
	};
	'accountingCodes.searchAccountingCodes': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** The order field */
		order?: 'code';
		/** Accounting code filters */
		filters: {
			views?: Array<'third' | 'purchase' | 'sell' | 'bank' | 'reconciliation'>;
		};
	};
	'accountingJournal.create': {
		/** Type of accounting journal to fetch */
		type: 'sells' | 'purchases' | 'bank' | 'cashtill' | 'misc';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Additional object included in the result. <br/> <strong>Aggregations by date only works with due_date filter : </strong> <br/> - For aggregations.by_day_and_event, maximum interval of due_date is 90 days <br/> - For aggregations.by_month_and_event, maximum interval of due_date is 365 days */
		embed?: Array<'aggregations' | 'aggregations.credit_debit'>;
		/** Accounting code filters */
		filters: {
			/** Filter by date of accounting entry */
			date?: {
				start?: string;
				end?: string;
			};
			/** Filter by accounting codes */
			accounting_codes?: Array<string>;
			/** Currency code (exact search) */
			currency?: string;
			/** Include or not, entries already exported */
			include_exported_entries?: boolean;
			/** Filter by bank accounts. Usable only for bank journal */
			bank_accounts?: Array<number>;
			/** Filter client entries. Usable only for bank journal */
			simplified_view_by_client?: boolean;
		};
	};
	'accountingJournal.exportAccountingJournal': {
		/** Type of accounting journal to fetch */
		type: 'sells' | 'purchases' | 'bank' | 'cashtill' | 'misc';
		/** Output format of file */
		output_format: 'csv' | 'fec' | 'parquet' | 'ndjson';
		/** Output charset for export */
		charset: 'UTF-8' | 'ISO-8859-1';
		/** List of specifics columns to export. */
		columns?: Array<
			| 'type'
			| 'document.public_link'
			| 'company-individual.reference'
			| 'document.service_end_date'
			| 'document.service_start_date'
			| 'document.currency'
			| 'date'
			| 'document.subject'
			| 'company-individual.name'
			| 'documents.linked'
			| 'code.label'
			| 'document.external_reference'
			| 'document.external_reference'
			| 'debit'
			| 'credit'
			| 'analytic_code'
			| 'analytic_plan'
			| 'code.value'
			| 'document.due_date'
			| 'auxiliary_code'
			| 'document.number'
			| 'label'
			| 'amount.direction'
			| 'amount.value'
			| 'accounting_type'
		> | null;
		/** Accounting code filters */
		filters: {
			/** Filter by date of accounting entry */
			date?: {
				start?: string;
				end?: string;
			};
			/** Filter by accounting codes */
			accounting_codes?: Array<string>;
			/** Currency code (exact search) */
			currency?: string;
			/** Include or not, entries already exported */
			include_exported_entries?: boolean;
			/** Filter by bank accounts. Usable only for bank journal */
			bank_accounts?: Array<number>;
			/** Filter client entries. Usable only for bank journal */
			simplified_view_by_client?: boolean;
		};
	};
	'accountingJournal.get': {
		/** Type of accounting journal to fetch */
		type: 'sells' | 'purchases' | 'bank' | 'cashtill' | 'misc';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Additional object included in the result. <br/> <strong>Aggregations by date only works with due_date filter : </strong> <br/> - For aggregations.by_day_and_event, maximum interval of due_date is 90 days <br/> - For aggregations.by_month_and_event, maximum interval of due_date is 365 days */
		embed?: Array<'aggregations' | 'aggregations.credit_debit'>;
	};
	'accountingJournal.list': {
		/** Type of accounting journal to fetch */
		type: 'sells' | 'purchases' | 'bank' | 'cashtill' | 'misc';
	};
	'accounts.activateConformities': {
		/** Confirm definitively activate invoice conformity */
		confirm_final_change: true;
	};
	'accounts.getConformities': Record<string, never>;
	'accounts.getDocuments': {
		/** The order field */
		order?: 'date';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
	};
	'activities.create': {
		/** The order field */
		order?: 'due_date';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - author: `staffs.read`<br /> - object_related: by object type. Check the entire… */
		embed?: Array<
			'object_related' | 'author' | 'individual' | 'company' | 'acl'
		>;
		/** Activity filters */
		filters?: {
			/** Filter for get the activity related to an object */
			object_related?: {
				type?: 'company' | 'individual' | 'opportunity' | 'contact';
				id?: number;
			};
		};
	};
	'activities.exportCrm': {
		/** The order field */
		order?: 'date' | 'due_date' | 'event' | 'author' | 'more.label';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** Output format of file */
		output_format: 'csv' | 'pdf' | 'parquet' | 'ndjson';
		/** Output charset for export csv */
		charset: 'UTF-8' | 'ISO-8859-1';
		/** List of specifics columns to export */
		columns?: Array<string> | null;
		/** Activity filters */
		filters: {
			/** The filter by date */
			date?: {
				start?: string;
				end?: string;
			} | null;
			due_date?: SellsyDealsFiltersFragment149Input;
			/** The filter by events */
			events?: Array<string> | null;
			/** The filter by authors */
			authors?: Array<number> | null;
			/** The filter by companies */
			companies?: {
				/** Search activities related to one or more companies. If empty, search activities without related companies. */
				match?: Array<number> | null;
				/** Search activities not related to one or more companies. If empty, search activities with one or more related companies */
				not_match?: Array<number> | null;
			} | null;
			/** The filter by peoples */
			peoples?: {
				/** Search activities related to one or more peoples. If empty, search activities without related peoples. */
				match?: Array<number> | null;
				/** Search activities not related to one or more peoples. If empty, search activities with one or more related peoples */
				not_match?: Array<number> | null;
			} | null;
			'event.labels'?: SellsyDealsFiltersFragment150Input;
			'task.labels'?: SellsyDealsFiltersFragment151Input;
			/** The filter by phonecall statuses */
			'phonecall.statuses'?: Array<string> | null;
			/** The filter by phonecall sources */
			'phonecall.sources'?: Array<string> | null;
			'phonecall.labels'?: SellsyDealsFiltersFragment152Input;
			/** The filter by related types */
			'related.types'?: {
				/** Search activities related to one or more types. */
				match?: Array<'document' | 'third' | 'opportunity' | 'people'> | null;
				/** Search activities not related to one or more types. */
				not_match?: Array<
					'document' | 'third' | 'opportunity' | 'people'
				> | null;
			} | null;
		};
	};
	'activities.getCrm': {
		/** The order field */
		order?: 'date' | 'due_date' | 'event' | 'author' | 'more.label';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Additional object included in the result. <br/> <strong>Aggregations by date only works with due_date filter : </strong> <br/> - For aggregations.by_day_and_event, maximum interval of due_date is 90 days <br/> - For aggregations.by_month_and_event, maximum interval of due_date is 365 days */
		embed?: Array<
			| 'aggregations'
			| 'aggregations.by_event'
			| 'aggregations.by_month_and_event'
			| 'aggregations.by_day_and_event'
			| 'aggregations.by_week_and_event'
			| 'aggregations.by_author_and_event'
			| 'aggregations.by_author_and_label'
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'activities.metaCrmMetas': Record<string, never>;
	'activities.searchCrm': {
		/** The order field */
		order?: 'date' | 'due_date' | 'event' | 'author' | 'more.label';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Additional object included in the result. <br/> <strong>Aggregations by date only works with due_date filter : </strong> <br/> - For aggregations.by_day_and_event, maximum interval of due_date is 90 days <br/> - For aggregations.by_month_and_event, maximum interval of due_date is 365 days */
		embed?: Array<
			| 'aggregations'
			| 'aggregations.by_event'
			| 'aggregations.by_month_and_event'
			| 'aggregations.by_day_and_event'
			| 'aggregations.by_week_and_event'
			| 'aggregations.by_author_and_event'
			| 'aggregations.by_author_and_label'
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Activity filters */
		filters: {
			/** The filter by date */
			date?: {
				start?: string;
				end?: string;
			} | null;
			due_date?: SellsyDealsFiltersFragment149Input;
			/** The filter by events */
			events?: Array<string> | null;
			/** The filter by authors */
			authors?: Array<number> | null;
			/** The filter by companies */
			companies?: {
				/** Search activities related to one or more companies. If empty, search activities without related companies. */
				match?: Array<number> | null;
				/** Search activities not related to one or more companies. If empty, search activities with one or more related companies */
				not_match?: Array<number> | null;
			} | null;
			/** The filter by peoples */
			peoples?: {
				/** Search activities related to one or more peoples. If empty, search activities without related peoples. */
				match?: Array<number> | null;
				/** Search activities not related to one or more peoples. If empty, search activities with one or more related peoples */
				not_match?: Array<number> | null;
			} | null;
			'event.labels'?: SellsyDealsFiltersFragment150Input;
			'task.labels'?: SellsyDealsFiltersFragment151Input;
			/** The filter by phonecall statuses */
			'phonecall.statuses'?: Array<string> | null;
			/** The filter by phonecall sources */
			'phonecall.sources'?: Array<string> | null;
			'phonecall.labels'?: SellsyDealsFiltersFragment152Input;
			/** The filter by related types */
			'related.types'?: {
				/** Search activities related to one or more types. */
				match?: Array<'document' | 'third' | 'opportunity' | 'people'> | null;
				/** Search activities not related to one or more types. */
				not_match?: Array<
					'document' | 'third' | 'opportunity' | 'people'
				> | null;
			} | null;
		};
	};
	'addresses.list': Record<string, never>;
	'ai.extractExtraction': {
		/** Kind of data to extract */
		type: 'email_signature';
		/** Free text to extract data from */
		text: string;
	};
	'assignedStaffLabels.list': {
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** The order field */
		order?: 'id' | 'rank';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** Additional object included in the result */
		embed?: Array<'translations'>;
	};
	'calendarEvents.create': {
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related,… */
		embed?: Array<
			| 'company'
			| 'contact'
			| 'individual'
			| 'owner'
			| 'related'
			| 'participants'
			| 'acl'
		>;
		/** Calendar event title */
		title: string;
		/** Calendar event description */
		description?: string | null;
		/** start date and time of calendar event */
		datetime_start: string;
		/** end date and time of calendar event */
		datetime_end: string;
		/** Calendar event is private or public */
		is_private?: boolean;
		/** Calendar event is scheduled for the whole day */
		all_day?: boolean;
		/** Label id for event */
		label_id: number;
		/** Calendar id for event */
		provider_calendar?: string;
		/** Participants (Staff, Contact or External Participants) */
		participants?: Array<{
			/** Id of participant */
			id?: number | string;
			/** Type of participant */
			type?: 'staff' | 'contact' | 'external';
		}>;
		/** Main object related to the calendar event (limit to 1). */
		related?: Array<{
			id: number;
			type:
				| 'opportunity'
				| 'company'
				| 'individual'
				| 'contact'
				| 'estimate'
				| 'invoice'
				| 'creditnote'
				| 'order';
		}>;
		/** Date of creation of the calendar event */
		created?: string;
		/** Priority level of the calendar event */
		priority?: number;
		/** Whether to create a video conference link for the calendar event */
		wants_meet_link?: boolean;
	};
	'calendarEvents.delete': {
		/** Calendar event id */
		id: number;
	};
	'calendarEvents.get': {
		/** Calendar event id */
		id: number;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related,… */
		embed?: Array<
			| 'company'
			| 'contact'
			| 'individual'
			| 'owner'
			| 'related'
			| 'participants'
			| 'acl'
		>;
	};
	'calendarEvents.getLabels': {
		/** The order field */
		order?: 'rank' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'calendarEvents.list': {
		/** The order field */
		order?: string;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related,… */
		embed?: Array<
			| 'company'
			| 'contact'
			| 'individual'
			| 'owner'
			| 'related'
			| 'participants'
			| 'acl'
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'calendarEvents.searchCalendarEvents': {
		/** The order field */
		order?: 'id' | 'due_date';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related,… */
		embed?: Array<
			| 'company'
			| 'contact'
			| 'individual'
			| 'owner'
			| 'related'
			| 'participants'
			| 'acl'
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** calendar event filters */
		filters?: {
			due_date?: SellsyDealsFiltersFragment149Input;
			/** Owner(s) of event. With an Outlook synchronized calendar, only the authenticated staff can be matched. */
			owners?: Array<number>;
			/** Staff, contact or external contact of event */
			participants?: Array<{
				type?: 'staff' | 'contact' | 'external';
				id?: number | string;
			}>;
			/** Event labels. Events created directly in a synchronized Google or Outlook calendar have no label and never match this filter. */
			labels?: Array<number>;
			/** object(s) linked to event */
			related_objects?: Array<{
				type?: string;
				id?: number;
			}>;
			/** Id(s) of company linked to event */
			companies?: Array<number>;
			/** Id(s) of individuals linked to event */
			individuals?: Array<number>;
			/** Id(s) of contact linked to event */
			contacts?: Array<number>;
			/** Priority level of events */
			priority?: {
				/** Inclusive minimum priority level of events */
				min?: number;
				/** Inclusive maximum priority level of events */
				max?: number;
			};
			/** Event provider ids */
			provider_ids?: Array<string>;
		};
	};
	'calendarEvents.update': {
		/** Calendar event id */
		id: number;
		/** Calendar event title */
		title?: string;
		/** Calendar event description */
		description?: string | null;
		/** start date and time of calendar event */
		datetime_start?: string;
		/** end date and time of calendar event */
		datetime_end?: string;
		/** Calendar event is private or public */
		is_private?: boolean;
		/** Calendar event is scheduled for the whole day */
		all_day?: boolean;
		/** Label id for event */
		label_id?: number;
		/** Calendar id for event */
		provider_calendar?: string;
		/** Participants (Staff, Contact or External Participants) */
		participants?: Array<{
			/** Id of participant */
			id?: number | string;
			/** Type of participant */
			type?: 'staff' | 'contact' | 'external';
		}>;
		/** Main object related to the calendar event (limit to 1). If empty, the link with the existing related object will be removed. */
		related?: Array<{
			id: number;
			type:
				| 'opportunity'
				| 'company'
				| 'individual'
				| 'contact'
				| 'estimate'
				| 'invoice'
				| 'creditnote'
				| 'order';
		}>;
		/** Priority level of the calendar event */
		priority?: number;
		/** Whether to create a video conference link for the calendar event */
		wants_meet_link?: boolean;
	};
	'calendars.list': Record<string, never>;
	'checkLabels.list': {
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** The order field */
		order?: 'id' | 'rank';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** Additional object included in the result */
		embed?: Array<'translations'>;
	};
	'comments.create': {
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related: by object… */
		embed?: Array<
			'owner' | 'related' | 'company' | 'individual' | 'contact' | 'acl'
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Comment content */
		description: string;
		/** if null provided, it'll delete existing timetracking entry for existing comment */
		timetracking?: SellsyCommentUpdateItemFragment119Input | null;
		/** Main object related to the comment (limit to 1) */
		related?: Array<SellsyCommentFiltersFragment120Input>;
		/** Comment parent ID */
		parent_id?: number;
		/** Ids of staffs mentioned in the comment */
		mentioned_staff_ids?: Array<number> | null;
		/** Date of creation of the comment */
		created?: string;
	};
	'comments.delete': {
		/** Comment id */
		id: number;
	};
	'comments.get': {
		/** Comment id */
		id: number;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related: by object… */
		embed?: Array<
			'owner' | 'related' | 'company' | 'individual' | 'contact' | 'acl'
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'comments.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related: by object… */
		embed?: Array<
			'owner' | 'related' | 'company' | 'individual' | 'contact' | 'acl'
		>;
		/** The order field */
		order?: 'id' | 'updated' | 'created';
	};
	'comments.searchComments': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related: by object… */
		embed?: Array<
			'owner' | 'related' | 'company' | 'individual' | 'contact' | 'acl'
		>;
		/** The order field */
		order?: 'id' | 'updated' | 'created';
		filters: {
			/** Filter the comments list by owners */
			owners?: Array<number>;
			/** Filter the comments list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the comments list by modification date */
			updated?: {
				start?: string;
				end?: string;
			};
			/** Filter the comments list by parent ID */
			parent_id?: number;
			/** Filter the comments list by related objects */
			related_objects?: Array<{
				type:
					| 'opportunity'
					| 'company'
					| 'individual'
					| 'contact'
					| 'item'
					| 'estimate'
					| 'creditnote'
					| 'order'
					| 'delivery'
					| 'proforma'
					| 'invoice'
					| 'model'
					| 'purchase-order'
					| 'purchase-delivery'
					| 'purchase-invoice'
					| 'purchase-creditnote'
					| 'redactor-template'
					| 'redactor-document'
					| 'campaign';
				id: number;
			}>;
			/** Filter the comments list by companies */
			companies?: Array<number>;
			/** Filter the comments list by individuals */
			individuals?: Array<number>;
			/** Filter the comments list by contacts */
			contacts?: Array<number>;
		};
	};
	'comments.update': {
		/** Comment id */
		id: number;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related: by object… */
		embed?: Array<
			'owner' | 'related' | 'company' | 'individual' | 'contact' | 'acl'
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Comment content */
		description?: string;
		/** if null provided, it'll delete existing timetracking entry for existing comment */
		timetracking?: {
			/** Timetracking duration in seconds */
			duration: number;
			/** Timetracking service ID related */
			service: number;
		} | null;
	};
	'companies.convert': {
		/** Company id */
		id: number;
		/** Indicates the type to which the company will be converted. */
		target: 'client';
		also_enable_custom_fields_on_target:
			| {
					/** Choose whether you want all custom fields or none or only some */
					mode?: 'none' | 'all';
			  }
			| {
					/** Choose whether you want all custom fields or none or only some */
					mode?: 'partial';
					/** Indicates whether the custom fields visible on prospects will be visible on customers. */
					ids?: Array<number>;
			  };
	};
	'companies.create': {
		/** Example : `embed[]=invoicing_contact&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - main_contact, dunning_contact,… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'e_invoicing'
			| 'main_contact'
			| 'dunning_contact'
			| 'invoicing_contact'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'share'
			| string
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		type: 'prospect' | 'client' | 'supplier';
		/** Company name */
		name: string;
		/** Company email */
		email?: string | null;
		/** Company website */
		website?: string | null;
		/** Company phone number */
		phone_number?: string | null;
		/** Company mobile number */
		mobile_number?: string | null;
		/** Company Fax number */
		fax_number?: string | null;
		legal_france?: {
			/** Company Siret. Setting or changing it triggers an automatic enrichment of the company, see the create and update company routes */
			siret?: string | null;
			/** Company Siren */
			siren?: string | null;
			/** VAT number */
			vat?: string | null;
			/** APE/NAF Code */
			ape_naf_code?: string | null;
			/** Company type */
			company_type?: string | null;
			/** RCS immatriculation code */
			rcs_immatriculation?: string | null;
			/** The company declares it has no French legal identifiers — SIREN, SIRET and VAT requirements are skipped for electronic invoicing */
			force_vat_exempt?: boolean;
		};
		/** Company Capital */
		capital?: string | null;
		/** Company reference */
		reference?: string | null;
		/** Note on company */
		note?: string;
		/** Auxiliary code */
		auxiliary_code?: string | null;
		social?: SellsyCompanyFragment3Input;
		/** Company Rate category id */
		rate_category_id?: number | null;
		/** Company accounting code id */
		accounting_code_id?: number | null;
		/** Company accouting purchase code id */
		accounting_purchase_code_id?: number | null;
		/** Owner of the company (Staff id expected) */
		owner_id?: number;
		/** Status archived or not */
		is_archived?: boolean;
		/** Company business segment */
		business_segment?: number | null;
		/** Number of employees of company */
		number_of_employees?: number | null;
		/** Description of the company main activity */
		main_activity_description?: string | null;
		/** list of campaign type subscribed */
		marketing_campaigns_subscriptions?: Array<
			'sms' | 'phone' | 'email' | 'postal_mail' | 'custom'
		>;
		/** Default e-invoicing routing address identifier */
		einvoicing_electronic_address?: string | null;
		/** Date of creation of the company */
		created?: string;
	};
	'companies.createAddresses': {
		/** Company id */
		companyId: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Address name */
		name: string;
		/** Address line one */
		address_line_1: string;
		/** Address line two */
		address_line_2?: string | null;
		/** Address line three */
		address_line_3?: string | null;
		/** Address line four */
		address_line_4?: string | null;
		/** Address postal code */
		postal_code: string;
		/** Address city name */
		city: string;
		/** Address country code */
		country_code: string;
		/** default to true if no invoicing address is already defined, false otherwise */
		is_invoicing_address?: boolean;
		/** default to true if no delivery address is already defined, false otherwise */
		is_delivery_address?: boolean;
		geocode?: {
			lat?: number | null;
			lng?: number | null;
		};
	};
	'companies.createPayments': {
		/** Company identifier */
		id: number;
		/** Payment identifier */
		number?: string;
		/** Payment date (ISO 8601) */
		paid_at: string;
		/** Payment method id */
		payment_method_id: number;
		/** Payment type */
		type: 'credit' | 'debit';
		/** Amount of payment */
		amount: {
			/** Amount (cannot be zero or negative) */
			value: string;
			/** Currency (ISO 4217) */
			currency: string | null;
		};
		/** Note of payment */
		note?: string | null;
	};
	'companies.delete': {
		/** Company id */
		id: number;
	};
	'companies.deleteAddresses': {
		/** Company id */
		companyId: number;
		/** Address id */
		id: number;
	};
	'companies.exportCompanies': {
		/** The order field */
		order?: 'name' | 'id' | 'created_at' | 'updated_at';
		/** Example : `embed[]=invoicing_contact&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - main_contact, dunning_contact,… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'e_invoicing'
			| 'main_contact'
			| 'dunning_contact'
			| 'invoicing_contact'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'share'
			| string
		>;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** Export output format */
		output_format: 'csv' | 'parquet' | 'ndjson';
		/** Character encoding for the export csv */
		charset: 'UTF-8' | 'ISO-8859-1';
		/** Custom name for the export */
		custom_name?: string | null;
		/** Whether to send an email notification when the export is complete */
		send_email?: boolean;
		/** Specifies the format and content of the exported rows. This field determines which columns are included in the export, independent of the final file format (csv, pdf). For standard API output, just fill "api". */
		columns: 'api';
		/** Company filters */
		filters: {
			/** Filter the company list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the company list by last update date */
			updated_at?: {
				start?: string;
				end?: string;
			};
			/** Filter the company list by name (exact search) */
			name?: string;
			/** Filter the company list by email (exact search) */
			email?: string;
			/** Filter the company list by type */
			type?:
				| 'prospect'
				| 'client'
				| 'supplier'
				| Array<'prospect' | 'client' | 'supplier'>;
			/** Filter the company list by is_archived */
			is_archived?: boolean;
			/** Filter the company list for the given contacts */
			contacts?: Array<number>;
			/** Filter the company list by siret */
			siret?: string;
			/** Filter the company list by VAT number (tva intracom) */
			vat?: string;
			/** Filter companies list by ID */
			id?: Array<number>;
			/** Filter the company list by country code (main address only) */
			country_code?: string;
			/** Filter the company list by postal code (main address only) */
			postal_code?: Array<string>;
			favourite_filter?: SellsyContactFiltersFragment56Input;
			/** Filter the company list by reference (exact search, case insensitive) */
			reference?: Array<string>;
			/** Filter the company list by auxiliary code (exact search, case insensitive) */
			auxiliary_codes?: Array<string>;
			/** Filter the company list by accounting code ID */
			accounting_code_ids?: Array<number>;
			/** Filter the company list by accounting purchase code ID */
			accounting_purchase_code_ids?: Array<number>;
			/** Filter the company list by employee count range */
			number_of_employees?: {
				min?: number;
				max?: number;
			};
		};
	};
	'companies.get': {
		/** Company id */
		id: number;
		/** Example : `embed[]=invoicing_contact&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - main_contact, dunning_contact,… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'e_invoicing'
			| 'main_contact'
			| 'dunning_contact'
			| 'invoicing_contact'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'share'
			| string
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'companies.getAddresses': {
		/** Company id */
		companyId: number;
	};
	'companies.getCompanyAddress': {
		/** Company id */
		companyId: number;
		/** Address id */
		id: number;
	};
	'companies.getContacts': {
		/** Company id */
		id: number;
		/** The order field */
		order?: string;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Example : `embed[]=delivery_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - estimates,invoices,orders,deliveries:… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'company'
			| 'share'
			| string
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'companies.getCustomFields': {
		/** Company id */
		id: number;
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint.<br /> value_details will add extra data for custom field of the following types:<br /> - Client/Prospect/Supplier (scope `companies.read`, `individuals.read`)<br />… */
		embed?: Array<'value_details'>;
	};
	'companies.getFavouriteFilters': {
		/** The order field */
		order?: 'name' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'companies.getFiles': {
		/** Company id */
		companyId: number;
	};
	'companies.getSmartTags': {
		/** Company id */
		companyId: number;
	};
	'companies.linkContacts': {
		/** Company id */
		companyId: number;
		/** Contact id */
		contactId: number;
		/** Roles given to contact.<br><br> <i>Note that custom roles will be ignored if company has no contact yet, the first contact will get all roles by default.</i> */
		roles?: Array<'main' | 'invoicing' | 'dunning'> | null;
	};
	'companies.linkSmartTags': {
		/** Company id */
		companyId: number;
		body: Array<
			| {
					/** value of smart tags */
					value: string;
			  }
			| {
					/** id of smart tags */
					id: number;
			  }
		> | null;
	};
	'companies.list': {
		/** The order field */
		order?: 'name' | 'id' | 'created_at' | 'updated_at';
		/** Example : `embed[]=invoicing_contact&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - main_contact, dunning_contact,… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'e_invoicing'
			| 'main_contact'
			| 'dunning_contact'
			| 'invoicing_contact'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'share'
			| string
		>;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'companies.searchCompanies': {
		/** The order field */
		order?: 'name' | 'id' | 'created_at' | 'updated_at';
		/** Example : `embed[]=invoicing_contact&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - main_contact, dunning_contact,… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'e_invoicing'
			| 'main_contact'
			| 'dunning_contact'
			| 'invoicing_contact'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'share'
			| string
		>;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Company filters */
		filters: {
			/** Filter the company list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the company list by last update date */
			updated_at?: {
				start?: string;
				end?: string;
			};
			/** Filter the company list by name (exact search) */
			name?: string;
			/** Filter the company list by email (exact search) */
			email?: string;
			/** Filter the company list by type */
			type?:
				| 'prospect'
				| 'client'
				| 'supplier'
				| Array<'prospect' | 'client' | 'supplier'>;
			/** Filter the company list by is_archived */
			is_archived?: boolean;
			/** Filter the company list for the given contacts */
			contacts?: Array<number>;
			/** Filter the company list by siret */
			siret?: string;
			/** Filter the company list by VAT number (tva intracom) */
			vat?: string;
			/** Filter companies list by ID */
			id?: Array<number>;
			/** Filter the company list by country code (main address only) */
			country_code?: string;
			/** Filter the company list by postal code (main address only) */
			postal_code?: Array<string>;
			favourite_filter?: SellsyContactFiltersFragment56Input;
			/** Filter the company list by reference (exact search, case insensitive) */
			reference?: Array<string>;
			/** Filter the company list by auxiliary code (exact search, case insensitive) */
			auxiliary_codes?: Array<string>;
			/** Filter the company list by accounting code ID */
			accounting_code_ids?: Array<number>;
			/** Filter the company list by accounting purchase code ID */
			accounting_purchase_code_ids?: Array<number>;
			/** Filter the company list by employee count range */
			number_of_employees?: {
				min?: number;
				max?: number;
			};
		};
	};
	'companies.setSharing': {
		/** Company id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'companies.unlinkContacts': {
		/** Company id */
		companyId: number;
		/** Contact id */
		contactId: number;
	};
	'companies.update': {
		/** Company id */
		id: number;
		/** Example : `embed[]=invoicing_contact&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - main_contact, dunning_contact,… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'e_invoicing'
			| 'main_contact'
			| 'dunning_contact'
			| 'invoicing_contact'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'share'
			| string
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Company name */
		name?: string;
		/** Company email */
		email?: string | null;
		/** Company website */
		website?: string | null;
		/** Company phone number */
		phone_number?: string | null;
		/** Company mobile number */
		mobile_number?: string | null;
		/** Company Fax number */
		fax_number?: string | null;
		legal_france?: SellsySellsyParameterFragment57Input;
		/** Company Capital */
		capital?: string | null;
		/** Company reference */
		reference?: string | null;
		/** Note on company */
		note?: string;
		/** Auxiliary code */
		auxiliary_code?: string | null;
		social?: SellsyCompanyFragment3Input;
		/** Company Rate category id */
		rate_category_id?: number | null;
		/** Company accounting code id */
		accounting_code_id?: number | null;
		/** Company accouting purchase code id */
		accounting_purchase_code_id?: number | null;
		/** Owner of the company (Staff id expected) */
		owner_id?: number;
		/** Status archived or not */
		is_archived?: boolean;
		/** Company business segment */
		business_segment?: number | null;
		/** Number of employees of company */
		number_of_employees?: number | null;
		/** Description of the company main activity */
		main_activity_description?: string | null;
		/** list of campaign type subcribed */
		marketing_campaigns_subscriptions?: Array<
			'sms' | 'phone' | 'email' | 'postal_mail' | 'custom'
		>;
		/** Default e-invoicing routing address identifier */
		einvoicing_electronic_address?: string | null;
	};
	'companies.updateAddresses': {
		/** Company id */
		companyId: number;
		/** Address id */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Address name */
		name?: string;
		/** Address line one */
		address_line_1?: string;
		/** Address line two */
		address_line_2?: string | null;
		/** Address line three */
		address_line_3?: string | null;
		/** Address line four */
		address_line_4?: string | null;
		/** Address postal code */
		postal_code?: string;
		/** Address city name */
		city?: string;
		/** Address country code */
		country_code?: string;
		is_invoicing_address?: boolean;
		is_delivery_address?: boolean;
		geocode?: {
			lat?: number | null;
			lng?: number | null;
		};
	};
	'companies.updateContacts': {
		/** Company id */
		companyId: number;
		/** Contact id */
		contactId: number;
		/** Roles given to contact. */
		roles?: Array<'main' | 'invoicing' | 'dunning'>;
	};
	'companies.updateCustomFields': {
		/** Company id */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Custom fields */
		body: Array<{
			/** Custom Field id */
			id: number;
			value:
				| (
						| string
						| null
						| {
								/** Amount. Will use the default one if null. Numeric value */
								amount: string | null;
								/** Currency (ISO 4217). Will use the default one if null */
								currency: string | null;
						  }
						| null
						| {
								/** Value of custom field. Numeric value */
								number: string | null;
								/** Unit ID */
								unit_id: number | null;
						  }
						| null
						| number
						| null
						| Array<number>
						| null
						| boolean
						| null
				  )
				| null;
		}>;
	};
	'contacts.create': {
		/** Example : `embed[]=delivery_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - estimates,invoices,orders,deliveries:… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'company'
			| 'share'
			| string
		>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Civility of staff */
		civility?: 'mr' | 'mrs' | 'ms' | null;
		/** Contact first name */
		first_name?: string | null;
		/** Contact name */
		last_name: string;
		/** Contact email */
		email?: string | null;
		/** Contact website */
		website?: string | null;
		/** Contact phone number */
		phone_number?: string | null;
		/** Contact mobile number */
		mobile_number?: string | null;
		/** Contact Fax number */
		fax_number?: string | null;
		/** Contact job */
		position?: string | null;
		/** Contact birth date */
		birth_date?: string | null;
		/** Contact avatar */
		avatar?: string | null;
		/** Note on contact */
		note?: string;
		social?: SellsyCompanyFragment3Input;
		sync?: {
			/** Activate the mailchimp synchronization */
			mailchimp?: boolean;
			/** Activate the mailjet synchronization */
			mailjet?: boolean;
			/** Activate the simplemail synchronization */
			simplemail?: boolean;
		};
		/** Datetime of creating contact */
		created?: string;
		/** Status archived or not */
		is_archived?: boolean;
		/** list of campaign type subcribed */
		marketing_campaigns_subscriptions?: Array<
			'sms' | 'phone' | 'email' | 'postal_mail' | 'custom'
		>;
		/** Whether the contact consents to email tracking */
		email_tracking_optin?: boolean;
		_embed?: SellsyContactItemFragment12Input;
		/** Owner of the contact (Staff id expected) */
		owner_id?: number;
		/** Optional custom field values, saved with the contact in the same request (same format as the custom-fields route). They are validated along with the contact: on any error, nothing is saved. When this key is sent, every required contact custom field must be in it, unless the contact already has a… */
		custom_fields?: Array<{
			/** Custom Field id */
			id: number;
			value: SellsySellsyParameterFragment105Input;
		}>;
	};
	'contacts.createAddresses': {
		/** Contact id */
		contactId: number;
		/** Address name */
		name: string;
		/** Address line one */
		address_line_1: string;
		/** Address line two */
		address_line_2?: string | null;
		/** Address line three */
		address_line_3?: string | null;
		/** Address line four */
		address_line_4?: string | null;
		/** Address postal code */
		postal_code: string;
		/** Address city name */
		city: string;
		/** Address country code */
		country_code: string;
		/** default to true if no invoicing address is already defined, false otherwise */
		is_invoicing_address?: boolean;
		/** default to true if no delivery address is already defined, false otherwise */
		is_delivery_address?: boolean;
		geocode?: {
			lat?: number | null;
			lng?: number | null;
		};
	};
	'contacts.delete': {
		/** Contact id */
		id: number;
	};
	'contacts.deleteAddresses': {
		/** Contact id */
		contactId: number;
		/** Address id */
		id: number;
	};
	'contacts.exportContacts': {
		/** The order field */
		order?: 'id' | 'name' | 'created_at';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** Example : `embed[]=delivery_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - estimates,invoices,orders,deliveries:… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'company'
			| 'share'
			| string
		>;
		/** Export output format */
		output_format: 'csv' | 'parquet' | 'ndjson';
		/** Character encoding for the export csv */
		charset: 'UTF-8' | 'ISO-8859-1';
		/** Custom name for the export */
		custom_name?: string | null;
		/** Whether to send an email notification when the export is complete */
		send_email?: boolean;
		/** Specifies the format and content of the exported rows. This field determines which columns are included in the export, independent of the final file format (csv, pdf). For standard API output, just fill "api". */
		columns: 'api';
		/** contact filters */
		filters: {
			/** Filter the contacts list by companies ID */
			companies?: Array<number>;
			/** Filter the contacts list by individuals ID */
			individuals?: Array<number>;
			/** Filter the contact list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the contact list by last update date */
			updated?: {
				start?: string;
				end?: string;
			};
			/** Filter the contact list by lastname (exact search) */
			last_name?: string;
			/** Filter the contact list by birth date-time */
			birth_date?: {
				start?: string;
				end?: string;
			};
			/** Filter the contact list by email (exact search) */
			email?: string;
			/** Filter the contact list by phone number (exact search) */
			phone_number?: string;
			/** Filter contact list by mobile number (exact search) */
			mobile_number?: string;
			/** Filter the contacts list by contacts ID */
			id?: Array<number>;
			favourite_filter?: SellsyContactFiltersFragment56Input;
			/** Filter contacts according to whether or not they are related to companies and individuals */
			is_linked?: boolean;
			/** Filter the contacts list by country code (main address only) */
			country_code?: string;
			/** Filter the contacts list by postal code (main address only) */
			postal_code?: Array<string>;
		};
	};
	'contacts.get': {
		/** Contact id */
		id: number;
		/** Example : `embed[]=delivery_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - estimates,invoices,orders,deliveries:… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'company'
			| 'share'
			| string
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'contacts.getAddresses': {
		/** Contact id */
		contactId: number;
	};
	'contacts.getCompanies': {
		/** Contact id */
		id: number;
		/** Example : `embed[]=invoicing_contact&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - main_contact, dunning_contact,… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'e_invoicing'
			| 'main_contact'
			| 'dunning_contact'
			| 'invoicing_contact'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'share'
			| string
		>;
	};
	'contacts.getContactAddress': {
		/** Contact id */
		contactId: number;
		/** Address id */
		id: number;
	};
	'contacts.getCustomFields': {
		/** Contact id */
		contactId: number;
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint.<br /> value_details will add extra data for custom field of the following types:<br /> - Client/Prospect/Supplier (scope `companies.read`, `individuals.read`)<br />… */
		embed?: Array<'value_details'>;
	};
	'contacts.getFavouriteFilters': {
		/** The order field */
		order?: 'name' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'contacts.getFiles': {
		/** Contact id */
		contactId: number;
	};
	'contacts.getSmartTags': {
		/** Contact id */
		contactId: number;
	};
	'contacts.linkSmartTags': {
		/** Contact id */
		contactId: number;
		body: SellsySellsyParameterFragment64Input;
	};
	'contacts.list': {
		/** The order field */
		order?: 'id' | 'name' | 'created_at';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Example : `embed[]=delivery_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - estimates,invoices,orders,deliveries:… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'company'
			| 'share'
			| string
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'contacts.searchContacts': {
		/** The order field */
		order?: 'id' | 'name' | 'created_at';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Example : `embed[]=delivery_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - estimates,invoices,orders,deliveries:… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'company'
			| 'share'
			| string
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** contact filters */
		filters: {
			/** Filter the contacts list by companies ID */
			companies?: Array<number>;
			/** Filter the contacts list by individuals ID */
			individuals?: Array<number>;
			/** Filter the contact list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the contact list by last update date */
			updated?: {
				start?: string;
				end?: string;
			};
			/** Filter the contact list by lastname (exact search) */
			last_name?: string;
			/** Filter the contact list by birth date-time */
			birth_date?: {
				start?: string;
				end?: string;
			};
			/** Filter the contact list by email (exact search) */
			email?: string;
			/** Filter the contact list by phone number (exact search) */
			phone_number?: string;
			/** Filter contact list by mobile number (exact search) */
			mobile_number?: string;
			/** Filter the contacts list by contacts ID */
			id?: Array<number>;
			/** Id of favourite filters <br><i>(see endpoint to list favourite filters)</i> */
			favourite_filter?: number;
			/** Filter contacts according to whether or not they are related to companies and individuals */
			is_linked?: boolean;
			/** Filter the contacts list by country code (main address only) */
			country_code?: string;
			/** Filter the contacts list by postal code (main address only) */
			postal_code?: Array<string>;
		};
	};
	'contacts.setSharing': {
		/** Contact id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'contacts.update': {
		/** Contact id */
		id: number;
		/** Example : `embed[]=delivery_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - estimates,invoices,orders,deliveries:… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'company'
			| 'share'
			| string
		>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Civility of staff */
		civility?: 'mr' | 'mrs' | 'ms' | null;
		/** Contact first name */
		first_name?: string | null;
		/** Contact name */
		last_name?: string;
		/** Contact email */
		email?: string | null;
		/** Contact website */
		website?: string | null;
		/** Contact phone number */
		phone_number?: string | null;
		/** Contact mobile number */
		mobile_number?: string | null;
		/** Contact Fax number */
		fax_number?: string | null;
		/** Contact job */
		position?: string | null;
		/** Contact birth date */
		birth_date?: string | null;
		/** Contact avatar */
		avatar?: string | null;
		/** Note on contact */
		note?: string;
		social?: SellsyCompanyFragment3Input;
		sync?: {
			/** Activate the mailchimp synchronization */
			mailchimp?: boolean;
			/** Activate the mailjet synchronization */
			mailjet?: boolean;
			/** Activate the simplemail synchronization */
			simplemail?: boolean;
		};
		/** Status archived or not */
		is_archived?: boolean;
		/** list of campaign type subcribed */
		marketing_campaigns_subscriptions?: Array<
			'sms' | 'phone' | 'email' | 'postal_mail' | 'custom'
		>;
		/** Whether the contact consents to email tracking */
		email_tracking_optin?: boolean;
		_embed?: SellsyContactItemFragment12Input;
		/** Owner of the contact (Staff id expected) */
		owner_id?: number;
		custom_fields?: SellsyContactCreateItemFragment122Input;
	};
	'contacts.updateAddresses': {
		/** Contact id */
		contactId: number;
		/** Address id */
		id: number;
		/** Address name */
		name?: string;
		/** Address line one */
		address_line_1?: string;
		/** Address line two */
		address_line_2?: string | null;
		/** Address line three */
		address_line_3?: string | null;
		/** Address line four */
		address_line_4?: string | null;
		/** Address postal code */
		postal_code?: string;
		/** Address city name */
		city?: string;
		/** Address country code */
		country_code?: string;
		is_invoicing_address?: boolean;
		is_delivery_address?: boolean;
		geocode?: {
			lat?: number | null;
			lng?: number | null;
		};
	};
	'contacts.updateCustomFields': {
		/** Contact id */
		contactId: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		body: SellsySellsyParameterFragment63Input;
	};
	'countries.list': {
		/** translation of the country name */
		language?: 'fr' | 'en';
	};
	'creditNotes.compute': {
		/** Credit note number (shouldn't be provided if draft numbering is enabled) */
		number?: string;
		/** Date of the credit note */
		date?: string;
		/** Due date of the credit note */
		due_date?: string;
		/** Created date of credit note */
		created?: string;
		/** Subject of the credit note */
		subject?: string;
		/** Currency code of the credit note */
		currency?: string;
		/** Global discount applied on the credit note */
		discount?: {
			type?: 'percent' | 'amount';
			/** value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		/** Objects linked to the credit note : - There can be only one company or one individual at a time (required) - For Company & Individual, only `client`, `prospect` type are allowed - Contact is the contact of company linked to the credit note. There may be no or one contact. - Opportunity is the… */
		related: Array<{
			/** ID of related */
			id?: number;
			/** Type of related */
			type?: 'company' | 'individual' | 'opportunity' | 'contact';
		}>;
		/** Public link of the credit note */
		public_link_enabled?: boolean;
		/** Credit note's owner (staff id) */
		owner_id?: number;
		/** Service dates on the document if enabled.<br/> When e-invoicing emission is enabled on the account, a credit note not linked to an invoice (global discount credit note) must carry its service dates, otherwise it can be rejected by the e-invoicing platform. */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Staff in charge of the document */
		assigned_staff_id?: number;
		/** Notes of the credit note */
		note?: string;
		/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
		company_reference?: string | null;
		/** Company or individual name displayed on the document. If not provided, a new document takes the name of the related company or individual, and an update keeps the name already on the document unless the related company or individual changes. */
		company_name?: string;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** payments methods allowed on the credit note */
		payment_method_ids?: Array<number> | null;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. When the account is set up for e-invoicing, the resolved issuer address must be complete (street, postal code, city and country) — otherwise the document is rejected. */
		issuer_address_id?: number;
		/** E-invoicing routing address identifier for this document */
		einvoicing_electronic_address?: string | null;
		/** Contract number referenced by the credit note.<br/> When e-invoicing emission is enabled on the account, a credit note not linked to an invoice (global discount credit note) must carry a contract number, otherwise it can be rejected by the e-invoicing platform. */
		contract_number?: string | null;
		use_ecotax?: SellsyCreateModelFragment100Input;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		save_related_preferences?: SellsyEstimateCreateFragment131Input;
		rows?: Array<SellsyEstimateCreateFragment137Input> | null;
		parent?:
			| (
					| {
							/** Invoice the credit note is raised from. It must not be a draft, a point of sale invoice or a progress invoice.<br/> When e-invoicing emission is enabled on the account, a credit note not linked to an invoice (global discount credit note) must carry a `contract_number` and `service_dates`,… */
							type?: 'invoice';
							/** Parent object id */
							id?: number;
					  }
					| SellsyEstimateCreateFragment207Input
			  )
			| null;
		/** Rate Category to apply on document (By default, the rate_category_id will be that of company) */
		rate_category_id?: number;
		custom_fields?: SellsyCreateModelFragment103Input;
		/** Id of the credit note being edited. */
		id?: number;
	};
	'creditNotes.create': {
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'fiscal_year'
			| 'related'
			| 'contact'
			| 'company'
			| 'opportunities'
			| 'individual'
			| 'currency'
			| 'owner'
			| 'acl'
			| 'smart_tags'
			| 'discount_incl_taxes'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Credit note number (shouldn't be provided if draft numbering is enabled) */
		number?: string;
		/** Date of the credit note */
		date?: string;
		/** Due date of the credit note */
		due_date?: string;
		/** Created date of credit note */
		created?: string;
		/** Subject of the credit note */
		subject?: string;
		/** Currency code of the credit note */
		currency?: string;
		/** Global discount applied on the credit note */
		discount?: {
			type?: 'percent' | 'amount';
			/** value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		/** Objects linked to the credit note : - There can be only one company or one individual at a time (required) - For Company & Individual, only `client`, `prospect` type are allowed - Contact is the contact of company linked to the credit note. There may be no or one contact. - Opportunity is the… */
		related: Array<{
			/** ID of related */
			id?: number;
			/** Type of related */
			type?: 'company' | 'individual' | 'opportunity' | 'contact';
		}>;
		/** Public link of the credit note */
		public_link_enabled?: boolean;
		/** Credit note's owner (staff id) */
		owner_id?: number;
		/** Service dates on the document if enabled.<br/> When e-invoicing emission is enabled on the account, a credit note not linked to an invoice (global discount credit note) must carry its service dates, otherwise it can be rejected by the e-invoicing platform. */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Staff in charge of the document */
		assigned_staff_id?: number;
		/** Notes of the credit note */
		note?: string;
		/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
		company_reference?: string | null;
		/** Company or individual name displayed on the document. If not provided, a new document takes the name of the related company or individual, and an update keeps the name already on the document unless the related company or individual changes. */
		company_name?: string;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** payments methods allowed on the credit note */
		payment_method_ids?: Array<number> | null;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. When the account is set up for e-invoicing, the resolved issuer address must be complete (street, postal code, city and country) — otherwise the document is rejected. */
		issuer_address_id?: number;
		/** E-invoicing routing address identifier for this document */
		einvoicing_electronic_address?: string | null;
		/** Contract number referenced by the credit note.<br/> When e-invoicing emission is enabled on the account, a credit note not linked to an invoice (global discount credit note) must carry a contract number, otherwise it can be rejected by the e-invoicing platform. */
		contract_number?: string | null;
		use_ecotax?: SellsyCreateModelFragment100Input;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		save_related_preferences?: SellsyEstimateCreateFragment131Input;
		rows?: Array<SellsyEstimateCreateFragment137Input> | null;
		parent?:
			| (
					| {
							/** Invoice the credit note is raised from. It must not be a draft, a point of sale invoice or a progress invoice.<br/> When e-invoicing emission is enabled on the account, a credit note not linked to an invoice (global discount credit note) must carry a `contract_number` and `service_dates`,… */
							type?: 'invoice';
							/** Parent object id */
							id?: number;
					  }
					| SellsyEstimateCreateFragment207Input
			  )
			| null;
		/** Rate Category to apply on document (By default, the rate_category_id will be that of company) */
		rate_category_id?: number;
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'creditNotes.get': {
		/** Credit Note ID */
		id: number;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'fiscal_year'
			| 'related'
			| 'contact'
			| 'company'
			| 'opportunities'
			| 'individual'
			| 'currency'
			| 'owner'
			| 'acl'
			| 'smart_tags'
			| 'discount_incl_taxes'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
	};
	'creditNotes.getCustomFields': {
		/** Credit note id */
		id: number;
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint.<br /> value_details will add extra data for custom field of the following types:<br /> - Client/Prospect/Supplier (scope `companies.read`, `individuals.read`)<br />… */
		embed?: Array<'value_details'>;
	};
	'creditNotes.getFavouriteFilters': {
		/** The order field */
		order?: 'name' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'creditNotes.getFiles': {
		/** Document id */
		documentId: number;
	};
	'creditNotes.getInvoices': {
		/** Credit note id */
		id: number;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'creditNotes.getPayments': {
		/** Credit note ID */
		id: number;
		/** The order field */
		order?: 'paid_at' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
	};
	'creditNotes.getSmartTags': {
		/** Credit note ID */
		id: number;
	};
	'creditNotes.linkDiscountInclTaxes': {
		/** Credit note identifier */
		creditNoteId: number;
		/** Discount including taxes identifier */
		discountId: number;
		/** Discount including taxes quantity */
		quantity: number;
		/** Discount including taxes amount */
		amount?: string;
	};
	'creditNotes.linkInvoices': {
		/** Credit note identifier */
		creditNoteId: number;
		/** Invoice identifier */
		invoiceId: number;
		/** Amount to be balanced on the document */
		amount: string;
	};
	'creditNotes.linkPayments': {
		/** Credit note identifier */
		documentId: number;
		/** Payment identifier */
		paymentId: number;
		/** Amount to link from payment to document.<br> Must be greater than zero, and less than amount left to solve on payment and on document. If the document has deadlines, the payment will solve the deadlines in chronological order. */
		amount: number;
	};
	'creditNotes.linkSmartTags': {
		/** Credit note ID */
		id: number;
		body: SellsySellsyParameterFragment64Input;
	};
	'creditNotes.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'fiscal_year'
			| 'related'
			| 'contact'
			| 'company'
			| 'opportunities'
			| 'individual'
			| 'currency'
			| 'owner'
			| 'acl'
			| 'smart_tags'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Order field */
		order?: 'id' | 'number' | 'created' | 'date' | 'amount';
	};
	'creditNotes.searchCreditNotes': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'fiscal_year'
			| 'related'
			| 'contact'
			| 'company'
			| 'opportunities'
			| 'individual'
			| 'currency'
			| 'owner'
			| 'acl'
			| 'smart_tags'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Order field */
		order?: 'id' | 'number' | 'created' | 'date' | 'amount';
		/** Filters on credit notes */
		filters: {
			/** Filter credit notes list by status */
			status?: Array<
				'draft' | 'stored' | 'partialspend' | 'spent' | 'cancelled'
			>;
			/** Filter the list by e-invoicing lifecycle status code, as returned by the `lifecycle_status.status` field. Applies on top of `status`, which targets the classic status: a request setting both returns documents matching each of them. The `Status` column is the label returned alongside the code in… */
			lifecycle_status?: Array<
				| 200
				| 201
				| 202
				| 203
				| 204
				| 205
				| 206
				| 207
				| 208
				| 209
				| 210
				| 211
				| 212
				| 213
				| 214
				| 220
				| 221
				| 224
				| 227
				| 501
				| 900
				| 1000
			>;
			related_objects?: Array<{
				type?: 'company' | 'individual' | 'opportunity';
				id?: number;
			}>;
			/** Filter the credit note list by last update date */
			updated?: {
				start?: string;
				end?: string;
			};
			/** Filter the credit note if is deposit or not */
			is_deposit?: boolean;
			favourite_filter?: SellsyContactFiltersFragment56Input;
		};
	};
	'creditNotes.setSharing': {
		/** Credit note id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'creditNotes.unlinkDiscountInclTaxes': {
		/** Credit note identifier */
		creditNoteId: number;
		/** Discount including taxes identifier */
		discountId: number;
	};
	'creditNotes.unlinkInvoices': {
		/** Credit note identifier */
		creditNoteId: number;
		/** Invoice identifier */
		invoiceId: number;
	};
	'creditNotes.unlinkPayments': {
		/** Credit note identifier */
		documentId: number;
		/** Payment identifier */
		paymentId: number;
	};
	'creditNotes.update': {
		/** Credit Note ID */
		id: number;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'fiscal_year'
			| 'related'
			| 'contact'
			| 'company'
			| 'opportunities'
			| 'individual'
			| 'currency'
			| 'owner'
			| 'acl'
			| 'smart_tags'
			| 'discount_incl_taxes'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Credit note number (shouldn't be provided if draft numbering is enabled) */
		number?: string;
		/** Date of the credit note */
		date?: string;
		/** Due date of the credit note */
		due_date?: string;
		/** Created date of credit note */
		created?: string;
		/** Subject of the credit note */
		subject?: string;
		/** Currency code of the credit note */
		currency?: string;
		/** Global discount applied on the credit note */
		discount?: {
			type?: 'percent' | 'amount';
			/** value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		/** Objects linked to the credit note : - There can be only one company or one individual at a time (required) - For Company & Individual, only `client`, `prospect` type are allowed - Contact is the contact of company linked to the credit note. There may be no or one contact. - Opportunity is the… */
		related?: Array<{
			/** ID of related */
			id?: number;
			/** Type of related */
			type?: 'company' | 'individual' | 'opportunity' | 'contact';
		}>;
		/** Public link of the credit note */
		public_link_enabled?: boolean;
		/** Credit note's owner (staff id) */
		owner_id?: number;
		/** Service dates on the document if enabled.<br/> When e-invoicing emission is enabled on the account, a credit note not linked to an invoice (global discount credit note) must carry its service dates, otherwise it can be rejected by the e-invoicing platform. */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Staff in charge of the document */
		assigned_staff_id?: number;
		/** Notes of the credit note */
		note?: string;
		/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
		company_reference?: string | null;
		/** Company or individual name displayed on the document. If not provided, a new document takes the name of the related company or individual, and an update keeps the name already on the document unless the related company or individual changes. */
		company_name?: string;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** payments methods allowed on the credit note */
		payment_method_ids?: Array<number> | null;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. When the account is set up for e-invoicing, the resolved issuer address must be complete (street, postal code, city and country) — otherwise the document is rejected. */
		issuer_address_id?: number;
		/** E-invoicing routing address identifier for this document */
		einvoicing_electronic_address?: string | null;
		/** Contract number referenced by the credit note.<br/> When e-invoicing emission is enabled on the account, a credit note not linked to an invoice (global discount credit note) must carry a contract number, otherwise it can be rejected by the e-invoicing platform. */
		contract_number?: string | null;
		use_ecotax?: SellsyCreateModelFragment100Input;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		save_related_preferences?: SellsyEstimateCreateFragment131Input;
		rows?: Array<SellsyEstimateUpdateFragment233Input> | null;
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'creditNotes.updateCustomFields': {
		/** Credit note id */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		body: SellsySellsyParameterFragment63Input;
	};
	'creditNotes.validate': {
		/** Credit note ID */
		id: number;
		/** Date of document.<br/> > Depending on your conformity settings, the date may not be greater than the current date. */
		date?: string;
		/** E-invoicing routing address the validated document is sent to. Optional — applied when the resolved flow is e-invoicing, or when the company issues through an external accredited platform (PA). Ignored otherwise. */
		einvoicing_electronic_address?: string;
		/** E-invoicing flow applied when validating the document. Optional — when omitted, the recommended flow will be used. When provided, the value is checked against the recommended flow: - if the document is out of the e-invoicing scope, a validation error is returned; - if the detected flow is forced… */
		einvoicing_flow?: 'einvoicing' | 'ereporting';
	};
	'currencies.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'customActivities.create': {
		/** Activity type identifier */
		type_id?: string;
		action?: string;
		/** Object linked to custom activity */
		relation?: {
			type?: 'client' | 'prospect' | 'supplier' | 'opportunity' | 'contact';
			id?: number;
		};
		/** Date of activity (ISO 8601) */
		date?: string;
	};
	'customActivities.delete': {
		/** Custom Activity ID */
		id: string;
	};
	'customActivities.get': {
		/** Custom Activity ID */
		id: string;
	};
	'customActivities.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The order field */
		order?: 'date';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
	};
	'customActivities.search': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The order field */
		order?: string;
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		filters: {
			date?: {
				start?: string;
				end?: string;
			};
			/** ID of custom activity type */
			type_id?: string;
			staff_id?: number;
		};
	};
	'customActivities.update': {
		/** Custom Activity ID */
		id: string;
		/** Activity type identifier */
		type_id?: string;
		action?: string;
		/** Object linked to custom activity */
		relation?: {
			type?: 'client' | 'prospect' | 'supplier' | 'opportunity' | 'contact';
			id?: number;
		};
		/** Date of activity (ISO 8601) */
		date?: string;
	};
	'customActivityTypes.create': {
		/** Activity type name */
		name: string;
	};
	'customActivityTypes.get': {
		/** Custom activity type ID */
		id: string;
	};
	'customActivityTypes.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The order field */
		order?: string;
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
	};
	'customActivityTypes.update': {
		/** Custom activity type ID */
		id: string;
		/** Activity type name */
		name: string;
	};
	'customFields.create': {
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Custom Fields filters */
		filters: {
			/** Filter the custom fields by object they can be used on */
			related_object?:
				| 'document'
				| 'contact'
				| 'client'
				| 'prospect'
				| 'supplier'
				| 'item'
				| 'service'
				| 'ticket'
				| 'task'
				| 'purchase'
				| 'opportunity'
				| 'project'
				| 'staff'
				| 'site';
			/** Filter custom fields according to whether they are required or not. */
			is_required?: boolean;
		};
	};
	'customFields.get': {
		/** Custom field id */
		id: number;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'customFields.list': {
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'deliveries.create': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'owner'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'settings'
			| 'assigned_staff'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Order field */
		order?: 'id' | 'number' | 'created' | 'date' | 'amount' | 'delivery_status';
		/** Delivery filters */
		filters: {
			/** Filter the delivery list by status */
			status?: Array<
				'draft' | 'sent' | 'read' | 'partialinvoiced' | 'invoiced'
			>;
			related_objects?: Array<{
				type?: 'company' | 'individual' | 'opportunity';
				id?: number;
			}>;
			/** Filter the delivery list by last update date */
			updated?: {
				start?: string;
				end?: string;
			};
			/** Filter the delivery by delivery state */
			delivery_status?: Array<'none' | 'wait' | 'sent'>;
			favourite_filter?: SellsyContactFiltersFragment56Input;
		};
	};
	'deliveries.get': {
		/** Delivery ID */
		id: number;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'owner'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'settings'
			| 'assigned_staff'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
	};
	'deliveries.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'owner'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'settings'
			| 'assigned_staff'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Order field */
		order?: 'id' | 'number' | 'created' | 'date' | 'amount' | 'delivery_status';
	};
	'deliveries.setSharing': {
		/** Delivery id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'depositInvoices.compute': {
		parent: SellsyDepositInvoiceCreateFragment211Input;
		/** Rows of the deposit invoice. There must be as many deposit lines as there are VAT rates in the parent document. For example, if the parent document has products with VAT rates of 20% and 5.5%, there must be two 'deposit' rows." */
		rows: Array<
			| SellsyDepositInvoiceCreateFragment212Input
			| SellsyDepositInvoiceUpdateFragment213Input
			| SellsyInvoiceOneFragment96Input
			| SellsyInvoiceOneFragment95Input
		>;
		/** Deposit invoice id, if already created */
		id?: number | null;
	};
	'depositInvoices.create': {
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'payment_terms'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'automatic_dunning'
			| 'smart_tags'
			| 'discount_incl_taxes'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'settings'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		parent:
			| {
					/** Estimate must be in the statuses: draft, sent, read, accepted, refused, expired */
					type?: 'estimate';
					/** Parent object id */
					id?: number;
			  }
			| {
					/** Order must be in the statuses: draft, sent, read, accepted, refused, expired */
					type?: 'order';
					/** Parent object id */
					id?: number;
			  }
			| {
					/** Proforma must be in the statuses: draft, sent, read, accepted, refused, expired */
					type?: 'proforma';
					/** Parent object id */
					id?: number;
			  };
		/** Rows of the deposit invoice. There must be as many deposit lines as there are VAT rates in the parent document. For example, if the parent document has products with VAT rates of 20% and 5.5%, there must be two 'deposit' rows." */
		rows: Array<
			| {
					type: 'deposit';
					/** Amount or percent of the deposit row. The amount is expressed including VAT. <br/> Amount is based on the remaining amount of parent : <br/> <ul> <li>If the parent document has 100€ at 20% VAT and there is already a deposit invoice of 60€, the due amount is 40€. </li> <li>Thus, the amount cannot… */
					amount: {
						type: 'amount' | 'percent';
						/** Value of the deposit row */
						value: string;
					};
					/** Tax identifier. Must be one of the VAT rates in the parent document */
					tax_id: number;
					/** Row description */
					description?: string;
			  }
			| SellsyInvoiceOneFragment96Input
			| SellsyInvoiceOneFragment95Input
		>;
		/** Deposit invoice number (shouldn't be provided if draft numbering is enabled) */
		number?: string;
		/** Date of the invoice */
		date?: string;
		/** Subject of the invoice */
		subject?: string;
		/** Currency code of the invoice */
		currency?: string;
		/** Objects linked to the deposit invoice : - Contact is the contact of company linked to the deposit invoice. There may be no or one contact. */
		related?: Array<{
			/** ID of related */
			id?: number;
			/** Type of related */
			type?: 'contact';
		}>;
		/** Company or individual name displayed on the invoice. If not provided, use company_name of the parent document. */
		company_name?: string;
		/** Company or individual reference displayed on the invoice. If not provided, use company_reference of the parent document. */
		company_reference?: string;
		/** Public link of the invoice */
		public_link_enabled?: boolean;
		/** Invoice's owner (staff id) */
		owner_id?: number;
		/** Invoice's assigned staff (staff id) */
		assigned_staff_id?: number;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Issuer address, by default take main account address. When the account is set up for e-invoicing, the resolved issuer address must be complete (street, postal code, city and country) — otherwise the document is rejected. */
		issuer_address_id?: number;
		/** Notes of the invoice */
		note?: string;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Payment terms of the invoice */
		payment_terms?:
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'onorder';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'endmonth';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'received';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'oninvoice';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'nextmonth';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Is pay deadlines at end of the month */
					end_of_month: boolean;
					/** Payment terms code */
					code?: '30days';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Is pay deadlines at end of the month */
					end_of_month: boolean;
					/** Payment terms code */
					code?: '45days';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Is pay deadlines at end of the month */
					end_of_month: boolean;
					/** Payment terms code */
					code?: '60days';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Number of days for pay deadlines */
					x_days: number;
					code?: 'xdays';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Number of days for pay deadlines */
					x_days: number;
					/** Details of payment terms */
					description: string;
					code?: 'scaled';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Due date of the payment term */
					due_date: string;
					code?: 'custom';
			  };
		/** Bank account id */
		bank_account_id?: number | null;
		/** Payments methods allowed on the invoice */
		payment_method_ids?: Array<number> | null;
		/** Check label ID */
		check_label_id?: number | null;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** Document settings detail */
		settings?: {
			/** Payment modules options */
			payments?: {
				payment_modules: Array<
					'stripe' | 'atos' | 'paypal' | 'adyen' | 'stancer'
				>;
				direct_debit_module: 'stripe' | 'gocardless' | null;
			} | null;
			/** PDF generation option. When the electronic invoicing reform applies, the following fields are forced to `true` and any provided value will be ignored: `show_vat_number`, `show_siren`, `show_quantity_column`, `show_unit_cost_column`, `show_amount_column`, `show_taxes_column`,… */
			pdf_display?: {
				/** Show bank account information */
				show_bank_account?: boolean;
				/** Show check label information */
				show_check_label?: boolean;
				/** Show siret */
				show_siret?: boolean;
				/** Show siren */
				show_siren?: boolean;
				/** Show vat number */
				show_vat_number?: boolean;
				/** Show company reference */
				show_company_reference?: boolean;
				/** Show payment methods */
				show_payment_methods?: boolean;
				/** Show payment terms */
				show_payment_terms?: boolean;
				/** Show payment deadlines */
				show_payment_deadlines?: boolean;
				/** Show contact name */
				show_contact_name?: boolean;
				/** Show legal text dedicated to European VAT */
				show_vat_law_text?: boolean;
				/** Show legal text on late payment interests */
				show_late_penalty_warning_text?: boolean;
				/** Show the early payment discount mention */
				show_early_payment_discount_mention?: boolean;
				/** Show sale type column on documents */
				show_sale_type?: boolean;
				/** Show terms and conditions text page */
				show_terms_and_conditions_text?: boolean;
			};
			/** Assigned staff label displayed on document. */
			assigned_staff_label_id?: number | null;
		};
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** E-invoicing routing address identifier for this document */
		einvoicing_electronic_address?: string | null;
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'depositInvoices.get': {
		/** Deposit Invoice id */
		id: number;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'payment_terms'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'automatic_dunning'
			| 'smart_tags'
			| 'discount_incl_taxes'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'settings'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
	};
	'depositInvoices.getCreditNotes': {
		/** Deposit Invoice ID */
		id: number;
	};
	'depositInvoices.getCustomFields': {
		/** Deposit Invoice id */
		id: number;
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint.<br /> value_details will add extra data for custom field of the following types:<br /> - Client/Prospect/Supplier (scope `companies.read`, `individuals.read`)<br />… */
		embed?: Array<'value_details'>;
	};
	'depositInvoices.getFiles': {
		/** Deposit invoice id */
		documentId: number;
	};
	'depositInvoices.getPayments': {
		/** Deposit Invoice ID */
		id: number;
		/** The order field */
		order?: 'paid_at' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
	};
	'depositInvoices.getSmartTags': {
		/** Deposit Invoice id */
		id: number;
	};
	'depositInvoices.linkPayments': {
		/** Deposit invoice identifier */
		documentId: number;
		/** Payment identifier */
		paymentId: number;
		/** Amount to link from payment to document.<br> Must be greater than zero, and less than amount left to solve on payment and on document. If the document has deadlines, the payment will solve the deadlines in chronological order. */
		amount: number;
	};
	'depositInvoices.linkSmartTags': {
		/** Deposit Invoice id */
		id: number;
		body: SellsySellsyParameterFragment64Input;
	};
	'depositInvoices.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Order field */
		order?: 'id' | 'number' | 'created' | 'date' | 'amount' | 'due_date';
	};
	'depositInvoices.prepare': {
		parent: SellsyDepositInvoiceCreateFragment211Input;
		/** Percentage is based on the remaining amount of parent document. <br/> <ul> <li>If the parent document has 100€ at 20% VAT and there is already a deposit invoice of 60€, the remaining amount is 40€. </li> <li>100% represents the total remaining amount (40€).</li> </ul> */
		percent: number;
	};
	'depositInvoices.quickCreate': {
		parent: SellsyDepositInvoiceCreateFragment211Input;
		/** Percentage is based on the remaining amount of parent document. <br/> <ul> <li>If the parent document has 100€ at 20% VAT and there is already a deposit invoice of 60€, the remaining amount is 40€. </li> <li>100% represents the total remaining amount (40€).</li> </ul> */
		percent: number;
	};
	'depositInvoices.searchDepositInvoices': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Order field */
		order?: 'id' | 'number' | 'created' | 'date' | 'amount' | 'due_date';
		filters: SellsyInvoiceFiltersFragment216Input;
	};
	'depositInvoices.setSharing': {
		/** Deposit Invoice id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'depositInvoices.unlinkPayments': {
		/** Deposit invoice identifier */
		documentId: number;
		/** Payment identifier */
		paymentId: number;
	};
	'depositInvoices.update': {
		/** Deposit Invoice id */
		id: number;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'payment_terms'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'automatic_dunning'
			| 'smart_tags'
			| 'discount_incl_taxes'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'settings'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Rows of the deposit invoice. You must provide at least every existing "deposit" row. */
		rows?: Array<
			| {
					/** Row identifier */
					id: number;
					/** Amount or percent of the deposit row. The amount is expressed including VAT. <br/> Amount is based on the remaining amount of parent : <br/> <ul> <li>If the parent document has 100€ at 20% VAT and there is already a deposit invoice of 60€, the due amount is 40€. </li> <li>Thus, the amount cannot… */
					amount?: {
						type: 'amount' | 'percent';
						/** Value of the deposit row */
						value: string;
					};
					/** Row description */
					description?: string;
			  }
			| SellsyInvoiceOneFragment96Input
			| {
					/** Row Identifier */
					id: number;
					text?: string;
			  }
			| SellsyInvoiceOneFragment95Input
		>;
		/** Deposit invoice number (shouldn't be provided if draft numbering is enabled) */
		number?: string;
		/** Subject of the invoice */
		subject?: string;
		/** Date of the invoice */
		date?: string;
		/** Currency code of the invoice */
		currency?: string;
		related?: SellsyDepositInvoiceCreateFragment208Input;
		/** Company or individual name displayed on the invoice. If not provided, the name already on the invoice is kept, unless the related company or individual changes. */
		company_name?: string;
		/** Company or individual reference displayed on the invoice. If not provided, use company_reference of the parent document. */
		company_reference?: string;
		/** Public link of the invoice */
		public_link_enabled?: boolean;
		/** Invoice's owner (staff id) */
		owner_id?: number;
		/** Invoice's assigned staff (staff id) */
		assigned_staff_id?: number;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Issuer address, by default take main account address. When the account is set up for e-invoicing, the resolved issuer address must be complete (street, postal code, city and country) — otherwise the document is rejected. */
		issuer_address_id?: number;
		/** Notes of the invoice */
		note?: string;
		/** Analytic code of document */
		analytic_code?: string | null;
		payment_terms?: SellsyDepositInvoiceCreateFragment209Input;
		/** Bank account id */
		bank_account_id?: number | null;
		/** Payments methods allowed on the invoice */
		payment_method_ids?: Array<number> | null;
		/** Check label ID */
		check_label_id?: number | null;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		settings?: SellsyDepositInvoiceCreateFragment210Input;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** E-invoicing routing address identifier for this document */
		einvoicing_electronic_address?: string | null;
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'depositInvoices.updateCustomFields': {
		/** Deposit Invoice id */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		body: SellsySellsyParameterFragment63Input;
	};
	'depositInvoices.validate': {
		/** Deposit Invoice ID */
		id: number;
		/** Date of document.<br/> > Depending on your conformity settings, the date may not be greater than the current date. */
		date?: string;
		/** E-invoicing routing address the validated document is sent to. Optional — applied when the resolved flow is e-invoicing, or when the company issues through an external accredited platform (PA). Ignored otherwise. */
		einvoicing_electronic_address?: string;
		/** E-invoicing flow applied when validating the document. Optional — when omitted, the recommended flow will be used. When provided, the value is checked against the recommended flow: - if the document is out of the e-invoicing scope, a validation error is returned; - if the detected flow is forced… */
		einvoicing_flow?: 'einvoicing' | 'ereporting';
	};
	'directories.create': {
		/** Name of the directory */
		name?: string;
		/** An optional description for the directory */
		description?: string | null;
		/** Parent object which will receive the new directory */
		parent?: {
			type:
				| 'company'
				| 'individual'
				| 'contact'
				| 'opportunity'
				| 'estimate'
				| 'invoice'
				| 'credit-note'
				| 'order'
				| 'directory';
			/** Parent object id */
			id: number;
		};
	};
	'directories.delete': {
		/** Id of directory */
		id: number;
	};
	'directories.get': {
		/** Id of directory */
		id: number;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'directories.getFiles': {
		/** Id of directory */
		id: number;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'directories.update': {
		/** Id of directory */
		id: number;
		/** Name of the directory */
		name?: string;
		/** An optional description for the directory */
		description?: string | null;
	};
	'discountInclTaxes.create': {
		/** Reference of discount */
		reference: string;
		/** Name of discount */
		name: string;
		/** Description visible on the document */
		description: string;
		/** Unit id */
		unit_id: number;
		/** Amount of unit */
		amount: string;
		/** <ul>If `null` : <li>Uses company default</li> <li>Or the customer's if he has one</li></ul> */
		accounting_code_id?: number | null;
	};
	'discountInclTaxes.delete': {
		/** Discount including taxes id */
		id: number;
	};
	'discountInclTaxes.get': {
		/** Discount including taxes id */
		id: number;
	};
	'discountInclTaxes.list': Record<string, never>;
	'discountInclTaxes.update': {
		/** Discount including taxes id */
		id: number;
		/** Reference of discount */
		reference?: string;
		/** Name of discount */
		name?: string;
		/** Description visible on the document */
		description?: string;
		/** Unit id */
		unit_id?: number;
		/** Amount of unit */
		amount?: string;
		/** <ul>If `null` : <li>Uses company default</li> <li>Or the customer's if he has one</li></ul> */
		accounting_code_id?: number | null;
	};
	'documentLayouts.list': {
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
	};
	'documents.convertModels': {
		/** Document model identifier */
		id: number;
		/** Type of document to generate */
		doctype: 'estimate' | 'invoice' | 'credit-note' | 'order';
		/** Objects that should be linked to the document to be generated */
		related: Array<{
			/** Type of related */
			type?: 'company' | 'individual' | 'opportunity';
			/** Related identifier */
			id?: number;
		}>;
		/** Update the price of the rows product, service, shipping and packaging */
		refresh_rows_content: boolean;
	};
	'documents.createModels': {
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Name of model */
		number: string;
		/** Created date of model */
		created?: string;
		/** Subject of model <br><br><b>Note:</b> Date variables, called "tag", can be integrated in this property, they will be replaced by the real value when converting the document template to a document <br>> Refer to endpoint's description of list available tags for document model. */
		subject?: string;
		/** Currency code of the model */
		currency?: string;
		/** Global discount applied on the model */
		discount?: {
			type?: 'percent' | 'amount';
			/** value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		/** Invoice's owner (staff id) */
		owner_id?: number;
		rows?: Array<
			| ({
					type?: 'single';
					/** Row description <br><br><b>Note:</b> Date variables, called "tag", can be integrated in this property, they will be replaced by the real value when converting the document template to a document <br>> Refer to endpoint's description of list available tags for document model. */
					description?: SellsyJsonValue;
			  } & SellsyInvoiceOneFragment92Input)
			| SellsyInvoiceOneFragment93Input
			| ({
					type?: 'catalog';
					/** Row description <br><br><b>Note:</b> Date variables, called "tag", can be integrated in this property, they will be replaced by the real value when converting the document template to a document <br>> Refer to endpoint's description of list available tags for document model. */
					description?: SellsyJsonValue;
			  } & SellsyInvoiceOneFragment94Input)
			| ({
					type?: 'comment';
					/** Comment content <br><br><b>Note:</b> Date variables, called "tag", can be integrated in this property, they will be replaced by the real value when converting the document template to a document <br>> Refer to endpoint's description of list available tags for document model. */
					text?: SellsyJsonValue;
			  } & SellsyInvoiceOneFragment95Input)
			| SellsyInvoiceOneFragment96Input
			| SellsyInvoiceOneFragment97Input
			| SellsyInvoiceOneFragment98Input
			| SellsyInvoiceOneFragment99Input
		> | null;
		/** Rate Category to apply on document */
		rate_category_id: number;
		/** Notes of the model */
		note?: string;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** Whether the document uses the eco tax of its catalog rows. Set at creation only (ignored on update). When not provided, inherited from the parent document (document model or converted document), otherwise true. The compute only reads this field: when not provided, it keeps the eco tax of the… */
		use_ecotax?: boolean;
		/** Precision for decimal numbers. On create, update and compute, each field is optional: a missing field keeps the current value (the company one on create and compute), and the compute rounds with the resulting precisions. In the response, unit_price and quantity give the precision in use, never… */
		decimal_number?: {
			/** Precision of unit price, null to use the main precision */
			unit_price?: number | null;
			/** Precision of quantity, null to use the main precision */
			quantity?: number | null;
			/** Main precision of the document. Could be overrided for unit_price/quantity */
			main?: number;
		} | null;
		/** Display format of the amounts on the document. On create and update, each field is optional and a missing field keeps the current value, but the two separators must be sent together. */
		number_format?: {
			/** Position of the currency symbol around the amounts. On invoices and credit notes subject to the e-invoicing display rules, none is replaced by the company currency position (right when it is none as well). */
			currency_position?: 'both' | 'left' | 'right' | 'none';
			/** Decimal separator, sent with thousands_separator */
			decimal_separator?: '.' | ',';
			/** Thousands separator, sent with decimal_separator and different from it */
			thousands_separator?: ' ' | '.' | ',';
		};
		/** Optional custom field values, saved with the document in the same request (same format as the custom-fields route). They are validated along with the document: on any error, nothing is saved. When this key is sent, every required document custom field must be in it, unless the document already… */
		custom_fields?: SellsyContactCreateItemFragment104Input;
	};
	'documents.deleteModels': {
		/** Model identifier */
		id: number;
	};
	'documents.getModel': {
		/** Model identifier */
		id: number;
		/** Additional objects included in the result */
		embed?: Array<
			'share' | 'payment_method_ids' | 'settings' | 'rate_category'
		>;
	};
	'documents.getModels': Record<string, never>;
	'documents.getModelsTags': Record<string, never>;
	'documents.searchModels': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Order field */
		order?: 'id' | 'number' | 'created';
		/** Models filters */
		filters: {
			/** Filter the document models list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the document models list by last update date */
			updated?: {
				start?: string;
				end?: string;
			};
			/** Filter the document models list by owner (staff id) */
			owners?: Array<number>;
			/** Filter the document models list by assigned staffs (staff id) */
			assigned_staff_ids?: Array<number>;
			/** Filter the document models list by number (exact search) */
			number?: string;
			/** Currency code (exact search) */
			currency?: string;
		};
	};
	'documents.setSharingModels': {
		/** Document model id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'documents.updateModels': {
		/** Model identifier */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Name of model */
		number?: string;
		/** Subject of model <br><br><b>Note:</b> Date variables, called "tag", can be integrated in this property, they will be replaced by the real value when converting the document template to a document <br>> Refer to endpoint's description of list available tags for document model. */
		subject?: string;
		/** Currency code of the model */
		currency?: string;
		/** Global discount applied on the model */
		discount?: {
			type?: 'percent' | 'amount';
			/** value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		/** Invoice's owner (staff id) */
		owner_id?: number;
		rows?: Array<SellsyCreateModelFragment91Input> | null;
		/** Notes of the model */
		note?: string;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		use_ecotax?: SellsyCreateModelFragment100Input;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'email.create': {
		/** Subject */
		subject: string;
		/** Content */
		content: string;
		/** Main recipients */
		to: Array<{
			/** Participant name */
			name?: string | null;
			/** Participant email */
			email: string;
			/** Related objects */
			related?: Array<{
				/** Object id */
				id: number;
				type: SellsyEmailSendBodyFragment184Input;
			}>;
		}>;
		/** Recipients in copy */
		cc?: Array<SellsyEmailSendBodyFragment185Input>;
		/** Recipients in blind copy */
		bcc?: Array<SellsyEmailSendBodyFragment185Input>;
		/** Related objects */
		related?: Array<{
			/** Object id */
			id: number;
			/** Object type */
			type:
				| 'company'
				| 'contact'
				| 'client'
				| 'supplier'
				| 'prospect'
				| 'individual'
				| 'estimate'
				| 'invoice'
				| 'delivery'
				| 'order'
				| 'creditnote'
				| 'proforma'
				| 'opportunity'
				| 'purInvoice'
				| 'purCreditNote'
				| 'purOrder'
				| 'purDelivery'
				| 'staff'
				| 'proposal';
		}>;
		/** Message ID of the email to which this email is a reply */
		in_reply_to_id?: string | null;
		/** Attachments objects */
		attachments?: Array<
			| ({
					/** Attachment filename without extension */
					name: string;
					/** Deprecated, no longer use. Attachment file size in byte */
					size?: number;
					/** Content type of the attached file in rfc6838 format (MIME types) */
					content_type: string;
					/** Attachment file content disposition */
					content_disposition: 'attachment' | 'inline';
					/** Attachment file extension */
					extension: string;
					/** Type of the linked object */
					relatedType?: 'estimate' | 'invoice';
					/** Id of the linked object */
					relatedId?: number;
			  } & {
					/** Id of file uploaded. Returned by the upload endpoint POST /email/attachment */
					content_id: string;
			  })
			| (SellsyEmailSendBodyFragment186Input & {
					/** Public link to the attachment */
					public_link: string;
					/** Deprecated, no longer use */
					content_id?: string;
			  })
		>;
		/** Email id for resending */
		email_id?: string | null;
		/** To distinguish if it is reply, forward, etc */
		sending_type?: 'reply-all' | 'reply' | 'forward' | null;
		/** Date and time when the email should be sent */
		scheduled_at?: string | null;
		/** Exceptionally skip injecting the payment footer for this specific email, even if the corporation preference has it enabled */
		exclude_payment_footer?: boolean | null;
	};
	'email.getAuthenticate': {
		/** email whose domain should be authenticated */
		email: string;
	};
	'email.getEmailTemplate': {
		/** Template id */
		id: number;
	};
	'email.getEmailTemplateWithContent': {
		/** Template id */
		id: number;
		/** Objects linked to render the email template : - You can provide only one object per "parent" type, only one of document type */
		related?: Array<{
			type?:
				| 'opportunity'
				| 'estimate'
				| 'invoice'
				| 'delivery'
				| 'order'
				| 'creditnote'
				| 'proforma'
				| 'model'
				| 'purOrder'
				| 'purDelivery'
				| 'purInvoice'
				| 'purCreditNote'
				| 'ticket'
				| 'project'
				| 'proposal';
			id?: number;
		}>;
		contact?: {
			/** Entity id for applying contact tags */
			id?: number;
			/** Entity type for applying contact tags */
			type?:
				| 'prospect'
				| 'client'
				| 'supplier'
				| 'thirdcontact'
				| 'contact'
				| 'company'
				| 'individual'
				| 'opportunity'
				| 'estimate'
				| 'invoice'
				| 'delivery'
				| 'order'
				| 'creditnote'
				| 'proforma'
				| 'model'
				| 'purOrder'
				| 'purDelivery'
				| 'purInvoice'
				| 'purCreditNote'
				| 'proposal';
		};
	};
	'email.getSystemTemplates': {
		/** Email template context identifier */
		context:
			| 'document'
			| 'proposal'
			| 'manual_document_reminder'
			| 'gocardless_mandate_request';
		/** Objects linked to render the email template : - You can provide only one object per "parent" type, only one of document type */
		related?: Array<{
			type?:
				| 'opportunity'
				| 'estimate'
				| 'invoice'
				| 'delivery'
				| 'order'
				| 'creditnote'
				| 'proforma'
				| 'model'
				| 'purOrder'
				| 'purDelivery'
				| 'purInvoice'
				| 'purCreditNote'
				| 'ticket'
				| 'project'
				| 'proposal';
			id?: number;
		}>;
		contact?: {
			/** Entity id for applying contact tags */
			id?: number;
			/** Entity type for applying contact tags */
			type?:
				| 'prospect'
				| 'client'
				| 'supplier'
				| 'thirdcontact'
				| 'contact'
				| 'company'
				| 'individual'
				| 'opportunity'
				| 'estimate'
				| 'invoice'
				| 'delivery'
				| 'order'
				| 'creditnote'
				| 'proforma'
				| 'model'
				| 'purOrder'
				| 'purDelivery'
				| 'purInvoice'
				| 'purCreditNote'
				| 'proposal';
		};
	};
	'email.getTemplates': Record<string, never>;
	'email.getTemplatesTags': Record<string, never>;
	'email.validateDomain': {
		/** The email DNS */
		domain?: string;
	};
	'emails.get': {
		/** identifier of email */
		id: string;
	};
	'emails.getThreads': {
		/** Identifier of email thread */
		id: string;
	};
	'estimates.cancelEsignEstimate': {
		/** Estimate ID */
		id: number;
	};
	'estimates.compute': {
		/** Date of the estimate */
		date?: string;
		/** Objects linked to the estimate : - You must provide at least one company, individual or opportunity - For a company or an individual, only of type `client` or `prospect` - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as… */
		related: Array<{
			type: 'company' | 'individual' | 'opportunity';
			id: number;
		}>;
		/** Contact of company linked to the estimate */
		contact_id?: number | null;
		/** Staff in charge of the estimate */
		assigned_staff_id?: number;
		/** Estimate number */
		number?: string;
		/** Currency code of estimate */
		currency?: string;
		/** Subject of estimate */
		subject?: string;
		/** Public link is enabled */
		public_link_enabled?: boolean;
		/** payments methods allowed on the estimate */
		payment_method_ids?: Array<number> | null;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		/** Expiry date of the estimate */
		expiry_date?: string;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. */
		issuer_address_id?: number;
		/** Notes of the estimate */
		note?: string;
		/** Date of the shipping */
		shipping_date?: string | null;
		/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
		company_reference?: string | null;
		/** Bank account ID */
		bank_account_id?: number | null;
		/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
		eco_tax_id?: number | null;
		use_ecotax?: SellsyCreateModelFragment100Input;
		/** Check label ID */
		check_label_id?: number | null;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** VAT Mode */
		vat_mode?: 'debit' | 'collection';
		/** Deprecated field: a default mention is now applied, depending on the VAT mode of the invoice. */
		vat_mention?: string | null;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		shipping_weight?: SellsyEstimateComputeFragment123Input;
		/** Total volume of product to ship in m3 */
		shipping_volume?: string;
		/** Company or individual name displayed on the estimate. If not provided, the name of the related company or individual is used. */
		company_name?: string;
		/** Payment terms of the invoice */
		payment_terms?:
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'onorder';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'endmonth';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'received';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'oninvoice';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'nextmonth';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Is pay deadlines at end of the month */
					end_of_month: boolean;
					/** Payment terms code */
					code?: '30days';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Is pay deadlines at end of the month */
					end_of_month: boolean;
					/** Payment terms code */
					code?: '45days';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Is pay deadlines at end of the month */
					end_of_month: boolean;
					/** Payment terms code */
					code?: '60days';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Number of days for pay deadlines */
					x_days: number;
					code?: 'xdays';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Number of days for pay deadlines */
					x_days: number;
					/** Details of payment terms */
					description: string;
					code?: 'scaled';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Due date of the payment term */
					due_date: string;
					code?: 'custom';
			  }
			| {
					/** Payment terms id */
					id: number;
					code?: 'deadlines';
					/** List of deadlines. In update, existing deadlines are replaced by the new ones. Amounts of deadlines should be equal to the total amount of the invoice. */
					deadlines: Array<{
						/** due date */
						date: string;
						/** Total amount */
						amount: string;
					}>;
			  };
		/** Owner of the estimate (staff id) */
		owner_id?: number;
		/** Document's rows */
		rows?: Array<
			| SellsyInvoiceOneFragment92Input
			| SellsyInvoiceOneFragment93Input
			| SellsyInvoiceOneFragment94Input
			| SellsyInvoiceOneFragment95Input
			| SellsyInvoiceOneFragment96Input
			| SellsyInvoiceOneFragment97Input
			| SellsyInvoiceOneFragment98Input
			| SellsyInvoiceOneFragment99Input
		> | null;
		/** Global discount applied on the estimate */
		discount?: {
			type?: 'percent' | 'amount';
			/** value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		parent?: {
			type?: 'model';
			/** Parent object id */
			id?: number;
		} | null;
		/** Rate Category to apply on document (By default, the rate_category_id will be that of company). When e-invoicing emission is active, a tax-inclusive rate category is rejected for a company — it stays available for individuals. */
		rate_category_id?: number;
		/** Service dates on the document if enabled */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Save the settings of this document as the preferences of the company or individual in related. Only the payment methods, bank account, currency, global discount and language are then used by default for its next documents; the other settings, such as the number format, layout and PDF display,… */
		save_related_preferences?: boolean;
		/** Document settings detail */
		settings?: {
			/** Payment modules options */
			payments?: {
				payment_modules: Array<
					'stripe' | 'atos' | 'paypal' | 'adyen' | 'stancer'
				>;
				direct_debit_module: 'stripe' | 'gocardless' | null;
			} | null;
			/** PDF generation option. When the electronic invoicing reform applies, the following fields are forced to `true` and any provided value will be ignored: `show_vat_number`, `show_siren`, `show_quantity_column`, `show_unit_cost_column`, `show_amount_column`, `show_taxes_column`,… */
			pdf_display?: {
				/** Deprecated field: vat mention is now always shown on PDF */
				show_vat_mention?: boolean;
				/** Show bank account information */
				show_bank_account?: boolean;
				/** Show check label information */
				show_check_label?: boolean;
				/** Show contact name */
				show_contact_name?: boolean;
				/** Show siret */
				show_siret?: boolean;
				/** Show siren */
				show_siren?: boolean;
				/** Show vat number */
				show_vat_number?: boolean;
				/** Show company reference */
				show_company_reference?: boolean;
				/** Show payment methods */
				show_payment_methods?: boolean;
				/** Show payment terms */
				show_payment_terms?: boolean;
				/** Show payment deadlines */
				show_payment_deadlines?: boolean;
				/** Show company phone number */
				show_company_phone_number?: boolean;
				/** Show delivery address */
				show_delivery_address?: boolean;
				/** Show barcode values */
				show_barcode_values?: boolean;
				/** Show barcode image */
				show_barcode_images?: boolean;
				/** Show reference column */
				show_reference_column?: boolean;
				/** Show quantity column */
				show_quantity_column?: boolean;
				/** Show image column */
				show_image_column?: boolean;
				/** Show unit cost column */
				show_unit_cost_column?: boolean;
				/** Show amount column */
				show_amount_column?: boolean;
				/** Show taxes column */
				show_taxes_column?: boolean;
				/** Show discount column */
				show_discount_column?: boolean;
				/** Show legal text dedicated to European VAT */
				show_vat_law_text?: boolean;
				/** Show legal text on late payment interests */
				show_late_penalty_warning_text?: boolean;
				/** Show the early payment discount mention */
				show_early_payment_discount_mention?: boolean;
				/** Show sale type column on documents */
				show_sale_type?: boolean;
				/** Show terms and conditions text page */
				show_terms_and_conditions_text?: boolean;
			};
			shipping?: {
				/** Number of parcels */
				parcel_count: number | null;
				/** Tracking URL */
				tracking_url: string | null;
				/** Tracking number */
				tracking_number: string | null;
			};
			/** Assigned staff label displayed on document. */
			assigned_staff_label_id?: number | null;
		};
		custom_fields?: SellsyCreateModelFragment103Input;
		/** Id of the estimate being edited. */
		id?: number;
	};
	'estimates.create': {
		/** Example : `embed[]=payment_method_ids&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - payment_method_ids: `payments.read`<br /> - company: `companies.read`<br /> -… */
		embed?: Array<
			| 'share'
			| 'company'
			| 'individual'
			| 'opportunities'
			| 'contact'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'currency'
			| 'acl'
			| 'payment_method_ids'
			| 'aggregations'
			| 'aggregations.amount_sum_by_status'
			| 'aggregations.count_by_status'
			| 'fiscal_year'
			| 'smart_tags'
			| 'payment_terms'
			| 'settings'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Date of the estimate */
		date?: string;
		/** Objects linked to the estimate : - You must provide at least one company, individual or opportunity - For a company or an individual, only of type `client` or `prospect` - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as… */
		related: Array<{
			type: 'company' | 'individual' | 'opportunity';
			id: number;
		}>;
		/** Contact of company linked to the estimate */
		contact_id?: number | null;
		/** Staff in charge of the estimate */
		assigned_staff_id?: number;
		/** Estimate number */
		number?: string;
		/** Currency code of estimate */
		currency?: string;
		/** Subject of estimate */
		subject?: string;
		/** Public link is enabled */
		public_link_enabled?: boolean;
		/** payments methods allowed on the estimate */
		payment_method_ids?: Array<number> | null;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		/** Expiry date of the estimate */
		expiry_date?: string;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. */
		issuer_address_id?: number;
		/** Notes of the estimate */
		note?: string;
		/** Date of the shipping */
		shipping_date?: string | null;
		/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
		company_reference?: string | null;
		/** Bank account ID */
		bank_account_id?: number | null;
		/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
		eco_tax_id?: number | null;
		use_ecotax?: SellsyCreateModelFragment100Input;
		/** Check label ID */
		check_label_id?: number | null;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** VAT Mode */
		vat_mode?: 'debit' | 'collection';
		/** Deprecated field: a default mention is now applied, depending on the VAT mode of the invoice. */
		vat_mention?: string | null;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		shipping_weight?: SellsyEstimateComputeFragment123Input;
		/** Total volume of product to ship in m3 */
		shipping_volume?: string;
		/** Company or individual name displayed on the estimate. If not provided, the name of the related company or individual is used. */
		company_name?: string;
		/** Payment terms of the invoice */
		payment_terms?:
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'onorder';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'endmonth';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'received';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'oninvoice';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Payment terms code */
					code?: 'nextmonth';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Is pay deadlines at end of the month */
					end_of_month: boolean;
					/** Payment terms code */
					code?: '30days';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Is pay deadlines at end of the month */
					end_of_month: boolean;
					/** Payment terms code */
					code?: '45days';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Is pay deadlines at end of the month */
					end_of_month: boolean;
					/** Payment terms code */
					code?: '60days';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Number of days for pay deadlines */
					x_days: number;
					code?: 'xdays';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Number of days for pay deadlines */
					x_days: number;
					/** Details of payment terms */
					description: string;
					code?: 'scaled';
			  }
			| {
					/** Payment terms id */
					id: number;
					/** Due date of the payment term */
					due_date: string;
					code?: 'custom';
			  }
			| {
					/** Payment terms id */
					id: number;
					code?: 'deadlines';
					/** List of deadlines. In update, existing deadlines are replaced by the new ones. Amounts of deadlines should be equal to the total amount of the invoice. */
					deadlines: Array<{
						/** due date */
						date: string;
						/** Total amount */
						amount: string;
					}>;
			  };
		/** Owner of the estimate (staff id) */
		owner_id?: number;
		/** Document's rows */
		rows?: Array<
			| SellsyInvoiceOneFragment92Input
			| SellsyInvoiceOneFragment93Input
			| SellsyInvoiceOneFragment94Input
			| SellsyInvoiceOneFragment95Input
			| SellsyInvoiceOneFragment96Input
			| SellsyInvoiceOneFragment97Input
			| SellsyInvoiceOneFragment98Input
			| SellsyInvoiceOneFragment99Input
		> | null;
		/** Global discount applied on the estimate */
		discount?: {
			type?: 'percent' | 'amount';
			/** value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		parent?: {
			type?: 'model';
			/** Parent object id */
			id?: number;
		} | null;
		/** Rate Category to apply on document (By default, the rate_category_id will be that of company). When e-invoicing emission is active, a tax-inclusive rate category is rejected for a company — it stays available for individuals. */
		rate_category_id?: number;
		/** Service dates on the document if enabled */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Save the settings of this document as the preferences of the company or individual in related. Only the payment methods, bank account, currency, global discount and language are then used by default for its next documents; the other settings, such as the number format, layout and PDF display,… */
		save_related_preferences?: boolean;
		/** Document settings detail */
		settings?: {
			/** Payment modules options */
			payments?: {
				payment_modules: Array<
					'stripe' | 'atos' | 'paypal' | 'adyen' | 'stancer'
				>;
				direct_debit_module: 'stripe' | 'gocardless' | null;
			} | null;
			/** PDF generation option. When the electronic invoicing reform applies, the following fields are forced to `true` and any provided value will be ignored: `show_vat_number`, `show_siren`, `show_quantity_column`, `show_unit_cost_column`, `show_amount_column`, `show_taxes_column`,… */
			pdf_display?: {
				/** Deprecated field: vat mention is now always shown on PDF */
				show_vat_mention?: boolean;
				/** Show bank account information */
				show_bank_account?: boolean;
				/** Show check label information */
				show_check_label?: boolean;
				/** Show contact name */
				show_contact_name?: boolean;
				/** Show siret */
				show_siret?: boolean;
				/** Show siren */
				show_siren?: boolean;
				/** Show vat number */
				show_vat_number?: boolean;
				/** Show company reference */
				show_company_reference?: boolean;
				/** Show payment methods */
				show_payment_methods?: boolean;
				/** Show payment terms */
				show_payment_terms?: boolean;
				/** Show payment deadlines */
				show_payment_deadlines?: boolean;
				/** Show company phone number */
				show_company_phone_number?: boolean;
				/** Show delivery address */
				show_delivery_address?: boolean;
				/** Show barcode values */
				show_barcode_values?: boolean;
				/** Show barcode image */
				show_barcode_images?: boolean;
				/** Show reference column */
				show_reference_column?: boolean;
				/** Show quantity column */
				show_quantity_column?: boolean;
				/** Show image column */
				show_image_column?: boolean;
				/** Show unit cost column */
				show_unit_cost_column?: boolean;
				/** Show amount column */
				show_amount_column?: boolean;
				/** Show taxes column */
				show_taxes_column?: boolean;
				/** Show discount column */
				show_discount_column?: boolean;
				/** Show legal text dedicated to European VAT */
				show_vat_law_text?: boolean;
				/** Show legal text on late payment interests */
				show_late_penalty_warning_text?: boolean;
				/** Show the early payment discount mention */
				show_early_payment_discount_mention?: boolean;
				/** Show sale type column on documents */
				show_sale_type?: boolean;
				/** Show terms and conditions text page */
				show_terms_and_conditions_text?: boolean;
			};
			shipping?: {
				/** Number of parcels */
				parcel_count: number | null;
				/** Tracking URL */
				tracking_url: string | null;
				/** Tracking number */
				tracking_number: string | null;
			};
			/** Assigned staff label displayed on document. */
			assigned_staff_label_id?: number | null;
		};
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'estimates.createSignature': {
		/** Estimate ID */
		id: number;
		/** When your customers sign your documents, a verification code is sent to them to validate the signature.<br> You can choose how you want to receive this validation code. */
		auth_mode: 'sms' | 'email';
		/** List of people who will receive requests for signatures */
		related: Array<{
			/** Related type */
			type: 'company' | 'individual' | 'contact' | 'staff';
			/** Related id */
			id: number;
			/** Last name to override related */
			last_name?: string;
			/** First name to override related */
			first_name?: string;
			/** Email to override related */
			email?: string;
			/** Phone number to override related (international format) */
			phone_number?: string;
		}>;
	};
	'estimates.exportEstimates': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** Example : `embed[]=payment_method_ids&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - payment_method_ids: `payments.read`<br /> - company: `companies.read`<br /> -… */
		embed?: Array<
			| 'share'
			| 'company'
			| 'individual'
			| 'opportunities'
			| 'contact'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'currency'
			| 'acl'
			| 'payment_method_ids'
			| 'aggregations'
			| 'aggregations.amount_sum_by_status'
			| 'aggregations.count_by_status'
			| 'fiscal_year'
			| 'smart_tags'
			| 'payment_terms'
			| 'settings'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** The order field > Value `numero` is deprecated and will be deleted on the July 1st 2022. Use `number` instead. */
		order?:
			| 'id'
			| 'numero'
			| 'created'
			| 'date'
			| 'expiry_date'
			| 'number'
			| 'amount';
		/** Export output format */
		output_format: 'csv' | 'parquet' | 'ndjson';
		/** Character encoding for the export csv */
		charset: 'UTF-8' | 'ISO-8859-1';
		/** Custom name for the export */
		custom_name?: string | null;
		/** Whether to send an email notification when the export is complete */
		send_email?: boolean;
		/** Specifies the format and content of the exported rows. This field determines which columns are included in the export, independent of the final file format (csv, pdf). For standard API output, just fill "api". */
		columns: 'api';
		/** estimates filters */
		filters: {
			/** Filter the estimate list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the estimate list by last update date */
			updated?: {
				start?: string;
				end?: string;
			};
			/** Filter the estimate list by owner (staff id) */
			owners?: Array<number>;
			/** Filter the estimate list by date */
			date?: {
				start?: string;
				end?: string;
			};
			related_objects?: Array<{
				type?: 'company' | 'individual' | 'opportunity';
				id?: number;
			}>;
			/** Filter the estimate list by contact (contact id) */
			contacts?: Array<number>;
			/** Filter the estimate list by assigned staffs (staff id) */
			assigned_staff_ids?: Array<number>;
			/** Filter the estimate list by status */
			status?: Array<
				| 'draft'
				| 'sent'
				| 'read'
				| 'accepted'
				| 'refused'
				| 'expired'
				| 'advanced'
				| 'partialinvoiced'
				| 'invoiced'
				| 'cancelled'
			>;
			/** Filter the estimate list by number (exact search) */
			number?: string;
			/** Currency code (exact search) */
			currency?: string;
			favourite_filter?: SellsyContactFiltersFragment56Input;
		};
	};
	'estimates.get': {
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Example : `embed[]=payment_method_ids&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - payment_method_ids: `payments.read`<br /> - company: `companies.read`<br /> -… */
		embed?: Array<
			| 'share'
			| 'company'
			| 'individual'
			| 'opportunities'
			| 'contact'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'currency'
			| 'acl'
			| 'payment_method_ids'
			| 'aggregations'
			| 'aggregations.amount_sum_by_status'
			| 'aggregations.count_by_status'
			| 'fiscal_year'
			| 'smart_tags'
			| 'payment_terms'
			| 'discount_incl_taxes'
			| 'settings'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Estimate id */
		id: number;
	};
	'estimates.getCustomFields': {
		/** Estimate id */
		id: number;
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint.<br /> value_details will add extra data for custom field of the following types:<br /> - Client/Prospect/Supplier (scope `companies.read`, `individuals.read`)<br />… */
		embed?: Array<'value_details'>;
	};
	'estimates.getEsignEstimate': {
		/** Estimate ID */
		id: number;
	};
	'estimates.getFavouriteFilters': {
		/** The order field */
		order?: 'name' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'estimates.getFiles': {
		/** Document id */
		documentId: number;
	};
	'estimates.getPayments': {
		/** Estimate ID */
		id: number;
		/** The order field */
		order?: 'paid_at' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
	};
	'estimates.getSmartTags': {
		/** Estimate ID */
		id: number;
	};
	'estimates.linkDiscountInclTaxes': {
		/** Estimate identifier */
		estimateId: number;
		/** Discount including taxes identifier */
		discountId: number;
		/** Discount including taxes quantity */
		quantity: number;
		/** Discount including taxes amount */
		amount?: string;
	};
	'estimates.linkPayments': {
		/** Estimate identifier */
		documentId: number;
		/** Payment identifier */
		paymentId: number;
		/** Amount to link from payment to document.<br> Must be greater than zero, and less than amount left to solve on payment and on document. If the document has deadlines, the payment will solve the deadlines in chronological order. */
		amount: number;
	};
	'estimates.linkSmartTags': {
		/** Estimate ID */
		id: number;
		body: SellsySellsyParameterFragment64Input;
	};
	'estimates.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Example : `embed[]=payment_method_ids&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - payment_method_ids: `payments.read`<br /> - company: `companies.read`<br /> -… */
		embed?: Array<
			| 'share'
			| 'company'
			| 'individual'
			| 'opportunities'
			| 'contact'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'currency'
			| 'acl'
			| 'payment_method_ids'
			| 'aggregations'
			| 'aggregations.amount_sum_by_status'
			| 'aggregations.count_by_status'
			| 'fiscal_year'
			| 'smart_tags'
			| 'payment_terms'
			| 'settings'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** The order field > Value `numero` is deprecated and will be deleted on the July 1st 2022. Use `number` instead. */
		order?:
			| 'id'
			| 'numero'
			| 'created'
			| 'date'
			| 'expiry_date'
			| 'number'
			| 'amount';
	};
	'estimates.searchEstimates': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Example : `embed[]=payment_method_ids&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - payment_method_ids: `payments.read`<br /> - company: `companies.read`<br /> -… */
		embed?: Array<
			| 'share'
			| 'company'
			| 'individual'
			| 'opportunities'
			| 'contact'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'currency'
			| 'acl'
			| 'payment_method_ids'
			| 'aggregations'
			| 'aggregations.amount_sum_by_status'
			| 'aggregations.count_by_status'
			| 'fiscal_year'
			| 'smart_tags'
			| 'payment_terms'
			| 'settings'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** The order field > Value `numero` is deprecated and will be deleted on the July 1st 2022. Use `number` instead. */
		order?:
			| 'id'
			| 'numero'
			| 'created'
			| 'date'
			| 'expiry_date'
			| 'number'
			| 'amount';
		/** estimates filters */
		filters: {
			/** Filter the estimate list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the estimate list by last update date */
			updated?: {
				start?: string;
				end?: string;
			};
			/** Filter the estimate list by owner (staff id) */
			owners?: Array<number>;
			/** Filter the estimate list by date */
			date?: {
				start?: string;
				end?: string;
			};
			related_objects?: Array<{
				type?: 'company' | 'individual' | 'opportunity';
				id?: number;
			}>;
			/** Filter the estimate list by contact (contact id) */
			contacts?: Array<number>;
			/** Filter the estimate list by assigned staffs (staff id) */
			assigned_staff_ids?: Array<number>;
			/** Filter the estimate list by status */
			status?: Array<
				| 'draft'
				| 'sent'
				| 'read'
				| 'accepted'
				| 'refused'
				| 'expired'
				| 'advanced'
				| 'partialinvoiced'
				| 'invoiced'
				| 'cancelled'
			>;
			/** Filter the estimate list by number (exact search) */
			number?: string;
			/** Currency code (exact search) */
			currency?: string;
			favourite_filter?: SellsyContactFiltersFragment56Input;
		};
	};
	'estimates.setSharing': {
		/** Estimate id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'estimates.unlinkDiscountInclTaxes': {
		/** Estimate identifier */
		estimateId: number;
		/** Discount including taxes identifier */
		discountId: number;
	};
	'estimates.unlinkPayments': {
		/** Estimate identifier */
		documentId: number;
		/** Payment identifier */
		paymentId: number;
	};
	'estimates.update': {
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Example : `embed[]=payment_method_ids&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - payment_method_ids: `payments.read`<br /> - company: `companies.read`<br /> -… */
		embed?: Array<
			| 'share'
			| 'company'
			| 'individual'
			| 'opportunities'
			| 'contact'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'currency'
			| 'acl'
			| 'payment_method_ids'
			| 'aggregations'
			| 'aggregations.amount_sum_by_status'
			| 'aggregations.count_by_status'
			| 'fiscal_year'
			| 'smart_tags'
			| 'payment_terms'
			| 'settings'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Estimate id */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Date of the estimate */
		date?: string;
		/** Objects linked to the estimate : - You must provide at least one company, individual or opportunity - For a company or an individual, only of type `client` or `prospect` - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as… */
		related?: Array<{
			type: 'company' | 'individual' | 'opportunity';
			id: number;
		}>;
		/** Contact of company linked to the estimate */
		contact_id?: number | null;
		/** Staff in charge of the estimate */
		assigned_staff_id?: number;
		/** Estimate number */
		number?: string;
		/** Currency code of estimate */
		currency?: string;
		/** Subject of estimate */
		subject?: string;
		/** Public link is enabled */
		public_link_enabled?: boolean;
		/** payments methods allowed on the estimate */
		payment_method_ids?: Array<number> | null;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		/** Expiry date of the estimate */
		expiry_date?: string;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. */
		issuer_address_id?: number;
		/** Notes of the estimate */
		note?: string;
		/** Date of the shipping */
		shipping_date?: string | null;
		/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
		company_reference?: string | null;
		/** Bank account ID */
		bank_account_id?: number | null;
		/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
		eco_tax_id?: number | null;
		use_ecotax?: SellsyCreateModelFragment100Input;
		/** Check label ID */
		check_label_id?: number | null;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** VAT Mode */
		vat_mode?: 'debit' | 'collection';
		/** Deprecated field: a default mention is now applied, depending on the VAT mode of the invoice. */
		vat_mention?: string | null;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		shipping_weight?: SellsyEstimateComputeFragment123Input;
		/** Total volume of product to ship in m3 */
		shipping_volume?: string;
		/** Company or individual name displayed on the estimate. If not provided, the name already on the estimate is kept, unless the related company or individual changes. */
		company_name?: string;
		payment_terms?: SellsyEstimateCreateFragment125Input;
		/** Service dates on the document if enabled */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		rows?: Array<
			| SellsyInvoiceOneFragment92Input
			| SellsyInvoiceOneFragment93Input
			| SellsyInvoiceOneFragment94Input
			| SellsyInvoiceOneFragment95Input
			| SellsyInvoiceOneFragment96Input
			| SellsyInvoiceOneFragment97Input
			| SellsyInvoiceOneFragment98Input
			| SellsyInvoiceOneFragment99Input
			| {
					/** Row Identifier */
					id: number;
					/** Id of unit of measurement of quantity */
					unit?: number;
					/** Id of unit of measurement of quantity */
					unit_id?: number;
					/** Purchase amount */
					purchase_amount?: string;
					/** Unit amount without tax. */
					unit_amount?: string;
					/** Tax identifier */
					tax_id?: number;
					/** Tax identifier. This field will be removed on 1 July 2022, use tax_id instead */
					tax?: number;
					/** Quantity */
					quantity?: string;
					/** Row reference */
					reference?: string;
					/** Row description */
					description?: string | null;
					/** Discount applied on the row */
					discount?: {
						type?: 'percent' | 'amount';
						value?: string;
					} | null;
					/** Ignored, use accounting_code_id instead */
					accounting_code?: number;
					/** Accounting code id of row */
					accounting_code_id?: number;
					/** Analytic code of row */
					analytic_code?: string | null;
					/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
					is_optional?: boolean;
			  }
			| {
					/** Row Identifier */
					id: number;
					/** Unit amount without tax. */
					unit_amount?: string;
					/** Tax identifier */
					tax_id?: number;
					/** Quantity */
					quantity?: string;
					/** Row reference */
					reference?: string;
					/** Row description */
					description?: string | null;
					/** Discount applied on the row */
					discount?: {
						type?: 'percent' | 'amount';
						value?: string;
					} | null;
					/** Accouting code id of row */
					accounting_code_id?: number;
					/** Analytic code of row */
					analytic_code?: string | null;
					/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
					is_optional?: boolean;
			  }
			| {
					/** Row Identifier */
					id: number;
					/** Unit amount */
					unit_amount?: string;
					/** Eco tax applied on the row */
					eco_tax?: {
						type?: 'inc' | 'excl';
						value?: string;
					} | null;
					/** Purchase amount */
					purchase_amount?: string;
					/** Also update the purchase amount of the related item in the catalog with the purchase amount of the row. On a declination row, the purchase amount of the declination is updated. Requires the right to edit this item, or this declination. */
					update_item_purchase_amount?: boolean;
					/** Id of unit of measurement of quantity */
					unit?: number;
					/** Id of unit of measurement of quantity */
					unit_id?: number;
					/** Warehouse identifier */
					warehouse_id?: number | null;
					/** Bar code id */
					sku_id?: number | null;
					/** Tax identifier */
					tax_id?: number;
					/** Tax identifier. This field will be removed on 1 July 2022, use tax_id instead */
					tax?: number;
					/** Quantity */
					quantity?: string;
					/** Row reference */
					reference?: string;
					/** Row description */
					description?: string | null;
					/** Discount applied on the row */
					discount?: {
						type?: 'percent' | 'amount';
						value?: string;
					} | null;
					/** Ignored, use accounting_code_id instead */
					accounting_code?: number;
					/** Accounting code id of row */
					accounting_code_id?: number;
					/** Analytic code of row */
					analytic_code?: string | null;
					/** If row is optional<br/> The special feature of these lines is that they are not taken into account in the calculation of the document. */
					is_optional?: boolean;
			  }
			| SellsyDepositInvoiceUpdateFragment126Input
			| SellsyDepositInvoiceUpdateFragment127Input
			| SellsyProgressInvoiceComputeFragment128Input
			| SellsyProgressInvoiceUpdateFragment129Input
			| SellsyProgressInvoiceUpdateFragment130Input
		> | null;
		save_related_preferences?: SellsyEstimateCreateFragment131Input;
		settings?: SellsyEstimateCreateFragment132Input;
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'estimates.updateCustomFields': {
		/** Estimate id */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		body: SellsySellsyParameterFragment63Input;
	};
	'estimates.updateStatus': {
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Example : `embed[]=payment_method_ids&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - payment_method_ids: `payments.read`<br /> - company: `companies.read`<br /> -… */
		embed?: Array<
			| 'share'
			| 'company'
			| 'individual'
			| 'opportunities'
			| 'contact'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'currency'
			| 'acl'
			| 'payment_method_ids'
			| 'aggregations'
			| 'aggregations.amount_sum_by_status'
			| 'aggregations.count_by_status'
			| 'fiscal_year'
			| 'smart_tags'
			| 'payment_terms'
			| 'settings'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Estimate id */
		id: number;
		/** Estimate status */
		status?:
			| 'draft'
			| 'sent'
			| 'read'
			| 'accepted'
			| 'refused'
			| 'expired'
			| 'advanced'
			| 'partialinvoiced'
			| 'invoiced'
			| 'cancelled';
	};
	'files.delete': {
		/** File identifier */
		id: number;
	};
	'files.get': {
		/** File identifier */
		id: number;
	};
	'files.update': {
		/** File identifier */
		id: number;
		/** New target type */
		type:
			| 'company'
			| 'individual'
			| 'contact'
			| 'opportunity'
			| 'estimate'
			| 'invoice'
			| 'credit-note'
			| 'order'
			| 'directory';
	};
	'fiscalYears.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'groups.list': {
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** The order field */
		order?: 'name' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
	};
	'individuals.convert': {
		/** Individual id */
		id: number;
		/** Indicates the type to which the company will be converted. */
		target: 'client';
		also_enable_custom_fields_on_target:
			| {
					/** Choose whether you want all custom fields or none or only some */
					mode?: 'none' | 'all';
			  }
			| {
					/** Choose whether you want all custom fields or none or only some */
					mode?: 'partial';
					/** Indicates whether the custom fields visible on prospects will be visible on customers.<br/> This value is required when you use the mode "partial" */
					ids?: Array<number>;
			  };
	};
	'individuals.create': {
		/** Example : `embed[]=invoicing_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - main_contact, dunning_contact,… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'main_contact'
			| 'dunning_contact'
			| 'invoicing_contact'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'share'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		type: 'prospect' | 'client' | 'supplier';
		/** Individual contact lastname */
		last_name: string;
		/** Individual contact firstname */
		first_name?: string | null;
		/** Civility of individual */
		civility?: 'mr' | 'mrs' | 'ms' | null;
		/** Individual job title */
		position?: string | null;
		/** Individual email */
		email?: string | null;
		/** Individual website */
		website?: string | null;
		/** Phone number */
		phone_number?: string | null;
		/** Mobile number */
		mobile_number?: string | null;
		/** Fax number */
		fax_number?: string | null;
		/** Internal reference */
		reference?: string | null;
		/** Note on company */
		note?: string;
		/** Auxiliary code */
		auxiliary_code?: string | null;
		social?: SellsyCompanyFragment3Input;
		/** Rate category id */
		rate_category_id?: number | null;
		/** Accounting code id */
		accounting_code_id?: number | null;
		/** Accouting purchase code id */
		accounting_purchase_code_id?: number | null;
		/** Owner of the company (Staff id expected) */
		owner_id?: number;
		/** Status archived or not */
		is_archived?: boolean;
		/** list of campaign type subcribed */
		marketing_campaigns_subscriptions?: Array<
			'sms' | 'phone' | 'email' | 'postal_mail' | 'custom'
		>;
		sync?: {
			/** Activate the mailchimp synchronization */
			mailchimp?: boolean;
			/** Activate the mailjet synchronization */
			mailjet?: boolean;
			/** Activate the simplemail synchronization */
			simplemail?: boolean;
		};
		/** Date of creation of the individual */
		created?: string;
	};
	'individuals.createAddresses': {
		/** Individual id */
		individualId: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Address name */
		name: string;
		/** Address line one */
		address_line_1: string;
		/** Address line two */
		address_line_2?: string | null;
		/** Address line three */
		address_line_3?: string | null;
		/** Address line four */
		address_line_4?: string | null;
		/** Address postal code */
		postal_code: string;
		/** Address city name */
		city: string;
		/** Address country code */
		country_code: string;
		/** default to true if no invoicing address is already defined, false otherwise */
		is_invoicing_address?: boolean;
		/** default to true if no delivery address is already defined, false otherwise */
		is_delivery_address?: boolean;
		geocode?: {
			lat?: number | null;
			lng?: number | null;
		};
	};
	'individuals.createPayments': {
		/** Individual identifier */
		id: number;
		/** Payment identifier */
		number?: string;
		/** Payment date (ISO 8601) */
		paid_at: string;
		/** Payment method id */
		payment_method_id: number;
		/** Payment type */
		type: 'credit' | 'debit';
		/** Amount of payment */
		amount: {
			/** Amount (cannot be zero or negative) */
			value: string;
			/** Currency (ISO 4217) */
			currency: string | null;
		};
		/** Note of payment */
		note?: string | null;
	};
	'individuals.delete': {
		/** Individual id */
		id: number;
	};
	'individuals.deleteAddresses': {
		/** Individual id */
		individualId: number;
		/** Address id */
		id: number;
	};
	'individuals.get': {
		/** Individual id */
		id: number;
		/** Example : `embed[]=invoicing_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - main_contact, dunning_contact,… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'main_contact'
			| 'dunning_contact'
			| 'invoicing_contact'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'share'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'individuals.getAddresses': {
		/** Individual id */
		individualId: number;
	};
	'individuals.getContacts': {
		/** Individual id */
		id: number;
		/** The order field */
		order?: string;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Example : `embed[]=delivery_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - estimates,invoices,orders,deliveries:… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'company'
			| 'share'
			| string
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'individuals.getCustomFields': {
		/** Individual id */
		id: number;
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint.<br /> value_details will add extra data for custom field of the following types:<br /> - Client/Prospect/Supplier (scope `companies.read`, `individuals.read`)<br />… */
		embed?: Array<'value_details'>;
	};
	'individuals.getFavouriteFilters': {
		/** The order field */
		order?: 'name' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'individuals.getFiles': {
		/** Individual id */
		individualId: number;
	};
	'individuals.getIndividualAddress': {
		/** Individual id */
		individualId: number;
		/** Address id */
		id: number;
	};
	'individuals.getSmartTags': {
		/** Individual id */
		id: number;
	};
	'individuals.linkSmartTags': {
		/** Individual id */
		id: number;
		body: SellsySellsyParameterFragment64Input;
	};
	'individuals.list': {
		/** The order field */
		order?: 'name' | 'id' | 'created_at' | 'updated_at';
		/** Example : `embed[]=invoicing_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - main_contact, dunning_contact,… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'main_contact'
			| 'dunning_contact'
			| 'invoicing_contact'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'share'
			| SellsySellsyParameterFragment60Input
		>;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'individuals.searchIndividuals': {
		/** The order field */
		order?: 'name' | 'id' | 'created_at' | 'updated_at';
		/** Example : `embed[]=invoicing_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - main_contact, dunning_contact,… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'main_contact'
			| 'dunning_contact'
			| 'invoicing_contact'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'share'
			| SellsySellsyParameterFragment60Input
		>;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Individual filters */
		filters: {
			/** Filter the individual list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the individual list by last update date */
			updated_at?: {
				start?: string;
				end?: string;
			};
			/** Filter the individual list by name (exact search) */
			name?: string;
			/** Filter the individual list by email (exact search) */
			email?: string;
			/** Filter the individual list by type */
			type?:
				| 'prospect'
				| 'client'
				| 'supplier'
				| Array<'prospect' | 'client' | 'supplier'>;
			/** Filter the individual list by is_archived */
			is_archived?: boolean;
			/** Filter individuals list by ID */
			id?: Array<number>;
			favourite_filter?: SellsyContactFiltersFragment56Input;
			/** Filter the individual list by country code (main address only) */
			country_code?: string;
			/** Filter the individual list by postal code (main address only) */
			postal_code?: Array<string>;
			/** Filter the individual list by auxiliary code (exact search, case insensitive) */
			auxiliary_codes?: Array<string>;
			/** Filter the individual list by accounting code ID */
			accounting_code_ids?: Array<number>;
			/** Filter the individual list by accounting purchase code ID */
			accounting_purchase_code_ids?: Array<number>;
			/** Filter the company list by reference (exact search, case insensitive) */
			reference?: Array<string>;
		};
	};
	'individuals.setSharing': {
		/** Individual id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'individuals.update': {
		/** Individual id */
		id: number;
		/** Example : `embed[]=invoicing_address&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities: `opportunities.read`<br /> - main_contact, dunning_contact,… */
		embed?: Array<
			| 'invoicing_address'
			| 'delivery_address'
			| 'main_contact'
			| 'dunning_contact'
			| 'invoicing_contact'
			| 'opportunities'
			| 'estimates'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proposals'
			| 'proposals_ids'
			| 'acl'
			| 'smart_tags'
			| 'owner'
			| 'share'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Individual contact lastname */
		last_name?: string;
		/** Individual contact firstname */
		first_name?: string | null;
		/** Civility of individual */
		civility?: 'mr' | 'mrs' | 'ms' | null;
		/** Individual job title */
		position?: string | null;
		/** Individual email */
		email?: string | null;
		/** Individual website */
		website?: string | null;
		/** Phone number */
		phone_number?: string | null;
		/** Mobile number */
		mobile_number?: string | null;
		/** Fax number */
		fax_number?: string | null;
		/** Internal reference */
		reference?: string | null;
		/** Note on company */
		note?: string;
		/** Auxiliary code */
		auxiliary_code?: string | null;
		social?: SellsyCompanyFragment3Input;
		/** Rate category id */
		rate_category_id?: number | null;
		/** Accounting code id */
		accounting_code_id?: number | null;
		/** Accouting purchase code id */
		accounting_purchase_code_id?: number | null;
		/** Owner of the individual (Staff id expected) */
		owner_id?: number;
		/** Status archived or not */
		is_archived?: boolean;
		/** list of campaign type subcribed */
		marketing_campaigns_subscriptions?: Array<
			'sms' | 'phone' | 'email' | 'postal_mail' | 'custom'
		>;
		sync?: {
			/** Activate the mailchimp synchronization */
			mailchimp?: boolean;
			/** Activate the mailjet synchronization */
			mailjet?: boolean;
			/** Activate the simplemail synchronization */
			simplemail?: boolean;
		};
	};
	'individuals.updateAddresses': {
		/** Individual id */
		individualId: number;
		/** Address id */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Address name */
		name?: string;
		/** Address line one */
		address_line_1?: string;
		/** Address line two */
		address_line_2?: string | null;
		/** Address line three */
		address_line_3?: string | null;
		/** Address line four */
		address_line_4?: string | null;
		/** Address postal code */
		postal_code?: string;
		/** Address city name */
		city?: string;
		/** Address country code */
		country_code?: string;
		is_invoicing_address?: boolean;
		is_delivery_address?: boolean;
		geocode?: {
			lat?: number | null;
			lng?: number | null;
		};
	};
	'individuals.updateCustomFields': {
		/** Individual id */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		body: SellsySellsyParameterFragment63Input;
	};
	'invoices.compute': {
		/** Invoice number (shouldn't be provided if draft numbering is enabled) */
		number?: string;
		/** Date of the invoice */
		date?: string;
		/** Deprecated: Use `payment_terms` instead. <br/> Due date of the invoice. */
		due_date?: string;
		payment_terms?: SellsyEstimateCreateFragment125Input;
		/** Created date of invoice */
		created?: string;
		/** Subject of the invoice */
		subject?: string;
		/** Currency code of the invoice */
		currency?: string;
		/** Global discount applied on the invoice */
		discount?: {
			type?: 'percent' | 'amount';
			/** value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		/** Objects linked to the invoice : - There can be only one company or one individual at a time (required) - For Company & Individual, only `client` type is allowed - Contact is the contact of company linked to the invoice. There may be no or one contact. - Opportunity is the opportunity linked to… */
		related: Array<{
			/** ID of related */
			id?: number;
			/** Type of related */
			type?: 'company' | 'individual' | 'opportunity' | 'contact';
		}>;
		/** Deprecated field: use "public_link_enabled" <br/> Public link of the invoice */
		public_link?: {
			/** Public link is enabled */
			enabled?: boolean;
		};
		/** Public link of the invoice */
		public_link_enabled?: boolean;
		/** Staff in charge of the document */
		assigned_staff_id?: number;
		/** Invoice's owner (staff id) */
		owner_id?: number;
		/** Reference of the order */
		order_reference?: string;
		/** Service dates on the document if enabled */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. When the account is set up for e-invoicing, the resolved issuer address must be complete (street, postal code, city and country) — otherwise the document is rejected. */
		issuer_address_id?: number;
		/** Notes of the invoice */
		note?: string;
		/** Date of the shipping */
		shipping_date?: string | null;
		/** Total volume of product to ship in m3 */
		shipping_volume?: string;
		shipping_weight?: SellsyEstimateComputeFragment123Input;
		/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
		company_reference?: string | null;
		/** Company or individual name displayed on the document. If not provided, a new document takes the name of the related company or individual, and an update keeps the name already on the document unless the related company or individual changes. */
		company_name?: string;
		/** Bank account ID */
		bank_account_id?: number | null;
		/** payments methods allowed on the invoice */
		payment_method_ids?: Array<number> | null;
		/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
		eco_tax_id?: number | null;
		/** Check label ID */
		check_label_id?: number | null;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** VAT Mode */
		vat_mode?: 'debit' | 'collection';
		/** Deprecated field: a default mention is now applied, depending on the VAT mode of the invoice. */
		vat_mention?: string | null;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** E-invoicing routing address identifier for this document */
		einvoicing_electronic_address?: string | null;
		use_ecotax?: SellsyCreateModelFragment100Input;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		save_related_preferences?: SellsyEstimateCreateFragment131Input;
		parent?:
			| (
					| {
							/** Estimate must be in the statuses: draft, sent, read, accepted, refused, expired, partialinvoiced, cancelled */
							type?: 'estimate';
							/** Parent object id */
							id?: number;
					  }
					| {
							/** Order must be in the statuses: draft, sent, read, accepted, refused, expired, partialinvoiced, cancelled */
							type?: 'order';
							/** Parent object id */
							id?: number;
					  }
					| {
							/** Delivery must be in the statuses: draft, sent, read, accepted, partialinvoiced */
							type?: 'delivery';
							/** Parent object id */
							id?: number;
					  }
					| SellsyEstimateCreateFragment207Input
			  )
			| null;
		/** Rate Category to apply on document (By default, the rate_category_id will be that of company). When e-invoicing emission is active, a tax-inclusive rate category is rejected for a company — it stays available for individuals. */
		rate_category_id?: number;
		rows?: Array<SellsyEstimateCreateFragment137Input> | null;
		settings?: SellsyEstimateCreateFragment132Input;
		custom_fields?: SellsyCreateModelFragment103Input;
		/** Id of the invoice being edited. */
		id?: number;
	};
	'invoices.create': {
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'payment_terms'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'automatic_dunning'
			| 'smart_tags'
			| 'discount_incl_taxes'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'settings'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Invoice number (shouldn't be provided if draft numbering is enabled) */
		number?: string;
		/** Date of the invoice */
		date?: string;
		/** Deprecated: Use `payment_terms` instead. <br/> Due date of the invoice. */
		due_date?: string;
		payment_terms?: SellsyEstimateCreateFragment125Input;
		/** Created date of invoice */
		created?: string;
		/** Subject of the invoice */
		subject?: string;
		/** Currency code of the invoice */
		currency?: string;
		/** Global discount applied on the invoice */
		discount?: {
			type?: 'percent' | 'amount';
			/** value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		/** Objects linked to the invoice : - There can be only one company or one individual at a time (required) - For Company & Individual, only `client` type is allowed - Contact is the contact of company linked to the invoice. There may be no or one contact. - Opportunity is the opportunity linked to… */
		related: Array<{
			/** ID of related */
			id?: number;
			/** Type of related */
			type?: 'company' | 'individual' | 'opportunity' | 'contact';
		}>;
		/** Deprecated field: use "public_link_enabled" <br/> Public link of the invoice */
		public_link?: {
			/** Public link is enabled */
			enabled?: boolean;
		};
		/** Public link of the invoice */
		public_link_enabled?: boolean;
		/** Staff in charge of the document */
		assigned_staff_id?: number;
		/** Invoice's owner (staff id) */
		owner_id?: number;
		/** Reference of the order */
		order_reference?: string;
		/** Service dates on the document if enabled */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. When the account is set up for e-invoicing, the resolved issuer address must be complete (street, postal code, city and country) — otherwise the document is rejected. */
		issuer_address_id?: number;
		/** Notes of the invoice */
		note?: string;
		/** Date of the shipping */
		shipping_date?: string | null;
		/** Total volume of product to ship in m3 */
		shipping_volume?: string;
		shipping_weight?: SellsyEstimateComputeFragment123Input;
		/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
		company_reference?: string | null;
		/** Company or individual name displayed on the document. If not provided, a new document takes the name of the related company or individual, and an update keeps the name already on the document unless the related company or individual changes. */
		company_name?: string;
		/** Bank account ID */
		bank_account_id?: number | null;
		/** payments methods allowed on the invoice */
		payment_method_ids?: Array<number> | null;
		/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
		eco_tax_id?: number | null;
		/** Check label ID */
		check_label_id?: number | null;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** VAT Mode */
		vat_mode?: 'debit' | 'collection';
		/** Deprecated field: a default mention is now applied, depending on the VAT mode of the invoice. */
		vat_mention?: string | null;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** E-invoicing routing address identifier for this document */
		einvoicing_electronic_address?: string | null;
		use_ecotax?: SellsyCreateModelFragment100Input;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		save_related_preferences?: SellsyEstimateCreateFragment131Input;
		parent?:
			| (
					| {
							/** Estimate must be in the statuses: draft, sent, read, accepted, refused, expired, partialinvoiced, cancelled */
							type?: 'estimate';
							/** Parent object id */
							id?: number;
					  }
					| {
							/** Order must be in the statuses: draft, sent, read, accepted, refused, expired, partialinvoiced, cancelled */
							type?: 'order';
							/** Parent object id */
							id?: number;
					  }
					| {
							/** Delivery must be in the statuses: draft, sent, read, accepted, partialinvoiced */
							type?: 'delivery';
							/** Parent object id */
							id?: number;
					  }
					| SellsyEstimateCreateFragment207Input
			  )
			| null;
		/** Rate Category to apply on document (By default, the rate_category_id will be that of company). When e-invoicing emission is active, a tax-inclusive rate category is rejected for a company — it stays available for individuals. */
		rate_category_id?: number;
		rows?: Array<SellsyEstimateCreateFragment137Input> | null;
		settings?: SellsyEstimateCreateFragment132Input;
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'invoices.exportInvoices': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Order field */
		order?: 'id' | 'number' | 'created' | 'date' | 'amount' | 'due_date';
		/** Export output format */
		output_format: 'csv' | 'parquet' | 'ndjson';
		/** Character encoding for the export csv */
		charset: 'UTF-8' | 'ISO-8859-1';
		/** Custom name for the export */
		custom_name?: string | null;
		/** Whether to send an email notification when the export is complete */
		send_email?: boolean;
		/** Specifies the format and content of the exported rows. This field determines which columns are included in the export, independent of the final file format (csv, pdf). For standard API output, just fill "api". */
		columns: 'api';
		filters: {
			/** Filter the invoice list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the invoice list by last update date */
			updated?: {
				start?: string;
				end?: string;
			};
			/** Filter the invoice list by owner (staff id) */
			owners?: Array<number>;
			/** Filter the invoice list by date */
			date?: {
				start?: string;
				end?: string;
			};
			related_objects?: Array<{
				type?: 'company' | 'individual' | 'opportunity';
				id?: number;
			}>;
			/** Filter the invoice list by contact (contact id) */
			contacts?: Array<number>;
			/** Filter the invoice list by assigned staffs (staff id) */
			assigned_staff_ids?: Array<number>;
			/** Filter the invoice list by status */
			status?: Array<
				'draft' | 'due' | 'payinprogress' | 'paid' | 'late' | 'cancelled'
			>;
			lifecycle_status?: SellsyCreditNoteFiltersFragment206Input;
			/** Filter the invoice list by number (exact search) */
			number?: string;
			/** Currency code (exact search) */
			currency?: string;
			/** Filter the invoice list by linked credit note */
			credit_note_id?: number;
			favourite_filter?: SellsyContactFiltersFragment56Input;
		} & {
			/** Search for deposit invoices */
			is_deposit?: boolean;
			/** Search for progress invoices */
			is_progress_invoice?: boolean;
		};
	};
	'invoices.get': {
		/** Invoice ID */
		id: number;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'payment_terms'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'automatic_dunning'
			| 'smart_tags'
			| 'discount_incl_taxes'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'settings'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
	};
	'invoices.getCreditNotes': {
		/** Invoice id */
		id: number;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'invoices.getCustomFields': {
		/** Invoice id */
		id: number;
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint.<br /> value_details will add extra data for custom field of the following types:<br /> - Client/Prospect/Supplier (scope `companies.read`, `individuals.read`)<br />… */
		embed?: Array<'value_details'>;
	};
	'invoices.getFavouriteFilters': {
		/** The order field */
		order?: 'name' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'invoices.getFiles': {
		/** Document id */
		documentId: number;
	};
	'invoices.getPayments': {
		/** Invoice ID */
		id: number;
		/** The order field */
		order?: 'paid_at' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
	};
	'invoices.getSmartTags': {
		/** Invoice ID */
		id: number;
	};
	'invoices.linkCreditNotes': {
		/** Invoice identifier */
		invoiceId: number;
		/** Credit note identifier */
		creditNoteId: number;
		/** Amount to be balanced on the document */
		amount: string;
	};
	'invoices.linkDiscountInclTaxes': {
		/** Invoice identifier */
		invoiceId: number;
		/** Discount including taxes identifier */
		discountId: number;
		/** Discount including taxes quantity */
		quantity: number;
		/** Discount including taxes amount */
		amount?: string;
	};
	'invoices.linkPayments': {
		/** Invoice identifier */
		documentId: number;
		/** Payment identifier */
		paymentId: number;
		/** Amount to link from payment to document.<br> Must be greater than zero, and less than amount left to solve on payment and on document. If the document has deadlines, the payment will solve the deadlines in chronological order. */
		amount: number;
	};
	'invoices.linkSmartTags': {
		/** Invoice ID */
		id: number;
		body: SellsySellsyParameterFragment64Input;
	};
	'invoices.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Order field */
		order?: 'id' | 'number' | 'created' | 'date' | 'amount' | 'due_date';
	};
	'invoices.searchInvoices': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Order field */
		order?: 'id' | 'number' | 'created' | 'date' | 'amount' | 'due_date';
		filters: {
			/** Filter the invoice list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the invoice list by last update date */
			updated?: {
				start?: string;
				end?: string;
			};
			/** Filter the invoice list by owner (staff id) */
			owners?: Array<number>;
			/** Filter the invoice list by date */
			date?: {
				start?: string;
				end?: string;
			};
			related_objects?: Array<{
				type?: 'company' | 'individual' | 'opportunity';
				id?: number;
			}>;
			/** Filter the invoice list by contact (contact id) */
			contacts?: Array<number>;
			/** Filter the invoice list by assigned staffs (staff id) */
			assigned_staff_ids?: Array<number>;
			/** Filter the invoice list by status */
			status?: Array<
				'draft' | 'due' | 'payinprogress' | 'paid' | 'late' | 'cancelled'
			>;
			lifecycle_status?: SellsyCreditNoteFiltersFragment206Input;
			/** Filter the invoice list by number (exact search) */
			number?: string;
			/** Currency code (exact search) */
			currency?: string;
			/** Filter the invoice list by linked credit note */
			credit_note_id?: number;
			favourite_filter?: SellsyContactFiltersFragment56Input;
		} & {
			/** Search for deposit invoices */
			is_deposit?: boolean;
			/** Search for progress invoices */
			is_progress_invoice?: boolean;
		};
	};
	'invoices.setSharing': {
		/** Invoice id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'invoices.unlinkCreditNotes': {
		/** Invoice identifier */
		invoiceId: number;
		/** Credit note identifier */
		creditNoteId: number;
	};
	'invoices.unlinkDiscountInclTaxes': {
		/** Invoice identifier */
		invoiceId: number;
		/** Discount including taxes identifier */
		discountId: number;
	};
	'invoices.unlinkPayments': {
		/** Invoice identifier */
		documentId: number;
		/** Payment identifier */
		paymentId: number;
	};
	'invoices.update': {
		/** Invoice ID */
		id: number;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'payment_terms'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'automatic_dunning'
			| 'smart_tags'
			| 'discount_incl_taxes'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'settings'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Invoice number (shouldn't be provided if draft numbering is enabled) */
		number?: string;
		/** Date of the invoice */
		date?: string;
		/** Deprecated: Use `payment_terms` instead. <br/> Due date of the invoice. */
		due_date?: string;
		payment_terms?: SellsyEstimateCreateFragment125Input;
		/** Created date of invoice */
		created?: string;
		/** Subject of the invoice */
		subject?: string;
		/** Currency code of the invoice */
		currency?: string;
		/** Global discount applied on the invoice */
		discount?: {
			type?: 'percent' | 'amount';
			/** value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		/** Objects linked to the invoice : - There can be only one company or one individual at a time (required) - For Company & Individual, only `client` type is allowed - Contact is the contact of company linked to the invoice. There may be no or one contact. - Opportunity is the opportunity linked to… */
		related?: Array<{
			/** ID of related */
			id?: number;
			/** Type of related */
			type?: 'company' | 'individual' | 'opportunity' | 'contact';
		}>;
		/** Deprecated field: use "public_link_enabled" <br/> Public link of the invoice */
		public_link?: {
			/** Public link is enabled */
			enabled?: boolean;
		};
		/** Public link of the invoice */
		public_link_enabled?: boolean;
		/** Staff in charge of the document */
		assigned_staff_id?: number;
		/** Invoice's owner (staff id) */
		owner_id?: number;
		/** Reference of the order */
		order_reference?: string;
		/** Service dates on the document if enabled */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. When the account is set up for e-invoicing, the resolved issuer address must be complete (street, postal code, city and country) — otherwise the document is rejected. */
		issuer_address_id?: number;
		/** Notes of the invoice */
		note?: string;
		/** Date of the shipping */
		shipping_date?: string | null;
		/** Total volume of product to ship in m3 */
		shipping_volume?: string;
		shipping_weight?: SellsyEstimateComputeFragment123Input;
		/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
		company_reference?: string | null;
		/** Company or individual name displayed on the document. If not provided, a new document takes the name of the related company or individual, and an update keeps the name already on the document unless the related company or individual changes. */
		company_name?: string;
		/** Bank account ID */
		bank_account_id?: number | null;
		/** payments methods allowed on the invoice */
		payment_method_ids?: Array<number> | null;
		/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
		eco_tax_id?: number | null;
		/** Check label ID */
		check_label_id?: number | null;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** VAT Mode */
		vat_mode?: 'debit' | 'collection';
		/** Deprecated field: a default mention is now applied, depending on the VAT mode of the invoice. */
		vat_mention?: string | null;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** E-invoicing routing address identifier for this document */
		einvoicing_electronic_address?: string | null;
		use_ecotax?: SellsyCreateModelFragment100Input;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		save_related_preferences?: SellsyEstimateCreateFragment131Input;
		rows?: Array<SellsyEstimateUpdateFragment233Input> | null;
		settings?: SellsyEstimateCreateFragment132Input;
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'invoices.updateCustomFields': {
		/** Invoice id */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		body: SellsySellsyParameterFragment63Input;
	};
	'invoices.validate': {
		/** Invoice ID */
		id: number;
		/** Date of document.<br/> > Depending on your conformity settings, the date may not be greater than the current date. */
		date?: string;
		/** E-invoicing routing address the validated document is sent to. Optional — applied when the resolved flow is e-invoicing, or when the company issues through an external accredited platform (PA). Ignored otherwise. */
		einvoicing_electronic_address?: string;
		/** E-invoicing flow applied when validating the document. Optional — when omitted, the recommended flow will be used. When provided, the value is checked against the recommended flow: - if the document is out of the e-invoicing scope, a validation error is returned; - if the detected flow is forced… */
		einvoicing_flow?: 'einvoicing' | 'ereporting';
	};
	'items.create': {
		type: 'product' | 'service';
		/** Item name */
		name?: string;
		/** Item reference */
		reference: string;
		/** Item reference price */
		reference_price?: string;
		/** Item's purchase price excluding taxes */
		purchase_amount?: string;
		/** Price expressed without tax */
		is_reference_price_taxes_free?: boolean;
		/** Tax id */
		tax_id?: number;
		/** Unit id */
		unit_id?: number;
		/** Category id (only for product and service types) */
		category_id?: number;
		/** Standard quantity */
		standard_quantity?: string;
		/** Description of item */
		description?: string;
		/** To add the name of item in description */
		is_name_included_in_description?: boolean;
		/** Accounting code id */
		accounting_code_id?: number;
		/** Accounting purchase code id */
		accounting_purchase_code_id?: number;
		/** Accounting analytic code */
		accounting_analytic_code?: string;
		/** Is item archived */
		is_archived?: boolean;
	};
	'items.createDeclinationsPriceExceptions': {
		/** Item id */
		id: number;
		/** Declination id */
		declinationId: number;
		/** Company or individual the exception is granted to. Only one exception can be granted to a given company or individual on an item, or on a declination */
		related: {
			type: 'company' | 'individual';
			id: number;
		};
		/** Exception unit amount, excluding taxes. The amount is converted when the rate category of the document includes taxes */
		amount: string;
	};
	'items.createPriceExceptions': {
		/** Item id */
		id: number;
		/** Company or individual the exception is granted to. Only one exception can be granted to a given company or individual on an item, or on a declination */
		related: {
			type: 'company' | 'individual';
			id: number;
		};
		/** Exception unit amount, excluding taxes. The amount is converted when the rate category of the document includes taxes */
		amount: string;
	};
	'items.delete': {
		/** ID of item */
		id: number;
	};
	'items.deleteDeclinationsPriceExceptions': {
		/** Item id */
		id: number;
		/** Declination id */
		declinationId: number;
		/** Price exception id */
		exceptionId: number;
	};
	'items.deletePriceExceptions': {
		/** Item id */
		id: number;
		/** Price exception id */
		exceptionId: number;
	};
	'items.get': {
		/** ID of item */
		id: number;
		/** Example : `embed[]=proposals&embed[]=cf.1542` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - proposals, proposals_ids: `proposals.read`<br /> - cf.{custom_field_id} : `custom-fields.read` <br />… */
		embed?: Array<
			'proposals' | 'proposals_ids' | SellsySellsyParameterFragment60Input
		>;
	};
	'items.getCustomFields': {
		/** ID of item */
		id: number;
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint.<br /> value_details will add extra data for custom field of the following types:<br /> - Client/Prospect/Supplier (scope `companies.read`, `individuals.read`)<br />… */
		embed?: Array<'value_details'>;
	};
	'items.getDeclinations': {
		/** ID of item */
		id: number;
	};
	'items.getDeclinationsPriceExceptions': {
		/** Item id */
		id: number;
		/** Declination id */
		declinationId: number;
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
	};
	'items.getDeclinationsPrices': {
		/** Item id */
		id: number;
		/** Declination id */
		declinationId: number;
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
	};
	'items.getFavouriteFilters': {
		/** The order field */
		order?: 'name' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'items.getPriceExceptions': {
		/** Item id */
		id: number;
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
	};
	'items.getPrices': {
		/** ID of item */
		id: number;
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
	};
	'items.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Order field */
		order?: 'id' | 'created_at';
		/** Example : `embed[]=proposals&embed[]=cf.1542` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - proposals, proposals_ids: `proposals.read`<br /> - cf.{custom_field_id} : `custom-fields.read` <br />… */
		embed?: Array<
			'proposals' | 'proposals_ids' | SellsySellsyParameterFragment60Input
		>;
	};
	'items.putPrices': {
		/** ID of item */
		id: number;
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		body: Array<SellsyItemInputPriceInput>;
	};
	'items.searchBarcodes': {
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		filters: {
			/** Partial barcode value */
			code?: string;
			/** Item ID */
			item_id: number;
			/** Declination ID */
			declination_id?: number;
		};
	};
	'items.searchDeclinations': {
		/** ID of item */
		id: number;
		/** Declinations filters */
		filters?: {
			id?: number;
		};
	};
	'items.searchDeclinationsPriceExceptions': {
		/** Item id */
		id: number;
		/** Declination id */
		declinationId: number;
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Price exceptions filters */
		filters?: {
			/** Only return the exceptions granted to these companies or individuals */
			related_objects?: Array<{
				type: 'company' | 'individual';
				id: number;
			}>;
		};
	};
	'items.searchItems': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Order field */
		order?: 'id' | 'created_at';
		/** Example : `embed[]=proposals&embed[]=cf.1542` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - proposals, proposals_ids: `proposals.read`<br /> - cf.{custom_field_id} : `custom-fields.read` <br />… */
		embed?: Array<
			'proposals' | 'proposals_ids' | SellsySellsyParameterFragment60Input
		>;
		/** Item filters */
		filters: {
			/** Filter items list by item type */
			type?: Array<'product' | 'service' | 'shipping' | 'packaging'>;
			/** Item name */
			name?: string;
			/** Item reference */
			reference?: string;
			/** Status archived or not */
			is_archived?: boolean;
			/** Item has declinations or not */
			is_declined?: boolean;
			/** Item barcode value */
			barcode?: string;
			favourite_filter?: SellsyContactFiltersFragment56Input;
		};
	};
	'items.searchPriceExceptions': {
		/** Item id */
		id: number;
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Price exceptions filters */
		filters?: {
			/** Only return the exceptions granted to these companies or individuals */
			related_objects?: Array<{
				type: 'company' | 'individual';
				id: number;
			}>;
		};
	};
	'items.update': {
		/** ID of item */
		id: number;
		/** Item name */
		name?: string | null;
		/** Item reference */
		reference?: string;
		/** Item reference price */
		reference_price?: string;
		/** Item's purchase price excluding taxes */
		purchase_amount?: string;
		/** Price expressed without tax */
		is_reference_price_taxes_free?: boolean;
		/** Tax id */
		tax_id?: number;
		/** Unit id */
		unit_id?: number;
		/** Category id (only for product and service types) */
		category_id?: number;
		/** Standard quantity */
		standard_quantity?: string;
		/** Description of item */
		description?: string;
		/** To add the name of item in description */
		is_name_included_in_description?: boolean;
		/** Accounting code id */
		accounting_code_id?: number;
		/** Accounting purchase code id */
		accounting_purchase_code_id?: number;
		/** Accounting analytic code */
		accounting_analytic_code?: string;
		/** Is item archived */
		is_archived?: boolean;
	};
	'items.updateCustomFields': {
		/** ID of item */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		body: SellsySellsyParameterFragment63Input;
	};
	'items.updateDeclinationsPriceExceptions': {
		/** Item id */
		id: number;
		/** Declination id */
		declinationId: number;
		/** Price exception id */
		exceptionId: number;
		/** Company or individual the exception is granted to. Only one exception can be granted to a given company or individual on an item, or on a declination */
		related: {
			type: 'company' | 'individual';
			id: number;
		};
		/** Exception unit amount, excluding taxes. The amount is converted when the rate category of the document includes taxes */
		amount: string;
	};
	'items.updatePriceExceptions': {
		/** Item id */
		id: number;
		/** Price exception id */
		exceptionId: number;
		/** Company or individual the exception is granted to. Only one exception can be granted to a given company or individual on an item, or on a declination */
		related: {
			type: 'company' | 'individual';
			id: number;
		};
		/** Exception unit amount, excluding taxes. The amount is converted when the rate category of the document includes taxes */
		amount: string;
	};
	'languages.list': Record<string, never>;
	'listings.exportExports': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** Sort order by created_at */
		order?: 'created_at';
		/** Export output format */
		output_format: 'csv' | 'pdf' | 'parquet' | 'ndjson';
		/** Character encoding for the export */
		charset: 'UTF-8' | 'ISO-8859-1';
		/** Custom name for the export */
		custom_name?: string | null;
		/** Whether to send an email notification when the export is complete */
		send_email?: boolean;
		/** Specifies the format and content of the exported rows. This field determines which columns are included in the export, independent of the final file format (csv, pdf). For standard API output, just fill "api". A null value is an alias for "all columns" as you can find them in the web application… */
		columns: ('api' | Array<string>) | null;
		filters?: {
			/** Filter exports by creation date interval */
			created_at?: {
				start?: string;
				end?: string;
			};
			/** Filter exports by owner identifier */
			owner_id?: number;
			/** Filter exports by listing type. (exact search) */
			listing_name?: Array<string>;
			/** Filter exports by custom name (partial search) */
			custom_name?: string;
			/** Filter exports by column format. When true, returns only exports using the standard API column format (columns='api'), which includes all default API fields independent of the final file format. */
			export_api?: boolean;
		};
	};
	'listings.getExports': {
		/** Export unique identifier */
		id: string;
	};
	'listings.listExports': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Sort order by created_at */
		order?: 'created_at';
	};
	'listings.rescheduleExports': {
		/** Export unique identifier */
		id: string;
		/** Custom name for the export */
		custom_name?: string;
		/** Whether to send an email notification when the export is complete */
		send_email?: boolean;
	};
	'listings.searchExports': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Sort order by created_at */
		order?: 'created_at';
		filters?: {
			/** Filter exports by creation date interval */
			created_at?: {
				start?: string;
				end?: string;
			};
			/** Filter exports by owner identifier */
			owner_id?: number;
			/** Filter exports by listing type. (exact search) */
			listing_name?: Array<string>;
			/** Filter exports by custom name (partial search) */
			custom_name?: string;
			/** Filter exports by column format. When true, returns only exports using the standard API column format (columns='api'), which includes all default API fields independent of the final file format. */
			export_api?: boolean;
		};
	};
	'listings.updateExports': {
		/** Export unique identifier */
		id: string;
		/** Custom name for the export */
		custom_name: string | null;
	};
	'notifications.create': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Notification filters */
		filters: {
			/** Filter on read/unread notifications */
			is_read?: boolean;
		};
	};
	'notifications.delete': {
		/** ID of notification */
		id: number;
	};
	'notifications.getSettings': Record<string, never>;
	'notifications.list': Record<string, never>;
	'notifications.markMarkAllAsRead': Record<string, never>;
	'notifications.markMarkAsRead': {
		/** ID of notification */
		id: number;
		/** The notification has been read */
		read: boolean;
	};
	'notifications.putSettings': {
		/** array of notifications to subscribe, with enabled transports by notification */
		subscriptions?: Array<{
			/** notification name */
			name: string;
			/** list of transports to enable for notification */
			transports: Array<'inapp' | 'push' | 'mail' | 'webhook'>;
		}>;
		do_not_disturb?: {
			/** Do not disturb mode is enabled */
			enabled: boolean;
		};
	};
	'ocr.getPurInvoice': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The order field */
		order?:
			| 'created_at'
			| 'completed_at'
			| 'linked_type'
			| 'source'
			| 'supplier'
			| 'total_excl_tax'
			| 'state';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
	};
	'ocr.getPurInvoiceMetas': Record<string, never>;
	'ocr.searchPurInvoice': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The order field */
		order?:
			| 'created_at'
			| 'completed_at'
			| 'linked_type'
			| 'source'
			| 'supplier'
			| 'total_excl_tax'
			| 'state';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		filters?: {
			/** Filter by ocr state */
			state?: Array<'pending' | 'processing' | 'completed' | 'error'>;
			/** filters by staff ids */
			staff_id?: Array<number>;
		};
	};
	'opportunities.create': {
		/** Example : `embed[]=assigned_staffs&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> -… */
		embed?: Array<
			| 'estimates'
			| 'individual'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proformas'
			| 'creditnotes'
			| 'estimates_ids'
			| 'invoices_ids'
			| 'orders_ids'
			| 'deliveries_ids'
			| 'proformas_ids'
			| 'creditnotes_ids'
			| 'proposals'
			| 'proposals_ids'
			| 'assigned_staffs'
			| 'company'
			| 'contacts'
			| 'acl'
			| 'currency'
			| 'smart_tags'
			| 'share'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Opportunity name */
		name: string;
		/** Owner of the opportunity (staff id). If not provided, the ID of the logged-in staff will be used by default. */
		owner_id?: number;
		/** Opportunity status */
		status?: 'open' | 'won' | 'lost' | 'cancelled' | 'closed' | 'late';
		/** Pipeline */
		pipeline: number;
		/** Pipeline Step */
		step: number;
		/** Potential Opportunity Amount (in the default currency selected for the account) */
		amount?: string;
		/** Opportunity probability */
		probability?: number;
		/** Source of opportunity creation (null will use the default defined in account preferences) */
		source?: number;
		/** Due date of the opportunity */
		due_date?: string | null;
		/** Opportunity note */
		note?: string;
		/** Internal ID of the main opportunity document */
		main_doc_id?: number | null;
		/** Staff(s) ID assigned to the opportunity<br/> The same staff cannot be present more than once */
		assigned_staff_ids?: Array<number> | null;
		/** Contact(s) ID responsible for the opportunity */
		contact_ids?: Array<number> | null;
		related: SellsyOpportunityUpdateFragment112Input;
		/** Opportunity number */
		number?: string;
		/** Date of creation of the opportunity */
		created?: string;
	};
	'opportunities.delete': {
		/** ID of opportunity */
		id: number;
	};
	'opportunities.exportOpportunities': {
		/** The order field */
		order?: 'id' | 'created' | 'step_rank' | 'due_date' | 'amount';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** Example : `embed[]=assigned_staffs&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> -… */
		embed?: Array<
			| 'estimates'
			| 'individual'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proformas'
			| 'creditnotes'
			| 'estimates_ids'
			| 'invoices_ids'
			| 'orders_ids'
			| 'deliveries_ids'
			| 'proformas_ids'
			| 'creditnotes_ids'
			| 'proposals'
			| 'proposals_ids'
			| 'assigned_staffs'
			| 'company'
			| 'contacts'
			| 'acl'
			| 'currency'
			| 'smart_tags'
			| 'share'
			| SellsySellsyParameterFragment60Input
		>;
		/** Export output format */
		output_format: 'csv' | 'parquet' | 'ndjson';
		/** Character encoding for the export csv */
		charset: 'UTF-8' | 'ISO-8859-1';
		/** Custom name for the export */
		custom_name?: string | null;
		/** Whether to send an email notification when the export is complete */
		send_email?: boolean;
		/** Specifies the format and content of the exported rows. This field determines which columns are included in the export, independent of the final file format (csv, pdf). For standard API output, just fill "api". */
		columns: 'api';
		/** Opportunity filters */
		filters: {
			/** Filter the opportunity list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the opportunity list by updated status date */
			updated_status?: {
				start?: string;
				end?: string;
			};
			/** Filter the opportunity list by due date */
			due_date?: {
				start?: string;
				end?: string;
			};
			/** Filter the opportunity list by name */
			name?: string;
			/** Filter the opportunity list by number */
			number?: string;
			/** Filter the opportunity list by pipeline ID */
			pipeline?: Array<number>;
			/** Filter the opportunity list by step ID */
			step?: Array<number>;
			/** Filter the opportunity list by amount */
			amount?: {
				min?: number;
				max?: number;
			};
			/** Filter the opportunity list by an array of related objects */
			related_objects?: Array<{
				/** Type of related object */
				type?: 'company' | 'individual';
				/** Identifier of related object */
				id?: number;
			}>;
			/** Filter by assigned staffs */
			assigned_staffs?: Array<number>;
			/** Filter the opportunity list by owner (staff id) */
			owners?: Array<number>;
			statuses?: Array<
				'open' | 'won' | 'lost' | 'cancelled' | 'closed' | 'late'
			> | null;
			favourite_filter?: SellsyContactFiltersFragment56Input;
		};
	};
	'opportunities.get': {
		/** ID of opportunity */
		id: number;
		/** Example : `embed[]=assigned_staffs&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> -… */
		embed?: Array<
			| 'estimates'
			| 'individual'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proformas'
			| 'creditnotes'
			| 'estimates_ids'
			| 'invoices_ids'
			| 'orders_ids'
			| 'deliveries_ids'
			| 'proformas_ids'
			| 'creditnotes_ids'
			| 'proposals'
			| 'proposals_ids'
			| 'assigned_staffs'
			| 'company'
			| 'contacts'
			| 'acl'
			| 'currency'
			| 'smart_tags'
			| 'share'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'opportunities.getCategories': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<'sources'>;
	};
	'opportunities.getCategoriesSources': {
		/** ID of Opportunity Sources Category */
		sourceCategoryId: number;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** The order field */
		order?: 'id' | 'rank';
	};
	'opportunities.getCustomFields': {
		/** Opportunity id */
		id: number;
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint.<br /> value_details will add extra data for custom field of the following types:<br /> - Client/Prospect/Supplier (scope `companies.read`, `individuals.read`)<br />… */
		embed?: Array<'value_details'>;
	};
	'opportunities.getFavouriteFilters': {
		/** The order field */
		order?: 'name' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'opportunities.getFiles': {
		/** Opportunity id */
		opportunityId: number;
	};
	'opportunities.getOpportunitiesCategory': {
		/** Opportunities category id */
		id: number;
		/** Additional object included in the result */
		embed?: Array<'sources'>;
	};
	'opportunities.getPipelines': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** The order field */
		order?: 'id' | 'rank';
	};
	'opportunities.getPipelinesSteps': {
		/** Pipeline id */
		pipelineId: number;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** The order field */
		order?: 'id' | 'rank' | 'probability';
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities_number: `opportunities.read` */
		embed?: Array<'opportunities_number'>;
	};
	'opportunities.getSmartTags': {
		/** Opportunity ID */
		id: number;
	};
	'opportunities.getSources': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** The order field */
		order?: 'id' | 'rank';
	};
	'opportunities.linkSmartTags': {
		/** Opportunity ID */
		id: number;
		body: SellsySellsyParameterFragment64Input;
	};
	'opportunities.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - assigned_staffs: `staffs.read`<br /> - contacts: `contacts.read`<br /> - estimates,… */
		embed?: Array<
			| 'estimates'
			| 'individual'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proformas'
			| 'creditnotes'
			| 'estimates_ids'
			| 'invoices_ids'
			| 'orders_ids'
			| 'deliveries_ids'
			| 'proformas_ids'
			| 'creditnotes_ids'
			| 'proposals'
			| 'proposals_ids'
			| 'assigned_staffs'
			| 'company'
			| 'contacts'
			| 'acl'
			| 'currency'
			| 'aggregations'
			| 'aggregations.amount_sum'
			| 'aggregations.amount_sum_by_status'
			| 'aggregations.amount_sum_by_status_due_at_seven'
			| 'aggregations.number_by_pipeline_and_step'
			| 'smart_tags'
			| 'share'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** The order field */
		order?: 'id' | 'created' | 'step_rank' | 'due_date' | 'amount';
	};
	'opportunities.patchOpportunity': {
		/** ID of opportunity */
		id: number;
		/** **Required.** List of properties to update. Only the listed properties will be processed, others will be ignored. Must use the bracketed array syntax, e.g. `only[]=status&only[]=amount`. */
		only?: Array<
			| 'name'
			| 'number'
			| 'owner_id'
			| 'status'
			| 'pipeline'
			| 'step'
			| 'amount'
			| 'probability'
			| 'origin'
			| 'due_date'
			| 'note'
		>;
		/** Example : `embed[]=assigned_staffs&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> -… */
		embed?: Array<
			| 'estimates'
			| 'individual'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proformas'
			| 'creditnotes'
			| 'estimates_ids'
			| 'invoices_ids'
			| 'orders_ids'
			| 'deliveries_ids'
			| 'proformas_ids'
			| 'creditnotes_ids'
			| 'proposals'
			| 'proposals_ids'
			| 'assigned_staffs'
			| 'company'
			| 'contacts'
			| 'acl'
			| 'currency'
			| 'smart_tags'
			| 'share'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Opportunity name */
		name?: string;
		/** External Opportunity ID */
		number?: string;
		/** ID of the staff member who owns the opportunity */
		owner_id?: number;
		/** Opportunity status */
		status?: 'open' | 'won' | 'lost' | 'cancelled' | 'closed' | 'late';
		/** ID of the pipeline (funnel) */
		pipeline?: number;
		/** ID of the step within the pipeline */
		step?: number;
		/** Potential amount of the opportunity */
		amount?: number;
		/** Probability of success (0-100) */
		probability?: number;
		/** Origin of the opportunity */
		origin?: string;
		/** Due date of the opportunity */
		due_date?: string | null;
		/** Opportunity note */
		note?: string;
	};
	'opportunities.searchOpportunities': {
		/** The order field */
		order?: 'id' | 'created' | 'step_rank' | 'due_date' | 'amount';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - assigned_staffs: `staffs.read`<br /> - contacts: `contacts.read`<br /> - estimates,… */
		embed?: Array<
			| 'estimates'
			| 'individual'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proformas'
			| 'creditnotes'
			| 'estimates_ids'
			| 'invoices_ids'
			| 'orders_ids'
			| 'deliveries_ids'
			| 'proformas_ids'
			| 'creditnotes_ids'
			| 'proposals'
			| 'proposals_ids'
			| 'assigned_staffs'
			| 'company'
			| 'contacts'
			| 'acl'
			| 'currency'
			| 'aggregations'
			| 'aggregations.amount_sum'
			| 'aggregations.amount_sum_by_status'
			| 'aggregations.amount_sum_by_status_due_at_seven'
			| 'aggregations.number_by_pipeline_and_step'
			| 'smart_tags'
			| 'share'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Opportunity filters */
		filters: {
			/** Filter the opportunity list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the opportunity list by updated status date */
			updated_status?: {
				start?: string;
				end?: string;
			};
			/** Filter the opportunity list by due date */
			due_date?: {
				start?: string;
				end?: string;
			};
			/** Filter the opportunity list by name */
			name?: string;
			/** Filter the opportunity list by number */
			number?: string;
			/** Filter the opportunity list by pipeline ID */
			pipeline?: Array<number>;
			/** Filter the opportunity list by step ID */
			step?: Array<number>;
			/** Filter the opportunity list by amount */
			amount?: {
				min?: number;
				max?: number;
			};
			/** Filter the opportunity list by an array of related objects */
			related_objects?: Array<{
				/** Type of related object */
				type?: 'company' | 'individual';
				/** Identifier of related object */
				id?: number;
			}>;
			/** Filter by assigned staffs */
			assigned_staffs?: Array<number>;
			/** Filter the opportunity list by owner (staff id) */
			owners?: Array<number>;
			statuses?: Array<
				'open' | 'won' | 'lost' | 'cancelled' | 'closed' | 'late'
			> | null;
			favourite_filter?: SellsyContactFiltersFragment56Input;
		};
	};
	'opportunities.searchPipelines': {
		/** The order field */
		order?: 'id' | 'rank';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Opportunity Pipelines filters */
		filters: {
			/** Filter the opportunity pipelines list by name */
			name?: string;
			/** Filter the opportunity pipelines list by is_default */
			is_default?: boolean;
		};
	};
	'opportunities.searchPipelinesSteps': {
		/** Pipeline id */
		pipelineId: number;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** The order field */
		order?: 'id' | 'rank' | 'probability';
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities_number: `opportunities.read` */
		embed?: Array<'opportunities_number'>;
		/** Opportunity Pipeline Steps filters */
		filters: {
			/** Filter the opportunity pipeline steps list by name */
			name?: string;
			/** Filter the opportunity pipeline steps list by id */
			id?: Array<number>;
		};
	};
	'opportunities.searchSources': {
		/** The order field */
		order?: 'id' | 'rank';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		filters: {
			/** Filter the opportunity sources list by category */
			category_id?: Array<number>;
		};
	};
	'opportunities.searchSteps': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** The order field */
		order?: 'id' | 'rank' | 'probability';
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - opportunities_number: `opportunities.read` */
		embed?: Array<'opportunities_number'>;
		/** Opportunity Pipeline Steps filters */
		filters: {
			/** Filter the opportunity pipeline steps list by name */
			name?: string;
			/** Filter the opportunity pipeline steps list by id */
			id?: Array<number>;
		};
	};
	'opportunities.setSharing': {
		/** Opportunity id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'opportunities.update': {
		/** ID of opportunity */
		id: number;
		/** Example : `embed[]=assigned_staffs&embed[]=cf.1542&embed[]=acl` <br /> Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> -… */
		embed?: Array<
			| 'estimates'
			| 'individual'
			| 'invoices'
			| 'orders'
			| 'deliveries'
			| 'proformas'
			| 'creditnotes'
			| 'estimates_ids'
			| 'invoices_ids'
			| 'orders_ids'
			| 'deliveries_ids'
			| 'proformas_ids'
			| 'creditnotes_ids'
			| 'proposals'
			| 'proposals_ids'
			| 'assigned_staffs'
			| 'company'
			| 'contacts'
			| 'acl'
			| 'currency'
			| 'smart_tags'
			| 'share'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Opportunity name */
		name?: string;
		/** Owner of the opportunity (staff id). If not provided, the ID of the logged-in staff will be used by default. */
		owner_id?: number;
		/** Opportunity status */
		status?: 'open' | 'won' | 'lost' | 'cancelled' | 'closed' | 'late';
		/** Pipeline */
		pipeline?: number;
		/** Pipeline Step */
		step?: number;
		/** Potential Opportunity Amount (in the default currency selected for the account) */
		amount?: string;
		/** Opportunity probability */
		probability?: number;
		/** Source of opportunity creation (null will use the default defined in account preferences) */
		source?: number;
		/** Due date of the opportunity */
		due_date?: string | null;
		/** Opportunity note */
		note?: string;
		/** Internal ID of the main opportunity document */
		main_doc_id?: number | null;
		/** Staff(s) ID assigned to the opportunity<br/> The same staff cannot be present more than once */
		assigned_staff_ids?: Array<number> | null;
		/** Contact(s) ID responsible for the opportunity */
		contact_ids?: Array<number> | null;
		/** Related objects : - There can be only one company or one individual at a time (required) - Contact should be linked to company/individual linked */
		related?: Array<{
			id: number;
			type: 'company' | 'individual' | 'contact';
		}>;
	};
	'opportunities.updateCustomFields': {
		/** Opportunity id */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		body: SellsySellsyParameterFragment63Input;
	};
	'opportunities.updateStepRank': {
		/** ID of opportunity */
		id: number;
		/** ID of opportunity before which to place the opportunity specified in query parameters<br /> > if not specified, opportunity will be placed at the last rank of the step */
		before_sibling?: number | null;
		/** Pipeline Step */
		step: number;
	};
	'orders.cancelEsignOrder': {
		/** Order ID */
		id: number;
	};
	'orders.compute': {
		/** Order number */
		number?: string;
		/** Date of the order */
		date?: string;
		/** Due date for signing the order */
		due_date?: string;
		/** Creation date of order */
		created?: string;
		/** Subject of the order */
		subject?: string;
		/** Currency code of the order */
		currency?: string;
		/** Global discount applied on the order */
		discount?: {
			type?: 'percent' | 'amount';
			/** Value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		/** Objects linked to the order : - You must provide at least one company, individual or opportunity - For a company or an individual, only `client` type - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as opportunities belong to… */
		related: Array<{
			/** ID of related */
			id?: number;
			/** Type of related */
			type?: 'company' | 'individual' | 'contact' | 'opportunity';
		}>;
		/** Public link of the order */
		public_link_enabled?: boolean;
		/** Order's owner (staff id) */
		owner_id?: number;
		/** Service dates on the document if enabled */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Staff in charge of the document */
		assigned_staff_id?: number;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. */
		issuer_address_id?: number;
		/** Notes of the order */
		note?: string;
		/** Date of the shipping */
		shipping_date?: string | null;
		/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
		company_reference?: string | null;
		/** Company or individual name displayed on the document. If not provided, a new document takes the name of the related company or individual, and an update keeps the name already on the document unless the related company or individual changes. */
		company_name?: string;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** Bank account ID */
		bank_account_id?: number | null;
		/** payments methods allowed on the order */
		payment_method_ids?: Array<number> | null;
		/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
		eco_tax_id?: number | null;
		/** Check label ID */
		check_label_id?: number | null;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** VAT Mode */
		vat_mode?: 'debit' | 'collection';
		/** Deprecated field: a default mention is now applied, depending on the VAT mode of the order. */
		vat_mention?: string | null;
		shipping_weight?: SellsyEstimateComputeFragment123Input;
		/** Total volume of product to ship in m3 */
		shipping_volume?: string;
		use_ecotax?: SellsyCreateModelFragment100Input;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		save_related_preferences?: SellsyEstimateCreateFragment131Input;
		rows?: Array<SellsyEstimateCreateFragment137Input> | null;
		parent?: SellsyEstimateCreateFragment207Input | null;
		/** Rate Category to apply on document (By default, the rate_category_id will be that of company) */
		rate_category_id?: number;
		settings?: SellsyEstimateCreateFragment132Input;
		custom_fields?: SellsyCreateModelFragment103Input;
		/** Id of the order being edited. */
		id?: number;
	};
	'orders.create': {
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'owner'
			| 'payment_terms'
			| 'discount_incl_taxes'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'settings'
			| 'assigned_staff'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Order number */
		number?: string;
		/** Date of the order */
		date?: string;
		/** Due date for signing the order */
		due_date?: string;
		/** Creation date of order */
		created?: string;
		/** Subject of the order */
		subject?: string;
		/** Currency code of the order */
		currency?: string;
		/** Global discount applied on the order */
		discount?: {
			type?: 'percent' | 'amount';
			/** Value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		/** Objects linked to the order : - You must provide at least one company, individual or opportunity - For a company or an individual, only `client` type - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as opportunities belong to… */
		related: Array<{
			/** ID of related */
			id?: number;
			/** Type of related */
			type?: 'company' | 'individual' | 'contact' | 'opportunity';
		}>;
		/** Public link of the order */
		public_link_enabled?: boolean;
		/** Order's owner (staff id) */
		owner_id?: number;
		/** Service dates on the document if enabled */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Staff in charge of the document */
		assigned_staff_id?: number;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. */
		issuer_address_id?: number;
		/** Notes of the order */
		note?: string;
		/** Date of the shipping */
		shipping_date?: string | null;
		/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
		company_reference?: string | null;
		/** Company or individual name displayed on the document. If not provided, a new document takes the name of the related company or individual, and an update keeps the name already on the document unless the related company or individual changes. */
		company_name?: string;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** Bank account ID */
		bank_account_id?: number | null;
		/** payments methods allowed on the order */
		payment_method_ids?: Array<number> | null;
		/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
		eco_tax_id?: number | null;
		/** Check label ID */
		check_label_id?: number | null;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** VAT Mode */
		vat_mode?: 'debit' | 'collection';
		/** Deprecated field: a default mention is now applied, depending on the VAT mode of the order. */
		vat_mention?: string | null;
		shipping_weight?: SellsyEstimateComputeFragment123Input;
		/** Total volume of product to ship in m3 */
		shipping_volume?: string;
		use_ecotax?: SellsyCreateModelFragment100Input;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		save_related_preferences?: SellsyEstimateCreateFragment131Input;
		rows?: Array<SellsyEstimateCreateFragment137Input> | null;
		parent?: SellsyEstimateCreateFragment207Input | null;
		/** Rate Category to apply on document (By default, the rate_category_id will be that of company) */
		rate_category_id?: number;
		settings?: SellsyEstimateCreateFragment132Input;
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'orders.createSignature': {
		/** Order ID */
		id: number;
		/** When your customers sign your documents, a verification code is sent to them to validate the signature.<br> You can choose how you want to receive this validation code. */
		auth_mode: 'sms' | 'email';
		/** List of people who will receive requests for signatures */
		related: Array<{
			/** Related type */
			type: 'company' | 'individual' | 'contact' | 'staff';
			/** Related id */
			id: number;
			/** Last name to override related */
			last_name?: string;
			/** First name to override related */
			first_name?: string;
			/** Email to override related */
			email?: string;
			/** Phone number to override related (international format) */
			phone_number?: string;
		}>;
	};
	'orders.get': {
		/** Order ID */
		id: number;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'owner'
			| 'payment_terms'
			| 'discount_incl_taxes'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'settings'
			| 'assigned_staff'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
	};
	'orders.getCustomFields': {
		/** Order id */
		id: number;
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint.<br /> value_details will add extra data for custom field of the following types:<br /> - Client/Prospect/Supplier (scope `companies.read`, `individuals.read`)<br />… */
		embed?: Array<'value_details'>;
	};
	'orders.getEsignOrder': {
		/** Order ID */
		id: number;
	};
	'orders.getFavouriteFilters': {
		/** The order field */
		order?: 'name' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'orders.getFiles': {
		/** Document id */
		documentId: number;
	};
	'orders.getPayments': {
		/** Order ID */
		id: number;
		/** The order field */
		order?: 'paid_at' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
	};
	'orders.getSmartTags': {
		/** Order id */
		id: number;
	};
	'orders.linkDiscountInclTaxes': {
		/** Order identifier */
		orderId: number;
		/** Discount including taxes identifier */
		discountId: number;
		/** Discount including taxes quantity */
		quantity: number;
		/** Discount including taxes amount */
		amount?: string;
	};
	'orders.linkPayments': {
		/** Order identifier */
		documentId: number;
		/** Payment identifier */
		paymentId: number;
		/** Amount to link from payment to document.<br> Must be greater than zero, and less than amount left to solve on payment and on document. If the document has deadlines, the payment will solve the deadlines in chronological order. */
		amount: number;
	};
	'orders.linkSmartTags': {
		/** Order id */
		id: number;
		body: SellsySellsyParameterFragment64Input;
	};
	'orders.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'owner'
			| 'payment_terms'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'settings'
			| 'assigned_staff'
			| 'payment_method_ids'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Order field */
		order?:
			| 'id'
			| 'number'
			| 'created'
			| 'date'
			| 'amount'
			| 'due_date'
			| 'order_status';
	};
	'orders.searchOrders': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'owner'
			| 'payment_terms'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'settings'
			| 'assigned_staff'
			| 'payment_method_ids'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Order field */
		order?:
			| 'id'
			| 'number'
			| 'created'
			| 'date'
			| 'amount'
			| 'due_date'
			| 'order_status';
		/** Order filters */
		filters: {
			/** Filter the order list by status */
			status?: Array<
				| 'draft'
				| 'sent'
				| 'read'
				| 'accepted'
				| 'expired'
				| 'advanced'
				| 'invoiced'
				| 'partialinvoiced'
				| 'cancelled'
			>;
			related_objects?: Array<{
				type?: 'company' | 'individual' | 'opportunity';
				id?: number;
			}>;
			/** Filter the order list by last update date */
			updated?: {
				start?: string;
				end?: string;
			};
			/** Filter the order by order state */
			order_status?: Array<
				'none' | 'wait' | 'picking' | 'sent' | 'partialsent'
			>;
			favourite_filter?: SellsyContactFiltersFragment56Input;
		};
	};
	'orders.setSharing': {
		/** Order id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'orders.unlinkDiscountInclTaxes': {
		/** Order identifier */
		orderId: number;
		/** Discount including taxes identifier */
		discountId: number;
	};
	'orders.unlinkPayments': {
		/** Order identifier */
		documentId: number;
		/** Payment identifier */
		paymentId: number;
	};
	'orders.update': {
		/** Order ID */
		id: number;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'smart_tags'
			| 'owner'
			| 'payment_terms'
			| 'discount_incl_taxes'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'settings'
			| 'assigned_staff'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Order number */
		number?: string;
		/** Date of the order */
		date?: string;
		/** Due date for signing the order */
		due_date?: string;
		/** Creation date of order */
		created?: string;
		/** Subject of the order */
		subject?: string;
		/** Currency code of the order */
		currency?: string;
		/** Global discount applied on the order */
		discount?: {
			type?: 'percent' | 'amount';
			/** Value of discount (when type is percent, must be between 0 and 100) */
			value?: string;
		};
		/** Objects linked to the order : - You must provide at least one company, individual or opportunity - For a company or an individual, only `client` type - You can provide as many opportunities as you wish, even if you already provide a company or an individual, as long as opportunities belong to… */
		related?: Array<{
			/** ID of related */
			id?: number;
			/** Type of related */
			type?: 'company' | 'individual' | 'contact' | 'opportunity';
		}>;
		/** Public link of the order */
		public_link_enabled?: boolean;
		/** Order's owner (staff id) */
		owner_id?: number;
		/** Service dates on the document if enabled */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Staff in charge of the document */
		assigned_staff_id?: number;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. */
		issuer_address_id?: number;
		/** Notes of the order */
		note?: string;
		/** Date of the shipping */
		shipping_date?: string | null;
		/** Company or individual reference displayed on the document. If not provided, the reference of the linked company or individual is used. */
		company_reference?: string | null;
		/** Company or individual name displayed on the document. If not provided, a new document takes the name of the related company or individual, and an update keeps the name already on the document unless the related company or individual changes. */
		company_name?: string;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** Bank account ID */
		bank_account_id?: number | null;
		/** payments methods allowed on the order */
		payment_method_ids?: Array<number> | null;
		/** Deprecated field: eco tax use now product tax_id <br/> Eco tax ID */
		eco_tax_id?: number | null;
		/** Check label ID */
		check_label_id?: number | null;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** VAT Mode */
		vat_mode?: 'debit' | 'collection';
		/** Deprecated field: a default mention is now applied, depending on the VAT mode of the order. */
		vat_mention?: string | null;
		shipping_weight?: SellsyEstimateComputeFragment123Input;
		/** Total volume of product to ship in m3 */
		shipping_volume?: string;
		use_ecotax?: SellsyCreateModelFragment100Input;
		decimal_number?: SellsyCreateModelFragment101Input;
		number_format?: SellsyCreateModelFragment102Input;
		save_related_preferences?: SellsyEstimateCreateFragment131Input;
		rows?: Array<SellsyEstimateUpdateFragment233Input> | null;
		settings?: SellsyEstimateCreateFragment132Input;
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'orders.updateCustomFields': {
		/** Order id */
		id: number;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		body: SellsySellsyParameterFragment63Input;
	};
	'paymentTerms.list': {
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** The order field */
		order?: 'id' | 'rank';
		/** Additional object included in the result */
		embed?: Array<'translations'>;
	};
	'payments.create': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Optional objects added through the embed parameter */
		embed?: Array<'acl' | 'company' | 'individual'>;
		/** The order field */
		order?: 'id' | 'paid_date';
		/** Payments filters */
		filters: {
			/** Filter payments by status */
			status?: Array<
				'pending' | 'confirmed' | 'rejected' | 'failed' | 'refund'
			>;
			related_objects?: Array<{
				type?: 'company' | 'individual';
				id?: number;
			}>;
		};
	};
	'payments.delete': {
		/** Payment identifier */
		id: number;
		/** Optional objects added through the embed parameter */
		embed?: Array<'acl' | 'company' | 'individual'>;
	};
	'payments.get': {
		/** Payment identifier */
		id: number;
		/** Optional objects added through the embed parameter */
		embed?: Array<'acl' | 'company' | 'individual'>;
	};
	'payments.getMethods': {
		/** Payment method id */
		id: number;
		/** Additional object included in the result */
		embed?: Array<'translations'>;
	};
	'payments.getPaymentMethods': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** The order field */
		order?: 'id' | 'rank';
		/** Additional object included in the result */
		embed?: Array<'translations'>;
	};
	'payments.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Optional objects added through the embed parameter */
		embed?: Array<'acl' | 'company' | 'individual'>;
		/** The order field */
		order?: 'id' | 'paid_date';
	};
	'payments.searchMethods': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** The order field */
		order?: 'id' | 'rank';
		/** Additional object included in the result */
		embed?: Array<'translations'>;
		filters?: {
			/** Filter by active status */
			is_active?: boolean;
		};
	};
	'phoneCalls.create': {
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related: by object… */
		embed?: Array<
			'company' | 'individual' | 'contact' | 'related' | 'owner' | 'acl'
		>;
		/** Owner of the phone call (Staff id expected) */
		owner_id: number;
		/** Phone call topic */
		topic?: number;
		/** Phone call result */
		result:
			| 'noanswer'
			| 'busy'
			| 'wrongnumber'
			| 'msgdirect'
			| 'msgvocal'
			| 'connected'
			| 'transfer'
			| 'interrupt'
			| 'scheduled'
			| 'unknown';
		/** Incoming call or Outgoing call */
		source: 'incoming' | 'outcoming';
		/** Description of the phone call */
		description?: string | null;
		/** Total duration of call (in seconds) *Note:* for phone calls with the "scheduled" result, this value is forcibly set to zero. */
		duration?: number;
		/** Date and hour of phone call */
		date: string;
		/** List objects related to the phone call (limit to 1 of each type) */
		related: Array<{
			id?: number;
			type?: 'opportunity' | 'company' | 'individual' | 'contact';
		}>;
		/** Priority level of the phone call */
		priority?: number;
		/** Phonecall reminders. Reminders will be discarded if the result is not "scheduled" */
		reminders?: Array<{
			/** Medium through which the reminder will be sent */
			medium: 'email';
			/** Delay before sending the reminder, relative to the phonecall time */
			delay:
				| 'instant'
				| '5min'
				| '15min'
				| '30min'
				| '1hour'
				| '1day'
				| '1week'
				| '1month';
		}>;
	};
	'phoneCalls.delete': {
		/** Numerical identifier of phone call */
		id: number;
	};
	'phoneCalls.get': {
		/** Numerical identifier of phone call */
		id: number;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related: by object… */
		embed?: Array<
			'company' | 'individual' | 'contact' | 'related' | 'owner' | 'acl'
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'phoneCalls.list': {
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related: by object… */
		embed?: Array<
			'company' | 'individual' | 'contact' | 'related' | 'owner' | 'acl'
		>;
	};
	'phoneCalls.searchPhoneCalls': {
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related: by object… */
		embed?: Array<
			'company' | 'individual' | 'contact' | 'related' | 'owner' | 'acl'
		>;
		/** Phone calls filters */
		filters: {
			/** Filter the phone calls list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the phone calls list by owners */
			owners?: Array<number>;
			/** Filter the phone calls list by related objects */
			related_objects?: Array<{
				type?: string;
				id?: number;
			}>;
			/** Filter the phone calls list by companies */
			companies?: Array<number>;
			/** Filter the phone calls list by individuals */
			individuals?: Array<number>;
			/** Filter the phone calls list by contacts */
			contacts?: Array<number>;
			/** Filter the phone calls list by topic */
			topic?: number;
			/** Filter the phone calls list by result */
			result?:
				| 'noanswer'
				| 'busy'
				| 'wrongnumber'
				| 'msgdirect'
				| 'msgvocal'
				| 'connected'
				| 'transfer'
				| 'interrupt'
				| 'scheduled'
				| 'unknown';
			/** Filter the phone calls list by source */
			source?: 'incoming' | 'outcoming';
			/** Filter the phone calls in which the due date is in that time frame */
			due_date?: {
				start?: string;
				end?: string;
			};
			priority?: {
				/** Inclusive minimum priority level of phone calls */
				min?: number;
				/** Inclusive maximum priority level of phone calls */
				max?: number;
			};
		};
	};
	'phoneCalls.update': {
		/** Numerical identifier of phone call */
		id: number;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner: `staffs.read`<br /> - contact: `contacts.read`<br /> - related: by object… */
		embed?: Array<
			'company' | 'individual' | 'contact' | 'related' | 'owner' | 'acl'
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Owner of the phone call (Staff id expected) */
		owner_id?: number;
		/** Phone call topic */
		topic?: number;
		/** Phone call result */
		result?:
			| 'noanswer'
			| 'busy'
			| 'wrongnumber'
			| 'msgdirect'
			| 'msgvocal'
			| 'connected'
			| 'transfer'
			| 'interrupt'
			| 'scheduled'
			| 'unknown';
		/** Incoming call or Outgoing call */
		source?: 'incoming' | 'outcoming';
		/** Description of the phone call */
		description?: string | null;
		/** Total duration of call (in seconds) *Note:* for phone calls with the "scheduled" result, this value is forcibly set to zero. */
		duration?: number;
		/** Date and hour of phone call */
		date?: string;
		/** List objects related to the phone call (limit to 1 of each type) */
		related?: Array<{
			id?: number;
			type?: 'opportunity' | 'company' | 'individual' | 'contact';
		}>;
		/** Priority level of the phone call */
		priority?: number;
		/** Phonecall reminders. Reminders will be discarded if the result is not "scheduled" */
		reminders?: Array<{
			/** Medium through which the reminder will be sent */
			medium: 'email';
			/** Delay before sending the reminder, relative to the phonecall time */
			delay:
				| 'instant'
				| '5min'
				| '15min'
				| '30min'
				| '1hour'
				| '1day'
				| '1week'
				| '1month';
		}>;
	};
	'profiles.list': {
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** The order field */
		order?: 'name' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
	};
	'proformaInvoices.getCustomFields': {
		/** Proforma Invoice id */
		id: number;
		/** The order field */
		order?: 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint.<br /> value_details will add extra data for custom field of the following types:<br /> - Client/Prospect/Supplier (scope `companies.read`, `individuals.read`)<br />… */
		embed?: Array<'value_details'>;
	};
	'proformaInvoices.setSharing': {
		/** Proforma Invoice id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'progressInvoices.compute': {
		/** Parent document to which the progress invoice will be linked */
		parent:
			| {
					/** Estimate must be in the statuses: draft, sent, read, accepted, refused, expired, partialinvoiced */
					type: 'estimate';
					/** Parent object id */
					id: number;
			  }
			| {
					/** Order must be in the statuses: draft, sent, read, accepted, refused, expired, partialinvoiced */
					type: 'order';
					/** Parent object id */
					id: number;
			  };
		/** Progress invoice id */
		id?: number | null;
		/** Rows of the progress invoice. There must be at least one progress row. */
		rows: Array<
			| SellsyInvoiceOneFragment97Input
			| SellsyProgressInvoiceCreateFragment227Input
			| SellsyProgressInvoiceCreateFragment228Input
			| SellsyProgressInvoiceCreateFragment229Input
			| SellsyInvoiceOneFragment95Input
			| ({
					/** ID of the progress invoice row */
					id: number;
					/** Progress percentage, rounded to 2 decimal places */
					progress_percentage?: string;
					/** Accounting code id of row */
					accounting_code_id?: number;
					/** Row reference */
					reference?: string;
					/** Row description */
					description?: string | null;
					/** Analytic */
					analytic_code?: string | null;
			  } & {
					/** Purchase amount */
					purchase_amount?: string;
					/** Bar code ID for progress-catalog row */
					sku_id?: number | null;
			  })
			| (SellsyProgressInvoiceComputeFragment230Input & {
					/** Purchase amount */
					purchase_amount?: string;
			  })
			| SellsyProgressInvoiceComputeFragment230Input
			| {
					/** Row Identifier */
					id: number;
			  }
		>;
	};
	'progressInvoices.create': {
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'payment_terms'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'automatic_dunning'
			| 'smart_tags'
			| 'discount_incl_taxes'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'settings'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		/** Parent document to which the progress invoice will be linked */
		parent:
			| {
					/** Estimate must be in the statuses: draft, sent, read, accepted, refused, expired, partialinvoiced */
					type: 'estimate';
					/** Parent object id */
					id: number;
			  }
			| {
					/** Order must be in the statuses: draft, sent, read, accepted, refused, expired, partialinvoiced */
					type: 'order';
					/** Parent object id */
					id: number;
			  };
		/** Rows of the progress invoice. There must be at least one progress row. */
		rows: Array<
			| ({
					/** Progress percentage, rounded to 2 decimal places */
					progress_percentage: string;
					/** Parent row identifier */
					parent_row_id: number;
					/** Accounting code id of row */
					accounting_code_id?: number;
					/** Row reference */
					reference?: string;
					/** Row description */
					description?: string | null;
					/** Analytic */
					analytic_code?: string | null;
			  } & {
					type?: 'progress-catalog';
					/** Purchase amount */
					purchase_amount?: string;
					/** Bar code ID for progress-catalog row */
					sku_id?: number | null;
			  })
			| (SellsyProgressInvoiceCreateFragment226Input & {
					type?: 'progress-single';
					/** Purchase amount */
					purchase_amount?: string;
			  })
			| (SellsyProgressInvoiceCreateFragment226Input & {
					type?: 'progress-shipping' | 'progress-packaging';
			  })
			| SellsyInvoiceOneFragment95Input
			| SellsyInvoiceOneFragment96Input
			| SellsyInvoiceOneFragment97Input
			| SellsyInvoiceOneFragment98Input
			| SellsyInvoiceOneFragment99Input
		>;
		/** Date of the invoice */
		date?: string;
		/** Validation options for the progress invoice. When the account is set up for e-invoicing, the client must carry a complete billing address (street, postal code, city and country). A company must additionally have a valid SIREN and SIRET in France, or a valid EU VAT number elsewhere in the EU.… */
		validate?: {
			/** If true the invoice will be validated with definitive number and will not be editable. */
			status: boolean;
			/** E-invoicing flow applied when validating the invoice. Optional — when omitted, the recommended flow will be used. When provided, the value is checked against the recommended flow: - if the invoice is out of the e-invoicing scope, a validation error is returned; - if the detected flow is forced… */
			flow?: 'einvoicing' | 'ereporting';
		};
		/** Subject of the invoice */
		subject?: string;
		/** Currency code of the invoice */
		currency?: string;
		/** Objects linked to the invoice : - Contact is the contact of company linked to the invoice. There may be no or one contact. If contact is not provided, the default contact will be applied. If contact ID is null, no contact will be linked. */
		related?: Array<{
			/** ID of the related contact */
			id: number | null;
			/** Type of related object */
			type: 'contact';
		}>;
		/** Company or individual name displayed on the invoice. If not provided, use company_name of the parent document. */
		company_name?: string;
		/** Company or individual reference displayed on the invoice. If not provided, use company_reference of the parent document. */
		company_reference?: string;
		/** Order reference displayed on the invoice */
		order_reference?: string;
		/** Public link of the invoice */
		public_link_enabled?: boolean;
		/** Invoice's owner (staff id) */
		owner_id?: number;
		/** Invoice's assigned staff (staff id) */
		assigned_staff_id?: number;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. When the account is set up for e-invoicing, the resolved issuer address must be complete (street, postal code, city and country) — otherwise the document is rejected. */
		issuer_address_id?: number;
		/** Notes of the invoice */
		note?: string;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** Progress invoice mode. If global mode is chosen, progress percent should be the same for each row. */
		progress_invoice_mode?: 'global' | 'per-line';
		/** Bank account id */
		bank_account_id?: number | null;
		/** payments methods allowed on the invoice */
		payment_method_ids?: Array<number> | null;
		/** Check label ID */
		check_label_id?: number | null;
		/** VAT Mode */
		vat_mode?: 'debit' | 'collection';
		/** Deprecated field: a default mention is now applied, depending on the VAT mode of the invoice. */
		vat_mention?: string | null;
		payment_terms?: SellsyEstimateCreateFragment125Input;
		/** Document settings detail */
		settings?: {
			/** Payment modules options */
			payments?: {
				payment_modules: Array<
					'stripe' | 'atos' | 'paypal' | 'adyen' | 'stancer'
				>;
				direct_debit_module: 'stripe' | 'gocardless' | null;
			} | null;
			/** PDF generation option. When the electronic invoicing reform applies, the following fields are forced to `true` and any provided value will be ignored: `show_vat_number`, `show_siren`, `show_quantity_column`, `show_unit_cost_column`, `show_amount_column`, `show_taxes_column`,… */
			pdf_display?: {
				/** Deprecated field: vat mention is now always shown on PDF */
				show_vat_mention?: boolean;
				/** Show bank account information */
				show_bank_account?: boolean;
				/** Show check label information */
				show_check_label?: boolean;
				/** Show contact name */
				show_contact_name?: boolean;
				/** Show siret */
				show_siret?: boolean;
				/** Show siren */
				show_siren?: boolean;
				/** Show vat number */
				show_vat_number?: boolean;
				/** Show company reference */
				show_company_reference?: boolean;
				/** Show payment methods */
				show_payment_methods?: boolean;
				/** Show payment terms */
				show_payment_terms?: boolean;
				/** Show payment deadlines */
				show_payment_deadlines?: boolean;
				/** Show company phone number */
				show_company_phone_number?: boolean;
				/** Show delivery address */
				show_delivery_address?: boolean;
				/** Show barcode values */
				show_barcode_values?: boolean;
				/** Show barcode image */
				show_barcode_images?: boolean;
				/** Show reference column */
				show_reference_column?: boolean;
				/** Show quantity column */
				show_quantity_column?: boolean;
				/** Show image column */
				show_image_column?: boolean;
				/** Show unit cost column */
				show_unit_cost_column?: boolean;
				/** Show amount column */
				show_amount_column?: boolean;
				/** Show taxes column */
				show_taxes_column?: boolean;
				/** Show discount column */
				show_discount_column?: boolean;
				/** Show legal text dedicated to European VAT */
				show_vat_law_text?: boolean;
				/** Show legal text on late payment interests */
				show_late_penalty_warning_text?: boolean;
				/** Show the early payment discount mention */
				show_early_payment_discount_mention?: boolean;
				/** Show sale type column on documents */
				show_sale_type?: boolean;
				/** Show progress invoice summary */
				show_progress_invoice_summary?: boolean;
				/** Show terms and conditions text page */
				show_terms_and_conditions_text?: boolean;
			};
			shipping?: {
				/** Number of parcels */
				parcel_count: number | null;
				/** Tracking URL */
				tracking_url: string | null;
				/** Tracking number */
				tracking_number: string | null;
			};
			/** Assigned staff label displayed on document. */
			assigned_staff_label_id?: number | null;
		};
		/** Date of the shipping */
		shipping_date?: string | null;
		/** Total volume of product to ship */
		shipping_volume?: string;
		shipping_weight?: SellsyEstimateComputeFragment123Input;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** E-invoicing routing address identifier for this document */
		einvoicing_electronic_address?: string | null;
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'progressInvoices.setSharing': {
		/** Progress Invoice id */
		id: number;
		/** Staff IDs to share with. Replaces current staff shares; an empty array removes them all. Omit to leave them unchanged. */
		staff_ids?: Array<number>;
		/** Group IDs to share with. Replaces current group shares; an empty array removes them all. Omit to leave them unchanged. */
		group_ids?: Array<number>;
	};
	'progressInvoices.update': {
		/** Progress Invoice id */
		id: number;
		/** Additional object included in the result */
		embed?: Array<
			| 'share'
			| 'acl'
			| 'payment_terms'
			| 'owner'
			| 'related'
			| 'contact'
			| 'individual'
			| 'company'
			| 'opportunities'
			| 'fiscal_year'
			| 'currency'
			| 'automatic_dunning'
			| 'smart_tags'
			| 'discount_incl_taxes'
			| 'deposits'
			| 'invoicing_address'
			| 'delivery_address'
			| 'issuer_address'
			| 'payment_method_ids'
			| 'settings'
			| 'file'
			| 'rate_category'
			| 'proposals'
			| 'proposals_ids'
			| SellsySellsyParameterFragment60Input
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Flag to trigger validation only (set to true to validate payload without persisting data) */
		verify?: boolean;
		rows?: Array<
			| SellsyProgressInvoiceCreateFragment227Input
			| SellsyProgressInvoiceCreateFragment228Input
			| SellsyProgressInvoiceCreateFragment229Input
			| SellsyInvoiceOneFragment95Input
			| SellsyInvoiceOneFragment96Input
			| SellsyInvoiceOneFragment97Input
			| SellsyInvoiceOneFragment98Input
			| SellsyInvoiceOneFragment99Input
			| SellsyProgressInvoiceComputeFragment283Input
			| SellsyProgressInvoiceComputeFragment284Input
			| SellsyProgressInvoiceComputeFragment285Input
			| SellsyDepositInvoiceUpdateFragment126Input
			| SellsyDepositInvoiceUpdateFragment127Input
			| SellsyProgressInvoiceComputeFragment128Input
			| {
					/** Row Identifier */
					id: number;
			  }
		>;
		/** Date of the invoice */
		date?: string;
		validate?: SellsyProgressInvoiceCreateFragment286Input;
		/** Subject of the invoice */
		subject?: string;
		/** Currency code of the invoice */
		currency?: string;
		/** Objects linked to the invoice : - Contact is the contact of company linked to the invoice. There may be no or one contact. If contact is not provided, the default contact will be applied. If contact ID is null, the contact will be removed. */
		related?: Array<{
			/** ID of the related contact */
			id: number | null;
			/** Type of related object */
			type: 'contact';
		}>;
		/** Company or individual name displayed on the invoice. If not provided, the name already on the invoice is kept, unless the related company or individual changes. */
		company_name?: string;
		/** Company or individual reference displayed on the invoice. If not provided, use company_reference of the parent document. */
		company_reference?: string;
		/** Order reference displayed on the invoice */
		order_reference?: string;
		/** Public link of the invoice */
		public_link_enabled?: boolean;
		/** Invoice's owner (staff id) */
		owner_id?: number;
		/** Invoice's assigned staff (staff id) */
		assigned_staff_id?: number;
		/** Invoicing address, by default take invoicing address of company/individual. */
		invoicing_address_id?: number;
		/** Shipping address, by default take shipping address of company/individual. */
		delivery_address_id?: number;
		/** Issuer address, by default take main account address. */
		issuer_address_id?: number;
		/** Notes of the invoice */
		note?: string;
		/** Document layout ID */
		layout_id?: number;
		/** Language in which the dynamic elements of the document will be displayed (Descriptions and product names, payment methods, payment terms, etc.). Send null to use the default language. */
		lang_id?: number | null;
		/** payments methods allowed on the invoice */
		payment_method_ids?: Array<number> | null;
		/** Check label ID */
		check_label_id?: number | null;
		/** Bank account ID */
		bank_account_id?: number | null;
		/** VAT Mode */
		vat_mode?: 'debit' | 'collection';
		/** Deprecated field: a default mention is now applied, depending on the VAT mode of the invoice. */
		vat_mention?: string | null;
		/** Date of the shipping */
		shipping_date?: string | null;
		/** Total volume of product to ship */
		shipping_volume?: string;
		shipping_weight?: SellsyEstimateComputeFragment123Input;
		payment_terms?: SellsyEstimateCreateFragment125Input;
		settings?: SellsyProgressInvoiceCreateFragment287Input;
		/** Analytic code of document */
		analytic_code?: string | null;
		/** Sale type of the document: product (goods), service, or mixed. If not provided, it is automatically detected from the document rows. */
		sale_type?: 'product' | 'service' | 'mixed';
		/** E-invoicing routing address identifier for this document */
		einvoicing_electronic_address?: string | null;
		custom_fields?: SellsyCreateModelFragment103Input;
	};
	'proposals.cancelEsignProposalDocument': {
		/** Proposal document ID */
		id: number;
	};
	'proposals.createSignatureDocuments': {
		/** Proposal document ID */
		id: number;
		/** When your customers sign your documents, a verification code is sent to them to validate the signature.<br> You can choose how you want to receive this validation code. */
		auth_mode: 'sms' | 'email';
		/** List of people who will receive requests for signatures */
		related: Array<{
			/** Related type */
			type: 'company' | 'individual' | 'contact' | 'staff';
			/** Related id */
			id: number;
			/** Last name to override related */
			last_name?: string;
			/** First name to override related */
			first_name?: string;
			/** Email to override related */
			email?: string;
			/** Phone number to override related (international format) */
			phone_number?: string;
		}>;
	};
	'proposals.generateModelsGenerateDocument': {
		/** Proposal document id */
		id: number;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Proposal document number <br/> If null, the document number will be generated automatically */
		number?: string | null;
		/** If the template defines a required `related` type (for example, `company`, `ticket`, etc.), this `related` type is required and cannot be changed when the document is created.<br> Conversely, if the template does not define a `required` type (i.e. the type is not imposed in the template's… */
		related?: Array<{
			/** Id of object */
			id?: number;
			/** Type of object */
			type?:
				| 'company'
				| 'individual'
				| 'opportunity'
				| 'document'
				| 'item'
				| 'rental'
				| 'ticket';
		}>;
	};
	'proposals.getDocuments': {
		/** Proposal document id */
		id: number;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<'file'>;
	};
	'proposals.getEsignProposalDocument': {
		/** Proposal document ID */
		id: number;
	};
	'proposals.getModels': {
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'proposals.getProposalModel': {
		/** Proposal model id */
		id: number;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'proposals.searchModels': {
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Proposal model filters */
		filters: {
			/** Filter the proposal model list by name */
			name?: string;
			/** Filter the proposal model list by type (only for related object) */
			type?: Array<'opportunity' | 'document' | 'item' | 'ticket' | null>;
			/** Filter the proposal model list by archived status */
			is_archived?: boolean;
		};
	};
	'quotas.get': Record<string, never>;
	'rateCategories.create': {
		/** Additional object included in the result. */
		embed?: Array<'currency'>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Label of rate category */
		label: string;
		/** Are taxes included */
		includes_taxes?: boolean;
		/** Currency */
		currency?: string | null;
		/** Id of tax */
		tax_id?: number | null;
		/** Id of accounting code */
		accounting_code_id?: number | null;
		/** Id of discount accounting code */
		discount_accounting_code_id?: number | null;
		/** Default layouts */
		default_layouts?: {
			/** Estimates layout id */
			estimates?: number | null;
			/** Invoices layout id */
			invoices?: number | null;
			/** Credit notes layout id */
			credit_notes?: number | null;
			/** Models layout id */
			models?: number | null;
			/** Deliveries layout id */
			deliveries?: number | null;
			/** Orders layout id */
			orders?: number | null;
			/** Proformas layout id */
			proformas?: number | null;
		};
		/** Price rule */
		price?:
			| {
					/** Set an amount per product */
					type: 'value';
			  }
			| {
					/** Apply a percentage to the reference price of the product */
					type: 'percent';
					/** Price value */
					value: string;
			  };
	};
	'rateCategories.delete': {
		/** Rate category id */
		id: number;
	};
	'rateCategories.get': {
		/** Rate category id */
		id: number;
		/** Additional object included in the result. */
		embed?: Array<'currency'>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'rateCategories.list': {
		/** The order field */
		order?: 'id';
		/** Additional object included in the result. */
		embed?: Array<'currency'>;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'rateCategories.update': {
		/** Rate category id */
		id: number;
		/** Additional object included in the result. */
		embed?: Array<'currency'>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Label of rate category */
		label?: string;
		/** Are taxes included */
		includes_taxes?: boolean;
		/** Currency */
		currency?: string | null;
		/** Id of tax */
		tax_id?: number | null;
		/** Id of accounting code */
		accounting_code_id?: number | null;
		/** Id of discount accounting code */
		discount_accounting_code_id?: number | null;
		default_layouts?: SellsySellsyParameterFragment77Input;
		/** Price rule */
		price?:
			| SellsySellsyParameterFragment78Input
			| SellsySellsyParameterFragment79Input;
	};
	'scopes.getTree': Record<string, never>;
	'scopes.list': Record<string, never>;
	'search.list': {
		/** The search field */
		q: string;
		/** Filter search by object type or subtype. - `ex with types: type[]=contact&type[]=company` - `ex with subtypes: type[]=company.client&type[]=item.product` - `ex with both: type[]=company&type[]=item.product` */
		type?: Array<
			| 'company'
			| 'company.client'
			| 'company.prospect'
			| 'company.supplier'
			| 'individual'
			| 'individual.client'
			| 'individual.prospect'
			| 'individual.supplier'
			| 'contact'
			| 'opportunity'
			| 'purchase'
			| 'purchase.purInvoice'
			| 'purchase.purDelivery'
			| 'purchase.purOrder'
			| 'purchase.purCreditNote'
			| 'item'
			| 'item.product'
			| 'item.packaging'
			| 'item.shipping'
			| 'item.service'
			| 'declination'
			| 'declination.product'
			| 'declination.declination'
			| 'document'
			| 'document.estimate'
			| 'document.invoice'
			| 'document.delivery'
			| 'document.order'
			| 'document.proforma'
			| 'document.creditnote'
			| 'document.model'
			| 'staff'
			| 'ticket'
			| 'redactor'
			| 'redactor.document'
			| 'redactor.template'
		>;
		/** The pagination limit. On a default search (without the `type` parameter), the limit parameter is not used because the limit is automatically calculated in relation to the relevance of the search results. */
		limit?: number;
		/** Filter the search list by archived */
		archived?: boolean;
	};
	'settings.getAccountingCharts': Record<string, never>;
	'settings.getEmail': Record<string, never>;
	'settings.getEmailTags': Record<string, never>;
	'settings.getSubscription': Record<string, never>;
	'settings.putAccountingCharts': {
		/** Accounting codes length */
		accounting_code_length?: number;
		/** Accounting code for deposits */
		deposit_accounting_code: string;
		/** Discount */
		discount: {
			/** True if discount enabled */
			enabled: boolean;
			/** Sell discount code id */
			sell_discount_code_id: number;
			/** Purchase discount code id */
			purchase_discount_code_id: number;
		};
		/** Default codes */
		default_codes: {
			/** Thirds accounting code id */
			thirds: number;
			/** Staffs accounting code id */
			staffs: number;
			/** Suppliers accounting code id */
			suppliers: number;
			/** Banks accounting code id */
			banks: number;
			/** Pay mediums accounting code id */
			pay_mediums: number;
			/** Products sales accounting code id */
			products_sales: number;
			/** Services sales accounting code id */
			services_sales: number;
			/** Products purchases accounting code id */
			products_purchases: number;
			/** Services purchases accounting code id */
			services_purchases: number;
			/** Commissions accounting code id */
			commissions: number;
			/** Debit vat */
			debit_vat?: {
				/** Collected vat accounting code id */
				collected_vat: number;
				/** Deductible vat accounting code id */
				deductible_vat: number;
			};
			/** Collection vat */
			collection_vat?: {
				/** Collected vat accounting code id */
				collected_vat: number | null;
				/** Deductible vat accounting code id */
				deductible_vat: number | null;
			};
		};
	};
	'settings.putEmail': {
		signature?:
			| {
					/** Email signature mode */
					mode: 'auto';
			  }
			| {
					/** Email signature mode */
					mode: 'manual';
					/** HTML manual signature content (required when mode is manual) */
					html_content: string | null;
			  };
		/** Restricts email visibility in the activity log to the sender and CC/BCC collaborators only */
		private_mode?: boolean;
		/** Add the sender to the email as a recipient by default */
		add_sender_to_email?: boolean;
		/** Automatically attach the document to the email */
		automatically_attach_document?: boolean;
		/** List of email addresses to automatically add as CC recipients */
		cc_emails?: Array<string>;
	};
	'smartTags.delete': {
		/** Smart tags ID */
		id: number;
	};
	'smartTags.list': {
		/** Linked type of smart tags searched */
		linkedtype: 'company' | 'contact' | 'individual';
		/** Word for the research of autocomplete */
		q: string;
	};
	'staffs.create': {
		/** Staff last name */
		lastname: string;
		/** Staff first name */
		firstname: string;
		/** Staff email address */
		email: string;
		/** Staff phone number */
		phone_number?: string | null;
		/** Staff mobile number */
		mobile_number?: string | null;
		/** Staff fax number */
		fax_number?: string | null;
		/** Civility of staff */
		civility: 'mr' | 'mrs' | 'ms' | null;
		/** Staff position */
		position?: string | null;
		/** Staff privilège profile */
		profile: number;
		/** Staff team position */
		team: number | null;
		/** Staff job */
		job: number | null;
		/** Staff time zone */
		timezone: string;
		/** Staff language */
		language: string;
		/** Staff onboarding on first connection */
		first_connection_onboarding: boolean;
		licenses?: Array<{
			/** License identifier */
			id?: string;
		}>;
	};
	'staffs.deleteLicenses': {
		/** ID of staff */
		id: number;
	};
	'staffs.get': {
		/** Numerical identifier of the Staff. The logged-in Staff can also be retrieved by using the "/me" alias */
		id: string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> If current user visibility on staffs is restricted, embed will not be available.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - licenses: `accounts.read`<br /> - profile: `staffs.read`<br />… */
		embed?: Array<
			| 'preferences'
			| 'acl'
			| 'licenses'
			| 'preferences_calendar'
			| 'intercom_hash'
			| 'profile'
			| 'account'
			| 'user'
			| 'subscriptions'
			| 'features'
		>;
	};
	'staffs.list': {
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> If current user visibility on staffs is restricted, embed will not be available.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - licenses: `accounts.read` */
		embed?: Array<'preferences' | 'acl' | 'licenses' | 'preferences_calendar'>;
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Field on which to sort the data */
		order?: 'id' | 'name';
	};
	'staffs.putLicenses': {
		/** ID of staff */
		id: number;
		body: SellsyLicenseEditInput;
	};
	'staffs.searchStaffs': {
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> If current user visibility on staffs is restricted, embed will not be available.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - licenses: `accounts.read` */
		embed?: Array<'preferences' | 'acl' | 'licenses' | 'preferences_calendar'>;
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Field on which to sort the data */
		order?: 'id' | 'name';
		filters?: {
			/** Filters on the status of staffs */
			status?: Array<'ok' | 'blocked'>;
		};
	};
	'staffs.update': {
		/** Numerical identifier of the Staff. The logged-in Staff can also be retrieved by using the "/me" alias */
		id: string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> If current user visibility on staffs is restricted, embed will not be available.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - licenses: `accounts.read` */
		embed?: Array<'preferences' | 'acl' | 'licenses' | 'preferences_calendar'>;
		/** Staff last name */
		lastname?: string;
		/** Staff first name */
		firstname?: string;
		/** Staff email address. <br>If 2FA is enabled on the account, the `totp_code` field is required to update this field. */
		email?: string;
		/** Staff phone number */
		phone_number?: string | null;
		/** Staff mobile number */
		mobile_number?: string | null;
		/** Staff fax number */
		fax_number?: string | null;
		/** Civility of staff */
		civility?: 'mr' | 'mrs' | 'ms' | null;
		/** Staff position */
		position?: string | null;
		/** Staff privilège profile */
		profile?: number;
		/** Staff team position */
		team?: number | null;
		/** Staff job */
		job?: number | null;
		/** Staff time zone */
		timezone?: string;
		/** Staff language */
		language?: string;
		licenses?: Array<{
			/** License identifier */
			id?: string;
		}>;
		/** Status of the staff access <br>If your account contains licenses, those already attached to this collaborator will remain so, you will have to specify the "licenses" property to free the licenses */
		is_active?: boolean;
		/** Proof of the second factor of the connected user, required when updating the email address if 2FA is enabled on the account. <br>A 6-digit code from the authenticator app, or a serialized passkey assertion when `totp_provider` is `webauthn`. */
		totp_code?: string;
		/** Names what `totp_code` carries. <br>Omitted, a 6-digit code from the authenticator app (`google`) is assumed. */
		totp_provider?: 'google' | 'webauthn';
	};
	'subscriptions.create': {
		/** Document to use as a template for subscription payment installments */
		model: {
			/** Template type */
			type: 'model';
			/** Template id */
			id: number;
		};
		/** Objects linked to the subscription : - A required company or individual, only "client" type. - An optional contact can be added, it must be linked to the provided company. */
		related: Array<{
			/** ID of related */
			id: number;
			/** Type of related */
			type: 'company' | 'individual' | 'contact';
		}>;
		/** Email sending configuration */
		sending: {
			/** Once the invoice has been generated, from subscription deadline, if sending mode is automatic, email will be sent to all recipients, otherwise, if it's manual, email should be send manually */
			mode: 'automatic' | 'manual';
			/** Email recipients */
			recipients?: Array<
				| {
						/** Id of recipient */
						id?: number;
						/** Type of recipient */
						type?: 'company' | 'individual' | 'contact' | 'staff';
				  }
				| {
						/** Email of recipient */
						email?: string;
				  }
			>;
			/** Id of email template. If not specified, the default email layout will be used */
			email_template?: number | null;
		};
		/** Source of payment preferences */
		preferences_source: 'model' | 'related';
		/** Conditions to generate subscription deadline */
		conditions: {
			/** Date to start subscription, must be today or later */
			start_date: string;
			/** Interval for subscription deadlines */
			interval:
				| SellsySubscriptionOneFragment256Input
				| SellsySubscriptionOneFragment257Input
				| SellsySubscriptionOneFragment258Input;
		};
		/** Subscription payment installments to be generated */
		payment_installments: Array<{
			/** Date of the payment installments. */
			date: string;
			/** By default, the general preference "sending.mode" is applied to each payment installments, but it is possible to override the sending mode on each */
			sending_mode?: 'automatic' | 'manual';
		}>;
		/** Id of billing address */
		billing_address?: number | null;
		/** Id of shipping address */
		shipping_address?: number | null;
		/** Order reference */
		order_reference?: string | null;
		/** Update prices according to the products or services in the catalog */
		has_updated_catalog_prices?: boolean;
		/** Take into account catalog promotions */
		has_catalog_promotions?: boolean;
		/** Display the next recurrence date on the invoice */
		has_display_of_next_deadline?: boolean;
		/** Display service dates on the invoice */
		has_service_dates?: boolean;
		/** Service dates on the invoice <br/><br/> - Prerequisite: `has_service_dates` should be true <br/> */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Enable stock impact on new invoices generated by subscription <br/><br/> - Prerequisite: The Stock module must be enabled and configured on your account to use this option */
		has_impact_on_stock?: boolean;
		/** Specify the warehouse stock to be impacted once the invoice is generated <br/><br/> - Prerequisite: `has_impact_on_stock` should be true <br/> - Prerequisite: The Stock module must be enabled and configured on your account to use this option <br/><br/>If specified to null, the default warehouse… */
		warehouse_id?: number | null;
		/** Enable automatic payment by direct debit on new invoices generated by subscription <br/><br/> - Prerequisite: The Gocardless or Stripe module _(according to the one enabled on the document model used)_ must be enabled and configured on your account to use this option */
		payment_settings?: {
			/** Activate direct debit */
			direct_debit?: boolean;
			/** Required if the direct debit module on document model is GoCardless */
			mandate?: number | null;
			/** Payment installment invoice */
			payment_installment_invoice?:
				| 'invoice_due_date'
				| 'invoice_generation_date';
		} | null;
		/** E-invoicing flow manually forced on the invoices generated by the subscription. Optional — when omitted or null, the recommended flow is resolved when each invoice is generated. */
		einvoicing_flow?: 'einvoicing' | 'ereporting' | null;
		/** E-invoicing routing address the invoices generated by the subscription are sent to. Optional — applied when the selected flow is e-invoicing. */
		einvoicing_electronic_address?: string | null;
	};
	'subscriptions.delete': {
		/** Subscription identifier */
		id: number;
	};
	'subscriptions.deletePaymentInstallments': {
		/** Payment installment identifier */
		paymentInstallmentId: number;
	};
	'subscriptions.get': {
		/** Subscription identifier */
		id: number;
		/** Example : `embed[]=payment_installments` <br /> Additional object included in the result.<br /><br /> The payment_installments embed is limited to the 500 first results sorted by date. */
		embed?: Array<'payment_installments'>;
	};
	'subscriptions.getPaymentInstallments': {
		/** The order field */
		order?: string;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'subscriptions.list': Record<string, never>;
	'subscriptions.patchPaymentInstallments': {
		/** Subscription identifier */
		id: number;
		/** Number of deadlines to add to the subscription */
		count: number;
	};
	'subscriptions.searchPaymentInstallments': {
		/** The order field */
		order?: string;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Payment installment filters */
		filters: {
			/** Filter the payment installments list by ids */
			ids?: Array<number>;
			/** Filter the payment installments list by subscription ids */
			subscription_ids?: Array<number>;
			/** Filter the payment installments list by date */
			date?: {
				start?: string;
				end?: string;
			};
		};
	};
	'subscriptions.searchSubscriptions': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** The order field */
		order?: string;
		/** Subscription filters */
		filters: {
			related_objects?: Array<{
				/** ID of related */
				id: number;
				/** Type of related */
				type: 'company' | 'individual';
			}>;
		};
	};
	'subscriptions.update': {
		/** Subscription identifier */
		id: number;
		sending?: SellsySubscriptionCreateFragment255Input;
		/** Source of payment preferences */
		preferences_source?: 'model' | 'related';
		/** Contact the generated invoices are addressed to <br/><br/> - Only the contact can be updated: the client of the subscription cannot be changed <br/> - The contact must be linked to the client of the subscription <br/> - Send an empty array to remove the contact */
		related?: Array<{
			/** ID of the contact */
			id: number;
			/** Type of related */
			type: 'contact';
		}>;
		/** Payment installments of the subscription <br/><br/> When provided, manages the payment installments whose document has not been generated yet: <br/> - An installment with an `id` updates the matching installment (scheduled or failed) <br/> - An installment without `id` creates a new one <br/> -… */
		payment_installments?: Array<{
			/** Id of an existing scheduled or failed payment installment to update. <br/> Omit this field to create a new payment installment. */
			id?: number;
			/** Date of the payment installments. */
			date: string;
			/** By default, the general preference "sending.mode" is applied to each payment installments, but it is possible to override the sending mode on each */
			sending_mode?: 'automatic' | 'manual';
		}>;
		/** Id of billing address */
		billing_address?: number | null;
		/** Id of shipping address */
		shipping_address?: number | null;
		/** Order reference */
		order_reference?: string | null;
		/** Update prices according to the products or services in the catalog */
		has_updated_catalog_prices?: boolean;
		/** Take into account catalog promotions */
		has_catalog_promotions?: boolean;
		/** Display the next recurrence date on the invoice */
		has_display_of_next_deadline?: boolean;
		/** Display service dates on the invoice */
		has_service_dates?: boolean;
		/** Service dates on the invoice <br/><br/> - Prerequisite: `has_service_dates` should be true <br/> */
		service_dates?: {
			/** Start date for service */
			start?: string;
			/** End date for service <br/><br/> End date must be greater than start date */
			end?: string;
		} | null;
		/** Enable stock impact on new invoices generated by subscription <br/><br/> - Prerequisite: The Stock module must be enabled and configured on your account to use this option */
		has_impact_on_stock?: boolean;
		/** Specify the warehouse stock to be impacted once the invoice is generated <br/><br/> - Prerequisite: `has_impact_on_stock` should be true <br/> - Prerequisite: The Stock module must be enabled and configured on your account to use this option <br/><br/>If specified to null, the default warehouse… */
		warehouse_id?: number | null;
		/** Enable automatic payment by direct debit on new invoices generated by subscription <br/><br/> - Prerequisite: The Gocardless or Stripe module _(according to the one enabled on the document model used)_ must be enabled and configured on your account to use this option */
		payment_settings?: {
			/** Activate direct debit */
			direct_debit?: boolean;
			/** Required if the direct debit module on document model is GoCardless */
			mandate?: number | null;
			/** Payment installment invoice */
			payment_installment_invoice?:
				| 'invoice_due_date'
				| 'invoice_generation_date';
		} | null;
		/** E-invoicing flow manually forced on the invoices generated by the subscription. Send null to clear the manual override (the recommended flow is then resolved when each invoice is generated); when omitted, the stored value is left untouched. */
		einvoicing_flow?: 'einvoicing' | 'ereporting' | null;
		/** E-invoicing routing address the invoices generated by the subscription are sent to. Send null to clear the stored address; when omitted, the stored value is left untouched. */
		einvoicing_electronic_address?: string | null;
	};
	'subscriptions.updatePaymentInstallments': {
		/** Payment installment identifier */
		paymentInstallmentId: number;
		/** Date of the payment installment. */
		date?: string;
		sending?: {
			/** Sending mode for this payment installment */
			mode?: 'automatic' | 'manual';
		};
	};
	'tasks.create': {
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner, assigned_staffs: `staffs.read`<br /> - contact: `contacts.read`<br /> -… */
		embed?: Array<
			| 'owner'
			| 'assigned_staffs'
			| 'related'
			| 'company'
			| 'individual'
			| 'contact'
			| 'acl'
		>;
		/** Task title */
		title?: string | null;
		/** Task description */
		description?: string | null;
		/** Task is private or public */
		is_private?: boolean;
		/** due date and time of task */
		due_date: string;
		/** Task status */
		status?: 'todo' | 'done';
		assigned_staff_ids?: Array<number> | null;
		/** Task label */
		label_id: number;
		/** Task reminders.<br> Any reminder passed here will _replace_ the existing reminders.<br> If empty, all existing reminders will be removed.<br> If unset, existing reminders will be kept as-is. */
		reminders?: Array<{
			/** Medium through which the reminder will be sent */
			medium: 'email' | 'inapp';
			/** Delay before sending the reminder, relative to the task time */
			delay:
				| 'instant'
				| '5min'
				| '15min'
				| '30min'
				| '1hour'
				| '1day'
				| '1week'
				| '1month';
		}>;
		/** Main object related to the task (limit to 1). */
		related?: Array<{
			id: number;
			type:
				| 'opportunity'
				| 'company'
				| 'individual'
				| 'contact'
				| 'estimate'
				| 'invoice'
				| 'creditnote'
				| 'order'
				| 'delivery'
				| 'model'
				| 'purchase-invoice'
				| 'purchase-creditnote'
				| 'purchase-order'
				| 'purchase-delivery'
				| 'item';
		}>;
		/** Owner of the task (Staff id expected) */
		owner_id?: number;
		/** Priority level of the task */
		priority?: number;
		/** Date of creation of the calendar event */
		created?: string;
	};
	'tasks.delete': {
		/** Task id */
		id: number;
	};
	'tasks.get': {
		/** Task id */
		id: number;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner, assigned_staffs: `staffs.read`<br /> - contact: `contacts.read`<br /> -… */
		embed?: Array<
			| 'owner'
			| 'assigned_staffs'
			| 'related'
			| 'company'
			| 'individual'
			| 'contact'
			| 'acl'
		>;
	};
	'tasks.getLabels': {
		/** The order field */
		order?: 'rank' | 'id';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'tasks.list': {
		/** The order field */
		order?: string;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner, assigned_staffs: `staffs.read`<br /> - contact: `contacts.read`<br /> -… */
		embed?: Array<
			| 'owner'
			| 'assigned_staffs'
			| 'related'
			| 'company'
			| 'individual'
			| 'contact'
			| 'acl'
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'tasks.searchTasks': {
		/** The order field */
		order?: 'id' | 'due_date';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner, assigned_staffs: `staffs.read`<br /> - contact: `contacts.read`<br /> -… */
		embed?: Array<
			| 'owner'
			| 'assigned_staffs'
			| 'related'
			| 'company'
			| 'individual'
			| 'contact'
			| 'acl'
		>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** task filters */
		filters: {
			/** Filter the tasks list by creation date */
			created?: {
				start?: string;
				end?: string;
			};
			/** Filter the tasks list by due date */
			due_date?: {
				start?: string;
				end?: string;
			};
			/** Filter the tasks list by owners */
			owners?: Array<number>;
			/** Filter the tasks list by assigned staffs */
			assigned_staffs?: Array<number>;
			/** Filter the tasks list by statuses */
			statuses?: Array<'todo' | 'done'>;
			/** Filter the tasks list by labels */
			labels?: Array<number>;
			/** Filter the tasks list by related objects */
			related_objects?: Array<{
				type?: string;
				id?: number;
			}>;
			/** Filter the tasks list by companies */
			companies?: Array<number>;
			/** Filter the tasks list by individuals */
			individuals?: Array<number>;
			/** Filter the tasks list by contacts */
			contacts?: Array<number>;
			/** Priority level of tasks */
			priority?: {
				/** Inclusive minimum priority level of tasks */
				min?: number;
				/** Inclusive maximum priority level of tasks */
				max?: number;
			};
		};
	};
	'tasks.update': {
		/** Task id */
		id: number;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - owner, assigned_staffs: `staffs.read`<br /> - contact: `contacts.read`<br /> -… */
		embed?: Array<
			| 'owner'
			| 'assigned_staffs'
			| 'related'
			| 'company'
			| 'individual'
			| 'contact'
			| 'acl'
		>;
		/** Task title */
		title?: string | null;
		/** Task description */
		description?: string | null;
		/** Task is private or public */
		is_private?: boolean;
		/** due date and time of task */
		due_date?: string;
		/** Task status */
		status?: 'todo' | 'done';
		assigned_staff_ids?: Array<number> | null;
		/** Task label */
		label_id?: number;
		/** Task reminders.<br> Any reminder passed here will _replace_ the existing reminders.<br> If empty, all existing reminders will be removed.<br> If unset, existing reminders will be kept as-is. */
		reminders?: Array<{
			/** Medium through which the reminder will be sent */
			medium: 'email' | 'inapp';
			/** Delay before sending the reminder, relative to the task time */
			delay:
				| 'instant'
				| '5min'
				| '15min'
				| '30min'
				| '1hour'
				| '1day'
				| '1week'
				| '1month';
		}>;
		/** Main object related to the task (limit to 1). If empty, the link with the existing related object will be removed. */
		related?: Array<{
			id: number;
			type:
				| 'opportunity'
				| 'company'
				| 'individual'
				| 'contact'
				| 'estimate'
				| 'invoice'
				| 'creditnote'
				| 'order'
				| 'delivery'
				| 'model'
				| 'purchase-invoice'
				| 'purchase-creditnote'
				| 'purchase-order'
				| 'purchase-delivery'
				| 'item';
		}>;
		/** Owner of the task (Staff id expected) */
		owner_id?: number;
		/** Priority level of the task */
		priority?: number;
	};
	'taxes.create': {
		/** Additional object included in the result. */
		embed?: Array<'acl' | 'translations' | 'non_compliant_usage'>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Tax rate */
		rate?: number;
		label?: string;
		is_active?: boolean;
		/** ID of tax before which to place the tax specified in path parameter<br /> > if not specified, tax will be placed at the last rank of the taxes list */
		before_sibling?: number | null;
		/** Category of the exempted tax */
		category?: 'AE' | 'G' | 'K' | 'O' | 'E' | 'Z';
		vatex?:
			| 'VATEX-EU-AE'
			| 'VATEX-EU-G'
			| 'VATEX-EU-IC'
			| 'VATEX-EU-O'
			| string;
	};
	'taxes.delete': {
		/** Tax id */
		id: number;
	};
	'taxes.get': {
		/** Tax id */
		id: number;
		/** Additional object included in the result. */
		embed?: Array<'acl' | 'translations' | 'non_compliant_usage'>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Include ecotaxes in the response. */
		include_ecotax?: boolean;
	};
	'taxes.getAccountingCodes': {
		/** The order field */
		order?: 'id' | 'rank';
		/** Additional object included in the result. */
		embed?: Array<'acl' | 'translations' | 'non_compliant_usage'>;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'taxes.getTaxAccountingChart': {
		/** Tax id */
		id: number;
		/** The order field */
		order?: 'id' | 'rank';
		/** Additional object included in the result. */
		embed?: Array<'acl' | 'translations' | 'non_compliant_usage'>;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'taxes.list': {
		/** The order field */
		order?: 'id' | 'rank';
		/** Additional object included in the result. */
		embed?: Array<'acl' | 'translations' | 'non_compliant_usage'>;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Include ecotaxes in the response. */
		include_ecotax?: boolean;
	};
	'taxes.searchTaxes': {
		/** The order field */
		order?: 'id' | 'rank';
		/** Additional object included in the result. */
		embed?: Array<'acl' | 'translations' | 'non_compliant_usage'>;
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Tax filters */
		filters?: {
			/** Filter the taxes list by rate amount */
			rate?: {
				/** Minimum tax rate amount */
				min?: number;
				/** Maximum tax rate amount */
				max?: number;
			};
			/** Filter the taxes list by label */
			label?: string;
			/** Filter the taxes list by active state */
			is_active?: boolean;
		};
	};
	'taxes.update': {
		/** Tax id */
		id: number;
		/** Additional object included in the result. */
		embed?: Array<'acl' | 'translations' | 'non_compliant_usage'>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Include ecotaxes in the response. */
		include_ecotax?: boolean;
		/** Tax rate */
		rate?: number;
		label?: string;
		is_active?: boolean;
		/** ID of tax before which to place the tax specified in path parameter<br /> > if not specified, tax will be placed at the last rank of the taxes list */
		before_sibling?: number | null;
		/** Category of the exempted tax */
		category?: 'AE' | 'G' | 'K' | 'O' | 'E' | 'Z';
		vatex?:
			| 'VATEX-EU-AE'
			| 'VATEX-EU-G'
			| 'VATEX-EU-IC'
			| 'VATEX-EU-O'
			| string;
	};
	'taxes.updateAccountingCodes': {
		/** Tax id */
		id: number;
		/** Additional object included in the result. */
		embed?: Array<'acl' | 'translations' | 'non_compliant_usage'>;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** accounting codes applied to debit vat */
		debit_vat?: {
			/** Accounting code for collected vat */
			collected_vat_id: number;
			/** Accounting code for deductible vat */
			deductible_vat_id: number;
		};
		/** accounting codes applied to collection vat */
		collection_vat?: {
			/** Accounting code for collected vat */
			collected_vat_id: number;
			/** Accounting code for deductible vat */
			deductible_vat_id: number;
		};
	};
	'teams.list': {
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
	};
	'timeline.create': {
		/** Object identifier */
		id: string;
		/** Object type */
		type: 'individual' | 'company' | 'contact' | 'opportunity';
		/** The order field */
		order?: 'due_date';
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result.<br /><br /> Each embed object may require different oauth2 scopes than the main endpoint:<br /> - company: `companies.read`<br /> - individual: `individuals.read`<br /> - author: `staffs.read`<br /> - object_related: by object type. Check the entire… */
		embed?: Array<
			'object_related' | 'author' | 'individual' | 'company' | 'acl'
		>;
		/** Activity filters */
		filters?: {
			/** Filter on a specific entity */
			entity?: {
				/** Entity type */
				type?:
					| 'email'
					| 'calendar_event'
					| 'staff'
					| 'task'
					| 'comment'
					| 'snippettracking'
					| 'phonecall'
					| 'contact'
					| 'prospect'
					| 'opportunity'
					| 'campaign'
					| 'client'
					| 'supplier'
					| 'invoice'
					| 'estimate';
				/** Entity id to filter on */
				id?: number;
			};
			entities?: Array<SellsyActivityFiltersFragment182Input>;
			due_date?: SellsyDealsFiltersFragment149Input;
			/** Filter activity by level. Get main activities/secondary activities or both by default. */
			activity_level?: Array<'main' | 'secondary'>;
		};
	};
	'units.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Additional object included in the result */
		embed?: Array<'translations'>;
		/** The order field */
		order?: 'id' | 'rank';
	};
	'webhooks.create': {
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Webhook status */
		is_enabled?: boolean;
		/** Webhook name */
		name?: string | null;
		/** Webhook endpoint (either url for http type, either slack url for slack type) */
		endpoint: string;
		/** required for slack type webhook */
		default_channel?: string | null;
		/** Webhook type */
		type: 'slack' | 'http';
		configuration?:
			| SellsyWebhookReadItemFragment197Input
			| SellsyWebhookReadItemFragment198Input;
		/** Returns the complete object in the webhook payload */
		object_in_payload?: boolean;
		/** Use content type `application/json` instead of `application/x-www-form-urlencoded` */
		json_content_type?: boolean;
		/** Key used for signing webhooks */
		sign_key?: string;
	};
	'webhooks.delete': {
		/** ID of webhook */
		id: number;
	};
	'webhooks.get': {
		/** ID of webhook */
		id: number;
	};
	'webhooks.getEvents': Record<string, never>;
	'webhooks.list': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
	};
	'webhooks.searchWebhooks': {
		/** The order direction */
		direction?: 'asc' | 'desc';
		/** The pagination limit */
		limit?: number;
		/** The pagination offset */
		offset?: number | string;
		/** Filters the fields returned in the response <br /><br /> Example:<br /> - `field[]=id`: Return the `id` field<br /> - `field[]=address.id`: Return the `id` field of the `address` object<br /> - `field[]=addresses[].id`: Return the `id` field of the `address` objects<br /> <br> On endpoints that… */
		field?: Array<string>;
		/** Opportunity filters */
		filters: {
			/** Webhook type */
			type?: 'http' | 'slack';
			/** Webhook status */
			is_enabled?: boolean;
			/** Webhook endpoint (either url for http type, either slack url for slack type) */
			endpoint?: string;
			/** Webhook name */
			name?: string;
		};
	};
	'webhooks.update': {
		/** ID of webhook */
		id: number;
		/** Webhook status */
		is_enabled?: boolean;
		/** Webhook name */
		name?: string | null;
		/** Webhook endpoint (either url for http type, either slack url for slack type) */
		endpoint?: string;
		/** required for slack type webhook */
		default_channel?: string | null;
		configuration?:
			| SellsyWebhookReadItemFragment197Input
			| SellsyWebhookReadItemFragment198Input;
		/** Returns the complete object in the webhook payload */
		object_in_payload?: boolean;
		/** Use content type `application/json` instead of `application/x-www-form-urlencoded` */
		json_content_type?: boolean;
		/** Key used for signing webhooks */
		sign_key?: string;
	};
};

type SellsyDocumentedOutputs = {
	'accountingCodes.create': SellsyAccountingCode;
	'accountingCodes.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'accountingCodes.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyAccountingCode> | null;
	};
	'accountingCodes.searchAccountingCodes': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyAccountingCode> | null;
	};
	'accountingJournal.create': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyAccountingJournal> | null;
		aggregations?: SellsyAccountingAggregations | null;
	};
	'accountingJournal.exportAccountingJournal': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'accountingJournal.get': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyAccountingJournal> | null;
		aggregations?: SellsyAccountingAggregations | null;
	};
	'accountingJournal.list': SellsyAccountingMetas;
	'accounts.activateConformities': SellsyInvoicingConformityState;
	'accounts.getConformities': SellsyInvoicingConformityState;
	'accounts.getDocuments': SellsyAccountDocumentCollection;
	'activities.create': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyActivity> | null;
	};
	'activities.exportCrm': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'activities.getCrm': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyCrmActivity> | null;
		aggregations?: SellsyCrmActivityAggregations | null;
	};
	'activities.metaCrmMetas': SellsyCrmActivityMetas;
	'activities.searchCrm': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyCrmActivity> | null;
		aggregations?: SellsyCrmActivityAggregations | null;
	};
	'addresses.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyAddress> | null;
	};
	'ai.extractExtraction': {
		/** Phone number found in the signature, empty string if missing */
		phone?: string | null;
		/** Company name found in the signature, empty string if missing */
		company?: string | null;
		/** Job title found in the signature, empty string if missing */
		title?: string | null;
	};
	'assignedStaffLabels.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyAssignedStaffLabel> | null;
	};
	'calendarEvents.create': SellsyCalendarEventItem;
	'calendarEvents.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'calendarEvents.get':
		| SellsyCalendarEventItem
		| (SellsyCalendarEventItem | SellsyUnavailableCalendarEventItem);
	'calendarEvents.getLabels': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyLabel> | null;
	};
	'calendarEvents.list':
		| {
				pagination?: SellsyPagination | null;
				data?: Array<SellsyCalendarEventItem> | null;
		  }
		| {
				pagination?: SellsyPagination | null;
				data?: Array<
					SellsyCalendarEventItem | SellsyUnavailableCalendarEventItem
				> | null;
		  };
	'calendarEvents.searchCalendarEvents':
		| {
				pagination?: SellsyPagination | null;
				data?: Array<SellsyCalendarEventItem> | null;
		  }
		| {
				pagination?: SellsyPagination | null;
				data?: Array<
					SellsyCalendarEventItem | SellsyUnavailableCalendarEventItem
				> | null;
		  };
	'calendarEvents.update': SellsyCalendarEventItem;
	'calendars.list': {
		data?: Array<SellsyProviderCalendar> | null;
	};
	'checkLabels.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyCheckLabel> | null;
	};
	'comments.create':
		| SellsyCommentItem
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'comments.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'comments.get': SellsyCommentItem;
	'comments.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyCommentItem> | null;
	};
	'comments.searchComments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyCommentItem> | null;
	};
	'comments.update':
		| SellsyCommentItem
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'companies.convert': SellsyCompany;
	'companies.create':
		| (SellsySaleEmbedFragment1 & {
				_embed?:
					| (SellsySaleEmbedFragment5 & {
							/** Invocing address */
							invoicing_address?: SellsySaleEmbedFragment7 | null;
							/** Delivery address */
							delivery_address?: SellsySaleEmbedFragment7 | null;
							/** Electronic invoicing status from the French electronic invoicing directory. */
							e_invoicing?: {
								/** Registration status of the entity in the French e-invoicing directory. - `unregistered`: Not registered in the e-invoicing directory. - `registered_active`: Registered with a valid e-invoicing routing address. - `registered_inactive`: Registered but without a valid e-invoicing routing address. -… */
								einvoicing_status?: string | null;
								/** E-invoicing routing addresses listed for the company in the French e-invoicing directory. Null when no routing address is available. */
								einvoicing_electronic_addresses?: Array<SellsyScanFetchFragment8> | null;
							} | null;
							/** Main contact */
							main_contact?: SellsyOpportunityItemFragment9 | null;
							/** Dunning contact */
							dunning_contact?: SellsyOpportunityItemFragment9 | null;
							/** Invoicing contact */
							invoicing_contact?: SellsyOpportunityItemFragment9 | null;
							/** Count of opportunities */
							opportunities?: number | null;
							/** Count of estimates */
							estimates?: number | null;
							/** Count of invoices */
							invoices?: number | null;
							/** Count of orders */
							orders?: number | null;
							/** Count of deliveries */
							deliveries?: number | null;
							/** Count of proposals */
							proposals?: number | null;
							/** Ids of the linked proposals, sorted by ascending id */
							proposals_ids?: Array<number> | null;
							/** Company acl */
							acl?: SellsyActivityFragment17 | null;
							/** Smart-tags linked */
							smart_tags?: SellsySaleEmbedFragment13 | null;
							owner?:
								| (SellsyActivityFragment14 & Record<string, SellsyJsonValue>)
								| null;
					  } & SellsySaleEmbedFragment18)
					| null;
		  })
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'companies.createAddresses':
		| SellsyAddress
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'companies.createPayments': SellsyPayment;
	'companies.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'companies.deleteAddresses': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'companies.exportCompanies': SellsyListingExportItem;
	'companies.get': SellsySellsyParameterFragment55;
	'companies.getAddresses': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyAddress> | null;
	};
	'companies.getCompanyAddress': SellsyAddress;
	'companies.getContacts': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyContactCollectionItem> | null;
	};
	'companies.getCustomFields': {
		pagination?: SellsyPagination | null;
		data?: Array<
			| (SellsySellsyParameterFragment20 & {
					/** Value of custom field */
					value?: string | null;
			  })
			| null
			| (SellsySellsyParameterFragment22 & {
					/** Value of custom field */
					value?: string | null;
			  })
			| null
			| (SellsySellsyParameterFragment25 & {
					/** Email */
					value?: string | null;
			  })
			| null
			| (SellsySellsyParameterFragment27 & {
					/** URL */
					value?: string | null;
			  })
			| null
			| (SellsySellsyParameterFragment29 & {
					/** Value of custom field, numeric value */
					value?: string | null;
			  })
			| null
			| (SellsySellsyParameterFragment31 & {
					/** Date */
					value?: string | null;
			  })
			| null
			| (SellsySellsyParameterFragment33 & {
					/** Time */
					value?: string | null;
			  })
			| null
			| (SellsySellsyParameterFragment35 & {
					value?: {
						/** Amount, numeric value */
						amount?: string | null;
						/** Currency (ISO 4217) */
						currency?: string | null;
					} | null;
			  })
			| null
			| (SellsySellsyParameterFragment37 & {
					value?: {
						/** Value of custom field, numeric value */
						number?: string | null;
						/** Unit ID */
						unit_id?: number | null;
					} | null;
			  })
			| null
			| (SellsySellsyParameterFragment39 & {
					/** Selected choice */
					value?: number | null;
			  })
			| null
			| (SellsySellsyParameterFragment41 & {
					/** Value of custom field */
					value?: number | null;
			  })
			| null
			| (SellsySellsyParameterFragment43 & {
					/** List of selected choice */
					value?: Array<number> | null;
			  })
			| null
			| (SellsySellsyParameterFragment45 & {
					/** Value of custom field */
					value?: boolean | null;
			  })
			| null
			| (SellsySellsyParameterFragment47 & {
					/** List of company/inviduals */
					value?: Array<{
						/** company/individual's type */
						type?: string | null;
						/** company/individual's ID */
						id?: number | null;
					}> | null;
					_embed?: {
						value_details?: Array<
							| {
									/** company's ID */
									id?: number | null;
									/** company's name */
									name?: string | null;
									/** company type */
									type?: string | null;
							  }
							| {
									/** individual's ID */
									id?: number | null;
									/** individual's first name */
									first_name?: string | null;
									/** individual's last name */
									last_name?: string | null;
									/** individual's type */
									type?: string | null;
							  }
						> | null;
					} | null;
			  })
			| null
			| (SellsySellsyParameterFragment49 & {
					/** List of Contact IDs */
					value?: Array<number> | null;
					_embed?: {
						value_details?: Array<{
							/** contact's ID */
							id?: number | null;
							/** contact's first name */
							first_name?: string | null;
							/** contact's last name */
							last_name?: string | null;
						}> | null;
					} | null;
			  })
			| null
			| (SellsySellsyParameterFragment51 & {
					/** List of Staff IDs */
					value?: Array<number> | null;
					_embed?: {
						value_details?: Array<{
							/** staff's ID */
							id?: number | null;
							/** staff's first name */
							first_name?: string | null;
							/** staff's last name */
							last_name?: string | null;
						}> | null;
					} | null;
			  })
			| null
			| (SellsySellsyParameterFragment53 & {
					/** List of Item IDs */
					value?: Array<number> | null;
					_embed?: {
						value_details?: Array<{
							/** company's ID */
							id?: number | null;
							/** product/service's number */
							number?: string | null;
							/** product/service's name */
							name?: string | null;
						}> | null;
					} | null;
			  })
			| null
		> | null;
	};
	'companies.getFavouriteFilters': {
		pagination?: SellsyPagination | null;
		data?: SellsyFavouriteFilters | null;
	};
	'companies.getFiles': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyListFilesOutput> | null;
	};
	'companies.getSmartTags': {
		pagination?: SellsyPagination | null;
		data?: Array<{
			/** value of smart tags */
			value?: string | null;
			/** id of smart tags */
			id?: number | null;
		}> | null;
	};
	'companies.linkContacts': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'companies.linkSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'companies.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment55> | null;
	};
	'companies.searchCompanies': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment55> | null;
	};
	'companies.setSharing': SellsyCompany;
	'companies.unlinkContacts': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'companies.update':
		| SellsySellsyParameterFragment55
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'companies.updateAddresses':
		| SellsyAddress
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'companies.updateContacts': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'companies.updateCustomFields': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.create':
		| SellsyContactItem
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.createAddresses': SellsyAddress;
	'contacts.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.deleteAddresses': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.exportContacts': SellsyListingExportItem;
	'contacts.get': SellsyContactItem;
	'contacts.getAddresses': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyAddress> | null;
	};
	'contacts.getCompanies': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment55> | null;
	};
	'contacts.getContactAddress': SellsyAddress;
	'contacts.getCustomFields': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment62> | null;
	};
	'contacts.getFavouriteFilters': {
		pagination?: SellsyPagination | null;
		data?: SellsyFavouriteFilters | null;
	};
	'contacts.getFiles': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyListFilesOutput> | null;
	};
	'contacts.getSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'contacts.linkSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'contacts.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyContactCollectionItem> | null;
	};
	'contacts.searchContacts': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyContactCollectionItem> | null;
	};
	'contacts.setSharing': SellsyContactItem;
	'contacts.update':
		| SellsyContactItem
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.updateAddresses': SellsyAddress;
	'contacts.updateCustomFields': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'countries.list': {
		/** The pagination */
		pagination?: {
			limit?: number | null;
			total?: number | null;
			count?: number | null;
			offset?: (number | string) | null;
		} | null;
		data?: Array<SellsyCountry> | null;
	};
	'creditNotes.compute': SellsyCreditNoteCompute;
	'creditNotes.create':
		| SellsyCreditNoteOne
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'creditNotes.get': SellsyCreditNoteOne;
	'creditNotes.getCustomFields': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment62> | null;
	};
	'creditNotes.getFavouriteFilters': {
		pagination?: SellsyPagination | null;
		data?: SellsyFavouriteFilters | null;
	};
	'creditNotes.getFiles': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyListFilesOutput> | null;
	};
	'creditNotes.getInvoices': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoice> | null;
	};
	'creditNotes.getPayments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoicingPayment> | null;
	};
	'creditNotes.getSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'creditNotes.linkDiscountInclTaxes': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'creditNotes.linkInvoices': SellsyInvoice;
	'creditNotes.linkPayments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoicingPayment> | null;
	};
	'creditNotes.linkSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'creditNotes.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyCreditNote> | null;
	};
	'creditNotes.searchCreditNotes': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyCreditNote> | null;
	};
	'creditNotes.setSharing': SellsyCreditNoteOne;
	'creditNotes.unlinkDiscountInclTaxes': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'creditNotes.unlinkInvoices': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'creditNotes.unlinkPayments': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'creditNotes.update':
		| SellsyCreditNoteOne
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'creditNotes.updateCustomFields': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'creditNotes.validate': SellsyCreditNoteOne;
	'currencies.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyCurrency> | null;
	};
	'customActivities.create': SellsyCustomActivity;
	'customActivities.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'customActivities.get': SellsyCustomActivity;
	'customActivities.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyCustomActivity> | null;
	};
	'customActivities.search': {
		data?: Array<SellsyCustomActivity> | null;
		/** The pagination */
		pagination?: {
			limit?: number | null;
			total?: number | null;
			count?: number | null;
			offset?: (number | string) | null;
		} | null;
	};
	'customActivities.update': SellsyCustomActivity;
	'customActivityTypes.create': SellsyCustomActivityType;
	'customActivityTypes.get': SellsyCustomActivityType;
	'customActivityTypes.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyCustomActivityType> | null;
	};
	'customActivityTypes.update': SellsyCustomActivityType;
	'customFields.create': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment59> | null;
	};
	'customFields.get':
		| SellsySellsyParameterFragment20
		| SellsySellsyParameterFragment22
		| SellsySellsyParameterFragment25
		| SellsySellsyParameterFragment27
		| SellsySellsyParameterFragment29
		| SellsySellsyParameterFragment31
		| SellsySellsyParameterFragment33
		| SellsySellsyParameterFragment35
		| SellsySellsyParameterFragment37
		| SellsySellsyParameterFragment39
		| SellsySellsyParameterFragment41
		| SellsySellsyParameterFragment43
		| SellsySellsyParameterFragment45
		| SellsySellsyParameterFragment47
		| SellsySellsyParameterFragment49
		| SellsySellsyParameterFragment51
		| SellsySellsyParameterFragment53;
	'customFields.list': {
		pagination?: SellsyPagination | null;
		data?: Array<
			| ({
					/** Customfield id */
					id?: number | null;
					/** Name of custom field */
					name?: string | null;
					/** Machine name of custom field */
					code?: string | null;
					/** Description of custom field */
					description?: string | null;
					/** Custom field must be completed or not */
					mandatory?: boolean | null;
					/** Rank of custom field in group */
					rank?: number | null;
					/** List of objects the custom field can be used on */
					related_object?: Array<string> | null;
					/** Full custom field group object */
					customfield_group?: {
						/** Group id */
						id?: number | null;
						/** Group name */
						name?: string | null;
						/** Group code */
						code?: string | null;
						/** Group is open by default or not */
						open_by_default?: boolean | null;
					} | null;
					/** Custom field is displayed on PDF or not */
					show_on_pdf?: boolean | null;
			  } & {
					/** Simple text */
					type?: string | null;
					/** Field type parameters */
					parameters?: {
						/** Default value */
						default_value?: string | null;
						/** Min characters */
						char_min?: number | null;
						/** Max characters */
						char_max?: number | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Rich text */
					type?: string | null;
					/** Field type parameters */
					parameters?: {
						/** Default value */
						default_value?: string | null;
						/** Min characters */
						char_min?: number | null;
						/** Max characters */
						char_max?: number | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Email address */
					type?: string | null;
					/** Field type parameters */
					parameters?: {
						/** Default value */
						default_value?: string | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Url */
					type?: string | null;
					/** Field type parameters */
					parameters?: {
						/** Default value */
						default_value?: string | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Numeric value */
					type?: string | null;
					/** Field type parameters */
					parameters?: {
						/** Default value, numeric value only */
						default_value?: string | null;
						/** Min value, numeric value only */
						min_value?: string | null;
						/** Max value, numeric value only */
						max_value?: string | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Date */
					type?: string | null;
					/** Field type parameters */
					parameters?: {
						/** Min date */
						min_date?: string | null;
						/** Max date */
						max_date?: string | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Time */
					type?: string | null;
					/** Field type parameters */
					parameters?: {
						/** Min hour */
						min_hour?: string | null;
						/** Max hour */
						max_hour?: string | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Amount with currency */
					type?: string | null;
					/** Field type parameters */
					parameters?: {
						/** Default value, numeric value only */
						default_value?: string | null;
						/** Min value, numeric value only */
						min_value?: string | null;
						/** Max value, numeric value only */
						max_value?: string | null;
						/** Currency (ISO 4217) */
						currency?: string | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Numeric field with unit */
					type?: string | null;
					/** Field type parameters */
					parameters?: {
						/** Default value, numeric value only */
						default_value?: string | null;
						/** Min value, numeric value only */
						min_value?: string | null;
						/** Max value, numeric value only */
						max_value?: string | null;
						/** Type of unit */
						unit?: string | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Radio button */
					type?: string | null;
					/** Available values list */
					parameters?: {
						/** Values list */
						items?: Array<{
							/** Id of label */
							id?: number | null;
							/** Label of checkbox item */
							label?: string | null;
							/** Checked */
							checked?: boolean | null;
							/** Rank of item */
							rank?: number | null;
						}> | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Select */
					type?: string | null;
					/** Available values list */
					parameters?: {
						/** Values list */
						items?: Array<{
							/** Id of label */
							id?: number | null;
							/** Label of checkbox item */
							label?: string | null;
							/** Checked */
							checked?: boolean | null;
							/** Rank of item */
							rank?: number | null;
						}> | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Multiple choice */
					type?: string | null;
					/** Available values list */
					parameters?: {
						/** Number minimum of checked values */
						min?: number | null;
						/** Number maximum of checked values */
						max?: number | null;
						/** Values list */
						items?: Array<{
							/** Id of label */
							id?: number | null;
							/** Label of checkbox item */
							label?: string | null;
							/** Checked */
							checked?: boolean | null;
							/** Rank of item */
							rank?: number | null;
						}> | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Yes / No */
					type?: string | null;
					/** Field type parameters */
					parameters?: {
						/** Default value */
						default_value?: boolean | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Client/Prospect/Supplier */
					type?: string | null;
					/** Custom settings for this field type */
					parameters?: {
						/** Between 1 and 10 */
						number_of_values?: number | null;
						/** Enabled for client-type companies */
						client?: boolean | null;
						/** Enabled for prospect-type companies */
						prospect?: boolean | null;
						/** Enabled for supplier-type companies */
						supplier?: boolean | null;
						/** Add address information on PDFs */
						address_on_pdf?: boolean | null;
						/** Add email information on PDFs */
						email_on_pdf?: boolean | null;
						/** Add phone information on PDFs */
						phone_on_pdf?: boolean | null;
						/** Add mobile information on PDFs */
						mobile_on_pdf?: boolean | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Contact */
					type?: string | null;
					/** Custom settings for this field type */
					parameters?: {
						/** Between 1 and 10 */
						number_of_values?: number | null;
						/** Add address information on PDFs */
						address_on_pdf?: boolean | null;
						/** Add email information on PDFs */
						email_on_pdf?: boolean | null;
						/** Add phone information on PDFs */
						phone_on_pdf?: boolean | null;
						/** Add mobile information on PDFs */
						mobile_on_pdf?: boolean | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Staff member */
					type?: string | null;
					/** Custom settings for this field type */
					parameters?: {
						/** Between 1 and 10 */
						number_of_values?: number | null;
						/** Add email information on PDFs */
						email_on_pdf?: boolean | null;
						/** Add phone information on PDFs */
						phone_on_pdf?: boolean | null;
						/** Add mobile information on PDFs */
						mobile_on_pdf?: boolean | null;
					} | null;
			  })
			| (SellsySellsyParameterFragment23 & {
					/** Products/services */
					type?: string | null;
					/** Custom settings for this field type */
					parameters?: {
						/** Between 1 and 10 */
						number_of_values?: number | null;
						/** Enabled for product-type items */
						product?: boolean | null;
						/** Enabled for service-type items */
						service?: boolean | null;
					} | null;
			  })
		> | null;
	};
	'deliveries.create': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyDelivery> | null;
	};
	'deliveries.get': SellsyDeliveryOne;
	'deliveries.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyDelivery> | null;
	};
	'deliveries.setSharing': SellsyDeliveryOne;
	'depositInvoices.compute': SellsyDepositInvoiceComputeOutput;
	'depositInvoices.create':
		| SellsyInvoiceOne
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'depositInvoices.get': SellsyDepositInvoiceOne;
	'depositInvoices.getCreditNotes': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyCreditNote> | null;
	};
	'depositInvoices.getCustomFields': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment62> | null;
	};
	'depositInvoices.getFiles': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyListFilesOutput> | null;
	};
	'depositInvoices.getPayments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoicingPayment> | null;
	};
	'depositInvoices.getSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'depositInvoices.linkPayments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoicingPayment> | null;
	};
	'depositInvoices.linkSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'depositInvoices.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoice> | null;
	};
	'depositInvoices.prepare': SellsyDepositInvoicePrepareOutput;
	'depositInvoices.quickCreate': SellsyInvoiceOne;
	'depositInvoices.searchDepositInvoices': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoice> | null;
	};
	'depositInvoices.setSharing': SellsyDepositInvoiceOne;
	'depositInvoices.unlinkPayments': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'depositInvoices.update':
		| SellsyInvoiceOne
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'depositInvoices.updateCustomFields': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'depositInvoices.validate': SellsyDepositInvoiceOne;
	'directories.create': {
		/** Directory ID */
		id?: number | null;
		/** Directory type */
		type?: string | null;
		/** Directory name */
		name?: string | null;
		/** Directory description */
		description?: string | null;
		/** Creation date of directory */
		created?: string | null;
		/** Current directory location. The first element is the direct parent of the directory */
		breadcrumbs?: Array<SellsyFileOutputFragment88> | null;
	};
	'directories.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'directories.get': SellsySellsyParameterFragment89;
	'directories.getFiles': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyListFilesOutput> | null;
	};
	'directories.update': SellsySellsyParameterFragment89;
	'discountInclTaxes.create': SellsyDiscountInclTaxesOutput;
	'discountInclTaxes.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'discountInclTaxes.get': SellsyDiscountInclTaxesOutput;
	'discountInclTaxes.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyDiscountInclTaxesOutput> | null;
	};
	'discountInclTaxes.update': SellsyDiscountInclTaxesOutput;
	'documentLayouts.list': SellsyDocumentLayoutsCollection;
	'documents.convertModels': {
		parent?: {
			/** Parent type */
			type?: string | null;
			/** Parent identifier */
			id?: number | null;
		} | null;
		/** Subject of document */
		subject?: string | null;
		/** Currency code of the model */
		currency?: string | null;
		/** Global discount applied on the model */
		discount?: {
			type?: string | null;
			/** value of discount */
			value?: string | null;
		} | null;
		/** Objects linked to the document */
		related?: Array<{
			/** ID of related */
			id?: number | null;
			/** Type of related */
			type?: string | null;
		}> | null;
		/** Rate Category applied on document */
		rate_category_id?: number | null;
		rows?: Array<SellsyEstimateComputeFragment106> | null;
		/** Note of the document */
		note?: string | null;
	};
	'documents.createModels':
		| SellsyModelOne
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'documents.deleteModels': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'documents.getModel': SellsyModelOne;
	'documents.getModels': SellsyModel;
	'documents.getModelsTags': Array<
		| {
				/** Tag identifier to insert */
				key?: string | null;
				/** Tag's meaning */
				description?: string | null;
		  }
		| {
				/** Tag identifier */
				key?: string | null;
				/** Tag's meaning */
				description?: string | null;
				/** We offer a customizable date tag format in the following form: <code>%{custom(direction.iterations.interval).format}%</code>.<br>This tag allows for customization in the following ways: <ul> <li>Define the projected date: <ul><li><code>direction</code> define if we want the past or the… */
				meta?: {
					/** Available values */
					direction?: Array<{
						key?: string | null;
						description?: string | null;
					}> | null;
					/** Available values */
					interval?: Array<{
						key?: string | null;
						description?: string | null;
					}> | null;
					/** Available values */
					tag?: Array<{
						key?: string | null;
						description?: string | null;
					}> | null;
				} | null;
		  }
	>;
	'documents.searchModels': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyModel> | null;
	};
	'documents.setSharingModels': SellsyModelOne;
	'documents.updateModels':
		| SellsyModelOne
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'email.create': SellsyEmailEngineItem;
	'email.getAuthenticate': SellsyEmailAuthenticationItem;
	'email.getEmailTemplate': SellsyEmailTemplateItemOutput;
	'email.getEmailTemplateWithContent': SellsyEmailTemplateOutput;
	'email.getSystemTemplates': SellsyEmailTemplateOutput;
	'email.getTemplates': SellsyEmailTemplateListItemOutput;
	'email.getTemplatesTags': Array<{
		/** Tag identifier to insert */
		key?: string | null;
		/** Tag's meaning */
		description?: string | null;
		/** Identify if it's a tag or a custom field */
		group?: string | null;
		/** Tag's category */
		category?: string | null;
		/** Tag's name */
		name?: string | null;
	}>;
	'email.validateDomain': SellsyEmailValidationItem;
	'emails.get': SellsyEmailItem;
	'emails.getThreads': {
		/** Identifier of email thread */
		id?: string | null;
		emails?: Array<SellsyEmailEngineItem> | null;
	};
	'estimates.cancelEsignEstimate': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'estimates.compute': SellsyEstimateCompute;
	'estimates.create':
		| (SellsyEstimateOne & SellsySaleEmbed)
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'estimates.createSignature': {
		/** Esign id */
		id?: number | null;
		/** When your customers sign your documents, a verification code is sent to them to validate the signature.<br> You can choose how you want to receive this validation code. */
		auth_mode?: string | null;
		/** Esign status. An estimate signature stays `pending` until its PDF is generated. */
		status?: string | null;
		/** List of people who will receive requests for signatures */
		cosigners?: Array<{
			/** Cosigner id */
			id?: number | null;
			/** Cosigner last name */
			last_name?: string | null;
			/** Cosigner first name */
			first_name?: string | null;
			/** Cosigner email */
			email?: string | null;
			/** Cosigner phone number */
			phone_number?: string | null;
			/** Cosigner signature status. The cosigners of an estimate signature stay `pending` until its PDF is generated. */
			status?: string | null;
			/** Cosigner signature url, `null` while the signature is `pending` */
			signature_url?: string | null;
			/** Signature link, equivalent to the one available in the webapp. */
			public_link?: string | null;
		}> | null;
	};
	'estimates.exportEstimates': SellsyListingExportItem;
	'estimates.get': SellsyEstimateOne & SellsyEstimateOneEmbed;
	'estimates.getCustomFields': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment62> | null;
	};
	'estimates.getEsignEstimate': SellsySellsyParameterFragment65;
	'estimates.getFavouriteFilters': {
		pagination?: SellsyPagination | null;
		data?: SellsyFavouriteFilters | null;
	};
	'estimates.getFiles': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyListFilesOutput> | null;
	};
	'estimates.getPayments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoicingPayment> | null;
	};
	'estimates.getSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'estimates.linkDiscountInclTaxes': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'estimates.linkPayments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoicingPayment> | null;
	};
	'estimates.linkSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'estimates.list': SellsyEstimateCollection;
	'estimates.searchEstimates': SellsyEstimateCollection & {
		aggregations?: SellsyEstimateAggregations | null;
	};
	'estimates.setSharing': SellsyEstimateOne;
	'estimates.unlinkDiscountInclTaxes': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'estimates.unlinkPayments': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'estimates.update':
		| (SellsyEstimateOne & SellsySaleEmbed)
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'estimates.updateCustomFields': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'estimates.updateStatus': SellsyEstimateOne & SellsySaleEmbed;
	'files.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'files.get': SellsyFileOutput;
	'files.update': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'fiscalYears.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyFiscalYear> | null;
	};
	'groups.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyGroup> | null;
	};
	'individuals.convert': SellsyIndividual;
	'individuals.create':
		| SellsySellsyParameterFragment69
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'individuals.createAddresses':
		| SellsyAddress
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'individuals.createPayments': SellsyPayment;
	'individuals.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'individuals.deleteAddresses': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'individuals.get': SellsySellsyParameterFragment69;
	'individuals.getAddresses': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyAddress> | null;
	};
	'individuals.getContacts': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyContactCollectionItem> | null;
	};
	'individuals.getCustomFields': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment62> | null;
	};
	'individuals.getFavouriteFilters': {
		pagination?: SellsyPagination | null;
		data?: SellsyFavouriteFilters | null;
	};
	'individuals.getFiles': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyListFilesOutput> | null;
	};
	'individuals.getIndividualAddress': SellsyAddress;
	'individuals.getSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'individuals.linkSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'individuals.list': {
		pagination?: SellsyPagination | null;
		data?: Array<
			SellsySaleEmbedFragment67 & {
				_embed?:
					| (SellsySaleEmbedFragment5 & {
							/** Invoicing address */
							invoicing_address?: SellsySaleEmbedFragment7 | null;
							/** Delivery address */
							delivery_address?: SellsySaleEmbedFragment7 | null;
							/** Main contact */
							main_contact?: SellsyOpportunityItemFragment9 | null;
							/** Dunning contact */
							dunning_contact?: SellsyOpportunityItemFragment9 | null;
							/** Invoicing contact */
							invoicing_contact?: SellsyOpportunityItemFragment9 | null;
							/** Count of opportunities */
							opportunities?: number | null;
							/** Count of estimates */
							estimates?: number | null;
							/** Count of invoices */
							invoices?: number | null;
							/** Count of orders */
							orders?: number | null;
							/** Count of deliveries */
							deliveries?: number | null;
							/** Count of proposals */
							proposals?: number | null;
							/** Ids of the linked proposals, sorted by ascending id */
							proposals_ids?: Array<number> | null;
							/** Individual acl */
							acl?: SellsyActivityFragment68 | null;
							/** Smart-tags linked */
							smart_tags?: SellsySaleEmbedFragment13 | null;
							owner?:
								| (SellsyActivityFragment14 & Record<string, SellsyJsonValue>)
								| null;
					  } & SellsySaleEmbedFragment18)
					| null;
			}
		> | null;
	};
	'individuals.searchIndividuals': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment69> | null;
	};
	'individuals.setSharing': SellsyIndividual;
	'individuals.update':
		| SellsySellsyParameterFragment69
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'individuals.updateAddresses':
		| SellsyAddress
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'individuals.updateCustomFields': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.compute': SellsyInvoiceCompute;
	'invoices.create':
		| SellsyInvoiceOne
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'invoices.exportInvoices': SellsyListingExportItem;
	'invoices.get': SellsyInvoiceOrProgressInvoiceOne;
	'invoices.getCreditNotes': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyCreditNote> | null;
	};
	'invoices.getCustomFields': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment62> | null;
	};
	'invoices.getFavouriteFilters': {
		pagination?: SellsyPagination | null;
		data?: SellsyFavouriteFilters | null;
	};
	'invoices.getFiles': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyListFilesOutput> | null;
	};
	'invoices.getPayments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoicingPayment> | null;
	};
	'invoices.getSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'invoices.linkCreditNotes': SellsyCreditNote;
	'invoices.linkDiscountInclTaxes': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.linkPayments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoicingPayment> | null;
	};
	'invoices.linkSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'invoices.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoice> | null;
	};
	'invoices.searchInvoices': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoice> | null;
	};
	'invoices.setSharing': SellsyInvoiceOne;
	'invoices.unlinkCreditNotes': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.unlinkDiscountInclTaxes': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.unlinkPayments': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.update':
		| SellsyInvoiceOne
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'invoices.updateCustomFields': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.validate': SellsyInvoiceOrProgressInvoiceOne;
	'items.create': SellsyItemReadItem;
	'items.createDeclinationsPriceExceptions': SellsyItemPriceException;
	'items.createPriceExceptions': SellsyItemPriceException;
	'items.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'items.deleteDeclinationsPriceExceptions': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'items.deletePriceExceptions': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'items.get': SellsySellsyParameterFragment84;
	'items.getCustomFields': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment62> | null;
	};
	'items.getDeclinations': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyDeclinationRead> | null;
	};
	'items.getDeclinationsPriceExceptions': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyItemPriceException> | null;
	};
	'items.getDeclinationsPrices': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyItemPrice> | null;
	};
	'items.getFavouriteFilters': {
		pagination?: SellsyPagination | null;
		data?: SellsyFavouriteFilters | null;
	};
	'items.getPriceExceptions': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyItemPriceException> | null;
	};
	'items.getPrices': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyItemPrice> | null;
	};
	'items.list': {
		pagination?: SellsyPagination | null;
		data?: Array<
			SellsyEstimateMetadataFragment83 & {
				_embed?:
					| ({
							/** Count of proposals */
							proposals?: number | null;
							/** Ids of the linked proposals, sorted by ascending id */
							proposals_ids?: Array<number> | null;
					  } & SellsySaleEmbedFragment18)
					| null;
			}
		> | null;
	};
	'items.putPrices': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyItemPrice> | null;
	};
	'items.searchBarcodes': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyBarcodeReadItem> | null;
	};
	'items.searchDeclinations': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyDeclinationRead> | null;
	};
	'items.searchDeclinationsPriceExceptions': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyItemPriceException> | null;
	};
	'items.searchItems': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment84> | null;
	};
	'items.searchPriceExceptions': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyItemPriceException> | null;
	};
	'items.update': SellsyItemReadItem;
	'items.updateCustomFields': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'items.updateDeclinationsPriceExceptions': SellsyItemPriceException;
	'items.updatePriceExceptions': SellsyItemPriceException;
	'languages.list': SellsyLanguageCollection;
	'listings.exportExports': SellsyListingExportItem;
	'listings.getExports': SellsyListingExportItem;
	'listings.listExports': SellsyPagination & {
		data?: Array<SellsyListingExportItem> | null;
	};
	'listings.rescheduleExports': SellsyListingExportItem;
	'listings.searchExports': SellsyPagination & {
		data?: Array<SellsyListingExportItem> | null;
	};
	'listings.updateExports': SellsyListingExportItem;
	'notifications.create': {
		data?: Array<SellsyNotification> | null;
		pagination?: SellsyPagination | null;
	};
	'notifications.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'notifications.getSettings': SellsyNotificationSettingsOutput;
	'notifications.list': {
		data?: Array<SellsyNotification> | null;
		pagination?: SellsyPagination | null;
	};
	'notifications.markMarkAllAsRead': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'notifications.markMarkAsRead': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'notifications.putSettings': SellsyNotificationSettingsOutput;
	'ocr.getPurInvoice': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyOcr> | null;
	};
	'ocr.getPurInvoiceMetas': SellsyOcrPurInvoiceMetas;
	'ocr.searchPurInvoice': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyOcr> | null;
	};
	'opportunities.create':
		| SellsyOpportunityItem
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'opportunities.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.exportOpportunities': SellsyListingExportItem;
	'opportunities.get': SellsyOpportunityItem;
	'opportunities.getCategories': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyOpportunitiesCategoryItem> | null;
	};
	'opportunities.getCategoriesSources': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyOpportunitySourceCollectionItem> | null;
	};
	'opportunities.getCustomFields': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment62> | null;
	};
	'opportunities.getFavouriteFilters': {
		pagination?: SellsyPagination | null;
		data?: SellsyFavouriteFilters | null;
	};
	'opportunities.getFiles': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyListFilesOutput> | null;
	};
	'opportunities.getOpportunitiesCategory': SellsyOpportunitiesCategoryItem;
	'opportunities.getPipelines': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyOpportunityPipelineCollectionItem> | null;
	};
	'opportunities.getPipelinesSteps': {
		pagination?: SellsyPagination | null;
		data?: Array<
			{
				/** Internal Opportunity Pipeline Step ID */
				id?: number | null;
				/** Opportunity Pipeline Step name */
				name?: string | null;
				/** Opportunity Pipeline Step probability */
				probability?: number | null;
				/** Pipeline rank in preferences */
				rank?: number | null;
			} & {
				_embed?: {
					/** Number of opportunities on this step */
					opportunities_number?: number | null;
				} | null;
			}
		> | null;
	};
	'opportunities.getSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'opportunities.getSources': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyOpportunitySourceCollectionItem> | null;
	};
	'opportunities.linkSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'opportunities.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyOpportunityItem> | null;
		aggregations?: SellsyOpportunitiesAggregations | null;
	};
	'opportunities.patchOpportunity':
		| SellsyOpportunityItem
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'opportunities.searchOpportunities': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyOpportunityItem> | null;
		aggregations?: SellsyOpportunitiesAggregations | null;
	};
	'opportunities.searchPipelines': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyOpportunityPipelineCollectionItem> | null;
	};
	'opportunities.searchPipelinesSteps': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment80> | null;
	};
	'opportunities.searchSources': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyOpportunitySourceCollectionItem> | null;
	};
	'opportunities.searchSteps': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment80> | null;
	};
	'opportunities.setSharing': SellsyOpportunityItem;
	'opportunities.update':
		| SellsyOpportunityItem
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'opportunities.updateCustomFields': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.updateStepRank': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'orders.cancelEsignOrder': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'orders.compute': SellsyOrderCompute;
	'orders.create':
		| SellsyOrderOne
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'orders.createSignature': SellsySellsyParameterFragment65;
	'orders.get': SellsyOrderOne;
	'orders.getCustomFields': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment62> | null;
	};
	'orders.getEsignOrder': SellsySellsyParameterFragment65;
	'orders.getFavouriteFilters': {
		pagination?: SellsyPagination | null;
		data?: SellsyFavouriteFilters | null;
	};
	'orders.getFiles': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyListFilesOutput> | null;
	};
	'orders.getPayments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoicingPayment> | null;
	};
	'orders.getSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'orders.linkDiscountInclTaxes': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'orders.linkPayments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyInvoicingPayment> | null;
	};
	'orders.linkSmartTags': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'orders.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyOrder> | null;
	};
	'orders.searchOrders': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyOrder> | null;
	};
	'orders.setSharing': SellsyOrderOne;
	'orders.unlinkDiscountInclTaxes': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'orders.unlinkPayments': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'orders.update':
		| SellsyOrderOne
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'orders.updateCustomFields': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'paymentTerms.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyPaymentTerm> | null;
	};
	'payments.create': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyPayment> | null;
	};
	'payments.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'payments.get': SellsyPayment;
	'payments.getMethods': SellsyPaymentMethod;
	'payments.getPaymentMethods': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyPaymentMethod> | null;
	};
	'payments.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyPayment> | null;
	};
	'payments.searchMethods': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyPaymentMethod> | null;
	};
	'phoneCalls.create': SellsyPhoneCallItem;
	'phoneCalls.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'phoneCalls.get': SellsyPhoneCallItem;
	'phoneCalls.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyPhoneCallCollectionItem> | null;
	};
	'phoneCalls.searchPhoneCalls': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyPhoneCallCollectionItem> | null;
	};
	'phoneCalls.update': SellsyPhoneCallItem;
	'profiles.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyProfiles> | null;
	};
	'proformaInvoices.getCustomFields': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment62> | null;
	};
	'proformaInvoices.setSharing': SellsyProformaInvoiceOne;
	'progressInvoices.compute': SellsyComputedProgresssInvoice;
	'progressInvoices.create':
		| SellsyProgressInvoiceOne
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'progressInvoices.setSharing': SellsyProgressInvoiceOne;
	'progressInvoices.update':
		| SellsyProgressInvoiceOne
		| {
				/** Sellsy accepted the call; it answered with no body. */ success: true;
		  };
	'proposals.cancelEsignProposalDocument': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'proposals.createSignatureDocuments': SellsySellsyParameterFragment65;
	'proposals.generateModelsGenerateDocument': SellsyProposalDocument;
	'proposals.getDocuments': SellsyProposalDocument;
	'proposals.getEsignProposalDocument': SellsySellsyParameterFragment65;
	'proposals.getModels': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyProposalModel> | null;
	};
	'proposals.getProposalModel': SellsyProposalModel;
	'proposals.searchModels': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyProposalModel> | null;
	};
	'quotas.get': SellsyQuotas;
	'rateCategories.create': SellsySellsyParameterFragment76;
	'rateCategories.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'rateCategories.get': SellsySellsyParameterFragment76;
	'rateCategories.list': {
		pagination?: SellsyPagination | null;
		data?: Array<
			{
				/** Id of rate category */
				id?: number | null;
				/** Label of rate category */
				label?: string | null;
				/** Are taxes included */
				includes_taxes?: boolean | null;
				/** Currency */
				currency?: string | null;
				/** Id of tax */
				tax_id?: number | null;
				/** Is the default rate category */
				is_default?: boolean | null;
				/** Accounting codes */
				accounting?: {
					/** Id of accounting code */
					accounting_code_id?: number | null;
					/** Id of discount accounting code */
					discount_accounting_code_id?: number | null;
				} | null;
				/** Default layouts */
				default_layouts?: {
					/** Estimates layout */
					estimates?: {
						/** Indicates if estimates are enabled */
						enabled?: boolean | null;
						/** Layout id */
						id?: number | null;
					} | null;
					/** Invoices layout */
					invoices?: {
						/** Indicates if invoices are enabled */
						enabled?: boolean | null;
						/** Layout id */
						id?: number | null;
					} | null;
					/** Credit notes layout */
					credit_notes?: {
						/** Indicates if credit notes are enabled */
						enabled?: boolean | null;
						/** Layout id */
						id?: number | null;
					} | null;
					/** Models layout */
					models?: {
						/** Indicates if models are enabled */
						enabled?: boolean | null;
						/** Layout id */
						id?: number | null;
					} | null;
					/** Deliveries layout */
					deliveries?: {
						/** Indicates if deliveries are enabled */
						enabled?: boolean | null;
						/** Layout id */
						id?: number | null;
					} | null;
					/** Orders layout */
					orders?: {
						/** Indicates if orders are enabled */
						enabled?: boolean | null;
						/** Layout id */
						id?: number | null;
					} | null;
					/** Proformas layout */
					proformas?: {
						/** Indicates if proformas are enabled */
						enabled?: boolean | null;
						/** Layout id */
						id?: number | null;
					} | null;
				} | null;
				/** Price rule */
				price?:
					| (
							| {
									/** Set an amount per product */
									type?: string | null;
							  }
							| {
									/** Apply a percentage to the reference price of the product */
									type?: string | null;
									/** Price value */
									value?: string | null;
							  }
					  )
					| null;
				/** indicates if the category is compliant with e-invoicing standards */
				is_einvoicing_compliant?: boolean | null;
			} & {
				_embed?: {
					/** Rate category currency */
					currency?: SellsySaleEmbedFragment75 | null;
				} | null;
			}
		> | null;
	};
	'rateCategories.update': SellsySellsyParameterFragment76;
	'scopes.getTree': Record<string, SellsyJsonValue>;
	'scopes.list': Array<string>;
	'search.list': {
		pagination?: SellsyPagination | null;
		data?: SellsySearchResult | null;
		aggregations?: SellsySearchResultAggregations | null;
	};
	'settings.getAccountingCharts': {
		/** Accounting codes length */
		accounting_code_length?: number | null;
		/** Accounting code for deposits */
		deposit_accounting_code?: string | null;
		/** Discount */
		discount?: {
			/** True if discount enabled */
			enabled?: boolean | null;
			/** Sell discount code id */
			sell_discount_code_id?: number | null;
			/** Purchase discount code id */
			purchase_discount_code_id?: number | null;
		} | null;
		/** Default codes */
		default_codes?: {
			/** Thirds accounting code id */
			thirds?: number | null;
			/** Staffs accounting code id */
			staffs?: number | null;
			/** Suppliers accounting code id */
			suppliers?: number | null;
			/** Banks accounting code id */
			banks?: number | null;
			/** Pay mediums accounting code id */
			pay_mediums?: number | null;
			/** Products sales accounting code id */
			products_sales?: number | null;
			/** Services sales accounting code id */
			services_sales?: number | null;
			/** Products purchases accounting code id */
			products_purchases?: number | null;
			/** Services purchases accounting code id */
			services_purchases?: number | null;
			/** Commissions accounting code id */
			commissions?: number | null;
			/** Debit vat */
			debit_vat?: {
				/** Collected vat accounting code id */
				collected_vat?: number | null;
				/** Deductible vat accounting code id */
				deductible_vat?: number | null;
			} | null;
			/** Collection vat */
			collection_vat?: {
				/** Collected vat accounting code id */
				collected_vat?: number | null;
				/** Deductible vat accounting code id */
				deductible_vat?: number | null;
			} | null;
		} | null;
	};
	'settings.getEmail': SellsyEmailSettings;
	'settings.getEmailTags': Array<{
		/** Tag identifier to insert in your email signature */
		key?: string | null;
		/** Tag's meaning */
		description?: string | null;
	}>;
	'settings.getSubscription': SellsySubscription;
	'settings.putAccountingCharts': SellsySellsyParameterFragment87;
	'settings.putEmail': SellsyEmailSettings;
	'smartTags.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'smartTags.list': {
		pagination?: SellsyPagination | null;
		data?: SellsySellsyParameterFragment58 | null;
	};
	'staffs.create': SellsySellsyParameterFragment82 | SellsyStaffRestrictedView;
	'staffs.deleteLicenses': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'staffs.get':
		| (SellsyActivityFragment14 & {
				_embed?:
					| ({
							/** Staff preferences */
							preferences?: {
								/** Staff timezone */
								timezone?: string | null;
								/** display phone number format */
								format_phone_number?: string | null;
								/** display date format */
								format_date?: string | null;
								/** display hour format */
								format_hour?: string | null;
								/** current currency for staff */
								currency?: string | null;
							} | null;
							/** Staff acl */
							acl?: {
								/** Is allowed to view companies */
								view_companies?: boolean | null;
								/** Is allowed to create companies */
								create_companies?: boolean | null;
								/** Is allowed to update companies */
								update_companies?: boolean | null;
								/** Is allowed to delete companies */
								delete_companies?: boolean | null;
								/** Is allowed to view individuals */
								view_individuals?: boolean | null;
								/** Is allowed to create individuals */
								create_individuals?: boolean | null;
								/** Is allowed to update individuals */
								update_individuals?: boolean | null;
								/** Is allowed to delete individuals */
								delete_individuals?: boolean | null;
								/** Is allowed to view clients */
								view_clients?: boolean | null;
								/** Is allowed to create clients */
								create_clients?: boolean | null;
								/** Is allowed to update clients */
								update_clients?: boolean | null;
								/** Is allowed to delete clients */
								delete_clients?: boolean | null;
								/** Is allowed to view prospects */
								view_prospects?: boolean | null;
								/** Is allowed to create prospects */
								create_prospects?: boolean | null;
								/** Is allowed to update prospects */
								update_prospects?: boolean | null;
								/** Is allowed to delete prospects */
								delete_prospects?: boolean | null;
								/** Is allowed to view suppliers */
								view_suppliers?: boolean | null;
								/** Is allowed to create suppliers */
								create_suppliers?: boolean | null;
								/** Is allowed to update suppliers */
								update_suppliers?: boolean | null;
								/** Is allowed to delete suppliers */
								delete_suppliers?: boolean | null;
								/** Is allowed to view contacts */
								view_contacts?: boolean | null;
								/** Is allowed to create contacts */
								create_contacts?: boolean | null;
								/** Is allowed to update contacts */
								update_contacts?: boolean | null;
								/** Is allowed to delete contacts */
								delete_contacts?: boolean | null;
								/** Is allowed to view opportunities */
								view_opportunities?: boolean | null;
								/** Is allowed to create opportunities */
								create_opportunities?: boolean | null;
								/** Is allowed to update opportunities */
								update_opportunities?: boolean | null;
								/** Is allowed to delete opportunities */
								delete_opportunities?: boolean | null;
								/** Is allowed to view estimates */
								view_estimates?: boolean | null;
								/** Is allowed to create estimates */
								create_estimates?: boolean | null;
								/** Is allowed to update estimates */
								update_estimates?: boolean | null;
								/** Is allowed to delete estimates */
								delete_estimates?: boolean | null;
								/** Is allowed to view phone calls */
								view_phone_calls?: boolean | null;
								/** Is allowed to create phone calls */
								create_phone_calls?: boolean | null;
								/** Is allowed to update phone calls */
								update_phone_calls?: boolean | null;
								/** Is allowed to delete phone calls */
								delete_phone_calls?: boolean | null;
								/** Is allowed to view document models */
								view_document_models?: boolean | null;
								/** Is allowed to create document models */
								create_document_models?: boolean | null;
								/** Is allowed to update document models */
								update_document_models?: boolean | null;
								/** Is allowed to delete document models */
								delete_document_models?: boolean | null;
								/** Is allowed to view invoices */
								view_invoices?: boolean | null;
								/** Is allowed to create invoices */
								create_invoices?: boolean | null;
								/** Is allowed to update invoices */
								update_invoices?: boolean | null;
								/** Is allowed to delete invoices */
								delete_invoices?: boolean | null;
								/** Is allowed to validate invoices */
								validate_invoices?: boolean | null;
								/** Is allowed to view credit notes */
								view_credit_notes?: boolean | null;
								/** Is allowed to create credit notes */
								create_credit_notes?: boolean | null;
								/** Is allowed to update credit notes */
								update_credit_notes?: boolean | null;
								/** Is allowed to delete credit notes */
								delete_credit_notes?: boolean | null;
								/** Is allowed to validate credit notes */
								validate_credit_notes?: boolean | null;
								/** Is allowed to view orders */
								view_orders?: boolean | null;
								/** Is allowed to create orders */
								create_orders?: boolean | null;
								/** Is allowed to update orders */
								update_orders?: boolean | null;
								/** Is allowed to delete orders */
								delete_orders?: boolean | null;
								/** Is allowed to view deliveries */
								view_deliveries?: boolean | null;
								/** Is allowed to view proformas */
								view_proformas?: boolean | null;
								/** Is allowed to view purchase invoices */
								view_purchase_invoices?: boolean | null;
								/** Is allowed to view purchase credit notes */
								view_purchase_credit_notes?: boolean | null;
								/** Is allowed to view purchase deliveries */
								view_purchase_deliveries?: boolean | null;
								/** Is allowed to view purchase orders */
								view_purchase_orders?: boolean | null;
								/** Is allowed to view items */
								view_items?: boolean | null;
								/** Is allowed to create items */
								create_items?: boolean | null;
								/** Is allowed to update items */
								update_items?: boolean | null;
								/** Is allowed to delete items */
								delete_items?: boolean | null;
								/** Is allowed to view payments */
								view_payments?: boolean | null;
								/** Is allowed to create payments */
								create_payments?: boolean | null;
								/** Is allowed to update payments */
								update_payments?: boolean | null;
								/** Is allowed to delete payments */
								delete_payments?: boolean | null;
								/** Is allowed to attach existing payments to objects */
								attach_payments?: boolean | null;
								/** Is allowed to view subscriptions */
								view_subscriptions?: boolean | null;
								/** Is allowed to create subscriptions */
								create_subscriptions?: boolean | null;
								/** Is allowed to update subscriptions */
								update_subscriptions?: boolean | null;
								/** Is allowed to delete subscriptions */
								delete_subscriptions?: boolean | null;
								/** Is allowed to view cashflow */
								view_cashflow?: boolean | null;
								/** Is allowed to create cashflow */
								create_cashflow?: boolean | null;
								/** Is allowed to view files */
								view_files?: boolean | null;
								/** Is allowed to attach files */
								attach_files?: boolean | null;
								/** Is allowed to delete files */
								delete_files?: boolean | null;
								/** Is allowed to view support tickets */
								view_tickets?: boolean | null;
								/** Is allowed to update email privacy */
								update_email_privacy?: boolean | null;
								/** Is allowed to use the Sellsy MCP */
								use_sellsy_mcp?: boolean | null;
							} | null;
							/** Staff licenses */
							licenses?: Array<{
								/** License identifier */
								id?: string | null;
								/** License code */
								code?: string | null;
								/** License is enabled */
								enabled?: boolean | null;
							}> | null;
							/** Staff preferences calendar */
							preferences_calendar?: {
								/** display calendar provider */
								provider?: string | null;
							} | null;
					  } & {
							profile?: {
								/** Profile id */
								id?: number | null;
								/** Profile name */
								name?: string | null;
								/** Indicates if this profile grants administrator privileges */
								is_administrator?: boolean | null;
							} | null;
					  } & {
							account?: {
								/** Numerical identifier referencing the account */
								id?: number | null;
								/** Identifier referencing the account */
								uuid?: string | null;
								/** Account's name */
								name?: string | null;
								/** Account's country code */
								country_code?: string | null;
								/** Created at (format at RFC3339) */
								created?: string | null;
							} | null;
					  } & {
							user?: {
								/** Identifier referencing the user */
								uuid?: string | null;
							} | null;
					  } & {
							/** Optional objects added through the embed parameter */
							subscriptions?: {
								cashflow?: {
									/** Cashflow plan */
									plan?: string | null;
									/** Trial end date */
									trial_end_date?: string | null;
								} | null;
								marketing?: {
									/** Marketing plan */
									plan?: string | null;
									/** Trial end date */
									trial_end_date?: string | null;
									/** Service start date */
									service_start_date?: string | null;
									/** Service end date */
									service_end_date?: string | null;
									/** Marketing options */
									options?: Array<{
										name?: string | null;
										quantity?: number | null;
										metadata?: {
											/** Marketing domains */
											domains?: Array<{
												sender_domain?: string | null;
												sub_domain?: string | null;
											}> | null;
										} | null;
									}> | null;
								} | null;
							} | null;
					  } & {
							intercom_hash?: {
								/** Web HMAC */
								web?: string | null;
								/** iOS HMAC */
								ios?: string | null;
								/** Android HMAC */
								android?: string | null;
							} | null;
					  } & {
							/** Optional objects added through the embed parameter */
							features?: {
								collaborative_sharing_suite?: boolean | null;
								map_listing?: boolean | null;
								payment_deadlines?: boolean | null;
								price_exceptions?: boolean | null;
								product_variations?: boolean | null;
								promotion_management?: boolean | null;
								sepa_export?: boolean | null;
							} | null;
					  })
					| null;
		  })
		| SellsyStaffRestrictedView;
	'staffs.list': {
		pagination?: SellsyPagination | null;
		data?: Array<
			SellsySellsyParameterFragment82 | SellsyStaffRestrictedView
		> | null;
	};
	'staffs.putLicenses': SellsyLicenseRead;
	'staffs.searchStaffs': {
		pagination?: SellsyPagination | null;
		data?: Array<
			SellsySellsyParameterFragment82 | SellsyStaffRestrictedView
		> | null;
	};
	'staffs.update':
		| (SellsyActivityFragment14 & {
				_embed?: SellsySellsyParameterFragment81 | null;
		  })
		| SellsyStaffRestrictedView;
	'subscriptions.create': SellsySubscriptionOne;
	'subscriptions.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.deletePaymentInstallments': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.get': SellsySubscriptionOne;
	'subscriptions.getPaymentInstallments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment90> | null;
	};
	'subscriptions.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySubscriptionOne> | null;
	};
	'subscriptions.patchPaymentInstallments': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.searchPaymentInstallments': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment90> | null;
	};
	'subscriptions.searchSubscriptions': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySubscriptionOne> | null;
	};
	'subscriptions.update': SellsySubscriptionOne;
	'subscriptions.updatePaymentInstallments': {
		/** Id of payment installment */
		id?: number | null;
		/** Status of payment installment */
		status?: string | null;
		/** Id of subscription */
		subscription_id?: number | null;
		/** Date of invoice generation */
		date?: string | null;
		/** Email sending configuration */
		sending?: {
			/** Once the invoice has been generated, from subscription payment install, if sending mode is automatic, email will be sent to all recipients, otherwise, if it's manual, email should be send manually */
			mode?: string | null;
		} | null;
		/** Document to use as a template for subscription payment installment */
		model?: {
			/** Template type */
			type?: string | null;
			/** Template id */
			id?: number | null;
		} | null;
		/** Objects linked to the subscription */
		related?: Array<{
			/** ID of related */
			id?: number | null;
			/** Type of related */
			type?: string | null;
		}> | null;
		/** Generated document, even if it's deleted */
		document?: {
			/** Type of document */
			type?: string | null;
			/** Id of document */
			id?: number | null;
			/** Status of the generated document. */
			status?: string | null;
			/** Number of the generated document. */
			number?: string | null;
			/** Last known e-invoicing lifecycle status of the generated document. Only set when the document was validated in the `einvoicing` flow, `null` otherwise. */
			lifecycle_status?: {
				/** Lifecycle status code: an AFNOR XP Z12-012 code, or a Sellsy-internal value outside the AFNOR range (`900` "Non acheminée": the platform could not route the document; `1000` "Non déposée": the deposit failed on our side). `0` while no status is known yet. */
				status?: number | null;
				/** Localized lifecycle status label */
				label?: string | null;
			} | null;
			/** Amounts of the generated document */
			amounts?: {
				/** Total amount including taxes */
				total_incl_tax?: string | null;
			} | null;
		} | null;
	};
	'tasks.create': SellsyTaskItem;
	'tasks.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': SellsyTaskItem;
	'tasks.getLabels': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyLabel> | null;
	};
	'tasks.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyTaskCollectionItem> | null;
	};
	'tasks.searchTasks': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyTaskCollectionItem> | null;
	};
	'tasks.update': SellsyTaskItem;
	'taxes.create': SellsySellsyParameterFragment73;
	'taxes.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'taxes.get': SellsySellsyParameterFragment73;
	'taxes.getAccountingCodes': {
		pagination?: SellsyPagination | null;
		data?: Array<{
			/** Id of tax */
			id?: number | null;
			/** Rate of tax */
			rate?: number | null;
			/** Label of tax */
			label?: string | null;
			/** accounting codes applied to debit vat */
			debit_vat?: {
				/** Accounting code for collected vat */
				collected_vat?: {
					/** Accounting code id for collected vat */
					id?: number | null;
					/** Accounting code for collected vat */
					code?: string | null;
				} | null;
				/** Accounting code for deductible vat */
				deductible_vat?: {
					/** Accounting code id for deductible vat */
					id?: number | null;
					/** Accounting code for deductible vat */
					code?: string | null;
				} | null;
			} | null;
			/** accounting codes applied to collection vat */
			collection_vat?: {
				/** Accounting code for collected vat */
				collected_vat?: {
					/** Accounting code id for collected vat */
					id?: number | null;
					/** Accounting code for collected vat */
					code?: string | null;
				} | null;
				/** Accounting code for deductible vat */
				deductible_vat?: {
					/** Accounting code id for deductible vat */
					id?: number | null;
					/** Accounting code for deductible vat */
					code?: string | null;
				} | null;
			} | null;
		}> | null;
	};
	'taxes.getTaxAccountingChart': SellsySellsyParameterFragment74;
	'taxes.list': {
		pagination?: SellsyPagination | null;
		data?: Array<
			SellsyCompanyPreferencesFragment72 & {
				_embed?: {
					/** Tax acl */
					acl?: {
						/** Tax rate can be updated */
						rate_can_be_updated?: boolean | null;
						/** Tax can be deleted */
						can_be_deleted?: boolean | null;
					} | null;
					/** Tax translations */
					translations?: Array<{
						/** Translation id */
						id?: number | null;
						/** Lang id */
						lang_id?: number | null;
						/** Translation value */
						value?: string | null;
					}> | null;
					/** Usage statistics for a non-compliant e-invoicing tax */
					non_compliant_usage?: {
						/** Number of products using this non-compliant tax */
						products?: number | null;
						/** Number of services using this non-compliant tax */
						services?: number | null;
						/** Number of shippings using this non-compliant tax */
						shippings?: number | null;
						/** Number of packagings using this non-compliant tax */
						packagings?: number | null;
						/** Number of rate categories using this non-compliant tax */
						rate_categories?: number | null;
						/** Number of models using this non-compliant tax */
						models?: number | null;
					} | null;
				} | null;
			}
		> | null;
	};
	'taxes.searchTaxes': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsySellsyParameterFragment73> | null;
	};
	'taxes.update': SellsySellsyParameterFragment73;
	'taxes.updateAccountingCodes': SellsySellsyParameterFragment74;
	'teams.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyTeam> | null;
	};
	'timeline.create': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyActivity> | null;
	};
	'units.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyUnit> | null;
	};
	'webhooks.create': SellsyWebhookReadItem;
	'webhooks.delete': {
		/** Sellsy accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': SellsyWebhookReadItem;
	'webhooks.getEvents': SellsyWebhookEventsList;
	'webhooks.list': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyWebhookReadItem> | null;
	};
	'webhooks.searchWebhooks': {
		pagination?: SellsyPagination | null;
		data?: Array<SellsyWebhookReadItem> | null;
	};
	'webhooks.update': SellsyWebhookReadItem;
};

export type SellsyOperationOutputs = {
	[Id in keyof SellsyDocumentedOutputs]:
		| SellsyDocumentedOutputs[Id]
		| ({
				success: true;
				rawResponse?: SellsyJsonValue;
				unconfirmedResponse?: true;
		  } & Partial<
				Record<Exclude<keyof SellsyDocumentedOutputs[Id], 'success'>, never>
		  >);
};
