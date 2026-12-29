// Generated from Wise's OpenAPI spec (https://docs.wise.com/_bundle/api-reference/@latest/index.json?download,
// fetched 2026-12-08); wise-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type WiseJsonValue =
	| null
	| boolean
	| number
	| string
	| WiseJsonValue[]
	| { [key: string]: WiseJsonValue | undefined };

export const WISE_OPERATION_IDS = [
	'activities.list',
	'addresses.get',
	'addresses.getRequirements',
	'addresses.list',
	'addresses.upsert',
	'addresses.validateRequirements',
	'balances.addExcessMoneyAccount',
	'balances.closeHoldLimitBreach',
	'balances.create',
	'balances.delete',
	'balances.get',
	'balances.getDepositLimits',
	'balances.getStatement',
	'balances.getTotalFunds',
	'balances.list',
	'balances.listHoldLimitBreaches',
	'balances.move',
	'bankAccountDetails.createOrder',
	'bankAccountDetails.listOrders',
	'batchGroups.create',
	'batchGroups.createTransfer',
	'batchGroups.fund',
	'batchGroups.get',
	'batchGroups.getPaymentInitiation',
	'batchGroups.update',
	'currencies.list',
	'profiles.createPersonal',
	'profiles.get',
	'profiles.list',
	'profiles.updateBusiness',
	'profiles.updatePersonal',
	'quotes.compare',
	'quotes.create',
	'quotes.createForProfile',
	'rates.list',
	'transfers.cancel',
	'transfers.create',
	'transfers.fund',
	'transfers.get',
	'transfers.getNoObjectionCertificate',
	'transfers.getPayoutInfo',
	'transfers.getReceipt',
	'transfers.getUsReceipt',
	'transfers.list',
	'transfers.listPayments',
	'transfers.validateRequirements',
	'users.get',
	'users.getCurrent',
] as const;

export type WiseOperationId = (typeof WISE_OPERATION_IDS)[number];

/** Type of Activity Monetary Resource. */
export type WiseActivityResourceTypeInput =
	| 'ACCRUAL_CHARGE'
	| 'ACQUIRING_PAYMENT'
	| 'ASSETS_WITHDRAWAL'
	| 'BALANCE_CASHBACK'
	| 'BALANCE_INTEREST'
	| 'BALANCE_TRANSACTION'
	| 'BANK_DETAILS_ORDER'
	| 'BATCH_TRANSFER'
	| 'CARD_CASHBACK'
	| 'CARD_ORDER'
	| 'CARD_TRANSACTION'
	| 'DIRECT_DEBIT_INSTRUCTION'
	| 'DIRECT_DEBIT_TRANSACTION'
	| 'FEE_REFUND'
	| 'INCIDENT_REFUND'
	| 'INCORPORATION_ORDER'
	| 'OPERATIONAL_TRANSACTION'
	| 'PAYMENT_REQUEST'
	| 'REWARD'
	| 'REWARDS_REDEMPTION'
	| 'SEND_ORDER'
	| 'SEND_ORDER_EXECUTION'
	| 'TRANSFER';

/** Status of the Activity. - `REQUIRES_ATTENTION` - Requires an end user attention. - `IN_PROGRESS` - Indicates that this activity has yet to be completed. (Example: In progress Top Up) - `UPCOMING` - Indicates that this activity is scheduled to happen in the future. By default these activities… */
export type WiseActivityStatusInput =
	| 'REQUIRES_ATTENTION'
	| 'IN_PROGRESS'
	| 'UPCOMING'
	| 'COMPLETED'
	| 'CANCELLED';

/** Type of balance account. - `STANDARD` - Standard balance account. Only one per currency per profile. - `SAVINGS` - Savings balance (Jar). Multiple allowed per currency. */
export type WiseBalanceTypeInput = 'STANDARD' | 'SAVINGS';

/** Activity represents a snapshot of a performed action for a profile. */
export type WiseActivity = {
	/** Activity id. */
	id?: string | null;
	type?: WiseActivityType | null;
	/** The resource associated with the activity. */
	resource?: {
		type?: WiseActivityResourceType | null;
		/** The unique identifier of the resource. */
		id?: string | null;
	} | null;
	/** Title of the Activity. Value can be formatted with custom tags to put emphasis on important wordings. Supported custom tags: - `<strong>`: Indicates strong emphasis on words that the end user should pay attention to. - `<positive>`: Indicates a positive transaction (e.g., top up to balance is… */
	title?: string | null;
	/** A short description that briefly summarizes the activity. */
	description?: string | null;
	/** A currency formatted text that describe the primary amount of transaction. Value of this field is intended to have units in it and should not be treated as a numeric value. One example of primaryAmount would be: "Topping up 100 USD balance with 80 GBP". In this case `100 USD` would be the… */
	primaryAmount?: string | null;
	/** A currency formatted text that describe the secondary amount of transaction. Value of this field is intended to have units in it and should not be treated as a numeric value. Value can be empty if there is no good candidate as secondary amount. One example of secondaryAmount would be: "Topping… */
	secondaryAmount?: string | null;
	status?: WiseActivityStatus | null;
	/** Timestamp when the activity was created. */
	createdOn?: string | null;
	/** Timestamp when the activity was last modified. */
	updatedOn?: string | null;
};

/** Type of Activity Monetary Resource. */
export type WiseActivityResourceType = string;

/** Status of the Activity. - `REQUIRES_ATTENTION` - Requires an end user attention. - `IN_PROGRESS` - Indicates that this activity has yet to be completed. (Example: In progress Top Up) - `UPCOMING` - Indicates that this activity is scheduled to happen in the future. By default these activities… */
export type WiseActivityStatus = string;

/** Type of Activity. */
export type WiseActivityType = string;

/** Represents a physical address associated with a profile. */
export type WiseAddress = {
	/** Address ID. */
	id?: number | null;
	/** User profile ID. */
	profile?: number | null;
	/** Address details. */
	details?: {
		/** Country code (ISO 3166-2 Country Code). */
		country?: string | null;
		/** Address line: street, house, apartment. */
		firstLine?: string | null;
		/** Postal or zip code (max 30 characters). */
		postCode?: string | null;
		/** City name. */
		city?: string | null;
		/** State code. Required if country is US, CA, BR, or AU. */
		state?: string | null;
		/** User occupations. Required for CA, IN, JP, ID, IL, MX, and within the US for state NM. */
		occupations?: Array<{
			/** User occupation - any value permitted. */
			code?: string | null;
			/** Occupation type - always `FREE_FORM`. */
			format?: string | null;
		}> | null;
	} | null;
};

export type WiseAddressRequirementsResponse = Array<{
	/** Always "address". */
	type?: string | null;
	/** List of fields required for the address. */
	fields?: Array<{
		/** Display name of the field. */
		name?: string | null;
		group?: Array<{
			/** Key name to include in the JSON request. */
			key?: string | null;
			/** Display type of field. */
			type?: string | null;
			/** If true, call POST address-requirements when this field value changes to discover additional required fields. */
			refreshRequirementsOnChange?: boolean | null;
			/** Indicates if the field is mandatory. */
			required?: boolean | null;
			/** Display format pattern. */
			displayFormat?: string | null;
			/** Example value to help users understand what to input. */
			example?: string | null;
			/** Minimum valid length of field value. */
			minLength?: number | null;
			/** Maximum valid length of field value. */
			maxLength?: number | null;
			/** Regexp validation pattern. */
			validationRegexp?: string | null;
			/** Deprecated. This validation is performed when submitting the request. */
			validationAsync?: {
				/** URL to perform async validation. */
				url?: string | null;
				params?: Array<{
					/** Parameter key */
					key?: string | null;
					/** Parameter name */
					parameterName?: string | null;
					/** Indicates whether the parameter is required. */
					required?: boolean | null;
				}> | null;
			} | null;
			/** List of allowed values (for select fields). */
			valuesAllowed?: Array<{
				/** Value key to use in the request. */
				key?: string | null;
				/** Display name for the value. */
				name?: string | null;
			}> | null;
		}> | null;
	}> | null;
}>;

/** Represents a balance account within a profile. */
export type WiseBalance = {
	/** Balance ID. */
	id?: number | null;
	/** Currency code (ISO 4217 Alphabetic Code). */
	currency?: string | null;
	type?: WiseBalanceType | null;
	/** Name of the balance. Required for SAVINGS balances. */
	name?: string | null;
	/** Icon for the balance. */
	icon?: {
		/** Icon type. */
		type?: string | null;
		/** Icon value (e.g., emoji character). */
		value?: string | null;
	} | null;
	/** Investment state of the balance. - `NOT_INVESTED` - Balance is not invested. - `INVESTED` - Balance is invested in assets. - `INVESTING` - Balance is being invested into assets. - `DIVESTING` - Balance is being divested from assets. - `UNKNOWN` - Investment state is unknown. */
	investmentState?: string | null;
	/** Available balance that can be used to fund transfers. */
	amount?: {
		/** Amount value. */
		value?: number | null;
		/** Currency code (ISO 4217 Alphabetic Code). */
		currency?: string | null;
	} | null;
	/** Amount reserved for transactions. */
	reservedAmount?: {
		/** Amount value. */
		value?: number | null;
		/** Currency code (ISO 4217 Alphabetic Code). */
		currency?: string | null;
	} | null;
	/** Cash amount in the account. */
	cashAmount?: {
		/** Amount value. */
		value?: number | null;
		/** Currency code (ISO 4217 Alphabetic Code). */
		currency?: string | null;
	} | null;
	/** Current total worth. */
	totalWorth?: {
		/** Amount value. */
		value?: number | null;
		/** Currency code (ISO 4217 Alphabetic Code). */
		currency?: string | null;
	} | null;
	/** Date when the balance was created. */
	creationTime?: string | null;
	/** Date when the balance was last modified. */
	modificationTime?: string | null;
	/** Whether the balance is visible to the user. */
	visible?: boolean | null;
};

export type WiseBalanceResponse = {
	/** Outcome of the funding attempt. */
	status?: WiseFundingStatus | null;
	/** Machine-readable error code. Present if `status = REJECTED`. */
	errorCode?: WiseFundingErrorCode | null;
	/** Free-form human-readable explanation of a `REJECTED` outcome. Suitable for logging and developer-facing tools; not localised and not safe to surface to end users. May be absent. */
	errorMessage?: string | null;
	/** ID of the balance transaction created to settle the transfer. */
	balanceTransactionId?: number | null;
};

/** Type of balance account. - `STANDARD` - Standard balance account. Only one per currency per profile. - `SAVINGS` - Savings balance (Jar). Multiple allowed per currency. */
export type WiseBalanceType = string;

export type WiseBatchGroup = {
	/** Batch group ID. */
	id?: string | null;
	/** Batch version, used for concurrency control. This number is updated whenever there is a change to the batch group state (its status, the identity of the transfers in the batch, etc). Some API operations require this version in requests, and operations may be rejected when the requested version… */
	version?: number | null;
	/** Descriptive name for the batch group. */
	name?: string | null;
	/** Source currency code (ISO 4217 Alphabetic Code). This currency is expected to be used for funding the batch group. */
	sourceCurrency?: string | null;
	/** Current batch group status: - `NEW` — New batch group with zero or more transfers. Able to have more transfers added to it. Transfers in a `NEW` group cannot yet be funded and paid out. - `COMPLETED` — The batch group has had all desired transfers added and is now closed to further changes.… */
	status?: string | null;
	/** The IDs of all transfers successfully added to the group. */
	transferIds?: Array<number> | null;
	/** List of pay-in details describing how the batch group can be funded. Provided only when the batch group is in the `COMPLETED` state. Currently supported types: `bank_transfer`. */
	payInDetails?: Array<WisePayInDetails> | null;
	/** Optional ID of the payin session. Required if batch group funding is done using [Payin Funding API](https://docs.wise.com/guides/product/send-money/funding/direct-debit/create-payin#create-payin). */
	payinSessionId?: string | null;
};

/** V4 comparison response containing price and speed estimates from various money transfer providers. */
export type WiseComparison = {
	/** ISO 4217 source currency code */
	sourceCurrency?: string | null;
	/** ISO 4217 target currency code */
	targetCurrency?: string | null;
	/** Source country (ISO 3166-1 Alpha-2 code) */
	sourceCountry?: string | null;
	/** Target country (ISO 3166-1 Alpha-2 code) */
	targetCountry?: string | null;
	/** Provider country (ISO 3166-1 Alpha-2 code) */
	providerCountry?: string | null;
	/** List of provider types included in the response */
	providerTypes?: Array<string> | null;
	/** The comparison amount */
	amount?: number | null;
	/** Whether the amount represents a send amount or recipient gets amount */
	amountType?: string | null;
	/** List of providers with their estimated quotes */
	providers?: Array<{
		/** Provider ID */
		id?: number | null;
		/** Provider alias (lowercase slug name) */
		alias?: string | null;
		/** Provider name (presentational / formal name) */
		name?: string | null;
		/** URLs pointing to provider logos (svg, png) */
		logos?: {
			normal?: {
				svgUrl?: string | null;
				pngUrl?: string | null;
			} | null;
			inverse?: {
				svgUrl?: string | null;
				pngUrl?: string | null;
			} | null;
			white?: {
				svgUrl?: string | null;
				pngUrl?: string | null;
			} | null;
			circle?: {
				svgUrl?: string | null;
				pngUrl?: string | null;
			} | null;
			/** Alt text for the provider logo */
			altText?: string | null;
		} | null;
		/** Provider type: bank, money transfer provider, or travel money */
		type?: string | null;
		/** Whether a partner of Wise or not */
		partner?: boolean | null;
		/** An array of estimated quotes per provider */
		quotes?: Array<{
			/** The live estimated exchange rate for the provider for this quote */
			rate?: number | null;
			/** The estimated fee for the provider for this quote */
			fee?: number | null;
			/** The date of collection for the original quote */
			dateCollected?: string | null;
			/** Source country (ISO 3166-1 Alpha-2 code) */
			sourceCountry?: string | null;
			/** Target country (ISO 3166-1 Alpha-2 code) */
			targetCountry?: string | null;
			/** Percentage markup on the quoted rate compared to the mid-market rate */
			markup?: number | null;
			/** The total estimated received amount for the provider for this quote (non-null only if a send amount request was made) */
			receivedAmount?: number | null;
			/** The total estimated send amount for the provider for this quote (non-null only if a recipient gets amount request was made) */
			sendAmount?: number | null;
			/** Whether the provider's rate is close enough to the true mid-market rate to be classified as a mid-market rate */
			isConsideredMidMarketRate?: boolean | null;
			/** Delivery estimation details - i.e. a speed estimate */
			deliveryEstimation?: {
				/** Duration range */
				duration?: {
					/** Minimum quoted time for transaction delivery (ISO 8601 duration format) */
					min?: string | null;
					/** Maximum quoted time for transaction delivery (ISO 8601 duration format) */
					max?: string | null;
				} | null;
				/** Whether a provider publicly surfaces a speed estimate or not */
				providerGivesEstimate?: boolean | null;
			} | null;
		}> | null;
	}> | null;
};

/** Machine-readable error code returned with `status: REJECTED`. Each member's documentation notes the `type` values that can produce it and the underlying HTTP status. This is the complete set of error codes the API can return today. Consumers should treat unknown codes defensively (new codes may… */
export type WiseFundingErrorCode = string;

export type WiseFundingResponse =
	| WiseFundingResponseBalance
	| WiseFundingResponseTrustedPreFundBulk
	| WiseFundingResponseTrustedPreFund;

export type WiseFundingResponseBalance = WiseBalanceResponse &
	WiseFundingResponseMixin;

export type WiseFundingResponseMixin = {
	type?: string | null;
};

export type WiseFundingResponseTrustedPreFund = WiseTrustedPreFundResponse &
	WiseFundingResponseMixin;

export type WiseFundingResponseTrustedPreFundBulk = WiseTrustedPreFundResponse &
	WiseFundingResponseMixin;

/** Outcome of a funding attempt. */
export type WiseFundingStatus = string;

/** Represents a hold limit breach. */
export type WiseHoldLimitBreach = {
	/** Hold limit breach ID. */
	id?: number | null;
	/** ID of the profile that owns the hold limit breach */
	profileId?: number | null;
	/** Amount value. */
	amount?: number | null;
	/** Currency code (ISO 4217 Alphabetic Code). */
	currency?: string | null;
	/** Current state of the hold limit breach. */
	state?: string | null;
	/** Reason the breach was closed, null if state is `OPEN`. */
	closingReason?: string | null;
	/** Date when the hold limit breach was created. */
	createdAt?: string | null;
	/** Date when the hold limit breach was last modified. */
	updatedAt?: string | null;
};

/** Pay-in details describe how the batch group can be funded. Only populated when a batch group is in the `COMPLETED` state. */
export type WisePayInDetails = {
	/** Method of payment. */
	type?: string | null;
	/** The reference that should be used when funding the transfers in the batch group. This reference should be treated as an opaque value and there should be no attempt to decode or decompose it. */
	reference?: string | null;
	/** The total pay-in amount for all transactions in the batch when paying in with this reference and method. */
	amount?: number | null;
	/** Three-character ISO 4217 currency code. */
	currency?: string | null;
	/** Name of the bank account holder. */
	name?: string | null;
	/** Name of the bank branch. Provided only when the currency route requires it (such as JPY). */
	branchName?: string | null;
	/** Bank account number. */
	accountNumber?: string | null;
	/** Bank account type. Provided only when the currency route requires it. */
	accountType?: string | null;
	/** Bank identifier or routing number, depending on pay-in type and currency. */
	bankCode?: string | null;
	/** Address for the receiving bank. Provided only when the currency route requires it. */
	bankAddress?: {
		/** Bank name. */
		name?: string | null;
		/** Street address. */
		firstLine?: string | null;
		/** Postcode or ZIP code. */
		postCode?: string | null;
		/** City. */
		city?: string | null;
		/** State, province, or region code. */
		stateCode?: string | null;
		/** Country name. */
		country?: string | null;
	} | null;
	/** Wise's address. Provided only when the currency route requires it. */
	transferWiseAddress?: {
		/** Wise's company name. */
		name?: string | null;
		/** Street address. */
		firstLine?: string | null;
		/** Postcode or ZIP code. */
		postCode?: string | null;
		/** City. */
		city?: string | null;
		/** State, province, or region code. */
		stateCode?: string | null;
		/** Country name. */
		country?: string | null;
	} | null;
	/** ISO 13616 International Bank Account Number (when available). */
	iban?: string | null;
	/** Basic Bank Account Number (BBAN). Provided only when the currency route requires it (such as NOK). */
	bban?: string | null;
	/** Financial Institution number (3 digits). Provided only when the currency route requires it (such as CAD). */
	institutionNumber?: string | null;
	/** Branch Transit Number (5 digits). Provided only when the currency route requires it (such as CAD). */
	transitNumber?: string | null;
	/** Beneficiary Bank Business Identifier Code (BIC). Provided only when the currency route requires it (such as CAD). */
	beneficiaryBankBIC?: string | null;
	/** Intermediary Bank Business Identifier Code (BIC). Provided only when the currency route requires it (such as CAD). */
	intermediaryBankBIC?: string | null;
	/** Faster Payment System identifier. Provided only when the currency route requires it (such as HKD). */
	fpsIdentifier?: string | null;
	/** Clearing number. Provided only when the currency route requires it (such as SEK). */
	clearingNumber?: string | null;
};

/** Payment initiation for funding a batch group. The response shape depends on the funding method used. */
export type WisePaymentInitiation =
	| WisePaymentInitiationDirectDebit
	| WisePaymentInitiationPayinSession;

/** Payment initiation for funding a batch group via direct debit. */
export type WisePaymentInitiationDirectDebit = {
	/** Payment initiation ID. */
	id?: number | null;
	/** Batch group ID. */
	batchGroupId?: string | null;
	/** Payment reference that will be passed to the network. Can be used for reconciliation. */
	reference?: string | null;
	/** The ID of the user who initiated this payment. */
	userId?: number | null;
	/** The ID of the profile this payment belongs to. */
	profileId?: number | null;
	/** Payment type. */
	type?: string | null;
	/** Payment initiation status: - `NEW` — Payment initiation created - `PROCESSING` — Payment is being processed - `COMPLETED` — Payment completed successfully - `FAILED` — Payment failed - `CHARGED_BACK` — Payment was charged back */
	status?: string | null;
	/** External account ID associated with the payment. */
	accountId?: number | null;
	/** Transfer ID of the direct debit payment. Present only after the direct debit is initiated. */
	transferId?: number | null;
	/** Date and time when the payment initiation was created. */
	createdTime?: string | null;
};

/** Payment initiation for funding a batch group via payin session. */
export type WisePaymentInitiationPayinSession = {
	/** Payment initiation ID. */
	id?: number | null;
	/** Batch group ID. */
	batchGroupId?: string | null;
	/** Payment reference that will be passed to the network. Can be used for reconciliation. */
	reference?: string | null;
	/** The ID of the user who initiated this payment. */
	userId?: number | null;
	/** The ID of the profile this payment belongs to. */
	profileId?: number | null;
	/** Payment type. */
	type?: string | null;
	/** Payment initiation status: - `NEW` — Payment initiation created - `PROCESSING` — Payment is being processed - `COMPLETED` — Payment completed successfully - `FAILED` — Payment failed - `CHARGED_BACK` — Payment was charged back */
	status?: string | null;
	/** ID of the payin session used to fund the batch group. */
	payinSessionId?: string | null;
	/** Date and time when the payment initiation was created. */
	createdTime?: string | null;
};

export type WiseTrustedPreFundResponse = {
	/** Outcome of the funding attempt. */
	status?: WiseFundingStatus | null;
	/** Machine-readable error code. Present if `status = REJECTED`. */
	errorCode?: WiseFundingErrorCode | null;
	/** Free-form human-readable explanation of a `REJECTED` outcome. Suitable for logging and developer-facing tools; not localised and not safe to surface to end users. May be absent. */
	errorMessage?: string | null;
	/** Partner-supplied reference echoed back. */
	partnerReference?: string | null;
};

/** Address associated with a profile. */
export type WiseAddressAlternative = {
	/** ID of the address. */
	id?: number | null;
	/** First line of the address. */
	addressFirstLine?: string | null;
	/** City of the address. */
	city?: string | null;
	/** Two-letter ISO country code. */
	countryIso2Code?: string | null;
	/** Three-letter ISO country code. */
	countryIso3Code?: string | null;
	/** Postal code of the address. */
	postCode?: string | null;
	/** State code of the address (can be null for some countries). */
	stateCode?: string | null;
};

export type WiseBusinessProfile = {
	/** Type of profile. */
	type?: string | null;
	/** Unique identifier for the profile. */
	id?: number | null;
	/** Publicly accessible identifier for the profile. */
	publicId?: string | null;
	/** The ID of the user associated with this profile. */
	userId?: number | null;
	/** Main registered address of the business. */
	address?: WiseAddressAlternative | null;
	/** Primary email address for the business. */
	email?: string | null;
	/** Timestamp when the profile was created (ISO 8601 format). */
	createdAt?: string | null;
	/** Timestamp when the profile was last updated (ISO 8601 format). */
	updatedAt?: string | null;
	/** Current status of this profile. */
	currentState?: string | null;
	/** Contact information for the business. */
	contactDetails?: {
		/** Contact email address. */
		email?: string | null;
		/** Contact phone number. */
		phoneNumber?: string | null;
	} | null;
	/** Registered business name. */
	businessName?: string | null;
	/** Business registration number. */
	registrationNumber?: string | null;
	/** Deprecated. New integrations should use `industryCategories`. See [Migrating to industry categories](https://docs.wise.com/guides/product/kyc/migrate-business-profile-industry-categories). */
	descriptionOfBusiness?: string | null;
	/** Business website URL. */
	webpage?: string | null;
	/** Type of company. */
	companyType?: string | null;
	/** Role of the person managing the business profile. */
	companyRole?: string | null;
	/** Free-form description of the business activities. */
	businessFreeFormDescription?: string | null;
	/** Deprecated. New integrations should use `industryCategories`. See [Migrating to industry categories](https://docs.wise.com/guides/product/kyc/migrate-business-profile-industry-categories). Populated only when the profile was classified with the legacy fields, otherwise `null`. Create and update responses return the… */
	firstLevelCategory?: string | null;
	/** Deprecated. New integrations should use `industryCategories`. See [Migrating to industry categories](https://docs.wise.com/guides/product/kyc/migrate-business-profile-industry-categories). Populated only when the profile was classified with the legacy fields, otherwise `null`. Create and update responses return the… */
	secondLevelCategory?: string | null;
	/** One or more industry categories classifying the business. See [Business Categories](https://docs.wise.com/guides/product/kyc/business-categories) for the full list of valid values. Populated only when the profile was classified with `industryCategories`, otherwise `null`. Create and update responses return the… */
	industryCategories?: Array<string> | null;
	/** An array of operational addresses for the business. */
	operationalAddresses?: Array<WiseAddressAlternative> | null;
	/** Full legal name of the business. */
	fullName?: string | null;
};

export type WiseOriginatorTransfer = {
	/** Transfer ID */
	id?: number | null;
	/** Your user ID */
	user?: number | null;
	/** Recipient account ID */
	targetAccount?: number | null;
	/** Refund recipient account ID */
	sourceAccount?: number | null;
	/** Quote ID */
	quote?: string | null;
	/** Transfer's current status. See [Tracking transfers](https://docs.wise.com/guides/product/send-money/tracking/transfer-statuses) for all possible statuses. */
	status?: string | null;
	/** Deprecated, use `details.reference` instead. */
	reference?: string | null;
	/** Exchange rate value */
	rate?: number | null;
	/** Timestamp when transfer was created. */
	created?: string | null;
	/** Your business profile ID */
	business?: number | null;
	/** Deprecated */
	transferRequest?: number | null;
	details?: {
		/** Payment reference text */
		reference?: string | null;
	} | null;
	/** Data block to capture payment originator details. */
	originator?: {
		/** Payment originator legal type. */
		legalEntityType?: string | null;
		/** Unique customer ID in your system. This allows Wise to identify each originator for compliance purposes. All transfers sent by the same originator must use the same `originator.reference` value. */
		reference?: string | null;
		name?: {
			/** Payment originator first name */
			givenName?: string | null;
			/** Payment originator middle name(s) */
			middleNames?: Array<string> | null;
			/** Payment originator family name */
			familyName?: string | null;
			/** Payment originator patronymic name */
			patronymicName?: string | null;
			/** Payment originator full legal name */
			fullName?: string | null;
		} | null;
		/** Payment originator date of birth */
		dateOfBirth?: string | null;
		/** Payment originator business registry or incorporation number */
		businessRegistrationCode?: string | null;
		address?: {
			/** Payment originator address first line */
			firstLine?: string | null;
			/** Payment originator address city */
			city?: string | null;
			/** Payment originator address state code */
			stateCode?: string | null;
			/** Payment originator address country code (ISO 3166-1 alpha-2) */
			countryCode?: string | null;
			/** Payment originator address zip code */
			postCode?: string | null;
		} | null;
		/** Originator account number */
		accountDetails?: string | null;
	} | null;
	/** Indicates any pending issues that could stop the transfer from executing. */
	hasActiveIssues?: boolean | null;
	/** Source currency code */
	sourceCurrency?: string | null;
	/** Transfer amount in source currency */
	sourceValue?: number | null;
	/** Target currency code */
	targetCurrency?: string | null;
	/** Transfer amount in target currency */
	targetValue?: number | null;
	/** Unique identifier randomly generated per transfer request by the calling client. */
	originalTransferId?: string | null;
	/** ID of the Payin Session generated for the transfer, which can be used for certain payin methods when funding the transfer. */
	payinSessionId?: string | null;
	/** Type of transfer. - `standard`: A [standard transfer](https://docs.wise.com/guides/product/send-money/transfers/standard-api-transfers). - `third_party`: A [third party transfer](https://docs.wise.com/guides/product/send-money/transfers/correspondent-create-transfer), also called an originator transfer. - `charge`: A Charge, which moves… */
	type?: string | null;
};

export type WisePayment = {
	/** Payment ID */
	id?: number | null;
	/** The payment method used to pay for the transfer */
	method?: string | null;
	/** The qualifier that allows to apply different pricing policy within the same payment method. Often the value might be the payment method itself */
	pricingVariant?: string | null;
	/** Transfer source amount */
	amount?: number | null;
	/** Transfer source currency */
	currency?: string | null;
	/** Date of when payment was created */
	timeCreated?: string | null;
	/** Date of when payment was updated */
	timeUpdated?: string | null;
};

export type WisePersonalProfile = {
	/** Type of profile. */
	type?: string | null;
	/** Unique identifier for the profile. */
	id?: number | null;
	/** Publicly accessible identifier for the profile. */
	publicId?: string | null;
	/** The ID of the user associated with this profile. */
	userId?: number | null;
	/** Main registered address of the profile. */
	address?: WiseAddressAlternative | null;
	/** Primary email address for the profile. */
	email?: string | null;
	/** Timestamp when the profile was created (ISO 8601 format). */
	createdAt?: string | null;
	/** Timestamp when the profile was last updated (ISO 8601 format). */
	updatedAt?: string | null;
	/** Link to person avatar image. */
	avatar?: string | null;
	/** Current status of this profile. */
	currentState?: string | null;
	/** Contact information for the profile. */
	contactDetails?: {
		/** Contact email address. */
		email?: string | null;
		/** Contact phone number. */
		phoneNumber?: string | null;
	} | null;
	/** First name of the profile holder. */
	firstName?: string | null;
	/** Last name of the profile holder. */
	lastName?: string | null;
	/** Preferred name of the profile holder. */
	preferredName?: string | null;
	/** Date of birth of the profile holder. */
	dateOfBirth?: string | null;
	/** Phone number of the profile holder. */
	phoneNumber?: string | null;
	/** An array of secondary addresses associated with the profile. */
	secondaryAddresses?: Array<WiseAddressAlternative> | null;
	/** Full name of the profile holder. */
	fullName?: string | null;
};

/** A profile represents an identity that can send and receive money through Wise. There are two types: **Personal** (an individual) and **Business** (a company). The fields returned vary depending on the profile type. */
export type WiseProfile = WisePersonalProfile | WiseBusinessProfile;

export type WiseQuote = {
	/** ID of this quote (GUID format). */
	id?: string | null;
	/** Source (sending) currency code. */
	sourceCurrency?: string | null;
	/** Target (receive) currency code. */
	targetCurrency?: string | null;
	/** Amount in source currency to send. */
	sourceAmount?: number | null;
	/** Amount in target currency to be received by the recipient. */
	targetAmount?: number | null;
	/** Mechanism Wise uses to deliver the transfer. Provided for information purposes. */
	payOut?: string | null;
	/** Preferred pay-in method. */
	preferredPayIn?: string | null;
	/** Exchange rate value used for the conversion. */
	rate?: number | null;
	/** Quote created timestamp. */
	createdTime?: string | null;
	/** User ID that created the quote. */
	user?: number | null;
	/** Personal or business profile ID. */
	profile?: number | null;
	/** Whether the rate is fixed or floating. */
	rateType?: string | null;
	/** Date and time the locked rate expires. */
	rateExpirationTime?: string | null;
	/** Indicates whether guaranteed target amount is allowed. */
	guaranteedTargetAmountAllowed?: boolean | null;
	/** Indicates whether target amount is allowed. */
	targetAmountAllowed?: boolean | null;
	/** Indicates whether the target amount is guaranteed. */
	guaranteedTargetAmount?: boolean | null;
	/** Indicates whether the quote was created as source or target. */
	providedAmountType?: string | null;
	/** Allows partners to override pricing configurations on a transfer level. */
	pricingConfiguration?: {
		fee?: {
			/** Identifies the type of fee to be configured. Options include only `OVERRIDE`. */
			type?: string | null;
			/** The selected variable percentage, in decimal format, that should be used in the `pricingConfiguration`. */
			variable?: number | null;
			/** The selected fixed fee, in source currency, that should be used in the `pricingConfiguration`. */
			fixed?: number | null;
		} | null;
	} | null;
	/** List of the methods available to pay for the transfer. */
	paymentOptions?: Array<{
		/** Indicates whether this option is enabled or not for this quote. */
		disabled?: boolean | null;
		/** The estimated delivery time for this combination of `payIn` and `payOut` methods (assuming `payIn` is performed now). */
		estimatedDelivery?: string | null;
		/** A customer-friendly string for the estimated delivery date, which you can pass through to your front-end. */
		formattedEstimatedDelivery?: string | null;
		/** Array of objects for delivery delays you can display to your customers. */
		estimatedDeliveryDelays?: Array<{
			/** Reason for the delivery delay. */
			reason?: string | null;
		}> | null;
		/** Fee details for the quote. */
		fee?: {
			/** The fee to be paid _by the sender_ based on the current state of the quote. */
			transferwise?: number | null;
			/** The fee for this payment option, based on the product type of the payment option. */
			payIn?: number | null;
			/** Any discounts that have been applied to this quote. */
			discount?: number | null;
			/** Agreed-upon custom pricing, if applicable. */
			partner?: number | null;
			/** The total fees to be paid. Use this value when displaying fees in your app. */
			total?: number | null;
		} | null;
		/** Price details for the quote. */
		price?: {
			/** ID of the price structure. */
			priceSetId?: number | null;
			/** The total fees to be paid. Use this value when displaying fees in your app. */
			total?: {
				/** The type of the pricing element. */
				type?: string | null;
				/** Plain text describing the price structure. */
				label?: string | null;
				/** Value details for the `price.total` object. */
				value?: {
					/** Amount to be paid. */
					amount?: number | null;
					/** Currency of the amount to be paid. */
					currency?: string | null;
					/** Plain text version of the price. */
					label?: string | null;
				} | null;
				/** Provides more details about the price. */
				explanation?: Record<string, WiseJsonValue> | null;
			} | null;
			/** Details the different elements contained in the total price. */
			items?: Array<{
				/** ID of the item. */
				id?: string | null;
				/** The type of the price item (for example, `FEE` or `DISCOUNT`). */
				type?: string | null;
				/** Plain text describing the price element. */
				label?: string | null;
				/** Value details for the `price.items` object. */
				value?: {
					/** Amount associated with this price. Can be negative for discounts. */
					amount?: number | null;
					/** Currency of the price. */
					currency?: string | null;
					/** Plain text description of the price and currency. */
					label?: string | null;
				} | null;
				/** Additional deails for a price breakdown item. */
				explanation?: {
					/** Plain text details about the item. */
					plainText?: string | null;
					/** Formatted textual information about the item. */
					markdown?: string | null;
				} | null;
			}> | null;
			/** Deferred fee information from a `pricingConfiguration` override. */
			deferredFee?: {
				/** The amount of fees deferred by a `pricingConfiguration` override. */
				amount?: number | null;
				/** The currency of the deferred fee amount. */
				currency?: string | null;
			} | null;
			calculatedOn?: {
				/** The amount, unrounded, that fees were calculated on and built up from. */
				unroundedAmountToConvert?: {
					amount?: number | null;
					currency?: string | null;
				} | null;
			} | null;
		} | null;
		/** Source amount when using this payment option. */
		sourceAmount?: number | null;
		/** Target amount when using this payment option. */
		targetAmount?: number | null;
		/** Source currency for this payment option. */
		sourceCurrency?: string | null;
		/** Target currency for this payment option. */
		targetCurrency?: string | null;
		/** Type of pay in method for this payment option. */
		payIn?: string | null;
		/** Type of pay out method for this payment option. */
		payOut?: string | null;
		/** Array of the profile types allowed to use this payment option. */
		allowedProfileTypes?: Array<string> | null;
		/** Pay-in product type. */
		payInProduct?: string | null;
		/** Fee percentage for this payment option. */
		feePercentage?: number | null;
		/** Present only if a payment option is disabled. */
		disabledReason?: {
			/** Denotes the reason a payment method is unavailable. */
			code?: string | null;
			/** User-friendly message to display when a method is unavailable. */
			message?: string | null;
		} | null;
	}> | null;
	/** Current status of the quote. */
	status?: string | null;
	/** The date and time the quote expires. */
	expirationTime?: string | null;
	/** Messages to display to the user. May be empty (`[]`) if there are no messages. */
	notices?: Array<{
		/** The message to display. */
		text?: string | null;
		/** URL that provides more details about the message. May be `null` if there's no URL. */
		link?: string | null;
		/** The type of message. If it is `BLOCKED`, don't allow the quote to be used to create the transfer. */
		type?: string | null;
	}> | null;
};

export type WiseTransfer = {
	/** Transfer ID */
	id?: number | null;
	/** Your user ID */
	user?: number | null;
	/** Recipient account ID */
	targetAccount?: number | null;
	/** Refund recipient account ID */
	sourceAccount?: number | null;
	/** V1 quote ID */
	quote?: number | null;
	/** V2 quote ID */
	quoteUuid?: string | null;
	/** Transfer current status. See [Transfer statuses](https://docs.wise.com/guides/product/send-money/tracking/transfer-statuses) for all possible statuses. */
	status?: string | null;
	/** Deprecated, use `details.reference` instead */
	reference?: string | null;
	/** Exchange rate value */
	rate?: number | null;
	/** Timestamp when transfer was created */
	created?: string | null;
	/** Your business profile ID */
	business?: number | null;
	/** Deprecated */
	transferRequest?: number | null;
	details?: {
		/** Payment reference text */
		reference?: string | null;
	} | null;
	/** Are there any pending issues which stop executing the transfer? */
	hasActiveIssues?: boolean | null;
	/** Source currency code */
	sourceCurrency?: string | null;
	/** Transfer amount in source currency */
	sourceValue?: number | null;
	/** Target currency code */
	targetCurrency?: string | null;
	/** Transfer amount in target currency */
	targetValue?: number | null;
	/** Unique identifier randomly generated per transfer request by the calling client */
	customerTransactionId?: string | null;
	/** ID of the Payin Session generated for the transfer, which can be used for certain payin methods when funding the transfer */
	payinSessionId?: string | null;
	/** Type of transfer. - `standard`: A [standard transfer](https://docs.wise.com/guides/product/send-money/transfers/standard-api-transfers). - `third_party`: A [third party transfer](https://docs.wise.com/guides/product/send-money/transfers/correspondent-create-transfer), also called an originator transfer. - `charge`: A Charge, which moves… */
	type?: string | null;
};

export type WiseTransferRequirement = {
	/** Resource type */
	type?: string | null;
	fields?: Array<{
		/** Field description */
		name?: string | null;
		group?: Array<{
			/** Name of the field to include in the JSON */
			key?: string | null;
			/** Field description */
			name?: string | null;
			/** Display type of field (e.g. text, select) */
			type?: string | null;
			/** Whether to call POST transfer-requirements again once the field value is set to discover required lower level fields */
			refreshRequirementsOnChange?: boolean | null;
			/** Indicates if the field is mandatory */
			required?: boolean | null;
			/** Display format pattern */
			displayFormat?: string | null;
			/** Example value */
			example?: string | null;
			/** Minimum valid length of field value */
			minLength?: number | null;
			/** Maximum valid length of field value */
			maxLength?: number | null;
			/** Regexp validation pattern */
			validationRegexp?: string | null;
			/** Deprecated. This validation will instead be performed when submitting the request */
			validationAsync?: string | null;
			/** List of allowed values */
			valuesAllowed?: Array<{
				/** Value key */
				key?: string | null;
				/** Value name */
				name?: string | null;
			}> | null;
		}> | null;
	}> | null;
};

/** Represents a Wise user account. */
export type WiseUser = {
	/** User ID. */
	id?: number | null;
	/** User's full name. */
	name?: string | null;
	/** User's email. */
	email?: string | null;
	/** If user is active or not. */
	active?: boolean | null;
	/** User details. */
	details?: {
		/** User's first name. */
		firstName?: string | null;
		/** User's last name. */
		lastName?: string | null;
		/** Phone number. */
		phoneNumber?: string | null;
		/** Date of birth (YYYY-MM-DD). */
		dateOfBirth?: string | null;
		/** Person's occupation. */
		occupation?: string | null;
		/** Link to person avatar image. */
		avatar?: string | null;
		/** Address object ID to use in addresses endpoints. */
		primaryAddress?: number | null;
		/** User's address. */
		address?: {
			/** Address country code in 2 digits. "US" for example. */
			countryCode?: string | null;
			/** Address first line. */
			firstLine?: string | null;
			/** Address post code. */
			postCode?: string | null;
			/** Address city name. */
			city?: string | null;
			/** Address state code. Required if country is US, CA, AU, or BR. */
			state?: string | null;
			/** User occupation. Required for US, CA, JP. */
			occupation?: string | null;
		} | null;
	} | null;
};

export type WiseOperationInputs = {
	'activities.list': {
		/** The unique identifier of the profile. */
		profileId: number;
		/** Filter activity by resource type. */
		monetaryResourceType?: WiseActivityResourceTypeInput;
		/** Filter by activity status. */
		status?: WiseActivityStatusInput;
		/** Filter activity list after a certain timestamp. Use ISO 8601 format. */
		since?: string;
		/** Filter activity list until a certain timestamp. Use ISO 8601 format. */
		until?: string;
		/** Pagination cursor returned from a previous response. Use the `cursor` value from the response to fetch the next page of activities. */
		nextCursor?: string;
		/** Desired size of query. Min 1, max 100, and default value is 10 if not specified. */
		size?: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'addresses.get': {
		/** The unique identifier of the address. */
		addressId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'addresses.getRequirements': {
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'addresses.list': {
		/** The profile ID to list addresses for. */
		profile?: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'addresses.upsert': {
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** User profile ID. */
		profile: number;
		/** Address details. */
		details: {
			/** Country code (ISO 3166-1 alpha-2). */
			country: string;
			/** Address line: street, house, apartment. */
			firstLine: string;
			/** Postal / zip code (max 30 characters). */
			postCode: string;
			/** City name. */
			city: string;
			/** State code. Required if country is US, CA, BR, or AU. */
			state?: string;
			/** User occupations. Required for CA, IN, JP, ID, IL, MX, and within the US for state NM. */
			occupations?: Array<{
				/** User occupation - any value permitted. */
				code?: string;
				/** Occupation type - always `FREE_FORM`. */
				format?: 'FREE_FORM';
			}>;
		};
	};
	'addresses.validateRequirements': {
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** User profile ID. */
		profile?: number;
		/** Address details to provide context for requirements lookup. Additional fields beyond those listed are accepted. */
		details: {
			/** Country code (ISO 3166-2 Country Code). */
			country: string;
			/** State code. Provide to discover state-dependent fields. */
			state?: string;
		};
	};
	'balances.addExcessMoneyAccount': {
		/** The profile ID. */
		profileId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** ID of the recipient for excess money transfers. */
		recipientId: number;
	};
	'balances.closeHoldLimitBreach': {
		/** The profile ID. */
		profileId: number;
		/** The hold limit breach ID. */
		holdLimitBreachId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** ID of the recipient to receive the refund of the excess funds. */
		targetRecipientId: number;
		/** Must be `CLOSED`. This is the only supported value. */
		state: string;
	};
	'balances.create': {
		/** The profile ID. */
		profileId: number;
		/** Unique identifier assigned by you. Used for idempotency check purposes. Should your call fail for technical reasons then you can use the same value again for making a retry call. */
		idempotencyKey?: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** Currency code (ISO 4217 Alphabetic Code). */
		currency: string;
		type: WiseBalanceTypeInput;
		/** Name of the balance. Required for SAVINGS type balances. */
		name?: string;
	};
	'balances.delete': {
		/** The profile ID. */
		profileId: number;
		/** The balance ID. */
		balanceId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'balances.get': {
		/** The profile ID. */
		profileId: number;
		/** The balance ID. */
		balanceId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'balances.getDepositLimits': {
		/** The profile ID. */
		profileId: number;
		/** Currency code (ISO 4217 Alphabetic Code). The deposit limit will be returned in this currency. */
		currency: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'balances.getStatement': {
		/** The profile ID. */
		profileId: number;
		/** The balance ID to get the statement for. */
		balanceId: number;
		/** Currency of the balance statement requested (ISO 4217 Alphabetic Code). */
		currency: string;
		/** Statement start time in UTC. */
		intervalStart: string;
		/** Statement end time in UTC. */
		intervalEnd: string;
		/** Statement type: - `COMPACT` - Single statement line per transaction - `FLAT` - Accounting statements where transaction fees are on a separate line */
		type?: 'COMPACT' | 'FLAT';
		/** Language for the statement. Supports 2 character language codes. */
		statementLocale?: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'balances.getTotalFunds': {
		/** The profile ID. */
		profileId: number;
		/** Currency code (ISO 4217 Alphabetic Code). All values will be converted to this currency. */
		currency: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'balances.list': {
		/** The profile ID. */
		profileId: number;
		/** Comma-separated list of balance types to return. Acceptable values are `STANDARD` and `SAVINGS`. */
		types: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'balances.listHoldLimitBreaches': {
		/** The profile ID. */
		profileId: number;
		/** Filter by breach state. One of `OPEN`, `CLOSED` */
		state?: string;
		/** Filter by closing reason. One of `AUTOMATICALLY_RESOLVED`, `MANUALLY_RESOLVED` */
		closingReason?: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'balances.move': {
		/** The profile ID. */
		profileId: number;
		/** Unique identifier assigned by you. Used for idempotency check purposes. Should your call fail for technical reasons then you can use the same value again for making a retry call. */
		idempotencyKey?: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** Quote ID. Required for cross-currency movements. Quote must be created with `payOut: BALANCE`. */
		quoteId?: string;
		/** Source balance ID. Required when moving between balances (with targetBalanceId). */
		sourceBalanceId?: number;
		/** Target balance ID. Required when moving between balances (with sourceBalanceId). */
		targetBalanceId?: number;
		/** Amount to move. Required for same-currency movements. Either `amount` or `quoteId` must be provided. */
		amount?: {
			/** Amount value. */
			value?: number;
			/** Currency code (ISO 4217 Alphabetic Code). */
			currency?: string;
		};
	};
	'bankAccountDetails.createOrder': {
		/** The ID of the profile to create the bank account details order for. */
		profileId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** Balance currency (ISO 4217 Alphabetic Code) for the requested bank account details. */
		currency: string;
	};
	'bankAccountDetails.listOrders': {
		/** The ID of the profile to list bank account detail orders for. */
		profileId: number;
		/** Currency code (ISO 4217 Alphabetic Code). */
		currency: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'batchGroups.create': {
		/** The ID of the profile to create the batch group for. */
		profileId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** Source currency code (ISO 4217 Alphabetic Code). This currency is expected to be used for funding the batch group. */
		sourceCurrency: string;
		/** Descriptive name for display purposes. Recommended to use a name that uniquely represents this batch. Maximum length of 100 characters. */
		name: string;
	};
	'batchGroups.createTransfer': {
		/** The ID of the profile that the batch group is associated with. */
		profileId: number;
		/** The batch group ID. */
		batchGroupId: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** Recipient account ID. */
		targetAccount: number;
		/** Refund recipient account ID. */
		sourceAccount?: number;
		/** Quote ID. */
		quoteUuid: string;
		/** Unique identifier you generate for this transfer attempt. */
		customerTransactionId: string;
		details?: {
			/** Recipient-facing reference (payment narrative). */
			reference?: string;
			/** Transfer purpose code. */
			transferPurpose?: string;
			/** Sub-purpose code for the transfer. */
			transferPurposeSubTransferPurpose?: string;
			/** Source of funds code. */
			sourceOfFunds?: string;
		};
	};
	'batchGroups.fund': {
		/** The ID of the profile that the batch group is associated with. */
		profileId: number;
		/** The batch group ID. */
		batchGroupId: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** The method of payment to use. */
		type: 'BALANCE';
	};
	'batchGroups.get': {
		/** The ID of the profile that the batch group is associated with. */
		profileId: number;
		/** The batch group ID. */
		batchGroupId: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'batchGroups.getPaymentInitiation': {
		/** The ID of the profile that the batch group is associated with. */
		profileId: number;
		/** The batch group ID. */
		batchGroupId: string;
		/** The payment initiation ID. */
		paymentInitiationId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'batchGroups.update': {
		/** The ID of the profile that the batch group is associated with. */
		profileId: number;
		/** The batch group ID. */
		batchGroupId: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** Status to update to: - `COMPLETED` — Close the group and allow funding - `CANCELLED` — Cancel the group and all transfers */
		status: 'COMPLETED' | 'CANCELLED';
		/** The expected batch group version for concurrency control. Must match the server's current version. */
		version: number;
	};
	'currencies.list': {
		/** Locale code for localizing currency names (e.g. `de`, `fr`, `ja`). Defaults to `en` (British English) if omitted or unsupported. See [Language Support](https://docs.wise.com/guides/developer/language-support) for the full list of supported languages. */
		language?: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'profiles.createPersonal': {
		/** Unique idempotency key for the request. */
		idempotencyKey?: string;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** First name (including middle names). */
		firstName: string;
		/** Last name. */
		lastName: string;
		/** Preferred first name, if different to the legal first name. */
		preferredName?: string;
		/** First name in Katakana. Required for from-JPY personal transfers. */
		firstNameInKana?: string | null;
		/** Last name in Katakana. Required for from-JPY personal transfers. */
		lastNameInKana?: string | null;
		address: {
			/** First line of address. */
			addressFirstLine: string;
			/** City. */
			city: string;
			/** 3 letter country code (lower case). */
			countryIso3Code: string;
			/** Postal code. */
			postCode?: string;
			/** State code. Required for US, CA, BR and AU addresses. */
			stateCode?: string;
		};
		/** 3 letter country code (lower case). */
		nationality?: string;
		/** Date of birth. */
		dateOfBirth: string;
		/** An external reference identifier mapping the customer of this profile to your system. */
		externalCustomerId?: string;
		contactDetails: {
			/** Contact email address. Please speak with your integration account manager for details on how customer communication is handled for your integration. */
			email: string;
			/** Contact phone number in international phone number format, example "+1408XXXXXXX". */
			phoneNumber: string;
		};
		occupations?: Array<{
			/** Occupation field code - this field accepts any job or occupation that the customer does, as the only occupation format currently accepted is `"FREE_FORM"`. */
			code?: string;
			/** Occupation field format. As of now, it only accepts the value `"FREE_FORM"`. */
			format?: string;
		}>;
	};
	'profiles.get': {
		/** Profile ID. */
		profileId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'profiles.list': {
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'profiles.updateBusiness': {
		/** Business profile ID. */
		profileId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** Business profile ID. This must match the business profile ID supplied in the URL. */
		id?: number;
		/** Business name. */
		businessName?: string;
		/** Business name in Katakana (only for Japanese businesses). */
		businessNameInKatakana?: string | null;
		/** Business free form description. */
		businessFreeFormDescription?: string;
		/** Business registration number. */
		registrationNumber?: string;
		/** Australian Company Number (only for Australian businesses). */
		acn?: string | null;
		/** Australian Business Number (only for Australian businesses). */
		abn?: string | null;
		/** Australian Registered Body Number (only for Australian businesses). */
		arbn?: string | null;
		/** Company legal form. */
		companyType?:
			| 'LIMITED'
			| 'PARTNERSHIP'
			| 'SOLE_TRADER'
			| 'LIMITED_BY_GUARANTEE'
			| 'LIMITED_LIABILITY_COMPANY'
			| 'FOR_PROFIT_CORPORATION'
			| 'NON_PROFIT_CORPORATION'
			| 'LIMITED_PARTNERSHIP'
			| 'LIMITED_LIABILITY_PARTNERSHIP'
			| 'GENERAL_PARTNERSHIP'
			| 'SOLE_PROPRIETORSHIP'
			| 'PRIVATE_LIMITED_COMPANY'
			| 'PUBLIC_LIMITED_COMPANY'
			| 'TRUST'
			| 'OTHER';
		address?: {
			/** First line of address. */
			addressFirstLine?: string;
			/** City. */
			city?: string;
			/** 2 letter country code. */
			countryIso2Code?: string;
			/** 3 letter country code. Must be lowercase. */
			countryIso3Code?: string;
			/** Postal code. */
			postCode?: string;
			/** State code. */
			stateCode?: string;
		};
		/** Role of person. */
		companyRole?: 'OWNER' | 'DIRECTOR' | 'OTHER';
		/** Optional contact details for the business, separate from the representative's contact details. */
		contactDetails?: {
			/** Contact email address for the business. */
			email: string;
			/** Contact phone number for the business. */
			phoneNumber: string;
		};
		/** An external reference identifier mapping the customer of this profile to your system. */
		externalCustomerId?: string;
		/** One or more industry categories classifying the business. See [Business Categories](https://docs.wise.com/guides/product/kyc/business-categories) for the full list of valid values. */
		industryCategories?: Array<string>;
		/** Legacy primary [business category](https://docs.wise.com/guides/product/kyc/business-categories). Use `industryCategories` instead. Cannot be combined with `industryCategories`. */
		firstLevelCategory?: string;
		/** Legacy secondary [business category](https://docs.wise.com/guides/product/kyc/business-categories). Use `industryCategories` instead. Cannot be combined with `industryCategories`. */
		secondLevelCategory?: string;
		/** List of operational addresses. */
		operationalAddresses?: Array<{
			addressFirstLine?: string;
			city?: string;
			countryIso2Code?: string;
			countryIso3Code?: string;
			postCode?: string;
			stateCode?: string;
		}>;
		/** Business webpage. Required if `companyType` is `OTHER`. If this is not provided for an `OTHER` companyType, the profile should not be allowed to create a transfer. For the rest of the companyTypes, it is highly recommended to always provide the business' website, to avoid payment issues such as… */
		webpage?: string;
	};
	'profiles.updatePersonal': {
		/** Personal profile ID. */
		profileId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** First name (including middle names). */
		firstName?: string;
		/** Last name. */
		lastName?: string;
		/** Preferred first name, if different to the legal first name. */
		preferredName?: string;
		/** First name in Katakana. Required for from-JPY personal transfers. */
		firstNameInKana?: string | null;
		/** Last name in Katakana. Required for from-JPY personal transfers. */
		lastNameInKana?: string | null;
		address?: {
			/** First line of address. */
			addressFirstLine?: string;
			/** City. */
			city?: string;
			/** 3 letter country code (ISO3, lower case). */
			countryIso3Code?: string;
			/** Postal code or ZIP code. */
			postCode?: string;
			/** State code. Required for US, CA, BR and AU addresses. */
			stateCode?: string;
		};
		/** 3 letter country code (ISO3, lower case). */
		nationality?: string;
		/** Date of birth. */
		dateOfBirth?: string;
		contactDetails?: {
			/** Contact email address. Please speak with your integration account manager for details on how customer communication is handled for your integration. */
			email?: string;
			/** Contact phone number in international phone number format, example "+1408XXXXXXX". */
			phoneNumber?: string;
		};
		/** An external reference identifier mapping the customer of this profile to your system. */
		externalCustomerId?: string;
		occupations?: Array<{
			/** Occupation field code - this field accepts any job or occupation that the customer does, as the only occupation format currently accepted is `"FREE_FORM"`. */
			code?: string;
			/** Occupation field format. As of now, it only accepts the value `"FREE_FORM"`. */
			format?: string;
		}>;
	};
	'quotes.compare': {
		/** ISO 4217 source currency code */
		sourceCurrency: string;
		/** ISO 4217 target currency code */
		targetCurrency: string;
		/** Amount to send in source currency. Must provide either `sendAmount` or `recipientGetsAmount`. */
		sendAmount?: number;
		/** Amount to be received in target currency. Must provide either `sendAmount` or `recipientGetsAmount`. */
		recipientGetsAmount?: number;
		/** Current mid-market rate between the source and target currency */
		midMarketRate?: number;
		/** Wise's fee, if the Wise quote is known */
		wiseFee?: number;
		/** Wise's estimated delivery timestamp, if the Wise quote is known */
		wiseEstimatedDelivery?: string;
		/** Timestamp when the Wise quote was created */
		wiseQuoteCreatedTime?: string;
		/** Change the pay-in method of the Wise quote only (all other quotes will remain as bank transfer) */
		payInMethod?: string;
		/** Filter by source country (ISO 3166-1 Alpha-2 code) */
		sourceCountry?: string;
		/** Filter by target country (ISO 3166-1 Alpha-2 code) */
		targetCountry?: string;
		/** Filter by provider country (ISO 3166-1 Alpha-2 code) */
		providerCountry?: string;
		/** Filter by most popular competitors */
		filter?: 'POPULAR';
		/** Number of popular competitors to return if `filter` is set to `POPULAR` - default value is 4 */
		numberOfProviders?: number;
		/** Filter by provider type */
		providerTypes?: Array<'bank' | 'moneytransferprovider' | 'travelMoney'>;
		/** Filter by specific provider aliases */
		providers?: string;
		/** Exclude Wise's partner banks - default true */
		excludePartners?: boolean;
		/** Overrides filters to ensure Wise data is returned, even if exclusionary filters are applied */
		includeWise?: boolean;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'quotes.create': {
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** Source (sending) currency code. */
		sourceCurrency: string;
		/** Target (receiving) currency code. */
		targetCurrency: string;
		/** Amount in source currency. Either `sourceAmount` or `targetAmount` is required, never both. */
		sourceAmount?: number | null;
		/** Amount in target currency. */
		targetAmount?: number | null;
		/** Required when configured for your client ID. Includes a `pricingConfiguration` to be used for pricing calculations with the quote. */
		pricingConfiguration?: {
			fee?: {
				/** Identifies the type of fee to be configured. Options include only `OVERRIDE`." */
				type?: string;
				/** The selected variable percentage, in decimal format, that should be used in the `pricingConfiguration`. */
				variable?: number;
				/** The selected fixed fee that should be used in the `pricingConfiguration`. Always considered in source currency. */
				fixed?: number;
			};
		};
	};
	'quotes.createForProfile': {
		/** Personal or business profile ID. */
		profileId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** Source (sending) currency code. */
		sourceCurrency: string;
		/** Target (receiving) currency code. */
		targetCurrency: string;
		/** Amount in source currency. Either `sourceAmount` or `targetAmount` is required, never both. */
		sourceAmount?: number | null;
		/** Amount in target currency. */
		targetAmount?: number | null;
		/** _Optional_. This is the ID of transfer recipient, found in the create recipient response. If provided, can be used as an alternative to [updating the quote](https://docs.wise.com/api-reference/quote/quoteupdate). */
		targetAccount?: number;
		/** _Optional_. Preferred payout method.

	Default value is `BANK_TRANSFER`.

	Examples of other accepted values include `BALANCE`, `SWIFT`, `SWIFT_OUR`, `ALIPAY`, and `INTERAC`.
	 */
		payOut?: string | null;
		/** _Optional_. Preferred payin method. Use `BANK_TRANSFER` to return this method at the top of the response's results. */
		preferredPayIn?: string | null;
		/** Used to pass additional metadata about the intended transfer. */
		creationContext?: {
			/** _Optional_. Used to pass flow type for the creation flow on the quote. It should always be `MASS_PAY` for batch transfers funded via payin sessions. */
			flow?: string;
		};
		/** _Optional_. Used to pass additional metadata about the intended transfer. */
		paymentMetadata?: {
			/** _Optional_. Used to pass transfer nature for calculating proper tax amounts (IOF) for transfers to and from BRL. Accepted values are shown dynamically in transfer requirements. */
			transferNature?: string;
		};
		/** Required when configured for your client ID. Includes a `pricingConfiguration` to be used for pricing calculations with the quote. */
		pricingConfiguration?: {
			fee?: {
				/** Identifies the type of fee to be configured. Options include only `OVERRIDE`. */
				type?: string;
				/** The selected variable percentage, in decimal format, that should be used in the `pricingConfiguration`. */
				variable?: number;
				/** The selected fixed fee that should be used in the `pricingConfiguration`. Always considered in source currency. */
				fixed?: number;
			};
		};
	};
	'rates.list': {
		/** Source (send) currency code. */
		source?: string;
		/** Target (receive) currency code. */
		target?: string;
		/** Timestamp to get historic exchange rate. <br>Supports only Timestamp (combined date and time). Timezone offset is supported but optional. <br>Supported examples: `2019-03-13T14:53:01` or `2019-03-13T14:53:01+0100`. */
		time?: string;
		/** Period start date/time to get exchange rate history. <br>Supports Timestamp (combined date and time) or Date (date only). <br>Supported examples: `2019-03-13T14:53:01` or `2019-03-13`. */
		from?: string;
		/** Period end date/time to get exchange rate history. <br>Supports Timestamp (combined date and time) or Date (date only). <br>Timezone offset is supported but optional. <br>Supported examples: `2019-03-13T14:53:01+0100` or `2019-03-13+0100`. */
		to?: string;
		/** Interval for history grouping. */
		group?: 'day' | 'hour' | 'minute';
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'transfers.cancel': {
		/** The transfer ID */
		transferId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'transfers.create': {
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** Refund recipient account ID */
		sourceAccount?: number;
		/** Recipient account ID. You can create multiple transfers to same recipient account */
		targetAccount: number;
		/** V2 quote ID. You can only create one transfer per one quote. You cannot use same quote ID to create multiple transfers */
		quoteUuid: string;
		/** Required to perform idempotency check to avoid duplicate transfers in case of network failures or timeouts */
		customerTransactionId: string;
		details?: {
			/** Recipient will see this reference text in their bank statement. Maximum allowed characters depends on the currency route. See [Business Payments Tips](https://wise.com/help/articles/2932870/tips-for-paying-invoices) for a full list */
			reference?: string;
			/** Conditionally required. For example when target currency is THB. See [Transfer Requirements](https://docs.wise.com/api-reference/transfer/transferrequirementsvalidate) for conditions */
			transferPurpose?: string;
			/** Conditionally required. For example when target currency is CNY. See [Transfer Requirements](https://docs.wise.com/api-reference/transfer/transferrequirementsvalidate) for conditions */
			transferPurposeSubTransferPurpose?: string;
			/** Conditionally required. For example when target currency is INR. See [Transfer Requirements](https://docs.wise.com/api-reference/transfer/transferrequirementsvalidate) for conditions */
			transferPurposeInvoiceNumber?: string;
			/** Conditionally required. For example when target currency is USD and transfer amount exceeds 80k. See [Transfer Requirements](https://docs.wise.com/api-reference/transfer/transferrequirementsvalidate) for conditions */
			sourceOfFunds?: string;
		};
	};
	'transfers.fund': {
		/** Profile Id */
		profileId: number;
		/** Transfer Id */
		transferId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** ID of the balance to debit. */
		balanceId?: number;
		type: string;
		/** The transaction/payment identifier in your system. Required for the Cross Currency Bulk Settlement model. */
		partnerReference?: string;
		/** Internal status field. */
		status?: string;
	};
	'transfers.get': {
		/** The transfer ID */
		transferId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'transfers.getNoObjectionCertificate': {
		/** The transfer ID */
		transferId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'transfers.getPayoutInfo': {
		/** The transfer ID */
		transferId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'transfers.getReceipt': {
		/** The transfer ID */
		transferId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'transfers.getUsReceipt': {
		/** The transfer ID */
		transferId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'transfers.list': {
		/** User profile ID. If parameter is omitted, defaults to user's personal profile */
		profile?: number;
		/** Comma separated list of one or more status codes to filter transfers. See [Transfer statuses](https://docs.wise.com/guides/product/send-money/tracking/transfer-statuses) for complete list of statuses. */
		status?: string;
		/** Source currency code */
		sourceCurrency?: string;
		/** Target currency code */
		targetCurrency?: string;
		/** Starting date to filter transfers, inclusive of the provided date */
		createdDateStart?: string;
		/** Ending date to filter transfers, inclusive of the provided date */
		createdDateEnd?: string;
		/** Maximum number of records to be returned in response */
		limit?: number;
		/** Starting record number */
		offset?: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'transfers.listPayments': {
		/** The transfer ID */
		transferId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'transfers.validateRequirements': {
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
		/** Recipient account ID */
		targetAccount: number;
		/** V2 quote ID */
		quoteUuid: string;
		/** Unique identifier for the transfer request */
		customerTransactionId?: string;
		/** Type of sender. Required from March 2026 for Correspondent Send integrations */
		originatorLegalEntityType?: 'PRIVATE' | 'BUSINESS';
		details?: {
			reference?: string;
			sourceOfFunds?: string;
			sourceOfFundsOther?: string;
			transferPurpose?: string;
			transferPurposeSubTransferPurpose?: string;
			transferPurposeInvoiceNumber?: string;
			transferNature?: string;
		};
	};
	'users.get': {
		/** The user ID. */
		userId: number;
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
	'users.getCurrent': {
		/** Optional UUID for correlating requests across systems. If provided, Wise echoes it back in the response. Maximum 36 characters. [Learn more](https://docs.wise.com/guides/developer/headers/correlation-id). */
		correlationId?: string;
	};
};

export type WiseOperationOutputs = {
	'activities.list': {
		/** Pagination cursor. Pass this value as the `nextCursor` query parameter to fetch the next page of results. Returns `null` when there are no more pages. */
		cursor?: string | null;
		/** Array of activity objects. */
		activities?: Array<WiseActivity> | null;
	};
	'addresses.get': WiseAddress;
	'addresses.getRequirements': WiseAddressRequirementsResponse;
	'addresses.list': Array<WiseAddress>;
	'addresses.upsert': WiseAddress;
	'addresses.validateRequirements': WiseAddressRequirementsResponse;
	'balances.addExcessMoneyAccount': {
		/** ID of the profile. */
		userProfileId?: number | null;
		/** ID of the recipient for excess money transfers. */
		recipientId?: number | null;
	};
	'balances.closeHoldLimitBreach': {
		/** Wise accepted the call; it answered with no body. */
		success: true;
	};
	'balances.create': WiseBalance;
	'balances.delete': {
		/** Wise accepted the call; it answered with no body. */
		success: true;
	};
	'balances.get': WiseBalance;
	'balances.getDepositLimits': {
		/** True if there is a regulatory hold limit for the profile's country. */
		hasLimit?: boolean | null;
		/** Amount of money that can be added to the account. */
		depositLimit?: {
			/** Deposit limit amount. */
			amount?: number | null;
			/** Currency code (ISO 4217 Alphabetic Code). */
			currency?: string | null;
		} | null;
	};
	'balances.getStatement': {
		/** Account holder information. */
		accountHolder?: {
			/** Account holder type. */
			type?: string | null;
			/** Account holder address. */
			address?: {
				/** Street address. */
				addressFirstLine?: string | null;
				/** City. */
				city?: string | null;
				/** Postal/ZIP code. */
				postCode?: string | null;
				/** State code. */
				stateCode?: string | null;
				/** Country name. */
				countryName?: string | null;
			} | null;
			/** Account holder first name. */
			firstName?: string | null;
			/** Account holder last name. */
			lastName?: string | null;
		} | null;
		/** Account issuer information. */
		issuer?: {
			/** Issuer name. */
			name?: string | null;
			/** Street address. */
			firstLine?: string | null;
			/** City. */
			city?: string | null;
			/** Postal/ZIP code. */
			postCode?: string | null;
			/** State code. */
			stateCode?: string | null;
			/** Country. */
			country?: string | null;
		} | null;
		/** Local bank details for the account. */
		bankDetails?: Record<string, WiseJsonValue> | null;
		/** List of transactions in the statement period. */
		transactions?: Array<{
			/** Transaction direction. */
			type?: string | null;
			/** Date when transaction was created. */
			date?: string | null;
			/** Transaction amount. */
			amount?: {
				/** Amount value (negative for debits). */
				value?: number | null;
				/** Currency code. */
				currency?: string | null;
			} | null;
			/** Transaction fees. */
			totalFees?: {
				/** Fee amount. */
				value?: number | null;
				/** Currency code. */
				currency?: string | null;
			} | null;
			/** Transaction details. */
			details?: {
				/** Transaction type. */
				type?: string | null;
				/** Human readable explanation about the transaction. */
				description?: string | null;
				/** Amount in original currency (for card transactions abroad). */
				amount?: {
					value?: number | null;
					currency?: string | null;
				} | null;
				/** Deposit sender name. */
				senderName?: string | null;
				/** Deposit sender bank account details. */
				senderAccount?: string | null;
				/** Deposit payment reference text. */
				paymentReference?: string | null;
				/** Card transaction category. */
				category?: string | null;
				/** Card transaction merchant details. */
				merchant?: {
					/** Merchant name. */
					name?: string | null;
					/** Merchant address street. */
					firstLine?: string | null;
					/** Merchant address postal code. */
					postCode?: string | null;
					/** Merchant address city. */
					city?: string | null;
					/** Merchant address state. */
					state?: string | null;
					/** Merchant address country. */
					country?: string | null;
					/** Merchant category. */
					category?: string | null;
				} | null;
				/** Source amount for conversions. */
				sourceAmount?: {
					value?: number | null;
					currency?: string | null;
				} | null;
				/** Target amount for conversions. */
				targetAmount?: {
					value?: number | null;
					currency?: string | null;
				} | null;
				/** Conversion fee. */
				fee?: {
					value?: number | null;
					currency?: string | null;
				} | null;
				/** Conversion exchange rate. */
				rate?: number | null;
			} | null;
			/** Exchange details for card transactions abroad. */
			exchangeDetails?: {
				forAmount?: {
					value?: number | null;
					currency?: string | null;
				} | null;
				/** Exchange rate applied. */
				rate?: number | null;
			} | null;
			/** Running balance after the transaction. */
			runningBalance?: {
				value?: number | null;
				currency?: string | null;
			} | null;
			/** Wise assigned unique transaction reference number. Can be used to map refunds to the original transfer. */
			referenceNumber?: string | null;
		}> | null;
		/** Closing balance for the specified time period. */
		endOfStatementBalance?: {
			/** Balance value. */
			value?: number | null;
			/** Currency code. */
			currency?: string | null;
		} | null;
		/** Query parameters used for the request. */
		query?: {
			/** Statement start time. */
			intervalStart?: string | null;
			/** Statement end time. */
			intervalEnd?: string | null;
			/** Currency code. */
			currency?: string | null;
			/** Balance account ID. */
			accountId?: number | null;
		} | null;
	};
	'balances.getTotalFunds': {
		/** Total worth of the account, including cash ledger balance and valuation of any asset portfolio if invested. */
		totalWorth?: {
			/** Amount value. */
			value?: number | null;
			/** Currency code (ISO 4217 Alphabetic Code). */
			currency?: string | null;
		} | null;
		/** Total available balance, which is the sum of cash ledger balance and any approved overdraft limit. */
		totalAvailable?: {
			/** Amount value. */
			value?: number | null;
			/** Currency code (ISO 4217 Alphabetic Code). */
			currency?: string | null;
		} | null;
		/** Total cash balance across all balances, including group balances but excluding asset portfolios. */
		totalCash?: {
			/** Amount value. */
			value?: number | null;
			/** Currency code (ISO 4217 Alphabetic Code). */
			currency?: string | null;
		} | null;
		/** Overdraft details for the account. */
		overdraft?: {
			/** Maximum overdraft available through an overdraft program. Zero if no approved overdraft. */
			limit?: {
				/** Amount value. */
				value?: number | null;
				/** Currency code (ISO 4217 Alphabetic Code). */
				currency?: string | null;
			} | null;
			/** Portion of the approved overdraft limit currently being utilized. */
			used?: {
				/** Amount value. */
				value?: number | null;
				/** Currency code (ISO 4217 Alphabetic Code). */
				currency?: string | null;
			} | null;
			/** Amount of overdraft currently available (limit minus used). */
			available?: {
				/** Amount value. */
				value?: number | null;
				/** Currency code (ISO 4217 Alphabetic Code). */
				currency?: string | null;
			} | null;
			/** Available overdraft amounts converted to each currency the customer has a balance in. */
			availableByCurrency?: Array<{
				/** Amount value. */
				value?: number | null;
				/** Currency code (ISO 4217 Alphabetic Code). */
				currency?: string | null;
			}> | null;
		} | null;
	};
	'balances.list': Array<WiseBalance>;
	'balances.listHoldLimitBreaches': Array<WiseHoldLimitBreach>;
	'balances.move': {
		/** Movement transaction ID. */
		id?: number | null;
		/** Type of movement. */
		type?: string | null;
		/** State of the movement. */
		state?: string | null;
		/** Balance states after the movement. */
		balancesAfter?: Array<{
			/** Balance ID. */
			id?: number | null;
			/** Balance value after movement. */
			value?: number | null;
			/** Currency code. */
			currency?: string | null;
		}> | null;
		/** When the movement was created. */
		creationTime?: string | null;
		/** Source amount of the movement. */
		sourceAmount?: {
			value?: number | null;
			currency?: string | null;
		} | null;
		/** Target amount of the movement. */
		targetAmount?: {
			value?: number | null;
			currency?: string | null;
		} | null;
		/** Exchange rate applied to the conversion. */
		rate?: number | null;
		/** Fee amounts charged for the movement. */
		feeAmounts?: Array<{
			value?: number | null;
			currency?: string | null;
		}> | null;
		/** Steps involved in the movement. */
		steps?: Array<{
			/** Step ID. */
			id?: number | null;
			/** Step type. */
			type?: string | null;
			/** When the step was created. */
			creationTime?: string | null;
			balancesAfter?: Array<{
				value?: number | null;
				currency?: string | null;
			}> | null;
			sourceAmount?: {
				value?: number | null;
				currency?: string | null;
			} | null;
			targetAmount?: {
				value?: number | null;
				currency?: string | null;
			} | null;
			fee?: {
				value?: number | null;
				currency?: string | null;
			} | null;
			/** Exchange rate applied. */
			rate?: number | null;
		}> | null;
	};
	'bankAccountDetails.createOrder': {
		/** Order status. */
		status?: string | null;
		/** Currency code (ISO 4217 Alphabetic Code). */
		currency?: string | null;
		/** List of requirements to fulfill the order. */
		requirements?: Array<{
			/** Requirement type. The most common requirements types: - `VERIFICATION`: The user needs to be fully verified before account details can be issued. - `TOP_UP`: A fee will be charged and must be paid through wise.com before account details can be issued. */
			type?: string | null;
			/** Requirement status. The following values indicate pending actions: - `PENDING_USER`: The requirement has some pending action from the user. - `PENDING_TW`: The requirement has some pending action from Wise. */
			status?: string | null;
		}> | null;
	};
	'bankAccountDetails.listOrders': Array<{
		/** Unique ID of the order. */
		id?: string | null;
		/** Order status. */
		status?: string | null;
		/** Currency code (ISO 4217 Alphabetic Code) for the balance account. */
		currency?: string | null;
		/** ID of the balance the order is for. If null, primary balance can be assumed. */
		balanceId?: number | null;
		/** List of requirements for the order. */
		requirements?: Array<{
			/** Requirement type. */
			type?: string | null;
			/** Requirement status. The following values indicate pending actions: - `PENDING_USER`: The requirement has some pending action from the user. - `PENDING_TW`: The requirement has some pending action from Wise. */
			status?: string | null;
		}> | null;
		/** Unique ID of the issued account details. Populated only for completed orders. */
		accountDetailsId?: number | null;
		/** Timestamp of the last modification to the order. */
		modificationTime?: string | null;
		/** Timestamp of when the order was created. */
		creationTime?: string | null;
	}>;
	'batchGroups.create': WiseBatchGroup;
	'batchGroups.createTransfer': Record<string, WiseJsonValue>;
	'batchGroups.fund': {
		/** Unique batch group ID. */
		id?: string | null;
		/** Descriptive name. */
		name?: string | null;
		/** If this batch was submitted as a file, this is the given file name. */
		fileName?: string | null;
		/** Not applicable to this use case. */
		alreadyPaid?: boolean | null;
		/** Not applicable to this use case. */
		shortId?: number | null;
		/** The ID of the user who initiated this payment. */
		userId?: number | null;
		/** The ID of the profile this payment belongs to. */
		profileId?: number | null;
		/** The source currency of the batch. Note that if there are insufficient funds, an automatic conversion from another currency can occur. */
		sourceCurrency?: string | null;
		/** Current batch group status. */
		status?: string | null;
		/** Whether this batch was submitted over the API or as a file. */
		groupType?: string | null;
		/** The IDs of all transfers in the group. */
		transferIds?: Array<number> | null;
	};
	'batchGroups.get': WiseBatchGroup;
	'batchGroups.getPaymentInitiation': WisePaymentInitiation;
	'batchGroups.update': WiseBatchGroup;
	'currencies.list': Array<{
		/** Currency code (ISO 4217 Alphabetic Code). */
		code?: string | null;
		/** The symbol of this currency. */
		symbol?: string | null;
		/** Display name of this currency. */
		name?: string | null;
		/** Keywords associated with this currency. */
		countryKeywords?: Array<string> | null;
		/** Whether this currency supports decimal values or not. */
		supportsDecimals?: boolean | null;
	}>;
	'profiles.createPersonal': {
		/** Unique profile ID. */
		id?: number | null;
		/** Profile type. */
		type?: string | null;
		/** Profile details. */
		details?: {
			/** First name (including middle names). */
			firstName?: string | null;
			/** Last name. */
			lastName?: string | null;
			/** Preferred first name. */
			preferredName?: string | null;
			/** First name in Katakana. */
			firstNameInKana?: string | null;
			/** Last name in Katakana. */
			lastNameInKana?: string | null;
			address?: {
				addressFirstLine?: string | null;
				city?: string | null;
				countryIso3Code?: string | null;
				postCode?: string | null;
				stateCode?: string | null;
			} | null;
			/** 3 letter country code (lower case). */
			nationality?: string | null;
			/** Date of birth. */
			dateOfBirth?: string | null;
			/** External reference identifier in your system. */
			externalCustomerId?: string | null;
			contactDetails?: {
				email?: string | null;
				phoneNumber?: string | null;
			} | null;
			occupations?: Array<{
				code?: string | null;
				format?: string | null;
			}> | null;
			/** Localized information for the profile. */
			localizedInformation?: Array<Record<string, WiseJsonValue>> | null;
		} | null;
	};
	'profiles.get': WiseProfile;
	'profiles.list': Array<WiseProfile>;
	'profiles.updateBusiness': WiseBusinessProfile;
	'profiles.updatePersonal': {
		/** Wise accepted the call; it answered with no body. */
		success: true;
	};
	'quotes.compare': WiseComparison;
	'quotes.create': WiseQuote;
	'quotes.createForProfile': WiseQuote;
	'rates.list': Array<{
		/** Exchange rate value. */
		rate?: number | null;
		/** Source (send) currency code. */
		source?: string | null;
		/** Target (receive) currency code. */
		target?: string | null;
		/** Timestamp for exchange rate. */
		time?: string | null;
	}>;
	'transfers.cancel': WiseTransfer | WiseOriginatorTransfer;
	'transfers.create': WiseTransfer;
	'transfers.fund': WiseFundingResponse;
	'transfers.get': WiseTransfer | WiseOriginatorTransfer;
	'transfers.getNoObjectionCertificate': FileOutput;
	'transfers.getPayoutInfo': {
		/** The legal entity that processed the transfer on behalf of the customer */
		processorName?: string | null;
		/** The delivery mode for the payment (e.g. SWIFT) */
		deliveryMode?: string | null;
		/** The reference used by the partner bank to identify and track the transfer */
		bankingPartnerReference?: string | null;
		/** The name of the sending bank to the recipient's bank */
		bankingPartnerName?: string | null;
		/** The MT103 of the transfer, if available */
		mt103?: string | null;
	};
	'transfers.getReceipt': FileOutput;
	'transfers.getUsReceipt': FileOutput;
	'transfers.list': Array<WiseTransfer | WiseOriginatorTransfer>;
	'transfers.listPayments': Array<WisePayment>;
	'transfers.validateRequirements': Array<WiseTransferRequirement>;
	'users.get': WiseUser;
	'users.getCurrent': WiseUser;
};
