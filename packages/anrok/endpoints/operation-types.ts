// Generated from Anrok's OpenAPI spec (https://apidocs.anrok.com/openapi.yaml,
// fetched 2026-12-11); anrok-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type AnrokJsonValue =
	| null
	| boolean
	| number
	| string
	| AnrokJsonValue[]
	| { [key: string]: AnrokJsonValue | undefined };

export const ANROK_OPERATION_IDS = [
	'address.resolve',
	'certificateRequests.create',
	'certificates.archive',
	'certificates.create',
	'certificates.get',
	'certificates.list',
	'customers.create',
	'customers.get',
	'customers.list',
	'filings.list',
	'filings.listTransactionIds',
	'filings.listTransactionsWithRates',
	'filings.removeTransactions',
	'productIdMappings.add',
	'productIdMappings.list',
	'productTaxCategories.list',
	'products.create',
	'products.get',
	'products.list',
	'taxIds.validate',
	'transactions.estimate',
	'transactions.get',
	'transactions.list',
	'transactions.negate',
	'transactions.upsert',
	'transactions.void',
] as const;

export type AnrokOperationId = (typeof ANROK_OPERATION_IDS)[number];

export type AnrokCustomerAddressInput = {
	/** The country's full name or 2-letter ISO code */
	country?: string | null;
	/** The "delivery line" of the address */
	line1?: string | null;
	/** City or town name */
	city?: string | null;
	/** Other principal subdivision (i.e. province, state, county) */
	region?: string | null;
	/** Postal code */
	postalCode?: string | null;
};

export type AnrokCustomerCertificateFileInput = {
	/** File name */
	name: string;
	/** Base64 encoded certificate image contents */
	contentsBase64: string;
};

export type AnrokCustomerCertificateJurisInput = {
	/** Jurisdiction ID for which this exemption should apply (US only). */
	jurisId:
		| 'us-AK'
		| 'us-AL'
		| 'us-AR'
		| 'us-AS'
		| 'us-AZ'
		| 'us-CA'
		| 'us-CO'
		| 'us-CT'
		| 'us-DC'
		| 'us-DE'
		| 'us-FL'
		| 'us-GA'
		| 'us-GU'
		| 'us-HI'
		| 'us-IA'
		| 'us-ID'
		| 'us-IL'
		| 'us-IN'
		| 'us-KS'
		| 'us-KY'
		| 'us-LA'
		| 'us-MA'
		| 'us-MD'
		| 'us-ME'
		| 'us-MI'
		| 'us-MN'
		| 'us-MO'
		| 'us-MP'
		| 'us-MS'
		| 'us-MT'
		| 'us-NC'
		| 'us-ND'
		| 'us-NE'
		| 'us-NH'
		| 'us-NJ'
		| 'us-NM'
		| 'us-NV'
		| 'us-NY'
		| 'us-OH'
		| 'us-OK'
		| 'us-OR'
		| 'us-PA'
		| 'us-PR'
		| 'us-RI'
		| 'us-SC'
		| 'us-SD'
		| 'us-TN'
		| 'us-TX'
		| 'us-UT'
		| 'us-VA'
		| 'us-VI'
		| 'us-VT'
		| 'us-WA'
		| 'us-WI'
		| 'us-WV'
		| 'us-WY';
	/** Registration ID for jurisdiction. This is used for display purposes only. */
	registrationId?: string;
	/** Expiration date of certificate in this jurisdiction */
	effectiveDateEndi?: string;
	/** Optional internal notes. This is used for display purposes only. */
	notes?: string;
};

/** The email address of the customer. This is used for display purposes only. */
export type AnrokCustomerEmailAddressInput = string;

/** The Anrok customer ID used to link transactions for the same customer and to look up tax exemption certificates for a customer. This is typically the billing system's customer ID with a prefix to disambiguate. - If customerId is provided without customerName, that customer object must already… */
export type AnrokCustomerIdInput = string;

export type AnrokCustomerLegacyUsOnlyAddressInput = {
	country: 'us';
	/** The "delivery line" of the address */
	line1?: string | null;
	/** The standard USPS format */
	city?: string | null;
	/** The standard USPS format */
	state?: string | null;
	/** The standard USPS format */
	zipCode?: string | null;
};

/** The name of the customer. This is used for display purposes only. */
export type AnrokCustomerNameInput = string;

/** The customer VAT registration number for a non-US country */
export type AnrokCustomerTaxIdInput = {
	/** This setting is purely metadata and does not affect tax calculation. */
	type: 'genericVatNumber' | 'euVrn';
	/** The customer VAT registration number for a non-US country */
	value: string;
};

export type AnrokFilingInfoFilterInput = {
	type?: 'filingInfo';
	/** Only return transactions that are associated with the specified filing. */
	value?: {
		filingAssociationStatus?: 'associated';
		jurisId?: string;
		jurisFilingId?: string;
	};
};

export type AnrokLastModifiedAfterFilterInput = {
	type?: 'lastModifiedAfter';
	/** Only return transactions that were last modified after this time in Anrok. Must be an ISO 8601 date-time in UTC. */
	value?: string;
};

/** Identifier for a product tax category (PTC), consisting of a `type` and `id`. A PTC may be one of the standard PTCs that Anrok provides or a custom PTC that has been created on your seller account. */
export type AnrokProductTaxCategoryIdInput = {
	/** Whether this PTC is one of Anrok's standard PTCs or a custom PTC defined on your seller account. */
	type: 'standard' | 'custom';
	/** The ID of the PTC. For a standard PTC, this is an Anrok internal identifier (for example, `saasBusiness`). For a custom PTC, this is the ID assigned when the PTC was created on the seller account. */
	id: string;
};

export type AnrokTransactionLineItemInput = {
	/** Optional identifier for the line item. This is saved by Anrok and returned in the response, but not used for anything by Anrok. */
	id?: string;
	/** A product ID that has already been defined in the Anrok UI (under "Product IDs"). This is used to determine whether the line item is taxable. */
	productExternalId: string;
	/** The sale price in the smallest denomination of the currency (e.g. cents or pennies). */
	amount: number;
	/** Whether the line item already includes tax in the amount. */
	isTaxIncludedInAmount?: boolean;
	/** The quantity of the line item, as a string (e.g. `3` or `0.5`). */
	quantity?: string;
};

export type AnrokCommonTransactionProperties = {
	/** The ID of the transaction. */
	id?: string | null;
	/** The timestamp when the transaction was created in Anrok. */
	anrokCreatedTime?: string | null;
	/** The timesstamp when the transaction was last modified in Anrok. */
	anrokModifiedTime?: string | null;
	/** The billing system that the transaction originated from, if any. */
	sourceBillingSystem?: {
		name?: string | null;
		integrationId?: string | null;
		/** The account ID in the source billing system that this integration is connected to, prefixed with the environment, e.g. `production:acct_1JSW342eZvKYlo2C` for a Stripe account. Use `integrationId` to tell integrations apart; this field adds context. Null for integration types without an external… */
		externalAccountId?: string | null;
		invoiceId?: string | null;
	} | null;
};

export type AnrokCreateEphemeralTransactionSuccess = {
	/** The total tax amount to collect from the customer, in the smallest denomination of the currency (e.g. cents or pennies). */
	taxAmountToCollect?: number | null;
	/** The tax amount to collect, pre-tax amount, and taxes by jurisdiction for each line item. Line items are returned in the same order they are received. */
	lineItems?: Array<{
		/** Identifier for the line item that was provided in the request. If no identifier was provided, this is null. */
		id?: string | null;
		/** The tax amount to collect for the line item, in the smallest denomination of the currency (e.g. cents or pennies). */
		taxAmountToCollect?: number | null;
		/** The pre-tax amount for the line item, in the smallest denomination of the currency (e.g. cents or pennies). */
		preTaxAmount?: string | null;
		/** For each jurisdiction, either a list of taxes for the line item, or a reason that the line item is not taxed. */
		jurises?: Array<{
			/** The ID of the jurisdiction. */
			id?: string | null;
			/** The name of the jurisdiction. */
			name?: string | null;
			/** A reason that the line item is not taxed, or null if it is taxed. */
			notTaxedReason?: AnrokNotTaxedReason | null;
			/** A list of taxes for the line item in the jurisdiction, or null if it is not taxed. */
			taxes?: Array<{
				/** The name or abbreviation of the tax type (e.g. "VAT" or "Tax"). */
				taxName?: string | null;
				/** The amount on which tax is calculated, in the smallest denomination of the currency (e.g. cents or pennies). */
				taxableAmount?: string | null;
				/** The amount of tax, in the smallest denomination of the currency (e.g. cents or pennies). */
				taxAmount?: string | null;
				/** The tax rate, between 0 and 1. Make sure to include the taxableAmount in your tax rate calculations. */
				taxRate?: string | null;
			}> | null;
		}> | null;
	}> | null;
	/** The total pre-tax amount for the transaction, in the smallest denomination of the currency (e.g. cents or pennies). */
	preTaxAmount?: string | null;
	/** For each jurisdiction, a summary of the reasons that the line items are not taxed, or null if some items are taxed. */
	jurisSummaries?: Array<{
		/** The ID of the jurisdiction. */
		id?: string | null;
		/** The name of the jurisdiction. */
		name?: string | null;
		/** A list of the distinct reasons that the line items are not taxed, or null if some items are taxed. */
		notTaxedReasons?: Array<AnrokNotTaxedReason> | null;
	}> | null;
	/** Notices required for invoices (e.g. reverse-charge notices, filing-amount disclosures, or VAT gross-up formulas) for non-US jurisdictions. Controlled by the API integration's tax compliance message configuration (on by default). Omitted for legacy API keys. When present, the value is a string if… */
	taxComplianceMessage?: string | null;
};

export type AnrokCreateOrUpdateTransactionSuccess = {
	/** The transaction version */
	version?: number | null;
} & AnrokCreateEphemeralTransactionSuccess;

export type AnrokCustomerAddress = {
	/** The country's full name or 2-letter ISO code */
	country?: string | null;
	/** The "delivery line" of the address */
	line1?: string | null;
	/** City or town name */
	city?: string | null;
	/** Other principal subdivision (i.e. province, state, county) */
	region?: string | null;
	/** Postal code */
	postalCode?: string | null;
};

export type AnrokCustomerCertificateJurisResponse = {
	/** Jurisdiction ID for which this exemption applies. */
	jurisId?: string | null;
	/** Registration ID for the jurisdiction. This is used for display purposes only. */
	registrationId?: string | null;
	/** Expiration date of the certificate in this jurisdiction. Null if the certificate has no expiration date in this jurisdiction. */
	effectiveDateEndi?: string | null;
	/** Optional internal notes. This is used for display purposes only. */
	notes?: string | null;
};

export type AnrokCustomerCertificateResponse = {
	/** The Anrok-assigned ID of the certificate. */
	id?: string | null;
	/** The current status of the certificate. - `active`: the certificate is valid. - `expiringSoon`: the certificate is valid but expires within 60 days in at least one jurisdiction. - `expired`: the certificate has expired in every jurisdiction it covers. - `archived`: the certificate has been archived. */
	status?: string | null;
	/** The Anrok customer ID of the customer the certificate belongs to. */
	customerId?: string | null;
	/** The name of the customer. */
	customerName?: string | null;
	/** The time at which the certificate was created in Anrok. */
	createdTime?: string | null;
	/** Effective date of the certificate. */
	effectiveDateBegin?: string | null;
	/** The earliest expiration date across all jurisdictions covered by the certificate. Null if no jurisdiction has an expiration date set. */
	expiryDate?: string | null;
	/** Certificate exemption number. */
	exemptionNumber?: string | null;
	/** Optional internal notes. */
	notes?: string | null;
	/** The type of exemption the certificate represents. Null if no type has been recorded. - `agricultural`: agricultural use. - `directPay`: direct pay permit. - `educational`: educational institution. - `energy`: energy-related exemption. - `governmentFederal`: federal government entity. -… */
	type?: string | null;
	/** The jurisdictions to which the certificate applies. */
	jurises?: Array<AnrokCustomerCertificateJurisResponse> | null;
};

/** The name of the customer. This is used for display purposes only. */
export type AnrokCustomerName = string;

export type AnrokCustomerResponse = {
	/** Your unique identifier for this customer. */
	id?: string | null;
	name?: AnrokCustomerName | null;
	/** The email address of the customer, if one has been provided. */
	emailAddress?: string | null;
};

/** A default product is assigned to transactions from an integration with line items whose external ID is not configured in Anrok. Default products are only returned when `includeDefaultProducts` is `true` in the request. */
export type AnrokDefaultProduct = AnrokProductBase & {
	productType?: string | null;
	/** The ID of the integration that this default product belongs to. */
	defaultForSellerIntegrationId?: string | null;
	/** The line item type that this default product applies to (either `product` or `shipping`). */
	defaultForLineItemType?: string | null;
};

/** Summary of the tax amount due and tax ID validation for a jurisdiction. */
export type AnrokJurisSummary = {
	/** The ID of the jurisdiction. */
	id?: string | null;
	/** The name of the jurisdiction. */
	name?: string | null;
	/** The pre-tax amount in the smallest denomination of the currency (e.g. cents or pennies). */
	preTaxAmount?: string | null;
	taxAmountDue?: AnrokTaxAmountDue | null;
	taxIdValidation?: {
		/** The tax IDs that were processed. */
		processedTaxIds?: Array<{
			/** The tax ID. */
			taxId?: string | null;
			/** Whether the tax ID is valid. */
			isValid?: boolean | null;
		}> | null;
	} | null;
};

/** Line item details */
export type AnrokLineItem = {
	/** The ID of the line item in the source billing system, if available. */
	id?: string | null;
	product?: {
		/** The internal ID of the product. */
		internalId?: string | null;
		/** The external ID of the product. */
		externalId?: string | null;
		/** The name of the product. */
		name?: string | null;
		/** The tax category of the product. */
		productTaxCategory?: {
			/** The type of the product tax category. */
			type?: string | null;
			/** The ID of the product tax category. */
			id?: string | null;
			/** The name of the product tax category. */
			name?: string | null;
		} | null;
	} | null;
	/** The quantity of the line item. */
	quantity?: string | null;
	/** The unit price of the line item in the smallest denomination of the currency (e.g. cents or pennies). */
	unitPrice?: string | null;
	/** The input amount of the line item in the smallest denomination of the currency (e.g. cents or pennies). */
	inputAmount?: number | null;
	/** The pre-tax amount of the line item in the smallest denomination of the currency (e.g. cents or pennies). */
	preTaxAmount?: string | null;
	taxAmountDue?: AnrokTaxAmountDue | null;
	jurises?: Array<{
		/** The name of the jurisdiction. */
		name?: string | null;
		/** The ID of the jurisdiction. */
		id?: string | null;
		calc?:
			| (
					| {
							/** Whether the seller is remitting tax to the jurisdiction. */
							isRemitting?: boolean | null;
							/** The taxes for each line item for the jurisdiction. */
							taxes?: Array<AnrokLineItemJurisTax> | null;
					  }
					| {
							/** Whether the seller is remitting tax to the jurisdiction. */
							isRemitting?: boolean | null;
							/** The taxes for each line item for the jurisdiction if the seller were remitting tax. */
							taxesIfWereRemitting?: Array<AnrokLineItemJurisTax> | null;
					  }
			  )
			| null;
	}> | null;
};

/** Taxes for a line item for a jurisdiction or region. */
export type AnrokLineItemJurisTax = {
	/** The ID of the jurisdiction or region. */
	id?: string | null;
	/** The name of the jurisdiction or region. */
	name?: string | null;
	/** The non-taxable amount of the line item in the smallest denomination of the currency (e.g. cents or pennies). */
	nonTaxableAmount?: string | null;
	exemptions?: Array<{
		/** The reason for the exemption. */
		reason?: string | null;
		/** The amount of the exemption in the smallest denomination of the currency (e.g. cents or pennies). */
		amount?: string | null;
	}> | null;
	/** The taxable amount of the line item in the smallest denomination of the currency (e.g. cents or pennies). */
	taxableAmount?: string | null;
	/** The tax rate. */
	rate?: string | null;
	/** The tax amount of the line item in the smallest denomination of the currency (e.g. cents or pennies). */
	taxAmount?: {
		/** The inclusive tax amount in the smallest denomination of the currency (e.g. cents or pennies). */
		inclusive?: string | null;
		/** The exclusive tax amount in the smallest denomination of the currency (e.g. cents or pennies). */
		exclusive?: string | null;
	} | null;
};

export type AnrokNormalTransactionBody = {
	/** The date that this transaction occurred, for accounting purposes. */
	accountingDate?: string | null;
	/** The date to use for tax calculations. */
	taxDate?: string | null;
	/** Three letter ISO currency code (case insensitive). */
	currencyCode?: string | null;
	customer?: {
		/** The Anrok customer ID. */
		id?: string | null;
		/** The name of the customer. */
		name?: string | null;
	} | null;
	addresses?: Array<{
		address?: AnrokCustomerAddress | null;
	}> | null;
	/** The input amount in the smallest denomination of the currency (e.g. cents or pennies). */
	inputAmount?: number | null;
	/** The pre-tax amount in the smallest denomination of the currency (e.g. cents or pennies). */
	preTaxAmount?: string | null;
	taxAmountDue?: (AnrokTaxAmountDue & AnrokJsonValue) | null;
	taxAmountAdded?: {
		/** The expected tax amount to add in the smallest denomination of the currency (e.g. cents or pennies). */
		expected?: number | null;
		/** The tax amount that Anrok saw was added in the smallest denomination of the currency (e.g. cents or pennies). */
		seen?: number | null;
	} | null;
	/** The expected total amount of the invoice in the smallest denomination of the currency (e.g. cents or pennies). */
	invoiceTotalAmountExpected?: number | null;
	jurisSummaries?: Array<AnrokJurisSummary & AnrokJsonValue> | null;
	lineItems?: Array<AnrokLineItem & AnrokJsonValue> | null;
};

/** Normal transaction */
export type AnrokNormalTransactionResponse = {
	type?: string | null;
} & AnrokCommonTransactionProperties & {
		body?: AnrokNormalTransactionBody | null;
	};

export type AnrokNotTaxedReason = {
	/** The reason a line item is not taxed. */
	type?: string | null;
	/** The detailed reason for an exemption. Only set when the type is 'exempt'. */
	reason?: {
		type?: string | null;
	} | null;
};

export type AnrokProductBase = {
	/** The product's display name. */
	name?: string | null;
	/** The product's description. Empty string if no description has been set. */
	description?: string | null;
	/** The identifier for the product's product tax category (PTC). */
	taxCategoryId?: AnrokProductTaxCategoryId | null;
	/** The display name of the product's product tax category (PTC). */
	taxCategoryName?: string | null;
	/** The time at which the product was created in Anrok. */
	createdTime?: string | null;
	/** The type of product. A `regular` product corresponds to a product from your billing system with an external ID. A `default` product is assigned to transactions from an integration with line items whose external ID is not configured in Anrok. */
	productType?: string | null;
};

/** A product in your Anrok account. The shape depends on `productType`. `regular` products include an `externalId`; `default` products include `defaultForSellerIntegrationId` and `defaultForLineItemType`. */
export type AnrokProductResponse = AnrokRegularProduct | AnrokDefaultProduct;

/** Identifier for a product tax category (PTC), consisting of a `type` and `id`. A PTC may be one of the standard PTCs that Anrok provides or a custom PTC that has been created on your seller account. */
export type AnrokProductTaxCategoryId = {
	/** Whether this PTC is one of Anrok's standard PTCs or a custom PTC defined on your seller account. */
	type?: string | null;
	/** The ID of the PTC. For a standard PTC, this is an Anrok internal identifier (for example, `saasBusiness`). For a custom PTC, this is the ID assigned when the PTC was created on the seller account. */
	id?: string | null;
};

/** A regular product, created in your Anrok account and identified by an external ID. */
export type AnrokRegularProduct = AnrokProductBase & {
	productType?: string | null;
	/** Your unique external ID for the product. */
	externalId?: string | null;
};

export type AnrokResolveAddressSuccess = {
	/** The resolved customer address. For addresses in the United States and Canada the full address is returned; for all other countries only the country is populated. */
	resolvedAddress?: AnrokCustomerAddress | null;
	/** The taxable jurisdiction(s) the address resolves to. */
	jurisdictions?: Array<{
		/** The jurisdiction's unique identifier. */
		id?: string | null;
		/** A user-friendly name for the jurisdiction. */
		name?: string | null;
	}> | null;
};

/** The tax amount due in the smallest denomination of the currency (e.g. cents or pennies). */
export type AnrokTaxAmountDue = {
	/** The inclusive tax amount in the smallest denomination of the currency (e.g. cents or pennies). */
	inclusive?: string | null;
	/** The exclusive tax amount in the smallest denomination of the currency (e.g. cents or pennies). */
	exclusive?: string | null;
	/** The total tax amount in the smallest denomination of the currency (e.g. cents or pennies). */
	total?: string | null;
};

export type AnrokValidateTaxIdSuccess = {
	/** List of applicable taxable jurisdictions that require tax ID collection/validation based on the customer address. */
	jurises?: Array<{
		/** A user-friendly name for the jurisdiction. */
		name?: string | null;
		/** List of applicable tax IDs to collect/validate for the jurisdiction. */
		taxIdNames?: {
			/** A user-friendly tax ID name. */
			name?: string | null;
			/** The tax ID abbreviation (if any). */
			abbreviation?: string | null;
		} | null;
		/** A list of tax IDs from the API request that are valid in the jurisdiction. */
		validTaxIds?: Array<{
			/** The valid tax ID(s) from the request. */
			value?: string | null;
		}> | null;
	}> | null;
};

/** Voided transaction */
export type AnrokVoidedTransactionResponse = {
	type?: string | null;
} & AnrokCommonTransactionProperties;

export type AnrokOperationInputs = {
	'address.resolve': {
		/** The country's full name or 2-letter ISO code */
		country?: string | null;
		/** The "delivery line" of the address */
		line1?: string | null;
		/** City or town name */
		city?: string | null;
		/** Other principal subdivision (i.e. province, state, county) */
		region?: string | null;
		/** Postal code */
		postalCode?: string | null;
	};
	'certificateRequests.create': {
		customerId: AnrokCustomerIdInput;
		customerName?: AnrokCustomerNameInput;
		/** The email address of the customer contact to send the certificate request to. */
		emailAddress: string;
		/** Whether to email the certificate request to the recipient. If `false`, the request is created but no email is sent — you can share the resulting `requestLink` directly. */
		sendEmail?: boolean;
		/** Whether to automatically approve the certificate once the customer submits it, instead of leaving the submission pending review in the Anrok dashboard. If a submission cannot be approved automatically, it falls back to the standard review flow. */
		autoApprove?: boolean;
	};
	'certificates.archive': {
		/** ID of the certificate. */
		certificateId: string;
	};
	'certificates.create': {
		customerId: AnrokCustomerIdInput;
		customerName?: AnrokCustomerNameInput;
		/** Effective date of certificate */
		effectiveDateBegin: string;
		/** Certificate exemption number. This is used for display purposes only. */
		exemptionNumber?: string;
		/** Optional internal notes. */
		notes?: string;
		/** The type of exemption the certificate represents. If omitted or null, no type is recorded. - `agricultural`: agricultural use. - `directPay`: direct pay permit. - `educational`: educational institution. - `energy`: energy-related exemption. - `governmentFederal`: federal government entity. -… */
		type?:
			| 'agricultural'
			| 'directPay'
			| 'educational'
			| 'energy'
			| 'governmentFederal'
			| 'governmentOther'
			| 'governmentState'
			| 'healthcare'
			| 'manufacturing'
			| 'nativeAmericanTribal'
			| 'nonprofit'
			| 'other'
			| 'religious'
			| 'resale'
			| 'researchDevelopment'
			| null;
		certificateFile: AnrokCustomerCertificateFileInput;
		/** Jurisdictions for which certificate applies */
		jurises: Array<AnrokCustomerCertificateJurisInput>;
	};
	'certificates.get': {
		/** ID of the certificate. */
		certificateId: string;
	};
	'certificates.list': {
		/** The filter to apply to the returned certificates. Cannot be provided together with `cursor`. */
		filter?: {
			/** Only return certificates belonging to this customer. */
			customerId?: string;
			/** Only return certificates with this status. If omitted, certificates of all statuses are returned. */
			status?: 'active' | 'expiringSoon' | 'expired' | 'archived';
		};
		/** The maximum number of certificates to return. */
		limit?: number;
		/** The cursor to use for pagination. This is the value of the `nextCursor` field returned from the previous page. Cannot be provided together with `filter`. */
		cursor?: string;
	};
	'customers.create': {
		/** Your unique identifier for this customer. This must exactly match the customer ID that your billing system or integration will send on transactions, so that the customer's transactions and exemption certificates link up. For Anrok-native billing integrations, customer IDs are prefixed with the… */
		id: string;
		name: AnrokCustomerNameInput;
		/** Optional email address of the customer. */
		emailAddress?: string | null;
	};
	'customers.get': {
		/** The customer ID. URL-encode the ID if it contains special characters such as `:` or `/`. */
		customerId: string;
	};
	'customers.list': {
		/** The maximum number of customers to return. */
		limit?: number;
		/** The cursor to use for pagination. This is the value of the `nextCursor` field returned from the previous page. */
		cursor?: string;
	};
	'filings.list': {
		/** The filter to apply to the returned filings. */
		filter?: {
			/** The jurisdiction to filter by. */
			jurisId?: string;
			/** The filing period end date range to filter by. */
			periodEndDateRangeInclusive?: string;
		};
		/** The maximum number of filings to return. */
		limit?: number;
		/** The cursor to use for pagination. This is the value of the `nextCursor` field returned from the previous page. */
		cursor?: string;
	};
	'filings.listTransactionIds': {
		/** The ID of the jurisdiction of the filing. */
		jurisId: string;
		/** The ID of the filing. This is a unique identifier for the filing within the jurisdiction. */
		jurisFilingId: string;
		/** The maximum number of transaction IDs to return. */
		limit?: number;
		/** The cursor to use for pagination. This is the value of the `nextCursor` field returned from the previous page. */
		cursor?: string;
	};
	'filings.listTransactionsWithRates': {
		/** The ID of the jurisdiction of the filing. */
		jurisId: string;
		/** The ID of the filing. This is a unique identifier for the filing within the jurisdiction. */
		jurisFilingId: string;
		/** The maximum number of transactions with conversion rates to return. */
		limit?: number;
		/** The cursor to use for pagination. This is the value of the `nextCursor` field returned from the previous page. */
		cursor?: string;
	};
	'filings.removeTransactions': {
		/** The ID of the jurisdiction of the filing. */
		jurisId: string;
		/** The ID of the filing. This is a unique identifier for the filing within the jurisdiction. */
		jurisFilingId: string;
		/** IDs of the transactions to remove from the filing. Must contain between 1 and 100 IDs. */
		transactionIds: Array<string>;
	};
	'productIdMappings.add': {
		/** Your unique integration ID. */
		integrationId: string;
		/** Source product ID from billing system. */
		sourceId: string;
		/** Target product ID on Anrok. This product must already exist in Anrok. */
		targetId: string;
		/** Whether this request should override an existing `sourceId` mapping. */
		shouldOverwrite?: boolean;
	};
	'productIdMappings.list': {
		/** Your unique integration ID. */
		integrationId: string;
	};
	'productTaxCategories.list': Record<string, never>;
	'products.create': {
		/** Your unique identifier for this product. The external ID may contain only alphanumeric characters, spaces, and `.-_:`. It must not contain leading or trailing spaces or consecutive spaces. */
		externalId: string;
		/** Identifier for the product tax category (PTC), consisting of a `type` and `id`, to assign to this product. A PTC may be one of the standard PTCs that Anrok provides or a custom PTC that has been created on your seller account. Use the [List product tax categories… */
		taxCategoryId: AnrokProductTaxCategoryIdInput;
		/** The product's display name. */
		name: string;
		/** Optional description of the product. */
		description?: string | null;
	};
	'products.get': {
		/** The external ID of the product. */
		externalId: string;
	};
	'products.list': {
		/** The maximum number of products to return. */
		limit?: number;
		/** The cursor to use for pagination. This is the value of the `nextCursor` field returned from the previous page. */
		cursor?: string;
		/** Whether to include default products and default shipping products from any integrations in the response. When `false`, only regular products are returned. */
		includeDefaultProducts?: boolean;
	};
	'taxIds.validate': {
		/** The customer address. This address determines the applicable taxable jurisdictions for the customer. If the provided address cannot be resolved to a taxable jurisdiction with high confidence Anrok will return customerAddressCouldNotResolve. */
		customerAddress: AnrokCustomerAddressInput;
		/** The tax IDs to validate. */
		customerTaxIds: Array<{
			/** The tax ID to validate. */
			value: string;
		}>;
	};
	'transactions.estimate': {
		/** The line items in the transaction. */
		lineItems: Array<AnrokTransactionLineItemInput>;
		/** Three letter ISO currency code (case insensitive). */
		currencyCode: string;
		/** The address where the product will be delivered or used. This address determines the taxing jurisdictions and rates for destination-based sourcing. For SaaS companies, this is typically the billing address. All address fields are optional: fields can be omitted or have null value, but empty… */
		customerAddress:
			| AnrokCustomerAddressInput
			| AnrokCustomerLegacyUsOnlyAddressInput;
		customerName?: AnrokCustomerNameInput;
		customerEmailAddress?: AnrokCustomerEmailAddressInput;
		/** Tax IDs for the customer receiving the product */
		customerTaxIds?: Array<AnrokCustomerTaxIdInput>;
		/** Optional. The address where the product will be shipped from. Some jurisdictions calculate taxes based on the ship-from address. Defaults to your Anrok business address if omitted. */
		shipFromAddress?:
			| AnrokCustomerAddressInput
			| AnrokCustomerLegacyUsOnlyAddressInput;
		/** The date that this transaction occurred, for accounting purposes. Accounting date will typically correspond to the invoice date. This is used to determine which tax return the transaction belongs to. */
		accountingDate?: string;
		/** The time that this transaction occurred, for accounting purposes. If `accountingDate` is not provided, `accountingTime` is required to compute an accounting date for the transaction. */
		accountingTime?: string;
		/** A “tz database” string used to compute an accounting date from the request's `accountingTime`. The request cannot provide both an `accountingDate` and an `accountingTimeZone`. If `accountingTime` is provided without specifying an `accountingTimeZone`, the time zone configured on the seller… */
		accountingTimeZone?:
			| 'UTC'
			| 'America/New_York'
			| 'America/Chicago'
			| 'America/Denver'
			| 'America/Los_Angeles'
			| 'America/Anchorage'
			| 'Pacific/Honolulu'
			| 'Australia/Perth'
			| 'Australia/Adelaide'
			| 'Australia/Darwin'
			| 'Australia/Brisbane'
			| 'Australia/Sydney'
			| 'America/Halifax'
			| 'America/Toronto'
			| 'America/Winnipeg'
			| 'America/Regina'
			| 'America/Edmonton'
			| 'America/Vancouver'
			| 'Europe/Berlin'
			| 'Europe/Brussels'
			| 'Europe/Dublin'
			| 'Europe/Helsinki'
			| 'Europe/London'
			| 'Europe/Paris'
			| 'Europe/Rome'
			| 'Europe/Stockholm'
			| 'Asia/Tokyo'
			| 'Asia/Singapore';
		/** The date to use for tax calculations. If omitted, Anrok will use the accounting date. */
		taxDate?: string;
		/** Optional. A human-readable ID for the transaction. This is typically the invoice number displayed in your billing system. */
		userFriendlyId?: string;
		/** Optional. The total amount of tax already on this invoice, in the smallest denomination of the currency (e.g. cents). Not used for tax calculation; Anrok compares this against the tax it calculates in order to track tax discrepancies. If omitted, Anrok does not calculate tax discrepancies. */
		taxAmountAdded?: number;
		/** The Anrok customer ID used to link transactions for the same customer and to look up tax exemption certificates for a customer. This is typically the billing system's customer ID with a prefix to disambiguate. - If customerId is provided without customerName, that customer object must already… */
		customerId?: string;
	};
	'transactions.get': {
		/** ID of the transaction. */
		transactionId: string;
	};
	'transactions.list': {
		/** The filter to apply to the returned transactions. */
		filter?: AnrokLastModifiedAfterFilterInput | AnrokFilingInfoFilterInput;
		/** The maximum number of transactions to return. */
		limit?: number;
		/** The cursor to use for pagination. This is the value of the `nextCursor` field returned from the previous page. */
		cursor?: string;
	};
	'transactions.negate': {
		/** The ID of the transaction you want to negate. */
		originalTransactionId: string;
		/** The ID for the new negated transaction. */
		newTransactionId: string;
		/** The expected transaction version. The refund will fail if this is not the latest version of the transaction. */
		originalTransactionExpectedVersion?: number;
	};
	'transactions.upsert': {
		/** The line items in the transaction. */
		lineItems: Array<AnrokTransactionLineItemInput>;
		/** Three letter ISO currency code (case insensitive). */
		currencyCode: string;
		/** The address where the product will be delivered or used. This address determines the taxing jurisdictions and rates for destination-based sourcing. For SaaS companies, this is typically the billing address. All address fields are optional: fields can be omitted or have null value, but empty… */
		customerAddress:
			| AnrokCustomerAddressInput
			| AnrokCustomerLegacyUsOnlyAddressInput;
		customerName?: AnrokCustomerNameInput;
		customerEmailAddress?: AnrokCustomerEmailAddressInput;
		/** Tax IDs for the customer receiving the product */
		customerTaxIds?: Array<AnrokCustomerTaxIdInput>;
		/** Optional. The address where the product will be shipped from. Some jurisdictions calculate taxes based on the ship-from address. Defaults to your Anrok business address if omitted. */
		shipFromAddress?:
			| AnrokCustomerAddressInput
			| AnrokCustomerLegacyUsOnlyAddressInput;
		/** The date that this transaction occurred, for accounting purposes. Accounting date will typically correspond to the invoice date. This is used to determine which tax return the transaction belongs to. */
		accountingDate?: string;
		/** The time that this transaction occurred, for accounting purposes. If `accountingDate` is not provided, `accountingTime` is required to compute an accounting date for the transaction. */
		accountingTime?: string;
		/** A “tz database” string used to compute an accounting date from the request's `accountingTime`. The request cannot provide both an `accountingDate` and an `accountingTimeZone`. If `accountingTime` is provided without specifying an `accountingTimeZone`, the time zone configured on the seller… */
		accountingTimeZone?:
			| 'UTC'
			| 'America/New_York'
			| 'America/Chicago'
			| 'America/Denver'
			| 'America/Los_Angeles'
			| 'America/Anchorage'
			| 'Pacific/Honolulu'
			| 'Australia/Perth'
			| 'Australia/Adelaide'
			| 'Australia/Darwin'
			| 'Australia/Brisbane'
			| 'Australia/Sydney'
			| 'America/Halifax'
			| 'America/Toronto'
			| 'America/Winnipeg'
			| 'America/Regina'
			| 'America/Edmonton'
			| 'America/Vancouver'
			| 'Europe/Berlin'
			| 'Europe/Brussels'
			| 'Europe/Dublin'
			| 'Europe/Helsinki'
			| 'Europe/London'
			| 'Europe/Paris'
			| 'Europe/Rome'
			| 'Europe/Stockholm'
			| 'Asia/Tokyo'
			| 'Asia/Singapore';
		/** The date to use for tax calculations. If omitted, Anrok will use the accounting date. */
		taxDate?: string;
		/** Optional. A human-readable ID for the transaction. This is typically the invoice number displayed in your billing system. */
		userFriendlyId?: string;
		/** Optional. The total amount of tax already on this invoice, in the smallest denomination of the currency (e.g. cents). Not used for tax calculation; Anrok compares this against the tax it calculates in order to track tax discrepancies. If omitted, Anrok does not calculate tax discrepancies. */
		taxAmountAdded?: number;
		customerId?: AnrokCustomerIdInput;
		/** The ID of the new transaction. This must be unique across the entire seller account. This is typically the billing system's invoice ID with some prefix to disambiguate different systems. */
		id: string;
	};
	'transactions.void': {
		/** ID of the transaction. */
		transactionId: string;
		/** The expected transaction version. The void will fail if this is not the latest version of the transaction. */
		transactionExpectedVersion?: number;
	};
};

type AnrokDocumentedOutputs = {
	'address.resolve': AnrokResolveAddressSuccess;
	'certificateRequests.create': {
		/** The Anrok-assigned ID of the certificate request. */
		requestId?: string | null;
		/** The URL the customer can use to upload their certificate. */
		requestLink?: string | null;
	};
	'certificates.archive': Record<string, AnrokJsonValue>;
	'certificates.create': {
		/** Certificate ID */
		id?: string | null;
	};
	'certificates.get': AnrokCustomerCertificateResponse;
	'certificates.list': {
		/** The list of certificates. */
		certificates?: Array<AnrokCustomerCertificateResponse> | null;
		/** The cursor to use to fetch the next page of results. Null if there are no more pages. */
		nextCursor?: string | null;
		/** Whether there are more certificates available beyond this page. */
		hasMore?: boolean | null;
	};
	'customers.create': Record<string, AnrokJsonValue>;
	'customers.get': AnrokCustomerResponse;
	'customers.list': {
		/** The list of customers, in ascending customer ID order. */
		customers?: Array<AnrokCustomerResponse> | null;
		/** The cursor to use to fetch the next page of results. Null if there are no more pages. */
		nextCursor?: string | null;
		/** Whether there are more customers available beyond this page. */
		hasMore?: boolean | null;
	};
	'filings.list': {
		/** The list of filings. */
		filings?: Array<{
			/** The ID of the jurisdiction. */
			jurisId?: string | null;
			/** The ID of the filing. This is a unique identifier for the filing within the jurisdiction. */
			jurisFilingId?: string | null;
			/** The name of the filing. */
			name?: string | null;
			/** Whether the filing is automatically updated based on transaction changes. This is determined based on the status of the filing. For example, a transaction may be automatically added to or removed from a filing if the transaction's accounting date changes while the filing is "open". However, the… */
			isAutomaticallyUpdatedForTransactionChanges?: boolean | null;
			/** Whether the filing has been filed. */
			isFiled?: boolean | null;
			/** The period of the filing. */
			period?: {
				/** The beginning date of the filing period. */
				begin?: string | null;
				/** The end date of the filing period (inclusive). */
				endInclusive?: string | null;
			} | null;
		}> | null;
		/** The cursor to use for pagination. */
		nextCursor?: string | null;
		/** Whether there are more filings to fetch. */
		hasMore?: boolean | null;
	};
	'filings.listTransactionIds': {
		/** The IDs of the transactions included in the filing, ordered by the transaction's accounting date. */
		transactionIds?: Array<string> | null;
		/** The cursor to use to fetch the next page of transaction IDs. This is null when there are no more transaction IDs to fetch. */
		nextCursor?: string | null;
	};
	'filings.listTransactionsWithRates': {
		/** The transactions included in the filing, each with the currency conversion rate used, ordered by the transaction's accounting date. */
		transactionsWithConversionRates?: Array<{
			/** The ID of the transaction. */
			id?: string | null;
			/** The three letter ISO currency code of the transaction. */
			fromCurrency?: string | null;
			/** The three letter ISO currency code of the filing. */
			toCurrency?: string | null;
			/** The conversion rate used to convert amounts from the transaction currency to the filing currency, as a decimal number formatted as a string. This is null when the transaction currency is the same as the filing currency and no conversion was applied. */
			rate?: string | null;
		}> | null;
		/** The cursor to use to fetch the next page of transactions with conversion rates. This is null when there are no more transactions to fetch. */
		nextCursor?: string | null;
	};
	'filings.removeTransactions': {
		/** One entry per requested transaction ID, in request order. */
		transactions?: Array<{
			/** The transaction ID. */
			id?: string | null;
			/** `removed` if the transaction was removed from the filing; `error` if it could not be removed. */
			status?: string | null;
			/** Present only when `status` is `error`. `notFound` means the transaction was not in this filing (unknown, already removed, or in a different filing). */
			reason?: string | null;
		}> | null;
	};
	'productIdMappings.add': Record<string, AnrokJsonValue>;
	'productIdMappings.list': Array<Record<string, string>>;
	'productTaxCategories.list': {
		/** The list of all available product tax categories. */
		productTaxCategories?: Array<{
			id?: AnrokProductTaxCategoryId | null;
			/** The display name of the product tax category. */
			name?: string | null;
		}> | null;
	};
	'products.create': Record<string, AnrokJsonValue>;
	'products.get': {
		/** The product's external ID. */
		externalId?: string | null;
		/** The identifier for the product's product tax category (PTC). */
		taxCategoryId?: AnrokProductTaxCategoryId | null;
		/** The product's display name. */
		name?: string | null;
		/** The product's description. Empty string if no description has been set. */
		description?: string | null;
	};
	'products.list': {
		/** The list of products, in descending order of creation time (`createdTime`). */
		products?: Array<AnrokProductResponse> | null;
		/** The cursor to use to fetch the next page of results. Null if there are no more pages. */
		nextCursor?: string | null;
		/** Whether there are more products available beyond this page. */
		hasMore?: boolean | null;
	};
	'taxIds.validate': AnrokValidateTaxIdSuccess;
	'transactions.estimate': AnrokCreateEphemeralTransactionSuccess;
	'transactions.get': {
		/** The version of the transaction. Incremented each time the transaction is updated. */
		version?: number | null;
	} & (AnrokNormalTransactionResponse | AnrokVoidedTransactionResponse);
	'transactions.list': {
		/** The list of transactions. */
		transactions?: Array<
			AnrokNormalTransactionResponse | AnrokVoidedTransactionResponse
		> | null;
		/** The cursor to use for pagination. */
		nextCursor?: string | null;
		/** Whether there are more transactions to fetch. */
		hasMore?: boolean | null;
	};
	'transactions.negate': Record<string, AnrokJsonValue>;
	'transactions.upsert': AnrokCreateOrUpdateTransactionSuccess;
	'transactions.void': Record<string, AnrokJsonValue>;
};

export type AnrokCompletedResponse = {
	success: true;
	status: number;
	body?: unknown;
};
export type AnrokOperationOutputs = {
	[Id in AnrokOperationId]: AnrokDocumentedOutputs[Id] | AnrokCompletedResponse;
};
