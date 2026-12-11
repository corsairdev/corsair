// Generated from ExactOnline's OpenAPI spec (https://start.exactonline.nl/docs/HlpRestAPIResourcesDetails.aspx?name=CRMAccounts,
// fetched 2026-12-11); exactonline-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ExactOnlineJsonValue =
	| null
	| boolean
	| number
	| string
	| ExactOnlineJsonValue[]
	| { [key: string]: ExactOnlineJsonValue | undefined };

export const EXACTONLINE_OPERATION_IDS = [
	'accounts.create',
	'accounts.delete',
	'accounts.get',
	'accounts.list',
	'accounts.update',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.update',
	'glAccounts.create',
	'glAccounts.delete',
	'glAccounts.get',
	'glAccounts.list',
	'glAccounts.update',
	'items.create',
	'items.delete',
	'items.get',
	'items.list',
	'items.update',
	'salesInvoiceLines.create',
	'salesInvoiceLines.delete',
	'salesInvoiceLines.get',
	'salesInvoiceLines.list',
	'salesInvoiceLines.update',
	'salesInvoices.create',
	'salesInvoices.delete',
	'salesInvoices.get',
	'salesInvoices.list',
	'salesInvoices.update',
	'webhookSubscriptions.create',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.get',
	'webhookSubscriptions.list',
	'webhookSubscriptions.update',
] as const;

export type ExactOnlineOperationId = (typeof EXACTONLINE_OPERATION_IDS)[number];

export type ExactOnlineOperationInputs = {
	'accounts.create': {
		division: number;
		/** Reference to the accountant of the customer. Conditions: The referred accountant must have value > 0 in the field IsAccountant */
		Accountant?: string | null;
		/** ID of the account manager */
		AccountManager?: string | null;
		/** Reference to Activity sector of the account */
		ActivitySector?: string | null;
		/** Reference to Activity sub-sector of the account */
		ActivitySubSector?: string | null;
		/** Visit address first line */
		AddressLine1?: string | null;
		/** Visit address second line */
		AddressLine2?: string | null;
		/** Visit address third line */
		AddressLine3?: string | null;
		/** Automatically create entries for complete entry proposals */
		AutomaticProcessProposedEntry?: number | null;
		/** Indicates if the account is blocked */
		Blocked?: boolean | null;
		/** Reference to the business type of the account */
		BusinessType?: string | null;
		/** Indicates the default for the possibility to drop ship when an item is linked to a supplier */
		CanDropShip?: boolean | null;
		/** Chamber of commerce number */
		ChamberOfCommerce?: string | null;
		/** Visit address City */
		City?: string | null;
		/** Account classification 1 */
		Classification1?: string | null;
		/** Account classification 2 */
		Classification2?: string | null;
		/** Account classification 3 */
		Classification3?: string | null;
		/** Account classification 4 */
		Classification4?: string | null;
		/** Account classification 5 */
		Classification5?: string | null;
		/** Account classification 6 */
		Classification6?: string | null;
		/** Account classification 7 */
		Classification7?: string | null;
		/** Account classification 8 */
		Classification8?: string | null;
		/** ID of the client group */
		ClientGroup?: string | null;
		/** Unique key, fixed length numeric string with leading spaces, length 18. IMPORTANT: When you use OData $filter on this field you have to make sure the filter parameter contains the leading spaces */
		Code?: string | null;
		/** Code under which your own company is known at the account */
		CodeAtSupplier?: string | null;
		/** Reference to Company size of the account */
		CompanySize?: string | null;
		/** Consolidation scenario (Time & Billing). Values: 0 = No consolidation, 1 = Item, 2 = Item + Project, 3 = Item + Employee, 4 = Item + Employee + Project, 5 = Project + WBS + Item, 6 = Project + WBS + Item + Employee. Item means in this case including Unit and Price, these also have to be the same… */
		ConsolidationScenario?: number | null;
		/** Date of the latest control of account data with external web service */
		ControlledDate?: string | null;
		/** Country code */
		Country?: string | null;
		/** Maximum amount of credit for Purchase. If no value has been defined, there is no credit limit */
		CreditLinePurchase?: number | null;
		/** Maximum amount of credit for sales. If no value has been defined, there is no credit limit */
		CreditLineSales?: number | null;
		/** DATEV creditor code for Germany legislation */
		DatevCreditorCode?: string | null;
		/** DATEV debtor code for Germany legislation */
		DatevDebtorCode?: string | null;
		/** Indicates how deliveries are handled. Values: 0 = Partial, orders can be delivered partial, 1 = Complete the order needs to be complete to deliver, 2 = Partial without backorder when deliver partially the remainder of the order is completed without delivery */
		DeliveryAdvice?: number | null;
		/** Default discount percentage for purchase. This is stored as a fraction. ie 5.5% is stored as .055 */
		DiscountPurchase?: number | null;
		/** Default discount percentage for sales. This is stored as a fraction. ie 5.5% is stored as .055 */
		DiscountSales?: number | null;
		/** E-Mail address of the account */
		Email?: string | null;
		/** Indicates whether payment link is activated for sales */
		EnableSalesPaymentLink?: boolean | null;
		/** Determines in combination with the start date if the account is active. If the current date is > end date the account is inactive */
		EndDate?: string | null;
		/** EORI number */
		EORINumber?: string | null;
		/** RegistrationDate */
		EstablishedDate?: string | null;
		/** Fax number */
		Fax?: string | null;
		/** Default (corporate) GL offset account for purchase (cost) */
		GLAccountPurchase?: string | null;
		/** Default (corporate) GL offset account for sales (revenue) */
		GLAccountSales?: string | null;
		/** Default GL account for Accounts Payable */
		GLAP?: string | null;
		/** Default GL account for Accounts Receivable */
		GLAR?: string | null;
		/** Global Location Number can be used by companies to identify their locations, giving them complete flexibility to identify any type or level of location required */
		GlnNumber?: string | null;
		/** Indicates whether a customer has withholding tax on sales */
		HasWithholdingTaxSales?: boolean | null;
		/** Suppressed warning message when there is duplication on the DATEV code */
		IgnoreDatevWarningMessage?: boolean | null;
		/** Address of Incoterm for Purchase */
		IncotermAddressPurchase?: string | null;
		/** Address of Incoterm for Sales */
		IncotermAddressSales?: string | null;
		/** Code of Incoterm for Purchase */
		IncotermCodePurchase?: string | null;
		/** Code of Incoterm for Sales */
		IncotermCodeSales?: string | null;
		/** Version of Incoterm for Purchase Supported version for Incoterms : 2010, 2020 */
		IncotermVersionPurchase?: number | null;
		/** Version of Incoterm for Sales Supported version for Incoterms : 2010, 2020 */
		IncotermVersionSales?: number | null;
		/** Intrastat Area */
		IntraStatArea?: string | null;
		/** Intrastat delivery method */
		IntraStatDeliveryTerm?: string | null;
		/** System for Intrastat */
		IntraStatSystem?: string | null;
		/** Transaction type A for Intrastat */
		IntraStatTransactionA?: string | null;
		/** Transaction type B for Intrastat */
		IntraStatTransactionB?: string | null;
		/** Transport method for Intrastat */
		IntraStatTransportMethod?: string | null;
		/** ID of account to be invoiced instead of this account */
		InvoiceAccount?: string | null;
		/** Indicates which attachment types should be sent when a sales invoice is printed. Only values in related table with Invoice=1 are allowed */
		InvoiceAttachmentType?: number | null;
		/** Method of sending for sales invoices. Values: 1: Paper, 2: EMail, 4: Mailbox (electronic exchange), 8: Send and track, 32: Send via Peppol Take notes: To use the '4 - Mailbox (electronic exchange)' option, the 'Mailbox' feature set is required in the licence. To use the '32 - Send via Peppol'… */
		InvoicingMethod?: number | null;
		/** Indicates whether the account is an accountant. Values: 0 = No accountant, 1 = True, but accountant doesn't want his name to be published in the list of accountants, 2 = True, and accountant is published in the list of accountants */
		IsAccountant?: number | null;
		/** Indicates whether the accounti is an agency */
		IsAgency?: number | null;
		/** Indicates whether the account is a competitor */
		IsCompetitor?: number | null;
		/** Indicates whether a customer is eligible for extra duty */
		IsExtraDuty?: boolean | null;
		/** Indicates if the account is excluded from mailing marketing information */
		IsMailing?: number | null;
		/** Indicates whether the account is a pilot account */
		IsPilot?: boolean | null;
		/** Indicates whether the account is a reseller */
		IsReseller?: boolean | null;
		/** Indicates whether the account is a supplier */
		IsSupplier?: boolean | null;
		/** Language code */
		Language?: string | null;
		/** Latitude (used by Google maps) */
		Latitude?: number | null;
		/** Reference to Lead purpose of an account */
		LeadPurpose?: string | null;
		/** Reference to Lead source of an account */
		LeadSource?: string | null;
		/** Bytes of the logo image */
		Logo?: string | null;
		/** The file name (without path, but with extension) of the image */
		LogoFileName?: string | null;
		/** Longitude (used by Google maps) */
		Longitude?: number | null;
		/** Reference to main contact person */
		MainContact?: string | null;
		/** Account name */
		Name: string | null;
		/** Dutch government identification number */
		OINNumber?: string | null;
		/** ID of the parent account */
		Parent?: string | null;
		/** Indicates the loan repayment plan for UK legislation */
		PayAsYouEarn?: string | null;
		/** Code of default payment condition for purchase */
		PaymentConditionPurchase?: string | null;
		/** Code of default payment condition for sales */
		PaymentConditionSales?: string | null;
		/** Peppol identifier user entered manually, corresponds to picked peppol adress */
		PeppolIdentifier?: string | null;
		/** Peppol identifier type that user picked manually - GLN, COC, etc */
		PeppolIdentifierType?: number | null;
		/** Phone number */
		Phone?: string | null;
		/** Phone number extention */
		PhoneExtension?: string | null;
		/** Visit address postcode */
		Postcode?: string | null;
		/** Default sales price list for account */
		PriceList?: string | null;
		/** Currency of purchase Take notes: If the currency code input is not in the active currencies, the value will be set to empty. */
		PurchaseCurrency?: string | null;
		/** Indicates number of days required to receive a purchase. Acts as a default */
		PurchaseLeadDays?: number | null;
		/** Default VAT code used for purchase entries */
		PurchaseVATCode?: string | null;
		/** Define the relation that should be taken in the official document of the rewarding fiscal fiches Belcotax */
		RecepientOfCommissions?: boolean | null;
		/** Remarks */
		Remarks?: string | null;
		/** ID of the reseller account. Conditions: the target account must have the property IsReseller turned on */
		Reseller?: string | null;
		/** Fiscal number for NL legislation */
		RSIN?: string | null;
		/** Currency of Sales used for Time & Billing Take notes: If the currency code input is not in the active currencies, the value will be set to empty. */
		SalesCurrency?: string | null;
		/** Obsolete */
		SalesTaxSchedule?: string | null;
		/** Default VAT code for a sales entry */
		SalesVATCode?: string | null;
		/** Search code */
		SearchCode?: string | null;
		/** Security level (0 - 100) */
		SecurityLevel?: number | null;
		/** Separate invoice per project (Time & Billing) */
		SeparateInvPerProject?: number | null;
		/** Indicates how invoices are generated from subscriptions. 0 = subscriptions belonging to the same customer are combined in a single invoice. 1 = each subscription results in one invoice. In both cases, each individual subscription line results in one invoice line */
		SeparateInvPerSubscription?: number | null;
		/** Indicates the number of days it takes to send goods to the customer. Acts as a default */
		ShippingLeadDays?: number | null;
		/** Default shipping method */
		ShippingMethod?: string | null;
		/** Indicates whether to display Ordered by account's remarks when creating a new sales order */
		ShowRemarkForSales?: boolean | null;
		/** Indicates in combination with the end date if the account is active */
		StartDate?: string | null;
		/** State/Province/County code When changing the Country and the State is filled, the State must be assigned with a valid value from the selected country or set to empty */
		State?: string | null;
		/** If the status field is filled this means the account is a customer. The value indicates the customer status. Possible values: A=None, S=Suspect, P=Prospect, C=Customer */
		Status?: string | null;
		/** Trade name can be registered and shown with the client (for all legislations) */
		TradeName?: string | null;
		/** Unique taxpayer reference for UK legislation */
		UniqueTaxpayerReference?: string | null;
		/** Indicates the VAT status of an account to be able to identify the relation that should be selected in the VAT debtor listing in Belgium */
		VATLiability?: string | null;
		/** Website of the account */
		Website?: string | null;
	};
	'accounts.delete': {
		division: number;
		recordId: string;
	};
	'accounts.get': {
		division: number;
		recordId: string;
	};
	'accounts.list': {
		filter: string;
		division: number;
		top?: number;
		skipToken?: string;
	};
	'accounts.update': {
		division: number;
		recordId: string;
		/** Reference to the accountant of the customer. Conditions: The referred accountant must have value > 0 in the field IsAccountant */
		Accountant?: string | null;
		/** ID of the account manager */
		AccountManager?: string | null;
		/** Reference to Activity sector of the account */
		ActivitySector?: string | null;
		/** Reference to Activity sub-sector of the account */
		ActivitySubSector?: string | null;
		/** Visit address first line */
		AddressLine1?: string | null;
		/** Visit address second line */
		AddressLine2?: string | null;
		/** Visit address third line */
		AddressLine3?: string | null;
		/** Automatically create entries for complete entry proposals */
		AutomaticProcessProposedEntry?: number | null;
		/** Indicates if the account is blocked */
		Blocked?: boolean | null;
		/** Reference to the business type of the account */
		BusinessType?: string | null;
		/** Indicates the default for the possibility to drop ship when an item is linked to a supplier */
		CanDropShip?: boolean | null;
		/** Chamber of commerce number */
		ChamberOfCommerce?: string | null;
		/** Visit address City */
		City?: string | null;
		/** Account classification 1 */
		Classification1?: string | null;
		/** Account classification 2 */
		Classification2?: string | null;
		/** Account classification 3 */
		Classification3?: string | null;
		/** Account classification 4 */
		Classification4?: string | null;
		/** Account classification 5 */
		Classification5?: string | null;
		/** Account classification 6 */
		Classification6?: string | null;
		/** Account classification 7 */
		Classification7?: string | null;
		/** Account classification 8 */
		Classification8?: string | null;
		/** ID of the client group */
		ClientGroup?: string | null;
		/** Unique key, fixed length numeric string with leading spaces, length 18. IMPORTANT: When you use OData $filter on this field you have to make sure the filter parameter contains the leading spaces */
		Code?: string | null;
		/** Code under which your own company is known at the account */
		CodeAtSupplier?: string | null;
		/** Reference to Company size of the account */
		CompanySize?: string | null;
		/** Consolidation scenario (Time & Billing). Values: 0 = No consolidation, 1 = Item, 2 = Item + Project, 3 = Item + Employee, 4 = Item + Employee + Project, 5 = Project + WBS + Item, 6 = Project + WBS + Item + Employee. Item means in this case including Unit and Price, these also have to be the same… */
		ConsolidationScenario?: number | null;
		/** Date of the latest control of account data with external web service */
		ControlledDate?: string | null;
		/** Country code */
		Country?: string | null;
		/** Maximum amount of credit for Purchase. If no value has been defined, there is no credit limit */
		CreditLinePurchase?: number | null;
		/** Maximum amount of credit for sales. If no value has been defined, there is no credit limit */
		CreditLineSales?: number | null;
		/** DATEV creditor code for Germany legislation */
		DatevCreditorCode?: string | null;
		/** DATEV debtor code for Germany legislation */
		DatevDebtorCode?: string | null;
		/** Indicates how deliveries are handled. Values: 0 = Partial, orders can be delivered partial, 1 = Complete the order needs to be complete to deliver, 2 = Partial without backorder when deliver partially the remainder of the order is completed without delivery */
		DeliveryAdvice?: number | null;
		/** Default discount percentage for purchase. This is stored as a fraction. ie 5.5% is stored as .055 */
		DiscountPurchase?: number | null;
		/** Default discount percentage for sales. This is stored as a fraction. ie 5.5% is stored as .055 */
		DiscountSales?: number | null;
		/** E-Mail address of the account */
		Email?: string | null;
		/** Indicates whether payment link is activated for sales */
		EnableSalesPaymentLink?: boolean | null;
		/** Determines in combination with the start date if the account is active. If the current date is > end date the account is inactive */
		EndDate?: string | null;
		/** EORI number */
		EORINumber?: string | null;
		/** RegistrationDate */
		EstablishedDate?: string | null;
		/** Fax number */
		Fax?: string | null;
		/** Default (corporate) GL offset account for purchase (cost) */
		GLAccountPurchase?: string | null;
		/** Default (corporate) GL offset account for sales (revenue) */
		GLAccountSales?: string | null;
		/** Default GL account for Accounts Payable */
		GLAP?: string | null;
		/** Default GL account for Accounts Receivable */
		GLAR?: string | null;
		/** Global Location Number can be used by companies to identify their locations, giving them complete flexibility to identify any type or level of location required */
		GlnNumber?: string | null;
		/** Indicates whether a customer has withholding tax on sales */
		HasWithholdingTaxSales?: boolean | null;
		/** Suppressed warning message when there is duplication on the DATEV code */
		IgnoreDatevWarningMessage?: boolean | null;
		/** Address of Incoterm for Purchase */
		IncotermAddressPurchase?: string | null;
		/** Address of Incoterm for Sales */
		IncotermAddressSales?: string | null;
		/** Code of Incoterm for Purchase */
		IncotermCodePurchase?: string | null;
		/** Code of Incoterm for Sales */
		IncotermCodeSales?: string | null;
		/** Version of Incoterm for Purchase Supported version for Incoterms : 2010, 2020 */
		IncotermVersionPurchase?: number | null;
		/** Version of Incoterm for Sales Supported version for Incoterms : 2010, 2020 */
		IncotermVersionSales?: number | null;
		/** Intrastat Area */
		IntraStatArea?: string | null;
		/** Intrastat delivery method */
		IntraStatDeliveryTerm?: string | null;
		/** System for Intrastat */
		IntraStatSystem?: string | null;
		/** Transaction type A for Intrastat */
		IntraStatTransactionA?: string | null;
		/** Transaction type B for Intrastat */
		IntraStatTransactionB?: string | null;
		/** Transport method for Intrastat */
		IntraStatTransportMethod?: string | null;
		/** ID of account to be invoiced instead of this account */
		InvoiceAccount?: string | null;
		/** Indicates which attachment types should be sent when a sales invoice is printed. Only values in related table with Invoice=1 are allowed */
		InvoiceAttachmentType?: number | null;
		/** Method of sending for sales invoices. Values: 1: Paper, 2: EMail, 4: Mailbox (electronic exchange), 8: Send and track, 32: Send via Peppol Take notes: To use the '4 - Mailbox (electronic exchange)' option, the 'Mailbox' feature set is required in the licence. To use the '32 - Send via Peppol'… */
		InvoicingMethod?: number | null;
		/** Indicates whether the account is an accountant. Values: 0 = No accountant, 1 = True, but accountant doesn't want his name to be published in the list of accountants, 2 = True, and accountant is published in the list of accountants */
		IsAccountant?: number | null;
		/** Indicates whether the accounti is an agency */
		IsAgency?: number | null;
		/** Indicates whether the account is a competitor */
		IsCompetitor?: number | null;
		/** Indicates whether a customer is eligible for extra duty */
		IsExtraDuty?: boolean | null;
		/** Indicates if the account is excluded from mailing marketing information */
		IsMailing?: number | null;
		/** Indicates whether the account is a pilot account */
		IsPilot?: boolean | null;
		/** Indicates whether the account is a reseller */
		IsReseller?: boolean | null;
		/** Indicates whether the account is a supplier */
		IsSupplier?: boolean | null;
		/** Language code */
		Language?: string | null;
		/** Latitude (used by Google maps) */
		Latitude?: number | null;
		/** Reference to Lead purpose of an account */
		LeadPurpose?: string | null;
		/** Reference to Lead source of an account */
		LeadSource?: string | null;
		/** Bytes of the logo image */
		Logo?: string | null;
		/** The file name (without path, but with extension) of the image */
		LogoFileName?: string | null;
		/** Longitude (used by Google maps) */
		Longitude?: number | null;
		/** Reference to main contact person */
		MainContact?: string | null;
		/** Account name */
		Name?: string | null;
		/** Dutch government identification number */
		OINNumber?: string | null;
		/** ID of the parent account */
		Parent?: string | null;
		/** Indicates the loan repayment plan for UK legislation */
		PayAsYouEarn?: string | null;
		/** Code of default payment condition for purchase */
		PaymentConditionPurchase?: string | null;
		/** Code of default payment condition for sales */
		PaymentConditionSales?: string | null;
		/** Peppol identifier user entered manually, corresponds to picked peppol adress */
		PeppolIdentifier?: string | null;
		/** Peppol identifier type that user picked manually - GLN, COC, etc */
		PeppolIdentifierType?: number | null;
		/** Phone number */
		Phone?: string | null;
		/** Phone number extention */
		PhoneExtension?: string | null;
		/** Visit address postcode */
		Postcode?: string | null;
		/** Default sales price list for account */
		PriceList?: string | null;
		/** Currency of purchase Take notes: If the currency code input is not in the active currencies, the value will be set to empty. */
		PurchaseCurrency?: string | null;
		/** Indicates number of days required to receive a purchase. Acts as a default */
		PurchaseLeadDays?: number | null;
		/** Default VAT code used for purchase entries */
		PurchaseVATCode?: string | null;
		/** Define the relation that should be taken in the official document of the rewarding fiscal fiches Belcotax */
		RecepientOfCommissions?: boolean | null;
		/** Remarks */
		Remarks?: string | null;
		/** ID of the reseller account. Conditions: the target account must have the property IsReseller turned on */
		Reseller?: string | null;
		/** Fiscal number for NL legislation */
		RSIN?: string | null;
		/** Currency of Sales used for Time & Billing Take notes: If the currency code input is not in the active currencies, the value will be set to empty. */
		SalesCurrency?: string | null;
		/** Obsolete */
		SalesTaxSchedule?: string | null;
		/** Default VAT code for a sales entry */
		SalesVATCode?: string | null;
		/** Search code */
		SearchCode?: string | null;
		/** Security level (0 - 100) */
		SecurityLevel?: number | null;
		/** Separate invoice per project (Time & Billing) */
		SeparateInvPerProject?: number | null;
		/** Indicates how invoices are generated from subscriptions. 0 = subscriptions belonging to the same customer are combined in a single invoice. 1 = each subscription results in one invoice. In both cases, each individual subscription line results in one invoice line */
		SeparateInvPerSubscription?: number | null;
		/** Indicates the number of days it takes to send goods to the customer. Acts as a default */
		ShippingLeadDays?: number | null;
		/** Default shipping method */
		ShippingMethod?: string | null;
		/** Indicates whether to display Ordered by account's remarks when creating a new sales order */
		ShowRemarkForSales?: boolean | null;
		/** Indicates in combination with the end date if the account is active */
		StartDate?: string | null;
		/** State/Province/County code When changing the Country and the State is filled, the State must be assigned with a valid value from the selected country or set to empty */
		State?: string | null;
		/** If the status field is filled this means the account is a customer. The value indicates the customer status. Possible values: A=None, S=Suspect, P=Prospect, C=Customer */
		Status?: string | null;
		/** Trade name can be registered and shown with the client (for all legislations) */
		TradeName?: string | null;
		/** Unique taxpayer reference for UK legislation */
		UniqueTaxpayerReference?: string | null;
		/** Indicates the VAT status of an account to be able to identify the relation that should be selected in the VAT debtor listing in Belgium */
		VATLiability?: string | null;
		/** Website of the account */
		Website?: string | null;
	};
	'contacts.create': {
		division: number;
		/** The account to which the contact belongs */
		Account: string | null;
		/** Birth date */
		BirthDate?: string | null;
		/** Obsolete. Please don't use this field anymore as it may overwrite LastName. */
		BirthName?: string | null;
		/** Obsolete. Please don't use this field anymore as it may overwrite MiddleName. */
		BirthNamePrefix?: string | null;
		/** Birth place */
		BirthPlace?: string | null;
		/** Email address of the contact */
		BusinessEmail?: string | null;
		/** Fax of the contact */
		BusinessFax?: string | null;
		/** Mobile of the contact */
		BusinessMobile?: string | null;
		/** Phone of the contact */
		BusinessPhone?: string | null;
		/** Phone extension of the contact */
		BusinessPhoneExtension?: string | null;
		/** Email address of the contact */
		Email?: string | null;
		/** End date */
		EndDate?: string | null;
		/** First name. Provide at least first name or last name to create a new contact */
		FirstName?: string | null;
		/** Gender */
		Gender?: string | null;
		/** Contact ID */
		HID?: number | null;
		/** Identification date */
		IdentificationDate?: string | null;
		/** Reference to the identification document of the contact */
		IdentificationDocument?: string | null;
		/** Reference to the user responsible for identification */
		IdentificationUser?: string | null;
		/** Initials */
		Initials?: string | null;
		/** Indicates whether contacts are excluded from the marketing list */
		IsMailingExcluded?: boolean | null;
		/** Jobtitle of the contact */
		JobTitleDescription?: string | null;
		/** Language code */
		Language?: string | null;
		/** Last name. Provide at least first name or last name to create a new contact */
		LastName?: string | null;
		/** Reference to purpose of an contact */
		LeadPurpose?: string | null;
		/** Reference to source of an contact */
		LeadSource?: string | null;
		/** The user should be able to do a full text search on these notes to gather contacts for a marketing campaign */
		MarketingNotes?: string | null;
		/** Middle name */
		MiddleName?: string | null;
		/** Business phone of the contact */
		Mobile?: string | null;
		/** Nationality */
		Nationality?: string | null;
		/** Extra remarks */
		Notes?: string | null;
		/** Reference to the personal information of this contact such as name, gender, address etc. */
		Person?: string | null;
		/** Phone of the contact */
		Phone?: string | null;
		/** This field is write-only. The picture can be downloaded through PictureUrl and PictureThumbnailUrl. */
		Picture?: string | null;
		/** Filename of the picture */
		PictureName?: string | null;
		/** Start date */
		StartDate?: string | null;
		/** Title */
		Title?: string | null;
	};
	'contacts.delete': {
		division: number;
		recordId: string;
	};
	'contacts.get': {
		division: number;
		recordId: string;
	};
	'contacts.list': {
		division: number;
		top?: number;
		skipToken?: string;
	};
	'contacts.update': {
		division: number;
		recordId: string;
		/** Birth date */
		BirthDate?: string | null;
		/** Obsolete. Please don't use this field anymore as it may overwrite LastName. */
		BirthName?: string | null;
		/** Obsolete. Please don't use this field anymore as it may overwrite MiddleName. */
		BirthNamePrefix?: string | null;
		/** Birth place */
		BirthPlace?: string | null;
		/** Email address of the contact */
		BusinessEmail?: string | null;
		/** Fax of the contact */
		BusinessFax?: string | null;
		/** Mobile of the contact */
		BusinessMobile?: string | null;
		/** Phone of the contact */
		BusinessPhone?: string | null;
		/** Phone extension of the contact */
		BusinessPhoneExtension?: string | null;
		/** Email address of the contact */
		Email?: string | null;
		/** End date */
		EndDate?: string | null;
		/** First name. Provide at least first name or last name to create a new contact */
		FirstName?: string | null;
		/** Gender */
		Gender?: string | null;
		/** Contact ID */
		HID?: number | null;
		/** Identification date */
		IdentificationDate?: string | null;
		/** Reference to the identification document of the contact */
		IdentificationDocument?: string | null;
		/** Reference to the user responsible for identification */
		IdentificationUser?: string | null;
		/** Initials */
		Initials?: string | null;
		/** Indicates whether contacts are excluded from the marketing list */
		IsMailingExcluded?: boolean | null;
		/** Jobtitle of the contact */
		JobTitleDescription?: string | null;
		/** Language code */
		Language?: string | null;
		/** Last name. Provide at least first name or last name to create a new contact */
		LastName?: string | null;
		/** Reference to purpose of an contact */
		LeadPurpose?: string | null;
		/** Reference to source of an contact */
		LeadSource?: string | null;
		/** The user should be able to do a full text search on these notes to gather contacts for a marketing campaign */
		MarketingNotes?: string | null;
		/** Middle name */
		MiddleName?: string | null;
		/** Business phone of the contact */
		Mobile?: string | null;
		/** Nationality */
		Nationality?: string | null;
		/** Extra remarks */
		Notes?: string | null;
		/** Reference to the personal information of this contact such as name, gender, address etc. */
		Person?: string | null;
		/** Phone of the contact */
		Phone?: string | null;
		/** This field is write-only. The picture can be downloaded through PictureUrl and PictureThumbnailUrl. */
		Picture?: string | null;
		/** Filename of the picture */
		PictureName?: string | null;
		/** Start date */
		StartDate?: string | null;
		/** Title */
		Title?: string | null;
	};
	'glAccounts.create': {
		division: number;
		/** Allow cost base amount and vat amount to be generated in sales entries */
		AllowCostsInSales?: number | null;
		/** AssimilatedVATBox (France) */
		AssimilatedVATBox?: number | null;
		/** The following values are supported: D (Debit) C (Credit) */
		BalanceSide?: string | null;
		/** The following values are supported: B (Balance Sheet) W (Profit & Loss) */
		BalanceType?: string | null;
		/** Indentify the kind of rewarding for the G/L account. This is used in the official document for the fiscal fiches Belcotax */
		BelcotaxType?: number | null;
		/** Unique Code of the G/L account */
		Code: string | null;
		/** Indicate if this G/L account should be shown as compressed without the details in the CRW report of G/L history */
		Compress?: boolean | null;
		/** Cost Center linked to the G/L account */
		Costcenter?: string | null;
		/** Cost Unit linked to the G/L account */
		Costunit?: string | null;
		/** Name of the G/L account. If Multilanguage featureset is enabled in the administration and the G/L account already has a set of termed description, this field is not allowed to change. */
		Description: string | null;
		/** Term ID for description */
		DescriptionTermID?: number | null;
		/** General ledger transactions on this G/L account should not appear on the VAT listing */
		ExcludeVATListing?: number | null;
		/** Expenses on this G/L account can not be used to reduce the incomes */
		ExpenseNonDeductiblePercentage?: number | null;
		/** When blocked you can't use this general ledger account anymore for new entries */
		IsBlocked?: boolean | null;
		/** Allow entries on this general ledger account to be matched via the G/L account card */
		Matching?: boolean | null;
		/** If a private use percentage is defined, you need to specify the G/L account used for the re-invoice of the private use to the owner of the company */
		PrivateGLAccount?: string | null;
		/** Specify the percentage of the cost that should be re-invoiced to the owner of the company as private use of the costs */
		PrivatePercentage?: number | null;
		/** Used in the export of yearly report */
		ReportingCode?: string | null;
		/** Indicates if the amounts booked on this general ledger account will be recalculated when currency revaluation is done */
		RevalueCurrency?: boolean | null;
		/** Search Code */
		SearchCode?: string | null;
		/** The type of the G/L account. Supported values are: 10 = Cash 12 = Bank 14 = Credit card 16 = Payment services 20 = Accounts receivable 21 = Prepayment accounts receivable 22 = Accounts payable 24 = VAT 25 = Employees payable 26 = Prepaid expenses 27 = Accrued expenses 29 = Income taxes payable… */
		Type?: number | null;
		/** Indicates if cost centers can be used when using this general ledger account. The following values are supported: 0 (Optional) 1 (Mandatory) 2 (No) */
		UseCostcenter?: number | null;
		/** Indicates if cost units can be used when using this general ledger account. The following values are supported: 0 (Optional) 1 (Mandatory) 2 (No) */
		UseCostunit?: number | null;
		/** VAT Code linked to the G/L account */
		VATCode?: string | null;
		/** Specify the kind of purchase this G/L account is used for. This is important for the Belgian VAT return to indicate in which VAT box the base amount of purchase should go */
		VATGLAccountType?: string | null;
		/** If you use a percentage of non deductible VAT, you can specify another G/L account that will be used for the non deductible part of the VAT amount. This is used directly in the entry application of purchase invoices. */
		VATNonDeductibleGLAccount?: string | null;
		/** If not the full amount of the VAT is deductible, you can indicate a percentage for the non decuctible part. This is used during the entry of purchase invoices */
		VATNonDeductiblePercentage?: number | null;
		/** The following values are supported: I (Invoice) C (Cash) (France) */
		VATSystem?: string | null;
		/** Indicates the costing account for year end calculations */
		YearEndCostGLAccount?: string | null;
		/** Indicates the reflection account that is used by year end application */
		YearEndReflectionGLAccount?: string | null;
	};
	'glAccounts.delete': {
		division: number;
		recordId: string;
	};
	'glAccounts.get': {
		division: number;
		recordId: string;
	};
	'glAccounts.list': {
		division: number;
		top?: number;
		skipToken?: string;
	};
	'glAccounts.update': {
		division: number;
		recordId: string;
		/** Allow cost base amount and vat amount to be generated in sales entries */
		AllowCostsInSales?: number | null;
		/** AssimilatedVATBox (France) */
		AssimilatedVATBox?: number | null;
		/** The following values are supported: D (Debit) C (Credit) */
		BalanceSide?: string | null;
		/** The following values are supported: B (Balance Sheet) W (Profit & Loss) */
		BalanceType?: string | null;
		/** Indentify the kind of rewarding for the G/L account. This is used in the official document for the fiscal fiches Belcotax */
		BelcotaxType?: number | null;
		/** Unique Code of the G/L account */
		Code?: string | null;
		/** Indicate if this G/L account should be shown as compressed without the details in the CRW report of G/L history */
		Compress?: boolean | null;
		/** Cost Center linked to the G/L account */
		Costcenter?: string | null;
		/** Cost Unit linked to the G/L account */
		Costunit?: string | null;
		/** Name of the G/L account. If Multilanguage featureset is enabled in the administration and the G/L account already has a set of termed description, this field is not allowed to change. */
		Description?: string | null;
		/** Term ID for description */
		DescriptionTermID?: number | null;
		/** General ledger transactions on this G/L account should not appear on the VAT listing */
		ExcludeVATListing?: number | null;
		/** Expenses on this G/L account can not be used to reduce the incomes */
		ExpenseNonDeductiblePercentage?: number | null;
		/** When blocked you can't use this general ledger account anymore for new entries */
		IsBlocked?: boolean | null;
		/** Allow entries on this general ledger account to be matched via the G/L account card */
		Matching?: boolean | null;
		/** If a private use percentage is defined, you need to specify the G/L account used for the re-invoice of the private use to the owner of the company */
		PrivateGLAccount?: string | null;
		/** Specify the percentage of the cost that should be re-invoiced to the owner of the company as private use of the costs */
		PrivatePercentage?: number | null;
		/** Used in the export of yearly report */
		ReportingCode?: string | null;
		/** Indicates if the amounts booked on this general ledger account will be recalculated when currency revaluation is done */
		RevalueCurrency?: boolean | null;
		/** Search Code */
		SearchCode?: string | null;
		/** The type of the G/L account. Supported values are: 10 = Cash 12 = Bank 14 = Credit card 16 = Payment services 20 = Accounts receivable 21 = Prepayment accounts receivable 22 = Accounts payable 24 = VAT 25 = Employees payable 26 = Prepaid expenses 27 = Accrued expenses 29 = Income taxes payable… */
		Type?: number | null;
		/** Indicates if cost centers can be used when using this general ledger account. The following values are supported: 0 (Optional) 1 (Mandatory) 2 (No) */
		UseCostcenter?: number | null;
		/** Indicates if cost units can be used when using this general ledger account. The following values are supported: 0 (Optional) 1 (Mandatory) 2 (No) */
		UseCostunit?: number | null;
		/** VAT Code linked to the G/L account */
		VATCode?: string | null;
		/** Specify the kind of purchase this G/L account is used for. This is important for the Belgian VAT return to indicate in which VAT box the base amount of purchase should go */
		VATGLAccountType?: string | null;
		/** If you use a percentage of non deductible VAT, you can specify another G/L account that will be used for the non deductible part of the VAT amount. This is used directly in the entry application of purchase invoices. */
		VATNonDeductibleGLAccount?: string | null;
		/** If not the full amount of the VAT is deductible, you can indicate a percentage for the non decuctible part. This is used during the entry of purchase invoices */
		VATNonDeductiblePercentage?: number | null;
		/** The following values are supported: I (Invoice) C (Cash) (France) */
		VATSystem?: string | null;
		/** Indicates the costing account for year end calculations */
		YearEndCostGLAccount?: string | null;
		/** Indicates the reflection account that is used by year end application */
		YearEndReflectionGLAccount?: string | null;
	};
	'items.create': {
		division: number;
		/** The current average cost price */
		AverageCost?: number | null;
		/** Barcode of the item (numeric string) */
		Barcode?: string | null;
		/** Item class code referring to ItemClasses with ClassID 1 */
		Class_01?: string | null;
		/** Item class code referring to ItemClasses with ClassID 2 */
		Class_02?: string | null;
		/** Item class code referring to ItemClasses with ClassID 3 */
		Class_03?: string | null;
		/** Item class code referring to ItemClasses with ClassID 4 */
		Class_04?: string | null;
		/** Item class code referring to ItemClasses with ClassID 5 */
		Class_05?: string | null;
		/** Item class code referring to ItemClasses with ClassID 6 */
		Class_06?: string | null;
		/** Item class code referring to ItemClasses with ClassID 7 */
		Class_07?: string | null;
		/** Item class code referring to ItemClasses with ClassID 8 */
		Class_08?: string | null;
		/** Item class code referring to ItemClasses with ClassID 9 */
		Class_09?: string | null;
		/** Item class code referring to ItemClasses with ClassID 10 */
		Class_10?: string | null;
		/** Item code */
		Code: string | null;
		/** Copy sales remarks to sales lines */
		CopyRemarks?: number | null;
		/** The currency of the current and proposed cost price */
		CostPriceCurrency?: string | null;
		/** Proposed cost price */
		CostPriceNew?: number | null;
		/** The current standard cost price */
		CostPriceStandard?: number | null;
		/** Description of the item */
		Description: string | null;
		/** Together with StartDate this determines if the item is active */
		EndDate?: string | null;
		/** Extra description text, slightly longer than the regular description (255 instead of 60) */
		ExtraDescription?: string | null;
		/** Free boolean field 1 */
		FreeBoolField_01?: boolean | null;
		/** Free boolean field 2 */
		FreeBoolField_02?: boolean | null;
		/** Free boolean field 3 */
		FreeBoolField_03?: boolean | null;
		/** Free boolean field 4 */
		FreeBoolField_04?: boolean | null;
		/** Free boolean field 5 */
		FreeBoolField_05?: boolean | null;
		/** Free date field 1 */
		FreeDateField_01?: string | null;
		/** Free date field 2 */
		FreeDateField_02?: string | null;
		/** Free date field 3 */
		FreeDateField_03?: string | null;
		/** Free date field 4 */
		FreeDateField_04?: string | null;
		/** Free date field 5 */
		FreeDateField_05?: string | null;
		/** Free numeric field 1 */
		FreeNumberField_01?: number | null;
		/** Free numeric field 2 */
		FreeNumberField_02?: number | null;
		/** Free numeric field 3 */
		FreeNumberField_03?: number | null;
		/** Free numeric field 4 */
		FreeNumberField_04?: number | null;
		/** Free numeric field 5 */
		FreeNumberField_05?: number | null;
		/** Free numeric field 6 */
		FreeNumberField_06?: number | null;
		/** Free numeric field 7 */
		FreeNumberField_07?: number | null;
		/** Free numeric field 8 */
		FreeNumberField_08?: number | null;
		/** Free text field 1 */
		FreeTextField_01?: string | null;
		/** Free text field 2 */
		FreeTextField_02?: string | null;
		/** Free text field 3 */
		FreeTextField_03?: string | null;
		/** Free text field 4 */
		FreeTextField_04?: string | null;
		/** Free text field 5 */
		FreeTextField_05?: string | null;
		/** Free text field 6 */
		FreeTextField_06?: string | null;
		/** Free text field 7 */
		FreeTextField_07?: string | null;
		/** Free text field 8 */
		FreeTextField_08?: string | null;
		/** Free text field 9 */
		FreeTextField_09?: string | null;
		/** Free text field 10 */
		FreeTextField_10?: string | null;
		/** GL account the cost entries will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
		GLCosts?: string | null;
		/** GL account the work in progress project cost entries will be booked on. This overrules the GL account from the item group. */
		GLCostsWorkInProgress?: string | null;
		/** GL account the revenue will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
		GLRevenue?: string | null;
		/** GL account the work in progress project revenue entries will be booked on. This overrules the GL account from the item group. */
		GLRevenueWorkInProgress?: string | null;
		/** GL account the stock entries will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
		GLStock?: string | null;
		/** Gross weight for international goods shipments */
		GrossWeight?: number | null;
		/** Indicates if batches are used for this item */
		IsBatchItem?: number | null;
		/** This property is obsolete. Use property 'IsBatchItem' instead. */
		IsBatchNumberItem?: number | null;
		/** Indicates if fractions (for example 0.35) are allowed for quantities of this item */
		IsFractionAllowedItem?: boolean | null;
		/** Indicates that an Item is produced to Inventory, not purchased */
		IsMakeItem?: number | null;
		/** Only used for packages (IsPackageItem=1). To indicate if this package is a new contract type package */
		IsNewContract?: number | null;
		/** Is On demand Item */
		IsOnDemandItem?: number | null;
		/** Indicates if the item is a package item. Can only be created in the hosting administration */
		IsPackageItem?: boolean | null;
		/** Indicates if the item can be purchased */
		IsPurchaseItem?: boolean | null;
		/** Indicated if the item is used in voucher functionality */
		IsRegistrationCodeItem?: number | null;
		/** Indicates if the item can be sold */
		IsSalesItem?: boolean | null;
		/** Indicates that serial numbers are used for this item */
		IsSerialItem?: boolean | null;
		/** This property is obsolete. Use property 'IsSerialItem' instead. */
		IsSerialNumberItem?: boolean | null;
		/** If you have the Trade or Manufacturing license and you check this property the item will be shown in the stock positions overview, stock counts and transaction lists. If you have the Invoice module and you check this property you will get a general journal entry based on the Stock and Costs G/L… */
		IsStockItem?: boolean | null;
		/** Indicates if the item is provided by an outside supplier */
		IsSubcontractedItem?: boolean | null;
		/** Indicates if tax needs to be calculated for this item */
		IsTaxableItem?: number | null;
		/** Indicates if the item is a time unit item (for example a labor hour item) */
		IsTime?: number | null;
		/** Indicates if the item can be exported to a web shop. If you have the CRM Standalone license, the item will not be available. */
		IsWebshopItem?: number | null;
		/** GUID of Item group of the item */
		ItemGroup?: string | null;
		/** Net weight for international goods shipments */
		NetWeight?: number | null;
		/** Net Weight unit for international goods shipment, only available in manufacturing packages */
		NetWeightUnit?: string | null;
		/** Notes */
		Notes?: string | null;
		/** This field is write-only. The picture can be downloaded through PictureUrl and PictureThumbnailUrl. */
		Picture?: string | null;
		/** File name of picture */
		PictureName?: string | null;
		/** Code of SalesVat */
		SalesVatCode?: string | null;
		/** Search code of the item */
		SearchCode?: string | null;
		/** Security level (0 - 100) */
		SecurityLevel?: number | null;
		/** Together with EndDate this determines if the item is active */
		StartDate?: string | null;
		/** The standard unit of this item */
		Unit?: string | null;
	};
	'items.delete': {
		division: number;
		recordId: string;
	};
	'items.get': {
		division: number;
		recordId: string;
	};
	'items.list': {
		division: number;
		top?: number;
		skipToken?: string;
	};
	'items.update': {
		division: number;
		recordId: string;
		/** Barcode of the item (numeric string) */
		Barcode?: string | null;
		/** Item class code referring to ItemClasses with ClassID 1 */
		Class_01?: string | null;
		/** Item class code referring to ItemClasses with ClassID 2 */
		Class_02?: string | null;
		/** Item class code referring to ItemClasses with ClassID 3 */
		Class_03?: string | null;
		/** Item class code referring to ItemClasses with ClassID 4 */
		Class_04?: string | null;
		/** Item class code referring to ItemClasses with ClassID 5 */
		Class_05?: string | null;
		/** Item class code referring to ItemClasses with ClassID 6 */
		Class_06?: string | null;
		/** Item class code referring to ItemClasses with ClassID 7 */
		Class_07?: string | null;
		/** Item class code referring to ItemClasses with ClassID 8 */
		Class_08?: string | null;
		/** Item class code referring to ItemClasses with ClassID 9 */
		Class_09?: string | null;
		/** Item class code referring to ItemClasses with ClassID 10 */
		Class_10?: string | null;
		/** Item code */
		Code?: string | null;
		/** Copy sales remarks to sales lines */
		CopyRemarks?: number | null;
		/** The currency of the current and proposed cost price */
		CostPriceCurrency?: string | null;
		/** Proposed cost price */
		CostPriceNew?: number | null;
		/** Description of the item */
		Description?: string | null;
		/** Together with StartDate this determines if the item is active */
		EndDate?: string | null;
		/** Extra description text, slightly longer than the regular description (255 instead of 60) */
		ExtraDescription?: string | null;
		/** Free boolean field 1 */
		FreeBoolField_01?: boolean | null;
		/** Free boolean field 2 */
		FreeBoolField_02?: boolean | null;
		/** Free boolean field 3 */
		FreeBoolField_03?: boolean | null;
		/** Free boolean field 4 */
		FreeBoolField_04?: boolean | null;
		/** Free boolean field 5 */
		FreeBoolField_05?: boolean | null;
		/** Free date field 1 */
		FreeDateField_01?: string | null;
		/** Free date field 2 */
		FreeDateField_02?: string | null;
		/** Free date field 3 */
		FreeDateField_03?: string | null;
		/** Free date field 4 */
		FreeDateField_04?: string | null;
		/** Free date field 5 */
		FreeDateField_05?: string | null;
		/** Free numeric field 1 */
		FreeNumberField_01?: number | null;
		/** Free numeric field 2 */
		FreeNumberField_02?: number | null;
		/** Free numeric field 3 */
		FreeNumberField_03?: number | null;
		/** Free numeric field 4 */
		FreeNumberField_04?: number | null;
		/** Free numeric field 5 */
		FreeNumberField_05?: number | null;
		/** Free numeric field 6 */
		FreeNumberField_06?: number | null;
		/** Free numeric field 7 */
		FreeNumberField_07?: number | null;
		/** Free numeric field 8 */
		FreeNumberField_08?: number | null;
		/** Free text field 1 */
		FreeTextField_01?: string | null;
		/** Free text field 2 */
		FreeTextField_02?: string | null;
		/** Free text field 3 */
		FreeTextField_03?: string | null;
		/** Free text field 4 */
		FreeTextField_04?: string | null;
		/** Free text field 5 */
		FreeTextField_05?: string | null;
		/** Free text field 6 */
		FreeTextField_06?: string | null;
		/** Free text field 7 */
		FreeTextField_07?: string | null;
		/** Free text field 8 */
		FreeTextField_08?: string | null;
		/** Free text field 9 */
		FreeTextField_09?: string | null;
		/** Free text field 10 */
		FreeTextField_10?: string | null;
		/** GL account the cost entries will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
		GLCosts?: string | null;
		/** GL account the work in progress project cost entries will be booked on. This overrules the GL account from the item group. */
		GLCostsWorkInProgress?: string | null;
		/** GL account the revenue will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
		GLRevenue?: string | null;
		/** GL account the work in progress project revenue entries will be booked on. This overrules the GL account from the item group. */
		GLRevenueWorkInProgress?: string | null;
		/** GL account the stock entries will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
		GLStock?: string | null;
		/** Gross weight for international goods shipments */
		GrossWeight?: number | null;
		/** Indicates if batches are used for this item */
		IsBatchItem?: number | null;
		/** This property is obsolete. Use property 'IsBatchItem' instead. */
		IsBatchNumberItem?: number | null;
		/** Indicates if fractions (for example 0.35) are allowed for quantities of this item */
		IsFractionAllowedItem?: boolean | null;
		/** Indicates that an Item is produced to Inventory, not purchased */
		IsMakeItem?: number | null;
		/** Only used for packages (IsPackageItem=1). To indicate if this package is a new contract type package */
		IsNewContract?: number | null;
		/** Is On demand Item */
		IsOnDemandItem?: number | null;
		/** Indicates if the item is a package item. Can only be created in the hosting administration */
		IsPackageItem?: boolean | null;
		/** Indicates if the item can be purchased */
		IsPurchaseItem?: boolean | null;
		/** Indicated if the item is used in voucher functionality */
		IsRegistrationCodeItem?: number | null;
		/** Indicates if the item can be sold */
		IsSalesItem?: boolean | null;
		/** Indicates that serial numbers are used for this item */
		IsSerialItem?: boolean | null;
		/** This property is obsolete. Use property 'IsSerialItem' instead. */
		IsSerialNumberItem?: boolean | null;
		/** If you have the Trade or Manufacturing license and you check this property the item will be shown in the stock positions overview, stock counts and transaction lists. If you have the Invoice module and you check this property you will get a general journal entry based on the Stock and Costs G/L… */
		IsStockItem?: boolean | null;
		/** Indicates if the item is provided by an outside supplier */
		IsSubcontractedItem?: boolean | null;
		/** Indicates if tax needs to be calculated for this item */
		IsTaxableItem?: number | null;
		/** Indicates if the item is a time unit item (for example a labor hour item) */
		IsTime?: number | null;
		/** Indicates if the item can be exported to a web shop. If you have the CRM Standalone license, the item will not be available. */
		IsWebshopItem?: number | null;
		/** GUID of Item group of the item */
		ItemGroup?: string | null;
		/** Net weight for international goods shipments */
		NetWeight?: number | null;
		/** Net Weight unit for international goods shipment, only available in manufacturing packages */
		NetWeightUnit?: string | null;
		/** Notes */
		Notes?: string | null;
		/** This field is write-only. The picture can be downloaded through PictureUrl and PictureThumbnailUrl. */
		Picture?: string | null;
		/** File name of picture */
		PictureName?: string | null;
		/** Code of SalesVat */
		SalesVatCode?: string | null;
		/** Search code of the item */
		SearchCode?: string | null;
		/** Security level (0 - 100) */
		SecurityLevel?: number | null;
		/** Together with EndDate this determines if the item is active */
		StartDate?: string | null;
		/** The standard unit of this item */
		Unit?: string | null;
	};
	'salesInvoiceLines.create': {
		division: number;
		/** For normal lines it's the amount excluding VAT */
		AmountFC?: number | null;
		/** Reference to Cost center */
		CostCenter?: string | null;
		/** Reference to Cost unit */
		CostUnit?: string | null;
		/** Delivery date of an item in a sales invoice. This is used for VAT on prepayments, only if sales order is not used in the license. */
		DeliveryDate?: string | null;
		/** Description. Can be different for header and lines */
		Description?: string | null;
		/** Discount given on the default price. Discount = (DefaultPrice of Item - PriceItem in line) / DefaultPrice of Item */
		Discount?: number | null;
		/** Link to Employee originating from time and cost transactions */
		Employee?: string | null;
		/** EndTime is used to store the last date of a period. EndTime is used in combination with StartTime */
		EndTime?: string | null;
		/** Extra duty amount in the currency of the transaction. Both extra duty amount and VAT amount need to be specified in order to differ this property from automatically calculated. */
		ExtraDutyAmountFC?: number | null;
		/** Extra duty percentage */
		ExtraDutyPercentage?: number | null;
		/** The GL Account of the sales invoice line. This field is mandatory. This field is generated based on the revenue account of the item (or the related item group). G/L Account is also used to determine whether the costcenter / costunit is mandatory */
		GLAccount?: string | null;
		/** The InvoiceID identifies the sales invoice. All the lines of a sales invoice have the same InvoiceID */
		InvoiceID: string | null;
		/** Reference to the item that is sold in this sales invoice line */
		Item?: string | null;
		/** Net price of the sales invoice line */
		NetPrice?: number | null;
		/** Extra notes */
		Notes?: string | null;
		/** Price list */
		Pricelist?: string | null;
		/** The project to which the sales transaction line is linked. The project can be different per line. Sometimes also the project in the header is filled although this is not really used */
		Project?: string | null;
		/** WBS linked to the sales invoice */
		ProjectWBS?: string | null;
		/** The number of items sold in default units. The quantity shown in the entry screen is Quantity * UnitFactor */
		Quantity?: number | null;
		/** StartTime is used to store the first date of a period. StartTime is used in combination with EndTime */
		StartTime?: string | null;
		/** Obsolete */
		TaxSchedule?: string | null;
		/** Code of Unit */
		UnitCode?: string | null;
		/** Price per unit */
		UnitPrice?: number | null;
		/** VAT amount in the default currency of the company */
		VATAmountDC?: number | null;
		/** VAT amount in the currency of the transaction */
		VATAmountFC?: number | null;
		/** The VAT code that is used when the invoice is registered */
		VATCode?: string | null;
		/** The vat percentage of the VAT code. This is the percentage at the moment the invoice is created. It's also used for the default calculation of VAT amounts and VAT base amounts */
		VATPercentage?: number | null;
	};
	'salesInvoiceLines.delete': {
		division: number;
		recordId: string;
	};
	'salesInvoiceLines.get': {
		division: number;
		recordId: string;
	};
	'salesInvoiceLines.list': {
		filter: string;
		division: number;
		top?: number;
		skipToken?: string;
	};
	'salesInvoiceLines.update': {
		division: number;
		recordId: string;
		/** For normal lines it's the amount excluding VAT */
		AmountFC?: number | null;
		/** Reference to Cost center */
		CostCenter?: string | null;
		/** Reference to Cost unit */
		CostUnit?: string | null;
		/** Delivery date of an item in a sales invoice. This is used for VAT on prepayments, only if sales order is not used in the license. */
		DeliveryDate?: string | null;
		/** Description. Can be different for header and lines */
		Description?: string | null;
		/** Discount given on the default price. Discount = (DefaultPrice of Item - PriceItem in line) / DefaultPrice of Item */
		Discount?: number | null;
		/** Link to Employee originating from time and cost transactions */
		Employee?: string | null;
		/** EndTime is used to store the last date of a period. EndTime is used in combination with StartTime */
		EndTime?: string | null;
		/** Extra duty amount in the currency of the transaction. Both extra duty amount and VAT amount need to be specified in order to differ this property from automatically calculated. */
		ExtraDutyAmountFC?: number | null;
		/** Extra duty percentage */
		ExtraDutyPercentage?: number | null;
		/** Reference to the item that is sold in this sales invoice line */
		Item?: string | null;
		/** Net price of the sales invoice line */
		NetPrice?: number | null;
		/** Extra notes */
		Notes?: string | null;
		/** Price list */
		Pricelist?: string | null;
		/** The project to which the sales transaction line is linked. The project can be different per line. Sometimes also the project in the header is filled although this is not really used */
		Project?: string | null;
		/** WBS linked to the sales invoice */
		ProjectWBS?: string | null;
		/** The number of items sold in default units. The quantity shown in the entry screen is Quantity * UnitFactor */
		Quantity?: number | null;
		/** StartTime is used to store the first date of a period. StartTime is used in combination with EndTime */
		StartTime?: string | null;
		/** Obsolete */
		TaxSchedule?: string | null;
		/** Code of Unit */
		UnitCode?: string | null;
		/** Price per unit */
		UnitPrice?: number | null;
		/** VAT amount in the default currency of the company */
		VATAmountDC?: number | null;
		/** VAT amount in the currency of the transaction */
		VATAmountFC?: number | null;
		/** The VAT code that is used when the invoice is registered */
		VATCode?: string | null;
		/** The vat percentage of the VAT code. This is the percentage at the moment the invoice is created. It's also used for the default calculation of VAT amounts and VAT base amounts */
		VATPercentage?: number | null;
	};
	'salesInvoices.create': {
		division: number;
		/** Primary key */
		InvoiceID?: string | null;
		/** Discount amount in the default currency of the company */
		AmountDiscount?: number | null;
		/** Discount amount exclude VAT in the default currency of the company */
		AmountDiscountExclVat?: number | null;
		/** Currency for the invoice. Default this is the currency of the administration */
		Currency?: string | null;
		/** Delivery account for invoice */
		DeliverTo?: string | null;
		/** Address of delivery as per invoice delivery account */
		DeliverToAddress?: string | null;
		/** Delivery account person for invoice */
		DeliverToContactPerson?: string | null;
		/** Description. Can be different for header and lines */
		Description?: string | null;
		/** Discount percentage */
		Discount?: number | null;
		/** Document that is manually linked to the invoice */
		Document?: string | null;
		/** The due date for payments. This date is calculated based on the EntryDate and the Paymentcondition */
		DueDate?: string | null;
		/** Extra duty amount in the currency of the transaction. Both extra duty amount and VAT amount need to be specified in order to differ this property from automatically calculated. */
		ExtraDutyAmountFC?: number | null;
		/** A positive value of the amount indicates that the amount is to be paid by the customer to your G bank account.In case of a credit invoice the amount should have negative value when retrieved or posted to Exact. */
		GAccountAmountFC?: number | null;
		/** Address of Incoterm */
		IncotermAddress?: string | null;
		/** Code of Incoterm */
		IncotermCode?: string | null;
		/** Version of Incoterm Supported version for Incoterms : 2010, 2020 */
		IncotermVersion?: number | null;
		/** Detailed information on the status of the sales invoice in case of collaboration with 3rd parties like Peppol */
		InvoiceStatusInformation?: string | null;
		/** Reference to the Customer who will receive the invoice */
		InvoiceTo?: string | null;
		/** Reference to the Contact person of the customer who will receive the invoice */
		InvoiceToContactPerson?: string | null;
		/** Indicates whether the invoice has extra duty */
		IsExtraDuty?: boolean | null;
		/** The journal code. Every invoice should be linked to a sales journal */
		Journal: string | null;
		/** Order date */
		OrderDate?: string | null;
		/** Customer who ordered the invoice */
		OrderedBy: string | null;
		/** Contact person of customer who ordered the invoice */
		OrderedByContactPerson?: string | null;
		/** Number to identify the order. By default the number is based on a setting for the first free number, but you can post your own number. */
		OrderNumber?: number | null;
		/** The payment condition used for due date and discount calculation */
		PaymentCondition?: string | null;
		/** Payment reference for sales invoice */
		PaymentReference?: string | null;
		/** Extra remarks */
		Remarks?: string | null;
		/** ID of Sales channel. */
		SalesChannel?: string | null;
		/** Sales representative */
		Salesperson?: string | null;
		/** ID of selection code. Only supported by the Plus, Professional and Premium for Wholesale & Distribution and Manufacturing */
		SelectionCode?: string | null;
		/** Shipping method ID */
		ShippingMethod?: string | null;
		/** Obsolete */
		TaxSchedule?: string | null;
		/** Indicates the type of invoice Values: 8020 - Sales invoices, 8021 - Sales credit note, 8023 - Direct sales invoice, 8024 - Direct credit note. Type 8023 and 8024 are only supported by the Plus, Professional and Premium editions for Wholesale & Distribution and Manufacturing */
		Type?: number | null;
		/** Mandatory for direct sales invoice/credit note, cannot be set for normal sales invoice/credit note. */
		Warehouse?: string | null;
		/** Withholding tax amount applied to sales invoice. Not supported in The Netherlands. */
		WithholdingTaxAmountFC?: number | null;
		/** Withholding tax base amount to calculate withholding amount. Not supported in The Netherlands. */
		WithholdingTaxBaseAmount?: number | null;
		/** Withholding tax percentage applied to sales invoice. Not supported in The Netherlands. */
		WithholdingTaxPercentage?: number | null;
		/** The invoice number of the customer */
		YourRef?: string | null;
		SalesInvoiceLines: Array<{
			/** For normal lines it's the amount excluding VAT */
			AmountFC?: number | null;
			/** Reference to Cost center */
			CostCenter?: string | null;
			/** Reference to Cost unit */
			CostUnit?: string | null;
			/** Delivery date of an item in a sales invoice. This is used for VAT on prepayments, only if sales order is not used in the license. */
			DeliveryDate?: string | null;
			/** Description. Can be different for header and lines */
			Description?: string | null;
			/** Discount given on the default price. Discount = (DefaultPrice of Item - PriceItem in line) / DefaultPrice of Item */
			Discount?: number | null;
			/** Link to Employee originating from time and cost transactions */
			Employee?: string | null;
			/** EndTime is used to store the last date of a period. EndTime is used in combination with StartTime */
			EndTime?: string | null;
			/** Extra duty amount in the currency of the transaction. Both extra duty amount and VAT amount need to be specified in order to differ this property from automatically calculated. */
			ExtraDutyAmountFC?: number | null;
			/** Extra duty percentage */
			ExtraDutyPercentage?: number | null;
			/** The GL Account of the sales invoice line. This field is mandatory. This field is generated based on the revenue account of the item (or the related item group). G/L Account is also used to determine whether the costcenter / costunit is mandatory */
			GLAccount?: string | null;
			/** Reference to the item that is sold in this sales invoice line */
			Item?: string | null;
			/** Net price of the sales invoice line */
			NetPrice?: number | null;
			/** Extra notes */
			Notes?: string | null;
			/** Price list */
			Pricelist?: string | null;
			/** The project to which the sales transaction line is linked. The project can be different per line. Sometimes also the project in the header is filled although this is not really used */
			Project?: string | null;
			/** WBS linked to the sales invoice */
			ProjectWBS?: string | null;
			/** The number of items sold in default units. The quantity shown in the entry screen is Quantity * UnitFactor */
			Quantity?: number | null;
			/** StartTime is used to store the first date of a period. StartTime is used in combination with EndTime */
			StartTime?: string | null;
			/** Obsolete */
			TaxSchedule?: string | null;
			/** Code of Unit */
			UnitCode?: string | null;
			/** Price per unit */
			UnitPrice?: number | null;
			/** VAT amount in the default currency of the company */
			VATAmountDC?: number | null;
			/** VAT amount in the currency of the transaction */
			VATAmountFC?: number | null;
			/** The VAT code that is used when the invoice is registered */
			VATCode?: string | null;
			/** The vat percentage of the VAT code. This is the percentage at the moment the invoice is created. It's also used for the default calculation of VAT amounts and VAT base amounts */
			VATPercentage?: number | null;
		}>;
	};
	'salesInvoices.delete': {
		division: number;
		recordId: string;
	};
	'salesInvoices.get': {
		division: number;
		recordId: string;
	};
	'salesInvoices.list': {
		filter: string;
		division: number;
		top?: number;
		skipToken?: string;
	};
	'salesInvoices.update': {
		division: number;
		recordId: string;
		/** Primary key */
		InvoiceID?: string | null;
		/** Discount amount in the default currency of the company */
		AmountDiscount?: number | null;
		/** Discount amount exclude VAT in the default currency of the company */
		AmountDiscountExclVat?: number | null;
		/** Currency for the invoice. Default this is the currency of the administration */
		Currency?: string | null;
		/** Address of delivery as per invoice delivery account */
		DeliverToAddress?: string | null;
		/** Delivery account person for invoice */
		DeliverToContactPerson?: string | null;
		/** Description. Can be different for header and lines */
		Description?: string | null;
		/** Discount percentage */
		Discount?: number | null;
		/** Document that is manually linked to the invoice */
		Document?: string | null;
		/** The due date for payments. This date is calculated based on the EntryDate and the Paymentcondition */
		DueDate?: string | null;
		/** Extra duty amount in the currency of the transaction. Both extra duty amount and VAT amount need to be specified in order to differ this property from automatically calculated. */
		ExtraDutyAmountFC?: number | null;
		/** A positive value of the amount indicates that the amount is to be paid by the customer to your G bank account.In case of a credit invoice the amount should have negative value when retrieved or posted to Exact. */
		GAccountAmountFC?: number | null;
		/** Address of Incoterm */
		IncotermAddress?: string | null;
		/** Code of Incoterm */
		IncotermCode?: string | null;
		/** Version of Incoterm Supported version for Incoterms : 2010, 2020 */
		IncotermVersion?: number | null;
		/** Detailed information on the status of the sales invoice in case of collaboration with 3rd parties like Peppol */
		InvoiceStatusInformation?: string | null;
		/** Reference to the Contact person of the customer who will receive the invoice */
		InvoiceToContactPerson?: string | null;
		/** Indicates whether the invoice has extra duty */
		IsExtraDuty?: boolean | null;
		/** Order date */
		OrderDate?: string | null;
		/** Contact person of customer who ordered the invoice */
		OrderedByContactPerson?: string | null;
		/** Number to identify the order. By default the number is based on a setting for the first free number, but you can post your own number. */
		OrderNumber?: number | null;
		/** The payment condition used for due date and discount calculation */
		PaymentCondition?: string | null;
		/** Payment reference for sales invoice */
		PaymentReference?: string | null;
		/** Extra remarks */
		Remarks?: string | null;
		/** ID of Sales channel. */
		SalesChannel?: string | null;
		/** Sales representative */
		Salesperson?: string | null;
		/** ID of selection code. Only supported by the Plus, Professional and Premium for Wholesale & Distribution and Manufacturing */
		SelectionCode?: string | null;
		/** Shipping method ID */
		ShippingMethod?: string | null;
		/** Obsolete */
		TaxSchedule?: string | null;
		/** Mandatory for direct sales invoice/credit note, cannot be set for normal sales invoice/credit note. */
		Warehouse?: string | null;
		/** Withholding tax amount applied to sales invoice. Not supported in The Netherlands. */
		WithholdingTaxAmountFC?: number | null;
		/** Withholding tax base amount to calculate withholding amount. Not supported in The Netherlands. */
		WithholdingTaxBaseAmount?: number | null;
		/** Withholding tax percentage applied to sales invoice. Not supported in The Netherlands. */
		WithholdingTaxPercentage?: number | null;
		/** The invoice number of the customer */
		YourRef?: string | null;
		SalesInvoiceLines?: Array<{
			/** For normal lines it's the amount excluding VAT */
			AmountFC?: number | null;
			/** Reference to Cost center */
			CostCenter?: string | null;
			/** Reference to Cost unit */
			CostUnit?: string | null;
			/** Delivery date of an item in a sales invoice. This is used for VAT on prepayments, only if sales order is not used in the license. */
			DeliveryDate?: string | null;
			/** Description. Can be different for header and lines */
			Description?: string | null;
			/** Discount given on the default price. Discount = (DefaultPrice of Item - PriceItem in line) / DefaultPrice of Item */
			Discount?: number | null;
			/** Link to Employee originating from time and cost transactions */
			Employee?: string | null;
			/** EndTime is used to store the last date of a period. EndTime is used in combination with StartTime */
			EndTime?: string | null;
			/** Extra duty amount in the currency of the transaction. Both extra duty amount and VAT amount need to be specified in order to differ this property from automatically calculated. */
			ExtraDutyAmountFC?: number | null;
			/** Extra duty percentage */
			ExtraDutyPercentage?: number | null;
			/** Reference to the item that is sold in this sales invoice line */
			Item?: string | null;
			/** Net price of the sales invoice line */
			NetPrice?: number | null;
			/** Extra notes */
			Notes?: string | null;
			/** Price list */
			Pricelist?: string | null;
			/** The project to which the sales transaction line is linked. The project can be different per line. Sometimes also the project in the header is filled although this is not really used */
			Project?: string | null;
			/** WBS linked to the sales invoice */
			ProjectWBS?: string | null;
			/** The number of items sold in default units. The quantity shown in the entry screen is Quantity * UnitFactor */
			Quantity?: number | null;
			/** StartTime is used to store the first date of a period. StartTime is used in combination with EndTime */
			StartTime?: string | null;
			/** Obsolete */
			TaxSchedule?: string | null;
			/** Code of Unit */
			UnitCode?: string | null;
			/** Price per unit */
			UnitPrice?: number | null;
			/** VAT amount in the default currency of the company */
			VATAmountDC?: number | null;
			/** VAT amount in the currency of the transaction */
			VATAmountFC?: number | null;
			/** The VAT code that is used when the invoice is registered */
			VATCode?: string | null;
			/** The vat percentage of the VAT code. This is the percentage at the moment the invoice is created. It's also used for the default calculation of VAT amounts and VAT base amounts */
			VATPercentage?: number | null;
		}>;
	};
	'webhookSubscriptions.create': {
		division: number;
		/** Callback URL endpoint */
		CallbackURL: string;
		/** Enable instant delivery (only supported for topic 'GoodsDeliveries'). For any other topic, return an error. */
		IsInstant?: boolean | null;
		/** Webhook subscription topic, e.g.: Accounts, Items, StockPositions */
		Topic:
			| 'Accounts'
			| 'Items'
			| 'StockPositions'
			| 'FinancialTransactions'
			| 'GoodsDeliveries'
			| 'Contacts';
		/** Subscribing User ID */
		UserID?: string | null;
	};
	'webhookSubscriptions.delete': {
		division: number;
		recordId: string;
	};
	'webhookSubscriptions.get': {
		division: number;
		recordId: string;
	};
	'webhookSubscriptions.list': {
		division: number;
		top?: number;
		skipToken?: string;
	};
	'webhookSubscriptions.update': {
		division: number;
		recordId: string;
		/** Callback URL endpoint */
		CallbackURL?: string;
		/** Enable instant delivery (only supported for topic 'GoodsDeliveries'). For any other topic, return an error. */
		IsInstant?: boolean | null;
		/** Webhook subscription topic, e.g.: Accounts, Items, StockPositions */
		Topic?:
			| 'Accounts'
			| 'Items'
			| 'StockPositions'
			| 'FinancialTransactions'
			| 'GoodsDeliveries'
			| 'Contacts';
		/** Subscribing User ID */
		UserID?: string | null;
	};
};

export type ExactOnlineOperationOutputs = {
	'accounts.create': {
		/** Primary key */
		ID?: string | null;
		/** Reference to the accountant of the customer. Conditions: The referred accountant must have value > 0 in the field IsAccountant */
		Accountant?: string | null;
		/** ID of the account manager */
		AccountManager?: string | null;
		/** Name of the account manager */
		AccountManagerFullName?: string | null;
		/** Number of the account manager */
		AccountManagerHID?: number | null;
		/** Reference to Activity sector of the account */
		ActivitySector?: string | null;
		/** Reference to Activity sub-sector of the account */
		ActivitySubSector?: string | null;
		/** Visit address first line */
		AddressLine1?: string | null;
		/** Visit address second line */
		AddressLine2?: string | null;
		/** Visit address third line */
		AddressLine3?: string | null;
		/** CRM creation source */
		AddressSource?: number | null;
		/** Automatically create entries for complete entry proposals */
		AutomaticProcessProposedEntry?: number | null;
		/** Indicates if the account is blocked */
		Blocked?: boolean | null;
		/** Obsolete */
		BRIN?: string | null;
		/** Reference to the business type of the account */
		BusinessType?: string | null;
		/** Indicates the default for the possibility to drop ship when an item is linked to a supplier */
		CanDropShip?: boolean | null;
		/** Chamber of commerce number */
		ChamberOfCommerce?: string | null;
		/** Visit address City */
		City?: string | null;
		/** Obsolete */
		Classification?: string | null;
		/** Account classification 1 */
		Classification1?: string | null;
		/** Account classification 2 */
		Classification2?: string | null;
		/** Account classification 3 */
		Classification3?: string | null;
		/** Account classification 4 */
		Classification4?: string | null;
		/** Account classification 5 */
		Classification5?: string | null;
		/** Account classification 6 */
		Classification6?: string | null;
		/** Account classification 7 */
		Classification7?: string | null;
		/** Account classification 8 */
		Classification8?: string | null;
		/** Obsolete */
		ClassificationDescription?: string | null;
		/** ID of the client group */
		ClientGroup?: string | null;
		/** Description of the client group */
		ClientGroupDescription?: string | null;
		/** Unique key, fixed length numeric string with leading spaces, length 18. IMPORTANT: When you use OData $filter on this field you have to make sure the filter parameter contains the leading spaces */
		Code?: string | null;
		/** Code under which your own company is known at the account */
		CodeAtSupplier?: string | null;
		/** Reference to Company size of the account */
		CompanySize?: string | null;
		/** Consolidation scenario (Time & Billing). Values: 0 = No consolidation, 1 = Item, 2 = Item + Project, 3 = Item + Employee, 4 = Item + Employee + Project, 5 = Project + WBS + Item, 6 = Project + WBS + Item + Employee. Item means in this case including Unit and Price, these also have to be the same… */
		ConsolidationScenario?: number | null;
		/** Date of the latest control of account data with external web service */
		ControlledDate?: string | null;
		/** Obsolete */
		Costcenter?: string | null;
		/** Obsolete */
		CostcenterDescription?: string | null;
		/** Obsolete */
		CostPaid?: number | null;
		/** Country code */
		Country?: string | null;
		/** Country name */
		CountryName?: string | null;
		/** Creation date */
		Created?: string | null;
		/** User ID of creator */
		Creator?: string | null;
		/** Name of creator */
		CreatorFullName?: string | null;
		/** Maximum amount of credit for Purchase. If no value has been defined, there is no credit limit */
		CreditLinePurchase?: number | null;
		/** Maximum amount of credit for sales. If no value has been defined, there is no credit limit */
		CreditLineSales?: number | null;
		/** Obsolete */
		Currency?: string | null;
		/** Obsolete */
		CustomerSince?: string | null;
		/** Custom field endpoint. Provided only for the Exact Online Premium users. */
		CustomField?: string | null;
		/** DATEV creditor code for Germany legislation */
		DatevCreditorCode?: string | null;
		/** DATEV debtor code for Germany legislation */
		DatevDebtorCode?: string | null;
		/** Indicates how deliveries are handled. Values: 0 = Partial, orders can be delivered partial, 1 = Complete the order needs to be complete to deliver, 2 = Partial without backorder when deliver partially the remainder of the order is completed without delivery */
		DeliveryAdvice?: number | null;
		/** Default discount percentage for purchase. This is stored as a fraction. ie 5.5% is stored as .055 */
		DiscountPurchase?: number | null;
		/** Default discount percentage for sales. This is stored as a fraction. ie 5.5% is stored as .055 */
		DiscountSales?: number | null;
		/** Division code */
		Division?: number | null;
		/** Obsolete */
		Document?: string | null;
		/** Obsolete */
		DunsNumber?: string | null;
		/** E-Mail address of the account */
		Email?: string | null;
		/** Indicates whether payment link is activated for sales */
		EnableSalesPaymentLink?: boolean | null;
		/** Determines in combination with the start date if the account is active. If the current date is > end date the account is inactive */
		EndDate?: string | null;
		/** EORI number */
		EORINumber?: string | null;
		/** RegistrationDate */
		EstablishedDate?: string | null;
		/** Fax number */
		Fax?: string | null;
		/** Default (corporate) GL offset account for purchase (cost) */
		GLAccountPurchase?: string | null;
		/** Default (corporate) GL offset account for sales (revenue) */
		GLAccountSales?: string | null;
		/** Default GL account for Accounts Payable */
		GLAP?: string | null;
		/** Default GL account for Accounts Receivable */
		GLAR?: string | null;
		/** Global Location Number can be used by companies to identify their locations, giving them complete flexibility to identify any type or level of location required */
		GlnNumber?: string | null;
		/** Indicates whether a customer has withholding tax on sales */
		HasWithholdingTaxSales?: boolean | null;
		/** Suppressed warning message when there is duplication on the DATEV code */
		IgnoreDatevWarningMessage?: boolean | null;
		/** Address of Incoterm for Purchase */
		IncotermAddressPurchase?: string | null;
		/** Address of Incoterm for Sales */
		IncotermAddressSales?: string | null;
		/** Code of Incoterm for Purchase */
		IncotermCodePurchase?: string | null;
		/** Code of Incoterm for Sales */
		IncotermCodeSales?: string | null;
		/** Version of Incoterm for Purchase Supported version for Incoterms : 2010, 2020 */
		IncotermVersionPurchase?: number | null;
		/** Version of Incoterm for Sales Supported version for Incoterms : 2010, 2020 */
		IncotermVersionSales?: number | null;
		/** Intrastat Area */
		IntraStatArea?: string | null;
		/** Intrastat delivery method */
		IntraStatDeliveryTerm?: string | null;
		/** System for Intrastat */
		IntraStatSystem?: string | null;
		/** Transaction type A for Intrastat */
		IntraStatTransactionA?: string | null;
		/** Transaction type B for Intrastat */
		IntraStatTransactionB?: string | null;
		/** Transport method for Intrastat */
		IntraStatTransportMethod?: string | null;
		/** ID of account to be invoiced instead of this account */
		InvoiceAccount?: string | null;
		/** Code of InvoiceAccount */
		InvoiceAccountCode?: string | null;
		/** Name of InvoiceAccount */
		InvoiceAccountName?: string | null;
		/** Indicates which attachment types should be sent when a sales invoice is printed. Only values in related table with Invoice=1 are allowed */
		InvoiceAttachmentType?: number | null;
		/** Method of sending for sales invoices. Values: 1: Paper, 2: EMail, 4: Mailbox (electronic exchange), 8: Send and track, 32: Send via Peppol Take notes: To use the '4 - Mailbox (electronic exchange)' option, the 'Mailbox' feature set is required in the licence. To use the '32 - Send via Peppol'… */
		InvoicingMethod?: number | null;
		/** Indicates whether the account is an accountant. Values: 0 = No accountant, 1 = True, but accountant doesn't want his name to be published in the list of accountants, 2 = True, and accountant is published in the list of accountants */
		IsAccountant?: number | null;
		/** Indicates whether the accounti is an agency */
		IsAgency?: number | null;
		/** Indicates whtether the account is anonymised. */
		IsAnonymised?: number | null;
		/** Obsolete */
		IsBank?: boolean | null;
		/** Indicates whether the account is a competitor */
		IsCompetitor?: number | null;
		/** Indicates whether a customer is eligible for extra duty */
		IsExtraDuty?: boolean | null;
		/** Indicates if the account is excluded from mailing marketing information */
		IsMailing?: number | null;
		/** Obsolete */
		IsMember?: boolean | null;
		/** Indicates whether the account is a pilot account */
		IsPilot?: boolean | null;
		/** Obsolete */
		IsPurchase?: boolean | null;
		/** Indicates whether the account is a reseller */
		IsReseller?: boolean | null;
		/** Indicates whether the account is allowed for sales */
		IsSales?: boolean | null;
		/** Indicates whether the account is a supplier */
		IsSupplier?: boolean | null;
		/** Language code */
		Language?: string | null;
		/** Language description */
		LanguageDescription?: string | null;
		/** Latitude (used by Google maps) */
		Latitude?: number | null;
		/** Reference to Lead purpose of an account */
		LeadPurpose?: string | null;
		/** Reference to Lead source of an account */
		LeadSource?: string | null;
		/** Bytes of the logo image */
		Logo?: string | null;
		/** The file name (without path, but with extension) of the image */
		LogoFileName?: string | null;
		/** Thumbnail url of the logo */
		LogoThumbnailUrl?: string | null;
		/** Url to retrieve the logo */
		LogoUrl?: string | null;
		/** Longitude (used by Google maps) */
		Longitude?: number | null;
		/** Reference to main contact person */
		MainContact?: string | null;
		/** Last modified date */
		Modified?: string | null;
		/** User ID of modifier */
		Modifier?: string | null;
		/** Name of modifier */
		ModifierFullName?: string | null;
		/** Account name */
		Name?: string | null;
		/** Dutch government identification number */
		OINNumber?: string | null;
		/** ID of the parent account */
		Parent?: string | null;
		/** Indicates the loan repayment plan for UK legislation */
		PayAsYouEarn?: string | null;
		/** Code of default payment condition for purchase */
		PaymentConditionPurchase?: string | null;
		/** Description of PaymentConditionPurchase */
		PaymentConditionPurchaseDescription?: string | null;
		/** Code of default payment condition for sales */
		PaymentConditionSales?: string | null;
		/** Description of PaymentConditionSales */
		PaymentConditionSalesDescription?: string | null;
		/** Peppol identifier user entered manually, corresponds to picked peppol adress */
		PeppolIdentifier?: string | null;
		/** Peppol identifier type that user picked manually - GLN, COC, etc */
		PeppolIdentifierType?: number | null;
		/** Phone number */
		Phone?: string | null;
		/** Phone number extention */
		PhoneExtension?: string | null;
		/** Visit address postcode */
		Postcode?: string | null;
		/** Default sales price list for account */
		PriceList?: string | null;
		/** Currency of purchase Take notes: If the currency code input is not in the active currencies, the value will be set to empty. */
		PurchaseCurrency?: string | null;
		/** Description of PurchaseCurrency */
		PurchaseCurrencyDescription?: string | null;
		/** Indicates number of days required to receive a purchase. Acts as a default */
		PurchaseLeadDays?: number | null;
		/** Default VAT code used for purchase entries */
		PurchaseVATCode?: string | null;
		/** Description of PurchaseVATCode */
		PurchaseVATCodeDescription?: string | null;
		/** Define the relation that should be taken in the official document of the rewarding fiscal fiches Belcotax */
		RecepientOfCommissions?: boolean | null;
		/** Remarks */
		Remarks?: string | null;
		/** ID of the reseller account. Conditions: the target account must have the property IsReseller turned on */
		Reseller?: string | null;
		/** Code of Reseller */
		ResellerCode?: string | null;
		/** Name of Reseller */
		ResellerName?: string | null;
		/** Fiscal number for NL legislation */
		RSIN?: string | null;
		/** Currency of Sales used for Time & Billing Take notes: If the currency code input is not in the active currencies, the value will be set to empty. */
		SalesCurrency?: string | null;
		/** Description of SalesCurrency */
		SalesCurrencyDescription?: string | null;
		/** Obsolete */
		SalesTaxSchedule?: string | null;
		/** Obsolete */
		SalesTaxScheduleCode?: string | null;
		/** Obsolete */
		SalesTaxScheduleDescription?: string | null;
		/** Default VAT code for a sales entry */
		SalesVATCode?: string | null;
		/** Description of SalesVATCode */
		SalesVATCodeDescription?: string | null;
		/** Search code */
		SearchCode?: string | null;
		/** Security level (0 - 100) */
		SecurityLevel?: number | null;
		/** Separate invoice per project (Time & Billing) */
		SeparateInvPerProject?: number | null;
		/** Indicates how invoices are generated from subscriptions. 0 = subscriptions belonging to the same customer are combined in a single invoice. 1 = each subscription results in one invoice. In both cases, each individual subscription line results in one invoice line */
		SeparateInvPerSubscription?: number | null;
		/** Indicates the number of days it takes to send goods to the customer. Acts as a default */
		ShippingLeadDays?: number | null;
		/** Default shipping method */
		ShippingMethod?: string | null;
		/** Indicates whether to display Ordered by account's remarks when creating a new sales order */
		ShowRemarkForSales?: boolean | null;
		/** CRM creation source */
		Source?: number | null;
		/** Indicates in combination with the end date if the account is active */
		StartDate?: string | null;
		/** State/Province/County code When changing the Country and the State is filled, the State must be assigned with a valid value from the selected country or set to empty */
		State?: string | null;
		/** Name of State */
		StateName?: string | null;
		/** If the status field is filled this means the account is a customer. The value indicates the customer status. Possible values: A=None, S=Suspect, P=Prospect, C=Customer */
		Status?: string | null;
		/** Obsolete */
		StatusSince?: string | null;
		/** Trade name can be registered and shown with the client (for all legislations) */
		TradeName?: string | null;
		/** Account type: Values: A = Relation, D = Division */
		Type?: string | null;
		/** Unique taxpayer reference for UK legislation */
		UniqueTaxpayerReference?: string | null;
		/** Indicates the VAT status of an account to be able to identify the relation that should be selected in the VAT debtor listing in Belgium */
		VATLiability?: string | null;
		/** Website of the account */
		Website?: string | null;
	};
	'accounts.delete': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.get': {
		/** Primary key */
		ID?: string | null;
		/** Reference to the accountant of the customer. Conditions: The referred accountant must have value > 0 in the field IsAccountant */
		Accountant?: string | null;
		/** ID of the account manager */
		AccountManager?: string | null;
		/** Name of the account manager */
		AccountManagerFullName?: string | null;
		/** Number of the account manager */
		AccountManagerHID?: number | null;
		/** Reference to Activity sector of the account */
		ActivitySector?: string | null;
		/** Reference to Activity sub-sector of the account */
		ActivitySubSector?: string | null;
		/** Visit address first line */
		AddressLine1?: string | null;
		/** Visit address second line */
		AddressLine2?: string | null;
		/** Visit address third line */
		AddressLine3?: string | null;
		/** CRM creation source */
		AddressSource?: number | null;
		/** Automatically create entries for complete entry proposals */
		AutomaticProcessProposedEntry?: number | null;
		/** Indicates if the account is blocked */
		Blocked?: boolean | null;
		/** Obsolete */
		BRIN?: string | null;
		/** Reference to the business type of the account */
		BusinessType?: string | null;
		/** Indicates the default for the possibility to drop ship when an item is linked to a supplier */
		CanDropShip?: boolean | null;
		/** Chamber of commerce number */
		ChamberOfCommerce?: string | null;
		/** Visit address City */
		City?: string | null;
		/** Obsolete */
		Classification?: string | null;
		/** Account classification 1 */
		Classification1?: string | null;
		/** Account classification 2 */
		Classification2?: string | null;
		/** Account classification 3 */
		Classification3?: string | null;
		/** Account classification 4 */
		Classification4?: string | null;
		/** Account classification 5 */
		Classification5?: string | null;
		/** Account classification 6 */
		Classification6?: string | null;
		/** Account classification 7 */
		Classification7?: string | null;
		/** Account classification 8 */
		Classification8?: string | null;
		/** Obsolete */
		ClassificationDescription?: string | null;
		/** ID of the client group */
		ClientGroup?: string | null;
		/** Description of the client group */
		ClientGroupDescription?: string | null;
		/** Unique key, fixed length numeric string with leading spaces, length 18. IMPORTANT: When you use OData $filter on this field you have to make sure the filter parameter contains the leading spaces */
		Code?: string | null;
		/** Code under which your own company is known at the account */
		CodeAtSupplier?: string | null;
		/** Reference to Company size of the account */
		CompanySize?: string | null;
		/** Consolidation scenario (Time & Billing). Values: 0 = No consolidation, 1 = Item, 2 = Item + Project, 3 = Item + Employee, 4 = Item + Employee + Project, 5 = Project + WBS + Item, 6 = Project + WBS + Item + Employee. Item means in this case including Unit and Price, these also have to be the same… */
		ConsolidationScenario?: number | null;
		/** Date of the latest control of account data with external web service */
		ControlledDate?: string | null;
		/** Obsolete */
		Costcenter?: string | null;
		/** Obsolete */
		CostcenterDescription?: string | null;
		/** Obsolete */
		CostPaid?: number | null;
		/** Country code */
		Country?: string | null;
		/** Country name */
		CountryName?: string | null;
		/** Creation date */
		Created?: string | null;
		/** User ID of creator */
		Creator?: string | null;
		/** Name of creator */
		CreatorFullName?: string | null;
		/** Maximum amount of credit for Purchase. If no value has been defined, there is no credit limit */
		CreditLinePurchase?: number | null;
		/** Maximum amount of credit for sales. If no value has been defined, there is no credit limit */
		CreditLineSales?: number | null;
		/** Obsolete */
		Currency?: string | null;
		/** Obsolete */
		CustomerSince?: string | null;
		/** Custom field endpoint. Provided only for the Exact Online Premium users. */
		CustomField?: string | null;
		/** DATEV creditor code for Germany legislation */
		DatevCreditorCode?: string | null;
		/** DATEV debtor code for Germany legislation */
		DatevDebtorCode?: string | null;
		/** Indicates how deliveries are handled. Values: 0 = Partial, orders can be delivered partial, 1 = Complete the order needs to be complete to deliver, 2 = Partial without backorder when deliver partially the remainder of the order is completed without delivery */
		DeliveryAdvice?: number | null;
		/** Default discount percentage for purchase. This is stored as a fraction. ie 5.5% is stored as .055 */
		DiscountPurchase?: number | null;
		/** Default discount percentage for sales. This is stored as a fraction. ie 5.5% is stored as .055 */
		DiscountSales?: number | null;
		/** Division code */
		Division?: number | null;
		/** Obsolete */
		Document?: string | null;
		/** Obsolete */
		DunsNumber?: string | null;
		/** E-Mail address of the account */
		Email?: string | null;
		/** Indicates whether payment link is activated for sales */
		EnableSalesPaymentLink?: boolean | null;
		/** Determines in combination with the start date if the account is active. If the current date is > end date the account is inactive */
		EndDate?: string | null;
		/** EORI number */
		EORINumber?: string | null;
		/** RegistrationDate */
		EstablishedDate?: string | null;
		/** Fax number */
		Fax?: string | null;
		/** Default (corporate) GL offset account for purchase (cost) */
		GLAccountPurchase?: string | null;
		/** Default (corporate) GL offset account for sales (revenue) */
		GLAccountSales?: string | null;
		/** Default GL account for Accounts Payable */
		GLAP?: string | null;
		/** Default GL account for Accounts Receivable */
		GLAR?: string | null;
		/** Global Location Number can be used by companies to identify their locations, giving them complete flexibility to identify any type or level of location required */
		GlnNumber?: string | null;
		/** Indicates whether a customer has withholding tax on sales */
		HasWithholdingTaxSales?: boolean | null;
		/** Suppressed warning message when there is duplication on the DATEV code */
		IgnoreDatevWarningMessage?: boolean | null;
		/** Address of Incoterm for Purchase */
		IncotermAddressPurchase?: string | null;
		/** Address of Incoterm for Sales */
		IncotermAddressSales?: string | null;
		/** Code of Incoterm for Purchase */
		IncotermCodePurchase?: string | null;
		/** Code of Incoterm for Sales */
		IncotermCodeSales?: string | null;
		/** Version of Incoterm for Purchase Supported version for Incoterms : 2010, 2020 */
		IncotermVersionPurchase?: number | null;
		/** Version of Incoterm for Sales Supported version for Incoterms : 2010, 2020 */
		IncotermVersionSales?: number | null;
		/** Intrastat Area */
		IntraStatArea?: string | null;
		/** Intrastat delivery method */
		IntraStatDeliveryTerm?: string | null;
		/** System for Intrastat */
		IntraStatSystem?: string | null;
		/** Transaction type A for Intrastat */
		IntraStatTransactionA?: string | null;
		/** Transaction type B for Intrastat */
		IntraStatTransactionB?: string | null;
		/** Transport method for Intrastat */
		IntraStatTransportMethod?: string | null;
		/** ID of account to be invoiced instead of this account */
		InvoiceAccount?: string | null;
		/** Code of InvoiceAccount */
		InvoiceAccountCode?: string | null;
		/** Name of InvoiceAccount */
		InvoiceAccountName?: string | null;
		/** Indicates which attachment types should be sent when a sales invoice is printed. Only values in related table with Invoice=1 are allowed */
		InvoiceAttachmentType?: number | null;
		/** Method of sending for sales invoices. Values: 1: Paper, 2: EMail, 4: Mailbox (electronic exchange), 8: Send and track, 32: Send via Peppol Take notes: To use the '4 - Mailbox (electronic exchange)' option, the 'Mailbox' feature set is required in the licence. To use the '32 - Send via Peppol'… */
		InvoicingMethod?: number | null;
		/** Indicates whether the account is an accountant. Values: 0 = No accountant, 1 = True, but accountant doesn't want his name to be published in the list of accountants, 2 = True, and accountant is published in the list of accountants */
		IsAccountant?: number | null;
		/** Indicates whether the accounti is an agency */
		IsAgency?: number | null;
		/** Indicates whtether the account is anonymised. */
		IsAnonymised?: number | null;
		/** Obsolete */
		IsBank?: boolean | null;
		/** Indicates whether the account is a competitor */
		IsCompetitor?: number | null;
		/** Indicates whether a customer is eligible for extra duty */
		IsExtraDuty?: boolean | null;
		/** Indicates if the account is excluded from mailing marketing information */
		IsMailing?: number | null;
		/** Obsolete */
		IsMember?: boolean | null;
		/** Indicates whether the account is a pilot account */
		IsPilot?: boolean | null;
		/** Obsolete */
		IsPurchase?: boolean | null;
		/** Indicates whether the account is a reseller */
		IsReseller?: boolean | null;
		/** Indicates whether the account is allowed for sales */
		IsSales?: boolean | null;
		/** Indicates whether the account is a supplier */
		IsSupplier?: boolean | null;
		/** Language code */
		Language?: string | null;
		/** Language description */
		LanguageDescription?: string | null;
		/** Latitude (used by Google maps) */
		Latitude?: number | null;
		/** Reference to Lead purpose of an account */
		LeadPurpose?: string | null;
		/** Reference to Lead source of an account */
		LeadSource?: string | null;
		/** Bytes of the logo image */
		Logo?: string | null;
		/** The file name (without path, but with extension) of the image */
		LogoFileName?: string | null;
		/** Thumbnail url of the logo */
		LogoThumbnailUrl?: string | null;
		/** Url to retrieve the logo */
		LogoUrl?: string | null;
		/** Longitude (used by Google maps) */
		Longitude?: number | null;
		/** Reference to main contact person */
		MainContact?: string | null;
		/** Last modified date */
		Modified?: string | null;
		/** User ID of modifier */
		Modifier?: string | null;
		/** Name of modifier */
		ModifierFullName?: string | null;
		/** Account name */
		Name?: string | null;
		/** Dutch government identification number */
		OINNumber?: string | null;
		/** ID of the parent account */
		Parent?: string | null;
		/** Indicates the loan repayment plan for UK legislation */
		PayAsYouEarn?: string | null;
		/** Code of default payment condition for purchase */
		PaymentConditionPurchase?: string | null;
		/** Description of PaymentConditionPurchase */
		PaymentConditionPurchaseDescription?: string | null;
		/** Code of default payment condition for sales */
		PaymentConditionSales?: string | null;
		/** Description of PaymentConditionSales */
		PaymentConditionSalesDescription?: string | null;
		/** Peppol identifier user entered manually, corresponds to picked peppol adress */
		PeppolIdentifier?: string | null;
		/** Peppol identifier type that user picked manually - GLN, COC, etc */
		PeppolIdentifierType?: number | null;
		/** Phone number */
		Phone?: string | null;
		/** Phone number extention */
		PhoneExtension?: string | null;
		/** Visit address postcode */
		Postcode?: string | null;
		/** Default sales price list for account */
		PriceList?: string | null;
		/** Currency of purchase Take notes: If the currency code input is not in the active currencies, the value will be set to empty. */
		PurchaseCurrency?: string | null;
		/** Description of PurchaseCurrency */
		PurchaseCurrencyDescription?: string | null;
		/** Indicates number of days required to receive a purchase. Acts as a default */
		PurchaseLeadDays?: number | null;
		/** Default VAT code used for purchase entries */
		PurchaseVATCode?: string | null;
		/** Description of PurchaseVATCode */
		PurchaseVATCodeDescription?: string | null;
		/** Define the relation that should be taken in the official document of the rewarding fiscal fiches Belcotax */
		RecepientOfCommissions?: boolean | null;
		/** Remarks */
		Remarks?: string | null;
		/** ID of the reseller account. Conditions: the target account must have the property IsReseller turned on */
		Reseller?: string | null;
		/** Code of Reseller */
		ResellerCode?: string | null;
		/** Name of Reseller */
		ResellerName?: string | null;
		/** Fiscal number for NL legislation */
		RSIN?: string | null;
		/** Currency of Sales used for Time & Billing Take notes: If the currency code input is not in the active currencies, the value will be set to empty. */
		SalesCurrency?: string | null;
		/** Description of SalesCurrency */
		SalesCurrencyDescription?: string | null;
		/** Obsolete */
		SalesTaxSchedule?: string | null;
		/** Obsolete */
		SalesTaxScheduleCode?: string | null;
		/** Obsolete */
		SalesTaxScheduleDescription?: string | null;
		/** Default VAT code for a sales entry */
		SalesVATCode?: string | null;
		/** Description of SalesVATCode */
		SalesVATCodeDescription?: string | null;
		/** Search code */
		SearchCode?: string | null;
		/** Security level (0 - 100) */
		SecurityLevel?: number | null;
		/** Separate invoice per project (Time & Billing) */
		SeparateInvPerProject?: number | null;
		/** Indicates how invoices are generated from subscriptions. 0 = subscriptions belonging to the same customer are combined in a single invoice. 1 = each subscription results in one invoice. In both cases, each individual subscription line results in one invoice line */
		SeparateInvPerSubscription?: number | null;
		/** Indicates the number of days it takes to send goods to the customer. Acts as a default */
		ShippingLeadDays?: number | null;
		/** Default shipping method */
		ShippingMethod?: string | null;
		/** Indicates whether to display Ordered by account's remarks when creating a new sales order */
		ShowRemarkForSales?: boolean | null;
		/** CRM creation source */
		Source?: number | null;
		/** Indicates in combination with the end date if the account is active */
		StartDate?: string | null;
		/** State/Province/County code When changing the Country and the State is filled, the State must be assigned with a valid value from the selected country or set to empty */
		State?: string | null;
		/** Name of State */
		StateName?: string | null;
		/** If the status field is filled this means the account is a customer. The value indicates the customer status. Possible values: A=None, S=Suspect, P=Prospect, C=Customer */
		Status?: string | null;
		/** Obsolete */
		StatusSince?: string | null;
		/** Trade name can be registered and shown with the client (for all legislations) */
		TradeName?: string | null;
		/** Account type: Values: A = Relation, D = Division */
		Type?: string | null;
		/** Unique taxpayer reference for UK legislation */
		UniqueTaxpayerReference?: string | null;
		/** Indicates the VAT status of an account to be able to identify the relation that should be selected in the VAT debtor listing in Belgium */
		VATLiability?: string | null;
		/** Website of the account */
		Website?: string | null;
	};
	'accounts.list': {
		items?: Array<{
			/** Primary key */
			ID?: string | null;
			/** Reference to the accountant of the customer. Conditions: The referred accountant must have value > 0 in the field IsAccountant */
			Accountant?: string | null;
			/** ID of the account manager */
			AccountManager?: string | null;
			/** Name of the account manager */
			AccountManagerFullName?: string | null;
			/** Number of the account manager */
			AccountManagerHID?: number | null;
			/** Reference to Activity sector of the account */
			ActivitySector?: string | null;
			/** Reference to Activity sub-sector of the account */
			ActivitySubSector?: string | null;
			/** Visit address first line */
			AddressLine1?: string | null;
			/** Visit address second line */
			AddressLine2?: string | null;
			/** Visit address third line */
			AddressLine3?: string | null;
			/** CRM creation source */
			AddressSource?: number | null;
			/** Automatically create entries for complete entry proposals */
			AutomaticProcessProposedEntry?: number | null;
			/** Indicates if the account is blocked */
			Blocked?: boolean | null;
			/** Obsolete */
			BRIN?: string | null;
			/** Reference to the business type of the account */
			BusinessType?: string | null;
			/** Indicates the default for the possibility to drop ship when an item is linked to a supplier */
			CanDropShip?: boolean | null;
			/** Chamber of commerce number */
			ChamberOfCommerce?: string | null;
			/** Visit address City */
			City?: string | null;
			/** Obsolete */
			Classification?: string | null;
			/** Account classification 1 */
			Classification1?: string | null;
			/** Account classification 2 */
			Classification2?: string | null;
			/** Account classification 3 */
			Classification3?: string | null;
			/** Account classification 4 */
			Classification4?: string | null;
			/** Account classification 5 */
			Classification5?: string | null;
			/** Account classification 6 */
			Classification6?: string | null;
			/** Account classification 7 */
			Classification7?: string | null;
			/** Account classification 8 */
			Classification8?: string | null;
			/** Obsolete */
			ClassificationDescription?: string | null;
			/** ID of the client group */
			ClientGroup?: string | null;
			/** Description of the client group */
			ClientGroupDescription?: string | null;
			/** Unique key, fixed length numeric string with leading spaces, length 18. IMPORTANT: When you use OData $filter on this field you have to make sure the filter parameter contains the leading spaces */
			Code?: string | null;
			/** Code under which your own company is known at the account */
			CodeAtSupplier?: string | null;
			/** Reference to Company size of the account */
			CompanySize?: string | null;
			/** Consolidation scenario (Time & Billing). Values: 0 = No consolidation, 1 = Item, 2 = Item + Project, 3 = Item + Employee, 4 = Item + Employee + Project, 5 = Project + WBS + Item, 6 = Project + WBS + Item + Employee. Item means in this case including Unit and Price, these also have to be the same… */
			ConsolidationScenario?: number | null;
			/** Date of the latest control of account data with external web service */
			ControlledDate?: string | null;
			/** Obsolete */
			Costcenter?: string | null;
			/** Obsolete */
			CostcenterDescription?: string | null;
			/** Obsolete */
			CostPaid?: number | null;
			/** Country code */
			Country?: string | null;
			/** Country name */
			CountryName?: string | null;
			/** Creation date */
			Created?: string | null;
			/** User ID of creator */
			Creator?: string | null;
			/** Name of creator */
			CreatorFullName?: string | null;
			/** Maximum amount of credit for Purchase. If no value has been defined, there is no credit limit */
			CreditLinePurchase?: number | null;
			/** Maximum amount of credit for sales. If no value has been defined, there is no credit limit */
			CreditLineSales?: number | null;
			/** Obsolete */
			Currency?: string | null;
			/** Obsolete */
			CustomerSince?: string | null;
			/** Custom field endpoint. Provided only for the Exact Online Premium users. */
			CustomField?: string | null;
			/** DATEV creditor code for Germany legislation */
			DatevCreditorCode?: string | null;
			/** DATEV debtor code for Germany legislation */
			DatevDebtorCode?: string | null;
			/** Indicates how deliveries are handled. Values: 0 = Partial, orders can be delivered partial, 1 = Complete the order needs to be complete to deliver, 2 = Partial without backorder when deliver partially the remainder of the order is completed without delivery */
			DeliveryAdvice?: number | null;
			/** Default discount percentage for purchase. This is stored as a fraction. ie 5.5% is stored as .055 */
			DiscountPurchase?: number | null;
			/** Default discount percentage for sales. This is stored as a fraction. ie 5.5% is stored as .055 */
			DiscountSales?: number | null;
			/** Division code */
			Division?: number | null;
			/** Obsolete */
			Document?: string | null;
			/** Obsolete */
			DunsNumber?: string | null;
			/** E-Mail address of the account */
			Email?: string | null;
			/** Indicates whether payment link is activated for sales */
			EnableSalesPaymentLink?: boolean | null;
			/** Determines in combination with the start date if the account is active. If the current date is > end date the account is inactive */
			EndDate?: string | null;
			/** EORI number */
			EORINumber?: string | null;
			/** RegistrationDate */
			EstablishedDate?: string | null;
			/** Fax number */
			Fax?: string | null;
			/** Default (corporate) GL offset account for purchase (cost) */
			GLAccountPurchase?: string | null;
			/** Default (corporate) GL offset account for sales (revenue) */
			GLAccountSales?: string | null;
			/** Default GL account for Accounts Payable */
			GLAP?: string | null;
			/** Default GL account for Accounts Receivable */
			GLAR?: string | null;
			/** Global Location Number can be used by companies to identify their locations, giving them complete flexibility to identify any type or level of location required */
			GlnNumber?: string | null;
			/** Indicates whether a customer has withholding tax on sales */
			HasWithholdingTaxSales?: boolean | null;
			/** Suppressed warning message when there is duplication on the DATEV code */
			IgnoreDatevWarningMessage?: boolean | null;
			/** Address of Incoterm for Purchase */
			IncotermAddressPurchase?: string | null;
			/** Address of Incoterm for Sales */
			IncotermAddressSales?: string | null;
			/** Code of Incoterm for Purchase */
			IncotermCodePurchase?: string | null;
			/** Code of Incoterm for Sales */
			IncotermCodeSales?: string | null;
			/** Version of Incoterm for Purchase Supported version for Incoterms : 2010, 2020 */
			IncotermVersionPurchase?: number | null;
			/** Version of Incoterm for Sales Supported version for Incoterms : 2010, 2020 */
			IncotermVersionSales?: number | null;
			/** Intrastat Area */
			IntraStatArea?: string | null;
			/** Intrastat delivery method */
			IntraStatDeliveryTerm?: string | null;
			/** System for Intrastat */
			IntraStatSystem?: string | null;
			/** Transaction type A for Intrastat */
			IntraStatTransactionA?: string | null;
			/** Transaction type B for Intrastat */
			IntraStatTransactionB?: string | null;
			/** Transport method for Intrastat */
			IntraStatTransportMethod?: string | null;
			/** ID of account to be invoiced instead of this account */
			InvoiceAccount?: string | null;
			/** Code of InvoiceAccount */
			InvoiceAccountCode?: string | null;
			/** Name of InvoiceAccount */
			InvoiceAccountName?: string | null;
			/** Indicates which attachment types should be sent when a sales invoice is printed. Only values in related table with Invoice=1 are allowed */
			InvoiceAttachmentType?: number | null;
			/** Method of sending for sales invoices. Values: 1: Paper, 2: EMail, 4: Mailbox (electronic exchange), 8: Send and track, 32: Send via Peppol Take notes: To use the '4 - Mailbox (electronic exchange)' option, the 'Mailbox' feature set is required in the licence. To use the '32 - Send via Peppol'… */
			InvoicingMethod?: number | null;
			/** Indicates whether the account is an accountant. Values: 0 = No accountant, 1 = True, but accountant doesn't want his name to be published in the list of accountants, 2 = True, and accountant is published in the list of accountants */
			IsAccountant?: number | null;
			/** Indicates whether the accounti is an agency */
			IsAgency?: number | null;
			/** Indicates whtether the account is anonymised. */
			IsAnonymised?: number | null;
			/** Obsolete */
			IsBank?: boolean | null;
			/** Indicates whether the account is a competitor */
			IsCompetitor?: number | null;
			/** Indicates whether a customer is eligible for extra duty */
			IsExtraDuty?: boolean | null;
			/** Indicates if the account is excluded from mailing marketing information */
			IsMailing?: number | null;
			/** Obsolete */
			IsMember?: boolean | null;
			/** Indicates whether the account is a pilot account */
			IsPilot?: boolean | null;
			/** Obsolete */
			IsPurchase?: boolean | null;
			/** Indicates whether the account is a reseller */
			IsReseller?: boolean | null;
			/** Indicates whether the account is allowed for sales */
			IsSales?: boolean | null;
			/** Indicates whether the account is a supplier */
			IsSupplier?: boolean | null;
			/** Language code */
			Language?: string | null;
			/** Language description */
			LanguageDescription?: string | null;
			/** Latitude (used by Google maps) */
			Latitude?: number | null;
			/** Reference to Lead purpose of an account */
			LeadPurpose?: string | null;
			/** Reference to Lead source of an account */
			LeadSource?: string | null;
			/** Bytes of the logo image */
			Logo?: string | null;
			/** The file name (without path, but with extension) of the image */
			LogoFileName?: string | null;
			/** Thumbnail url of the logo */
			LogoThumbnailUrl?: string | null;
			/** Url to retrieve the logo */
			LogoUrl?: string | null;
			/** Longitude (used by Google maps) */
			Longitude?: number | null;
			/** Reference to main contact person */
			MainContact?: string | null;
			/** Last modified date */
			Modified?: string | null;
			/** User ID of modifier */
			Modifier?: string | null;
			/** Name of modifier */
			ModifierFullName?: string | null;
			/** Account name */
			Name?: string | null;
			/** Dutch government identification number */
			OINNumber?: string | null;
			/** ID of the parent account */
			Parent?: string | null;
			/** Indicates the loan repayment plan for UK legislation */
			PayAsYouEarn?: string | null;
			/** Code of default payment condition for purchase */
			PaymentConditionPurchase?: string | null;
			/** Description of PaymentConditionPurchase */
			PaymentConditionPurchaseDescription?: string | null;
			/** Code of default payment condition for sales */
			PaymentConditionSales?: string | null;
			/** Description of PaymentConditionSales */
			PaymentConditionSalesDescription?: string | null;
			/** Peppol identifier user entered manually, corresponds to picked peppol adress */
			PeppolIdentifier?: string | null;
			/** Peppol identifier type that user picked manually - GLN, COC, etc */
			PeppolIdentifierType?: number | null;
			/** Phone number */
			Phone?: string | null;
			/** Phone number extention */
			PhoneExtension?: string | null;
			/** Visit address postcode */
			Postcode?: string | null;
			/** Default sales price list for account */
			PriceList?: string | null;
			/** Currency of purchase Take notes: If the currency code input is not in the active currencies, the value will be set to empty. */
			PurchaseCurrency?: string | null;
			/** Description of PurchaseCurrency */
			PurchaseCurrencyDescription?: string | null;
			/** Indicates number of days required to receive a purchase. Acts as a default */
			PurchaseLeadDays?: number | null;
			/** Default VAT code used for purchase entries */
			PurchaseVATCode?: string | null;
			/** Description of PurchaseVATCode */
			PurchaseVATCodeDescription?: string | null;
			/** Define the relation that should be taken in the official document of the rewarding fiscal fiches Belcotax */
			RecepientOfCommissions?: boolean | null;
			/** Remarks */
			Remarks?: string | null;
			/** ID of the reseller account. Conditions: the target account must have the property IsReseller turned on */
			Reseller?: string | null;
			/** Code of Reseller */
			ResellerCode?: string | null;
			/** Name of Reseller */
			ResellerName?: string | null;
			/** Fiscal number for NL legislation */
			RSIN?: string | null;
			/** Currency of Sales used for Time & Billing Take notes: If the currency code input is not in the active currencies, the value will be set to empty. */
			SalesCurrency?: string | null;
			/** Description of SalesCurrency */
			SalesCurrencyDescription?: string | null;
			/** Obsolete */
			SalesTaxSchedule?: string | null;
			/** Obsolete */
			SalesTaxScheduleCode?: string | null;
			/** Obsolete */
			SalesTaxScheduleDescription?: string | null;
			/** Default VAT code for a sales entry */
			SalesVATCode?: string | null;
			/** Description of SalesVATCode */
			SalesVATCodeDescription?: string | null;
			/** Search code */
			SearchCode?: string | null;
			/** Security level (0 - 100) */
			SecurityLevel?: number | null;
			/** Separate invoice per project (Time & Billing) */
			SeparateInvPerProject?: number | null;
			/** Indicates how invoices are generated from subscriptions. 0 = subscriptions belonging to the same customer are combined in a single invoice. 1 = each subscription results in one invoice. In both cases, each individual subscription line results in one invoice line */
			SeparateInvPerSubscription?: number | null;
			/** Indicates the number of days it takes to send goods to the customer. Acts as a default */
			ShippingLeadDays?: number | null;
			/** Default shipping method */
			ShippingMethod?: string | null;
			/** Indicates whether to display Ordered by account's remarks when creating a new sales order */
			ShowRemarkForSales?: boolean | null;
			/** CRM creation source */
			Source?: number | null;
			/** Indicates in combination with the end date if the account is active */
			StartDate?: string | null;
			/** State/Province/County code When changing the Country and the State is filled, the State must be assigned with a valid value from the selected country or set to empty */
			State?: string | null;
			/** Name of State */
			StateName?: string | null;
			/** If the status field is filled this means the account is a customer. The value indicates the customer status. Possible values: A=None, S=Suspect, P=Prospect, C=Customer */
			Status?: string | null;
			/** Obsolete */
			StatusSince?: string | null;
			/** Trade name can be registered and shown with the client (for all legislations) */
			TradeName?: string | null;
			/** Account type: Values: A = Relation, D = Division */
			Type?: string | null;
			/** Unique taxpayer reference for UK legislation */
			UniqueTaxpayerReference?: string | null;
			/** Indicates the VAT status of an account to be able to identify the relation that should be selected in the VAT debtor listing in Belgium */
			VATLiability?: string | null;
			/** Website of the account */
			Website?: string | null;
		}> | null;
		nextSkipToken?: string | null;
	};
	'accounts.update': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.create': {
		/** Primary key */
		ID?: string | null;
		/** The account to which the contact belongs */
		Account?: string | null;
		/** Indicates if account is a customer */
		AccountIsCustomer?: boolean | null;
		/** Indicates if account is a supplier */
		AccountIsSupplier?: boolean | null;
		/** Reference to the main contact of the account */
		AccountMainContact?: string | null;
		/** Name of the account */
		AccountName?: string | null;
		/** Second address line */
		AddressLine2?: string | null;
		/** Street name of the address */
		AddressStreet?: string | null;
		/** Street number of the address */
		AddressStreetNumber?: string | null;
		/** Street number suffix of the address */
		AddressStreetNumberSuffix?: string | null;
		/** Obsolete */
		AllowMailing?: number | null;
		/** Birth date */
		BirthDate?: string | null;
		/** Obsolete. Please don't use this field anymore as it may overwrite LastName. */
		BirthName?: string | null;
		/** Obsolete. Please don't use this field anymore as it may overwrite MiddleName. */
		BirthNamePrefix?: string | null;
		/** Birth place */
		BirthPlace?: string | null;
		/** Email address of the contact */
		BusinessEmail?: string | null;
		/** Fax of the contact */
		BusinessFax?: string | null;
		/** Mobile of the contact */
		BusinessMobile?: string | null;
		/** Phone of the contact */
		BusinessPhone?: string | null;
		/** Phone extension of the contact */
		BusinessPhoneExtension?: string | null;
		/** City */
		City?: string | null;
		/** Code of the account */
		Code?: string | null;
		/** Country code */
		Country?: string | null;
		/** Creation date */
		Created?: string | null;
		/** User ID of the creator */
		Creator?: string | null;
		/** Name of the creator */
		CreatorFullName?: string | null;
		/** Custom field endpoint. Provided only for the Exact Online Premium users. */
		CustomField?: string | null;
		/** Division code */
		Division?: number | null;
		/** Email address of the contact */
		Email?: string | null;
		/** End date */
		EndDate?: string | null;
		/** First name. Provide at least first name or last name to create a new contact */
		FirstName?: string | null;
		/** Full name (First name Middle name Last name) */
		FullName?: string | null;
		/** Gender */
		Gender?: string | null;
		/** Contact ID */
		HID?: number | null;
		/** Identification date */
		IdentificationDate?: string | null;
		/** Reference to the identification document of the contact */
		IdentificationDocument?: string | null;
		/** Reference to the user responsible for identification */
		IdentificationUser?: string | null;
		/** Initials */
		Initials?: string | null;
		/** Indicates whether the contact is anonymised. */
		IsAnonymised?: number | null;
		/** Indicates whether contacts are excluded from the marketing list */
		IsMailingExcluded?: boolean | null;
		/** Indicates if this is the main contact of the linked account */
		IsMainContact?: boolean | null;
		/** Jobtitle of the contact */
		JobTitleDescription?: string | null;
		/** Language code */
		Language?: string | null;
		/** Last name. Provide at least first name or last name to create a new contact */
		LastName?: string | null;
		/** Reference to purpose of an contact */
		LeadPurpose?: string | null;
		/** Reference to source of an contact */
		LeadSource?: string | null;
		/** The user should be able to do a full text search on these notes to gather contacts for a marketing campaign */
		MarketingNotes?: string | null;
		/** Middle name */
		MiddleName?: string | null;
		/** Business phone of the contact */
		Mobile?: string | null;
		/** Last modified date */
		Modified?: string | null;
		/** User ID of modifier */
		Modifier?: string | null;
		/** Name of the last modifier */
		ModifierFullName?: string | null;
		/** Nationality */
		Nationality?: string | null;
		/** Extra remarks */
		Notes?: string | null;
		/** Last name of partner */
		PartnerName?: string | null;
		/** Middlename of partner */
		PartnerNamePrefix?: string | null;
		/** Reference to the personal information of this contact such as name, gender, address etc. */
		Person?: string | null;
		/** Phone of the contact */
		Phone?: string | null;
		/** Phone extension of the contact */
		PhoneExtension?: string | null;
		/** This field is write-only. The picture can be downloaded through PictureUrl and PictureThumbnailUrl. */
		Picture?: string | null;
		/** Filename of the picture */
		PictureName?: string | null;
		/** Url to retrieve the picture thumbnail */
		PictureThumbnailUrl?: string | null;
		/** Url to retrieve the picture */
		PictureUrl?: string | null;
		/** Postcode */
		Postcode?: string | null;
		/** Start date */
		StartDate?: string | null;
		/** State */
		State?: string | null;
		/** Title */
		Title?: string | null;
		/** TitleAbbreviation */
		TitleAbbreviation?: string | null;
		/** TitleDescription */
		TitleDescription?: string | null;
	};
	'contacts.delete': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': {
		/** Primary key */
		ID?: string | null;
		/** The account to which the contact belongs */
		Account?: string | null;
		/** Indicates if account is a customer */
		AccountIsCustomer?: boolean | null;
		/** Indicates if account is a supplier */
		AccountIsSupplier?: boolean | null;
		/** Reference to the main contact of the account */
		AccountMainContact?: string | null;
		/** Name of the account */
		AccountName?: string | null;
		/** Second address line */
		AddressLine2?: string | null;
		/** Street name of the address */
		AddressStreet?: string | null;
		/** Street number of the address */
		AddressStreetNumber?: string | null;
		/** Street number suffix of the address */
		AddressStreetNumberSuffix?: string | null;
		/** Obsolete */
		AllowMailing?: number | null;
		/** Birth date */
		BirthDate?: string | null;
		/** Obsolete. Please don't use this field anymore as it may overwrite LastName. */
		BirthName?: string | null;
		/** Obsolete. Please don't use this field anymore as it may overwrite MiddleName. */
		BirthNamePrefix?: string | null;
		/** Birth place */
		BirthPlace?: string | null;
		/** Email address of the contact */
		BusinessEmail?: string | null;
		/** Fax of the contact */
		BusinessFax?: string | null;
		/** Mobile of the contact */
		BusinessMobile?: string | null;
		/** Phone of the contact */
		BusinessPhone?: string | null;
		/** Phone extension of the contact */
		BusinessPhoneExtension?: string | null;
		/** City */
		City?: string | null;
		/** Code of the account */
		Code?: string | null;
		/** Country code */
		Country?: string | null;
		/** Creation date */
		Created?: string | null;
		/** User ID of the creator */
		Creator?: string | null;
		/** Name of the creator */
		CreatorFullName?: string | null;
		/** Custom field endpoint. Provided only for the Exact Online Premium users. */
		CustomField?: string | null;
		/** Division code */
		Division?: number | null;
		/** Email address of the contact */
		Email?: string | null;
		/** End date */
		EndDate?: string | null;
		/** First name. Provide at least first name or last name to create a new contact */
		FirstName?: string | null;
		/** Full name (First name Middle name Last name) */
		FullName?: string | null;
		/** Gender */
		Gender?: string | null;
		/** Contact ID */
		HID?: number | null;
		/** Identification date */
		IdentificationDate?: string | null;
		/** Reference to the identification document of the contact */
		IdentificationDocument?: string | null;
		/** Reference to the user responsible for identification */
		IdentificationUser?: string | null;
		/** Initials */
		Initials?: string | null;
		/** Indicates whether the contact is anonymised. */
		IsAnonymised?: number | null;
		/** Indicates whether contacts are excluded from the marketing list */
		IsMailingExcluded?: boolean | null;
		/** Indicates if this is the main contact of the linked account */
		IsMainContact?: boolean | null;
		/** Jobtitle of the contact */
		JobTitleDescription?: string | null;
		/** Language code */
		Language?: string | null;
		/** Last name. Provide at least first name or last name to create a new contact */
		LastName?: string | null;
		/** Reference to purpose of an contact */
		LeadPurpose?: string | null;
		/** Reference to source of an contact */
		LeadSource?: string | null;
		/** The user should be able to do a full text search on these notes to gather contacts for a marketing campaign */
		MarketingNotes?: string | null;
		/** Middle name */
		MiddleName?: string | null;
		/** Business phone of the contact */
		Mobile?: string | null;
		/** Last modified date */
		Modified?: string | null;
		/** User ID of modifier */
		Modifier?: string | null;
		/** Name of the last modifier */
		ModifierFullName?: string | null;
		/** Nationality */
		Nationality?: string | null;
		/** Extra remarks */
		Notes?: string | null;
		/** Last name of partner */
		PartnerName?: string | null;
		/** Middlename of partner */
		PartnerNamePrefix?: string | null;
		/** Reference to the personal information of this contact such as name, gender, address etc. */
		Person?: string | null;
		/** Phone of the contact */
		Phone?: string | null;
		/** Phone extension of the contact */
		PhoneExtension?: string | null;
		/** This field is write-only. The picture can be downloaded through PictureUrl and PictureThumbnailUrl. */
		Picture?: string | null;
		/** Filename of the picture */
		PictureName?: string | null;
		/** Url to retrieve the picture thumbnail */
		PictureThumbnailUrl?: string | null;
		/** Url to retrieve the picture */
		PictureUrl?: string | null;
		/** Postcode */
		Postcode?: string | null;
		/** Start date */
		StartDate?: string | null;
		/** State */
		State?: string | null;
		/** Title */
		Title?: string | null;
		/** TitleAbbreviation */
		TitleAbbreviation?: string | null;
		/** TitleDescription */
		TitleDescription?: string | null;
	};
	'contacts.list': {
		items?: Array<{
			/** Primary key */
			ID?: string | null;
			/** The account to which the contact belongs */
			Account?: string | null;
			/** Indicates if account is a customer */
			AccountIsCustomer?: boolean | null;
			/** Indicates if account is a supplier */
			AccountIsSupplier?: boolean | null;
			/** Reference to the main contact of the account */
			AccountMainContact?: string | null;
			/** Name of the account */
			AccountName?: string | null;
			/** Second address line */
			AddressLine2?: string | null;
			/** Street name of the address */
			AddressStreet?: string | null;
			/** Street number of the address */
			AddressStreetNumber?: string | null;
			/** Street number suffix of the address */
			AddressStreetNumberSuffix?: string | null;
			/** Obsolete */
			AllowMailing?: number | null;
			/** Birth date */
			BirthDate?: string | null;
			/** Obsolete. Please don't use this field anymore as it may overwrite LastName. */
			BirthName?: string | null;
			/** Obsolete. Please don't use this field anymore as it may overwrite MiddleName. */
			BirthNamePrefix?: string | null;
			/** Birth place */
			BirthPlace?: string | null;
			/** Email address of the contact */
			BusinessEmail?: string | null;
			/** Fax of the contact */
			BusinessFax?: string | null;
			/** Mobile of the contact */
			BusinessMobile?: string | null;
			/** Phone of the contact */
			BusinessPhone?: string | null;
			/** Phone extension of the contact */
			BusinessPhoneExtension?: string | null;
			/** City */
			City?: string | null;
			/** Code of the account */
			Code?: string | null;
			/** Country code */
			Country?: string | null;
			/** Creation date */
			Created?: string | null;
			/** User ID of the creator */
			Creator?: string | null;
			/** Name of the creator */
			CreatorFullName?: string | null;
			/** Custom field endpoint. Provided only for the Exact Online Premium users. */
			CustomField?: string | null;
			/** Division code */
			Division?: number | null;
			/** Email address of the contact */
			Email?: string | null;
			/** End date */
			EndDate?: string | null;
			/** First name. Provide at least first name or last name to create a new contact */
			FirstName?: string | null;
			/** Full name (First name Middle name Last name) */
			FullName?: string | null;
			/** Gender */
			Gender?: string | null;
			/** Contact ID */
			HID?: number | null;
			/** Identification date */
			IdentificationDate?: string | null;
			/** Reference to the identification document of the contact */
			IdentificationDocument?: string | null;
			/** Reference to the user responsible for identification */
			IdentificationUser?: string | null;
			/** Initials */
			Initials?: string | null;
			/** Indicates whether the contact is anonymised. */
			IsAnonymised?: number | null;
			/** Indicates whether contacts are excluded from the marketing list */
			IsMailingExcluded?: boolean | null;
			/** Indicates if this is the main contact of the linked account */
			IsMainContact?: boolean | null;
			/** Jobtitle of the contact */
			JobTitleDescription?: string | null;
			/** Language code */
			Language?: string | null;
			/** Last name. Provide at least first name or last name to create a new contact */
			LastName?: string | null;
			/** Reference to purpose of an contact */
			LeadPurpose?: string | null;
			/** Reference to source of an contact */
			LeadSource?: string | null;
			/** The user should be able to do a full text search on these notes to gather contacts for a marketing campaign */
			MarketingNotes?: string | null;
			/** Middle name */
			MiddleName?: string | null;
			/** Business phone of the contact */
			Mobile?: string | null;
			/** Last modified date */
			Modified?: string | null;
			/** User ID of modifier */
			Modifier?: string | null;
			/** Name of the last modifier */
			ModifierFullName?: string | null;
			/** Nationality */
			Nationality?: string | null;
			/** Extra remarks */
			Notes?: string | null;
			/** Last name of partner */
			PartnerName?: string | null;
			/** Middlename of partner */
			PartnerNamePrefix?: string | null;
			/** Reference to the personal information of this contact such as name, gender, address etc. */
			Person?: string | null;
			/** Phone of the contact */
			Phone?: string | null;
			/** Phone extension of the contact */
			PhoneExtension?: string | null;
			/** This field is write-only. The picture can be downloaded through PictureUrl and PictureThumbnailUrl. */
			Picture?: string | null;
			/** Filename of the picture */
			PictureName?: string | null;
			/** Url to retrieve the picture thumbnail */
			PictureThumbnailUrl?: string | null;
			/** Url to retrieve the picture */
			PictureUrl?: string | null;
			/** Postcode */
			Postcode?: string | null;
			/** Start date */
			StartDate?: string | null;
			/** State */
			State?: string | null;
			/** Title */
			Title?: string | null;
			/** TitleAbbreviation */
			TitleAbbreviation?: string | null;
			/** TitleDescription */
			TitleDescription?: string | null;
		}> | null;
		nextSkipToken?: string | null;
	};
	'contacts.update': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'glAccounts.create': {
		/** Primary Key */
		ID?: string | null;
		/** Allow cost base amount and vat amount to be generated in sales entries */
		AllowCostsInSales?: number | null;
		/** AssimilatedVATBox (France) */
		AssimilatedVATBox?: number | null;
		/** The following values are supported: D (Debit) C (Credit) */
		BalanceSide?: string | null;
		/** The following values are supported: B (Balance Sheet) W (Profit & Loss) */
		BalanceType?: string | null;
		/** Indentify the kind of rewarding for the G/L account. This is used in the official document for the fiscal fiches Belcotax */
		BelcotaxType?: number | null;
		/** Unique Code of the G/L account */
		Code?: string | null;
		/** Indicate if this G/L account should be shown as compressed without the details in the CRW report of G/L history */
		Compress?: boolean | null;
		/** Cost Center linked to the G/L account */
		Costcenter?: string | null;
		/** Description of Costcenter */
		CostcenterDescription?: string | null;
		/** Cost Unit linked to the G/L account */
		Costunit?: string | null;
		/** Description of Costunit */
		CostunitDescription?: string | null;
		/** Creation date */
		Created?: string | null;
		/** User ID of creator */
		Creator?: string | null;
		/** Name of creator */
		CreatorFullName?: string | null;
		/** Custom field endpoint */
		CustomField?: string | null;
		/** Name of the G/L account. If Multilanguage featureset is enabled in the administration and the G/L account already has a set of termed description, this field is not allowed to change. */
		Description?: string | null;
		/** Term ID for description */
		DescriptionTermID?: number | null;
		/** Division code */
		Division?: number | null;
		/** General ledger transactions on this G/L account should not appear on the VAT listing */
		ExcludeVATListing?: number | null;
		/** Expenses on this G/L account can not be used to reduce the incomes */
		ExpenseNonDeductiblePercentage?: number | null;
		/** When blocked you can't use this general ledger account anymore for new entries */
		IsBlocked?: boolean | null;
		/** Allow entries on this general ledger account to be matched via the G/L account card */
		Matching?: boolean | null;
		/** Last modified date */
		Modified?: string | null;
		/** User ID of modifier */
		Modifier?: string | null;
		/** Name of modifier */
		ModifierFullName?: string | null;
		/** If a private use percentage is defined, you need to specify the G/L account used for the re-invoice of the private use to the owner of the company */
		PrivateGLAccount?: string | null;
		/** Specify the percentage of the cost that should be re-invoiced to the owner of the company as private use of the costs */
		PrivatePercentage?: number | null;
		/** Used in the export of yearly report */
		ReportingCode?: string | null;
		/** Indicates if the amounts booked on this general ledger account will be recalculated when currency revaluation is done */
		RevalueCurrency?: boolean | null;
		/** Search Code */
		SearchCode?: string | null;
		/** The type of the G/L account. Supported values are: 10 = Cash 12 = Bank 14 = Credit card 16 = Payment services 20 = Accounts receivable 21 = Prepayment accounts receivable 22 = Accounts payable 24 = VAT 25 = Employees payable 26 = Prepaid expenses 27 = Accrued expenses 29 = Income taxes payable… */
		Type?: number | null;
		/** Description of Type */
		TypeDescription?: string | null;
		/** Indicates if cost centers can be used when using this general ledger account. The following values are supported: 0 (Optional) 1 (Mandatory) 2 (No) */
		UseCostcenter?: number | null;
		/** Indicates if cost units can be used when using this general ledger account. The following values are supported: 0 (Optional) 1 (Mandatory) 2 (No) */
		UseCostunit?: number | null;
		/** VAT Code linked to the G/L account */
		VATCode?: string | null;
		/** Description of VAT */
		VATDescription?: string | null;
		/** Specify the kind of purchase this G/L account is used for. This is important for the Belgian VAT return to indicate in which VAT box the base amount of purchase should go */
		VATGLAccountType?: string | null;
		/** If you use a percentage of non deductible VAT, you can specify another G/L account that will be used for the non deductible part of the VAT amount. This is used directly in the entry application of purchase invoices. */
		VATNonDeductibleGLAccount?: string | null;
		/** If not the full amount of the VAT is deductible, you can indicate a percentage for the non decuctible part. This is used during the entry of purchase invoices */
		VATNonDeductiblePercentage?: number | null;
		/** The following values are supported: I (Invoice) C (Cash) (France) */
		VATSystem?: string | null;
		/** Indicates the costing account for year end calculations */
		YearEndCostGLAccount?: string | null;
		/** Indicates the reflection account that is used by year end application */
		YearEndReflectionGLAccount?: string | null;
	};
	'glAccounts.delete': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'glAccounts.get': {
		/** Primary Key */
		ID?: string | null;
		/** Allow cost base amount and vat amount to be generated in sales entries */
		AllowCostsInSales?: number | null;
		/** AssimilatedVATBox (France) */
		AssimilatedVATBox?: number | null;
		/** The following values are supported: D (Debit) C (Credit) */
		BalanceSide?: string | null;
		/** The following values are supported: B (Balance Sheet) W (Profit & Loss) */
		BalanceType?: string | null;
		/** Indentify the kind of rewarding for the G/L account. This is used in the official document for the fiscal fiches Belcotax */
		BelcotaxType?: number | null;
		/** Unique Code of the G/L account */
		Code?: string | null;
		/** Indicate if this G/L account should be shown as compressed without the details in the CRW report of G/L history */
		Compress?: boolean | null;
		/** Cost Center linked to the G/L account */
		Costcenter?: string | null;
		/** Description of Costcenter */
		CostcenterDescription?: string | null;
		/** Cost Unit linked to the G/L account */
		Costunit?: string | null;
		/** Description of Costunit */
		CostunitDescription?: string | null;
		/** Creation date */
		Created?: string | null;
		/** User ID of creator */
		Creator?: string | null;
		/** Name of creator */
		CreatorFullName?: string | null;
		/** Custom field endpoint */
		CustomField?: string | null;
		/** Name of the G/L account. If Multilanguage featureset is enabled in the administration and the G/L account already has a set of termed description, this field is not allowed to change. */
		Description?: string | null;
		/** Term ID for description */
		DescriptionTermID?: number | null;
		/** Division code */
		Division?: number | null;
		/** General ledger transactions on this G/L account should not appear on the VAT listing */
		ExcludeVATListing?: number | null;
		/** Expenses on this G/L account can not be used to reduce the incomes */
		ExpenseNonDeductiblePercentage?: number | null;
		/** When blocked you can't use this general ledger account anymore for new entries */
		IsBlocked?: boolean | null;
		/** Allow entries on this general ledger account to be matched via the G/L account card */
		Matching?: boolean | null;
		/** Last modified date */
		Modified?: string | null;
		/** User ID of modifier */
		Modifier?: string | null;
		/** Name of modifier */
		ModifierFullName?: string | null;
		/** If a private use percentage is defined, you need to specify the G/L account used for the re-invoice of the private use to the owner of the company */
		PrivateGLAccount?: string | null;
		/** Specify the percentage of the cost that should be re-invoiced to the owner of the company as private use of the costs */
		PrivatePercentage?: number | null;
		/** Used in the export of yearly report */
		ReportingCode?: string | null;
		/** Indicates if the amounts booked on this general ledger account will be recalculated when currency revaluation is done */
		RevalueCurrency?: boolean | null;
		/** Search Code */
		SearchCode?: string | null;
		/** The type of the G/L account. Supported values are: 10 = Cash 12 = Bank 14 = Credit card 16 = Payment services 20 = Accounts receivable 21 = Prepayment accounts receivable 22 = Accounts payable 24 = VAT 25 = Employees payable 26 = Prepaid expenses 27 = Accrued expenses 29 = Income taxes payable… */
		Type?: number | null;
		/** Description of Type */
		TypeDescription?: string | null;
		/** Indicates if cost centers can be used when using this general ledger account. The following values are supported: 0 (Optional) 1 (Mandatory) 2 (No) */
		UseCostcenter?: number | null;
		/** Indicates if cost units can be used when using this general ledger account. The following values are supported: 0 (Optional) 1 (Mandatory) 2 (No) */
		UseCostunit?: number | null;
		/** VAT Code linked to the G/L account */
		VATCode?: string | null;
		/** Description of VAT */
		VATDescription?: string | null;
		/** Specify the kind of purchase this G/L account is used for. This is important for the Belgian VAT return to indicate in which VAT box the base amount of purchase should go */
		VATGLAccountType?: string | null;
		/** If you use a percentage of non deductible VAT, you can specify another G/L account that will be used for the non deductible part of the VAT amount. This is used directly in the entry application of purchase invoices. */
		VATNonDeductibleGLAccount?: string | null;
		/** If not the full amount of the VAT is deductible, you can indicate a percentage for the non decuctible part. This is used during the entry of purchase invoices */
		VATNonDeductiblePercentage?: number | null;
		/** The following values are supported: I (Invoice) C (Cash) (France) */
		VATSystem?: string | null;
		/** Indicates the costing account for year end calculations */
		YearEndCostGLAccount?: string | null;
		/** Indicates the reflection account that is used by year end application */
		YearEndReflectionGLAccount?: string | null;
	};
	'glAccounts.list': {
		items?: Array<{
			/** Primary Key */
			ID?: string | null;
			/** Allow cost base amount and vat amount to be generated in sales entries */
			AllowCostsInSales?: number | null;
			/** AssimilatedVATBox (France) */
			AssimilatedVATBox?: number | null;
			/** The following values are supported: D (Debit) C (Credit) */
			BalanceSide?: string | null;
			/** The following values are supported: B (Balance Sheet) W (Profit & Loss) */
			BalanceType?: string | null;
			/** Indentify the kind of rewarding for the G/L account. This is used in the official document for the fiscal fiches Belcotax */
			BelcotaxType?: number | null;
			/** Unique Code of the G/L account */
			Code?: string | null;
			/** Indicate if this G/L account should be shown as compressed without the details in the CRW report of G/L history */
			Compress?: boolean | null;
			/** Cost Center linked to the G/L account */
			Costcenter?: string | null;
			/** Description of Costcenter */
			CostcenterDescription?: string | null;
			/** Cost Unit linked to the G/L account */
			Costunit?: string | null;
			/** Description of Costunit */
			CostunitDescription?: string | null;
			/** Creation date */
			Created?: string | null;
			/** User ID of creator */
			Creator?: string | null;
			/** Name of creator */
			CreatorFullName?: string | null;
			/** Custom field endpoint */
			CustomField?: string | null;
			/** Name of the G/L account. If Multilanguage featureset is enabled in the administration and the G/L account already has a set of termed description, this field is not allowed to change. */
			Description?: string | null;
			/** Term ID for description */
			DescriptionTermID?: number | null;
			/** Division code */
			Division?: number | null;
			/** General ledger transactions on this G/L account should not appear on the VAT listing */
			ExcludeVATListing?: number | null;
			/** Expenses on this G/L account can not be used to reduce the incomes */
			ExpenseNonDeductiblePercentage?: number | null;
			/** When blocked you can't use this general ledger account anymore for new entries */
			IsBlocked?: boolean | null;
			/** Allow entries on this general ledger account to be matched via the G/L account card */
			Matching?: boolean | null;
			/** Last modified date */
			Modified?: string | null;
			/** User ID of modifier */
			Modifier?: string | null;
			/** Name of modifier */
			ModifierFullName?: string | null;
			/** If a private use percentage is defined, you need to specify the G/L account used for the re-invoice of the private use to the owner of the company */
			PrivateGLAccount?: string | null;
			/** Specify the percentage of the cost that should be re-invoiced to the owner of the company as private use of the costs */
			PrivatePercentage?: number | null;
			/** Used in the export of yearly report */
			ReportingCode?: string | null;
			/** Indicates if the amounts booked on this general ledger account will be recalculated when currency revaluation is done */
			RevalueCurrency?: boolean | null;
			/** Search Code */
			SearchCode?: string | null;
			/** The type of the G/L account. Supported values are: 10 = Cash 12 = Bank 14 = Credit card 16 = Payment services 20 = Accounts receivable 21 = Prepayment accounts receivable 22 = Accounts payable 24 = VAT 25 = Employees payable 26 = Prepaid expenses 27 = Accrued expenses 29 = Income taxes payable… */
			Type?: number | null;
			/** Description of Type */
			TypeDescription?: string | null;
			/** Indicates if cost centers can be used when using this general ledger account. The following values are supported: 0 (Optional) 1 (Mandatory) 2 (No) */
			UseCostcenter?: number | null;
			/** Indicates if cost units can be used when using this general ledger account. The following values are supported: 0 (Optional) 1 (Mandatory) 2 (No) */
			UseCostunit?: number | null;
			/** VAT Code linked to the G/L account */
			VATCode?: string | null;
			/** Description of VAT */
			VATDescription?: string | null;
			/** Specify the kind of purchase this G/L account is used for. This is important for the Belgian VAT return to indicate in which VAT box the base amount of purchase should go */
			VATGLAccountType?: string | null;
			/** If you use a percentage of non deductible VAT, you can specify another G/L account that will be used for the non deductible part of the VAT amount. This is used directly in the entry application of purchase invoices. */
			VATNonDeductibleGLAccount?: string | null;
			/** If not the full amount of the VAT is deductible, you can indicate a percentage for the non decuctible part. This is used during the entry of purchase invoices */
			VATNonDeductiblePercentage?: number | null;
			/** The following values are supported: I (Invoice) C (Cash) (France) */
			VATSystem?: string | null;
			/** Indicates the costing account for year end calculations */
			YearEndCostGLAccount?: string | null;
			/** Indicates the reflection account that is used by year end application */
			YearEndReflectionGLAccount?: string | null;
		}> | null;
		nextSkipToken?: string | null;
	};
	'glAccounts.update': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'items.create': {
		/** A guid that is the unique identifier of the item */
		ID?: string | null;
		/** Assembly lead days */
		AssembledLeadDays?: number | null;
		/** The current average cost price */
		AverageCost?: number | null;
		/** Barcode of the item (numeric string) */
		Barcode?: string | null;
		/** Bar end value for bar-based calculator types */
		BarEnd?: number | null;
		/** Batch quantity */
		BatchQuantity?: number | null;
		/** Calculated area unit code mapped from the active shape */
		CalculatedArea?: string | null;
		/** Calculated length unit code mapped from the active shape */
		CalculatedLength?: string | null;
		/** Calculated volume unit code mapped from the active shape */
		CalculatedVolume?: string | null;
		/** Calculated weight unit code mapped from the active shape */
		CalculatedWeight?: string | null;
		/** Indicates whole bars setting for applicable shape calculator types */
		CalculatedWholeBars?: number | null;
		/** Indicates whole eaches setting for applicable shape calculator types */
		CalculatedWholeEaches?: number | null;
		/** Indicates whole pieces per bar setting for applicable shape calculator types */
		CalculatedWholePiecesPerBar?: number | null;
		/** Indicates whole pieces per sheet setting for applicable shape calculator types */
		CalculatedWholePiecesPerSheet?: number | null;
		/** Indicates whole sheets setting for applicable shape calculator types */
		CalculatedWholeSheets?: number | null;
		/** Shape/material calculator type used in Manufacturing: 0=Fixed, 1=MaterialsPerPiece, 2=PiecesPerMaterial, 3=PiecesPerBar, 4=PiecesPerSheet, 5=LengthPerPiece, 6=WeightPerPiece, 7=VolumePerPiece, 8=Phantom, 9=PhantomZeroLeadTime */
		CalculatorType?: number | null;
		/** Description of CalculatorType */
		CalculatorTypeDescription?: string | null;
		/** Conversion factor type between stock and shape unit: 1=1 stock unit = X shape units, 2=1 shape unit = X stock units */
		CalculatorUnitFactorType?: number | null;
		/** Unit of measure code used for stock/dimension ratio */
		CalculatorUOM?: string | null;
		/** Item class code referring to ItemClasses with ClassID 1 */
		Class_01?: string | null;
		/** Item class code referring to ItemClasses with ClassID 2 */
		Class_02?: string | null;
		/** Item class code referring to ItemClasses with ClassID 3 */
		Class_03?: string | null;
		/** Item class code referring to ItemClasses with ClassID 4 */
		Class_04?: string | null;
		/** Item class code referring to ItemClasses with ClassID 5 */
		Class_05?: string | null;
		/** Item class code referring to ItemClasses with ClassID 6 */
		Class_06?: string | null;
		/** Item class code referring to ItemClasses with ClassID 7 */
		Class_07?: string | null;
		/** Item class code referring to ItemClasses with ClassID 8 */
		Class_08?: string | null;
		/** Item class code referring to ItemClasses with ClassID 9 */
		Class_09?: string | null;
		/** Item class code referring to ItemClasses with ClassID 10 */
		Class_10?: string | null;
		/** Item code */
		Code?: string | null;
		/** Copy sales remarks to sales lines */
		CopyRemarks?: number | null;
		/** The currency of the current and proposed cost price */
		CostPriceCurrency?: string | null;
		/** Proposed cost price */
		CostPriceNew?: number | null;
		/** The current standard cost price */
		CostPriceStandard?: number | null;
		/** Creation date */
		Created?: string | null;
		/** User ID of creator */
		Creator?: string | null;
		/** Name of creator */
		CreatorFullName?: string | null;
		/** Custom field endpoint. Provided only for the Exact Online Premium users. */
		CustomField?: string | null;
		/** Depth of the shape item */
		Depth?: number | null;
		/** Description of the item */
		Description?: string | null;
		/** Division code */
		Division?: number | null;
		/** Together with StartDate this determines if the item is active */
		EndDate?: string | null;
		/** Extra description text, slightly longer than the regular description (255 instead of 60) */
		ExtraDescription?: string | null;
		/** Free boolean field 1 */
		FreeBoolField_01?: boolean | null;
		/** Free boolean field 2 */
		FreeBoolField_02?: boolean | null;
		/** Free boolean field 3 */
		FreeBoolField_03?: boolean | null;
		/** Free boolean field 4 */
		FreeBoolField_04?: boolean | null;
		/** Free boolean field 5 */
		FreeBoolField_05?: boolean | null;
		/** Free date field 1 */
		FreeDateField_01?: string | null;
		/** Free date field 2 */
		FreeDateField_02?: string | null;
		/** Free date field 3 */
		FreeDateField_03?: string | null;
		/** Free date field 4 */
		FreeDateField_04?: string | null;
		/** Free date field 5 */
		FreeDateField_05?: string | null;
		/** Free numeric field 1 */
		FreeNumberField_01?: number | null;
		/** Free numeric field 2 */
		FreeNumberField_02?: number | null;
		/** Free numeric field 3 */
		FreeNumberField_03?: number | null;
		/** Free numeric field 4 */
		FreeNumberField_04?: number | null;
		/** Free numeric field 5 */
		FreeNumberField_05?: number | null;
		/** Free numeric field 6 */
		FreeNumberField_06?: number | null;
		/** Free numeric field 7 */
		FreeNumberField_07?: number | null;
		/** Free numeric field 8 */
		FreeNumberField_08?: number | null;
		/** Free text field 1 */
		FreeTextField_01?: string | null;
		/** Free text field 2 */
		FreeTextField_02?: string | null;
		/** Free text field 3 */
		FreeTextField_03?: string | null;
		/** Free text field 4 */
		FreeTextField_04?: string | null;
		/** Free text field 5 */
		FreeTextField_05?: string | null;
		/** Free text field 6 */
		FreeTextField_06?: string | null;
		/** Free text field 7 */
		FreeTextField_07?: string | null;
		/** Free text field 8 */
		FreeTextField_08?: string | null;
		/** Free text field 9 */
		FreeTextField_09?: string | null;
		/** Free text field 10 */
		FreeTextField_10?: string | null;
		/** GL account the cost entries will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
		GLCosts?: string | null;
		/** Code of GL account for costs */
		GLCostsCode?: string | null;
		/** Description of GLCosts */
		GLCostsDescription?: string | null;
		/** GL account the work in progress project cost entries will be booked on. This overrules the GL account from the item group. */
		GLCostsWorkInProgress?: string | null;
		/** Code of GL account for costs Work In Progress */
		GLCostsWorkInProgressCode?: string | null;
		/** Description of GLCosts Work In Progress */
		GLCostsWorkInProgressDescription?: string | null;
		/** GL account the revenue will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
		GLRevenue?: string | null;
		/** Code of GLRevenue */
		GLRevenueCode?: string | null;
		/** Description of GLRevenue */
		GLRevenueDescription?: string | null;
		/** GL account the work in progress project revenue entries will be booked on. This overrules the GL account from the item group. */
		GLRevenueWorkInProgress?: string | null;
		/** Code of GLRevenue Work In Progress */
		GLRevenueWorkInProgressCode?: string | null;
		/** Description of GLRevenue Work In Progress */
		GLRevenueWorkInProgressDescription?: string | null;
		/** GL account the stock entries will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
		GLStock?: string | null;
		/** Code of GL account for stock */
		GLStockCode?: string | null;
		/** Description of GLStock */
		GLStockDescription?: string | null;
		/** Gross weight for international goods shipments */
		GrossWeight?: number | null;
		/** Indicates if batches are used for this item */
		IsBatchItem?: number | null;
		/** This property is obsolete. Use property 'IsBatchItem' instead. */
		IsBatchNumberItem?: number | null;
		/** Indicates if fractions (for example 0.35) are allowed for quantities of this item */
		IsFractionAllowedItem?: boolean | null;
		/** Indicates that an Item is produced to Inventory, not purchased */
		IsMakeItem?: number | null;
		/** Only used for packages (IsPackageItem=1). To indicate if this package is a new contract type package */
		IsNewContract?: number | null;
		/** Is On demand Item */
		IsOnDemandItem?: number | null;
		/** Indicates if the item is a package item. Can only be created in the hosting administration */
		IsPackageItem?: boolean | null;
		/** Indicates if the item can be purchased */
		IsPurchaseItem?: boolean | null;
		/** Indicated if the item is used in voucher functionality */
		IsRegistrationCodeItem?: number | null;
		/** Indicates if the item can be sold */
		IsSalesItem?: boolean | null;
		/** Indicates that serial numbers are used for this item */
		IsSerialItem?: boolean | null;
		/** This property is obsolete. Use property 'IsSerialItem' instead. */
		IsSerialNumberItem?: boolean | null;
		/** If you have the Trade or Manufacturing license and you check this property the item will be shown in the stock positions overview, stock counts and transaction lists. If you have the Invoice module and you check this property you will get a general journal entry based on the Stock and Costs G/L… */
		IsStockItem?: boolean | null;
		/** Indicates if the item is provided by an outside supplier */
		IsSubcontractedItem?: boolean | null;
		/** Indicates if tax needs to be calculated for this item */
		IsTaxableItem?: number | null;
		/** Indicates if the item is a time unit item (for example a labor hour item) */
		IsTime?: number | null;
		/** Indicates if the item can be exported to a web shop. If you have the CRM Standalone license, the item will not be available. */
		IsWebshopItem?: number | null;
		/** GUID of Item group of the item */
		ItemGroup?: string | null;
		/** Code of ItemGroup */
		ItemGroupCode?: string | null;
		/** Description of ItemGroup */
		ItemGroupDescription?: string | null;
		/** Length of the shape item */
		Length?: number | null;
		/** End/margin scrap of the shape item */
		Margin?: number | null;
		/** Measurement unit code mapped from the active shape */
		MeasurementUnit?: string | null;
		/** Last modified date */
		Modified?: string | null;
		/** User ID of modifier */
		Modifier?: string | null;
		/** Name of modifier */
		ModifierFullName?: string | null;
		/** Net weight for international goods shipments */
		NetWeight?: number | null;
		/** Net Weight unit for international goods shipment, only available in manufacturing packages */
		NetWeightUnit?: string | null;
		/** Notes */
		Notes?: string | null;
		/** This field is write-only. The picture can be downloaded through PictureUrl and PictureThumbnailUrl. */
		Picture?: string | null;
		/** File name of picture */
		PictureName?: string | null;
		/** Url where thumbnail picture can be retrieved */
		PictureThumbnailUrl?: string | null;
		/** Url where picture can be retrieved */
		PictureUrl?: string | null;
		/** Conversion factor between stock unit and shape unit */
		Quantity?: number | null;
		/** Code of SalesVat */
		SalesVatCode?: string | null;
		/** Description of SalesVatCode */
		SalesVatCodeDescription?: string | null;
		/** Search code of the item */
		SearchCode?: string | null;
		/** Security level (0 - 100) */
		SecurityLevel?: number | null;
		/** Standard sales price */
		StandardSalesPrice?: number | null;
		/** Together with EndDate this determines if the item is active */
		StartDate?: string | null;
		/** Statistical code */
		StatisticalCode?: string | null;
		/** Statistical net weight */
		StatisticalNetWeight?: number | null;
		/** Statistical units */
		StatisticalUnits?: number | null;
		/** Statistical value */
		StatisticalValue?: number | null;
		/** Quantity that is in stock */
		Stock?: number | null;
		/** The standard unit of this item */
		Unit?: string | null;
		/** Description of Unit */
		UnitDescription?: string | null;
		/** Type of unit: A=Area, L=Length, O=Other, T=Time, V=Volume, W=Weight */
		UnitType?: string | null;
		/** Assemble at delivery */
		UseExplosion?: number | null;
		/** Weight per shape unit */
		Weight?: number | null;
		/** Weight per unit code */
		WeightPer?: string | null;
		/** Weight unit code */
		WeightUOM?: string | null;
		/** Width of the shape item */
		Width?: number | null;
	};
	'items.delete': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'items.get': {
		/** A guid that is the unique identifier of the item */
		ID?: string | null;
		/** Assembly lead days */
		AssembledLeadDays?: number | null;
		/** The current average cost price */
		AverageCost?: number | null;
		/** Barcode of the item (numeric string) */
		Barcode?: string | null;
		/** Bar end value for bar-based calculator types */
		BarEnd?: number | null;
		/** Batch quantity */
		BatchQuantity?: number | null;
		/** Calculated area unit code mapped from the active shape */
		CalculatedArea?: string | null;
		/** Calculated length unit code mapped from the active shape */
		CalculatedLength?: string | null;
		/** Calculated volume unit code mapped from the active shape */
		CalculatedVolume?: string | null;
		/** Calculated weight unit code mapped from the active shape */
		CalculatedWeight?: string | null;
		/** Indicates whole bars setting for applicable shape calculator types */
		CalculatedWholeBars?: number | null;
		/** Indicates whole eaches setting for applicable shape calculator types */
		CalculatedWholeEaches?: number | null;
		/** Indicates whole pieces per bar setting for applicable shape calculator types */
		CalculatedWholePiecesPerBar?: number | null;
		/** Indicates whole pieces per sheet setting for applicable shape calculator types */
		CalculatedWholePiecesPerSheet?: number | null;
		/** Indicates whole sheets setting for applicable shape calculator types */
		CalculatedWholeSheets?: number | null;
		/** Shape/material calculator type used in Manufacturing: 0=Fixed, 1=MaterialsPerPiece, 2=PiecesPerMaterial, 3=PiecesPerBar, 4=PiecesPerSheet, 5=LengthPerPiece, 6=WeightPerPiece, 7=VolumePerPiece, 8=Phantom, 9=PhantomZeroLeadTime */
		CalculatorType?: number | null;
		/** Description of CalculatorType */
		CalculatorTypeDescription?: string | null;
		/** Conversion factor type between stock and shape unit: 1=1 stock unit = X shape units, 2=1 shape unit = X stock units */
		CalculatorUnitFactorType?: number | null;
		/** Unit of measure code used for stock/dimension ratio */
		CalculatorUOM?: string | null;
		/** Item class code referring to ItemClasses with ClassID 1 */
		Class_01?: string | null;
		/** Item class code referring to ItemClasses with ClassID 2 */
		Class_02?: string | null;
		/** Item class code referring to ItemClasses with ClassID 3 */
		Class_03?: string | null;
		/** Item class code referring to ItemClasses with ClassID 4 */
		Class_04?: string | null;
		/** Item class code referring to ItemClasses with ClassID 5 */
		Class_05?: string | null;
		/** Item class code referring to ItemClasses with ClassID 6 */
		Class_06?: string | null;
		/** Item class code referring to ItemClasses with ClassID 7 */
		Class_07?: string | null;
		/** Item class code referring to ItemClasses with ClassID 8 */
		Class_08?: string | null;
		/** Item class code referring to ItemClasses with ClassID 9 */
		Class_09?: string | null;
		/** Item class code referring to ItemClasses with ClassID 10 */
		Class_10?: string | null;
		/** Item code */
		Code?: string | null;
		/** Copy sales remarks to sales lines */
		CopyRemarks?: number | null;
		/** The currency of the current and proposed cost price */
		CostPriceCurrency?: string | null;
		/** Proposed cost price */
		CostPriceNew?: number | null;
		/** The current standard cost price */
		CostPriceStandard?: number | null;
		/** Creation date */
		Created?: string | null;
		/** User ID of creator */
		Creator?: string | null;
		/** Name of creator */
		CreatorFullName?: string | null;
		/** Custom field endpoint. Provided only for the Exact Online Premium users. */
		CustomField?: string | null;
		/** Depth of the shape item */
		Depth?: number | null;
		/** Description of the item */
		Description?: string | null;
		/** Division code */
		Division?: number | null;
		/** Together with StartDate this determines if the item is active */
		EndDate?: string | null;
		/** Extra description text, slightly longer than the regular description (255 instead of 60) */
		ExtraDescription?: string | null;
		/** Free boolean field 1 */
		FreeBoolField_01?: boolean | null;
		/** Free boolean field 2 */
		FreeBoolField_02?: boolean | null;
		/** Free boolean field 3 */
		FreeBoolField_03?: boolean | null;
		/** Free boolean field 4 */
		FreeBoolField_04?: boolean | null;
		/** Free boolean field 5 */
		FreeBoolField_05?: boolean | null;
		/** Free date field 1 */
		FreeDateField_01?: string | null;
		/** Free date field 2 */
		FreeDateField_02?: string | null;
		/** Free date field 3 */
		FreeDateField_03?: string | null;
		/** Free date field 4 */
		FreeDateField_04?: string | null;
		/** Free date field 5 */
		FreeDateField_05?: string | null;
		/** Free numeric field 1 */
		FreeNumberField_01?: number | null;
		/** Free numeric field 2 */
		FreeNumberField_02?: number | null;
		/** Free numeric field 3 */
		FreeNumberField_03?: number | null;
		/** Free numeric field 4 */
		FreeNumberField_04?: number | null;
		/** Free numeric field 5 */
		FreeNumberField_05?: number | null;
		/** Free numeric field 6 */
		FreeNumberField_06?: number | null;
		/** Free numeric field 7 */
		FreeNumberField_07?: number | null;
		/** Free numeric field 8 */
		FreeNumberField_08?: number | null;
		/** Free text field 1 */
		FreeTextField_01?: string | null;
		/** Free text field 2 */
		FreeTextField_02?: string | null;
		/** Free text field 3 */
		FreeTextField_03?: string | null;
		/** Free text field 4 */
		FreeTextField_04?: string | null;
		/** Free text field 5 */
		FreeTextField_05?: string | null;
		/** Free text field 6 */
		FreeTextField_06?: string | null;
		/** Free text field 7 */
		FreeTextField_07?: string | null;
		/** Free text field 8 */
		FreeTextField_08?: string | null;
		/** Free text field 9 */
		FreeTextField_09?: string | null;
		/** Free text field 10 */
		FreeTextField_10?: string | null;
		/** GL account the cost entries will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
		GLCosts?: string | null;
		/** Code of GL account for costs */
		GLCostsCode?: string | null;
		/** Description of GLCosts */
		GLCostsDescription?: string | null;
		/** GL account the work in progress project cost entries will be booked on. This overrules the GL account from the item group. */
		GLCostsWorkInProgress?: string | null;
		/** Code of GL account for costs Work In Progress */
		GLCostsWorkInProgressCode?: string | null;
		/** Description of GLCosts Work In Progress */
		GLCostsWorkInProgressDescription?: string | null;
		/** GL account the revenue will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
		GLRevenue?: string | null;
		/** Code of GLRevenue */
		GLRevenueCode?: string | null;
		/** Description of GLRevenue */
		GLRevenueDescription?: string | null;
		/** GL account the work in progress project revenue entries will be booked on. This overrules the GL account from the item group. */
		GLRevenueWorkInProgress?: string | null;
		/** Code of GLRevenue Work In Progress */
		GLRevenueWorkInProgressCode?: string | null;
		/** Description of GLRevenue Work In Progress */
		GLRevenueWorkInProgressDescription?: string | null;
		/** GL account the stock entries will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
		GLStock?: string | null;
		/** Code of GL account for stock */
		GLStockCode?: string | null;
		/** Description of GLStock */
		GLStockDescription?: string | null;
		/** Gross weight for international goods shipments */
		GrossWeight?: number | null;
		/** Indicates if batches are used for this item */
		IsBatchItem?: number | null;
		/** This property is obsolete. Use property 'IsBatchItem' instead. */
		IsBatchNumberItem?: number | null;
		/** Indicates if fractions (for example 0.35) are allowed for quantities of this item */
		IsFractionAllowedItem?: boolean | null;
		/** Indicates that an Item is produced to Inventory, not purchased */
		IsMakeItem?: number | null;
		/** Only used for packages (IsPackageItem=1). To indicate if this package is a new contract type package */
		IsNewContract?: number | null;
		/** Is On demand Item */
		IsOnDemandItem?: number | null;
		/** Indicates if the item is a package item. Can only be created in the hosting administration */
		IsPackageItem?: boolean | null;
		/** Indicates if the item can be purchased */
		IsPurchaseItem?: boolean | null;
		/** Indicated if the item is used in voucher functionality */
		IsRegistrationCodeItem?: number | null;
		/** Indicates if the item can be sold */
		IsSalesItem?: boolean | null;
		/** Indicates that serial numbers are used for this item */
		IsSerialItem?: boolean | null;
		/** This property is obsolete. Use property 'IsSerialItem' instead. */
		IsSerialNumberItem?: boolean | null;
		/** If you have the Trade or Manufacturing license and you check this property the item will be shown in the stock positions overview, stock counts and transaction lists. If you have the Invoice module and you check this property you will get a general journal entry based on the Stock and Costs G/L… */
		IsStockItem?: boolean | null;
		/** Indicates if the item is provided by an outside supplier */
		IsSubcontractedItem?: boolean | null;
		/** Indicates if tax needs to be calculated for this item */
		IsTaxableItem?: number | null;
		/** Indicates if the item is a time unit item (for example a labor hour item) */
		IsTime?: number | null;
		/** Indicates if the item can be exported to a web shop. If you have the CRM Standalone license, the item will not be available. */
		IsWebshopItem?: number | null;
		/** GUID of Item group of the item */
		ItemGroup?: string | null;
		/** Code of ItemGroup */
		ItemGroupCode?: string | null;
		/** Description of ItemGroup */
		ItemGroupDescription?: string | null;
		/** Length of the shape item */
		Length?: number | null;
		/** End/margin scrap of the shape item */
		Margin?: number | null;
		/** Measurement unit code mapped from the active shape */
		MeasurementUnit?: string | null;
		/** Last modified date */
		Modified?: string | null;
		/** User ID of modifier */
		Modifier?: string | null;
		/** Name of modifier */
		ModifierFullName?: string | null;
		/** Net weight for international goods shipments */
		NetWeight?: number | null;
		/** Net Weight unit for international goods shipment, only available in manufacturing packages */
		NetWeightUnit?: string | null;
		/** Notes */
		Notes?: string | null;
		/** This field is write-only. The picture can be downloaded through PictureUrl and PictureThumbnailUrl. */
		Picture?: string | null;
		/** File name of picture */
		PictureName?: string | null;
		/** Url where thumbnail picture can be retrieved */
		PictureThumbnailUrl?: string | null;
		/** Url where picture can be retrieved */
		PictureUrl?: string | null;
		/** Conversion factor between stock unit and shape unit */
		Quantity?: number | null;
		/** Code of SalesVat */
		SalesVatCode?: string | null;
		/** Description of SalesVatCode */
		SalesVatCodeDescription?: string | null;
		/** Search code of the item */
		SearchCode?: string | null;
		/** Security level (0 - 100) */
		SecurityLevel?: number | null;
		/** Standard sales price */
		StandardSalesPrice?: number | null;
		/** Together with EndDate this determines if the item is active */
		StartDate?: string | null;
		/** Statistical code */
		StatisticalCode?: string | null;
		/** Statistical net weight */
		StatisticalNetWeight?: number | null;
		/** Statistical units */
		StatisticalUnits?: number | null;
		/** Statistical value */
		StatisticalValue?: number | null;
		/** Quantity that is in stock */
		Stock?: number | null;
		/** The standard unit of this item */
		Unit?: string | null;
		/** Description of Unit */
		UnitDescription?: string | null;
		/** Type of unit: A=Area, L=Length, O=Other, T=Time, V=Volume, W=Weight */
		UnitType?: string | null;
		/** Assemble at delivery */
		UseExplosion?: number | null;
		/** Weight per shape unit */
		Weight?: number | null;
		/** Weight per unit code */
		WeightPer?: string | null;
		/** Weight unit code */
		WeightUOM?: string | null;
		/** Width of the shape item */
		Width?: number | null;
	};
	'items.list': {
		items?: Array<{
			/** A guid that is the unique identifier of the item */
			ID?: string | null;
			/** Assembly lead days */
			AssembledLeadDays?: number | null;
			/** The current average cost price */
			AverageCost?: number | null;
			/** Barcode of the item (numeric string) */
			Barcode?: string | null;
			/** Bar end value for bar-based calculator types */
			BarEnd?: number | null;
			/** Batch quantity */
			BatchQuantity?: number | null;
			/** Calculated area unit code mapped from the active shape */
			CalculatedArea?: string | null;
			/** Calculated length unit code mapped from the active shape */
			CalculatedLength?: string | null;
			/** Calculated volume unit code mapped from the active shape */
			CalculatedVolume?: string | null;
			/** Calculated weight unit code mapped from the active shape */
			CalculatedWeight?: string | null;
			/** Indicates whole bars setting for applicable shape calculator types */
			CalculatedWholeBars?: number | null;
			/** Indicates whole eaches setting for applicable shape calculator types */
			CalculatedWholeEaches?: number | null;
			/** Indicates whole pieces per bar setting for applicable shape calculator types */
			CalculatedWholePiecesPerBar?: number | null;
			/** Indicates whole pieces per sheet setting for applicable shape calculator types */
			CalculatedWholePiecesPerSheet?: number | null;
			/** Indicates whole sheets setting for applicable shape calculator types */
			CalculatedWholeSheets?: number | null;
			/** Shape/material calculator type used in Manufacturing: 0=Fixed, 1=MaterialsPerPiece, 2=PiecesPerMaterial, 3=PiecesPerBar, 4=PiecesPerSheet, 5=LengthPerPiece, 6=WeightPerPiece, 7=VolumePerPiece, 8=Phantom, 9=PhantomZeroLeadTime */
			CalculatorType?: number | null;
			/** Description of CalculatorType */
			CalculatorTypeDescription?: string | null;
			/** Conversion factor type between stock and shape unit: 1=1 stock unit = X shape units, 2=1 shape unit = X stock units */
			CalculatorUnitFactorType?: number | null;
			/** Unit of measure code used for stock/dimension ratio */
			CalculatorUOM?: string | null;
			/** Item class code referring to ItemClasses with ClassID 1 */
			Class_01?: string | null;
			/** Item class code referring to ItemClasses with ClassID 2 */
			Class_02?: string | null;
			/** Item class code referring to ItemClasses with ClassID 3 */
			Class_03?: string | null;
			/** Item class code referring to ItemClasses with ClassID 4 */
			Class_04?: string | null;
			/** Item class code referring to ItemClasses with ClassID 5 */
			Class_05?: string | null;
			/** Item class code referring to ItemClasses with ClassID 6 */
			Class_06?: string | null;
			/** Item class code referring to ItemClasses with ClassID 7 */
			Class_07?: string | null;
			/** Item class code referring to ItemClasses with ClassID 8 */
			Class_08?: string | null;
			/** Item class code referring to ItemClasses with ClassID 9 */
			Class_09?: string | null;
			/** Item class code referring to ItemClasses with ClassID 10 */
			Class_10?: string | null;
			/** Item code */
			Code?: string | null;
			/** Copy sales remarks to sales lines */
			CopyRemarks?: number | null;
			/** The currency of the current and proposed cost price */
			CostPriceCurrency?: string | null;
			/** Proposed cost price */
			CostPriceNew?: number | null;
			/** The current standard cost price */
			CostPriceStandard?: number | null;
			/** Creation date */
			Created?: string | null;
			/** User ID of creator */
			Creator?: string | null;
			/** Name of creator */
			CreatorFullName?: string | null;
			/** Custom field endpoint. Provided only for the Exact Online Premium users. */
			CustomField?: string | null;
			/** Depth of the shape item */
			Depth?: number | null;
			/** Description of the item */
			Description?: string | null;
			/** Division code */
			Division?: number | null;
			/** Together with StartDate this determines if the item is active */
			EndDate?: string | null;
			/** Extra description text, slightly longer than the regular description (255 instead of 60) */
			ExtraDescription?: string | null;
			/** Free boolean field 1 */
			FreeBoolField_01?: boolean | null;
			/** Free boolean field 2 */
			FreeBoolField_02?: boolean | null;
			/** Free boolean field 3 */
			FreeBoolField_03?: boolean | null;
			/** Free boolean field 4 */
			FreeBoolField_04?: boolean | null;
			/** Free boolean field 5 */
			FreeBoolField_05?: boolean | null;
			/** Free date field 1 */
			FreeDateField_01?: string | null;
			/** Free date field 2 */
			FreeDateField_02?: string | null;
			/** Free date field 3 */
			FreeDateField_03?: string | null;
			/** Free date field 4 */
			FreeDateField_04?: string | null;
			/** Free date field 5 */
			FreeDateField_05?: string | null;
			/** Free numeric field 1 */
			FreeNumberField_01?: number | null;
			/** Free numeric field 2 */
			FreeNumberField_02?: number | null;
			/** Free numeric field 3 */
			FreeNumberField_03?: number | null;
			/** Free numeric field 4 */
			FreeNumberField_04?: number | null;
			/** Free numeric field 5 */
			FreeNumberField_05?: number | null;
			/** Free numeric field 6 */
			FreeNumberField_06?: number | null;
			/** Free numeric field 7 */
			FreeNumberField_07?: number | null;
			/** Free numeric field 8 */
			FreeNumberField_08?: number | null;
			/** Free text field 1 */
			FreeTextField_01?: string | null;
			/** Free text field 2 */
			FreeTextField_02?: string | null;
			/** Free text field 3 */
			FreeTextField_03?: string | null;
			/** Free text field 4 */
			FreeTextField_04?: string | null;
			/** Free text field 5 */
			FreeTextField_05?: string | null;
			/** Free text field 6 */
			FreeTextField_06?: string | null;
			/** Free text field 7 */
			FreeTextField_07?: string | null;
			/** Free text field 8 */
			FreeTextField_08?: string | null;
			/** Free text field 9 */
			FreeTextField_09?: string | null;
			/** Free text field 10 */
			FreeTextField_10?: string | null;
			/** GL account the cost entries will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
			GLCosts?: string | null;
			/** Code of GL account for costs */
			GLCostsCode?: string | null;
			/** Description of GLCosts */
			GLCostsDescription?: string | null;
			/** GL account the work in progress project cost entries will be booked on. This overrules the GL account from the item group. */
			GLCostsWorkInProgress?: string | null;
			/** Code of GL account for costs Work In Progress */
			GLCostsWorkInProgressCode?: string | null;
			/** Description of GLCosts Work In Progress */
			GLCostsWorkInProgressDescription?: string | null;
			/** GL account the revenue will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
			GLRevenue?: string | null;
			/** Code of GLRevenue */
			GLRevenueCode?: string | null;
			/** Description of GLRevenue */
			GLRevenueDescription?: string | null;
			/** GL account the work in progress project revenue entries will be booked on. This overrules the GL account from the item group. */
			GLRevenueWorkInProgress?: string | null;
			/** Code of GLRevenue Work In Progress */
			GLRevenueWorkInProgressCode?: string | null;
			/** Description of GLRevenue Work In Progress */
			GLRevenueWorkInProgressDescription?: string | null;
			/** GL account the stock entries will be booked on. This overrules the GL account from the item group. If the license contains 'Intuit integration' this property overrides the value in Settings, not the item group. */
			GLStock?: string | null;
			/** Code of GL account for stock */
			GLStockCode?: string | null;
			/** Description of GLStock */
			GLStockDescription?: string | null;
			/** Gross weight for international goods shipments */
			GrossWeight?: number | null;
			/** Indicates if batches are used for this item */
			IsBatchItem?: number | null;
			/** This property is obsolete. Use property 'IsBatchItem' instead. */
			IsBatchNumberItem?: number | null;
			/** Indicates if fractions (for example 0.35) are allowed for quantities of this item */
			IsFractionAllowedItem?: boolean | null;
			/** Indicates that an Item is produced to Inventory, not purchased */
			IsMakeItem?: number | null;
			/** Only used for packages (IsPackageItem=1). To indicate if this package is a new contract type package */
			IsNewContract?: number | null;
			/** Is On demand Item */
			IsOnDemandItem?: number | null;
			/** Indicates if the item is a package item. Can only be created in the hosting administration */
			IsPackageItem?: boolean | null;
			/** Indicates if the item can be purchased */
			IsPurchaseItem?: boolean | null;
			/** Indicated if the item is used in voucher functionality */
			IsRegistrationCodeItem?: number | null;
			/** Indicates if the item can be sold */
			IsSalesItem?: boolean | null;
			/** Indicates that serial numbers are used for this item */
			IsSerialItem?: boolean | null;
			/** This property is obsolete. Use property 'IsSerialItem' instead. */
			IsSerialNumberItem?: boolean | null;
			/** If you have the Trade or Manufacturing license and you check this property the item will be shown in the stock positions overview, stock counts and transaction lists. If you have the Invoice module and you check this property you will get a general journal entry based on the Stock and Costs G/L… */
			IsStockItem?: boolean | null;
			/** Indicates if the item is provided by an outside supplier */
			IsSubcontractedItem?: boolean | null;
			/** Indicates if tax needs to be calculated for this item */
			IsTaxableItem?: number | null;
			/** Indicates if the item is a time unit item (for example a labor hour item) */
			IsTime?: number | null;
			/** Indicates if the item can be exported to a web shop. If you have the CRM Standalone license, the item will not be available. */
			IsWebshopItem?: number | null;
			/** GUID of Item group of the item */
			ItemGroup?: string | null;
			/** Code of ItemGroup */
			ItemGroupCode?: string | null;
			/** Description of ItemGroup */
			ItemGroupDescription?: string | null;
			/** Length of the shape item */
			Length?: number | null;
			/** End/margin scrap of the shape item */
			Margin?: number | null;
			/** Measurement unit code mapped from the active shape */
			MeasurementUnit?: string | null;
			/** Last modified date */
			Modified?: string | null;
			/** User ID of modifier */
			Modifier?: string | null;
			/** Name of modifier */
			ModifierFullName?: string | null;
			/** Net weight for international goods shipments */
			NetWeight?: number | null;
			/** Net Weight unit for international goods shipment, only available in manufacturing packages */
			NetWeightUnit?: string | null;
			/** Notes */
			Notes?: string | null;
			/** This field is write-only. The picture can be downloaded through PictureUrl and PictureThumbnailUrl. */
			Picture?: string | null;
			/** File name of picture */
			PictureName?: string | null;
			/** Url where thumbnail picture can be retrieved */
			PictureThumbnailUrl?: string | null;
			/** Url where picture can be retrieved */
			PictureUrl?: string | null;
			/** Conversion factor between stock unit and shape unit */
			Quantity?: number | null;
			/** Code of SalesVat */
			SalesVatCode?: string | null;
			/** Description of SalesVatCode */
			SalesVatCodeDescription?: string | null;
			/** Search code of the item */
			SearchCode?: string | null;
			/** Security level (0 - 100) */
			SecurityLevel?: number | null;
			/** Standard sales price */
			StandardSalesPrice?: number | null;
			/** Together with EndDate this determines if the item is active */
			StartDate?: string | null;
			/** Statistical code */
			StatisticalCode?: string | null;
			/** Statistical net weight */
			StatisticalNetWeight?: number | null;
			/** Statistical units */
			StatisticalUnits?: number | null;
			/** Statistical value */
			StatisticalValue?: number | null;
			/** Quantity that is in stock */
			Stock?: number | null;
			/** The standard unit of this item */
			Unit?: string | null;
			/** Description of Unit */
			UnitDescription?: string | null;
			/** Type of unit: A=Area, L=Length, O=Other, T=Time, V=Volume, W=Weight */
			UnitType?: string | null;
			/** Assemble at delivery */
			UseExplosion?: number | null;
			/** Weight per shape unit */
			Weight?: number | null;
			/** Weight per unit code */
			WeightPer?: string | null;
			/** Weight unit code */
			WeightUOM?: string | null;
			/** Width of the shape item */
			Width?: number | null;
		}> | null;
		nextSkipToken?: string | null;
	};
	'items.update': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'salesInvoiceLines.create': {
		/** Primary key */
		ID?: string | null;
		/** Amount in the default currency of the company. For almost all lines this can be calculated like: AmountDC = AmountFC * RateFC */
		AmountDC?: number | null;
		/** For normal lines it's the amount excluding VAT */
		AmountFC?: number | null;
		/** Reference to Cost center */
		CostCenter?: string | null;
		/** Description of CostCenter */
		CostCenterDescription?: string | null;
		/** Reference to Cost unit */
		CostUnit?: string | null;
		/** Description of CostUnit */
		CostUnitDescription?: string | null;
		/** Code the customer uses for this item */
		CustomerItemCode?: string | null;
		/** Custom field endpoint. Provided only for the Exact Online Premium users. */
		CustomField?: string | null;
		/** Delivery date of an item in a sales invoice. This is used for VAT on prepayments, only if sales order is not used in the license. */
		DeliveryDate?: string | null;
		/** Description. Can be different for header and lines */
		Description?: string | null;
		/** Discount given on the default price. Discount = (DefaultPrice of Item - PriceItem in line) / DefaultPrice of Item */
		Discount?: number | null;
		/** Division code */
		Division?: number | null;
		/** Link to Employee originating from time and cost transactions */
		Employee?: string | null;
		/** Name of employee */
		EmployeeFullName?: string | null;
		/** EndTime is used to store the last date of a period. EndTime is used in combination with StartTime */
		EndTime?: string | null;
		/** Extra duty amount in the currency of the transaction. Both extra duty amount and VAT amount need to be specified in order to differ this property from automatically calculated. */
		ExtraDutyAmountFC?: number | null;
		/** Extra duty percentage */
		ExtraDutyPercentage?: number | null;
		/** The GL Account of the sales invoice line. This field is mandatory. This field is generated based on the revenue account of the item (or the related item group). G/L Account is also used to determine whether the costcenter / costunit is mandatory */
		GLAccount?: string | null;
		/** Description of GLAccount */
		GLAccountDescription?: string | null;
		/** The InvoiceID identifies the sales invoice. All the lines of a sales invoice have the same InvoiceID */
		InvoiceID?: string | null;
		/** Reference to the item that is sold in this sales invoice line */
		Item?: string | null;
		/** Item code */
		ItemCode?: string | null;
		/** Description of Item */
		ItemDescription?: string | null;
		/** Indicates the sequence of the lines within one invoice */
		LineNumber?: number | null;
		/** Net price of the sales invoice line */
		NetPrice?: number | null;
		/** Extra notes */
		Notes?: string | null;
		/** Price list */
		Pricelist?: string | null;
		/** Description of Pricelist */
		PricelistDescription?: string | null;
		/** The project to which the sales transaction line is linked. The project can be different per line. Sometimes also the project in the header is filled although this is not really used */
		Project?: string | null;
		/** Description of Project */
		ProjectDescription?: string | null;
		/** WBS linked to the sales invoice */
		ProjectWBS?: string | null;
		/** Description of WBS */
		ProjectWBSDescription?: string | null;
		/** The number of items sold in default units. The quantity shown in the entry screen is Quantity * UnitFactor */
		Quantity?: number | null;
		/** Identifies the sales order this invoice line is based on */
		SalesOrder?: string | null;
		/** Identifies the sales order line this sales invoice line is based on */
		SalesOrderLine?: string | null;
		/** Then line number of the sales order line on which this invoice line is based on */
		SalesOrderLineNumber?: number | null;
		/** The order number of the sales order on which this invoice line is based on */
		SalesOrderNumber?: number | null;
		/** StartTime is used to store the first date of a period. StartTime is used in combination with EndTime */
		StartTime?: string | null;
		/** When generating invoices from subscriptions, this field records the link between invoice lines and subscription lines */
		Subscription?: string | null;
		/** Description of subscription line */
		SubscriptionDescription?: string | null;
		/** Obsolete */
		TaxSchedule?: string | null;
		/** Obsolete */
		TaxScheduleCode?: string | null;
		/** Obsolete */
		TaxScheduleDescription?: string | null;
		/** Code of Unit */
		UnitCode?: string | null;
		/** Description of Unit */
		UnitDescription?: string | null;
		/** Price per unit */
		UnitPrice?: number | null;
		/** VAT amount in the default currency of the company */
		VATAmountDC?: number | null;
		/** VAT amount in the currency of the transaction */
		VATAmountFC?: number | null;
		/** The VAT code that is used when the invoice is registered */
		VATCode?: string | null;
		/** Description of VATCode */
		VATCodeDescription?: string | null;
		/** The vat percentage of the VAT code. This is the percentage at the moment the invoice is created. It's also used for the default calculation of VAT amounts and VAT base amounts */
		VATPercentage?: number | null;
	};
	'salesInvoiceLines.delete': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'salesInvoiceLines.get': {
		/** Primary key */
		ID?: string | null;
		/** Amount in the default currency of the company. For almost all lines this can be calculated like: AmountDC = AmountFC * RateFC */
		AmountDC?: number | null;
		/** For normal lines it's the amount excluding VAT */
		AmountFC?: number | null;
		/** Reference to Cost center */
		CostCenter?: string | null;
		/** Description of CostCenter */
		CostCenterDescription?: string | null;
		/** Reference to Cost unit */
		CostUnit?: string | null;
		/** Description of CostUnit */
		CostUnitDescription?: string | null;
		/** Code the customer uses for this item */
		CustomerItemCode?: string | null;
		/** Custom field endpoint. Provided only for the Exact Online Premium users. */
		CustomField?: string | null;
		/** Delivery date of an item in a sales invoice. This is used for VAT on prepayments, only if sales order is not used in the license. */
		DeliveryDate?: string | null;
		/** Description. Can be different for header and lines */
		Description?: string | null;
		/** Discount given on the default price. Discount = (DefaultPrice of Item - PriceItem in line) / DefaultPrice of Item */
		Discount?: number | null;
		/** Division code */
		Division?: number | null;
		/** Link to Employee originating from time and cost transactions */
		Employee?: string | null;
		/** Name of employee */
		EmployeeFullName?: string | null;
		/** EndTime is used to store the last date of a period. EndTime is used in combination with StartTime */
		EndTime?: string | null;
		/** Extra duty amount in the currency of the transaction. Both extra duty amount and VAT amount need to be specified in order to differ this property from automatically calculated. */
		ExtraDutyAmountFC?: number | null;
		/** Extra duty percentage */
		ExtraDutyPercentage?: number | null;
		/** The GL Account of the sales invoice line. This field is mandatory. This field is generated based on the revenue account of the item (or the related item group). G/L Account is also used to determine whether the costcenter / costunit is mandatory */
		GLAccount?: string | null;
		/** Description of GLAccount */
		GLAccountDescription?: string | null;
		/** The InvoiceID identifies the sales invoice. All the lines of a sales invoice have the same InvoiceID */
		InvoiceID?: string | null;
		/** Reference to the item that is sold in this sales invoice line */
		Item?: string | null;
		/** Item code */
		ItemCode?: string | null;
		/** Description of Item */
		ItemDescription?: string | null;
		/** Indicates the sequence of the lines within one invoice */
		LineNumber?: number | null;
		/** Net price of the sales invoice line */
		NetPrice?: number | null;
		/** Extra notes */
		Notes?: string | null;
		/** Price list */
		Pricelist?: string | null;
		/** Description of Pricelist */
		PricelistDescription?: string | null;
		/** The project to which the sales transaction line is linked. The project can be different per line. Sometimes also the project in the header is filled although this is not really used */
		Project?: string | null;
		/** Description of Project */
		ProjectDescription?: string | null;
		/** WBS linked to the sales invoice */
		ProjectWBS?: string | null;
		/** Description of WBS */
		ProjectWBSDescription?: string | null;
		/** The number of items sold in default units. The quantity shown in the entry screen is Quantity * UnitFactor */
		Quantity?: number | null;
		/** Identifies the sales order this invoice line is based on */
		SalesOrder?: string | null;
		/** Identifies the sales order line this sales invoice line is based on */
		SalesOrderLine?: string | null;
		/** Then line number of the sales order line on which this invoice line is based on */
		SalesOrderLineNumber?: number | null;
		/** The order number of the sales order on which this invoice line is based on */
		SalesOrderNumber?: number | null;
		/** StartTime is used to store the first date of a period. StartTime is used in combination with EndTime */
		StartTime?: string | null;
		/** When generating invoices from subscriptions, this field records the link between invoice lines and subscription lines */
		Subscription?: string | null;
		/** Description of subscription line */
		SubscriptionDescription?: string | null;
		/** Obsolete */
		TaxSchedule?: string | null;
		/** Obsolete */
		TaxScheduleCode?: string | null;
		/** Obsolete */
		TaxScheduleDescription?: string | null;
		/** Code of Unit */
		UnitCode?: string | null;
		/** Description of Unit */
		UnitDescription?: string | null;
		/** Price per unit */
		UnitPrice?: number | null;
		/** VAT amount in the default currency of the company */
		VATAmountDC?: number | null;
		/** VAT amount in the currency of the transaction */
		VATAmountFC?: number | null;
		/** The VAT code that is used when the invoice is registered */
		VATCode?: string | null;
		/** Description of VATCode */
		VATCodeDescription?: string | null;
		/** The vat percentage of the VAT code. This is the percentage at the moment the invoice is created. It's also used for the default calculation of VAT amounts and VAT base amounts */
		VATPercentage?: number | null;
	};
	'salesInvoiceLines.list': {
		items?: Array<{
			/** Primary key */
			ID?: string | null;
			/** Amount in the default currency of the company. For almost all lines this can be calculated like: AmountDC = AmountFC * RateFC */
			AmountDC?: number | null;
			/** For normal lines it's the amount excluding VAT */
			AmountFC?: number | null;
			/** Reference to Cost center */
			CostCenter?: string | null;
			/** Description of CostCenter */
			CostCenterDescription?: string | null;
			/** Reference to Cost unit */
			CostUnit?: string | null;
			/** Description of CostUnit */
			CostUnitDescription?: string | null;
			/** Code the customer uses for this item */
			CustomerItemCode?: string | null;
			/** Custom field endpoint. Provided only for the Exact Online Premium users. */
			CustomField?: string | null;
			/** Delivery date of an item in a sales invoice. This is used for VAT on prepayments, only if sales order is not used in the license. */
			DeliveryDate?: string | null;
			/** Description. Can be different for header and lines */
			Description?: string | null;
			/** Discount given on the default price. Discount = (DefaultPrice of Item - PriceItem in line) / DefaultPrice of Item */
			Discount?: number | null;
			/** Division code */
			Division?: number | null;
			/** Link to Employee originating from time and cost transactions */
			Employee?: string | null;
			/** Name of employee */
			EmployeeFullName?: string | null;
			/** EndTime is used to store the last date of a period. EndTime is used in combination with StartTime */
			EndTime?: string | null;
			/** Extra duty amount in the currency of the transaction. Both extra duty amount and VAT amount need to be specified in order to differ this property from automatically calculated. */
			ExtraDutyAmountFC?: number | null;
			/** Extra duty percentage */
			ExtraDutyPercentage?: number | null;
			/** The GL Account of the sales invoice line. This field is mandatory. This field is generated based on the revenue account of the item (or the related item group). G/L Account is also used to determine whether the costcenter / costunit is mandatory */
			GLAccount?: string | null;
			/** Description of GLAccount */
			GLAccountDescription?: string | null;
			/** The InvoiceID identifies the sales invoice. All the lines of a sales invoice have the same InvoiceID */
			InvoiceID?: string | null;
			/** Reference to the item that is sold in this sales invoice line */
			Item?: string | null;
			/** Item code */
			ItemCode?: string | null;
			/** Description of Item */
			ItemDescription?: string | null;
			/** Indicates the sequence of the lines within one invoice */
			LineNumber?: number | null;
			/** Net price of the sales invoice line */
			NetPrice?: number | null;
			/** Extra notes */
			Notes?: string | null;
			/** Price list */
			Pricelist?: string | null;
			/** Description of Pricelist */
			PricelistDescription?: string | null;
			/** The project to which the sales transaction line is linked. The project can be different per line. Sometimes also the project in the header is filled although this is not really used */
			Project?: string | null;
			/** Description of Project */
			ProjectDescription?: string | null;
			/** WBS linked to the sales invoice */
			ProjectWBS?: string | null;
			/** Description of WBS */
			ProjectWBSDescription?: string | null;
			/** The number of items sold in default units. The quantity shown in the entry screen is Quantity * UnitFactor */
			Quantity?: number | null;
			/** Identifies the sales order this invoice line is based on */
			SalesOrder?: string | null;
			/** Identifies the sales order line this sales invoice line is based on */
			SalesOrderLine?: string | null;
			/** Then line number of the sales order line on which this invoice line is based on */
			SalesOrderLineNumber?: number | null;
			/** The order number of the sales order on which this invoice line is based on */
			SalesOrderNumber?: number | null;
			/** StartTime is used to store the first date of a period. StartTime is used in combination with EndTime */
			StartTime?: string | null;
			/** When generating invoices from subscriptions, this field records the link between invoice lines and subscription lines */
			Subscription?: string | null;
			/** Description of subscription line */
			SubscriptionDescription?: string | null;
			/** Obsolete */
			TaxSchedule?: string | null;
			/** Obsolete */
			TaxScheduleCode?: string | null;
			/** Obsolete */
			TaxScheduleDescription?: string | null;
			/** Code of Unit */
			UnitCode?: string | null;
			/** Description of Unit */
			UnitDescription?: string | null;
			/** Price per unit */
			UnitPrice?: number | null;
			/** VAT amount in the default currency of the company */
			VATAmountDC?: number | null;
			/** VAT amount in the currency of the transaction */
			VATAmountFC?: number | null;
			/** The VAT code that is used when the invoice is registered */
			VATCode?: string | null;
			/** Description of VATCode */
			VATCodeDescription?: string | null;
			/** The vat percentage of the VAT code. This is the percentage at the moment the invoice is created. It's also used for the default calculation of VAT amounts and VAT base amounts */
			VATPercentage?: number | null;
		}> | null;
		nextSkipToken?: string | null;
	};
	'salesInvoiceLines.update': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'salesInvoices.create': {
		/** Primary key */
		InvoiceID?: string | null;
		/** For the header lines (LineNumber = 0) of an entry this is the SUM(AmountDC) of all lines */
		AmountDC?: number | null;
		/** Discount amount in the default currency of the company */
		AmountDiscount?: number | null;
		/** Discount amount exclude VAT in the default currency of the company */
		AmountDiscountExclVat?: number | null;
		/** For the header this is the sum of all lines, including VAT */
		AmountFC?: number | null;
		/** For the header this is the sum of all lines, excluding VAT */
		AmountFCExclVat?: number | null;
		/** Creation date */
		Created?: string | null;
		/** User ID of creator */
		Creator?: string | null;
		/** Name of creator */
		CreatorFullName?: string | null;
		/** Currency for the invoice. Default this is the currency of the administration */
		Currency?: string | null;
		/** Delivery account for invoice */
		DeliverTo?: string | null;
		/** Address of delivery as per invoice delivery account */
		DeliverToAddress?: string | null;
		/** Delivery account person for invoice */
		DeliverToContactPerson?: string | null;
		/** Name of delivery account's contact person as per invoice */
		DeliverToContactPersonFullName?: string | null;
		/** Name of the delivery account's customer as per invoice */
		DeliverToName?: string | null;
		/** Description. Can be different for header and lines */
		Description?: string | null;
		/** Discount percentage */
		Discount?: number | null;
		/** Leading field of total discount. 1=Discount percentage, 2=Discount amount excl. VAT, 3=Discount amount incl. VAT, 4=Total amount excl. VAT, 5=Total amount incl. VAT */
		DiscountType?: number | null;
		/** Division code */
		Division?: number | null;
		/** Document that is manually linked to the invoice */
		Document?: string | null;
		/** Number of the document */
		DocumentNumber?: number | null;
		/** Subject of the document */
		DocumentSubject?: string | null;
		/** The due date for payments. This date is calculated based on the EntryDate and the Paymentcondition */
		DueDate?: string | null;
		/** Extra duty amount in the currency of the transaction. Both extra duty amount and VAT amount need to be specified in order to differ this property from automatically calculated. */
		ExtraDutyAmountFC?: number | null;
		/** A positive value of the amount indicates that the amount is to be paid by the customer to your G bank account.In case of a credit invoice the amount should have negative value when retrieved or posted to Exact. */
		GAccountAmountFC?: number | null;
		/** Address of Incoterm */
		IncotermAddress?: string | null;
		/** Code of Incoterm */
		IncotermCode?: string | null;
		/** Version of Incoterm Supported version for Incoterms : 2010, 2020 */
		IncotermVersion?: number | null;
		/** Official date for the invoice. When the invoice is entered it's equal to the field 'EntryDate'. During the printing process the invoice date can be entered */
		InvoiceDate?: string | null;
		/** Assigned at entry or at printing depending on setting. The number assigned is based on the freenumbers as defined for the Journal. When printing the field InvoiceNumber is copied to the fields EntryNumber and InvoiceNumber of the sales entry */
		InvoiceNumber?: number | null;
		/** Detailed information on the status of the sales invoice in case of collaboration with 3rd parties like Peppol */
		InvoiceStatusInformation?: string | null;
		/** Reference to the Customer who will receive the invoice */
		InvoiceTo?: string | null;
		/** Reference to the Contact person of the customer who will receive the invoice */
		InvoiceToContactPerson?: string | null;
		/** Name of the contact person of the customer who will receive the invoice */
		InvoiceToContactPersonFullName?: string | null;
		/** Name of the customer who will receive the invoice */
		InvoiceToName?: string | null;
		/** Indicates whether the invoice has extra duty */
		IsExtraDuty?: boolean | null;
		/** The journal code. Every invoice should be linked to a sales journal */
		Journal?: string | null;
		/** Description of Journal */
		JournalDescription?: string | null;
		/** Last modified date */
		Modified?: string | null;
		/** User ID of modifier */
		Modifier?: string | null;
		/** Name of modifier */
		ModifierFullName?: string | null;
		/** Order date */
		OrderDate?: string | null;
		/** Customer who ordered the invoice */
		OrderedBy?: string | null;
		/** Contact person of customer who ordered the invoice */
		OrderedByContactPerson?: string | null;
		/** Name of contact person of customer who ordered the invoice */
		OrderedByContactPersonFullName?: string | null;
		/** Name of customer who ordered the invoice */
		OrderedByName?: string | null;
		/** Number to identify the order. By default the number is based on a setting for the first free number, but you can post your own number. */
		OrderNumber?: number | null;
		/** The payment condition used for due date and discount calculation */
		PaymentCondition?: string | null;
		/** Description of PaymentCondition */
		PaymentConditionDescription?: string | null;
		/** Payment reference for sales invoice */
		PaymentReference?: string | null;
		/** Extra remarks */
		Remarks?: string | null;
		/** ID of Sales channel. */
		SalesChannel?: string | null;
		/** Code of Sales channel. */
		SalesChannelCode?: string | null;
		/** Description of Sales channel. */
		SalesChannelDescription?: string | null;
		/** Sales representative */
		Salesperson?: string | null;
		/** Name of sales representative */
		SalespersonFullName?: string | null;
		/** ID of selection code. Only supported by the Plus, Professional and Premium for Wholesale & Distribution and Manufacturing */
		SelectionCode?: string | null;
		/** Code of selection code */
		SelectionCodeCode?: string | null;
		/** Description of selection code */
		SelectionCodeDescription?: string | null;
		/** Shipping method ID */
		ShippingMethod?: string | null;
		/** Shipping method code */
		ShippingMethodCode?: string | null;
		/** Shipping method description */
		ShippingMethodDescription?: string | null;
		/** Starter Sales invoice status (for starter functionality) */
		StarterSalesInvoiceStatus?: number | null;
		/** Description of StarterSalesInvoiceStatus */
		StarterSalesInvoiceStatusDescription?: string | null;
		/** The status of the entry. 10 = draft. During the creation of an invoice draft records occur in the draft modus if during an invoice a new page with lines is triggered. If the user leaves the invoice in an abnormal way the draft invoices can be recovered. Draft invoices are not included in… */
		Status?: number | null;
		/** Description of Status */
		StatusDescription?: string | null;
		/** Obsolete */
		TaxSchedule?: string | null;
		/** Obsolete */
		TaxScheduleCode?: string | null;
		/** Obsolete */
		TaxScheduleDescription?: string | null;
		/** Indicates the type of invoice Values: 8020 - Sales invoices, 8021 - Sales credit note, 8023 - Direct sales invoice, 8024 - Direct credit note. Type 8023 and 8024 are only supported by the Plus, Professional and Premium editions for Wholesale & Distribution and Manufacturing */
		Type?: number | null;
		/** Description of the type */
		TypeDescription?: string | null;
		/** Total VAT amount in the default currency of the company */
		VATAmountDC?: number | null;
		/** Total VAT amount in the currency of the transaction */
		VATAmountFC?: number | null;
		/** Mandatory for direct sales invoice/credit note, cannot be set for normal sales invoice/credit note. */
		Warehouse?: string | null;
		/** Withholding tax amount applied to sales invoice. Not supported in The Netherlands. */
		WithholdingTaxAmountFC?: number | null;
		/** Withholding tax base amount to calculate withholding amount. Not supported in The Netherlands. */
		WithholdingTaxBaseAmount?: number | null;
		/** Withholding tax percentage applied to sales invoice. Not supported in The Netherlands. */
		WithholdingTaxPercentage?: number | null;
		/** The invoice number of the customer */
		YourRef?: string | null;
	};
	'salesInvoices.delete': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'salesInvoices.get': {
		/** Primary key */
		InvoiceID?: string | null;
		/** For the header lines (LineNumber = 0) of an entry this is the SUM(AmountDC) of all lines */
		AmountDC?: number | null;
		/** Discount amount in the default currency of the company */
		AmountDiscount?: number | null;
		/** Discount amount exclude VAT in the default currency of the company */
		AmountDiscountExclVat?: number | null;
		/** For the header this is the sum of all lines, including VAT */
		AmountFC?: number | null;
		/** For the header this is the sum of all lines, excluding VAT */
		AmountFCExclVat?: number | null;
		/** Creation date */
		Created?: string | null;
		/** User ID of creator */
		Creator?: string | null;
		/** Name of creator */
		CreatorFullName?: string | null;
		/** Currency for the invoice. Default this is the currency of the administration */
		Currency?: string | null;
		/** Delivery account for invoice */
		DeliverTo?: string | null;
		/** Address of delivery as per invoice delivery account */
		DeliverToAddress?: string | null;
		/** Delivery account person for invoice */
		DeliverToContactPerson?: string | null;
		/** Name of delivery account's contact person as per invoice */
		DeliverToContactPersonFullName?: string | null;
		/** Name of the delivery account's customer as per invoice */
		DeliverToName?: string | null;
		/** Description. Can be different for header and lines */
		Description?: string | null;
		/** Discount percentage */
		Discount?: number | null;
		/** Leading field of total discount. 1=Discount percentage, 2=Discount amount excl. VAT, 3=Discount amount incl. VAT, 4=Total amount excl. VAT, 5=Total amount incl. VAT */
		DiscountType?: number | null;
		/** Division code */
		Division?: number | null;
		/** Document that is manually linked to the invoice */
		Document?: string | null;
		/** Number of the document */
		DocumentNumber?: number | null;
		/** Subject of the document */
		DocumentSubject?: string | null;
		/** The due date for payments. This date is calculated based on the EntryDate and the Paymentcondition */
		DueDate?: string | null;
		/** Extra duty amount in the currency of the transaction. Both extra duty amount and VAT amount need to be specified in order to differ this property from automatically calculated. */
		ExtraDutyAmountFC?: number | null;
		/** A positive value of the amount indicates that the amount is to be paid by the customer to your G bank account.In case of a credit invoice the amount should have negative value when retrieved or posted to Exact. */
		GAccountAmountFC?: number | null;
		/** Address of Incoterm */
		IncotermAddress?: string | null;
		/** Code of Incoterm */
		IncotermCode?: string | null;
		/** Version of Incoterm Supported version for Incoterms : 2010, 2020 */
		IncotermVersion?: number | null;
		/** Official date for the invoice. When the invoice is entered it's equal to the field 'EntryDate'. During the printing process the invoice date can be entered */
		InvoiceDate?: string | null;
		/** Assigned at entry or at printing depending on setting. The number assigned is based on the freenumbers as defined for the Journal. When printing the field InvoiceNumber is copied to the fields EntryNumber and InvoiceNumber of the sales entry */
		InvoiceNumber?: number | null;
		/** Detailed information on the status of the sales invoice in case of collaboration with 3rd parties like Peppol */
		InvoiceStatusInformation?: string | null;
		/** Reference to the Customer who will receive the invoice */
		InvoiceTo?: string | null;
		/** Reference to the Contact person of the customer who will receive the invoice */
		InvoiceToContactPerson?: string | null;
		/** Name of the contact person of the customer who will receive the invoice */
		InvoiceToContactPersonFullName?: string | null;
		/** Name of the customer who will receive the invoice */
		InvoiceToName?: string | null;
		/** Indicates whether the invoice has extra duty */
		IsExtraDuty?: boolean | null;
		/** The journal code. Every invoice should be linked to a sales journal */
		Journal?: string | null;
		/** Description of Journal */
		JournalDescription?: string | null;
		/** Last modified date */
		Modified?: string | null;
		/** User ID of modifier */
		Modifier?: string | null;
		/** Name of modifier */
		ModifierFullName?: string | null;
		/** Order date */
		OrderDate?: string | null;
		/** Customer who ordered the invoice */
		OrderedBy?: string | null;
		/** Contact person of customer who ordered the invoice */
		OrderedByContactPerson?: string | null;
		/** Name of contact person of customer who ordered the invoice */
		OrderedByContactPersonFullName?: string | null;
		/** Name of customer who ordered the invoice */
		OrderedByName?: string | null;
		/** Number to identify the order. By default the number is based on a setting for the first free number, but you can post your own number. */
		OrderNumber?: number | null;
		/** The payment condition used for due date and discount calculation */
		PaymentCondition?: string | null;
		/** Description of PaymentCondition */
		PaymentConditionDescription?: string | null;
		/** Payment reference for sales invoice */
		PaymentReference?: string | null;
		/** Extra remarks */
		Remarks?: string | null;
		/** ID of Sales channel. */
		SalesChannel?: string | null;
		/** Code of Sales channel. */
		SalesChannelCode?: string | null;
		/** Description of Sales channel. */
		SalesChannelDescription?: string | null;
		/** Sales representative */
		Salesperson?: string | null;
		/** Name of sales representative */
		SalespersonFullName?: string | null;
		/** ID of selection code. Only supported by the Plus, Professional and Premium for Wholesale & Distribution and Manufacturing */
		SelectionCode?: string | null;
		/** Code of selection code */
		SelectionCodeCode?: string | null;
		/** Description of selection code */
		SelectionCodeDescription?: string | null;
		/** Shipping method ID */
		ShippingMethod?: string | null;
		/** Shipping method code */
		ShippingMethodCode?: string | null;
		/** Shipping method description */
		ShippingMethodDescription?: string | null;
		/** Starter Sales invoice status (for starter functionality) */
		StarterSalesInvoiceStatus?: number | null;
		/** Description of StarterSalesInvoiceStatus */
		StarterSalesInvoiceStatusDescription?: string | null;
		/** The status of the entry. 10 = draft. During the creation of an invoice draft records occur in the draft modus if during an invoice a new page with lines is triggered. If the user leaves the invoice in an abnormal way the draft invoices can be recovered. Draft invoices are not included in… */
		Status?: number | null;
		/** Description of Status */
		StatusDescription?: string | null;
		/** Obsolete */
		TaxSchedule?: string | null;
		/** Obsolete */
		TaxScheduleCode?: string | null;
		/** Obsolete */
		TaxScheduleDescription?: string | null;
		/** Indicates the type of invoice Values: 8020 - Sales invoices, 8021 - Sales credit note, 8023 - Direct sales invoice, 8024 - Direct credit note. Type 8023 and 8024 are only supported by the Plus, Professional and Premium editions for Wholesale & Distribution and Manufacturing */
		Type?: number | null;
		/** Description of the type */
		TypeDescription?: string | null;
		/** Total VAT amount in the default currency of the company */
		VATAmountDC?: number | null;
		/** Total VAT amount in the currency of the transaction */
		VATAmountFC?: number | null;
		/** Mandatory for direct sales invoice/credit note, cannot be set for normal sales invoice/credit note. */
		Warehouse?: string | null;
		/** Withholding tax amount applied to sales invoice. Not supported in The Netherlands. */
		WithholdingTaxAmountFC?: number | null;
		/** Withholding tax base amount to calculate withholding amount. Not supported in The Netherlands. */
		WithholdingTaxBaseAmount?: number | null;
		/** Withholding tax percentage applied to sales invoice. Not supported in The Netherlands. */
		WithholdingTaxPercentage?: number | null;
		/** The invoice number of the customer */
		YourRef?: string | null;
	};
	'salesInvoices.list': {
		items?: Array<{
			/** Primary key */
			InvoiceID?: string | null;
			/** For the header lines (LineNumber = 0) of an entry this is the SUM(AmountDC) of all lines */
			AmountDC?: number | null;
			/** Discount amount in the default currency of the company */
			AmountDiscount?: number | null;
			/** Discount amount exclude VAT in the default currency of the company */
			AmountDiscountExclVat?: number | null;
			/** For the header this is the sum of all lines, including VAT */
			AmountFC?: number | null;
			/** For the header this is the sum of all lines, excluding VAT */
			AmountFCExclVat?: number | null;
			/** Creation date */
			Created?: string | null;
			/** User ID of creator */
			Creator?: string | null;
			/** Name of creator */
			CreatorFullName?: string | null;
			/** Currency for the invoice. Default this is the currency of the administration */
			Currency?: string | null;
			/** Delivery account for invoice */
			DeliverTo?: string | null;
			/** Address of delivery as per invoice delivery account */
			DeliverToAddress?: string | null;
			/** Delivery account person for invoice */
			DeliverToContactPerson?: string | null;
			/** Name of delivery account's contact person as per invoice */
			DeliverToContactPersonFullName?: string | null;
			/** Name of the delivery account's customer as per invoice */
			DeliverToName?: string | null;
			/** Description. Can be different for header and lines */
			Description?: string | null;
			/** Discount percentage */
			Discount?: number | null;
			/** Leading field of total discount. 1=Discount percentage, 2=Discount amount excl. VAT, 3=Discount amount incl. VAT, 4=Total amount excl. VAT, 5=Total amount incl. VAT */
			DiscountType?: number | null;
			/** Division code */
			Division?: number | null;
			/** Document that is manually linked to the invoice */
			Document?: string | null;
			/** Number of the document */
			DocumentNumber?: number | null;
			/** Subject of the document */
			DocumentSubject?: string | null;
			/** The due date for payments. This date is calculated based on the EntryDate and the Paymentcondition */
			DueDate?: string | null;
			/** Extra duty amount in the currency of the transaction. Both extra duty amount and VAT amount need to be specified in order to differ this property from automatically calculated. */
			ExtraDutyAmountFC?: number | null;
			/** A positive value of the amount indicates that the amount is to be paid by the customer to your G bank account.In case of a credit invoice the amount should have negative value when retrieved or posted to Exact. */
			GAccountAmountFC?: number | null;
			/** Address of Incoterm */
			IncotermAddress?: string | null;
			/** Code of Incoterm */
			IncotermCode?: string | null;
			/** Version of Incoterm Supported version for Incoterms : 2010, 2020 */
			IncotermVersion?: number | null;
			/** Official date for the invoice. When the invoice is entered it's equal to the field 'EntryDate'. During the printing process the invoice date can be entered */
			InvoiceDate?: string | null;
			/** Assigned at entry or at printing depending on setting. The number assigned is based on the freenumbers as defined for the Journal. When printing the field InvoiceNumber is copied to the fields EntryNumber and InvoiceNumber of the sales entry */
			InvoiceNumber?: number | null;
			/** Detailed information on the status of the sales invoice in case of collaboration with 3rd parties like Peppol */
			InvoiceStatusInformation?: string | null;
			/** Reference to the Customer who will receive the invoice */
			InvoiceTo?: string | null;
			/** Reference to the Contact person of the customer who will receive the invoice */
			InvoiceToContactPerson?: string | null;
			/** Name of the contact person of the customer who will receive the invoice */
			InvoiceToContactPersonFullName?: string | null;
			/** Name of the customer who will receive the invoice */
			InvoiceToName?: string | null;
			/** Indicates whether the invoice has extra duty */
			IsExtraDuty?: boolean | null;
			/** The journal code. Every invoice should be linked to a sales journal */
			Journal?: string | null;
			/** Description of Journal */
			JournalDescription?: string | null;
			/** Last modified date */
			Modified?: string | null;
			/** User ID of modifier */
			Modifier?: string | null;
			/** Name of modifier */
			ModifierFullName?: string | null;
			/** Order date */
			OrderDate?: string | null;
			/** Customer who ordered the invoice */
			OrderedBy?: string | null;
			/** Contact person of customer who ordered the invoice */
			OrderedByContactPerson?: string | null;
			/** Name of contact person of customer who ordered the invoice */
			OrderedByContactPersonFullName?: string | null;
			/** Name of customer who ordered the invoice */
			OrderedByName?: string | null;
			/** Number to identify the order. By default the number is based on a setting for the first free number, but you can post your own number. */
			OrderNumber?: number | null;
			/** The payment condition used for due date and discount calculation */
			PaymentCondition?: string | null;
			/** Description of PaymentCondition */
			PaymentConditionDescription?: string | null;
			/** Payment reference for sales invoice */
			PaymentReference?: string | null;
			/** Extra remarks */
			Remarks?: string | null;
			/** ID of Sales channel. */
			SalesChannel?: string | null;
			/** Code of Sales channel. */
			SalesChannelCode?: string | null;
			/** Description of Sales channel. */
			SalesChannelDescription?: string | null;
			/** Sales representative */
			Salesperson?: string | null;
			/** Name of sales representative */
			SalespersonFullName?: string | null;
			/** ID of selection code. Only supported by the Plus, Professional and Premium for Wholesale & Distribution and Manufacturing */
			SelectionCode?: string | null;
			/** Code of selection code */
			SelectionCodeCode?: string | null;
			/** Description of selection code */
			SelectionCodeDescription?: string | null;
			/** Shipping method ID */
			ShippingMethod?: string | null;
			/** Shipping method code */
			ShippingMethodCode?: string | null;
			/** Shipping method description */
			ShippingMethodDescription?: string | null;
			/** Starter Sales invoice status (for starter functionality) */
			StarterSalesInvoiceStatus?: number | null;
			/** Description of StarterSalesInvoiceStatus */
			StarterSalesInvoiceStatusDescription?: string | null;
			/** The status of the entry. 10 = draft. During the creation of an invoice draft records occur in the draft modus if during an invoice a new page with lines is triggered. If the user leaves the invoice in an abnormal way the draft invoices can be recovered. Draft invoices are not included in… */
			Status?: number | null;
			/** Description of Status */
			StatusDescription?: string | null;
			/** Obsolete */
			TaxSchedule?: string | null;
			/** Obsolete */
			TaxScheduleCode?: string | null;
			/** Obsolete */
			TaxScheduleDescription?: string | null;
			/** Indicates the type of invoice Values: 8020 - Sales invoices, 8021 - Sales credit note, 8023 - Direct sales invoice, 8024 - Direct credit note. Type 8023 and 8024 are only supported by the Plus, Professional and Premium editions for Wholesale & Distribution and Manufacturing */
			Type?: number | null;
			/** Description of the type */
			TypeDescription?: string | null;
			/** Total VAT amount in the default currency of the company */
			VATAmountDC?: number | null;
			/** Total VAT amount in the currency of the transaction */
			VATAmountFC?: number | null;
			/** Mandatory for direct sales invoice/credit note, cannot be set for normal sales invoice/credit note. */
			Warehouse?: string | null;
			/** Withholding tax amount applied to sales invoice. Not supported in The Netherlands. */
			WithholdingTaxAmountFC?: number | null;
			/** Withholding tax base amount to calculate withholding amount. Not supported in The Netherlands. */
			WithholdingTaxBaseAmount?: number | null;
			/** Withholding tax percentage applied to sales invoice. Not supported in The Netherlands. */
			WithholdingTaxPercentage?: number | null;
			/** The invoice number of the customer */
			YourRef?: string | null;
		}> | null;
		nextSkipToken?: string | null;
	};
	'salesInvoices.update': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.create': {
		/** Primary key */
		ID?: string | null;
		/** OAuth client Id */
		ClientID?: string | null;
		/** Creation date */
		Created?: string | null;
		/** User ID of creator */
		Creator?: string | null;
		/** Name of creator */
		CreatorFullName?: string | null;
		/** Description of the OAuth Client */
		Description?: string | null;
		/** Division code */
		Division?: number | null;
		/** Enable instant delivery (only supported for topic 'GoodsDeliveries'). For any other topic, return an error. */
		IsInstant?: boolean | null;
		/** Webhook subscription topic, e.g.: Accounts, Items, StockPositions */
		Topic?: string | null;
		/** Subscribing User ID */
		UserID?: string | null;
	};
	'webhookSubscriptions.delete': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.get': {
		/** Primary key */
		ID?: string | null;
		/** OAuth client Id */
		ClientID?: string | null;
		/** Creation date */
		Created?: string | null;
		/** User ID of creator */
		Creator?: string | null;
		/** Name of creator */
		CreatorFullName?: string | null;
		/** Description of the OAuth Client */
		Description?: string | null;
		/** Division code */
		Division?: number | null;
		/** Enable instant delivery (only supported for topic 'GoodsDeliveries'). For any other topic, return an error. */
		IsInstant?: boolean | null;
		/** Webhook subscription topic, e.g.: Accounts, Items, StockPositions */
		Topic?: string | null;
		/** Subscribing User ID */
		UserID?: string | null;
	};
	'webhookSubscriptions.list': {
		items?: Array<{
			/** Primary key */
			ID?: string | null;
			/** OAuth client Id */
			ClientID?: string | null;
			/** Creation date */
			Created?: string | null;
			/** User ID of creator */
			Creator?: string | null;
			/** Name of creator */
			CreatorFullName?: string | null;
			/** Description of the OAuth Client */
			Description?: string | null;
			/** Division code */
			Division?: number | null;
			/** Enable instant delivery (only supported for topic 'GoodsDeliveries'). For any other topic, return an error. */
			IsInstant?: boolean | null;
			/** Webhook subscription topic, e.g.: Accounts, Items, StockPositions */
			Topic?: string | null;
			/** Subscribing User ID */
			UserID?: string | null;
		}> | null;
		nextSkipToken?: string | null;
	};
	'webhookSubscriptions.update': {
		/** ExactOnline accepted the call; it answered with no body. */
		success: true;
	};
};
