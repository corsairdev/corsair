// Generated from Carta's published API description (https://docs.carta.com/api-platform/reference/),
// fetched 2026-12-10; carta-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type CartaJsonValue =
	| null
	| boolean
	| number
	| string
	| CartaJsonValue[]
	| { [key: string]: CartaJsonValue | undefined };

/** What a long-running call returns when Carta answers 202 Accepted. */
export type CartaAccepted = {
	status: 'Running';
	operationId?: string;
	location?: string;
	retryAfterSeconds?: number;
};

/**
 * What a write returns when Carta answered 2xx with a body the route does not
 * document (none, HTML, another shape): the write landed, so it is reported
 * as done with the status and the raw answer, never as an error (Y90).
 */
export type CartaLanded = {
	success: true;
	status: number;
	note: string;
	body?: unknown;
};

export const CARTA_OPERATION_IDS = [
	'compensation.getCompensationBenchmarkAttributes',
	'compensation.getCompensationBenchmarks',
	'corporations.listCorporations',
	'draftIssuers.createDraftIssuer',
	'draftIssuers.getDraftIssuer',
	'files.uploadFile',
	'investors.adjustCapitalCall',
	'investors.createCapitalCall',
	'investors.createCarriedInterestAllocation',
	'investors.createManagementFee',
	'investors.getCapitalCall',
	'investors.getCapitalizationTable',
	'investors.getManagementFee',
	'investors.getStakeholderCapitalizationTable',
	'investors.getWaterfallResult',
	'investors.listCashBalances',
	'investors.listCertificates',
	'investors.listConvertibleNotes',
	'investors.listFirmPerformanceMetrics',
	'investors.listFirms',
	'investors.listFundInterests',
	'investors.listFundPerformanceMetrics',
	'investors.listFunds',
	'investors.listInvestments',
	'investors.listPartnerContacts',
	'investors.listPartners',
	'investors.listWarrants',
	'investors.listWaterfallHoldings',
	'investors.listWaterfallResults',
	'investors.listWaterfallTargets',
	'issuers.createDraftOptionGrant',
	'issuers.createSecondaryTransaction',
	'issuers.finalizeSecondaryTransaction',
	'issuers.getCapitalizationTable',
	'issuers.getCertificate',
	'issuers.getConvertibleNote',
	'issuers.getDraftOptionGrant',
	'issuers.getIssuer',
	'issuers.getOptionGrant',
	'issuers.getPhantom',
	'issuers.getPiu',
	'issuers.getRestrictedStockAward',
	'issuers.getRestrictedStockUnit',
	'issuers.getSecondaryTransaction',
	'issuers.getStakeholder',
	'issuers.getStakeholderCapitalizationTable',
	'issuers.getStakeholderEquitySummary',
	'issuers.getStockSplitAssetChanges',
	'issuers.getWarrant',
	'issuers.listCertificates',
	'issuers.listConvertibleNotes',
	'issuers.listFairMarketValues',
	'issuers.listInterests',
	'issuers.listIssuers',
	'issuers.listOptionExercises',
	'issuers.listOptionGrants',
	'issuers.listPhantoms',
	'issuers.listPius',
	'issuers.listPointsOfContact',
	'issuers.listRestrictedStockAwards',
	'issuers.listRestrictedStockUnits',
	'issuers.listSars',
	'issuers.listShareClasses',
	'issuers.listStakeholders',
	'issuers.listTransactions',
	'issuers.listVestingScheduleTemplates',
	'issuers.listWarrants',
	'issuers.updateMoneyMovement',
	'issuers.updateTaxWithholding',
	'openCapTables.getOpenCapTable',
	'openCapTables.uploadOpenCapTable',
	'portfolios.downloadFundInvestmentDocument',
	'portfolios.getCertificate',
	'portfolios.getConvertibleNote',
	'portfolios.getFairMarketValue',
	'portfolios.getOptionGrant',
	'portfolios.getPortfolio',
	'portfolios.getRestrictedStockAward',
	'portfolios.getRestrictedStockUnit',
	'portfolios.listCertificates',
	'portfolios.listConvertibleNotes',
	'portfolios.listFundInvestmentDocuments',
	'portfolios.listOptionGrants',
	'portfolios.listPortfolioIssuers',
	'portfolios.listPortfolios',
	'portfolios.listRestrictedStockAwards',
	'portfolios.listRestrictedStockUnits',
	'portfolios.listSecurityTransactions',
	'user.getCurrentUser',
] as const;

export type CartaOperationId = (typeof CARTA_OPERATION_IDS)[number];

export type CartaOperationInputs = {
	'compensation.getCompensationBenchmarkAttributes': {
		/** The identifier of the corporation or issuer. Identifiers can be retrieved via the <a href="https://docs.carta.com/carta/reference/v1alpha1listcorporations">List Corporations</a> endpoint. */
		corporationId: string;
	};
	'compensation.getCompensationBenchmarks': {
		/** The identifier of the corporation or issuer. Identifiers can be retrieved via the <a href="https://docs.carta.com/carta/reference/v1alpha1listcorporations">List Corporations</a> endpoint. */
		corporationId: string;
		/** The peer group used to segment the underlying data. Possible values can be retrieved from the `GetCompensationBenchmarkAttributes` endpoint. */
		postMoneyValuationBucket: string;
		/** The location used to geo-adjust the benchmarks. Possible values can be retrieved from the `GetCompensationBenchmarkAttributes` endpoint. */
		geoAdjustmentLocation: string;
		/** The job area that the underlying data is segmented by. Possible values can be retrieved from the `GetCompensationBenchmarkAttributes` endpoint. */
		jobArea: string;
		/** The compensation type of the benchmark. Possible values can be retrieved from the `GetCompensationBenchmarkAttributes` endpoint. An empty `compensationType` returns benchmark values for all compensation types. */
		compensationType?: string;
		/** The job specialization that the underlying data is segmented by. Possible values can be retrieved from the `GetCompensationBenchmarkAttributes` endpoint. An empty `jobSpecialization` returns the benchmarks for the roll-up segment. */
		jobSpecialization?: string;
		/** The job level that the underlying data is segmented by. Possible values can be retrieved from the `GetCompensationBenchmarkAttributes` endpoint. An empty job_level returns the benchmarks for all job levels. */
		jobLevel?: string;
		/** The maximum number of benchmarks to return. The service may return fewer than this value. If unspecified, at most 100 benchmarks will be returned. The maximum value is 100; values above 100 will be coerced to 100. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous Get Compensation Benchmarks response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'corporations.listCorporations': {
		/** The maximum number of corporations to return. The service may return fewer than this value. If unspecified, at most 25 corporations will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Corporations response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'draftIssuers.createDraftIssuer': {
		/** The top-level object defining the draft issuer. */
		draftIssuer?: {
			/** Details about the draft issuer, including name, address, and contact information. */
			details: {
				/** The name of the issuer. */
				name: string;
				/** Issuer's country of incorporation, specified as a two-letter country code per the ISO 3166-1 alpha-2 (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) standard. */
				countryOfIncorporation: {
					value?: string;
				};
				/** Issuer's currency specified according to the ISO 4217 (https://en.wikipedia.org/wiki/ISO_4217) standard. Applies to the share class `par_value` and certificate `cash_paid` and `price_per_share` and `transferred_ip_value` fields. */
				currency: {
					value?: string;
				};
				/** The URL of the issuer's website. */
				website?: string;
				/** A flag to represent whether the issuer is a LLC or not. Defaults to false. */
				llc?: boolean;
				/** The issuer's Employer Identification Number (EIN). Required if the `countryOfIncorporation` is 'US'. */
				employerIdentificationNumber?: string;
				/** The issuer's 'doing business as' (DBA) name. */
				doingBusinessAs?: string;
				/** The issuer's industry. */
				industry?:
					| 'THREED_PRINTING'
					| 'ACCOUNTING'
					| 'ADVERTISING'
					| 'AEROSPACE_DEFENSE'
					| 'AGRICULTURE'
					| 'AIRLINES_PLANES'
					| 'ANALYTICS'
					| 'APPAREL_ACCESSORIES'
					| 'APPLIANCES'
					| 'ART'
					| 'ARTIFICIAL_INTELLIGENCE'
					| 'ASSET_MANAGEMENT'
					| 'AUCTION'
					| 'AUDIO_VIDEO_EQUIPMENT'
					| 'AUGMENTED_VIRTUAL_REALITY'
					| 'AUTOMOBILE'
					| 'B2B'
					| 'B2C'
					| 'SAAS'
					| 'BABY_TODDLER'
					| 'BANKING'
					| 'BIOTECHNOLOGY'
					| 'BITCOIN'
					| 'BLOCKCHAIN'
					| 'BUSINESS_PRODUCTS_SERVICES'
					| 'CANNABIS'
					| 'CANDY_SNACKFOODS'
					| 'CHIPS_SEMICONDUCTORS'
					| 'CLEAN_TECHNOLOGY_RENEWABLES'
					| 'CLOTHING_ACCESSORIES'
					| 'COMMERCIAL_PRINTING'
					| 'COMPLIANCE'
					| 'COMPUTERS'
					| 'CONFERENCING_COMMUNICATIONS'
					| 'CONSTRUCTION'
					| 'CONSULTING_OUTSOURCING'
					| 'CPG'
					| 'CONSUMER_PRODUCTS_SERVICES'
					| 'CONVENIENCE_STORE'
					| 'CREDIT_COLLECTIONS'
					| 'CRM'
					| 'CUSTOMER_SUPPORT'
					| 'CYBERSECURITY'
					| 'DATA'
					| 'DATABASES'
					| 'DATING'
					| 'DENTISTRY'
					| 'DEPARTMENT_STORES'
					| 'DESIGN'
					| 'DIGITAL'
					| 'DIGITAL_GOODS'
					| 'DISEASE_DIAGNOSIS'
					| 'DOCUMENTS'
					| 'DRONES'
					| 'ECOMMERCE'
					| 'EDUCATION'
					| 'ELECTRONICS'
					| 'EMAIL'
					| 'ENERGY_UTILITIES'
					| 'ENTERTAINMENT'
					| 'ENVIRONMENT'
					| 'ESPORTS'
					| 'EXCHANGES'
					| 'FASHION'
					| 'FACILITIES'
					| 'FILM'
					| 'FINANCIAL'
					| 'FINTECH'
					| 'FITNESS'
					| 'FOOD_BEVERAGES'
					| 'FURNITURE'
					| 'GAMBLING'
					| 'GAMING'
					| 'GRAPHICS'
					| 'GROCERY'
					| 'HARDWARE'
					| 'HEALTHCARE'
					| 'HOSTING'
					| 'HOTELS_HOSPITALITY'
					| 'HOUSEHOLD'
					| 'HR_WORKFORCE_MANAGEMENT'
					| 'INDUSTRIAL'
					| 'INFORMATION_TECHNOLOGY'
					| 'INFORMATION_SERVICES'
					| 'INSURANCE'
					| 'INTERNET'
					| 'IOT'
					| 'INVESTING'
					| 'JEWELRY'
					| 'KITCHEN_COOKWARE'
					| 'LEGAL'
					| 'LEGAL_SERVICES'
					| 'LENDING'
					| 'LODGING'
					| 'LOGISTICS'
					| 'MACHINE_LEARNING'
					| 'MACHINERY_EQUIPMENT'
					| 'MANUFACTURING'
					| 'MARKETING'
					| 'MARKETPLACES'
					| 'MEAT_FISH_SEAFOOD'
					| 'MEDIA'
					| 'MEDICAL_EQUIPMENT'
					| 'MESSAGING'
					| 'METALS_MINING'
					| 'MOBILE'
					| 'MUSIC'
					| 'NAVIGATION'
					| 'NETWORKING'
					| 'NEWS'
					| 'OFFICE_PRODUCTS'
					| 'OIL_GAS'
					| 'ON_DEMAND'
					| 'OS_BROWSER_UTILITIES'
					| 'PACKAGING'
					| 'PAYMENTS'
					| 'PERSONAL_CARE_PRODUCTS'
					| 'PETS'
					| 'PHARMACEUTICAL_DRUGS'
					| 'PHARMACIES'
					| 'PHOTO'
					| 'POINT_OF_SALE'
					| 'PROJECT_MANAGEMENT'
					| 'PUBLIC_RELATIONS'
					| 'PUBLISHING'
					| 'RADIO'
					| 'REAL_ESTATE'
					| 'RECRUITING'
					| 'RECYCLING'
					| 'RENTAL'
					| 'RESEARCH'
					| 'RESTAURANTS'
					| 'RETAIL'
					| 'RISK_SECURITY'
					| 'ROBOTICS'
					| 'SALES'
					| 'SEARCH'
					| 'SERVERS_MAINFRAMES'
					| 'SERVICES'
					| 'SOCIAL_MEDIA'
					| 'SOFTWARE'
					| 'SPEECH_RECOGNITION'
					| 'SPORTING_GOODS'
					| 'SPORTS_RECREATION'
					| 'SUPPLY_CHAIN'
					| 'SWITCHERS_CONNECTORS'
					| 'SYSTEMS_MANAGEMENT'
					| 'TECHNOLOGY'
					| 'TELECOMMUNICATIONS'
					| 'TELEVISION'
					| 'TESTING'
					| 'TICKETING'
					| 'TOBACCO'
					| 'TRANSPORTATION'
					| 'TRAVEL'
					| 'TRAVEL_SERVICES'
					| 'TRUCKING'
					| 'VETERINARY'
					| 'VIDEOS'
					| 'WEARABLES';
				/** ISO 3166-2 (https://en.wikipedia.org/wiki/ISO_3166-2) code identifying the principal subdivision of the issuer's `countryOfIncorporation`. Only required if the issuer is incorporated in the United States (`draftIssuer.details.dateOfIncorporation` is set and `draftIssuer.details.countryOfIncorporation.value` is 'US'). */
				stateOfIncorporation?: {
					value?: string;
				};
				/** The issuer's date of incorporation. Must be provided if the issuer is incorporated. */
				dateOfIncorporation?: {
					value?: string;
				};
				/** The address of the issuer. */
				address: {
					/** Address line 1 */
					line1: string;
					/** Address line 2 */
					line2?: string;
					/** Address line 3 */
					line3?: string;
					/** City, district, suburb, town, village, etc. */
					city: string;
					/** State, county, province, territory, region, etc. specified as an ISO 3166-2 code (https://en.wikipedia.org/wiki/ISO_3166-2). Only required if the country is the United States. */
					countrySubdivision?: {
						value?: string;
					};
					/** Country specified as a two-letter country code per the ISO 3166-1 alpha-2 (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) standard. */
					country: {
						value?: string;
					};
					/** Postal or ZIP code */
					postalCode: string;
				};
				/** The issuer's primary contact. */
				primaryContact: {
					/** The full name of issuer's primary contact. */
					name: string;
					/** The title of issuer's primary contact (e.g., CEO, Founder, Board member). */
					title: string;
					/** The email address of the issuer's the primary contact. */
					email: string;
				};
				/** Optional. The issuer's latest certificate of incorporation (CoI) document. */
				certificateOfIncorporation?: {
					/** File identifier of the certificate of incorporation (CoI) document. The file identifier is returned by the <a href="https://docs.carta.com/carta/reference/v1alpha1filesuploadfile">Upload File</a> endpoint after completing a file upload request. */
					fileId: string;
					/** The certificate of incorporation (CoI) document's effective date. */
					effectiveDate: {
						value?: string;
					};
				};
			};
			/** The draft issuer shares. */
			shareClass: {
				/** The share class prefix for certificate numbers in certificated shares (e.g., CS in CS-1). */
				prefix: string;
				/** The name of the share class (e.g., Class A Common). */
				name: string;
				/** The type of the share class. */
				type: 'COMMON' | 'PREFERRED';
				/** The par value of the share class. */
				parValue?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string;
				};
				/** The seniority of the share class. */
				seniority: number;
				/** The number of authorized shares for this share class. */
				authorizedShares: number;
				/** The date when the shares were authorized for this share class. */
				authorizedDate?: {
					value?: string;
				};
				/** The certificate (i.e., certificated shares) that belong to this share class. */
				certificates: Array<{
					/** The number of shares in the certificate. */
					quantity: number;
					/** The date the certificate was issued specified as an ISO 8601 (https://en.wikipedia.org/wiki/ISO_8601) calendar date. If this certificate's share class `authorized_date` is specified, then the `issue_date` must be specified, and the `issue_date` must be on or after the `authorized_date`. */
					issueDate?: {
						value?: string;
					};
					/** Rule 144 (https://www.investor.gov/introduction-investing/investing-basics/glossary/securities-act-rule-144) date specified as an ISO 8601 (https://en.wikipedia.org/wiki/ISO_8601) calendar date. */
					rule144Date?: {
						value?: string;
					};
					/** The certificate's vesting schedule. */
					vestingSchedule?: {
						/** The name of the vesting schedule. */
						name: string;
						/** The length of the vesting schedule in months. */
						length: number;
						/** The vesting schedule terms. */
						terms?: string;
						/** The vesting schedule details. */
						vesting: {
							/** The frequency of the vesting schedule. */
							frequency:
								| 'DAILY'
								| 'WEEKLY'
								| 'MONTHLY'
								| 'QUARTERLY'
								| 'SEMI_ANNUALLY'
								| 'ANNUALLY';
							/** The day on which the vesting schedule starts. */
							onDay: 'SAME' | 'MINUS_ONE' | 'FIRST' | 'LAST';
						};
						/** The vesting schedule cliff. */
						cliff?: {
							/** The percentage of the security which vests at the cliff (e.g., a value of 25 represents 25%). */
							cliffPercentage: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string;
							};
							/** Specifies the length of time until the vesting schedule cliff. Combine `cliffValue` and `cliffDuration` to calculate the vesting schedule cliff. E.g., if `cliffValue` is `1` and `cliffDuration` is `YEARS`, then the vesting schedule cliff is one year. */
							cliffValue: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string;
							};
							/** Specifies the unit of time until the vesting schedule cliff. Combine `cliffValue` and `cliffDuration` to calculate the vesting schedule cliff. E.g., if `cliffValue` is `1` and `cliffDuration` is `YEARS`, then the vesting schedule cliff is one year. */
							cliffDuration: 'YEARS' | 'MONTHS' | 'DAYS';
						};
					};
					/** The certificate legend description. */
					legend?: string;
					/** The certificate's price per share. */
					pricePerShare: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string;
					};
					/** The cash paid for all shares. */
					cashPaid: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string;
					};
					/** The description of the acceleration terms. Acceleration terms are related to the shares. */
					accelerationTerms?: string;
					/** The certificate stakeholder. */
					stakeholder: {
						/** The full name of the stakeholder. */
						name: string;
						/** The email address of the stakeholder. */
						email: string;
						/** The relationship of the stakeholder with the issuer. */
						relationship:
							| 'ADVISOR'
							| 'EX_ADVISOR'
							| 'BOARD_MEMBER'
							| 'CONSULTANT'
							| 'EX_CONSULTANT'
							| 'EMPLOYEE'
							| 'EX_EMPLOYEE'
							| 'EXECUTIVE'
							| 'FOUNDER'
							| 'INTERNATIONAL_EMPLOYEE'
							| 'INVESTOR'
							| 'OFFICER'
							| 'OTHER';
						/** The type of stakeholder. */
						type: 'INDIVIDUAL' | 'INSTITUTIONAL';
					};
					/** The certificate legend name. */
					legendName?: string;
					/** The name of the acceleration terms. Acceleration terms are related to the shares. */
					accelerationTermsName?: string;
					/** Optional. File identifier of the certificate's originating purchase agreement (SPA). The file identifier is returned by the <a href="https://docs.carta.com/carta/reference/v1alpha1filesuploadfile">Upload File</a> endpoint after completing a file upload request. A single SPA file can be associated with multiple certificates. */
					stockPurchaseAgreementFileId?: string;
					/** The value of IP transferred for all shares. */
					transferredIpValue?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string;
					};
				}>;
			};
			/** An optional value provided by clients to identify the source of the draft issuer. This is leveraged to drive customer experiences and differentiate between client workflow sources. */
			clientSource?: string;
		};
	};
	'draftIssuers.getDraftIssuer': {
		/** The Draft Issuer's id */
		id: string;
	};
	'files.uploadFile': {
		/** The file to upload. */
		file: {
			/** Raw binary representation of a file. The size of the binary payload is limited to 3.5 MiB. See <a href="https://docs.carta.com/carta/docs/uploading-files">this guide</a> for more information about uploading files. */
			filePayload?: string;
			/** Details about the file upload */
			uploadDetails?: {
				/** The name of the file; limited to 250 characters */
				name?: string;
				/** A description of the file; limited to 500 characters */
				description?: string;
				/** A list of tags to associate with the file. */
				tags?: Array<string>;
			};
		};
	};
	'investors.adjustCapitalCall': {
		/** The ID of the firm that owns the fund. */
		firmId: string;
		/** The ID of the fund the capital call is in. */
		fundId: string;
		/** The ID of the capital call, as returned by Create Capital Call. */
		capitalCallId: string;
		/** The caller's unique reference for this adjustment, distinct from the one the capital call was created with. Used for idempotency. */
		externalReferenceId: string;
		/** The system that sent the adjustment. */
		sourceSystem: string;
		/** The new total amount to call, in the fund's currency. */
		amount: {
			/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
			value?: string;
		};
		/** Optional note on why the capital call changed, recorded on the edit. */
		note?: string;
	};
	'investors.createCapitalCall': {
		/** The ID of the firm that owns the fund. */
		firmId: string;
		/** The ID of the fund to create the capital call in. */
		fundId: string;
		/** The caller's unique reference for this capital call, used for idempotency. */
		externalReferenceId: string;
		/** The system that sent the capital call. */
		sourceSystem: string;
		/** The date the partners must pay by. */
		dueDate: {
			value?: string;
		};
		/** The total amount to call, in the fund's currency. */
		amount: {
			/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
			value?: string;
		};
		/** Optional purpose of the capital call, kept with the capital call in Carta. */
		purpose?: string;
		/** Optional IDs of the fund interests to call, as returned by List Fund Interests. When empty, every interest of the fund is called. */
		interestIds?: Array<string>;
		/** Whether to leave the capital call a draft. True leaves it a draft: no journal is posted and no notice is sent. False releases it after it is created, the same as Approve & Release in the app: its journal is posted. Carta doesn't email the capital call notice to partners for calls created through the API. */
		postAsDraft: boolean;
		/** Optional ID of the fund payment account partners pay into, as chosen in the payment details step of the capital call wizard in the app. When omitted, the account of the fund's last released capital call is used. Releasing a capital call without a payment account is refused. */
		paymentDetailsId?: string;
	};
	'investors.createCarriedInterestAllocation': {
		/** The ID of the firm that owns the fund. */
		firmId: string;
		/** The ID of the fund to book the allocation in. */
		fundId: string;
		/** The caller's unique reference for this allocation, used for idempotency. */
		externalReferenceId: string;
		/** The system that calculated the carried interest. */
		sourceSystem: string;
		/** The accounting date of the allocation. */
		effectiveDate: {
			value?: string;
		};
		/** The change for each interest. Must net to zero, with at most two decimal places per change. */
		deltas: Array<{
			/** The ID of the fund interest, as returned by List Fund Interests. */
			interestId?: string;
			/** The change in the interest's carried interest, in the fund's currency. Negative reallocates away from it. At most two decimal places. */
			amount?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string;
			};
		}>;
		/** Optional notes recorded on the allocation. */
		notes?: string;
	};
	'investors.createManagementFee': {
		/** The ID of the firm that owns the fund. */
		firmId: string;
		/** The ID of the fund to book the fee in. */
		fundId: string;
		/** The caller's unique reference for this fee, used for idempotency. */
		externalReferenceId: string;
		/** The system that calculated the fee. */
		sourceSystem: string;
		/** The first day of the fee period. */
		periodStart: {
			value?: string;
		};
		/** The last day of the fee period. */
		periodEnd: {
			value?: string;
		};
		/** The accounting date of the fee journal. */
		effectiveDate: {
			value?: string;
		};
		/** The total fee, in the fund's currency. Must equal exactly the sum of `interestAmounts`. */
		amount: {
			/** The 3-letter currency code defined in ISO 4217. */
			currencyCode?: {
				value?: string;
			};
			/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
			amount?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string;
			};
		};
		/** The fee charged to each interest. */
		interestAmounts: Array<{
			/** The ID of the fund interest charged, as returned by List Fund Interests. */
			interestId?: string;
			/** The fee charged to the interest, in the fund's currency. */
			amount?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string;
			};
		}>;
	};
	'investors.getCapitalCall': {
		/** The ID of the firm that owns the fund. */
		firmId: string;
		/** The ID of the fund the capital call is in. */
		fundId: string;
		/** The ID of the capital call, as returned by Create Capital Call. */
		capitalCallId: string;
	};
	'investors.getCapitalizationTable': {
		/** The identifier of the firm. */
		firmId: string;
		/** The identifier of the fund. */
		fundId: string;
		/** The identifier of the investment company. */
		companyId: string;
		/** The identifier of the capitalization table. For a company's primary capitalization table, this is the same as companyId. */
		capitalizationTableId: string;
		/** Retrieve capitalization table state as of given date. Expected format for this date is ISO 8601 complete calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates); i.e., 'YYYY-MM-DD' Retrieve capitalization table state as of given date. Expected format for this date is ISO 8601 complete calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates); i.e., 'YYYY-MM-DD' */
		asOfDate?: string;
	};
	'investors.getManagementFee': {
		/** The ID of the firm that owns the fund. */
		firmId: string;
		/** The ID of the fund the fee was booked in. */
		fundId: string;
		/** The ID of the management fee, as returned by Create Management Fee. */
		managementFeeId: string;
	};
	'investors.getStakeholderCapitalizationTable': {
		/** The identifier of the firm. */
		firmId: string;
		/** The identifier of the fund. */
		fundId: string;
		/** The identifier of the investment company. */
		companyId: string;
		/** The identifier of the capitalization table. For a company's primary capitalization table, this is the same as companyId. */
		capitalizationTableId: string;
		/** Retrieve stakeholder capitalization table state as of given `as_of_date`. Format: 'YYYY-MM-DD' Retrieve stakeholder capitalization table state as of given `asOfDate`, specified as an ISO-8601 calendar date (https://en.wikipedia.org/wiki/ISO_8601) in the format of 'YYYY-MM-DD'. */
		asOfDate?: string;
		/** A page token, received from a previous Get Stakeholder Capitalization Table call. Provide this token to retrieve the subsequent page. When paginating, all other parameters provided to `GetStakeholderCapitalizationTable` must match the call that received the page token. */
		pageToken?: string;
		/** The maximum number of StakeholderGroups to return. The service may return fewer than this value. If unspecified, at most 25 StakeholderGroups will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
	};
	'investors.getWaterfallResult': {
		/** The ID of the firm, as List Firms returns it. */
		firmId: string;
		/** The ID of the saved waterfall result. */
		waterfallResultId: string;
	};
	'investors.listCashBalances': {
		/** The firm ID for which to retrieve cash balances. */
		firmId: string;
		/** The fund ID for which to retrieve cash balances. Use a `-` (dash) to retrieve metrics for all funds. */
		fundId: string;
		/** The date and time as of which the data should be retrieved. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. If unspecified, defaults to the current date and time. */
		asOfDateTime?: string;
		/** The maximum number of results to return. The service may return fewer than this value. If unspecified, at most 25 items will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'investors.listCertificates': {
		/** The identifier of the firm. */
		firmId: string;
		/** The identifier of the fund or `-` to list certificates across all funds under the firm specified by `firmId`. */
		fundId: string;
		/** The identifier of the investment or `-` to list certificates across all company investments under the fund specified by `firmId` and `fundId`. */
		investmentId: string;
		/** *Deprecated* Return certificates with issue dates on or after this date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
		asOfDate?: string;
		/** The maximum number of certificates to return. The service may return fewer than this value. If unspecified, at most 25 certificates will be returned. The maximum value is 100; values above 100 will be coerced to 100. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous `ListCertificates` response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListCertificates` must match the call that provided the page token. */
		pageToken?: string;
		/** Return certificates that were last modified on or after this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeAfter?: string;
		/** Return certificates that were last modified on or before this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeBefore?: string;
	};
	'investors.listConvertibleNotes': {
		/** The identifier of the firm. */
		firmId: string;
		/** The identifier of the fund or `-` to list convertible notes across all funds under the firm specified by `firm_id`. */
		fundId: string;
		/** The identifier of the investment or `-` to list convertible notes across all company investments under the fund specified by `firmId` and `fundId`. */
		investmentId: string;
		/** *Deprecated* Return convertible notes with issue dates on or after this date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
		asOfDate?: string;
		/** The maximum number of convertible notes to return. The service may return fewer than this value. If unspecified, at most 25 convertible notes will be returned. The maximum value is 100; values above 100 will be coerced to 100. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous `ListConvertibleNotes` response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListConvertibleNotes` must match the call that provided the page token. */
		pageToken?: string;
	};
	'investors.listFirmPerformanceMetrics': {
		/** The firm ID for which to retrieve the aggregated fund performance metrics. */
		firmId: string;
		/** A comma-separated list of fund IDs for which to retrieve aggregated metrics. If unspecified, will aggregate all funds. */
		fundIds?: string;
		/** The date and time as of which the data should be retrieved. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. If unspecified, defaults to the current date and time. */
		asOfDateTime?: string;
		/** The maximum number of results to return. The service may return fewer than this value. If unspecified, at most 25 items will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
		/** Specifies how the fund metrics should be aggregated. If not set, or set to `AGGREGATION_TYPE_UNSPECIFIED`, will aggregate all metrics into a single result. - AGGREGATION_TYPE_BY_PARTNER_TYPE: Display metrics by groupings of partner types (GP, LP, etc.). See `partnerMetrics.partnerType` for more details - AGGREGATION_TYPE_BY_PARTNER_GROUP: Display metrics for partners by their groups (same inves... */
		groupBy?:
			| 'AGGREGATION_TYPE_BY_PARTNER_TYPE'
			| 'AGGREGATION_TYPE_BY_PARTNER_GROUP';
	};
	'investors.listFirms': {
		/** The maximum number of firms to return. The service may return fewer than this value. If unspecified, at most 25 firms will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** The page token received in a previous List Firms response. Submit this token to retrieve the subsequent page. When paginating, all other parameters provided to `ListFirms` must match the call that received the page token. */
		pageToken?: string;
	};
	'investors.listFundInterests': {
		/** The ID of the firm that owns the fund. */
		firmId: string;
		/** The ID of the fund. */
		fundId: string;
		/** The maximum number of interests to return. The service may return fewer than this value. If unspecified, at most 50 interests will be returned. The maximum value is 100; values above 100 will be coerced to 100. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'investors.listFundPerformanceMetrics': {
		/** The firm ID for which to retrieve fund performance metrics. */
		firmId: string;
		/** The fund ID for which to retrieve fund performance metrics. Use a `-` (dash) to retrieve metrics for all funds. */
		fundId: string;
		/** The date and time as of which the data should be retrieved. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. If unspecified, defaults to the current date and time. */
		asOfDateTime?: string;
		/** The type of fund performance metrics to retrieve. If left blank or set to `REPORT_TYPE_UNSPECIFIED` defaults to `BY_FUND`. - Using `BY_PARTNER`, the user will be able to fetch all partners in each entity for which they have the permission “Partners” checked. - Using `BY_PARTNER_TYPE` or `BY_FUND`, the user will be able to fetch metrics aggregated by partner type and fund information for each en... */
		reportType?: 'BY_FUND' | 'BY_PARTNER_TYPE' | 'BY_PARTNER';
		/** The maximum number of results to return. The service may return fewer than this value. If unspecified, at most 25 items will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'investors.listFunds': {
		/** The identifier of the firm holding the funds. */
		firmId: string;
		/** The maximum number of funds to return. The service may return fewer than this value. If unspecified, at most 25 funds will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** The page token received from a previous List Funds call. Provide this token to retrieve the subsequent page. When paginating, all other parameters provided to `funds` must match the call that received the page token. */
		pageToken?: string;
	};
	'investors.listInvestments': {
		/** The identifier of the firm. */
		firmId: string;
		/** The identifier of the fund. */
		fundId: string;
		/** The maximum number of items to return. The service may return fewer than this value. If unspecified, at most 25 items will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** The page token received from a previous call to this same endpoint. Provide this token to retrieve the subsequent page. When paginating, all other parameters provided must match those used in the call that received the page token. */
		pageToken?: string;
	};
	'investors.listPartnerContacts': {
		/** The firm ID for which to retrieve partner contacts. */
		firmId: string;
		/** Comma-separated fund IDs to filter contacts by. If unspecified, returns contacts across all funds. */
		fundIds?: string;
		/** Comma-separated partner IDs to filter contacts by. If unspecified, returns contacts for all partners. */
		partnerIds?: string;
		/** The maximum number of contacts to return. The service may return fewer than this value. If unspecified, at most 50 contacts will be returned. The maximum value is 100; values above 100 will be coerced to 100. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'investors.listPartners': {
		/** The firm ID for which to retrieve partners. */
		firmId: string;
		/** Comma-separated fund IDs to filter partners by. If unspecified, returns partners across all funds. */
		fundIds?: string;
		/** Partner group ID to filter by. If unspecified, returns partners from all groups. */
		groupId?: string;
		/** The maximum number of partners to return. The service may return fewer than this value. If unspecified, at most 50 partners will be returned. The maximum value is 100; values above 100 will be coerced to 100. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'investors.listWarrants': {
		/** The identifier of the firm. */
		firmId: string;
		/** The identifier of the fund or `-` to list warrants across all funds under the firm specified by `firmId`. */
		fundId: string;
		/** The identifier of the investment or `-` to list warrants across all company investments under the fund specified by `firmId` and `fundId`. */
		investmentId: string;
		/** *Deprecated* Return warrants with issue dates on or after this date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
		asOfDate?: string;
		/** The maximum number of warrants to return. The service may return fewer than this value. If unspecified, at most 25 warrants will be returned. The maximum value is 100; values above 100 will be coerced to 100. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous `ListWarrants` response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListWarrants` must match the call that provided the page token. */
		pageToken?: string;
	};
	'investors.listWaterfallHoldings': {
		/** The ID of the firm, as List Firms returns it. */
		firmId: string;
		/** The ID of the fund, as List Funds returns it, or `-` for every fund you have access to or with `fundExternalId`. */
		fundId: string;
		/** Only rows of this saved waterfall result. */
		waterfallResultId?: string;
		/** Only rows of results run on this deal structure or company. Requires `waterfallDateStart` and `waterfallDateEnd`. */
		targetId?: string;
		/** Only rows of results with a waterfall date on or after this date, as `YYYY-MM-DD`. */
		waterfallDateStart?: string;
		/** Only rows of results with a waterfall date on or before this date, as `YYYY-MM-DD`. */
		waterfallDateEnd?: string;
		/** Only rows of results saved at or after this time (UTC). Combine with `waterfallResultId`, or with `targetId` (or `targetExternalId`) and both waterfall dates. */
		savedAtStart?: string;
		/** The ID type of `targetExternalId`, as your firm named it. A request that sets `targetExternalId` without it is refused with 400. */
		targetExternalIdType?: string;
		/** Only rows of results run on the deal structure or company your firm knows by this ID. Requires `waterfallDateStart` and `waterfallDateEnd`. Use it instead of `targetId`; a request with both is refused with 400. */
		targetExternalId?: string;
		/** The ID type of `fundExternalId`, as your firm named it. A request that sets `fundExternalId` without it is refused with 400. */
		fundExternalIdType?: string;
		/** Only rows of the fund your firm knows by this ID. Set `fundId` to `-` with it; any other `fundId` is refused with 400. */
		fundExternalId?: string;
		/** The maximum number of results to return. The service may return fewer than this value. If unspecified, at most 10 items will be returned. The maximum value is 10; values above 10 will be coerced to 10. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'investors.listWaterfallResults': {
		/** The ID of the firm, as List Firms returns it. */
		firmId: string;
		/** Only results run on this deal structure or company. */
		targetId?: string;
		/** Only results run on this kind of target. - WATERFALL_TARGET_TYPE_DEAL_GROUP: A deal structure: a portfolio company and the holding entities above it. - WATERFALL_TARGET_TYPE_COMPANY: A single portfolio company. */
		targetType?:
			| 'WATERFALL_TARGET_TYPE_DEAL_GROUP'
			| 'WATERFALL_TARGET_TYPE_COMPANY';
		/** Only results with a waterfall date on or after this date, as `YYYY-MM-DD`. */
		waterfallDateStart?: string;
		/** Only results with a waterfall date on or before this date, as `YYYY-MM-DD`. */
		waterfallDateEnd?: string;
		/** Only results saved at or after this time (UTC). Use the time of your last sync to read only what changed. Saving a run again keeps its `id` and moves its `savedAt`, so you can replace your stored copy. */
		savedAtStart?: string;
		/** The ID type of `targetExternalId`, as your firm named it. A request that sets `targetExternalId` without it is refused with 400. */
		targetExternalIdType?: string;
		/** Only results run on the deal structure or company your firm knows by this ID. Use it instead of `targetId`; a request with both is refused with 400. */
		targetExternalId?: string;
		/** The maximum number of results to return. The service may return fewer than this value. If unspecified, at most 10 items will be returned. The maximum value is 10; values above 10 will be coerced to 10. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'investors.listWaterfallTargets': {
		/** The ID of the firm, as List Firms returns it. */
		firmId: string;
		/** Only targets of this kind. - WATERFALL_TARGET_TYPE_DEAL_GROUP: A deal structure: a portfolio company and the holding entities above it. - WATERFALL_TARGET_TYPE_COMPANY: A single portfolio company. */
		targetType?:
			| 'WATERFALL_TARGET_TYPE_DEAL_GROUP'
			| 'WATERFALL_TARGET_TYPE_COMPANY';
		/** Only targets created at or after this time (UTC), to find new ones since your last sync. A target's `companyId`, feeder funds and names can change after it is created, so re-read the full list without this filter to refresh them. */
		createdAfter?: string;
		/** The maximum number of results to return. The service may return fewer than this value. If unspecified, at most 10 items will be returned. The maximum value is 10; values above 10 will be coerced to 10. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'issuers.createDraftOptionGrant': {
		/** The identifier of the issuer of the grant. */
		issuerId: string;
		/** The identifier of the draft option grant set will contain the draft option grant. The “LATEST” string can be used as an `draft_option_grant_set_id` in case you don’t want to pin a specific draft option grant set. By using LATEST, it will look for the most recently created draft option grant set for the issuer, and create the draft option grant in that set. If no draft option grant set exists, i... */
		draftOptionGrantSetId: string;
		/** The draft option grant to be created */
		draftOptionGrant: {
			/** The type of the option grant. */
			stockOptionType?:
				| 'STOCK_OPTION_TYPE_ISO'
				| 'STOCK_OPTION_TYPE_NSO'
				| 'STOCK_OPTION_TYPE_INTL'
				| 'STOCK_OPTION_TYPE_EMI'
				| 'STOCK_OPTION_TYPE_CSOP'
				| 'STOCK_OPTION_TYPE_102_CG'
				| 'STOCK_OPTION_TYPE_102_OI'
				| 'STOCK_OPTION_TYPE_NON_TRUSTEE'
				| 'STOCK_OPTION_TYPE_3I'
				| 'STOCK_OPTION_TYPE_UNAPPROVED';
			/** The reason for granting the option. */
			grantReason?:
				| 'GRANT_REASON_NEW_HIRE'
				| 'GRANT_REASON_MERIT'
				| 'GRANT_REASON_PROMOTION'
				| 'GRANT_REASON_REFRESH'
				| 'GRANT_REASON_CORPORATE_TRANSACTION'
				| 'GRANT_REASON_RELATIONSHIP_CHANGE'
				| 'GRANT_REASON_RETENTION'
				| 'GRANT_REASON_ADVISOR'
				| 'GRANT_REASON_CONSULTANT'
				| 'GRANT_REASON_BOARD';
			/** The quantity of shares awarded in the option grant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string;
			};
			/** Whether the option grant allows for early exercise. */
			earlyExercise?: boolean;
			/** The exercise price of the option grant. */
			exercisePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string;
				};
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string;
				};
				/** Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currency_code?: CartaJsonValue;
			};
			/** The stakeholder to whom this security will be issued. */
			stakeholder?: {
				/** The name of the stakeholder to whom this security will be issued. */
				name?: string;
				/** The email of the stakeholder to whom this security will be issued. */
				email?: string;
				/** The employee id of the stakeholder in the HR partner system. */
				employeeId?: string;
				/** The type of the stakeholder. */
				type?:
					| 'STAKEHOLDER_TYPE_INDIVIDUAL'
					| 'STAKEHOLDER_TYPE_NON_INDIVIDUAL';
				/** The relationship of the stakeholder to the issuer. */
				relationship?:
					| 'STAKEHOLDER_RELATIONSHIP_ADVISOR'
					| 'STAKEHOLDER_RELATIONSHIP_EX_ADVISOR'
					| 'STAKEHOLDER_RELATIONSHIP_BOARD_MEMBER'
					| 'STAKEHOLDER_RELATIONSHIP_CONSULTANT'
					| 'STAKEHOLDER_RELATIONSHIP_EX_CONSULTANT'
					| 'STAKEHOLDER_RELATIONSHIP_EMPLOYEE'
					| 'STAKEHOLDER_RELATIONSHIP_EX_EMPLOYEE'
					| 'STAKEHOLDER_RELATIONSHIP_EXECUTIVE'
					| 'STAKEHOLDER_RELATIONSHIP_FOUNDER'
					| 'STAKEHOLDER_RELATIONSHIP_INVESTOR'
					| 'STAKEHOLDER_RELATIONSHIP_INTERNATIONAL_EMPLOYEE'
					| 'STAKEHOLDER_RELATIONSHIP_OFFICER'
					| 'STAKEHOLDER_RELATIONSHIP_OTHER'
					| 'STAKEHOLDER_RELATIONSHIP_EX_BOARD_MEMBER'
					| 'STAKEHOLDER_RELATIONSHIP_EX_INTERNATIONAL_EMPLOYEE'
					| 'STAKEHOLDER_RELATIONSHIP_EX_FOUNDER';
			};
			/** The compliance details of the stakeholder. */
			compliance?: {
				/** The country of residency of the stakeholder */
				countryOfResidency?: {
					value?: string;
				};
				/** The state of residency of the stakeholder. Should only be provided if country_of_residency is USA. */
				stateOfResidency?: {
					value?: string;
				};
				/** The federal exemption rule for the draft option grant. */
				federalExemption?:
					| 'RULE_701'
					| 'SECTION_4_A_2'
					| 'SECTION_4_1_1_2'
					| 'SECTION_4_A_7'
					| 'RULE_144'
					| 'REG_D_506_B'
					| 'REG_D_506_C'
					| 'REG_D_506'
					| 'REG_D_505'
					| 'REG_D_504'
					| 'REG_S'
					| 'REG_A_TIER_1'
					| 'REG_A_TIER_2'
					| 'REG_CF'
					| 'SECTION_756'
					| 'SCHEDULE_11A'
					| 'NON_US'
					| 'OTHER'
					| 'SMALL_SCALE'
					| 'SOPHISTICATED'
					| 'SENIOR_MANAGEMENT';
			};
			/** The vesting details of the option grant. */
			vesting?: {
				/** The template id of the vesting schedule. */
				templateId?: string;
				/** The effective start date of vesting. */
				startDate?: {
					/** Year of date. Use 0 if specifying a date without a year. */
					year?: number;
					/** Month of year. Use 0 if specifying a year without a month and day. */
					month?: number;
					/** Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a year by itself or a year and month where the day is not significant. */
					day?: number;
				};
				/** Details of accelerated vesting of the draft option grant. */
				acceleration?: {
					/** The name of the acceleration vesting. */
					name: string;
					/** Detailed terms of accelerated vesting of the draft option grant. */
					terms: string;
				};
			};
			/** Additional notes about the option grant. */
			notes?: string;
			/** A custom identifier for the draft option grant. */
			customLabel?: string;
			/** The board approval status for the draft option grant. */
			boardApproval?: 'BOARD_APPROVAL_NOT_APPROVED' | 'BOARD_APPROVAL_APPROVED';
			/** The board approval date for the draft option grant. Only provide if the board_approval status is approved. */
			boardApprovalDate?: {
				/** Year of date. Use 0 if specifying a date without a year. */
				year?: number;
				/** Month of year. Use 0 if specifying a year without a month and day. */
				month?: number;
				/** Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a year by itself or a year and month where the day is not significant. */
				day?: number;
			};
			/** The grant date for the draft option grant. */
			grantDate?: {
				/** Year of date. Use 0 if specifying a date without a year. */
				year?: number;
				/** Month of year. Use 0 if specifying a year without a month and day. */
				month?: number;
				/** Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a year by itself or a year and month where the day is not significant. */
				day?: number;
			};
			/** The expiration date for the draft option grant. */
			expirationDate?: {
				/** Year of date. Use 0 if specifying a date without a year. */
				year?: number;
				/** Month of year. Use 0 if specifying a year without a month and day. */
				month?: number;
				/** Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a year by itself or a year and month where the day is not significant. */
				day?: number;
			};
			/** The exercise periods for the draft option grant. */
			exercisePeriods?: {
				/** The quantity of "periods" (days, months or years) after voluntary termination that the stakeholder has to exercise their options. */
				voluntaryTerminationCount?: number;
				/** The unit of time for the voluntary termination period. */
				voluntaryTerminationPeriod?:
					| 'EXERCISE_PERIOD_DAY'
					| 'EXERCISE_PERIOD_MONTH'
					| 'EXERCISE_PERIOD_YEAR';
				/** The quantity of "periods" (days, months or years) after involuntary termination that the stakeholder has to exercise their options. */
				involuntaryTerminationCauseCount?: number;
				/** The unit of time for the involuntary termination cause period. */
				involuntaryTerminationCausePeriod?:
					| 'EXERCISE_PERIOD_DAY'
					| 'EXERCISE_PERIOD_MONTH'
					| 'EXERCISE_PERIOD_YEAR';
				/** The quantity of "periods" (days, months or years) after involuntary termination that the stakeholder has to exercise their options. */
				involuntaryTerminationCount?: number;
				/** The unit of time for the involuntary termination period. */
				involuntaryTerminationPeriod?:
					| 'EXERCISE_PERIOD_DAY'
					| 'EXERCISE_PERIOD_MONTH'
					| 'EXERCISE_PERIOD_YEAR';
				/** The quantity of "periods" (days, months or years) after death that the stakeholder has to exercise their options. */
				deathExerciseCount?: number;
				/** The unit of time for the death exercise period. */
				deathExercisePeriod?:
					| 'EXERCISE_PERIOD_DAY'
					| 'EXERCISE_PERIOD_MONTH'
					| 'EXERCISE_PERIOD_YEAR';
				/** The quantity of "periods" (days, months or years) after disability that the stakeholder has to exercise their options. */
				disabilityExerciseCount?: number;
				/** The unit of time for the disability exercise period. */
				disabilityExercisePeriod?:
					| 'EXERCISE_PERIOD_DAY'
					| 'EXERCISE_PERIOD_MONTH'
					| 'EXERCISE_PERIOD_YEAR';
				/** The quantity of "periods" (days, months or years) after retirement that the stakeholder has to exercise their options. */
				retirementExerciseCount?: number;
				/** The unit of time for the retirement exercise period. */
				retirementExercisePeriod?:
					| 'EXERCISE_PERIOD_DAY'
					| 'EXERCISE_PERIOD_MONTH'
					| 'EXERCISE_PERIOD_YEAR';
			};
			/** Optional documents that are relevant to a draft option grant. */
			documents?: {
				/** Details about the form of option agreement. */
				formOfOptionAgreement?: {
					/** The file identifier of the document. Files must be uploaded first through the Upload File (https://docs.carta.com/carta/reference/v1alpha1filesuploadfile) endpoint before their file identifiers can be referenced here. */
					fileId?: string;
				};
				/** Details about the form of exercise agreement. */
				formOfExerciseAgreement?: {
					/** The file identifier of the document. Files must be uploaded first through the Upload File (https://docs.carta.com/carta/reference/v1alpha1filesuploadfile) endpoint before their file identifiers can be referenced here. */
					fileId?: string;
				};
				/** Details about the equity incentive plan. */
				equityIncentivePlan?: {
					/** The file identifier of the document. Files must be uploaded first through the Upload File (https://docs.carta.com/carta/reference/v1alpha1filesuploadfile) endpoint before their file identifiers can be referenced here. */
					fileId?: string;
				};
				/** Details about other additional documents. Max of 100 items. */
				additionalDocuments?: Array<{
					/** The file identifier of the document. Files must be uploaded first through the Upload File (https://docs.carta.com/carta/reference/v1alpha1filesuploadfile) endpoint before their file identifiers can be referenced here. */
					fileId?: string;
				}>;
			};
		};
	};
	'issuers.createSecondaryTransaction': {
		/** The identifier of the issuer the secondary transaction is recorded under. Every security in `securities` must belong to it. */
		issuerId: string;
		/** Your own reference for this trade, unique within Carta. Stored verbatim and echoed back on every response so you can reconcile against your records. Carta's identifier for the transaction is `secondaryTransactionId`. Resending the same reference on create is how Carta recognises a retry: it answers `409`, naming the transaction the reference already created when that transaction belongs to this... */
		externalReferenceId: string;
		/** The issuer's right-of-first-refusal decision: its outcome, when it was made and who made it. The outcome carries the transfer versus repurchase distinction. The issuer sees all three before approving the cap-table update. */
		rightOfFirstRefusal: {
			/** The issuer's right-of-first-refusal outcome. `EXERCISED_BY_COMPANY` drives the repurchase path; `WAIVED` and `EXERCISED_BY_STAKEHOLDER` drive the transfer path. */
			outcome: 'WAIVED' | 'EXERCISED_BY_COMPANY' | 'EXERCISED_BY_STAKEHOLDER';
			/** When the issuer decided `outcome`, as an RFC 3339 UTC timestamp, returned as you sent it. Must not be in the future. */
			decidedAt: string;
			/** Who decided `outcome` on the issuer's behalf, as free text — for example a name and title. Trimmed of leading and trailing whitespace, and a blank value is rejected, so what you read back is the trimmed value. */
			decidedByName: string;
		};
		/** The buyer receiving the securities. Required when `rightOfFirstRefusal.outcome` is `WAIVED` or `EXERCISED_BY_STAKEHOLDER`; omit for `EXERCISED_BY_COMPANY`, where the issuer is the counterparty. Drives stakeholder creation in Carta where the buyer does not already exist. */
		buyerInformation?: {
			/** The buyer's first name. Required for an individual buyer; omit for an entity. */
			firstName?: string;
			/** The buyer's last name. Required for an individual buyer; omit for an entity. */
			lastName?: string;
			/** The buyer's entity name, in lieu of first and last name. Required for a non-individual buyer. */
			entityName?: string;
			/** The buyer's email address. Also the match key: an existing stakeholder with this email on the issuer is reused rather than duplicated. */
			email: string;
		};
		/** The sale price for ONE share, applied to every entry in `securities`. Carta records each line's proceeds as price times quantity and the transaction total as the sum of those lines, so no total is sent. `currencyCode` must be USD for V1; any other value is rejected. */
		pricePerShare: {
			/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
			currencyCode?: CartaJsonValue;
			/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
			amount?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string;
			};
		};
		/** The securities being sold, one entry per security. Every entry must belong to `issuerId`, and no security may appear twice. For an option grant Carta derives the resulting certificate from the grant by cashless exercise. On read, each entry also carries its settlement outcome and — for option grants once the issuer has approved option cost — its tax reference. */
		securities: Array<{
			/** The kind of security, lowercase on the wire: "option_grant" or "certificate". */
			securityType: string;
			/** The identifier of the option grant or certificate, as returned by the holdings read endpoints. */
			securityId: string;
			/** Which tax pool of an option grant is being sold, uppercase on the wire: "ISO" or "NSO". Option grants only; rejected for a certificate. Required when the grant is an ISO/NSO split, optional otherwise. Absent for a certificate. */
			stockOptionType?: string;
			/** The number of shares being sold for this security. Whole shares only; a fractional quantity is rejected. */
			quantity: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string;
			};
		}>;
	};
	'issuers.finalizeSecondaryTransaction': {
		/** The identifier of the issuer the transaction belongs to. */
		issuerId: string;
		/** Carta's identifier for the secondary transaction to finalize, as returned by Create Secondary Transaction. This advances an existing transaction; it does not create one. */
		secondaryTransactionId: string;
		/** The request to the Finalize Secondary Transaction endpoint. The secondary transaction is identified by the path, and the body is empty. */
		body: { [key: string]: CartaJsonValue };
	};
	'issuers.getCapitalizationTable': {
		/** The identifier of the issuer. */
		issuerId: string;
		/** Retrieves the capitalization table as of the given date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
		asOfDate?: string;
	};
	'issuers.getCertificate': {
		/** The identifier of the issuer owning the certificate to retrieve. */
		issuerId: string;
		/** The identifier of the certificate to retrieve. Accepts either the certificate's numeric `id` or its `securityId` UUID, which equals `securityId` on List Transactions. */
		id: string;
	};
	'issuers.getConvertibleNote': {
		/** The identifier of the issuer owning the convertible note to retrieve */
		issuerId: string;
		/** The identifier of the convertible note to retrieve. Accepts either the convertible note's numeric `id` or its `securityId` UUID, which equals `securityId` on List Transactions. */
		id: string;
	};
	'issuers.getDraftOptionGrant': {
		/** The identifier of the issuer of the grant. */
		issuerId: string;
		/** The identifier of the draft option grant set that contains the requested draft option grant. */
		draftOptionGrantSetId: string;
		/** The identifier of the requested draft option grant. */
		draftOptionGrantId: string;
	};
	'issuers.getIssuer': {
		/** The identifier of the issuer to retrieve. */
		id: string;
	};
	'issuers.getOptionGrant': {
		/** The identifier of the issuer that issued the option grant. */
		issuerId: string;
		/** The identifier of the option grant to retrieve. Accepts either the option grant's numeric `id` or its `securityId` UUID, which equals `securityId` on List Transactions. */
		id: string;
	};
	'issuers.getPhantom': {
		/** The identifier of the issuer that issued the phantom. */
		issuerId: string;
		/** The identifier of the phantom to retrieve. Accepts either the phantom's numeric `id` or its `securityId` UUID, which equals `securityId` on List Transactions. */
		id: string;
	};
	'issuers.getPiu': {
		/** The identifier of the issuer that issued the PIU. */
		issuerId: string;
		/** The identifier of the PIU to retrieve. Accepts either the PIU's numeric `id` or its `securityId` UUID, which equals `securityId` on List Transactions. */
		id: string;
	};
	'issuers.getRestrictedStockAward': {
		/** The identifier of the issuer owning the restricted stock award to retrieve. */
		issuerId: string;
		/** The identifier of the restricted stock award to retrieve. Accepts either the restricted stock award's numeric `id` or its `securityId` UUID, which equals `securityId` on List Transactions. */
		id: string;
	};
	'issuers.getRestrictedStockUnit': {
		/** The identifier of the issuer owning the restricted stock unit to retrieve. */
		issuerId: string;
		/** The identifier of the restricted stock unit to retrieve. Accepts either the restricted stock unit's numeric `id` or its `securityId` UUID, which equals `securityId` on List Transactions. */
		id: string;
	};
	'issuers.getSecondaryTransaction': {
		/** The identifier of the issuer the transaction belongs to. */
		issuerId: string;
		/** Carta's identifier for the transaction to retrieve, as returned by Create Secondary Transaction. */
		secondaryTransactionId: string;
	};
	'issuers.getStakeholder': {
		/** The identifier of the issuer owning the stakeholder to retrieve. */
		issuerId: string;
		/** The identifier of the stakeholder to retrieve. Accepts either the stakeholder's `id` or its `uuid`, which equals `stakeholderId` on List Transactions. */
		id: string;
	};
	'issuers.getStakeholderCapitalizationTable': {
		/** The identifier of the issuer whose stakeholder capitalization table is being retrieved. */
		issuerId: string;
		/** Retrieve stakeholder capitalization table state as of given `as_of_date`. Format: 'YYYY-MM-DD' Retrieve stakeholder capitalization table state as of given `asOfDate`, specified as an ISO-8601 calendar date (https://en.wikipedia.org/wiki/ISO_8601) in the format of 'YYYY-MM-DD'. */
		asOfDate?: string;
		/** The maximum number of StakeholderGroups to return. The service may return fewer than this value. If unspecified, at most 25 StakeholderGroups will be returned. The maximum value is 100; values above 100 will be coerced to 100. */
		pageSize?: number;
		/** A page token, received from a previous Get Stakeholder Capitalization Table call. Provide this token to retrieve the subsequent page. When paginating, all other parameters provided to `GetStakeholderCapitalizationTable` must match the call that received the page token. */
		pageToken?: string;
	};
	'issuers.getStakeholderEquitySummary': {
		/** The identifier of the issuer. */
		issuerId: string;
		/** The identifier of the stakeholder. */
		stakeholderId: string;
		/** Return the equity summary as of this date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. Defaults to today when omitted. */
		asOfDate?: string;
		/** When true, canceled securities are included in exercised and settled quantity totals. Canceled securities are always excluded from total, vested, and outstanding quantities. Defaults to false. */
		includeCanceled?: boolean;
	};
	'issuers.getStockSplitAssetChanges': {
		/** The identifier of the issuer that owns the securities. */
		issuerId: string;
		/** The securities to check for stock-split-driven changes. At most 1000 securities may be provided per request. */
		securities: Array<{
			/** The kind of security, lowercase on the wire: "option_grant" or "certificate". */
			securityType: string;
			/** The internal integer identifier of the security, encoded as a decimal string (e.g. "12345") — not a UUID. */
			securityId: string;
		}>;
		/** The reference time. Only stock splits that occurred after this time are considered. Provide the `asOf` value from a previous response rather than a time from your own clock. */
		since: {
			value?: string;
		};
	};
	'issuers.getWarrant': {
		/** The identifier of the issuer owning the warrant to retrieve. */
		issuerId: string;
		/** The identifier of the warrant to retrieve. Accepts either the warrant's numeric `id` or its `securityId` UUID, which equals `securityId` on List Transactions. */
		id: string;
	};
	'issuers.listCertificates': {
		/** The identifier of the issuer owning the certificates to retrieve. */
		issuerId: string;
		/** The maximum number of certificates to return. The service may return fewer than this value. If unspecified, at most 25 funds will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Certificates response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `certificates` must match the call that provided the page token. */
		pageToken?: string;
		/** Return certificates that were last modified on or after this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeAfter?: string;
		/** Return certificates that were last modified on or before this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeBefore?: string;
	};
	'issuers.listConvertibleNotes': {
		/** The identifier of the issuer owning the convertible notes to retrieve. */
		issuerId: string;
		/** The maximum number of convertible notes to return. The service may return fewer than this value. If unspecified, at most 25 convertible notes will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous `ListConvertibleNotes` response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListConvertibleNotes` must match the call that provided the page token. */
		pageToken?: string;
	};
	'issuers.listFairMarketValues': {
		/** The identifier of the issuer whose fair market values are being retrieved. */
		issuerId: string;
		/** The maximum number of fair market values to return. The service may return fewer than this value. If unspecified, at most 25 fair market values will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Fair Market Values response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'issuers.listInterests': {
		/** The identifier of the issuer that issued the interests. */
		issuerId: string;
		/** Retrieves the interests as of the given date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
		asOfDate?: string;
		/** The maximum number of interests to return. The service may return fewer than this value. If unspecified, at most 100 interests will be returned. The maximum value is 100; values above 100 will be coerced to 100. */
		pageSize?: number;
		/** The page token received from a previous List Interests call. Provide this token to retrieve the subsequent page. When paginating, all other parameters provided to List Interests must match the call that received the page token. */
		pageToken?: string;
	};
	'issuers.listIssuers': {
		/** The maximum number of issuers to return. The service may return fewer than this value. If unspecified, at most 25 issuers will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Issuers response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'issuers.listOptionExercises': {
		/** The identifier of the issuer that issued the option exercises to retrieve. */
		issuerId: string;
		/** The maximum number of option exercises to return. The service may return fewer than this value. If unspecified, at most 25 option exercises will be returned. The maximum value is 100; values above 100 will be coerced to 100. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Option Exercises response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `optionGrants` must match the call that provided the page token. */
		pageToken?: string;
	};
	'issuers.listOptionGrants': {
		/** The identifier of the issuer that issued the option grants to retrieve. */
		issuerId: string;
		/** The maximum number of option grants to return. The service may return fewer than this value. If unspecified, at most 25 funds will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Option Grants response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `optionGrants` must match the call that provided the page token. */
		pageToken?: string;
		/** Return option grants that were last modified on or after this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeAfter?: string;
		/** Return option grants that were last modified on or before this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeBefore?: string;
	};
	'issuers.listPhantoms': {
		/** The identifier of the issuer that issued the phantoms to retrieve. */
		issuerId: string;
		/** The maximum number of phantoms to return. The service may return fewer than this value. If unspecified, at most 25 phantoms will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Phantoms response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to List Phantoms must match the call that provided the page token. */
		pageToken?: string;
		/** Return phantoms that were last modified on or after this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeAfter?: string;
		/** Return phantoms that were last modified on or before this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeBefore?: string;
	};
	'issuers.listPius': {
		/** The identifier of the issuer that issued the PIUs to retrieve. */
		issuerId: string;
		/** The maximum number of PIUs to return. The service may return fewer than this value. If unspecified, at most 25 PIUs will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List PIUs response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to List PIUs must match the call that provided the page token. */
		pageToken?: string;
		/** Return PIUs that were last modified on or after this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeAfter?: string;
		/** Return PIUs that were last modified on or before this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeBefore?: string;
	};
	'issuers.listPointsOfContact': {
		/** The identifier of the issuer whose points of contact are being retrieved. */
		issuerId: string;
	};
	'issuers.listRestrictedStockAwards': {
		/** The identifier of the issuer owning the restricted stock awards to retrieve. */
		issuerId: string;
		/** The maximum number of restricted stock awards to return. The service may return fewer than this value. If unspecified, at most 25 funds will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Restricted Stock Awards response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `restrictedStockAwards` must match the call that provided the page token. */
		pageToken?: string;
		/** Return restricted stock awards that were last modified on or after this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeAfter?: string;
		/** Return restricted stock awards that were last modified on or before this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeBefore?: string;
	};
	'issuers.listRestrictedStockUnits': {
		/** The identifier of the issuer owning the restricted stock units to retrieve. */
		issuerId: string;
		/** The maximum number of restricted stock units to return. The service may return fewer than this value. If unspecified, at most 25 funds will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Restricted Stock Units response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `restrictedStockUnits` must match the call that provided the page token. */
		pageToken?: string;
		/** Return restricted stock units that were last modified on or after this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeAfter?: string;
		/** Return restricted stock units that were last modified on or before this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeBefore?: string;
	};
	'issuers.listSars': {
		/** The identifier of the issuer that issued the SARs to retrieve. */
		issuerId: string;
		/** The maximum number of SARs to return. The service may return fewer than this value. If unspecified, at most 25 SARs will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List SARs response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to List SARs must match the call that provided the page token. */
		pageToken?: string;
		/** Return SARs that were last modified on or after this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeAfter?: string;
		/** Return SARs that were last modified on or before this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeBefore?: string;
	};
	'issuers.listShareClasses': {
		/** The identifier of the issuer that has issued the share classes to retrieve. */
		issuerId: string;
		/** Retrieve share classes as of the given date. Expected format for this date is ISO 8601 complete calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates); i.e., 'YYYY-MM-DD' Retrieves share classes as of the given date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
		asOfDate?: string;
		/** The maximum number of share classes to return. The service may return fewer than this value. If unspecified, at most 25 share classes will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Share Classes response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'issuers.listStakeholders': {
		/** The identifier of the issuer owning the stakeholders to retrieve. */
		issuerId: string;
		/** The maximum number of stakeholders to return. The service may return fewer than this value. If unspecified, at most 25 stakeholders will be returned. The maximum value is 100; values above 100 will be coerced to 100. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Stakeholders response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'issuers.listTransactions': {
		/** The identifier of the issuer whose transactions to retrieve. */
		issuerId: string;
		/** The maximum number of securities (with their transactions) to return. The service may return fewer than this value. If unspecified, at most 50 securities will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous response. Provide this to retrieve the subsequent page. When paginating, all other parameters must match the call that provided the page token. */
		pageToken?: string;
		/** The security type to filter transactions by. Required. Supported values: - `option` — option grant transactions (issuance, exercises, cancellation) - `rsu` — restricted stock unit award transactions (issuance, settlements, cancellation) - `rsa` — restricted stock award transactions (issuance, cancellation) - `certificate` — certificate transactions (issuance, cancellation) - `warrant` — warrant... */
		type:
			| 'option'
			| 'rsu'
			| 'rsa'
			| 'certificate'
			| 'warrant'
			| 'convertible'
			| 'piu'
			| 'sar'
			| 'phantom';
	};
	'issuers.listVestingScheduleTemplates': {
		/** The identifier of the issuer that has issued the share classes to retrieve. */
		issuerId: string;
		/** The maximum number of vesting schedule templates to return. The service may return fewer than this value. If unspecified, at most 25 vesting schedule templates will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Vesting Schedule Templates response. Provide this to retrieve the subsequent page. When paginating, all other parameters must be kept consistent with those used in the request where the page token was obtained. */
		pageToken?: string;
	};
	'issuers.listWarrants': {
		/** The identifier of the issuer owning the warrants to retrieve. */
		issuerId: string;
		/** The maximum number of warrants to return. The service may return fewer than this value. If unspecified, at most 25 warrants will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous `ListWarrants` response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListWarrants` must match the call that provided the page token. */
		pageToken?: string;
	};
	'issuers.updateMoneyMovement': {
		/** The identifier of the issuer that issued the option exercises to update money movement information for. */
		issuerId: string;
		/** The identifier of the option exercise to update money movement information for. */
		exerciseId: string;
		/** The money movement information to update. */
		moneyMovement?: {
			/** The date and time at which funds for the total cost of the exercise were received. */
			completionDate?: {
				value?: string;
			};
		};
	};
	'issuers.updateTaxWithholding': {
		/** The identifier of the issuer that issued the option exercises to update tax withholding information for. */
		issuerId: string;
		/** The identifier of the option exercise to update tax withholding information for. */
		exerciseId: string;
		/** The tax withholdings information to update. */
		taxWithholdings?: Array<{
			/** The name of the tax withholding line item. */
			name?: string;
			/** The tax witholding percentage rate for the specified jurisdiction. */
			rate?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string;
			};
			/** The tax to withhold for the specified jurisdiction. */
			taxes?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string;
				};
			};
			/** The jurisdiction for which the tax withholding is calculated. */
			jurisdiction?: {
				/** The city used to calculate tax withholding. */
				city?: string;
				/** The country subdivision used to calculate tax withholding. */
				countrySubdivision?: {
					value?: string;
				};
				/** The country used to calculate tax withholding. */
				country?: {
					value?: string;
				};
			};
		}>;
	};
	'openCapTables.getOpenCapTable': {
		/** The open cap table's id */
		id: string;
	};
	'openCapTables.uploadOpenCapTable': {
		/** The HTTP Content-Type header value specifying the content type of the body. */
		contentType?: string;
		/** The HTTP request/response body as raw binary. */
		data?: string;
		/** Application specific response metadata. Must be set in the first response for streaming APIs. */
		extensions?: Array<{
			/** A URL/resource name that uniquely identifies the type of the serialized protocol buffer message. This string must contain at least one "/" character. The last segment of the URL's path must represent the fully qualified name of the type (as in `path/google.protobuf.Duration`). The name should be in a canonical form (e.g., leading "." is not accepted). In practice, teams usually precompile into ... */
			'@type'?: string;
		}>;
	};
	'portfolios.downloadFundInvestmentDocument': {
		/** The ID of the portfolio holding the fund investment document. */
		portfolioId: string;
		/** The ID of the fund investment document to download. */
		documentId: string;
	};
	'portfolios.getCertificate': {
		/** The identifier of the portfolio holding the certificate to retrieve. */
		portfolioId: string;
		/** The identifier of the issuer that has issued the certificate. */
		issuerId: string;
		/** The identifier of the certificate to retrieve. */
		certificateId: string;
	};
	'portfolios.getConvertibleNote': {
		/** The identifier of the portfolio holding the convertible note to retrieve. */
		portfolioId: string;
		/** The identifier of the issuer owning the convertible note to retrieve */
		issuerId: string;
		/** The identifier of the convertible note to retrieve. */
		id: string;
	};
	'portfolios.getFairMarketValue': {
		/** The identifier of the portfolio with holdings from the issuer whose fair market value is being retrieved. */
		portfolioId: string;
		/** The identifier of the issuer whose fair market value is being retrieved. */
		issuerId: string;
	};
	'portfolios.getOptionGrant': {
		/** The identifier of the portfolio holding the option grant. */
		portfolioId: string;
		/** The identifier of the issuer that has issued the option grant. */
		issuerId: string;
		/** The identifier of the option grant to retrieve. */
		optionGrantId: string;
	};
	'portfolios.getPortfolio': {
		/** The identifier of the portfolio to retrieve. */
		portfolioId: string;
	};
	'portfolios.getRestrictedStockAward': {
		/** The identifier of the portfolio holding the restricted stock award to retrieve. */
		portfolioId: string;
		/** The identifier of the issuer that has issued the restricted stock award to retrieve. */
		issuerId: string;
		/** The identifier of the restricted stock award to retrieve. */
		restrictedStockAwardId: string;
	};
	'portfolios.getRestrictedStockUnit': {
		/** The identifier of the portfolio holding the restricted stock unit to retrieve. */
		portfolioId: string;
		/** The identifier of the issuer that has issued the restricted stock unit to retrieve. */
		issuerId: string;
		/** The identifier of the restricted stock unit to retrieve. */
		restrictedStockUnitId: string;
	};
	'portfolios.listCertificates': {
		/** The identifier of the portfolio holding the certificates to retrieve. */
		portfolioId: string;
		/** The identifier of the issuer that has issued the certificates to retrieve. */
		issuerId: string;
		/** The maximum number of certificates to return. The service may return fewer than this value. If unspecified, at most 25 certificates will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Certificates response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `certificates` must match the call that provided the page token. */
		pageToken?: string;
		/** Return certificates that were last modified on or after this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeAfter?: string;
		/** Return certificates that were last modified on or before this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeBefore?: string;
	};
	'portfolios.listConvertibleNotes': {
		/** The identifier of the portfolio holding the convertible note to retrieve. */
		portfolioId: string;
		/** The identifier of the issuer owning the convertible notes to retrieve. */
		issuerId: string;
		/** The maximum number of convertible notes to return. The service may return fewer than this value. If unspecified, at most 25 convertible notes will be returned. The maximum value is 100; values above 100 will be coerced to 100. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous `ListConvertibleNotes` response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListConvertibleNotes` must match the call that provided the page token. */
		pageToken?: string;
	};
	'portfolios.listFundInvestmentDocuments': {
		/** The ID of the portfolio for which to retrieve fund investment documents. */
		portfolioId: string;
		/** The page token received from a previous List Fund Documents call. Provide this token to retrieve the subsequent page. When paginating, all other parameters provided to List Fund Documents must match the call that received the page token. */
		pageToken?: string;
		/** The maximum number of fund investment documents to return. The service may return fewer than this value. If unspecified, at most 25 documents will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** The ID of the fund for which to retrieve fund investment documents. */
		fundId?: string;
		/** Return fund documents with effective dates on or after this date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
		effectiveDateAfter?: string;
		/** Return fund documents with effective dates on or before this date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
		effectiveDateBefore?: string;
		/** Return fund documents with shared dates on or after this date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
		sharedDateAfter?: string;
		/** Return fund documents with shared dates on or before this date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
		sharedDateBefore?: string;
	};
	'portfolios.listOptionGrants': {
		/** The identifier of the portfolio holding the option grants to retrieve. */
		portfolioId: string;
		/** The identifier of the issuer that has issued the option grants to retrieve. */
		issuerId: string;
		/** The maximum number of option grants to return. The service may return fewer than this value. If unspecified, at most 25 option grants will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Option Grants response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `optionGrants` must match the call that provided the page token. */
		pageToken?: string;
		/** Return option grants that were last modified on or after this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeAfter?: string;
		/** Return option grants that were last modified on or before this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeBefore?: string;
	};
	'portfolios.listPortfolioIssuers': {
		/** The identifier of the portfolio whose issuers are to be retrieved. */
		portfolioId: string;
		/** The maximum number of issuers to return. The service may return fewer than this value. If unspecified, at most 25 issuers will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Portfolio Issuers response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `issuers` must match the call that provided the page token. */
		pageToken?: string;
	};
	'portfolios.listPortfolios': {
		/** The maximum number of portfolios to return. The service may return fewer than this value. If unspecified, at most 25 portfolios will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Portfolios response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `portfolios` must match the call that provided the page token. */
		pageToken?: string;
	};
	'portfolios.listRestrictedStockAwards': {
		/** The identifier of the portfolio holding the restricted stock awards to retrieve. */
		portfolioId: string;
		/** The identifier of the issuer that has issued the restricted stock awards to retrieve. */
		issuerId: string;
		/** he maximum number of restricted stock awards to return. The service may return fewer than this value. If unspecified, at most 25 restricted stock awards will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token received as `nextPageToken` in a previous List Restricted Stock Awards response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `restrictedStockAwards` must match the call that provided the page token. */
		pageToken?: string;
		/** Return restricted stock awards that were last modified on or after this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeAfter?: string;
		/** Return restricted stock awards that were last modified on or before this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeBefore?: string;
	};
	'portfolios.listRestrictedStockUnits': {
		/** The identifier of the portfolio holding the restricted stock units to retrieve. */
		portfolioId: string;
		/** The identifier of the issuer that has issued the restricted stock units to retrieve. */
		issuerId: string;
		/** The maximum number of restricted stock units to return. The service may return fewer than this value. If unspecified, at most 25 restricted stock units will be returned. The maximum value is 50; values above 50 will be coerced to 50. */
		pageSize?: number;
		/** A page token, received from a previous `ListRestrictedStockUnits` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListRestrictedStockUnits` must match the call that provided the page \ token. */
		pageToken?: string;
		/** Return restricted stock units that were last modified on or after this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeAfter?: string;
		/** Return restricted stock units that were last modified on or before this date and time. Uses UTC and is specified in ISO 8601 format (https://en.wikipedia.org/wiki/ISO_8601), i.e. 'YYYY-MM-DDThh:mm:ssZ'. */
		lastModifiedDatetimeBefore?: string;
	};
	'portfolios.listSecurityTransactions': {
		/** The portfolio id of the portfolio for which security transactions are to be retrieved. */
		portfolioId: string;
		/** The identifier of the issuer for which security transactions are to be retrieved. */
		issuerId: string;
		/** The maximum number of security transactions to return. The service may return fewer than this value. If unspecified, at most 50 security transactions will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000. */
		pageSize?: number;
		/** A URL-encoded page token received as `nextPageToken` in a previous List Security Transactions response. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `securityTransactions` must match the call that provided the page token. */
		pageToken?: string;
	};
	'user.getCurrentUser': { [key: string]: CartaJsonValue };
};

export type CartaOperationOutputs = {
	'compensation.getCompensationBenchmarkAttributes': {
		/** Context on the benchmark version of the benchmarks being returned. May differ by corporation. */
		benchmarksMetadata?: {
			/** The datetime that these benchmarks were first released in Carta. */
			benchmarksVersionDatetime?: {
				value?: string | null;
			} | null;
		} | null;
		/** The compensation types that the benchmarks can be segmented by. */
		compensationTypes?: Array<string> | null;
		/** The industries supported by the benchmarks. */
		industries?: Array<string> | null;
		/** The percentiles supported by the benchmarks. */
		percentiles?: Array<string> | null;
		/** The peer groups that the benchmarks are segmented by. */
		postMoneyValuationBuckets?: Array<string> | null;
		/** The locations the benchmarks can be geo-adjusted by. */
		geoAdjustmentLocations?: Array<string> | null;
		/** The jobs that the benchmarks can be segmented by. */
		jobs?: Array<{
			/** The job area that the underlying data is segmented by. */
			jobArea?: string | null;
			/** The job specialization that the underlying data is segmented by. */
			jobSpecialization?: string | null;
			/** The job levels that the underlying data is segmented by. */
			jobLevels?: Array<string> | null;
		}> | null;
	};
	'compensation.getCompensationBenchmarks': {
		/** Context about the access of a given corporation. */
		access?: {
			/** The access level of a given corporation. */
			accessLevel?: string | null;
			/** Details about the access level of a given corporation. */
			accessReason?: string | null;
		} | null;
		/** Context on the benchmark version of the benchmarks being returned. May differ by corporation. */
		benchmarksMetadata?: {
			/** The datetime that these benchmarks were first released in Carta. */
			benchmarksVersionDatetime?: {
				value?: string | null;
			} | null;
		} | null;
		/** The compensation benchmarks. */
		benchmarks?: Array<{
			/** The company valuation bucket that the underlying data is segmented by. */
			postMoneyValuationBucket?: string | null;
			/** The industry that the underlying data is segmented by. */
			industry?: string | null;
			/** The location used to geo-adjust the benchmarks. Note that a company may have location-based pay settings in their Carta Total Compensation compensation plan which may override the requested value. */
			geoAdjustmentLocation?: string | null;
			/** The job area that the underlying data is segmented by. */
			jobArea?: string | null;
			/** The job specialization that the underlying data is segmented by. An empty job specialization denotes the benchmark for the roll-up job area. */
			jobSpecialization?: string | null;
			/** The job level that the underlying data is segmented by. */
			jobLevel?: string | null;
			/** The benchmark values for this segment of data. */
			benchmarkValues?: Array<{
				/** The compensation type of the benchmark. */
				compensationType?: string | null;
				/** The percentile of the benchmark. For example: "P25" represents the 25th percentile. */
				percentile?: string | null;
				/** The ordinal value of the benchmark. "SALARY" and "TOTAL_CASH" are annual values in US dollars (USD). "EQUITY_AS_FULLY_DILUTED_PERCENT" is represented as a annual grant value between 0 and 100: 1 represents 1%. For CEO Founder benchmarks, this value represents total ownership instead of an annual grant value. */
				benchmark?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the Get Compensation Benchmarks response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'corporations.listCorporations': {
		corporations?: Array<{
			/** The identifier of the corporation. */
			id?: string | null;
			/** The legal name of the corporation. */
			legalName?: string | null;
			/** The operating, or doing business as (DBA), name of the corporation. */
			doingBusinessAsName?: string | null;
			/** The URL of the corporation’s website. */
			website?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Corporations response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'draftIssuers.createDraftIssuer':
		| {
				/** The top-level object defining the draft issuer. */
				draftIssuer?: {
					/** The identifier of the draft issuer. Ignored if submitted in a Create Draft Issuer request. */
					id?: string | null;
					/** Details about the draft issuer, including name, address, and contact information. */
					details?: {
						/** The name of the issuer. */
						name?: string | null;
						/** Issuer's country of incorporation, specified as a two-letter country code per the ISO 3166-1 alpha-2 (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) standard. */
						countryOfIncorporation?: {
							value?: string | null;
						} | null;
						/** Issuer's currency specified according to the ISO 4217 (https://en.wikipedia.org/wiki/ISO_4217) standard. Applies to the share class `par_value` and certificate `cash_paid` and `price_per_share` and `transferred_ip_value` fields. */
						currency?: {
							value?: string | null;
						} | null;
						/** The URL of the issuer's website. */
						website?: string | null;
						/** A flag to represent whether the issuer is a LLC or not. Defaults to false. */
						llc?: boolean | null;
						/** The issuer's Employer Identification Number (EIN). Required if the `countryOfIncorporation` is 'US'. */
						employerIdentificationNumber?: string | null;
						/** The issuer's 'doing business as' (DBA) name. */
						doingBusinessAs?: string | null;
						/** The issuer's industry. */
						industry?: string | null;
						/** ISO 3166-2 (https://en.wikipedia.org/wiki/ISO_3166-2) code identifying the principal subdivision of the issuer's `countryOfIncorporation`. Only required if the issuer is incorporated in the United States (`draftIssuer.details.dateOfIncorporation` is set and `draftIssuer.details.countryOfIncorporation.value` is 'US'). */
						stateOfIncorporation?: {
							value?: string | null;
						} | null;
						/** The issuer's date of incorporation. Must be provided if the issuer is incorporated. */
						dateOfIncorporation?: {
							value?: string | null;
						} | null;
						/** The address of the issuer. */
						address?: {
							/** Address line 1 */
							line1?: string | null;
							/** Address line 2 */
							line2?: string | null;
							/** Address line 3 */
							line3?: string | null;
							/** City, district, suburb, town, village, etc. */
							city?: string | null;
							/** State, county, province, territory, region, etc. specified as an ISO 3166-2 code (https://en.wikipedia.org/wiki/ISO_3166-2). Only required if the country is the United States. */
							countrySubdivision?: {
								value?: string | null;
							} | null;
							/** Country specified as a two-letter country code per the ISO 3166-1 alpha-2 (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) standard. */
							country?: {
								value?: string | null;
							} | null;
							/** Postal or ZIP code */
							postalCode?: string | null;
						} | null;
						/** The issuer's primary contact. */
						primaryContact?: {
							/** The full name of issuer's primary contact. */
							name?: string | null;
							/** The title of issuer's primary contact (e.g., CEO, Founder, Board member). */
							title?: string | null;
							/** The email address of the issuer's the primary contact. */
							email?: string | null;
							/** Output only. The URL to be used by the primary contact to complete their Carta user registration. Clients should redirect the primary contact to this URL to complete their registration. */
							registrationUrl?: string | null;
						} | null;
						/** Optional. The issuer's latest certificate of incorporation (CoI) document. */
						certificateOfIncorporation?: {
							/** File identifier of the certificate of incorporation (CoI) document. The file identifier is returned by the <a href="https://docs.carta.com/carta/reference/v1alpha1filesuploadfile">Upload File</a> endpoint after completing a file upload request. */
							fileId?: string | null;
							/** The certificate of incorporation (CoI) document's effective date. */
							effectiveDate?: {
								value?: string | null;
							} | null;
						} | null;
					} | null;
					/** The draft issuer shares. */
					shareClass?: {
						/** The share class prefix for certificate numbers in certificated shares (e.g., CS in CS-1). */
						prefix?: string | null;
						/** The name of the share class (e.g., Class A Common). */
						name?: string | null;
						/** The type of the share class. */
						type?: string | null;
						/** The par value of the share class. */
						parValue?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** The seniority of the share class. */
						seniority?: number | null;
						/** The number of authorized shares for this share class. */
						authorizedShares?: number | null;
						/** The date when the shares were authorized for this share class. */
						authorizedDate?: {
							value?: string | null;
						} | null;
						/** The certificate (i.e., certificated shares) that belong to this share class. */
						certificates?: Array<{
							/** The number of shares in the certificate. */
							quantity?: number | null;
							/** The date the certificate was issued specified as an ISO 8601 (https://en.wikipedia.org/wiki/ISO_8601) calendar date. If this certificate's share class `authorized_date` is specified, then the `issue_date` must be specified, and the `issue_date` must be on or after the `authorized_date`. */
							issueDate?: {
								value?: string | null;
							} | null;
							/** Rule 144 (https://www.investor.gov/introduction-investing/investing-basics/glossary/securities-act-rule-144) date specified as an ISO 8601 (https://en.wikipedia.org/wiki/ISO_8601) calendar date. */
							rule144Date?: {
								value?: string | null;
							} | null;
							/** The certificate's vesting schedule. */
							vestingSchedule?: {
								/** The name of the vesting schedule. */
								name?: string | null;
								/** The length of the vesting schedule in months. */
								length?: number | null;
								/** The vesting schedule terms. */
								terms?: string | null;
								/** The vesting schedule details. */
								vesting?: {
									/** The frequency of the vesting schedule. */
									frequency?: string | null;
									/** The day on which the vesting schedule starts. */
									onDay?: string | null;
								} | null;
								/** The vesting schedule cliff. */
								cliff?: {
									/** The percentage of the security which vests at the cliff (e.g., a value of 25 represents 25%). */
									cliffPercentage?: {
										/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
										value?: string | null;
									} | null;
									/** Specifies the length of time until the vesting schedule cliff. Combine `cliffValue` and `cliffDuration` to calculate the vesting schedule cliff. E.g., if `cliffValue` is `1` and `cliffDuration` is `YEARS`, then the vesting schedule cliff is one year. */
									cliffValue?: {
										/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
										value?: string | null;
									} | null;
									/** Specifies the unit of time until the vesting schedule cliff. Combine `cliffValue` and `cliffDuration` to calculate the vesting schedule cliff. E.g., if `cliffValue` is `1` and `cliffDuration` is `YEARS`, then the vesting schedule cliff is one year. */
									cliffDuration?: string | null;
								} | null;
							} | null;
							/** The certificate legend description. */
							legend?: string | null;
							/** The certificate's price per share. */
							pricePerShare?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
							/** The cash paid for all shares. */
							cashPaid?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
							/** The description of the acceleration terms. Acceleration terms are related to the shares. */
							accelerationTerms?: string | null;
							/** The certificate stakeholder. */
							stakeholder?: {
								/** The full name of the stakeholder. */
								name?: string | null;
								/** The email address of the stakeholder. */
								email?: string | null;
								/** The relationship of the stakeholder with the issuer. */
								relationship?: string | null;
								/** The type of stakeholder. */
								type?: string | null;
							} | null;
							/** The certificate legend name. */
							legendName?: string | null;
							/** The name of the acceleration terms. Acceleration terms are related to the shares. */
							accelerationTermsName?: string | null;
							/** Optional. File identifier of the certificate's originating purchase agreement (SPA). The file identifier is returned by the <a href="https://docs.carta.com/carta/reference/v1alpha1filesuploadfile">Upload File</a> endpoint after completing a file upload request. A single SPA file can be associated with multiple certificates. */
							stockPurchaseAgreementFileId?: string | null;
							/** The value of IP transferred for all shares. */
							transferredIpValue?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						}> | null;
					} | null;
					/** The identifier of the issuer created as a result of this draft issuer. This is an output-only field and values provided by clients will be ignored when creating draft issuers. */
					resultantIssuerId?: string | null;
					/** The draft issuer operational state. This is an output-only field and values provided by clients will be ignored when creating draft issuers. */
					state?: string | null;
					/** The timestamp of when the draft issuer's `state` transitioned from `ACTIVE` to `TRANSITIONED_TO_ISSUER`. This is an output-only field and values provided by clients will be ignored when creating draft issuers. */
					transitionToIssuerTime?: {
						value?: string | null;
					} | null;
					/** An optional value provided by clients to identify the source of the draft issuer. This is leveraged to drive customer experiences and differentiate between client workflow sources. */
					clientSource?: string | null;
				} | null;
		  }
		| CartaLanded;
	'draftIssuers.getDraftIssuer': {
		/** The top-level object defining the draft issuer. */
		draftIssuer?: {
			/** The identifier of the draft issuer. Ignored if submitted in a Create Draft Issuer request. */
			id?: string | null;
			/** Details about the draft issuer, including name, address, and contact information. */
			details?: {
				/** The name of the issuer. */
				name?: string | null;
				/** Issuer's country of incorporation, specified as a two-letter country code per the ISO 3166-1 alpha-2 (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) standard. */
				countryOfIncorporation?: {
					value?: string | null;
				} | null;
				/** Issuer's currency specified according to the ISO 4217 (https://en.wikipedia.org/wiki/ISO_4217) standard. Applies to the share class `par_value` and certificate `cash_paid` and `price_per_share` and `transferred_ip_value` fields. */
				currency?: {
					value?: string | null;
				} | null;
				/** The URL of the issuer's website. */
				website?: string | null;
				/** A flag to represent whether the issuer is a LLC or not. Defaults to false. */
				llc?: boolean | null;
				/** The issuer's Employer Identification Number (EIN). Required if the `countryOfIncorporation` is 'US'. */
				employerIdentificationNumber?: string | null;
				/** The issuer's 'doing business as' (DBA) name. */
				doingBusinessAs?: string | null;
				/** The issuer's industry. */
				industry?: string | null;
				/** ISO 3166-2 (https://en.wikipedia.org/wiki/ISO_3166-2) code identifying the principal subdivision of the issuer's `countryOfIncorporation`. Only required if the issuer is incorporated in the United States (`draftIssuer.details.dateOfIncorporation` is set and `draftIssuer.details.countryOfIncorporation.value` is 'US'). */
				stateOfIncorporation?: {
					value?: string | null;
				} | null;
				/** The issuer's date of incorporation. Must be provided if the issuer is incorporated. */
				dateOfIncorporation?: {
					value?: string | null;
				} | null;
				/** The address of the issuer. */
				address?: {
					/** Address line 1 */
					line1?: string | null;
					/** Address line 2 */
					line2?: string | null;
					/** Address line 3 */
					line3?: string | null;
					/** City, district, suburb, town, village, etc. */
					city?: string | null;
					/** State, county, province, territory, region, etc. specified as an ISO 3166-2 code (https://en.wikipedia.org/wiki/ISO_3166-2). Only required if the country is the United States. */
					countrySubdivision?: {
						value?: string | null;
					} | null;
					/** Country specified as a two-letter country code per the ISO 3166-1 alpha-2 (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) standard. */
					country?: {
						value?: string | null;
					} | null;
					/** Postal or ZIP code */
					postalCode?: string | null;
				} | null;
				/** The issuer's primary contact. */
				primaryContact?: {
					/** The full name of issuer's primary contact. */
					name?: string | null;
					/** The title of issuer's primary contact (e.g., CEO, Founder, Board member). */
					title?: string | null;
					/** The email address of the issuer's the primary contact. */
					email?: string | null;
					/** Output only. The URL to be used by the primary contact to complete their Carta user registration. Clients should redirect the primary contact to this URL to complete their registration. */
					registrationUrl?: string | null;
				} | null;
				/** Optional. The issuer's latest certificate of incorporation (CoI) document. */
				certificateOfIncorporation?: {
					/** File identifier of the certificate of incorporation (CoI) document. The file identifier is returned by the <a href="https://docs.carta.com/carta/reference/v1alpha1filesuploadfile">Upload File</a> endpoint after completing a file upload request. */
					fileId?: string | null;
					/** The certificate of incorporation (CoI) document's effective date. */
					effectiveDate?: {
						value?: string | null;
					} | null;
				} | null;
			} | null;
			/** The draft issuer shares. */
			shareClass?: {
				/** The share class prefix for certificate numbers in certificated shares (e.g., CS in CS-1). */
				prefix?: string | null;
				/** The name of the share class (e.g., Class A Common). */
				name?: string | null;
				/** The type of the share class. */
				type?: string | null;
				/** The par value of the share class. */
				parValue?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The seniority of the share class. */
				seniority?: number | null;
				/** The number of authorized shares for this share class. */
				authorizedShares?: number | null;
				/** The date when the shares were authorized for this share class. */
				authorizedDate?: {
					value?: string | null;
				} | null;
				/** The certificate (i.e., certificated shares) that belong to this share class. */
				certificates?: Array<{
					/** The number of shares in the certificate. */
					quantity?: number | null;
					/** The date the certificate was issued specified as an ISO 8601 (https://en.wikipedia.org/wiki/ISO_8601) calendar date. If this certificate's share class `authorized_date` is specified, then the `issue_date` must be specified, and the `issue_date` must be on or after the `authorized_date`. */
					issueDate?: {
						value?: string | null;
					} | null;
					/** Rule 144 (https://www.investor.gov/introduction-investing/investing-basics/glossary/securities-act-rule-144) date specified as an ISO 8601 (https://en.wikipedia.org/wiki/ISO_8601) calendar date. */
					rule144Date?: {
						value?: string | null;
					} | null;
					/** The certificate's vesting schedule. */
					vestingSchedule?: {
						/** The name of the vesting schedule. */
						name?: string | null;
						/** The length of the vesting schedule in months. */
						length?: number | null;
						/** The vesting schedule terms. */
						terms?: string | null;
						/** The vesting schedule details. */
						vesting?: {
							/** The frequency of the vesting schedule. */
							frequency?: string | null;
							/** The day on which the vesting schedule starts. */
							onDay?: string | null;
						} | null;
						/** The vesting schedule cliff. */
						cliff?: {
							/** The percentage of the security which vests at the cliff (e.g., a value of 25 represents 25%). */
							cliffPercentage?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
							/** Specifies the length of time until the vesting schedule cliff. Combine `cliffValue` and `cliffDuration` to calculate the vesting schedule cliff. E.g., if `cliffValue` is `1` and `cliffDuration` is `YEARS`, then the vesting schedule cliff is one year. */
							cliffValue?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
							/** Specifies the unit of time until the vesting schedule cliff. Combine `cliffValue` and `cliffDuration` to calculate the vesting schedule cliff. E.g., if `cliffValue` is `1` and `cliffDuration` is `YEARS`, then the vesting schedule cliff is one year. */
							cliffDuration?: string | null;
						} | null;
					} | null;
					/** The certificate legend description. */
					legend?: string | null;
					/** The certificate's price per share. */
					pricePerShare?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The cash paid for all shares. */
					cashPaid?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The description of the acceleration terms. Acceleration terms are related to the shares. */
					accelerationTerms?: string | null;
					/** The certificate stakeholder. */
					stakeholder?: {
						/** The full name of the stakeholder. */
						name?: string | null;
						/** The email address of the stakeholder. */
						email?: string | null;
						/** The relationship of the stakeholder with the issuer. */
						relationship?: string | null;
						/** The type of stakeholder. */
						type?: string | null;
					} | null;
					/** The certificate legend name. */
					legendName?: string | null;
					/** The name of the acceleration terms. Acceleration terms are related to the shares. */
					accelerationTermsName?: string | null;
					/** Optional. File identifier of the certificate's originating purchase agreement (SPA). The file identifier is returned by the <a href="https://docs.carta.com/carta/reference/v1alpha1filesuploadfile">Upload File</a> endpoint after completing a file upload request. A single SPA file can be associated with multiple certificates. */
					stockPurchaseAgreementFileId?: string | null;
					/** The value of IP transferred for all shares. */
					transferredIpValue?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				}> | null;
			} | null;
			/** The identifier of the issuer created as a result of this draft issuer. This is an output-only field and values provided by clients will be ignored when creating draft issuers. */
			resultantIssuerId?: string | null;
			/** The draft issuer operational state. This is an output-only field and values provided by clients will be ignored when creating draft issuers. */
			state?: string | null;
			/** The timestamp of when the draft issuer's `state` transitioned from `ACTIVE` to `TRANSITIONED_TO_ISSUER`. This is an output-only field and values provided by clients will be ignored when creating draft issuers. */
			transitionToIssuerTime?: {
				value?: string | null;
			} | null;
			/** An optional value provided by clients to identify the source of the draft issuer. This is leveraged to drive customer experiences and differentiate between client workflow sources. */
			clientSource?: string | null;
		} | null;
	};
	'files.uploadFile':
		| {
				/** The uploaded file. This will be the same as the request file, but without the file contents. */
				file?: {
					/** The identifier of the file */
					id?: string | null;
					/** Raw binary representation of a file. The size of the binary payload is limited to 3.5 MiB. See <a href="https://docs.carta.com/carta/docs/uploading-files">this guide</a> for more information about uploading files. */
					filePayload?: string | null;
					/** Details about the file upload */
					uploadDetails?: {
						/** The name of the file; limited to 250 characters */
						name?: string | null;
						/** A description of the file; limited to 500 characters */
						description?: string | null;
						/** A list of tags to associate with the file. */
						tags?: Array<string> | null;
					} | null;
				} | null;
		  }
		| CartaLanded;
	'investors.adjustCapitalCall':
		| {
				/** The capital call, after the adjustment. */
				capitalCall?: {
					/** The ID of the capital call. */
					id?: string | null;
					/** The caller's reference the capital call was created with. */
					externalReferenceId?: string | null;
					/** The status of the capital call. */
					status?: string | null;
					/** The date the partners must pay by. */
					dueDate?: {
						value?: string | null;
					} | null;
					/** The total amount called, in the fund's currency. */
					amount?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** How the amount is allocated across the fund's interests. */
					interestAmounts?: Array<{
						/** The ID of the fund interest called, as returned by List Fund Interests. */
						interestId?: string | null;
						/** The amount called from the interest, in the fund's currency. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					}> | null;
					/** A link to the capital call in Carta. */
					webUrl?: string | null;
					/** When the capital call was created. */
					createdAt?: string | null;
				} | null;
				/** True when this request replayed an earlier request with the same reference and payload. */
				replayed?: boolean | null;
		  }
		| CartaLanded;
	'investors.createCapitalCall':
		| {
				/** The created capital call. */
				capitalCall?: {
					/** The ID of the capital call. */
					id?: string | null;
					/** The caller's reference the capital call was created with. */
					externalReferenceId?: string | null;
					/** The status of the capital call. */
					status?: string | null;
					/** The date the partners must pay by. */
					dueDate?: {
						value?: string | null;
					} | null;
					/** The total amount called, in the fund's currency. */
					amount?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** How the amount is allocated across the fund's interests. */
					interestAmounts?: Array<{
						/** The ID of the fund interest called, as returned by List Fund Interests. */
						interestId?: string | null;
						/** The amount called from the interest, in the fund's currency. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					}> | null;
					/** A link to the capital call in Carta. */
					webUrl?: string | null;
					/** When the capital call was created. */
					createdAt?: string | null;
				} | null;
				/** True when this request replayed an earlier request with the same reference and payload. */
				replayed?: boolean | null;
		  }
		| CartaLanded;
	'investors.createCarriedInterestAllocation':
		| {
				/** The booked allocation. */
				carriedInterestAllocation?: {
					/** The ID of the allocation. */
					id?: string | null;
					/** The caller's reference the allocation was booked with. */
					externalReferenceId?: string | null;
					/** The accounting date of the allocation. */
					effectiveDate?: {
						value?: string | null;
					} | null;
					/** A link to the allocation in Carta. */
					webUrl?: string | null;
					/** When the allocation was booked. */
					createdAt?: string | null;
					/** The stable ID of the allocation. It stays the same when the allocation is edited in the app, while `id` changes. */
					gluuid?: string | null;
				} | null;
				/** True when this request replayed an earlier booking with the same reference and payload. */
				replayed?: boolean | null;
		  }
		| CartaLanded;
	'investors.createManagementFee':
		| {
				/** The booked management fee. */
				managementFee?: {
					/** The ID of the management fee. */
					id?: string | null;
					/** The caller's reference the fee was booked with. */
					externalReferenceId?: string | null;
					/** The journal state of the fee. */
					status?: string | null;
					/** A link to the fee in Carta. */
					webUrl?: string | null;
					/** When the fee was booked. */
					createdAt?: string | null;
					/** The first day of the fee period. */
					periodStart?: {
						value?: string | null;
					} | null;
					/** The last day of the fee period. */
					periodEnd?: {
						value?: string | null;
					} | null;
					/** The accounting date of the fee journal. */
					effectiveDate?: {
						value?: string | null;
					} | null;
				} | null;
				/** True when this request replayed an earlier booking with the same reference and payload. */
				replayed?: boolean | null;
		  }
		| CartaLanded;
	'investors.getCapitalCall': {
		/** The capital call. */
		capitalCall?: {
			/** The ID of the capital call. */
			id?: string | null;
			/** The caller's reference the capital call was created with. */
			externalReferenceId?: string | null;
			/** The status of the capital call. */
			status?: string | null;
			/** The date the partners must pay by. */
			dueDate?: {
				value?: string | null;
			} | null;
			/** The total amount called, in the fund's currency. */
			amount?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** How the amount is allocated across the fund's interests. */
			interestAmounts?: Array<{
				/** The ID of the fund interest called, as returned by List Fund Interests. */
				interestId?: string | null;
				/** The amount called from the interest, in the fund's currency. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** A link to the capital call in Carta. */
			webUrl?: string | null;
			/** When the capital call was created. */
			createdAt?: string | null;
		} | null;
	};
	'investors.getCapitalizationTable': {
		/** The top-level capitalization table object. */
		capitalizationTable?: {
			/** The identifier of the capitalization table. */
			id?: string | null;
			/** The identifier of the firm holding the investment. */
			firmId?: string | null;
			/** The identifier of the fund holding the investment. */
			fundId?: string | null;
			/** The identifier of the company. */
			companyId?: string | null;
			/** The date as of which the capitalization table data is based. This is more relevant for pro forma capitalization tables, where this field will represent the date the pro forma was created. For primary capitalization tables, this field will default to the date when the capitalization table was retrieved (i.e., today's date). */
			asOfDate?: {
				value?: string | null;
			} | null;
			/** Capitalization table summary level information. */
			summary?: {
				/** Total common shares of the company. This includes all outstanding and issued shares, and those that would be included if all options/warrants were exercised. */
				fullyDilutedShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Undiluted outstanding shares quantity. This is the sum of all `outstandingShares` across all `ShareClassSummary` objects. */
				outstandingShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Total currency amount raised. */
				cashRaised?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** Company-wide fully diluted shares, which ownership percentages divide by. Matches `fullyDilutedShares` unless your access is restricted to some of the company's share classes, in which case that field covers only those share classes and this one covers the whole company. */
				companyFullyDilutedShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Company-wide undiluted outstanding shares, which ownership percentages divide by. Matches `outstandingShares` unless your access is restricted to some of the company's share classes, in which case that field covers only those share classes and this one covers the whole company. */
				companyOutstandingShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Per share class detailed information. */
			shareClassDetails?: Array<{
				/** Share class summary information. */
				summary?: {
					/** The identifier of the share class. */
					shareClassId?: string | null;
					/** List of option pool ids that are associated with this share class. */
					optionPoolIds?: Array<string> | null;
					/** See this Support article (https://support.carta.com/s/article/authorized-outstanding-issued-fully-diluted-shares) for information on fully diluted shares in a share class. */
					fullyDilutedShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** See this Support article (https://support.carta.com/s/article/authorized-outstanding-issued-fully-diluted-shares) for information on outstanding shares in a share class. */
					outstandingShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total currency amount raised for share class. */
					cashRaised?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
				} | null;
				/** Share class. */
				shareClass?: {
					/** The identifier of the share class. */
					id?: string | null;
					/** The identifier of the issuer to which this share class belongs. */
					issuerId?: string | null;
					/** The name of the share class. */
					name?: string | null;
					/** The prefix used to identify the share class. Can only be numbers and letters. For example, CS for Common, PS for Series Seed Preferred, and PA for Series A Preferred. */
					prefix?: string | null;
					/** The type of the share class. */
					type?: string | null;
					/** The maximum number of shares allowed to be issued to investors, as laid out in the articles of incorporation. */
					authorizedShareCount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The minimum price per share at which the shares must be issued. Is usually set at $0.001 or $0.0001 per share, as stated in the corporate charter. */
					parValue?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** Indicates the order in which share holders will get paid. Seniority ranks high to low, with 1 being the highest and will be paid out first. The higher the number, the less seniority the corresponding share class has. */
					seniority?: number | null;
					/** Indicates whether this share class has equal seniority to an existing share class. */
					pariPassu?: boolean | null;
					/** Preferred share class details when share class type is set to preferred. */
					preferredShareClassDetails?: {
						/** The rights and preferences for the preferred share class. */
						rightsAndPreferences?: {
							/** The price that was originally set for that series of preferred stock. */
							originalIssuePrice?: {
								/** The 3-letter currency code defined in ISO 4217. */
								currencyCode?: {
									value?: string | null;
								} | null;
								/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
								amount?: {
									/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
									value?: string | null;
								} | null;
							} | null;
							/** Used to calculate the conversion ratio for the preferred stock into common stock. */
							conversionPrice?: {
								/** The 3-letter currency code defined in ISO 4217. */
								currencyCode?: {
									value?: string | null;
								} | null;
								/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
								amount?: {
									/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
									value?: string | null;
								} | null;
							} | null;
							/** Conversion will be calculated with `conversionRatio` instead of `conversionPrice` if both are entered. Conversion will be calculated with `conversionRatio` instead of `conversionPrice` if both are entered. */
							conversionRatio?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
							/** The multiple of the original Issue price that will be paid out pursuant to the liquidation preferences. */
							multiplier?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
							/** Indicates that the holders of that preferred share class are paid out at the same time that the common stockholders are paid out. */
							participating?: boolean | null;
							/** Blank or zero means there is no cap. No cap means the preferred classes are fully participating. */
							participationCap?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
						/** The dividend details for the preferred share class. */
						dividendDetails?: {
							/** The type of dividends for the share class. */
							dividendType?: string | null;
							/** Details for the non-cash dividends for this share class if `dividendType` is `NON_CASH`. */
							dividendDetails?: {
								/** How much a company pays out in dividends each year relative to its stock price. */
								dividendYield?: {
									/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
									value?: string | null;
								} | null;
								/** The dividend accrual type for the share class. */
								dividendAccrualType?: string | null;
								/** Cadence upon which dividends are accrued. */
								dividendAccrualPeriod?: string | null;
								/** Type of interest used to calculated dividend. */
								dividendInterestType?: string | null;
							} | null;
						} | null;
					} | null;
					/** The UUID of the share class. It equals `shareClassId` on the securities endpoints (option grants, RSUs, RSAs, certificates and warrants) and on List Transactions. The share class `id` equals `shareClassId` on the capitalization table and fair market value endpoints. */
					uuid?: string | null;
				} | null;
			}> | null;
			/** Per option pool summary information. */
			optionPoolSummaries?: Array<{
				/** The identifier of the option pool. */
				optionPoolId?: string | null;
				/** The identifier of the share class used by the option pool to issue equity. */
				shareClassId?: string | null;
				/** Total common shares of an option pool if all outstanding grants and available equity in the option pool were exercised. */
				fullyDilutedShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Outstanding equity award derivatives. This includes: - Option Grants - Restricted Stock Units (RSU) - Stock Appreciation Rights (SAR) - Cash Bonus Unit (CBU) - International equity awards */
				outstandingEquityAwardDerivatives?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Board approved but unissued Restricted Stock Awards (RSAs). */
				outstandingCommittedRestrictedStockAwards?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The name of the option pool. */
				name?: string | null;
				/** The amount of shares authorized to be issued from the option pool. */
				authorizedShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The timestamp when the option pool was terminated. */
				terminatedDatetime?: {
					value?: string | null;
				} | null;
			}> | null;
			/** Per warrant block detailed information. */
			warrantBlockDetails?: Array<{
				/** Warrant block summary information. */
				summary?: {
					/** The identifier of the warrant block. */
					warrantBlockId?: string | null;
					/** The identifier of the share class for this warrant block. */
					shareClassId?: string | null;
					/** Number of shares if all warrants converted to shares. */
					fullyDilutedShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Outstanding warrants quantity. */
					outstandingWarrants?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The cash raised for the warrants. */
					cashRaised?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
				} | null;
			}> | null;
			/** Per note block detailed information. */
			noteBlockDetails?: Array<{
				/** Warrant block summary information. */
				summary?: {
					/** The identifier of the note block. */
					noteBlockId?: string | null;
					/** The cash raised for the note block. */
					cashRaised?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The total outstanding principal for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
					principal?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The total outstanding interest for the note block. */
					interest?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
				} | null;
				/** Per convertible terms detailed information. */
				convertibleTermsGroupings?: Array<{
					/** Convertible terms used as group by key. */
					key?: {
						/** The identifier of the note block. */
						noteBlockId?: string | null;
						/** The name of the note block. */
						noteBlockName?: string | null;
						/** The discount applied to the price per share when the note holder purchases shares in the next fundraising round. */
						conversionDiscountPercentage?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** This determines what securities are included in the capitalization definition that is used to calculate conversion price, and is generally referred to as Liquidity Capitalization or Fully Diluted Capitalization. For post-money cap securities, the capitalization is generally defined as all outstanding shares, all outstanding options, all converting securities (including shares converted from pos... */
						conversionPriceBases?: Array<string> | null;
						/** The valuation cap sets a maximum value at which a convertible security will convert into equity in a financing round. This valuation cap remains unchanged regardless of the valuation of the financing round. */
						valuationCap?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
						/** There are two types of valuation caps: pre-money and post-money. The primary difference between the two is how the conversion price is calculated. The conversion price is calculated by dividing the valuation cap by the liquidity capitalization. For post-money valuation caps, the liquidity capitalization includes the shares that will be created from the conversion of the post-money instrument. P... */
						valuationCapType?: string | null;
						/** The liquidation priority section specifies what order SAFEs will be paid out if there is a liquidity event. There is a liquidation priority section for post-money SAFEs, which states if, in a liquidity event, the SAFE will be on par with preferred. If there is no such section in agreement highlighting liquidation priority, the default should just be 'senior to preferred.' */
						liquidityPriority?: string | null;
					} | null;
					/** The cash raised for the note block. */
					cashRaised?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The total principal for the note block. The outstanding debt for the note block is the principal plus the interest. */
					principal?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** Total interest for note block. */
					interest?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** Total outstanding debt for note block. */
					outstandingDebt?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
				}> | null;
			}> | null;
		} | null;
	};
	'investors.getManagementFee': {
		/** The management fee. */
		managementFee?: {
			/** The ID of the management fee. */
			id?: string | null;
			/** The caller's reference the fee was booked with. */
			externalReferenceId?: string | null;
			/** The journal state of the fee. */
			status?: string | null;
			/** A link to the fee in Carta. */
			webUrl?: string | null;
			/** When the fee was booked. */
			createdAt?: string | null;
			/** The first day of the fee period. */
			periodStart?: {
				value?: string | null;
			} | null;
			/** The last day of the fee period. */
			periodEnd?: {
				value?: string | null;
			} | null;
			/** The accounting date of the fee journal. */
			effectiveDate?: {
				value?: string | null;
			} | null;
		} | null;
	};
	'investors.getStakeholderCapitalizationTable': {
		/** Stakeholder Capitalization table. */
		stakeholderCapitalizationTable?: {
			/** The identifier of the capitalization table. */
			id?: string | null;
			/** The identifier of the company. */
			companyId?: string | null;
			/** Data returned in the response reflects the state of the capitalization table as of this date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
			asOfDate?: {
				value?: string | null;
			} | null;
			/** List of stakeholder groups. */
			stakeholderGroups?: Array<{
				/** The identifier of the stakeholder group. */
				stakeholderGroupId?: string | null;
				/** The name of the stakeholder group. */
				stakeholderGroupName?: string | null;
				/** The list of stakeholders in this stakeholder group. */
				stakeholders?: Array<{
					/** The identifier of the stakeholder. */
					stakeholderId?: string | null;
					/** The name of the stakeholder. */
					stakeholderName?: string | null;
					/** A high-level capitalization table summary scoped to the stakeholder. */
					summary?: {
						/** Total common share equivalent of the company for this stakeholder. This includes all outstanding and issued shares, and those that would be included if all options and warrants were exercised. */
						fullyDilutedShares?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** Undiluted outstanding shares quantity. This is the sum of all `outstandingShares` across all `ShareClassSummary` objects. */
						outstandingShares?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** Total cash amount raised. */
						cashRaised?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
					} | null;
					/** Per share class summary information scoped to the stakeholder. */
					shareClassSummaries?: Array<{
						/** The identifier of the share class. */
						shareClassId?: string | null;
						/** The name of the share class. */
						name?: string | null;
						/** The fully diluted certificated shares for the share class. See this Support article (https://support.carta.com/s/article/authorized-outstanding-issued-fully-diluted-shares) for information on fully diluted shares in a share class. */
						fullyDilutedShares?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** The total outstanding certificates in the share class. See this Support article (https://support.carta.com/s/article/authorized-outstanding-issued-fully-diluted-shares) for information on outstanding shares in a share class. */
						outstandingShares?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** Total currency amount raised for share class. */
						cashRaised?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
					}> | null;
					/** Per option pool summary information scoped to the stakeholder. */
					optionPoolSummaries?: Array<{
						/** The identifier of the option pool. */
						optionPoolId?: string | null;
						/** The name of the option pool. */
						name?: string | null;
						/** The identifier of the share class used by the option pool to issue equity. */
						shareClassId?: string | null;
						/** Outstanding equity award derivatives. This includes: - Option Grants - Restricted Stock Units (RSUs) - Stock Appreciation Rights (SARs) - Cash Bonus Unit (CBUs) - International equity awards */
						outstandingEquityAwardDerivatives?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** Board approved but unissued Restricted Stock Awards (RSAs). */
						outstandingCommittedRestrictedStockAwards?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					}> | null;
					/** Per warrant block summary information scoped to the stakeholder. */
					warrantBlockSummaries?: Array<{
						/** The identifier of the warrant block. */
						warrantBlockId?: string | null;
						/** The name of the warrant block. */
						name?: string | null;
						/** The identifier of the share class for this warrant block. */
						shareClassId?: string | null;
						/** Common share equivalents if all warrants converted to shares. */
						fullyDilutedShares?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** Outstanding warrants quantity. */
						outstandingWarrants?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** The cash raised across all warrants. */
						cashRaised?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
					}> | null;
					/** Per note block summary scoped to the stakeholder. */
					noteBlockSummaries?: Array<{
						/** The identifier of the note block. */
						noteBlockId?: string | null;
						/** The cash raised for the note block. */
						cashRaised?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
						/** The total outstanding principal for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
						principal?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
						/** Total interest for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
						interest?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
						/** Total outstanding debt for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
						outstandingDebt?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
						/** The name of the note block. */
						name?: string | null;
					}> | null;
				}> | null;
				/** A capitalization table summary scoped to the stakeholder group. */
				summary?: {
					/** Total common share equivalent of the company for this stakeholder. This includes all outstanding and issued shares, and those that would be included if all options and warrants were exercised. */
					fullyDilutedShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Undiluted outstanding shares quantity. This is the sum of all `outstandingShares` across all `ShareClassSummary` objects. */
					outstandingShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total cash amount raised. */
					cashRaised?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
				} | null;
				/** Per share class summary information scoped to the stakeholder group. */
				shareClassSummaries?: Array<{
					/** The identifier of the share class. */
					shareClassId?: string | null;
					/** The name of the share class. */
					name?: string | null;
					/** The fully diluted certificated shares for the share class. See this Support article (https://support.carta.com/s/article/authorized-outstanding-issued-fully-diluted-shares) for information on fully diluted shares in a share class. */
					fullyDilutedShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The total outstanding certificates in the share class. See this Support article (https://support.carta.com/s/article/authorized-outstanding-issued-fully-diluted-shares) for information on outstanding shares in a share class. */
					outstandingShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total currency amount raised for share class. */
					cashRaised?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
				}> | null;
				/** Per option pool summary information scoped to the stakeholder group. */
				optionPoolSummaries?: Array<{
					/** The identifier of the option pool. */
					optionPoolId?: string | null;
					/** The name of the option pool. */
					name?: string | null;
					/** The identifier of the share class used by the option pool to issue equity. */
					shareClassId?: string | null;
					/** Outstanding equity award derivatives. This includes: - Option Grants - Restricted Stock Units (RSUs) - Stock Appreciation Rights (SARs) - Cash Bonus Unit (CBUs) - International equity awards */
					outstandingEquityAwardDerivatives?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Board approved but unissued Restricted Stock Awards (RSAs). */
					outstandingCommittedRestrictedStockAwards?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				}> | null;
				/** Per warrant block summary information scoped to the stakeholder group. */
				warrantBlockSummaries?: Array<{
					/** The identifier of the warrant block. */
					warrantBlockId?: string | null;
					/** The name of the warrant block. */
					name?: string | null;
					/** The identifier of the share class for this warrant block. */
					shareClassId?: string | null;
					/** Common share equivalents if all warrants converted to shares. */
					fullyDilutedShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Outstanding warrants quantity. */
					outstandingWarrants?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The cash raised across all warrants. */
					cashRaised?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
				}> | null;
				/** Per note block summary scoped to the stakeholder group. */
				noteBlockSummaries?: Array<{
					/** The identifier of the note block. */
					noteBlockId?: string | null;
					/** The cash raised for the note block. */
					cashRaised?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The total outstanding principal for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
					principal?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** Total interest for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
					interest?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** Total outstanding debt for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
					outstandingDebt?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The name of the note block. */
					name?: string | null;
				}> | null;
			}> | null;
		} | null;
		/** A page token, which can be provided as the value of the `pageToken` query parameter to retrieve the next page. If this field is omitted, there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'investors.getWaterfallResult': {
		/** The saved waterfall result. */
		waterfallResult?: {
			/** The ID of the saved waterfall result. It is stable: saving the same run again updates the result and its `savedAt`, never its ID. */
			id?: string | null;
			/** The ID of the firm. */
			firmId?: string | null;
			/** The deal structure or company the waterfall was run on. */
			target?: {
				/** The ID of the deal structure or company. It never changes for the life of the deal structure or company. */
				id?: string | null;
				/** `WATERFALL_TARGET_TYPE_DEAL_GROUP` for a deal structure of several entities, or `WATERFALL_TARGET_TYPE_COMPANY` for a single portfolio company. */
				type?: string | null;
				/** The name of the deal structure or company (the consolidated entity). */
				name?: string | null;
				/** The ID of the portfolio company the waterfall allocates value from, as List Investments returns it: the company itself, or the company at the bottom of a deal structure. Empty when a deal structure has no company yet. */
				companyId?: string | null;
				/** Your own IDs for the deal structure or company, one for each ID type your firm keeps. Empty when none are set. */
				externalIds?: Array<{
					/** The name your firm gave this kind of ID. */
					type?: string | null;
					/** The ID itself. */
					id?: string | null;
				}> | null;
			} | null;
			/** The name of the waterfall run, when one was given. */
			name?: string | null;
			/** The date the waterfall was run as of. */
			waterfallDate?: {
				value?: string | null;
			} | null;
			/** The equity value the waterfall distributed (EqV), in the portfolio company's currency. */
			equityValue?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The sum of `holdingsValue` over the feeder funds in this result that you have access to: the total of the rows List Waterfall Holdings returns for it. */
			totalHoldingsValue?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** When the waterfall result was last saved (UTC). */
			savedAt?: string | null;
			/** A link to the saved waterfall run in Carta's waterfall modeling. Opening it requires a Carta login with access to the firm. */
			webUrl?: string | null;
		} | null;
	};
	'investors.listCashBalances': {
		/** List of cash balances. */
		cashBalances?: Array<{
			/** The firm ID to which this cash balance belongs. */
			firmId?: string | null;
			/** The ID of the fund to which this cash balance belongs. */
			fundId?: string | null;
			/** The name of the fund. */
			fundName?: string | null;
			/** The ID of the account to which this cash balance belongs. */
			accountId?: string | null;
			/** The name of the institution the account belongs to. */
			institutionName?: string | null;
			/** The account type. */
			accountType?: string | null;
			/** The account number. */
			accountNumber?: string | null;
			/** The settled cash balance. */
			settledBalance?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The pending cash balance. */
			pendingBalance?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The outstanding line of credit balance. */
			outstandingLineOfCreditBalance?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
		}> | null;
		/** Token to retrieve the next page of results. */
		nextPageToken?: string | null;
	};
	'investors.listCertificates': {
		/** The certificates returned in the `ListCertificates` response. */
		certificates?: Array<{
			/** The identifier of the investment firm that holds the certificate. */
			firmId?: string | null;
			/** The name of the investment firm that holds the certificate. */
			firmName?: string | null;
			/** The identifier of the investment fund that manages the certificate. */
			fundId?: string | null;
			/** The name of the investment fund that manages the certificate. */
			fundName?: string | null;
			/** The identifier of the company that issued the certificate. */
			companyId?: string | null;
			/** The name of the company that issued the certificate. */
			companyName?: string | null;
			/** The identifier of the stakeholder currently holding the certificate. */
			currentStakeholderId?: string | null;
			/** The identifier of the certificate. */
			id?: string | null;
			/** The label representing the certificate. */
			securityLabel?: string | null;
			/** The identifier of the share class of the shares held in the certificate. */
			shareClassId?: string | null;
			/** The name of the share class of the shares held in the certificate. */
			shareClassName?: string | null;
			/** The date the certificate was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The number of shares in the certificate. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The price of each share in the certificate. */
			pricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date the certificate was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date the certificate was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The date and time when the certificate was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the `ListCertificates` response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'investors.listConvertibleNotes': {
		/** The convertible notes returned in the `ListConvertibleNotes` response. */
		convertibleNotes?: Array<{
			/** The identifier of the investment firm that holds the convertible note. */
			firmId?: string | null;
			/** The name of the investment firm that holds the convertible note. */
			firmName?: string | null;
			/** The identifier of the investment fund that manages the convertible note. */
			fundId?: string | null;
			/** The name of the investment fund that manages the convertible note. */
			fundName?: string | null;
			/** The identifier of the company that issued the convertible note. */
			companyId?: string | null;
			/** The name of the company that issued the convertible note. */
			companyName?: string | null;
			/** The identifier of the stakeholder currently holding the convertible note. */
			currentStakeholderId?: string | null;
			/** The identifier of the convertible note. */
			id?: string | null;
			/** The label representing the convertible note. */
			securityLabel?: string | null;
			/** The date the convertible note was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The date the convertible note was converted to a certificate. */
			conversionDate?: {
				value?: string | null;
			} | null;
			/** The date the convertible note was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The amount of cash that the stakeholder paid for the convertible note. For example, if the stakeholder invested $10,000, then $10,000 is the `cash_paid`. This field is also known as `principal`. */
			cashPaid?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date on which the convertible note matures. At maturity, the convertible note's `cash_paid` and `interest` must be paid back if the convertible note hasn't converted into equity. */
			maturityDate?: {
				value?: string | null;
			} | null;
			/** The accrued interest for the convertible note. */
			interest?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The note block associated with the convertible note. */
			noteBlock?: {
				/** The identifier of the note block. */
				id?: string | null;
				/** The name of the note block. */
				name?: string | null;
				/** The prefix of the note block. */
				prefix?: string | null;
				/** The type of the note related to the note block. */
				noteType?: string | null;
				/** The status of the note block. */
				status?: string | null;
			} | null;
			/** The length of time over which the interest due to the lender is calculated. */
			interestAccrualPeriod?: string | null;
			/** The annual interest rate that the note accrues. */
			interestRate?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The interest compounding period of the convertible note. */
			interestCompoundingPeriod?: string | null;
			/** The standardized way of counting the number of days between two dates. */
			dayCountBasis?: string | null;
			/** The valuation cap sets a maximum value at which a convertible security will convert into equity in the financing round. This valuation cap stands regardless of the valuation of the financing round. */
			priceCap?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The discount applied to the price per share when the note holder will purchase shares in the next fundraising round. 1 represents 1%. */
			discountPercentage?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Denotes any premium or multiplier applied to the `cash_paid` in the event of a change in control prior to the maturity date. 1 represents 1%. */
			changeInControlPercent?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** For convertibles to convert into the next equity round, terms may be included that specify that the round be of a certain size for the convertible to convert. */
			conversionTrigger?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The quantity of shares in this convertible note that were canceled */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the `ListConvertibleNotes` response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'investors.listFirmPerformanceMetrics': {
		/** The firm ID to which these performance metrics belong. */
		firmId?: string | null;
		/** A list of the funds that were aggregated to produce these performance metrics. */
		selectedFunds?: Array<{
			/** The ID of the fund to which this performance metric belongs. */
			fundId?: string | null;
			/** The name of the fund. */
			fundName?: string | null;
			/** The type of the fund entity. */
			fundEntityType?: string | null;
		}> | null;
		/** List of aggregated fund performance metrics. */
		firmPerformanceMetrics?: Array<{
			/** The committed capital. */
			commitment?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Inception-to-date contributed capital. */
			contributedCapitalItd?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Inception-to-date cumulative distributions. */
			cumulativeDistributionsItd?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Net Asset Value (NAV) of the funds. */
			nav?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Total value including distributions and NAV. */
			netTotalValue?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Internal Rate of Return (IRR). A value of `0.1` represents 10%. */
			irr?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Distributions to paid-in capital (DPI) ratio. */
			dpi?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Residual value to paid-in capital (RVPI) ratio. */
			rvpi?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Total value to paid-in capital (TVPI) ratio. */
			tvpi?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** IRR as of the previous quarter's end. */
			previousQuarterEndIrr?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Deprecated: Use partner_metrics.partner_type instead. Indicates which partner type this group aggregates, will be present if the metrics were aggregated by partner type. */
			partnerType?: string | null;
			/** Partner metrics for aggregated performance. For AGGREGATION_TYPE_BY_PARTNER_GROUP: partner_metrics.partnerDetails.groupId and groupName are set, along with navCapitalInterest and navCarriedInterest. */
			partnerMetrics?: {
				/** Ownership percentage of the partner. A value of `0.1` represents 10%. */
				ownershipPercentage?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Net Asset Value (NAV) capital interest for the partner. */
				navCapitalInterest?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** Net Asset Value (NAV) carried interest for the partner. */
				navCarriedInterest?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The type of the partner. */
				partnerType?: string | null;
				/** Optional. Details of a specific partner. Will not be set if this is a report by partner type. */
				partnerDetails?: {
					/** The name of the partner. */
					partnerName?: string | null;
					/** The ID of the partner. */
					partnerId?: string | null;
					/** The group name to which the partner belongs. */
					groupName?: string | null;
					/** The group ID to which the partner belongs. */
					groupId?: string | null;
					/** External identifier for the partner, provided by the user. */
					externalId?: string | null;
				} | null;
			} | null;
		}> | null;
		/** Token to retrieve the next page of results. */
		nextPageToken?: string | null;
		/** Indicates how the metrics were aggregated. */
		groupedBy?: string | null;
	};
	'investors.listFirms': {
		/** The firms returned in the List Firms response. */
		firms?: Array<{
			/** The identifier of the investment firm. */
			id?: string | null;
			/** The name of the investment firm. */
			name?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent List Firms request to retrieve the next page. If the List Firms response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'investors.listFundInterests': {
		/** The interests of the fund. */
		interests?: Array<{
			/** The ID of the interest. Use it as `interestId` in Create Management Fee and Create Carried Interest Allocation. */
			id?: string | null;
			/** The name of the interest. */
			name?: string | null;
			/** The ID of the partner that holds the interest, as returned by List Partners. */
			partnerId?: string | null;
			/** Whether the interest is active. */
			isActive?: boolean | null;
		}> | null;
		/** Token to retrieve the next page of results. */
		nextPageToken?: string | null;
	};
	'investors.listFundPerformanceMetrics': {
		/** List of fund performance metrics. */
		fundPerformanceMetrics?: Array<{
			/** The firm ID to which this performance metric belongs. */
			firmId?: string | null;
			/** The ID of the fund to which this performance metric belongs. */
			fundId?: string | null;
			/** The name of the fund. */
			fundName?: string | null;
			/** The type the fund entity. */
			fundEntityType?: string | null;
			/** The type of performance metric (BY_FUND, BY_PARTNER_TYPE, BY_PARTNER). */
			metricsType?: string | null;
			/** The committed capital. */
			commitment?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Inception-to-date contributed capital. */
			contributedCapitalItd?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Inception-to-date cumulative distributions. */
			cumulativeDistributionsItd?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Net Asset Value (NAV) of the fund. */
			nav?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Total value including distributions and NAV. */
			netTotalValue?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Internal Rate of Return (IRR). A value of `0.1` represents 10%. */
			irr?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Distributions to paid-in capital (DPI) ratio. */
			dpi?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Residual value to paid-in capital (RVPI) ratio. */
			rvpi?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Total value to paid-in capital (TVPI) ratio. */
			tvpi?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** IRR as of the previous quarter's end. */
			previousQuarterEndIrr?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Optional metrics related to specific partners. */
			partnerMetrics?: {
				/** Ownership percentage of the partner. A value of `0.1` represents 10%. */
				ownershipPercentage?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Net Asset Value (NAV) capital interest for the partner. */
				navCapitalInterest?: {
					/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
					currencyCode?: CartaJsonValue | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** Net Asset Value (NAV) carried interest for the partner. */
				navCarriedInterest?: {
					/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
					currencyCode?: CartaJsonValue | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The type of the partner. */
				partnerType?: string | null;
				/** Optional. Details of a specific partner. Will not be set if this is a report by partner type. */
				partnerDetails?: {
					/** The name of the partner. */
					partnerName?: string | null;
					/** The ID of the partner. */
					partnerId?: string | null;
					/** The group name to which the partner belongs. */
					groupName?: string | null;
					/** The group ID to which the partner belongs. */
					groupId?: string | null;
					/** External identifier for the partner, provided by the user. */
					externalId?: string | null;
				} | null;
			} | null;
			/** Information about active capital calls. Note that this will only be populated when `metricsType` is set to `BY_FUND`, and will otherwise be empty. */
			activeCapitalCalls?: Array<{
				/** The total amount of this active capital call. */
				totalAmount?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The amount received for this active capital call. */
				receivedAmount?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The amount pending for this active capital call. */
				pendingAmount?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The date of this active capital call. */
				date?: {
					value?: string | null;
				} | null;
			}> | null;
			/** Information about active distributions. Note that this will only be populated when `metricsType` is set to `BY_FUND`, and will otherwise be empty. */
			activeDistributions?: Array<{
				/** The total payable amount expected to be distributed. */
				payableAmount?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The amount that has already been distributed. */
				distributedAmount?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The date of the distribution. */
				date?: {
					value?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** Token to retrieve the next page of results. */
		nextPageToken?: string | null;
	};
	'investors.listFunds': {
		/** The retrieved funds. */
		funds?: Array<{
			/** The identifier of the firm this fund belongs to. */
			firmId?: string | null;
			/** The identifier of the fund. */
			id?: string | null;
			/** The name of the fund. */
			name?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Funds response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'investors.listInvestments': {
		/** The retrieved portfolio companies in which a fund managed by a firm has made an investment. */
		investments?: Array<{
			/** The identifier of the firm holding the investment. */
			firmId?: string | null;
			/** The identifier of the fund holding the investment. */
			fundId?: string | null;
			/** The identifier of the company. */
			companyId?: string | null;
			/** The legal name of the company. */
			legalName?: string | null;
			/** The 'doing business as' (DBA) name of the company. */
			doingBusinessAsName?: string | null;
			/** The website for the company */
			website?: string | null;
			/** The origin country for the company */
			country?: string | null;
			/** The state in USA where the company was incorporated State, county; specified as an ISO 3166-2 code (https://en.wikipedia.org/wiki/ISO_3166-2). */
			stateOfIncorporation?: {
				value?: string | null;
			} | null;
			/** An indicator of whether the company is a Carta customer */
			cartaCompany?: boolean | null;
			/** The identifier of the reference cap table. You can use this ID for the GET Capitalization Table endpoint. */
			referenceCapTableId?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Investments response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'investors.listPartnerContacts': {
		/** List of partner contacts. */
		partnerContacts?: Array<{
			/** The unique identifier of the contact. */
			id?: string | null;
			/** The identifier of the partner this contact is associated with. */
			partnerId?: string | null;
			/** The name of the partner this contact is associated with. */
			partnerName?: string | null;
			/** The identifier of the fund this contact's partner is invested in. */
			fundId?: string | null;
			/** The name of the fund this contact's partner is invested in. */
			fundName?: string | null;
			/** The email address of the contact. */
			email?: string | null;
			/** The name of the contact. */
			name?: string | null;
			/** Indicates whether this is the primary contact for the partner. */
			isPrimary?: boolean | null;
			/** The primary email of the user's Carta account, if different from the contact email. */
			primaryUserEmail?: string | null;
		}> | null;
		/** Token to retrieve the next page of results. */
		nextPageToken?: string | null;
	};
	'investors.listPartners': {
		/** List of partners. */
		partners?: Array<{
			/** The unique identifier of the partner. */
			id?: string | null;
			/** The identifier of the firm this partner belongs to. */
			firmId?: string | null;
			/** The identifier of the fund this partner is invested in. */
			fundId?: string | null;
			/** The name of the fund this partner is invested in. */
			fundName?: string | null;
			/** The name of the partner. */
			name?: string | null;
			/** The primary email address of the partner. */
			primaryEmail?: string | null;
			/** The committed capital amount for this partner in the fund. */
			commitment?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The identifier of the partner group this partner belongs to. */
			groupId?: string | null;
			/** The name of the partner group this partner belongs to. */
			groupName?: string | null;
			/** The type of partner (LP, GP, etc.). */
			partnerType?: string | null;
			/** An external identifier for the partner, if configured. */
			externalId?: string | null;
			/** The date the subscription documents were sent to the partner. */
			sentDate?: {
				value?: string | null;
			} | null;
			/** The date the partner accepted the subscription agreement. */
			acceptedDate?: {
				value?: string | null;
			} | null;
		}> | null;
		/** Token to retrieve the next page of results. */
		nextPageToken?: string | null;
	};
	'investors.listWarrants': {
		/** The warrants returned in the `ListWarrants` response. */
		warrants?: Array<{
			/** The identifier of the investment firm that holds the warrant. */
			firmId?: string | null;
			/** The name of the investment firm that holds the warrant. */
			firmName?: string | null;
			/** The identifier of the investment fund that manages the warrant. */
			fundId?: string | null;
			/** The name of the investment fund that manages the warrant. */
			fundName?: string | null;
			/** The identifier of the company that issued the warrant. */
			companyId?: string | null;
			/** The name of the company that issued the warrant. */
			companyName?: string | null;
			/** The identifier of the stakeholder currently holding the warrant. */
			currentStakeholderId?: string | null;
			/** The identifier of the warrant. */
			id?: string | null;
			/** The label representing the warrant. */
			securityLabel?: string | null;
			/** The date the warrant was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The number of shares in the warrant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The price of each share in the warrant. */
			pricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date the warrant was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The warrant block associated with the warrant. */
			warrantBlock?: {
				/** The identifier of the warrant block. */
				id?: string | null;
				/** The name of the warrant block. */
				name?: string | null;
				/** The prefix of the warrant block. */
				prefix?: string | null;
				/** The identifier of the share class of the shares held in the warrant block. */
				shareClassId?: string | null;
				/** The name of the share class of the shares held in the warrant block. */
				shareClassName?: string | null;
				/** The date the warrant block was approved by the board. */
				boardApprovalDate?: {
					value?: string | null;
				} | null;
				/** The exercise price of the warrant block. */
				exercisePrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
			} | null;
			/** The vesting schedule of the warrant. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. This considers forfeitures, cancellations and expirations. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The list of all exercises associated with the warrant. */
			exercises?: Array<{
				/** The identifier of the exercise. */
				id?: string | null;
				/** The number of shares requested to be exercised. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date when the exercise request initiated. */
				exerciseDate?: {
					value?: string | null;
				} | null;
				/** The status of the exercise. */
				status?: string | null;
				/** The type of exercise request. */
				type?: string | null;
			}> | null;
			/** The quantity of shares in this warrant that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The quantity of shares in this warrant that were expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the `ListWarrants` response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'investors.listWaterfallHoldings': {
		/** The rows, by result (newest waterfall date first), then by fund name. */
		waterfallHoldings?: Array<{
			/** The ID of the saved waterfall result this row belongs to. */
			waterfallResultId?: string | null;
			/** The ID of the firm. */
			firmId?: string | null;
			/** The ID of the feeder fund, as List Funds returns it. */
			fundId?: string | null;
			/** The name of the feeder fund. */
			fundName?: string | null;
			/** The deal structure or company the waterfall was run on, the same as on the waterfall result. */
			target?: {
				/** The ID of the deal structure or company. It never changes for the life of the deal structure or company. */
				id?: string | null;
				/** `WATERFALL_TARGET_TYPE_DEAL_GROUP` for a deal structure of several entities, or `WATERFALL_TARGET_TYPE_COMPANY` for a single portfolio company. */
				type?: string | null;
				/** The name of the deal structure or company (the consolidated entity). */
				name?: string | null;
				/** The ID of the portfolio company the waterfall allocates value from, as List Investments returns it: the company itself, or the company at the bottom of a deal structure. Empty when a deal structure has no company yet. */
				companyId?: string | null;
				/** Your own IDs for the deal structure or company, one for each ID type your firm keeps. Empty when none are set. */
				externalIds?: Array<{
					/** The name your firm gave this kind of ID. */
					type?: string | null;
					/** The ID itself. */
					id?: string | null;
				}> | null;
			} | null;
			/** The date the waterfall was run as of. */
			waterfallDate?: {
				value?: string | null;
			} | null;
			/** What the waterfall distributes to the fund across all of its paths through the structure: the fund's share of the result's `equityValue` (the Equity Value column of a fund row in the Valuations Overview report). */
			holdingsValue?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Economic ownership, as a fraction: `holdingsValue` divided by the result's `equityValue`. `0.45` is 45%. Null when the equity value is zero. */
			economicOwnershipPercentage?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Legal ownership of the portfolio company through the whole structure on the waterfall date, as a fraction, based on outstanding shares. It does not depend on the waterfall scenario. `0.4412` is 44.12%. Null when it cannot be calculated. */
			legalOwnershipPercentage?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Cost: the cash paid on the fund's holdings in the waterfall. Null when none is recorded. */
			investedCapital?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Multiple on invested capital: `holdingsValue` divided by `investedCapital`. Null when invested capital is zero or not recorded. */
			moic?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Your own IDs for the fund, one for each ID type your firm keeps. Empty when none are set. */
			fundExternalIds?: Array<{
				/** The name your firm gave this kind of ID. */
				type?: string | null;
				/** The ID itself. */
				id?: string | null;
			}> | null;
		}> | null;
		/** Token to retrieve the next page of results. Empty on the last page. */
		nextPageToken?: string | null;
	};
	'investors.listWaterfallResults': {
		/** The saved waterfall results, newest waterfall date first. */
		waterfallResults?: Array<{
			/** The ID of the saved waterfall result. It is stable: saving the same run again updates the result and its `savedAt`, never its ID. */
			id?: string | null;
			/** The ID of the firm. */
			firmId?: string | null;
			/** The deal structure or company the waterfall was run on. */
			target?: {
				/** The ID of the deal structure or company. It never changes for the life of the deal structure or company. */
				id?: string | null;
				/** `WATERFALL_TARGET_TYPE_DEAL_GROUP` for a deal structure of several entities, or `WATERFALL_TARGET_TYPE_COMPANY` for a single portfolio company. */
				type?: string | null;
				/** The name of the deal structure or company (the consolidated entity). */
				name?: string | null;
				/** The ID of the portfolio company the waterfall allocates value from, as List Investments returns it: the company itself, or the company at the bottom of a deal structure. Empty when a deal structure has no company yet. */
				companyId?: string | null;
				/** Your own IDs for the deal structure or company, one for each ID type your firm keeps. Empty when none are set. */
				externalIds?: Array<{
					/** The name your firm gave this kind of ID. */
					type?: string | null;
					/** The ID itself. */
					id?: string | null;
				}> | null;
			} | null;
			/** The name of the waterfall run, when one was given. */
			name?: string | null;
			/** The date the waterfall was run as of. */
			waterfallDate?: {
				value?: string | null;
			} | null;
			/** The equity value the waterfall distributed (EqV), in the portfolio company's currency. */
			equityValue?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The sum of `holdingsValue` over the feeder funds in this result that you have access to: the total of the rows List Waterfall Holdings returns for it. */
			totalHoldingsValue?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** When the waterfall result was last saved (UTC). */
			savedAt?: string | null;
			/** A link to the saved waterfall run in Carta's waterfall modeling. Opening it requires a Carta login with access to the firm. */
			webUrl?: string | null;
		}> | null;
		/** Token to retrieve the next page of results. Empty on the last page. */
		nextPageToken?: string | null;
	};
	'investors.listWaterfallTargets': {
		/** The deal structures and companies, by name. */
		waterfallTargets?: Array<{
			/** The deal structure or company. */
			target?: {
				/** The ID of the deal structure or company. It never changes for the life of the deal structure or company. */
				id?: string | null;
				/** `WATERFALL_TARGET_TYPE_DEAL_GROUP` for a deal structure of several entities, or `WATERFALL_TARGET_TYPE_COMPANY` for a single portfolio company. */
				type?: string | null;
				/** The name of the deal structure or company (the consolidated entity). */
				name?: string | null;
				/** The ID of the portfolio company the waterfall allocates value from, as List Investments returns it: the company itself, or the company at the bottom of a deal structure. Empty when a deal structure has no company yet. */
				companyId?: string | null;
				/** Your own IDs for the deal structure or company, one for each ID type your firm keeps. Empty when none are set. */
				externalIds?: Array<{
					/** The name your firm gave this kind of ID. */
					type?: string | null;
					/** The ID itself. */
					id?: string | null;
				}> | null;
			} | null;
			/** The legal name of the portfolio company. */
			companyName?: string | null;
			/** When the deal structure or company was added to Carta (UTC). */
			createdAt?: string | null;
			/** The waterfall date of the newest saved result. Null when no waterfall has been saved yet. */
			latestWaterfallDate?: {
				value?: string | null;
			} | null;
			/** The feeder funds you have access to, by name. */
			feederFunds?: Array<{
				/** The ID of the fund, as List Funds returns it. */
				fundId?: string | null;
				/** The name of the fund. */
				fundName?: string | null;
				/** Your own IDs for the fund, one for each ID type your firm keeps. Empty when none are set. */
				externalIds?: Array<{
					/** The name your firm gave this kind of ID. */
					type?: string | null;
					/** The ID itself. */
					id?: string | null;
				}> | null;
			}> | null;
		}> | null;
		/** Token to retrieve the next page of results. Empty on the last page. */
		nextPageToken?: string | null;
	};
	'issuers.createDraftOptionGrant':
		| {
				/** The created draft option grant */
				draftOptionGrant?: {
					/** Output only. The unique identifier of the draft option grant. */
					id?: string | null;
					/** Output only. The unique identifier of the draft option grant set. */
					draftOptionGrantSetId?: string | null;
					/** Output only. The unique identifier of the issuer. */
					issuerId?: string | null;
					/** Output only. The unique identifier of the option grant that is originated by this draft once it is issued. */
					optionGrantId?: string | null;
					/** Output only. The state of the draft option grant. Certain states are read-only and the draft option grant cannot be modified in those states. */
					state?: string | null;
					/** The type of the option grant. */
					stockOptionType?: string | null;
					/** The reason for granting the option. */
					grantReason?: string | null;
					/** The quantity of shares awarded in the option grant. */
					quantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Whether the option grant allows for early exercise. */
					earlyExercise?: boolean | null;
					/** The exercise price of the option grant. */
					exercisePrice?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The stakeholder to whom this security will be issued. */
					stakeholder?: {
						/** The name of the stakeholder to whom this security will be issued. */
						name?: string | null;
						/** The email of the stakeholder to whom this security will be issued. */
						email?: string | null;
						/** The employee id of the stakeholder in the HR partner system. */
						employeeId?: string | null;
						/** The type of the stakeholder. */
						type?: string | null;
						/** The relationship of the stakeholder to the issuer. */
						relationship?: string | null;
					} | null;
					/** The compliance details of the stakeholder. */
					compliance?: {
						/** The country of residency of the stakeholder */
						countryOfResidency?: {
							value?: string | null;
						} | null;
						/** The state of residency of the stakeholder. Should only be provided if country_of_residency is USA. */
						stateOfResidency?: {
							value?: string | null;
						} | null;
						/** The federal exemption rule for the draft option grant. */
						federalExemption?: string | null;
					} | null;
					/** The vesting details of the option grant. */
					vesting?: {
						/** The template id of the vesting schedule. */
						templateId?: string | null;
						/** The effective start date of vesting. */
						startDate?: {
							/** Year of date. Use 0 if specifying a date without a year. */
							year?: number | null;
							/** Month of year. Use 0 if specifying a year without a month and day. */
							month?: number | null;
							/** Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a year by itself or a year and month where the day is not significant. */
							day?: number | null;
						} | null;
						/** Details of accelerated vesting of the draft option grant. */
						acceleration?: {
							/** The name of the acceleration vesting. */
							name?: string | null;
							/** Detailed terms of accelerated vesting of the draft option grant. */
							terms?: string | null;
						} | null;
					} | null;
					/** Additional notes about the option grant. */
					notes?: string | null;
					/** Output only. The timestamp when the option grant was created. */
					createTime?: {
						value?: string | null;
					} | null;
					/** Output only. The timestamp when the option grant was last updated. */
					updateTime?: {
						value?: string | null;
					} | null;
					/** A custom identifier for the draft option grant. */
					customLabel?: string | null;
					/** The board approval status for the draft option grant. */
					boardApproval?: string | null;
					/** The board approval date for the draft option grant. Only provide if the board_approval status is approved. */
					boardApprovalDate?: {
						/** Year of date. Use 0 if specifying a date without a year. */
						year?: number | null;
						/** Month of year. Use 0 if specifying a year without a month and day. */
						month?: number | null;
						/** Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a year by itself or a year and month where the day is not significant. */
						day?: number | null;
					} | null;
					/** The grant date for the draft option grant. */
					grantDate?: {
						/** Year of date. Use 0 if specifying a date without a year. */
						year?: number | null;
						/** Month of year. Use 0 if specifying a year without a month and day. */
						month?: number | null;
						/** Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a year by itself or a year and month where the day is not significant. */
						day?: number | null;
					} | null;
					/** The expiration date for the draft option grant. */
					expirationDate?: {
						/** Year of date. Use 0 if specifying a date without a year. */
						year?: number | null;
						/** Month of year. Use 0 if specifying a year without a month and day. */
						month?: number | null;
						/** Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a year by itself or a year and month where the day is not significant. */
						day?: number | null;
					} | null;
					/** The exercise periods for the draft option grant. */
					exercisePeriods?: {
						/** The quantity of "periods" (days, months or years) after voluntary termination that the stakeholder has to exercise their options. */
						voluntaryTerminationCount?: number | null;
						/** The unit of time for the voluntary termination period. */
						voluntaryTerminationPeriod?: string | null;
						/** The quantity of "periods" (days, months or years) after involuntary termination that the stakeholder has to exercise their options. */
						involuntaryTerminationCauseCount?: number | null;
						/** The unit of time for the involuntary termination cause period. */
						involuntaryTerminationCausePeriod?: string | null;
						/** The quantity of "periods" (days, months or years) after involuntary termination that the stakeholder has to exercise their options. */
						involuntaryTerminationCount?: number | null;
						/** The unit of time for the involuntary termination period. */
						involuntaryTerminationPeriod?: string | null;
						/** The quantity of "periods" (days, months or years) after death that the stakeholder has to exercise their options. */
						deathExerciseCount?: number | null;
						/** The unit of time for the death exercise period. */
						deathExercisePeriod?: string | null;
						/** The quantity of "periods" (days, months or years) after disability that the stakeholder has to exercise their options. */
						disabilityExerciseCount?: number | null;
						/** The unit of time for the disability exercise period. */
						disabilityExercisePeriod?: string | null;
						/** The quantity of "periods" (days, months or years) after retirement that the stakeholder has to exercise their options. */
						retirementExerciseCount?: number | null;
						/** The unit of time for the retirement exercise period. */
						retirementExercisePeriod?: string | null;
					} | null;
					/** Optional documents that are relevant to a draft option grant. */
					documents?: {
						/** Details about the form of option agreement. */
						formOfOptionAgreement?: {
							/** The name of the document. This is an output-only field and values provided by clients will be ignored when creating. */
							name?: string | null;
							/** The URL of the document. This is an output-only field and values provided by clients will be ignored when creating. */
							url?: string | null;
							/** The file identifier of the document. Files must be uploaded first through the Upload File (https://docs.carta.com/carta/reference/v1alpha1filesuploadfile) endpoint before their file identifiers can be referenced here. */
							fileId?: string | null;
						} | null;
						/** Details about the form of exercise agreement. */
						formOfExerciseAgreement?: {
							/** The name of the document. This is an output-only field and values provided by clients will be ignored when creating. */
							name?: string | null;
							/** The URL of the document. This is an output-only field and values provided by clients will be ignored when creating. */
							url?: string | null;
							/** The file identifier of the document. Files must be uploaded first through the Upload File (https://docs.carta.com/carta/reference/v1alpha1filesuploadfile) endpoint before their file identifiers can be referenced here. */
							fileId?: string | null;
						} | null;
						/** Details about the equity incentive plan. */
						equityIncentivePlan?: {
							/** The name of the document. This is an output-only field and values provided by clients will be ignored when creating. */
							name?: string | null;
							/** The URL of the document. This is an output-only field and values provided by clients will be ignored when creating. */
							url?: string | null;
							/** The file identifier of the document. Files must be uploaded first through the Upload File (https://docs.carta.com/carta/reference/v1alpha1filesuploadfile) endpoint before their file identifiers can be referenced here. */
							fileId?: string | null;
						} | null;
						/** Details about other additional documents. Max of 100 items. */
						additionalDocuments?: Array<{
							/** The name of the document. This is an output-only field and values provided by clients will be ignored when creating. */
							name?: string | null;
							/** The URL of the document. This is an output-only field and values provided by clients will be ignored when creating. */
							url?: string | null;
							/** The file identifier of the document. Files must be uploaded first through the Upload File (https://docs.carta.com/carta/reference/v1alpha1filesuploadfile) endpoint before their file identifiers can be referenced here. */
							fileId?: string | null;
						}> | null;
					} | null;
				} | null;
		  }
		| CartaLanded;
	'issuers.createSecondaryTransaction':
		| {
				/** The created secondary transaction, in full, including Carta's `secondaryTransactionId` and `state`. */
				secondaryTransaction?: {
					/** Carta's identifier for the transaction, assigned when it is created. Persist this; every later call is addressed by it. */
					secondaryTransactionId?: string | null;
					/** Your own reference for this trade, unique within Carta. Stored verbatim and echoed back on every response so you can reconcile against your records. Carta's identifier for the transaction is `secondaryTransactionId`. Resending the same reference on create is how Carta recognises a retry: it answers `409`, naming the transaction the reference already created when that transaction belongs to this... */
					externalReferenceId?: string | null;
					/** The transaction's current lifecycle state, and the field to branch on, together with `finalizedAt` in `PENDING_SETTLEMENT`. Create returns `PENDING_SETTLEMENT` for a certificates-only transaction, which you may move money against and finalize immediately, or `PENDING_ISSUER_OPTION_COST_REVIEW` when it contains option grants, which must wait for the issuer to approve option cost before the tax f... */
					state?: string | null;
					/** The issuer's right-of-first-refusal decision: its outcome, when it was made and who made it. The outcome carries the transfer versus repurchase distinction. The issuer sees all three before approving the cap-table update. */
					rightOfFirstRefusal?: {
						/** The issuer's right-of-first-refusal outcome. `EXERCISED_BY_COMPANY` drives the repurchase path; `WAIVED` and `EXERCISED_BY_STAKEHOLDER` drive the transfer path. */
						outcome?: string | null;
						/** When the issuer decided `outcome`, as an RFC 3339 UTC timestamp, returned as you sent it. Must not be in the future. */
						decidedAt?: string | null;
						/** Who decided `outcome` on the issuer's behalf, as free text — for example a name and title. Trimmed of leading and trailing whitespace, and a blank value is rejected, so what you read back is the trimmed value. */
						decidedByName?: string | null;
					} | null;
					/** The buyer receiving the securities. Required when `rightOfFirstRefusal.outcome` is `WAIVED` or `EXERCISED_BY_STAKEHOLDER`; omit for `EXERCISED_BY_COMPANY`, where the issuer is the counterparty. Drives stakeholder creation in Carta where the buyer does not already exist. */
					buyerInformation?: {
						/** The buyer's first name. Required for an individual buyer; omit for an entity. */
						firstName?: string | null;
						/** The buyer's last name. Required for an individual buyer; omit for an entity. */
						lastName?: string | null;
						/** The buyer's entity name, in lieu of first and last name. Required for a non-individual buyer. */
						entityName?: string | null;
						/** The buyer's email address. Also the match key: an existing stakeholder with this email on the issuer is reused rather than duplicated. */
						email?: string | null;
					} | null;
					/** The sale price for ONE share, applied to every entry in `securities`. Carta records each line's proceeds as price times quantity and the transaction total as the sum of those lines, so no total is sent. `currencyCode` must be USD for V1; any other value is rejected. */
					pricePerShare?: {
						/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
						currencyCode?: CartaJsonValue | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The securities being sold, one entry per security. Every entry must belong to `issuerId`, and no security may appear twice. For an option grant Carta derives the resulting certificate from the grant by cashless exercise. On read, each entry also carries its settlement outcome and — for option grants once the issuer has approved option cost — its tax reference. */
					securities?: Array<{
						/** The kind of security, lowercase on the wire: "option_grant" or "certificate". */
						securityType?: string | null;
						/** The identifier of the option grant or certificate, as returned by the holdings read endpoints. */
						securityId?: string | null;
						/** Which tax pool of an option grant is being sold, uppercase on the wire: "ISO" or "NSO". Option grants only; rejected for a certificate. Required when the grant is an ISO/NSO split, optional otherwise. Absent for a certificate. */
						stockOptionType?: string | null;
						/** The number of shares being sold for this security. Whole shares only; a fractional quantity is rejected. */
						quantity?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** The new certificate issued to the buyer. Populated once the transaction reaches SETTLED. Absent for a line that has not settled, and for a full repurchase, which yields no resulting security. */
						newCertificateId?: string | null;
						/** The date the transfer takes effect on the cap table. Populated once the transaction reaches SETTLED. */
						effectiveTransferDate?: {
							value?: string | null;
						} | null;
						/** The tax reference for an option grant, present once the issuer has approved option cost. Absent while the transaction is `PENDING_ISSUER_OPTION_COST_REVIEW`: until the issuer approves, the withholding is only an estimate the issuer can still change. In `PENDING_SETTLEMENT`, `TRANSACTION_CREATED`, `SETTLING` and `SETTLED` it is the final withholding the issuer approved and Carta settles with. A ... */
						taxReference?: {
							/** The per-jurisdiction withholding lines (federal, state, local, FICA, and so on). Aggregate these yourself; there is no summary block. The array is EMPTY, not a zero-amount line item, when no jurisdiction withholds on the exercise. That is common for an ISO line, but a jurisdiction that withholds on an ISO exercise (e.g. Pennsylvania) returns line items for it. */
							taxLineItems?: Array<{
								/** The name of the tax line, for example "federal income tax withholding" or "FICA". */
								name?: string | null;
								/** The withholding amount for this line. */
								withholdingAmount?: {
									/** The 3-letter currency code defined in ISO 4217. */
									currencyCode?: {
										value?: string | null;
									} | null;
									/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
									amount?: {
										/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
										value?: string | null;
									} | null;
								} | null;
								/** The exercise cost funded to the issuer alongside the withholding. */
								exerciseCost?: {
									/** The 3-letter currency code defined in ISO 4217. */
									currencyCode?: {
										value?: string | null;
									} | null;
									/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
									amount?: {
										/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
										value?: string | null;
									} | null;
								} | null;
							}> | null;
						} | null;
					}> | null;
					/** When you finalized the secondary transaction, as an RFC 3339 UTC timestamp; unset until then. Use it to tell whether finalizing is still yours to do: see the `PENDING_SETTLEMENT` state. */
					finalizedAt?: string | null;
				} | null;
		  }
		| CartaLanded;
	'issuers.finalizeSecondaryTransaction':
		| {
				/** The finalized secondary transaction, in full, as it now stands. */
				secondaryTransaction?: {
					/** Carta's identifier for the transaction, assigned when it is created. Persist this; every later call is addressed by it. */
					secondaryTransactionId?: string | null;
					/** Your own reference for this trade, unique within Carta. Stored verbatim and echoed back on every response so you can reconcile against your records. Carta's identifier for the transaction is `secondaryTransactionId`. Resending the same reference on create is how Carta recognises a retry: it answers `409`, naming the transaction the reference already created when that transaction belongs to this... */
					externalReferenceId?: string | null;
					/** The transaction's current lifecycle state, and the field to branch on, together with `finalizedAt` in `PENDING_SETTLEMENT`. Create returns `PENDING_SETTLEMENT` for a certificates-only transaction, which you may move money against and finalize immediately, or `PENDING_ISSUER_OPTION_COST_REVIEW` when it contains option grants, which must wait for the issuer to approve option cost before the tax f... */
					state?: string | null;
					/** The issuer's right-of-first-refusal decision: its outcome, when it was made and who made it. The outcome carries the transfer versus repurchase distinction. The issuer sees all three before approving the cap-table update. */
					rightOfFirstRefusal?: {
						/** The issuer's right-of-first-refusal outcome. `EXERCISED_BY_COMPANY` drives the repurchase path; `WAIVED` and `EXERCISED_BY_STAKEHOLDER` drive the transfer path. */
						outcome?: string | null;
						/** When the issuer decided `outcome`, as an RFC 3339 UTC timestamp, returned as you sent it. Must not be in the future. */
						decidedAt?: string | null;
						/** Who decided `outcome` on the issuer's behalf, as free text — for example a name and title. Trimmed of leading and trailing whitespace, and a blank value is rejected, so what you read back is the trimmed value. */
						decidedByName?: string | null;
					} | null;
					/** The buyer receiving the securities. Required when `rightOfFirstRefusal.outcome` is `WAIVED` or `EXERCISED_BY_STAKEHOLDER`; omit for `EXERCISED_BY_COMPANY`, where the issuer is the counterparty. Drives stakeholder creation in Carta where the buyer does not already exist. */
					buyerInformation?: {
						/** The buyer's first name. Required for an individual buyer; omit for an entity. */
						firstName?: string | null;
						/** The buyer's last name. Required for an individual buyer; omit for an entity. */
						lastName?: string | null;
						/** The buyer's entity name, in lieu of first and last name. Required for a non-individual buyer. */
						entityName?: string | null;
						/** The buyer's email address. Also the match key: an existing stakeholder with this email on the issuer is reused rather than duplicated. */
						email?: string | null;
					} | null;
					/** The sale price for ONE share, applied to every entry in `securities`. Carta records each line's proceeds as price times quantity and the transaction total as the sum of those lines, so no total is sent. `currencyCode` must be USD for V1; any other value is rejected. */
					pricePerShare?: {
						/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
						currencyCode?: CartaJsonValue | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The securities being sold, one entry per security. Every entry must belong to `issuerId`, and no security may appear twice. For an option grant Carta derives the resulting certificate from the grant by cashless exercise. On read, each entry also carries its settlement outcome and — for option grants once the issuer has approved option cost — its tax reference. */
					securities?: Array<{
						/** The kind of security, lowercase on the wire: "option_grant" or "certificate". */
						securityType?: string | null;
						/** The identifier of the option grant or certificate, as returned by the holdings read endpoints. */
						securityId?: string | null;
						/** Which tax pool of an option grant is being sold, uppercase on the wire: "ISO" or "NSO". Option grants only; rejected for a certificate. Required when the grant is an ISO/NSO split, optional otherwise. Absent for a certificate. */
						stockOptionType?: string | null;
						/** The number of shares being sold for this security. Whole shares only; a fractional quantity is rejected. */
						quantity?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** The new certificate issued to the buyer. Populated once the transaction reaches SETTLED. Absent for a line that has not settled, and for a full repurchase, which yields no resulting security. */
						newCertificateId?: string | null;
						/** The date the transfer takes effect on the cap table. Populated once the transaction reaches SETTLED. */
						effectiveTransferDate?: {
							value?: string | null;
						} | null;
						/** The tax reference for an option grant, present once the issuer has approved option cost. Absent while the transaction is `PENDING_ISSUER_OPTION_COST_REVIEW`: until the issuer approves, the withholding is only an estimate the issuer can still change. In `PENDING_SETTLEMENT`, `TRANSACTION_CREATED`, `SETTLING` and `SETTLED` it is the final withholding the issuer approved and Carta settles with. A ... */
						taxReference?: {
							/** The per-jurisdiction withholding lines (federal, state, local, FICA, and so on). Aggregate these yourself; there is no summary block. The array is EMPTY, not a zero-amount line item, when no jurisdiction withholds on the exercise. That is common for an ISO line, but a jurisdiction that withholds on an ISO exercise (e.g. Pennsylvania) returns line items for it. */
							taxLineItems?: Array<{
								/** The name of the tax line, for example "federal income tax withholding" or "FICA". */
								name?: string | null;
								/** The withholding amount for this line. */
								withholdingAmount?: {
									/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
									currencyCode?: CartaJsonValue | null;
									/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
									amount?: {
										/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
										value?: string | null;
									} | null;
								} | null;
								/** The exercise cost funded to the issuer alongside the withholding. */
								exerciseCost?: {
									/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
									currencyCode?: CartaJsonValue | null;
									/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
									amount?: {
										/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
										value?: string | null;
									} | null;
								} | null;
							}> | null;
						} | null;
					}> | null;
					/** When you finalized the secondary transaction, as an RFC 3339 UTC timestamp; unset until then. Use it to tell whether finalizing is still yours to do: see the `PENDING_SETTLEMENT` state. */
					finalizedAt?: string | null;
				} | null;
		  }
		| CartaLanded;
	'issuers.getCapitalizationTable': {
		/** The capitalization table object. */
		capitalizationTable?: {
			/** The identifier of the issuer. */
			issuerId?: string | null;
			/** Data returned in the response reflects the state of the capitalization table as of this date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
			asOfDate?: {
				value?: string | null;
			} | null;
			/** Summary information about the capitalization table. */
			summary?: {
				/** Total common shares of the company. This includes all outstanding and issued shares, and those that would be included if all options/warrants were exercised. */
				fullyDilutedShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Undiluted outstanding shares quantity. This is the sum of all `outstandingShares` across all `ShareClassSummary` objects. */
				outstandingShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Total currency amount raised. */
				cashRaised?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** Company-wide fully diluted shares, which ownership percentages divide by. Matches `fullyDilutedShares` unless your access is restricted to some of the company's share classes, in which case that field covers only those share classes and this one covers the whole company. */
				companyFullyDilutedShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Company-wide undiluted outstanding shares, which ownership percentages divide by. Matches `outstandingShares` unless your access is restricted to some of the company's share classes, in which case that field covers only those share classes and this one covers the whole company. */
				companyOutstandingShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Per share class summary information. */
			shareClassSummaries?: Array<{
				/** The identifier of the share class. */
				shareClassId?: string | null;
				/** List of option pool ids that are associated with this share class. */
				optionPoolIds?: Array<string> | null;
				/** See this Support article (https://support.carta.com/s/article/authorized-outstanding-issued-fully-diluted-shares) for information on fully diluted shares in a share class. */
				fullyDilutedShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** See this Support article (https://support.carta.com/s/article/authorized-outstanding-issued-fully-diluted-shares) for information on outstanding shares in a share class. */
				outstandingShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Total currency amount raised for share class. */
				cashRaised?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
			}> | null;
			/** Per option pool summary information. */
			optionPoolSummaries?: Array<{
				/** The identifier of the option pool. */
				optionPoolId?: string | null;
				/** The identifier of the share class used by the option pool to issue equity. */
				shareClassId?: string | null;
				/** Total common shares of an option pool if all outstanding grants and available equity in the option pool were exercised. */
				fullyDilutedShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Outstanding equity award derivatives. This includes: - Option Grants - Restricted Stock Units (RSU) - Stock Appreciation Rights (SAR) - Cash Bonus Unit (CBU) - International equity awards */
				outstandingEquityAwardDerivatives?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Board approved but unissued Restricted Stock Awards (RSAs). */
				outstandingCommittedRestrictedStockAwards?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The name of the option pool. */
				name?: string | null;
				/** The amount of shares authorized to be issued from the option pool. */
				authorizedShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The timestamp when the option pool was terminated. */
				terminatedDatetime?: {
					value?: string | null;
				} | null;
			}> | null;
			/** Per warrant block summary information. */
			warrantBlockSummaries?: Array<{
				/** The identifier of the warrant block. */
				warrantBlockId?: string | null;
				/** The identifier of the share class for this warrant block. */
				shareClassId?: string | null;
				/** Number of shares if all warrants converted to shares. */
				fullyDilutedShares?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Outstanding warrants quantity. */
				outstandingWarrants?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The cash raised for the warrants. */
				cashRaised?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
			}> | null;
			/** Per note block summary information. */
			noteBlockSummaries?: Array<{
				/** The identifier of the note block. */
				noteBlockId?: string | null;
				/** The cash raised for the note block. */
				cashRaised?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The total outstanding principal for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
				principal?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The total outstanding interest for the note block. */
				interest?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
			}> | null;
		} | null;
	};
	'issuers.getCertificate': {
		/** The requested certificate from the specified issuer. */
		certificate?: {
			/** The numeric identifier of the certificate, used as `id` on Get Certificate. List Transactions identifies the certificate by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the certificate. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Certificate. */
			securityId?: string | null;
			/** The UUID of the share class for this certificate. May be absent if there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this certificate. May be absent if the certificate has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The identifier of the issuer owning the certificate. */
			issuerId?: string | null;
			/** The numeric identifier (a UUID for LLC issuers) of the stakeholder that holds the certificate. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The name of the share class for the shares held in this certificate. */
			shareClassName?: string | null;
			/** The date the certificate was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The number of shares in the certificate. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The label representing this security (certificate). */
			securityLabel?: string | null;
			/** The cost of each share in the certificate. */
			pricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date the certificate was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The number of shares in the certificate that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the certificate that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the certificate that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the certificate was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The origin/history of the certificate, describing which prior security (if any) it was issued from and why. Needed to distinguish primary vs secondary issuances for cap table summaries. */
			precededBy?: {
				/** The reason the certificate was issued. See `CertificatePrecededByReason` for all supported values. */
				reason?: string | null;
				/** The list of predecessor securities that this certificate was issued from. Empty when the reason is ISSUED_FROM_SHARE_RESERVE. */
				securities?: Array<{
					/** The identifier of the predecessor security. */
					id?: string | null;
					/** The type of the predecessor security (e.g., "certificate", "option_grant", "restricted_stock_unit", "restricted_stock_award", "warrant", "convertible_note"). */
					type?: string | null;
					/** The human readable label of the predecessor security. */
					label?: string | null;
				}> | null;
			} | null;
			/** The date from which dividends start accruing on the security. */
			dividendAccrualStartDate?: {
				value?: string | null;
			} | null;
			/** The amount of invested capital that was returned to the stakeholder upon repurchase or redemption of the certificate. */
			returnedInvestedCapital?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The amount of invested capital that has not yet been returned to the stakeholder upon repurchase or redemption of the certificate. */
			unreturnedInvestedCapital?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The status of the 83(b) election filing for this certificate. Only set for securities where an 83(b) election is applicable. See `Form83BFilingStatus` for all supported values. */
			form83bFilingStatus?: string | null;
		} | null;
	};
	'issuers.getConvertibleNote': {
		/** The requested convertible note from the specified issuer. */
		convertibleNote?: {
			/** The numeric identifier of the convertible note, used as `id` on Get Convertible Note. List Transactions identifies the convertible note by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the convertible note. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Convertible Note. */
			securityId?: string | null;
			/** The identifier of the issuer owning the convertible note. */
			issuerId?: string | null;
			/** The numeric identifier (a UUID for LLC issuers) of the stakeholder that holds the convertible note. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The label representing this security (convertible note). */
			securityLabel?: string | null;
			/** The date and time the convertible note was issued. */
			issueDatetime?: {
				value?: string | null;
			} | null;
			/** The date and time the convertible note was converted to a certificate. */
			conversionDatetime?: {
				value?: string | null;
			} | null;
			/** The date and time the convertible note was canceled. */
			canceledDatetime?: {
				value?: string | null;
			} | null;
			/** The amount of cash that the stakeholder paid for the convertible note. For example, if the stakeholder invested $10,000, then $10,000 is the `cash_paid`. This field is also known as `principal`. */
			cashPaid?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date and time on which the convertible note matures. At maturity, the convertible note's `cash_paid` and `interest` must be paid back if the convertible note hasn't converted into equity. */
			maturityDatetime?: {
				value?: string | null;
			} | null;
			/** The accrued interest for the convertible note. */
			interest?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The note block associated with the convertible note. */
			noteBlock?: {
				/** The identifier of the note block. */
				id?: string | null;
				/** The name of the note block. */
				name?: string | null;
				/** The prefix of the note block. */
				prefix?: string | null;
				/** The type of the note related to the note block. */
				noteType?: string | null;
				/** The status of the note block. */
				status?: string | null;
			} | null;
			/** The length of time over which the interest due to the lender is calculated. */
			interestAccrualPeriod?: string | null;
			/** The annual interest rate that the note accrues. */
			interestRate?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The interest compounding period of the convertible note. */
			interestCompoundingPeriod?: string | null;
			/** The standardized way of counting the number of days between two dates. */
			dayCountBasis?: string | null;
			/** The valuation cap sets a maximum value at which a convertible security will convert into equity in the financing round. This valuation cap stands regardless of the valuation of the financing round. */
			priceCap?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The discount applied to the price per share when the note holder will purchase shares in the next fundraising round. 1 represents 1%. */
			discountPercentage?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Denotes any premium or multiplier applied to the `cash_paid` in the event of a change in control prior to the maturity date. 1 represents 1%. */
			changeInControlPercent?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** For convertibles to convert into the next equity round, terms may be included that specify that the round be of a certain size for the convertible to convert. */
			conversionTrigger?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The quantity of shares in this convertible note that were canceled */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
		} | null;
	};
	'issuers.getDraftOptionGrant': {
		/** The requested draft option grant */
		draftOptionGrant?: {
			/** Output only. The unique identifier of the draft option grant. */
			id?: string | null;
			/** Output only. The unique identifier of the draft option grant set. */
			draftOptionGrantSetId?: string | null;
			/** Output only. The unique identifier of the issuer. */
			issuerId?: string | null;
			/** Output only. The unique identifier of the option grant that is originated by this draft once it is issued. */
			optionGrantId?: string | null;
			/** Output only. The state of the draft option grant. Certain states are read-only and the draft option grant cannot be modified in those states. */
			state?: string | null;
			/** The type of the option grant. */
			stockOptionType?: string | null;
			/** The reason for granting the option. */
			grantReason?: string | null;
			/** The quantity of shares awarded in the option grant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Whether the option grant allows for early exercise. */
			earlyExercise?: boolean | null;
			/** The exercise price of the option grant. */
			exercisePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The stakeholder to whom this security will be issued. */
			stakeholder?: {
				/** The name of the stakeholder to whom this security will be issued. */
				name?: string | null;
				/** The email of the stakeholder to whom this security will be issued. */
				email?: string | null;
				/** The employee id of the stakeholder in the HR partner system. */
				employeeId?: string | null;
				/** The type of the stakeholder. */
				type?: string | null;
				/** The relationship of the stakeholder to the issuer. */
				relationship?: string | null;
			} | null;
			/** The compliance details of the stakeholder. */
			compliance?: {
				/** The country of residency of the stakeholder */
				countryOfResidency?: {
					value?: string | null;
				} | null;
				/** The state of residency of the stakeholder. Should only be provided if country_of_residency is USA. */
				stateOfResidency?: {
					value?: string | null;
				} | null;
				/** The federal exemption rule for the draft option grant. */
				federalExemption?: string | null;
			} | null;
			/** The vesting details of the option grant. */
			vesting?: {
				/** The template id of the vesting schedule. */
				templateId?: string | null;
				/** The effective start date of vesting. */
				startDate?: {
					/** Year of date. Use 0 if specifying a date without a year. */
					year?: number | null;
					/** Month of year. Use 0 if specifying a year without a month and day. */
					month?: number | null;
					/** Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a year by itself or a year and month where the day is not significant. */
					day?: number | null;
				} | null;
				/** Details of accelerated vesting of the draft option grant. */
				acceleration?: {
					/** The name of the acceleration vesting. */
					name?: string | null;
					/** Detailed terms of accelerated vesting of the draft option grant. */
					terms?: string | null;
				} | null;
			} | null;
			/** Additional notes about the option grant. */
			notes?: string | null;
			/** Output only. The timestamp when the option grant was created. */
			createTime?: {
				value?: string | null;
			} | null;
			/** Output only. The timestamp when the option grant was last updated. */
			updateTime?: {
				value?: string | null;
			} | null;
			/** A custom identifier for the draft option grant. */
			customLabel?: string | null;
			/** The board approval status for the draft option grant. */
			boardApproval?: string | null;
			/** The board approval date for the draft option grant. Only provide if the board_approval status is approved. */
			boardApprovalDate?: {
				/** Year of date. Use 0 if specifying a date without a year. */
				year?: number | null;
				/** Month of year. Use 0 if specifying a year without a month and day. */
				month?: number | null;
				/** Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a year by itself or a year and month where the day is not significant. */
				day?: number | null;
			} | null;
			/** The grant date for the draft option grant. */
			grantDate?: {
				/** Year of date. Use 0 if specifying a date without a year. */
				year?: number | null;
				/** Month of year. Use 0 if specifying a year without a month and day. */
				month?: number | null;
				/** Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a year by itself or a year and month where the day is not significant. */
				day?: number | null;
			} | null;
			/** The expiration date for the draft option grant. */
			expirationDate?: {
				/** Year of date. Use 0 if specifying a date without a year. */
				year?: number | null;
				/** Month of year. Use 0 if specifying a year without a month and day. */
				month?: number | null;
				/** Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a year by itself or a year and month where the day is not significant. */
				day?: number | null;
			} | null;
			/** The exercise periods for the draft option grant. */
			exercisePeriods?: {
				/** The quantity of "periods" (days, months or years) after voluntary termination that the stakeholder has to exercise their options. */
				voluntaryTerminationCount?: number | null;
				/** The unit of time for the voluntary termination period. */
				voluntaryTerminationPeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after involuntary termination that the stakeholder has to exercise their options. */
				involuntaryTerminationCauseCount?: number | null;
				/** The unit of time for the involuntary termination cause period. */
				involuntaryTerminationCausePeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after involuntary termination that the stakeholder has to exercise their options. */
				involuntaryTerminationCount?: number | null;
				/** The unit of time for the involuntary termination period. */
				involuntaryTerminationPeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after death that the stakeholder has to exercise their options. */
				deathExerciseCount?: number | null;
				/** The unit of time for the death exercise period. */
				deathExercisePeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after disability that the stakeholder has to exercise their options. */
				disabilityExerciseCount?: number | null;
				/** The unit of time for the disability exercise period. */
				disabilityExercisePeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after retirement that the stakeholder has to exercise their options. */
				retirementExerciseCount?: number | null;
				/** The unit of time for the retirement exercise period. */
				retirementExercisePeriod?: string | null;
			} | null;
			/** Optional documents that are relevant to a draft option grant. */
			documents?: {
				/** Details about the form of option agreement. */
				formOfOptionAgreement?: {
					/** The name of the document. This is an output-only field and values provided by clients will be ignored when creating. */
					name?: string | null;
					/** The URL of the document. This is an output-only field and values provided by clients will be ignored when creating. */
					url?: string | null;
					/** The file identifier of the document. Files must be uploaded first through the Upload File (https://docs.carta.com/carta/reference/v1alpha1filesuploadfile) endpoint before their file identifiers can be referenced here. */
					fileId?: string | null;
				} | null;
				/** Details about the form of exercise agreement. */
				formOfExerciseAgreement?: {
					/** The name of the document. This is an output-only field and values provided by clients will be ignored when creating. */
					name?: string | null;
					/** The URL of the document. This is an output-only field and values provided by clients will be ignored when creating. */
					url?: string | null;
					/** The file identifier of the document. Files must be uploaded first through the Upload File (https://docs.carta.com/carta/reference/v1alpha1filesuploadfile) endpoint before their file identifiers can be referenced here. */
					fileId?: string | null;
				} | null;
				/** Details about the equity incentive plan. */
				equityIncentivePlan?: {
					/** The name of the document. This is an output-only field and values provided by clients will be ignored when creating. */
					name?: string | null;
					/** The URL of the document. This is an output-only field and values provided by clients will be ignored when creating. */
					url?: string | null;
					/** The file identifier of the document. Files must be uploaded first through the Upload File (https://docs.carta.com/carta/reference/v1alpha1filesuploadfile) endpoint before their file identifiers can be referenced here. */
					fileId?: string | null;
				} | null;
				/** Details about other additional documents. Max of 100 items. */
				additionalDocuments?: Array<{
					/** The name of the document. This is an output-only field and values provided by clients will be ignored when creating. */
					name?: string | null;
					/** The URL of the document. This is an output-only field and values provided by clients will be ignored when creating. */
					url?: string | null;
					/** The file identifier of the document. Files must be uploaded first through the Upload File (https://docs.carta.com/carta/reference/v1alpha1filesuploadfile) endpoint before their file identifiers can be referenced here. */
					fileId?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'issuers.getIssuer': {
		/** An issuer. */
		issuer?: {
			/** The identifier of the issuer. */
			id?: string | null;
			/** The legal name of the issuer. */
			legalName?: string | null;
			/** The operating, or doing business as (DBA), name of the issuer. */
			doingBusinessAsName?: string | null;
			/** The URL of the issuer’s website. */
			website?: string | null;
		} | null;
	};
	'issuers.getOptionGrant': {
		/** The requested option grant issued by the specified issuer. */
		optionGrant?: {
			/** The numeric identifier of the option grant, used as `id` on Get Option Grant. List Transactions identifies the option grant by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the option grant. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Option Grant. */
			securityId?: string | null;
			/** The UUID of the share class for this option grant. May be absent if there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this option grant. May be absent if the grant has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The identifier of the issuer that issued the option grant. */
			issuerId?: string | null;
			/** The numeric identifier (a UUID for LLC issuers) of the stakeholder that holds the option grant. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The name of the equity incentive plan (i.e., option plan) associated with this option grant. */
			equityIncentivePlanName?: string | null;
			/** The date the option grant was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The date the option grant began vesting. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The date the option grant received board approval. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the option grant was accepted by the stakeholder. */
			stakeholderAcceptanceDate?: {
				value?: string | null;
			} | null;
			/** The date when this option grant was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The expiration date of the option grant (commonly 10 years from the grant issuance date). */
			grantExpirationDate?: {
				value?: string | null;
			} | null;
			/** The last date the stakeholder can exercise the option grant. */
			lastExercisableDate?: {
				value?: string | null;
			} | null;
			/** The date this option grant became disqualified. */
			disqualificationDate?: {
				value?: string | null;
			} | null;
			/** True if the grant has ISO/NSO split. False otherwise. Learn more about the ISO $100K limit and ISO/NSO splits (https://support.carta.com/s/article/100k-rule). */
			isoNsoSplit?: boolean | null;
			/** The stock option type at time of issuance. For grants issued as ISO that subsequently failed to meet ISO qualifications, the type will remain ISO. Refer to the disqualification date for information regarding the disqualification of the grant's ISO shares. */
			stockOptionType?: string | null;
			/** The total number of options in the grant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of stock options from this grant that have not been exercised, expired, forfeited, or canceled */
			outstandingQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of stock options from this grant that have vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of stock options from this grant that have been exercised into shares. */
			exercisedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The exercise price of the options in the grant. */
			exercisePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The label representing this security (option grant). */
			securityLabel?: string | null;
			/** True if the option grant is eligible for early exercising; false if the option grant is not eligible for early exercising. */
			earlyExercisable?: boolean | null;
			/** The list of all vesting events associated with this grant. For time based vesting events, both past and future vesting details will be available. For performance and milestone based vesting, only achieved vesting events will be available. */
			vestingEvents?: Array<{
				/** The identifier of the option grant vesting event. */
				id?: string | null;
				/** The date of the vesting event. For milestone-based vesting events, `vestDate` will be omitted until the security has vested. */
				vestDate?: {
					value?: string | null;
				} | null;
				/** The number of shares being vested in this vesting event by this event’s date. *Deprecated: use `maxQuantity`, `targetQuantity`, `vestedQuantity` fields instead.* For vesting events from strictly time-based vesting schedules, this field will be the amount of shares vesting in the tranche represented by this vesting event, regardless of whether the tranche has actually vested. For vesting events ... */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The total number of ISOs vested in this vesting event. */
				isoQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The total number of NSOs vested in this vesting event. */
				nsoQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Indicates that this vesting event has associated performance or milestone vesting conditions. `performanceCondition` will be `true` for milestone- and performance-based vesting events. For performance-based vesting events, `performanceCondition` indicates that a performance condition exists, not that it has been met. */
				performanceCondition?: boolean | null;
				/** Indicates that this vesting event has vested. */
				vested?: boolean | null;
				/** The maximum number of shares vested in this vesting event. For vesting events with performance conditions, this value will be based on the maximum payout defined within the performance condition. For regular time-based vesting events, this value will be equivalent to the target_payout field. */
				maxQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The target number of shares vested in this vesting event. The target number of shares reflects the number of shares that have vested or should vest within the vesting event independent of any performance condition payout details. If this vesting event has no performance condition, then this value will reflect the value that is or will be in the `vestedQuantity` field. */
				targetQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The actual number of shares vested in this vesting event. This value will only be set if the vesting event is actually vested (i.e., the `vested` field is `true`). Otherwise, if the vesting event is unvested, then this value will be unset. */
				vestedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The list of all exercises associated with this grant. */
			exercises?: Array<{
				/** The number of shares requested to be exercised. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date of the fair market value relevant to this exercise. */
				fairMarketValueAsOfDate?: {
					value?: string | null;
				} | null;
				/** The date when the exercise request was initiated. */
				exerciseDate?: {
					value?: string | null;
				} | null;
				/** The status of the exercise request. */
				status?: string | null;
				/** The identifier of the certificate that was issued. This field is set if the exercise has been completed and a certificate has been issued. */
				certificateId?: string | null;
				/** The type of exercise request. */
				exerciseType?: string | null;
				/** *Deprecated* True if the exercise option grant type is ISO. False otherwise. */
				qualified?: boolean | null;
				/** The identifier of the exercise. */
				exerciseId?: string | null;
			}> | null;
			/** The date that the option grant was terminated. This commonly matches the date the company's relationship with the stakeholder was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The vesting schedule information associated with the restricted stock award. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of options in the grant that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that were forfeited. */
			forfeitedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the option grant was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The exercise periods for the option grant. Unset values within this field will be inherited from the equity plan from with the option was granted. */
			exercisePeriods?: {
				/** The quantity of "periods" (days, months or years) after voluntary termination that the stakeholder has to exercise their options. */
				voluntaryTerminationCount?: number | null;
				/** The unit of time for the voluntary termination period. */
				voluntaryTerminationPeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after involuntary termination that the stakeholder has to exercise their options. */
				involuntaryTerminationCauseCount?: number | null;
				/** The unit of time for the involuntary termination cause period. */
				involuntaryTerminationCausePeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after involuntary termination that the stakeholder has to exercise their options. */
				involuntaryTerminationCount?: number | null;
				/** The unit of time for the involuntary termination period. */
				involuntaryTerminationPeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after death that the stakeholder has to exercise their options. */
				deathExerciseCount?: number | null;
				/** The unit of time for the death exercise period. */
				deathExercisePeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after disability that the stakeholder has to exercise their options. */
				disabilityExerciseCount?: number | null;
				/** The unit of time for the disability exercise period. */
				disabilityExercisePeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after retirement that the stakeholder has to exercise their options. */
				retirementExerciseCount?: number | null;
				/** The unit of time for the retirement exercise period. */
				retirementExercisePeriod?: string | null;
			} | null;
			/** The name of the share class that the shares underlying this option grant belong to. */
			shareClassName?: string | null;
		} | null;
	};
	'issuers.getPhantom': {
		/** The requested phantom issued by the specified issuer. */
		phantom?: {
			/** The numeric identifier of the phantom, used as `id` on Get Phantom. List Transactions identifies the phantom by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the phantom. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Phantom. */
			securityId?: string | null;
			/** The UUID of the share class underlying this phantom. Absent when there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this phantom. Absent when the phantom has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The numeric identifier of the issuer that issued the phantom. */
			issuerId?: string | null;
			/** The numeric identifier of the stakeholder that currently holds the phantom. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The label representing this security (phantom). */
			securityLabel?: string | null;
			/** The UUID of the equity plan the phantom was issued from. Matches `equityPlanId` on List Transactions. Absent when the phantom was issued against a share class without a plan. */
			equityPlanId?: string | null;
			/** The date the phantom was issued. The issue date can occur after the vesting start date. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The date the phantom received board approval. Absent when no board approval date was recorded. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The expiration date of the phantom. Absent when the phantom has no expiration date. */
			grantExpirationDate?: {
				value?: string | null;
			} | null;
			/** The date when this phantom was canceled. Absent when the phantom has not been canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date that the phantom was terminated. Absent when the phantom has not been terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The last date the stakeholder can exercise the phantom: the end of the post-termination exercise period when the phantom was terminated, otherwise the expiration date. Absent when neither is known. */
			lastExercisableDate?: {
				value?: string | null;
			} | null;
			/** The date and time when the phantom was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The date the phantom began vesting. Absent when the phantom does not vest. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The vesting schedule information associated with this phantom. Absent when the phantom has no vesting schedule. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of phantom units in the grant, as issued. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units from this grant that have not been exercised, settled, expired, forfeited, or canceled. */
			outstandingQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units from this grant that have vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units from this grant that have been exercised. */
			exercisedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units in the grant that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units in the grant that were forfeited. */
			forfeitedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units in the grant that expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units in the grant that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units in the grant that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The base value above which the phantom holder receives cash appreciation. Absent when no base value was recorded. */
			baseValue?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The upper price cap above which additional appreciation is not paid out. Absent when the phantom has no cap. */
			upperPrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** True if the phantom is eligible for early exercising; false if the phantom is not eligible for early exercising. */
			earlyExercisable?: boolean | null;
			/** The hurdle the phantom has to exceed before it pays out. Absent when the phantom has no threshold. */
			threshold?: {
				/** The value the phantom has to exceed before it pays out, applied as `type` says. */
				amount?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** Whether `amount` applies per unit of the phantom or to the phantom in aggregate. */
				type?: string | null;
			} | null;
			/** True if the phantom is dilutive to its equity plan, counting against the plan's available units; false if it is not. */
			dilutive?: boolean | null;
			/** The list of all exercises of this phantom. */
			exercises?: Array<{
				/** The number of phantom units exercised. */
				exercisedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares withheld by the issuer as payment for the holder's tax obligation resulting from the exercise. Absent when no shares were withheld. */
				withheldQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares ultimately delivered to the holder, net of any shares withheld by the issuer. Absent when the exercise settled in cash. */
				settledQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date of the exercise. */
				exerciseDate?: {
					value?: string | null;
				} | null;
				/** The numeric identifier of the certificate the exercise settled into, used as `id` on Get Certificate. Empty when the exercise settled in cash, into a share lot or off platform. */
				certificateId?: string | null;
				/** The cash paid to the holder by a cash-settled exercise. Absent when the exercise did not settle in cash. */
				cashAcquired?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The date the cash of a cash-settled exercise was paid. Absent when the exercise did not settle in cash. */
				cashAcquiredDate?: {
					value?: string | null;
				} | null;
			}> | null;
			/** The list of all settlements of this phantom. */
			settlements?: Array<{
				/** The date of the settlement. */
				settledDate?: {
					value?: string | null;
				} | null;
				/** The number of phantom units that left the grant in the settlement: `canceledQuantity` plus `forfeitedQuantity`. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of vested phantom units canceled as part of the settlement. */
				canceledQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of unvested phantom units forfeited as part of the settlement. */
				forfeitedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The total cash paid to the holder by the settlement; zero for a buyback at no cost. Absent when no amount was recorded. */
				amount?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The cash paid per settled unit. Absent when no price per unit was recorded. */
				pricePerUnit?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
			}> | null;
		} | null;
	};
	'issuers.getPiu': {
		/** The requested PIU issued by the specified issuer. */
		piu?: {
			/** The numeric identifier of the PIU, used as `id` on Get PIU. List Transactions identifies the PIU by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the PIU. Matches `securityId` on List Transactions. Can also be passed as `id` on Get PIU. */
			securityId?: string | null;
			/** The UUID of the share class underlying this PIU. Absent when there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this PIU. Absent when the PIU has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The numeric identifier of the issuer that issued the PIU. */
			issuerId?: string | null;
			/** The numeric identifier of the stakeholder that currently holds the PIU. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The label representing this security (PIU). */
			securityLabel?: string | null;
			/** The UUID of the equity plan the PIU was issued from. Matches `equityPlanId` on List Transactions. Absent when the PIU was issued against a share class without a plan. */
			equityPlanId?: string | null;
			/** The date the PIU was issued. The issue date can occur after the vesting start date. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The date the PIU received board approval. Absent when no board approval date was recorded. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the PIU began vesting. Absent when the PIU does not vest. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The vesting schedule information associated with this PIU. Absent when the PIU has no vesting schedule. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of units in the PIU, as issued. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of units in the PIU that are still outstanding. */
			outstandingQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of units in the PIU that have vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of units in the PIU that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of units in the PIU that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of units in the PIU that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date when this PIU was canceled. Absent when the PIU has not been canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date that the PIU was terminated. Absent when the PIU has not been terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The date and time when the PIU was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The hurdle the issuer's value has to exceed before the PIU shares in its gains. Absent when the PIU has no threshold. */
			threshold?: {
				/** The value the issuer has to exceed before the PIU shares in its gains, applied as `type` says. */
				amount?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** Whether `amount` applies per unit of the PIU or to the PIU in aggregate. */
				type?: string | null;
			} | null;
			/** The total cost the holder paid to acquire the PIU. Absent when no acquisition cost was recorded. */
			acquisitionCost?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The amount of cash the holder paid for the PIU. Absent when no cash payment was recorded. */
			cashPaid?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The UUID of the security this PIU was issued from, such as the certificate that was transferred; the first one when there are several. Matches `precededBySecurityId` on List Transactions. Absent when the PIU was issued directly from the share reserve. */
			precededBySecurityId?: string | null;
		} | null;
	};
	'issuers.getRestrictedStockAward': {
		/** The requested restricted stock award from the specified issuer. */
		restrictedStockAward?: {
			/** The numeric identifier of the restricted stock award, used as `id` on Get Restricted Stock Award. List Transactions identifies the restricted stock award by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the restricted stock award. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Restricted Stock Award. */
			securityId?: string | null;
			/** The UUID of the share class for this restricted stock award. May be absent if there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this restricted stock award. May be absent if the award has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The identifier of the issuer owning the restricted stock award. */
			issuerId?: string | null;
			/** The numeric identifier (a UUID for LLC issuers) of the stakeholder that holds the restricted stock award. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The name of the equity incentive plan (i.e., option plan) associated with this restricted stock award. */
			equityIncentivePlanName?: string | null;
			/** The name of the share class that this restricted stock award belongs to. */
			shareClassName?: string | null;
			/** The date the restricted stock award was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The start date of the vesting period for the restricted stock award. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award received board approval. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award was accepted by the stakeholder. */
			stakeholderAcceptanceDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award was terminated. This commonly matches the date the company's relationship with the stakeholder was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The number of restricted stock units in the award. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of vested shares in the stock award. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The label representing this security (restricted stock award). */
			securityLabel?: string | null;
			/** The cost of each share in the restricted stock award. */
			pricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The list of all vesting events associated with the restricted stock award. */
			vestingEvents?: Array<{
				/** The identifier of the restricted stock award vesting event. */
				id?: string | null;
				/** The date of the vesting event. For milestone-based vesting events, `vestDate` will be omitted until the security has vested. */
				vestDate?: {
					value?: string | null;
				} | null;
				/** The number of shares being vested in this vesting event by this event’s date. *Deprecated: use `maxQuantity`, `targetQuantity`, `vestedQuantity` fields instead.* For vesting events from strictly time-based vesting schedules, this field will be the amount of shares vesting in the tranche represented by this vesting event, regardless of whether the tranche has actually vested. For vesting events ... */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Indicates that this vesting event has associated performance or milestone vesting conditions. `performanceCondition` will be `true` for milestone- and performance-based vesting events. For performance-based vesting events, `performanceCondition` indicates that a performance condition exists, not that it has been met. */
				performanceCondition?: boolean | null;
				/** Indicates that this vesting event has vested. */
				vested?: boolean | null;
				/** The maximum number of shares vested in this vesting event. For vesting events with performance conditions, this value will be based on the maximum payout defined within the performance condition. For regular time-based vesting events, this value will be equivalent to the target_payout field. */
				maxQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The target number of shares vested in this vesting event. The target number of shares reflects the number of shares that have vested or should vest within the vesting event independent of any performance condition payout details. If this vesting event has no performance condition, then this value will reflect the value that is or will be in the `vestedQuantity` field. */
				targetQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The actual number of shares vested in this vesting event. This value will only be set if the vesting event is actually vested (i.e., the `vested` field is `true`). Otherwise, if the vesting event is unvested, then this value will be unset. */
				vestedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The vesting schedule information associated with the restricted stock award. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of shares in the restricted stock award that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock award that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock award that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the restricted stock award was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The origin/history of the restricted stock award, describing which prior security (if any) it was issued from and why. Needed to distinguish primary vs secondary issuances for cap table summaries. */
			precededBy?: {
				/** The reason the restricted stock award was issued. See `RestrictedStockAwardPrecededByReason` for all supported values. */
				reason?: string | null;
				/** The list of predecessor securities that this restricted stock award was issued from. Empty when the reason is ISSUED_FROM_SHARE_RESERVE. */
				securities?: Array<{
					/** The identifier of the predecessor security. */
					id?: string | null;
					/** The type of the predecessor security (e.g., "certificate", "option_grant", "restricted_stock_unit", "restricted_stock_award", "warrant", "convertible_note"). */
					type?: string | null;
					/** The human readable label of the predecessor security. */
					label?: string | null;
				}> | null;
			} | null;
			/** The status of the 83(b) election filing for this restricted stock award. Only set for securities where an 83(b) election is applicable. See `Form83BFilingStatus` for all supported values. */
			form83bFilingStatus?: string | null;
		} | null;
	};
	'issuers.getRestrictedStockUnit': {
		/** The requested restricted stock unit from the specified issuer. */
		restrictedStockUnit?: {
			/** The numeric identifier of the restricted stock unit, used as `id` on Get Restricted Stock Unit. List Transactions identifies the restricted stock unit by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the restricted stock unit. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Restricted Stock Unit. */
			securityId?: string | null;
			/** The UUID of the share class for this restricted stock unit. May be absent if there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this restricted stock unit. May be absent if the unit has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The identifier of the issuer owning the restricted stock unit. */
			issuerId?: string | null;
			/** The numeric identifier (a UUID for LLC issuers) of the stakeholder that received the restricted stock unit. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The name of the equity incentive plan (i.e., option plan) associated with the restricted stock unit. */
			equityIncentivePlanName?: string | null;
			/** The date the restricted stock unit was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The start date of the vesting period for the restricted stock unit, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock unit received board approval. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock unit was accepted by the stakeholder, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
			stakeholderAcceptanceDate?: {
				value?: string | null;
			} | null;
			/** The total quantity of shares in the restricted stock unit grant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of restricted stock units in the grant that have been vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of restricted stock units in the grant that has been settled. */
			releasedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The price of each share that has been released from the restricted stock unit grant. */
			releasePricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The total quantity of restricted stock units in this grant that have been released to the stakeholder. */
			netSettledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The label representing this security (restricted stock unit). */
			securityLabel?: string | null;
			/** The list of all vesting events associated with these restricted stock units. */
			vestingEvents?: Array<{
				/** The identifier of the restricted stock unit vesting event. */
				id?: string | null;
				/** The date of the vesting event. For milestone-based vesting events, `vestDate` will be omitted until the security has vested. */
				vestDate?: {
					value?: string | null;
				} | null;
				/** The number of shares being vested in this vesting event by this event’s date. *Deprecated: use `maxQuantity`, `targetQuantity`, `vestedQuantity` fields instead.* For vesting events from strictly time-based vesting schedules, this field will be the amount of shares vesting in the tranche represented by this vesting event, regardless of whether the tranche has actually vested. For vesting events ... */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Indicates that this vesting event has associated performance or milestone vesting conditions. `performanceCondition` will be `true` for milestone- and performance-based vesting events. For performance-based vesting events, `performanceCondition` indicates that a performance condition exists, not that it has been met. */
				performanceCondition?: boolean | null;
				/** Indicates that this vesting event has vested. */
				vested?: boolean | null;
				/** The maximum number of shares vested in this vesting event. For vesting events with performance conditions, this value will be based on the maximum payout defined within the performance condition. For regular time-based vesting events, this value will be equivalent to the target_payout field. */
				maxQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The target number of shares vested in this vesting event. The target number of shares reflects the number of shares that have vested or should vest within the vesting event independent of any performance condition payout details. If this vesting event has no performance condition, then this value will reflect the value that is or will be in the `vestedQuantity` field. */
				targetQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The actual number of shares vested in this vesting event. This value will only be set if the vesting event is actually vested (i.e., the `vested` field is `true`). Otherwise, if the vesting event is unvested, then this value will be unset. */
				vestedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The date the restricted stock unit was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock unit was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The list of all settlements associated with these restricted stock units. */
			settlements?: Array<{
				/** The date of the settlement. */
				settlementDate?: {
					value?: string | null;
				} | null;
				/** The quantity released during the settlement. */
				releaseQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The quantity sold in a cashless transaction to cover the cost of the settlement. */
				saleQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The quantity withheld during the settlement. */
				withholdingQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The net quantity settled after quantities are sold or withheld. */
				netSettlementQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The price to settle one unit of the RSU. */
				settlementPrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The resource identifier for the certificate that was generated as part of the transaction. */
				certificateId?: string | null;
				/** The label of the certificate that was generated as part of the transaction (e.g. CS-107). */
				certificateLabel?: string | null;
			}> | null;
			/** The vesting schedule information associated with the restricted stock unit. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of shares in the restricted stock unit that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that were forfeited. */
			forfeitedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the restricted stock unit was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
		} | null;
	};
	'issuers.getSecondaryTransaction': {
		/** The requested secondary transaction, in full. */
		secondaryTransaction?: {
			/** Carta's identifier for the transaction, assigned when it is created. Persist this; every later call is addressed by it. */
			secondaryTransactionId?: string | null;
			/** Your own reference for this trade, unique within Carta. Stored verbatim and echoed back on every response so you can reconcile against your records. Carta's identifier for the transaction is `secondaryTransactionId`. Resending the same reference on create is how Carta recognises a retry: it answers `409`, naming the transaction the reference already created when that transaction belongs to this... */
			externalReferenceId?: string | null;
			/** The transaction's current lifecycle state, and the field to branch on, together with `finalizedAt` in `PENDING_SETTLEMENT`. Create returns `PENDING_SETTLEMENT` for a certificates-only transaction, which you may move money against and finalize immediately, or `PENDING_ISSUER_OPTION_COST_REVIEW` when it contains option grants, which must wait for the issuer to approve option cost before the tax f... */
			state?: string | null;
			/** The issuer's right-of-first-refusal decision: its outcome, when it was made and who made it. The outcome carries the transfer versus repurchase distinction. The issuer sees all three before approving the cap-table update. */
			rightOfFirstRefusal?: {
				/** The issuer's right-of-first-refusal outcome. `EXERCISED_BY_COMPANY` drives the repurchase path; `WAIVED` and `EXERCISED_BY_STAKEHOLDER` drive the transfer path. */
				outcome?: string | null;
				/** When the issuer decided `outcome`, as an RFC 3339 UTC timestamp, returned as you sent it. Must not be in the future. */
				decidedAt?: string | null;
				/** Who decided `outcome` on the issuer's behalf, as free text — for example a name and title. Trimmed of leading and trailing whitespace, and a blank value is rejected, so what you read back is the trimmed value. */
				decidedByName?: string | null;
			} | null;
			/** The buyer receiving the securities. Required when `rightOfFirstRefusal.outcome` is `WAIVED` or `EXERCISED_BY_STAKEHOLDER`; omit for `EXERCISED_BY_COMPANY`, where the issuer is the counterparty. Drives stakeholder creation in Carta where the buyer does not already exist. */
			buyerInformation?: {
				/** The buyer's first name. Required for an individual buyer; omit for an entity. */
				firstName?: string | null;
				/** The buyer's last name. Required for an individual buyer; omit for an entity. */
				lastName?: string | null;
				/** The buyer's entity name, in lieu of first and last name. Required for a non-individual buyer. */
				entityName?: string | null;
				/** The buyer's email address. Also the match key: an existing stakeholder with this email on the issuer is reused rather than duplicated. */
				email?: string | null;
			} | null;
			/** The sale price for ONE share, applied to every entry in `securities`. Carta records each line's proceeds as price times quantity and the transaction total as the sum of those lines, so no total is sent. `currencyCode` must be USD for V1; any other value is rejected. */
			pricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				currencyCode?: CartaJsonValue | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The securities being sold, one entry per security. Every entry must belong to `issuerId`, and no security may appear twice. For an option grant Carta derives the resulting certificate from the grant by cashless exercise. On read, each entry also carries its settlement outcome and — for option grants once the issuer has approved option cost — its tax reference. */
			securities?: Array<{
				/** The kind of security, lowercase on the wire: "option_grant" or "certificate". */
				securityType?: string | null;
				/** The identifier of the option grant or certificate, as returned by the holdings read endpoints. */
				securityId?: string | null;
				/** Which tax pool of an option grant is being sold, uppercase on the wire: "ISO" or "NSO". Option grants only; rejected for a certificate. Required when the grant is an ISO/NSO split, optional otherwise. Absent for a certificate. */
				stockOptionType?: string | null;
				/** The number of shares being sold for this security. Whole shares only; a fractional quantity is rejected. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The new certificate issued to the buyer. Populated once the transaction reaches SETTLED. Absent for a line that has not settled, and for a full repurchase, which yields no resulting security. */
				newCertificateId?: string | null;
				/** The date the transfer takes effect on the cap table. Populated once the transaction reaches SETTLED. */
				effectiveTransferDate?: {
					value?: string | null;
				} | null;
				/** The tax reference for an option grant, present once the issuer has approved option cost. Absent while the transaction is `PENDING_ISSUER_OPTION_COST_REVIEW`: until the issuer approves, the withholding is only an estimate the issuer can still change. In `PENDING_SETTLEMENT`, `TRANSACTION_CREATED`, `SETTLING` and `SETTLED` it is the final withholding the issuer approved and Carta settles with. A ... */
				taxReference?: {
					/** The per-jurisdiction withholding lines (federal, state, local, FICA, and so on). Aggregate these yourself; there is no summary block. The array is EMPTY, not a zero-amount line item, when no jurisdiction withholds on the exercise. That is common for an ISO line, but a jurisdiction that withholds on an ISO exercise (e.g. Pennsylvania) returns line items for it. */
					taxLineItems?: Array<{
						/** The name of the tax line, for example "federal income tax withholding" or "FICA". */
						name?: string | null;
						/** The withholding amount for this line. */
						withholdingAmount?: {
							/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
							currencyCode?: CartaJsonValue | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
						/** The exercise cost funded to the issuer alongside the withholding. */
						exerciseCost?: {
							/** The 3-letter currency code defined in ISO 4217. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
							currencyCode?: CartaJsonValue | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
					}> | null;
				} | null;
			}> | null;
			/** When you finalized the secondary transaction, as an RFC 3339 UTC timestamp; unset until then. Use it to tell whether finalizing is still yours to do: see the `PENDING_SETTLEMENT` state. */
			finalizedAt?: string | null;
		} | null;
	};
	'issuers.getStakeholder': {
		/** The requested stakeholder from the specified issuer. */
		stakeholder?: {
			/** The numeric identifier of the stakeholder, or its UUID for LLC issuers. Matches `stakeholderId` on the securities endpoints, such as List Option Grants. */
			id?: string | null;
			/** An identifier for the issuer related to the stakeholder. */
			issuerId?: string | null;
			/** The stakeholder's full legal name. */
			fullName?: string | null;
			/** The stakeholder's email. */
			email?: string | null;
			/** An employee identifier for the stakeholder, if it exists. */
			employeeId?: string | null;
			/** The relationship of the stakeholder with the issuer. This will not be set for all stakeholders. */
			relationship?: string | null;
			/** The group to which the stakeholder belongs. This will not be set for all stakeholders. */
			group?: string | null;
			/** The entity type of the stakeholder. This will not be set for all stakeholders. */
			entityType?: string | null;
			/** The address of the stakeholder. This will not be set for all stakeholders. */
			address?: {
				/** The country of the stakeholder's address. This will not be set for all stakeholders. */
				country?: string | null;
			} | null;
			/** The UUID of the stakeholder. It equals `stakeholderId` on List Transactions, so it ties each transaction to its stakeholder. For LLC issuers it is empty, because the stakeholder `id` is already a UUID. */
			uuid?: string | null;
		} | null;
	};
	'issuers.getStakeholderCapitalizationTable': {
		/** Stakeholder Capitalization table. */
		stakeholderCapitalizationTable?: {
			/** The identifier of the issuer. */
			issuerId?: string | null;
			/** Data returned in the response reflects the state of the capitalization table as of this date, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
			asOfDate?: {
				value?: string | null;
			} | null;
			/** List of stakeholder groups. */
			stakeholderGroups?: Array<{
				/** The identifier of the stakeholder group. */
				stakeholderGroupId?: string | null;
				/** The name of the stakeholder group. */
				stakeholderGroupName?: string | null;
				/** The list of stakeholders in this stakeholder group. */
				stakeholders?: Array<{
					/** The identifier of the stakeholder. */
					stakeholderId?: string | null;
					/** The name of the stakeholder. */
					stakeholderName?: string | null;
					/** A high-level capitalization table summary scoped to the stakeholder. */
					summary?: {
						/** Total common share equivalent of the company for this stakeholder. This includes all outstanding and issued shares, and those that would be included if all options and warrants were exercised. */
						fullyDilutedShares?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** Undiluted outstanding shares quantity. This is the sum of all `outstandingShares` across all `ShareClassSummary` objects. */
						outstandingShares?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** Total cash amount raised. */
						cashRaised?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
					} | null;
					/** Per share class summary information scoped to the stakeholder. */
					shareClassSummaries?: Array<{
						/** The identifier of the share class. */
						shareClassId?: string | null;
						/** The name of the share class. */
						name?: string | null;
						/** The fully diluted certificated shares for the share class. See this Support article (https://support.carta.com/s/article/authorized-outstanding-issued-fully-diluted-shares) for information on fully diluted shares in a share class. */
						fullyDilutedShares?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** The total outstanding certificates in the share class. See this Support article (https://support.carta.com/s/article/authorized-outstanding-issued-fully-diluted-shares) for information on outstanding shares in a share class. */
						outstandingShares?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** Total currency amount raised for share class. */
						cashRaised?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
					}> | null;
					/** Per option pool summary information scoped to the stakeholder. */
					optionPoolSummaries?: Array<{
						/** The identifier of the option pool. */
						optionPoolId?: string | null;
						/** The name of the option pool. */
						name?: string | null;
						/** The identifier of the share class used by the option pool to issue equity. */
						shareClassId?: string | null;
						/** Outstanding equity award derivatives. This includes: - Option Grants - Restricted Stock Units (RSUs) - Stock Appreciation Rights (SARs) - Cash Bonus Unit (CBUs) - International equity awards */
						outstandingEquityAwardDerivatives?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** Board approved but unissued Restricted Stock Awards (RSAs). */
						outstandingCommittedRestrictedStockAwards?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					}> | null;
					/** Per warrant block summary information scoped to the stakeholder. */
					warrantBlockSummaries?: Array<{
						/** The identifier of the warrant block. */
						warrantBlockId?: string | null;
						/** The name of the warrant block. */
						name?: string | null;
						/** The identifier of the share class for this warrant block. */
						shareClassId?: string | null;
						/** Common share equivalents if all warrants converted to shares. */
						fullyDilutedShares?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** Outstanding warrants quantity. */
						outstandingWarrants?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** The cash raised across all warrants. */
						cashRaised?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
					}> | null;
					/** Per note block summary scoped to the stakeholder. */
					noteBlockSummaries?: Array<{
						/** The identifier of the note block. */
						noteBlockId?: string | null;
						/** The cash raised for the note block. */
						cashRaised?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
						/** The total outstanding principal for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
						principal?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
						/** Total interest for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
						interest?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
						/** Total outstanding debt for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
						outstandingDebt?: {
							/** The 3-letter currency code defined in ISO 4217. */
							currencyCode?: {
								value?: string | null;
							} | null;
							/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
							amount?: {
								/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
								value?: string | null;
							} | null;
						} | null;
						/** The name of the note block. */
						name?: string | null;
					}> | null;
				}> | null;
				/** A capitalization table summary scoped to the stakeholder group. */
				summary?: {
					/** Total common share equivalent of the company for this stakeholder. This includes all outstanding and issued shares, and those that would be included if all options and warrants were exercised. */
					fullyDilutedShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Undiluted outstanding shares quantity. This is the sum of all `outstandingShares` across all `ShareClassSummary` objects. */
					outstandingShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total cash amount raised. */
					cashRaised?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
				} | null;
				/** Per share class summary information scoped to the stakeholder group. */
				shareClassSummaries?: Array<{
					/** The identifier of the share class. */
					shareClassId?: string | null;
					/** The name of the share class. */
					name?: string | null;
					/** The fully diluted certificated shares for the share class. See this Support article (https://support.carta.com/s/article/authorized-outstanding-issued-fully-diluted-shares) for information on fully diluted shares in a share class. */
					fullyDilutedShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The total outstanding certificates in the share class. See this Support article (https://support.carta.com/s/article/authorized-outstanding-issued-fully-diluted-shares) for information on outstanding shares in a share class. */
					outstandingShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total currency amount raised for share class. */
					cashRaised?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
				}> | null;
				/** Per option pool summary information scoped to the stakeholder group. */
				optionPoolSummaries?: Array<{
					/** The identifier of the option pool. */
					optionPoolId?: string | null;
					/** The name of the option pool. */
					name?: string | null;
					/** The identifier of the share class used by the option pool to issue equity. */
					shareClassId?: string | null;
					/** Outstanding equity award derivatives. This includes: - Option Grants - Restricted Stock Units (RSUs) - Stock Appreciation Rights (SARs) - Cash Bonus Unit (CBUs) - International equity awards */
					outstandingEquityAwardDerivatives?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Board approved but unissued Restricted Stock Awards (RSAs). */
					outstandingCommittedRestrictedStockAwards?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				}> | null;
				/** Per warrant block summary information scoped to the stakeholder group. */
				warrantBlockSummaries?: Array<{
					/** The identifier of the warrant block. */
					warrantBlockId?: string | null;
					/** The name of the warrant block. */
					name?: string | null;
					/** The identifier of the share class for this warrant block. */
					shareClassId?: string | null;
					/** Common share equivalents if all warrants converted to shares. */
					fullyDilutedShares?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Outstanding warrants quantity. */
					outstandingWarrants?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The cash raised across all warrants. */
					cashRaised?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
				}> | null;
				/** Per note block summary scoped to the stakeholder group. */
				noteBlockSummaries?: Array<{
					/** The identifier of the note block. */
					noteBlockId?: string | null;
					/** The cash raised for the note block. */
					cashRaised?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The total outstanding principal for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
					principal?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** Total interest for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
					interest?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** Total outstanding debt for the note block. The outstanding debt for the note block is the `principal` plus the `interest`. */
					outstandingDebt?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The name of the note block. */
					name?: string | null;
				}> | null;
			}> | null;
		} | null;
		/** A page token, which can be provided as the value of the `pageToken` query parameter to retrieve the next page. If this field is omitted, there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.getStakeholderEquitySummary': {
		/** The equity summary for the specified stakeholder. */
		equitySummary?: {
			/** The identifier of the issuer. */
			issuerId?: string | null;
			/** The identifier of the stakeholder. */
			stakeholderId?: string | null;
			/** The date the summary reflects, in 'YYYY-MM-DD' format. */
			asOfDate?: {
				value?: string | null;
			} | null;
			/** Cross-type totals for this stakeholder's equity. */
			totals?: {
				/** Total number of equity awards across all covered security types. */
				awardCount?: number | null;
				/** Total shares granted across certificates, RSAs, and RSUs (excludes option grants, which are reported separately as ISO and NSO quantities). */
				totalQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Total ISO option shares granted. */
				totalIsoQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Total NSO option shares granted. */
				totalNsoQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Certificate (common and preferred stock certificate) positions. */
			certificates?: {
				/** Rolled-up quantities across all of the stakeholder's certificates. */
				aggregations?: {
					/** Total certificate shares held (non-canceled). */
					totalQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total vested certificate shares. */
					vestedQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total number of certificates. */
					awardCount?: number | null;
				} | null;
				/** Individual certificate positions. */
				awards?: Array<{
					/** The identifier of the certificate. */
					id?: string | null;
					/** The identifier of the share class. */
					shareClassId?: string | null;
					/** The name of the share class. */
					shareClassName?: string | null;
					/** Number of shares on this certificate. */
					quantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Number of vested shares on this certificate. */
					vestedQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The status of the certificate (e.g. OUTSTANDING, PARTIALLY_TRANSFERRED, FULLY_TRANSFERRED, CANCELED). */
					status?: string | null;
					/** The date the certificate was issued, in 'YYYY-MM-DD' format. */
					issueDate?: string | null;
				}> | null;
			} | null;
			/** Option grant positions. */
			optionGrants?: {
				/** Rolled-up quantities across all of the stakeholder's option grants. */
				aggregations?: {
					/** Total non-canceled ISO shares granted. */
					totalIsoQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total non-canceled NSO shares granted. */
					totalNsoQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Vested ISO shares not yet exercised. */
					vestedIsoQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Vested NSO shares not yet exercised. */
					vestedNsoQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** ISO shares exercised. */
					exercisedIsoQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** NSO shares exercised. */
					exercisedNsoQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total number of option grants. */
					awardCount?: number | null;
				} | null;
				/** Individual option grant positions. */
				awards?: Array<{
					/** The identifier of the option grant. */
					id?: string | null;
					/** The identifier of the equity plan under which this grant was issued. */
					equityPlanId?: string | null;
					/** ISO shares on this grant (non-canceled). */
					totalIsoQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** NSO shares on this grant (non-canceled). */
					totalNsoQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Vested ISO shares not yet exercised. */
					vestedIsoQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Vested NSO shares not yet exercised. */
					vestedNsoQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** ISO shares exercised on this grant. */
					exercisedIsoQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** NSO shares exercised on this grant. */
					exercisedNsoQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Per-share exercise price. */
					exercisePrice?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The status of the option grant (e.g. OUTSTANDING, EXERCISED, CANCELED, EXPIRED). */
					status?: string | null;
					/** The date the grant was issued, in 'YYYY-MM-DD' format. */
					grantDate?: string | null;
					/** The date the grant expires, in 'YYYY-MM-DD' format. Omitted when not set. */
					expirationDate?: string | null;
					/** The date the grant was canceled, in 'YYYY-MM-DD' format. Omitted for non-canceled grants. */
					canceledDate?: string | null;
				}> | null;
			} | null;
			/** Restricted stock award positions. */
			restrictedStockAwards?: {
				/** Rolled-up quantities across all of the stakeholder's restricted stock awards. */
				aggregations?: {
					/** Total non-canceled RSA shares granted. */
					totalQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total vested RSA shares. */
					vestedQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total RSA shares repurchased or settled. */
					settledQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total number of restricted stock awards. */
					awardCount?: number | null;
				} | null;
				/** Individual restricted stock award positions. */
				awards?: Array<{
					/** The identifier of the restricted stock award. */
					id?: string | null;
					/** The identifier of the equity plan under which this award was issued. */
					equityPlanId?: string | null;
					/** Total shares granted on this award (non-canceled). */
					quantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Vested shares on this award. */
					vestedQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Shares repurchased or settled on this award. */
					settledQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The status of the award (e.g. OUTSTANDING, REPURCHASED, CANCELED). */
					status?: string | null;
					/** The date the award was granted, in 'YYYY-MM-DD' format. */
					grantDate?: string | null;
					/** The date the award was canceled, in 'YYYY-MM-DD' format. Omitted for non-canceled awards. */
					canceledDate?: string | null;
				}> | null;
			} | null;
			/** Restricted stock unit positions. */
			restrictedStockUnits?: {
				/** Rolled-up quantities across all of the stakeholder's restricted stock units. */
				aggregations?: {
					/** Total non-canceled RSU shares granted. */
					totalQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total vested RSU shares (including shares already settled). */
					vestedQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total RSU shares settled (released as stock or cash). */
					settledQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Unvested RSU shares remaining. */
					remainingQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Total number of restricted stock units. */
					awardCount?: number | null;
				} | null;
				/** Individual restricted stock unit positions. */
				awards?: Array<{
					/** The identifier of the restricted stock unit grant. */
					id?: string | null;
					/** The identifier of the equity plan under which this grant was issued. */
					equityPlanId?: string | null;
					/** Total shares granted on this RSU (non-canceled). */
					quantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Vested shares on this RSU (including settled). */
					vestedQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Settled shares on this RSU. */
					settledQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Unvested shares remaining on this RSU. */
					remainingQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The status of the RSU grant (e.g. OUTSTANDING, FULLY_SETTLED, CANCELED). */
					status?: string | null;
					/** The date the RSU was granted, in 'YYYY-MM-DD' format. */
					grantDate?: string | null;
					/** The date the RSU was canceled, in 'YYYY-MM-DD' format. Omitted for non-canceled grants. */
					canceledDate?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'issuers.getStockSplitAssetChanges':
		| {
				/** Whether any stock split occurred for the issuer after the request's `since` time. This can be true while `affectedAssets` is empty: a split occurred for the issuer, but none of the securities in the request were affected. */
				splitOccurredSince?: boolean | null;
				/** The effective date of the most recent split. Absent when no split occurred since the request's `since` time. */
				mostRecentSplitEffectiveDate?: {
					value?: string | null;
				} | null;
				/** The requested securities that a split affected. Securities that were not affected are omitted. */
				affectedAssets?: Array<{
					/** The kind of security, lowercase on the wire: "option_grant" or "certificate". */
					securityType?: string | null;
					/** The internal integer identifier of the security, encoded as a decimal string (e.g. "12345") — not a UUID. */
					securityId?: string | null;
					/** The share quantity before the earliest qualifying split. */
					preSplitQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The share quantity after the latest qualifying split. */
					postSplitQuantity?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The per-share price before the earliest qualifying split. For a certificate this is its price per share; for an option grant it is the exercise price. Absent when there is no price to report. */
					preSplitPrice?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The per-share price after the latest qualifying split. For a certificate this is its price per share; for an option grant it is the exercise price. Absent when there is no price to report. */
					postSplitPrice?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
				}> | null;
				/** The server time this response reflects. Store it and send it as `since` on the next request so no split occurring between polls is missed. */
				asOf?: {
					value?: string | null;
				} | null;
		  }
		| CartaLanded;
	'issuers.getWarrant': {
		/** The requested warrant from the specified issuer. */
		warrant?: {
			/** The numeric identifier of the warrant, used as `id` on Get Warrant. List Transactions identifies the warrant by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the warrant. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Warrant. */
			securityId?: string | null;
			/** The identifier of the issuer owning the warrant. */
			issuerId?: string | null;
			/** The numeric identifier (a UUID for LLC issuers) of the stakeholder that holds the warrant. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The label representing this security (warrant). */
			securityLabel?: string | null;
			/** The date and time the warrant was issued. */
			issueDatetime?: {
				value?: string | null;
			} | null;
			/** The number of shares in the warrant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time the warrant was canceled. */
			canceledDatetime?: {
				value?: string | null;
			} | null;
			/** The warrant block associated with the warrant. */
			warrantBlock?: {
				/** The identifier of the warrant block. */
				id?: string | null;
				/** The name of the warrant block. */
				name?: string | null;
				/** The prefix of the warrant block. */
				prefix?: string | null;
				/** The UUID of the share class of the shares held in the warrant block. */
				shareClassId?: string | null;
				/** The date and time the warrant block was approved by the board. */
				boardApprovalDatetime?: {
					value?: string | null;
				} | null;
				/** The exercise price of the warrant block. */
				exercisePrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
			} | null;
			/** The vesting schedule of the warrant. Absent if the warrant has no vesting schedule. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The list of all exercises associated with the warrant. */
			exercises?: Array<{
				/** The number of shares requested to be exercised. */
				exercisedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares withheld by the issuer as payment for the holder's tax obligation resulting from a transaction. */
				withheldQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares ultimately delivered to the holder as a result of converting the derivative security, net of any shares withheld by the issuer as payment for the holder's tax obligation. */
				settledQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date and time when the exercise was request by the holder. */
				exerciseDatetime?: {
					value?: string | null;
				} | null;
				/** The identifier of the certificate issued as a result of the warrant exercise event completing. */
				certificateId?: string | null;
			}> | null;
			/** The price paid to obtain the warrant. */
			purchasePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The quantity of shares in this warrant that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The quantity of shares in this warrant that were expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of shares in this warrant that have vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of shares in this warrant that have not been exercised, expired, or canceled. */
			outstandingQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date the warrant began vesting. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The exercise price of the warrant. Use this rather than `warrantBlock.exercisePrice`, which can differ or be absent. */
			exercisePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date and time the warrant received board approval. */
			boardApprovalDatetime?: {
				value?: string | null;
			} | null;
			/** The date and time the warrant expires. */
			expirationDatetime?: {
				value?: string | null;
			} | null;
			/** The date and time when the warrant was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The UUID of the share class for this warrant. May be absent if there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this warrant. May be absent if the warrant has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
		} | null;
	};
	'issuers.listCertificates': {
		/** The vesting schedules from the specified issuer. */
		certificates?: Array<{
			/** The numeric identifier of the certificate, used as `id` on Get Certificate. List Transactions identifies the certificate by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the certificate. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Certificate. */
			securityId?: string | null;
			/** The UUID of the share class for this certificate. May be absent if there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this certificate. May be absent if the certificate has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The identifier of the issuer owning the certificate. */
			issuerId?: string | null;
			/** The numeric identifier (a UUID for LLC issuers) of the stakeholder that holds the certificate. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The name of the share class for the shares held in this certificate. */
			shareClassName?: string | null;
			/** The date the certificate was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The number of shares in the certificate. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The label representing this security (certificate). */
			securityLabel?: string | null;
			/** The cost of each share in the certificate. */
			pricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date the certificate was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The number of shares in the certificate that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the certificate that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the certificate that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the certificate was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The origin/history of the certificate, describing which prior security (if any) it was issued from and why. Needed to distinguish primary vs secondary issuances for cap table summaries. */
			precededBy?: {
				/** The reason the certificate was issued. See `CertificatePrecededByReason` for all supported values. */
				reason?: string | null;
				/** The list of predecessor securities that this certificate was issued from. Empty when the reason is ISSUED_FROM_SHARE_RESERVE. */
				securities?: Array<{
					/** The identifier of the predecessor security. */
					id?: string | null;
					/** The type of the predecessor security (e.g., "certificate", "option_grant", "restricted_stock_unit", "restricted_stock_award", "warrant", "convertible_note"). */
					type?: string | null;
					/** The human readable label of the predecessor security. */
					label?: string | null;
				}> | null;
			} | null;
			/** The date from which dividends start accruing on the security. */
			dividendAccrualStartDate?: {
				value?: string | null;
			} | null;
			/** The amount of invested capital that was returned to the stakeholder upon repurchase or redemption of the certificate. */
			returnedInvestedCapital?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The amount of invested capital that has not yet been returned to the stakeholder upon repurchase or redemption of the certificate. */
			unreturnedInvestedCapital?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The status of the 83(b) election filing for this certificate. Only set for securities where an 83(b) election is applicable. See `Form83BFilingStatus` for all supported values. */
			form83bFilingStatus?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listConvertibleNotes': {
		/** The convertible notes returned in the `ListConvertibleNotes` response. */
		convertibleNotes?: Array<{
			/** The numeric identifier of the convertible note, used as `id` on Get Convertible Note. List Transactions identifies the convertible note by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the convertible note. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Convertible Note. */
			securityId?: string | null;
			/** The identifier of the issuer owning the convertible note. */
			issuerId?: string | null;
			/** The numeric identifier (a UUID for LLC issuers) of the stakeholder that holds the convertible note. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The label representing this security (convertible note). */
			securityLabel?: string | null;
			/** The date and time the convertible note was issued. */
			issueDatetime?: {
				value?: string | null;
			} | null;
			/** The date and time the convertible note was converted to a certificate. */
			conversionDatetime?: {
				value?: string | null;
			} | null;
			/** The date and time the convertible note was canceled. */
			canceledDatetime?: {
				value?: string | null;
			} | null;
			/** The amount of cash that the stakeholder paid for the convertible note. For example, if the stakeholder invested $10,000, then $10,000 is the `cash_paid`. This field is also known as `principal`. */
			cashPaid?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date and time on which the convertible note matures. At maturity, the convertible note's `cash_paid` and `interest` must be paid back if the convertible note hasn't converted into equity. */
			maturityDatetime?: {
				value?: string | null;
			} | null;
			/** The accrued interest for the convertible note. */
			interest?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The note block associated with the convertible note. */
			noteBlock?: {
				/** The identifier of the note block. */
				id?: string | null;
				/** The name of the note block. */
				name?: string | null;
				/** The prefix of the note block. */
				prefix?: string | null;
				/** The type of the note related to the note block. */
				noteType?: string | null;
				/** The status of the note block. */
				status?: string | null;
			} | null;
			/** The length of time over which the interest due to the lender is calculated. */
			interestAccrualPeriod?: string | null;
			/** The annual interest rate that the note accrues. */
			interestRate?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The interest compounding period of the convertible note. */
			interestCompoundingPeriod?: string | null;
			/** The standardized way of counting the number of days between two dates. */
			dayCountBasis?: string | null;
			/** The valuation cap sets a maximum value at which a convertible security will convert into equity in the financing round. This valuation cap stands regardless of the valuation of the financing round. */
			priceCap?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The discount applied to the price per share when the note holder will purchase shares in the next fundraising round. 1 represents 1%. */
			discountPercentage?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Denotes any premium or multiplier applied to the `cash_paid` in the event of a change in control prior to the maturity date. 1 represents 1%. */
			changeInControlPercent?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** For convertibles to convert into the next equity round, terms may be included that specify that the round be of a certain size for the convertible to convert. */
			conversionTrigger?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The quantity of shares in this convertible note that were canceled */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the `ListConvertibleNotes` response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listFairMarketValues': {
		/** The fair market values from the specified issuer. */
		fairMarketValues?: Array<{
			/** An identifier for the 409A fair market values. */
			id?: string | null;
			/** The date that this fair market valuation takes effect. */
			effectiveDate?: {
				value?: string | null;
			} | null;
			/** The date that this fair market valuation will expire. */
			expirationDate?: {
				value?: string | null;
			} | null;
			/** The date that this fair market valuation becomes stale. */
			staleDate?: {
				value?: string | null;
			} | null;
			/** A list of fair market values for each share class. */
			shareClassValuations?: Array<{
				/** The identifier of the share class. */
				shareClassId?: string | null;
				/** The name of the share class. */
				shareClassName?: string | null;
				/** True if this is a common share class; otherwise, false if this is a preferred share class. */
				common?: boolean | null;
				/** The fair market value for the share class. */
				price?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
			}> | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Fair Market Values response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listInterests': {
		/** The date as of which the interests information was requested. This field will default to the date when the interest information was retrieved (i.e., today's date). */
		asOfDate?: {
			value?: string | null;
		} | null;
		/** The interests for the specified issuer. */
		interests?: Array<{
			/** The unique identifier for the interest. */
			id?: string | null;
			/** The unique identifier for the issuer of the interest. */
			issuerId?: string | null;
			/** The unique identifier for the stakeholder that the interest is issued to. */
			stakeholderId?: string | null;
			/** The label of the interest. */
			interestLabel?: string | null;
			/** The name of the interest type. */
			interestTypeName?: string | null;
			/** The effective date of the interest. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The date the interest was accepted by the holder. */
			acceptanceDate?: {
				value?: string | null;
			} | null;
			/** Threshold details for the interest. */
			thresholdDetails?: {
				/** The value above which the holder is entitled to gains of the company’s value. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The threshold type. */
				type?: string | null;
			} | null;
			/** The strike price at which units of this interest type can be exercised. */
			exercisePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The price at which units of the interest type were issued. */
			originalIssuePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The amount invested by an investor to secure an interest. */
			investedCapital?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Value accrued on principal amount as of the effective date. */
			accruedValue?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The number of units represented by this interest. */
			issuedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of outstanding units, units that are 'active' for the interest. */
			outstandingQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of outstanding vested units. */
			outstandingVestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of exercised units. */
			exercisedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of repurchased units. */
			repurchasedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of cancelled units. */
			cancelledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of forfeited units. */
			forfeitedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Vesting Schedule for the interest if it has vesting behaviour enabled. */
			vestingSchedule?: {
				/** The vesting plan name associated with the interest. */
				name?: string | null;
				/** The vesting start date for the interest. */
				startDate?: {
					value?: string | null;
				} | null;
			} | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listIssuers': {
		issuers?: Array<{
			/** The identifier of the issuer. */
			id?: string | null;
			/** The legal name of the issuer. */
			legalName?: string | null;
			/** The operating, or doing business as (DBA), name of the issuer. */
			doingBusinessAsName?: string | null;
			/** The URL of the issuer’s website. */
			website?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Issuers response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listOptionExercises': {
		/** The option exercises from the specified issuer. */
		optionExercises?: Array<{
			/** The identifier of the option exercise. Note: It is possible for this ID to not exist for legacy reasons, in which case the value of this field will be `"NO_ID"` */
			id?: string | null;
			/** The identifier of the issuer that issued the option grant. */
			issuerId?: string | null;
			/** The identifier of the stakeholder that holds the option grant being exercised. */
			stakeholderId?: string | null;
			/** The identifier of the option grant being exercised. */
			optionGrantId?: string | null;
			/** The identifier of the certificate issued as a result of the option exercise event completing. */
			certificateId?: string | null;
			/** The number of shares being exercised from the related option grant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time in which the option exercise request was initiated. */
			exerciseTime?: {
				value?: string | null;
			} | null;
			/** The current state of the exercise request. */
			state?: string | null;
			/** The type of option exercise being requested. */
			exerciseType?: string | null;
			/** The type of the record associated with the option exercise. */
			recordType?: string | null;
			/** The tax withholding information associated with the option exercise. */
			taxWithholding?: Array<{
				/** The name of the tax withholding line item. */
				name?: string | null;
				/** The tax witholding percentage rate for the specified jurisdiction. */
				rate?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The tax to withhold for the specified jurisdiction. */
				taxes?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The jurisdiction for which the tax withholding is calculated. */
				jurisdiction?: {
					/** The city used to calculate tax withholding. */
					city?: string | null;
					/** The country subdivision used to calculate tax withholding. */
					countrySubdivision?: {
						value?: string | null;
					} | null;
					/** The country used to calculate tax withholding. */
					country?: {
						value?: string | null;
					} | null;
				} | null;
			}> | null;
			/** The money movement information associated with the option exercise. */
			moneyMovement?: {
				/** The date and time at which funds for the total cost of the exercise were received. */
				completionDate?: {
					value?: string | null;
				} | null;
			} | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listOptionGrants': {
		/** The vesting schedules from the specified issuer. */
		optionGrants?: Array<{
			/** The numeric identifier of the option grant, used as `id` on Get Option Grant. List Transactions identifies the option grant by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the option grant. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Option Grant. */
			securityId?: string | null;
			/** The UUID of the share class for this option grant. May be absent if there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this option grant. May be absent if the grant has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The identifier of the issuer that issued the option grant. */
			issuerId?: string | null;
			/** The numeric identifier (a UUID for LLC issuers) of the stakeholder that holds the option grant. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The name of the equity incentive plan (i.e., option plan) associated with this option grant. */
			equityIncentivePlanName?: string | null;
			/** The date the option grant was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The date the option grant began vesting. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The date the option grant received board approval. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the option grant was accepted by the stakeholder. */
			stakeholderAcceptanceDate?: {
				value?: string | null;
			} | null;
			/** The date when this option grant was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The expiration date of the option grant (commonly 10 years from the grant issuance date). */
			grantExpirationDate?: {
				value?: string | null;
			} | null;
			/** The last date the stakeholder can exercise the option grant. */
			lastExercisableDate?: {
				value?: string | null;
			} | null;
			/** The date this option grant became disqualified. */
			disqualificationDate?: {
				value?: string | null;
			} | null;
			/** True if the grant has ISO/NSO split. False otherwise. Learn more about the ISO $100K limit and ISO/NSO splits (https://support.carta.com/s/article/100k-rule). */
			isoNsoSplit?: boolean | null;
			/** The stock option type at time of issuance. For grants issued as ISO that subsequently failed to meet ISO qualifications, the type will remain ISO. Refer to the disqualification date for information regarding the disqualification of the grant's ISO shares. */
			stockOptionType?: string | null;
			/** The total number of options in the grant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of stock options from this grant that have not been exercised, expired, forfeited, or canceled */
			outstandingQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of stock options from this grant that have vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of stock options from this grant that have been exercised into shares. */
			exercisedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The exercise price of the options in the grant. */
			exercisePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The label representing this security (option grant). */
			securityLabel?: string | null;
			/** True if the option grant is eligible for early exercising; false if the option grant is not eligible for early exercising. */
			earlyExercisable?: boolean | null;
			/** The list of all vesting events associated with this grant. For time based vesting events, both past and future vesting details will be available. For performance and milestone based vesting, only achieved vesting events will be available. */
			vestingEvents?: Array<{
				/** The identifier of the option grant vesting event. */
				id?: string | null;
				/** The date of the vesting event. For milestone-based vesting events, `vestDate` will be omitted until the security has vested. */
				vestDate?: {
					value?: string | null;
				} | null;
				/** The number of shares being vested in this vesting event by this event’s date. *Deprecated: use `maxQuantity`, `targetQuantity`, `vestedQuantity` fields instead.* For vesting events from strictly time-based vesting schedules, this field will be the amount of shares vesting in the tranche represented by this vesting event, regardless of whether the tranche has actually vested. For vesting events ... */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The total number of ISOs vested in this vesting event. */
				isoQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The total number of NSOs vested in this vesting event. */
				nsoQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Indicates that this vesting event has associated performance or milestone vesting conditions. `performanceCondition` will be `true` for milestone- and performance-based vesting events. For performance-based vesting events, `performanceCondition` indicates that a performance condition exists, not that it has been met. */
				performanceCondition?: boolean | null;
				/** Indicates that this vesting event has vested. */
				vested?: boolean | null;
				/** The maximum number of shares vested in this vesting event. For vesting events with performance conditions, this value will be based on the maximum payout defined within the performance condition. For regular time-based vesting events, this value will be equivalent to the target_payout field. */
				maxQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The target number of shares vested in this vesting event. The target number of shares reflects the number of shares that have vested or should vest within the vesting event independent of any performance condition payout details. If this vesting event has no performance condition, then this value will reflect the value that is or will be in the `vestedQuantity` field. */
				targetQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The actual number of shares vested in this vesting event. This value will only be set if the vesting event is actually vested (i.e., the `vested` field is `true`). Otherwise, if the vesting event is unvested, then this value will be unset. */
				vestedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The list of all exercises associated with this grant. */
			exercises?: Array<{
				/** The number of shares requested to be exercised. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date of the fair market value relevant to this exercise. */
				fairMarketValueAsOfDate?: {
					value?: string | null;
				} | null;
				/** The date when the exercise request was initiated. */
				exerciseDate?: {
					value?: string | null;
				} | null;
				/** The status of the exercise request. */
				status?: string | null;
				/** The identifier of the certificate that was issued. This field is set if the exercise has been completed and a certificate has been issued. */
				certificateId?: string | null;
				/** The type of exercise request. */
				exerciseType?: string | null;
				/** *Deprecated* True if the exercise option grant type is ISO. False otherwise. */
				qualified?: boolean | null;
				/** The identifier of the exercise. */
				exerciseId?: string | null;
			}> | null;
			/** The date that the option grant was terminated. This commonly matches the date the company's relationship with the stakeholder was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The vesting schedule information associated with the restricted stock award. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of options in the grant that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that were forfeited. */
			forfeitedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the option grant was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The exercise periods for the option grant. Unset values within this field will be inherited from the equity plan from with the option was granted. */
			exercisePeriods?: {
				/** The quantity of "periods" (days, months or years) after voluntary termination that the stakeholder has to exercise their options. */
				voluntaryTerminationCount?: number | null;
				/** The unit of time for the voluntary termination period. */
				voluntaryTerminationPeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after involuntary termination that the stakeholder has to exercise their options. */
				involuntaryTerminationCauseCount?: number | null;
				/** The unit of time for the involuntary termination cause period. */
				involuntaryTerminationCausePeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after involuntary termination that the stakeholder has to exercise their options. */
				involuntaryTerminationCount?: number | null;
				/** The unit of time for the involuntary termination period. */
				involuntaryTerminationPeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after death that the stakeholder has to exercise their options. */
				deathExerciseCount?: number | null;
				/** The unit of time for the death exercise period. */
				deathExercisePeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after disability that the stakeholder has to exercise their options. */
				disabilityExerciseCount?: number | null;
				/** The unit of time for the disability exercise period. */
				disabilityExercisePeriod?: string | null;
				/** The quantity of "periods" (days, months or years) after retirement that the stakeholder has to exercise their options. */
				retirementExerciseCount?: number | null;
				/** The unit of time for the retirement exercise period. */
				retirementExercisePeriod?: string | null;
			} | null;
			/** The name of the share class that the shares underlying this option grant belong to. */
			shareClassName?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listPhantoms': {
		/** The phantoms issued by the specified issuer. */
		phantoms?: Array<{
			/** The numeric identifier of the phantom, used as `id` on Get Phantom. List Transactions identifies the phantom by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the phantom. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Phantom. */
			securityId?: string | null;
			/** The UUID of the share class underlying this phantom. Absent when there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this phantom. Absent when the phantom has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The numeric identifier of the issuer that issued the phantom. */
			issuerId?: string | null;
			/** The numeric identifier of the stakeholder that currently holds the phantom. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The label representing this security (phantom). */
			securityLabel?: string | null;
			/** The UUID of the equity plan the phantom was issued from. Matches `equityPlanId` on List Transactions. Absent when the phantom was issued against a share class without a plan. */
			equityPlanId?: string | null;
			/** The date the phantom was issued. The issue date can occur after the vesting start date. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The date the phantom received board approval. Absent when no board approval date was recorded. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The expiration date of the phantom. Absent when the phantom has no expiration date. */
			grantExpirationDate?: {
				value?: string | null;
			} | null;
			/** The date when this phantom was canceled. Absent when the phantom has not been canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date that the phantom was terminated. Absent when the phantom has not been terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The last date the stakeholder can exercise the phantom: the end of the post-termination exercise period when the phantom was terminated, otherwise the expiration date. Absent when neither is known. */
			lastExercisableDate?: {
				value?: string | null;
			} | null;
			/** The date and time when the phantom was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The date the phantom began vesting. Absent when the phantom does not vest. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The vesting schedule information associated with this phantom. Absent when the phantom has no vesting schedule. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of phantom units in the grant, as issued. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units from this grant that have not been exercised, settled, expired, forfeited, or canceled. */
			outstandingQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units from this grant that have vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units from this grant that have been exercised. */
			exercisedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units in the grant that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units in the grant that were forfeited. */
			forfeitedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units in the grant that expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units in the grant that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of phantom units in the grant that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The base value above which the phantom holder receives cash appreciation. Absent when no base value was recorded. */
			baseValue?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The upper price cap above which additional appreciation is not paid out. Absent when the phantom has no cap. */
			upperPrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** True if the phantom is eligible for early exercising; false if the phantom is not eligible for early exercising. */
			earlyExercisable?: boolean | null;
			/** The hurdle the phantom has to exceed before it pays out. Absent when the phantom has no threshold. */
			threshold?: {
				/** The value the phantom has to exceed before it pays out, applied as `type` says. */
				amount?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** Whether `amount` applies per unit of the phantom or to the phantom in aggregate. */
				type?: string | null;
			} | null;
			/** True if the phantom is dilutive to its equity plan, counting against the plan's available units; false if it is not. */
			dilutive?: boolean | null;
			/** The list of all exercises of this phantom. */
			exercises?: Array<{
				/** The number of phantom units exercised. */
				exercisedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares withheld by the issuer as payment for the holder's tax obligation resulting from the exercise. Absent when no shares were withheld. */
				withheldQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares ultimately delivered to the holder, net of any shares withheld by the issuer. Absent when the exercise settled in cash. */
				settledQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date of the exercise. */
				exerciseDate?: {
					value?: string | null;
				} | null;
				/** The numeric identifier of the certificate the exercise settled into, used as `id` on Get Certificate. Empty when the exercise settled in cash, into a share lot or off platform. */
				certificateId?: string | null;
				/** The cash paid to the holder by a cash-settled exercise. Absent when the exercise did not settle in cash. */
				cashAcquired?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The date the cash of a cash-settled exercise was paid. Absent when the exercise did not settle in cash. */
				cashAcquiredDate?: {
					value?: string | null;
				} | null;
			}> | null;
			/** The list of all settlements of this phantom. */
			settlements?: Array<{
				/** The date of the settlement. */
				settledDate?: {
					value?: string | null;
				} | null;
				/** The number of phantom units that left the grant in the settlement: `canceledQuantity` plus `forfeitedQuantity`. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of vested phantom units canceled as part of the settlement. */
				canceledQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of unvested phantom units forfeited as part of the settlement. */
				forfeitedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The total cash paid to the holder by the settlement; zero for a buyback at no cost. Absent when no amount was recorded. */
				amount?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The cash paid per settled unit. Absent when no price per unit was recorded. */
				pricePerUnit?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
			}> | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listPius': {
		/** The PIUs issued by the specified issuer. */
		pius?: Array<{
			/** The numeric identifier of the PIU, used as `id` on Get PIU. List Transactions identifies the PIU by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the PIU. Matches `securityId` on List Transactions. Can also be passed as `id` on Get PIU. */
			securityId?: string | null;
			/** The UUID of the share class underlying this PIU. Absent when there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this PIU. Absent when the PIU has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The numeric identifier of the issuer that issued the PIU. */
			issuerId?: string | null;
			/** The numeric identifier of the stakeholder that currently holds the PIU. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The label representing this security (PIU). */
			securityLabel?: string | null;
			/** The UUID of the equity plan the PIU was issued from. Matches `equityPlanId` on List Transactions. Absent when the PIU was issued against a share class without a plan. */
			equityPlanId?: string | null;
			/** The date the PIU was issued. The issue date can occur after the vesting start date. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The date the PIU received board approval. Absent when no board approval date was recorded. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the PIU began vesting. Absent when the PIU does not vest. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The vesting schedule information associated with this PIU. Absent when the PIU has no vesting schedule. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of units in the PIU, as issued. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of units in the PIU that are still outstanding. */
			outstandingQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of units in the PIU that have vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of units in the PIU that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of units in the PIU that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of units in the PIU that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date when this PIU was canceled. Absent when the PIU has not been canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date that the PIU was terminated. Absent when the PIU has not been terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The date and time when the PIU was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The hurdle the issuer's value has to exceed before the PIU shares in its gains. Absent when the PIU has no threshold. */
			threshold?: {
				/** The value the issuer has to exceed before the PIU shares in its gains, applied as `type` says. */
				amount?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** Whether `amount` applies per unit of the PIU or to the PIU in aggregate. */
				type?: string | null;
			} | null;
			/** The total cost the holder paid to acquire the PIU. Absent when no acquisition cost was recorded. */
			acquisitionCost?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The amount of cash the holder paid for the PIU. Absent when no cash payment was recorded. */
			cashPaid?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The UUID of the security this PIU was issued from, such as the certificate that was transferred; the first one when there are several. Matches `precededBySecurityId` on List Transactions. Absent when the PIU was issued directly from the share reserve. */
			precededBySecurityId?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listPointsOfContact': {
		/** A list of points of contact. */
		pointsOfContact?: Array<{
			/** An identifier for the issuer related to the point of contact. */
			issuerId?: string | null;
			/** The point of contact full name. */
			userFullName?: string | null;
			/** The point of contact email. */
			userEmail?: string | null;
			/** The type of point of contact. */
			type?: string | null;
		}> | null;
	};
	'issuers.listRestrictedStockAwards': {
		/** The restricted stock awards from the specified issuer. */
		restrictedStockAwards?: Array<{
			/** The numeric identifier of the restricted stock award, used as `id` on Get Restricted Stock Award. List Transactions identifies the restricted stock award by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the restricted stock award. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Restricted Stock Award. */
			securityId?: string | null;
			/** The UUID of the share class for this restricted stock award. May be absent if there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this restricted stock award. May be absent if the award has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The identifier of the issuer owning the restricted stock award. */
			issuerId?: string | null;
			/** The numeric identifier (a UUID for LLC issuers) of the stakeholder that holds the restricted stock award. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The name of the equity incentive plan (i.e., option plan) associated with this restricted stock award. */
			equityIncentivePlanName?: string | null;
			/** The name of the share class that this restricted stock award belongs to. */
			shareClassName?: string | null;
			/** The date the restricted stock award was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The start date of the vesting period for the restricted stock award. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award received board approval. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award was accepted by the stakeholder. */
			stakeholderAcceptanceDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award was terminated. This commonly matches the date the company's relationship with the stakeholder was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The number of restricted stock units in the award. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of vested shares in the stock award. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The label representing this security (restricted stock award). */
			securityLabel?: string | null;
			/** The cost of each share in the restricted stock award. */
			pricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The list of all vesting events associated with the restricted stock award. */
			vestingEvents?: Array<{
				/** The identifier of the restricted stock award vesting event. */
				id?: string | null;
				/** The date of the vesting event. For milestone-based vesting events, `vestDate` will be omitted until the security has vested. */
				vestDate?: {
					value?: string | null;
				} | null;
				/** The number of shares being vested in this vesting event by this event’s date. *Deprecated: use `maxQuantity`, `targetQuantity`, `vestedQuantity` fields instead.* For vesting events from strictly time-based vesting schedules, this field will be the amount of shares vesting in the tranche represented by this vesting event, regardless of whether the tranche has actually vested. For vesting events ... */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Indicates that this vesting event has associated performance or milestone vesting conditions. `performanceCondition` will be `true` for milestone- and performance-based vesting events. For performance-based vesting events, `performanceCondition` indicates that a performance condition exists, not that it has been met. */
				performanceCondition?: boolean | null;
				/** Indicates that this vesting event has vested. */
				vested?: boolean | null;
				/** The maximum number of shares vested in this vesting event. For vesting events with performance conditions, this value will be based on the maximum payout defined within the performance condition. For regular time-based vesting events, this value will be equivalent to the target_payout field. */
				maxQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The target number of shares vested in this vesting event. The target number of shares reflects the number of shares that have vested or should vest within the vesting event independent of any performance condition payout details. If this vesting event has no performance condition, then this value will reflect the value that is or will be in the `vestedQuantity` field. */
				targetQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The actual number of shares vested in this vesting event. This value will only be set if the vesting event is actually vested (i.e., the `vested` field is `true`). Otherwise, if the vesting event is unvested, then this value will be unset. */
				vestedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The vesting schedule information associated with the restricted stock award. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of shares in the restricted stock award that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock award that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock award that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the restricted stock award was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The origin/history of the restricted stock award, describing which prior security (if any) it was issued from and why. Needed to distinguish primary vs secondary issuances for cap table summaries. */
			precededBy?: {
				/** The reason the restricted stock award was issued. See `RestrictedStockAwardPrecededByReason` for all supported values. */
				reason?: string | null;
				/** The list of predecessor securities that this restricted stock award was issued from. Empty when the reason is ISSUED_FROM_SHARE_RESERVE. */
				securities?: Array<{
					/** The identifier of the predecessor security. */
					id?: string | null;
					/** The type of the predecessor security (e.g., "certificate", "option_grant", "restricted_stock_unit", "restricted_stock_award", "warrant", "convertible_note"). */
					type?: string | null;
					/** The human readable label of the predecessor security. */
					label?: string | null;
				}> | null;
			} | null;
			/** The status of the 83(b) election filing for this restricted stock award. Only set for securities where an 83(b) election is applicable. See `Form83BFilingStatus` for all supported values. */
			form83bFilingStatus?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listRestrictedStockUnits': {
		/** The restricted stock units from the specified issuer. */
		restrictedStockUnits?: Array<{
			/** The numeric identifier of the restricted stock unit, used as `id` on Get Restricted Stock Unit. List Transactions identifies the restricted stock unit by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the restricted stock unit. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Restricted Stock Unit. */
			securityId?: string | null;
			/** The UUID of the share class for this restricted stock unit. May be absent if there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this restricted stock unit. May be absent if the unit has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The identifier of the issuer owning the restricted stock unit. */
			issuerId?: string | null;
			/** The numeric identifier (a UUID for LLC issuers) of the stakeholder that received the restricted stock unit. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The name of the equity incentive plan (i.e., option plan) associated with the restricted stock unit. */
			equityIncentivePlanName?: string | null;
			/** The date the restricted stock unit was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The start date of the vesting period for the restricted stock unit, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock unit received board approval. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock unit was accepted by the stakeholder, specified as an ISO 8601 extended format calendar date (https://en.wikipedia.org/wiki/ISO_8601#Calendar_dates), i.e. 'YYYY-MM-DD'. */
			stakeholderAcceptanceDate?: {
				value?: string | null;
			} | null;
			/** The total quantity of shares in the restricted stock unit grant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of restricted stock units in the grant that have been vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of restricted stock units in the grant that has been settled. */
			releasedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The price of each share that has been released from the restricted stock unit grant. */
			releasePricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The total quantity of restricted stock units in this grant that have been released to the stakeholder. */
			netSettledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The label representing this security (restricted stock unit). */
			securityLabel?: string | null;
			/** The list of all vesting events associated with these restricted stock units. */
			vestingEvents?: Array<{
				/** The identifier of the restricted stock unit vesting event. */
				id?: string | null;
				/** The date of the vesting event. For milestone-based vesting events, `vestDate` will be omitted until the security has vested. */
				vestDate?: {
					value?: string | null;
				} | null;
				/** The number of shares being vested in this vesting event by this event’s date. *Deprecated: use `maxQuantity`, `targetQuantity`, `vestedQuantity` fields instead.* For vesting events from strictly time-based vesting schedules, this field will be the amount of shares vesting in the tranche represented by this vesting event, regardless of whether the tranche has actually vested. For vesting events ... */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Indicates that this vesting event has associated performance or milestone vesting conditions. `performanceCondition` will be `true` for milestone- and performance-based vesting events. For performance-based vesting events, `performanceCondition` indicates that a performance condition exists, not that it has been met. */
				performanceCondition?: boolean | null;
				/** Indicates that this vesting event has vested. */
				vested?: boolean | null;
				/** The maximum number of shares vested in this vesting event. For vesting events with performance conditions, this value will be based on the maximum payout defined within the performance condition. For regular time-based vesting events, this value will be equivalent to the target_payout field. */
				maxQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The target number of shares vested in this vesting event. The target number of shares reflects the number of shares that have vested or should vest within the vesting event independent of any performance condition payout details. If this vesting event has no performance condition, then this value will reflect the value that is or will be in the `vestedQuantity` field. */
				targetQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The actual number of shares vested in this vesting event. This value will only be set if the vesting event is actually vested (i.e., the `vested` field is `true`). Otherwise, if the vesting event is unvested, then this value will be unset. */
				vestedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The date the restricted stock unit was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock unit was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The list of all settlements associated with these restricted stock units. */
			settlements?: Array<{
				/** The date of the settlement. */
				settlementDate?: {
					value?: string | null;
				} | null;
				/** The quantity released during the settlement. */
				releaseQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The quantity sold in a cashless transaction to cover the cost of the settlement. */
				saleQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The quantity withheld during the settlement. */
				withholdingQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The net quantity settled after quantities are sold or withheld. */
				netSettlementQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The price to settle one unit of the RSU. */
				settlementPrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The resource identifier for the certificate that was generated as part of the transaction. */
				certificateId?: string | null;
				/** The label of the certificate that was generated as part of the transaction (e.g. CS-107). */
				certificateLabel?: string | null;
			}> | null;
			/** The vesting schedule information associated with the restricted stock unit. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of shares in the restricted stock unit that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that were forfeited. */
			forfeitedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the restricted stock unit was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listSars': {
		/** The SARs issued by the specified issuer. */
		sars?: Array<{
			/** The numeric identifier of the SAR, used as `id` on Get SAR. List Transactions identifies the SAR by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the SAR. Matches `securityId` on List Transactions. Can also be passed as `id` on Get SAR. */
			securityId?: string | null;
			/** The UUID of the share class underlying this SAR. Absent when there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this SAR. Absent when the SAR has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
			/** The numeric identifier of the issuer that issued the SAR. */
			issuerId?: string | null;
			/** The numeric identifier of the stakeholder that currently holds the SAR. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The label representing this security (SAR). */
			securityLabel?: string | null;
			/** The UUID of the equity plan the SAR was issued from. Matches `equityPlanId` on List Transactions. Absent when the SAR was not issued from a plan. */
			equityPlanId?: string | null;
			/** The date the SAR was issued. The issue date can occur after the vesting start date. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The date the SAR received board approval. Absent when no board approval date was recorded. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The expiration date of the SAR. Absent when the SAR has no expiration date. */
			grantExpirationDate?: {
				value?: string | null;
			} | null;
			/** The date when this SAR was canceled. Absent when the SAR has not been canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date that the SAR was terminated. Absent when the SAR has not been terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The last date the stakeholder can exercise the SAR: the end of the post-termination exercise period when the SAR was terminated, otherwise the expiration date. Absent when neither is known. */
			lastExercisableDate?: {
				value?: string | null;
			} | null;
			/** The date and time when the SAR was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The date the SAR began vesting. Absent when the SAR does not vest. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The vesting schedule information associated with this SAR. Absent when the SAR has no vesting schedule. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of SAR units in the grant, as issued. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of SAR units from this grant that have not been exercised, expired, forfeited, or canceled. */
			outstandingQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of SAR units from this grant that have vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of SAR units from this grant that have been exercised. */
			exercisedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of SAR units in the grant that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of SAR units in the grant that were forfeited. */
			forfeitedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of SAR units in the grant that expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of SAR units in the grant that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of SAR units in the grant that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The exercise price of each unit in the SAR. */
			exercisePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** True if the SAR is eligible for early exercising; false if the SAR is not eligible for early exercising. */
			earlyExercisable?: boolean | null;
			/** The hurdle the SAR has to exceed before it pays out. Absent when the SAR has no threshold. */
			threshold?: {
				/** The value the SAR has to exceed before it pays out, applied as `type` says. */
				amount?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** Whether `amount` applies per unit of the SAR or to the SAR in aggregate. */
				type?: string | null;
			} | null;
			/** The list of all exercises of this SAR. */
			exercises?: Array<{
				/** The number of SAR units exercised. */
				exercisedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares withheld by the issuer as payment for the holder's tax obligation resulting from the exercise. Absent when no shares were withheld. */
				withheldQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares ultimately delivered to the holder, net of any shares withheld by the issuer. Absent when the exercise settled in cash. */
				settledQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date of the exercise. */
				exerciseDate?: {
					value?: string | null;
				} | null;
				/** The numeric identifier of the certificate the exercise settled into, used as `id` on Get Certificate. Empty when the exercise settled in cash, into a share lot or off platform. */
				certificateId?: string | null;
				/** The cash paid to the holder by a cash-settled exercise. Absent when the exercise did not settle in cash. */
				cashAcquired?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The date the cash of a cash-settled exercise was paid. Absent when the exercise did not settle in cash. */
				cashAcquiredDate?: {
					value?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listShareClasses': {
		/** The vesting schedules from the specified issuer. */
		shareClasses?: Array<{
			/** The identifier of the share class. */
			id?: string | null;
			/** The identifier of the issuer to which this share class belongs. */
			issuerId?: string | null;
			/** The name of the share class. */
			name?: string | null;
			/** The prefix used to identify the share class. Can only be numbers and letters. For example, CS for Common, PS for Series Seed Preferred, and PA for Series A Preferred. */
			prefix?: string | null;
			/** The type of the share class. */
			type?: string | null;
			/** The maximum number of shares allowed to be issued to investors, as laid out in the articles of incorporation. */
			authorizedShareCount?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The minimum price per share at which the shares must be issued. Is usually set at $0.001 or $0.0001 per share, as stated in the corporate charter. */
			parValue?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Indicates the order in which share holders will get paid. Seniority ranks high to low, with 1 being the highest and will be paid out first. The higher the number, the less seniority the corresponding share class has. */
			seniority?: number | null;
			/** Indicates whether this share class has equal seniority to an existing share class. */
			pariPassu?: boolean | null;
			/** Preferred share class details when share class type is set to preferred. */
			preferredShareClassDetails?: {
				/** The rights and preferences for the preferred share class. */
				rightsAndPreferences?: {
					/** The price that was originally set for that series of preferred stock. */
					originalIssuePrice?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** Used to calculate the conversion ratio for the preferred stock into common stock. */
					conversionPrice?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** Conversion will be calculated with `conversionRatio` instead of `conversionPrice` if both are entered. Conversion will be calculated with `conversionRatio` instead of `conversionPrice` if both are entered. */
					conversionRatio?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The multiple of the original Issue price that will be paid out pursuant to the liquidation preferences. */
					multiplier?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Indicates that the holders of that preferred share class are paid out at the same time that the common stockholders are paid out. */
					participating?: boolean | null;
					/** Blank or zero means there is no cap. No cap means the preferred classes are fully participating. */
					participationCap?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The dividend details for the preferred share class. */
				dividendDetails?: {
					/** The type of dividends for the share class. */
					dividendType?: string | null;
					/** Details for the non-cash dividends for this share class if `dividendType` is `NON_CASH`. */
					dividendDetails?: {
						/** How much a company pays out in dividends each year relative to its stock price. */
						dividendYield?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
						/** The dividend accrual type for the share class. */
						dividendAccrualType?: string | null;
						/** Cadence upon which dividends are accrued. */
						dividendAccrualPeriod?: string | null;
						/** Type of interest used to calculated dividend. */
						dividendInterestType?: string | null;
					} | null;
				} | null;
			} | null;
			/** The UUID of the share class. It equals `shareClassId` on the securities endpoints (option grants, RSUs, RSAs, certificates and warrants) and on List Transactions. The share class `id` equals `shareClassId` on the capitalization table and fair market value endpoints. */
			uuid?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Share Classes response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listStakeholders': {
		/** The stakeholders from the specified issuer. */
		stakeholders?: Array<{
			/** The numeric identifier of the stakeholder, or its UUID for LLC issuers. Matches `stakeholderId` on the securities endpoints, such as List Option Grants. */
			id?: string | null;
			/** An identifier for the issuer related to the stakeholder. */
			issuerId?: string | null;
			/** The stakeholder's full legal name. */
			fullName?: string | null;
			/** The stakeholder's email. */
			email?: string | null;
			/** An employee identifier for the stakeholder, if it exists. */
			employeeId?: string | null;
			/** The relationship of the stakeholder with the issuer. This will not be set for all stakeholders. */
			relationship?: string | null;
			/** The group to which the stakeholder belongs. This will not be set for all stakeholders. */
			group?: string | null;
			/** The entity type of the stakeholder. This will not be set for all stakeholders. */
			entityType?: string | null;
			/** The address of the stakeholder. This will not be set for all stakeholders. */
			address?: {
				/** The country of the stakeholder's address. This will not be set for all stakeholders. */
				country?: string | null;
			} | null;
			/** The UUID of the stakeholder. It equals `stakeholderId` on List Transactions, so it ties each transaction to its stakeholder. For LLC issuers it is empty, because the stakeholder `id` is already a UUID. */
			uuid?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Stakeholders response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listTransactions': {
		/** The option grants with their transaction history. Each item contains all transactions (issuance, exercises, cancellation) for a single option grant. A repricing appears as a cancellation with `reason=OPTION_CANCELLATION_REASON_REPRICED` on the original grant and an issuance with `issuanceReason=OPTION_ISSUANCE_REASON_REPRICED` on the new grant. Populated when `type=option`. */
		optionTransactions?: Array<{
			/** The UUID of the option grant. Matches `securityId` on Get/List Option Grants, not their numeric `id`. */
			securityId?: string | null;
			/** The UUID of the current holder of the option grant. Matches `uuid` on Get/List Stakeholders (or `id` for LLC issuers, whose `uuid` is empty); pass it as `id` to Get Stakeholder. */
			stakeholderId?: string | null;
			/** The human-readable label for the option grant (e.g. "ES-12"). */
			securityLabel?: string | null;
			/** The issuance transaction for the option grant. */
			issuance?: {
				/** The date and time the option grant was issued. */
				issueDatetime?: {
					value?: string | null;
				} | null;
				/** The number of shares reserved from the equity plan share reserve. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The tax classification of the option grant. Determines the tax treatment based on the jurisdiction and plan type. See `StockOptionType` for all supported values. */
				stockOptionType?: string | null;
				/** The per-share price at which the holder can purchase the underlying shares. */
				exercisePrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The identifier of the equity plan from which the option grant was issued. */
				equityPlanId?: string | null;
				/** The identifier of the share class. May be absent if the plan has no associated share class. */
				shareClassId?: string | null;
				/** The date and time the option grant expires. */
				expirationDatetime?: {
					value?: string | null;
				} | null;
				/** The identifier of the vesting schedule template. May be absent if the grant has no vesting schedule. */
				vestingScheduleTemplateId?: string | null;
				/** How the option grant was created. See `OptionIssuanceReason` for all supported values. */
				issuanceReason?: string | null;
				/** The identifier of the option grant that preceded this grant (e.g. the grant that was repriced). May be absent if the grant was issued directly. */
				precededBySecurityId?: string | null;
			} | null;
			/** All exercise transactions for the option grant. */
			exercises?: Array<{
				/** The identifier of the exercise request that initiated the exercise. */
				id?: string | null;
				/** The date and time the shares were acquired by the beneficial owner. */
				sharesAcquiredDatetime?: {
					value?: string | null;
				} | null;
				/** The number of shares converted as part of exercising the option. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** How the exercise cost was funded. May be absent if the exercise method could not be determined. See `OptionExerciseMethod` for all supported values. */
				exerciseMethod?: string | null;
				/** The tax classification of the exercise. May differ from the grant's stock option type (e.g., an ISO grant may have an NSO exercise due to a disqualifying disposition). See `StockOptionType` for all supported values. */
				recordType?: string | null;
				/** The identifier of the security produced as a result of the exercise. */
				resultingSecurityId?: string | null;
				/** The type of the security produced as a result of the exercise (e.g. "certificate"). */
				resultingSecurityType?: string | null;
				/** The human-readable label of the security produced as a result of the exercise (e.g. "CS-42"). */
				resultingSecurityLabel?: string | null;
			}> | null;
			/** All cancellation and termination transactions for the option grant, in chronological order. An option can accrue multiple cancellation events (e.g. TERMINATED followed by PTEP_ENDED). */
			cancellations?: Array<{
				/** The effective date and time of the cancellation. */
				effectiveDatetime?: {
					value?: string | null;
				} | null;
				/** The reason for the cancellation. */
				reason?: string | null;
				/** The number of shares affected by the cancellation. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date and time the holder's relationship with the issuer was terminated. */
				terminationDatetime?: {
					value?: string | null;
				} | null;
				/** The date and time unvested shares were forfeited. */
				forfeitureDatetime?: {
					value?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** The RSU awards with their transaction history. Each item contains all transactions (issuance, settlements, cancellation) for a single RSU award. Populated when `type=rsu`. */
		rsuTransactions?: Array<{
			/** The UUID of the RSU award. Matches `securityId` on Get/List Restricted Stock Units, not their numeric `id`. */
			securityId?: string | null;
			/** The UUID of the current holder of the RSU award. Matches `uuid` on Get/List Stakeholders (or `id` for LLC issuers, whose `uuid` is empty); pass it as `id` to Get Stakeholder. */
			stakeholderId?: string | null;
			/** The human-readable label for the RSU award (e.g. "RSU-7"). */
			securityLabel?: string | null;
			/** The issuance transaction for the RSU award. */
			issuance?: {
				/** The date and time the RSU award was issued. */
				issueDatetime?: {
					value?: string | null;
				} | null;
				/** The number of restricted stock units granted. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The identifier of the equity plan from which the RSU award was issued. */
				equityPlanId?: string | null;
				/** The identifier of the share class. May be absent if the plan has no associated share class. */
				shareClassId?: string | null;
				/** The identifier of the vesting schedule template. May be absent if the award has no vesting schedule. */
				vestingScheduleTemplateId?: string | null;
			} | null;
			/** All settlement transactions for the RSU award. */
			settlements?: Array<{
				/** The identifier of the settlement transaction. */
				id?: string | null;
				/** The date and time the units were settled and shares were delivered. */
				settlementDatetime?: {
					value?: string | null;
				} | null;
				/** The number of shares actually delivered to the holder, net of shares withheld for tax obligations. */
				settledQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares withheld by the issuer to cover tax obligations. */
				withheldQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The identifier of the security produced as a result of the settlement. */
				resultingSecurityId?: string | null;
				/** The type of the security produced as a result of the settlement (e.g. "certificate"). */
				resultingSecurityType?: string | null;
				/** The human-readable label of the security produced as a result of the settlement (e.g. "CS-55"). */
				resultingSecurityLabel?: string | null;
			}> | null;
			/** All cancellation and termination transactions for the RSU award, in chronological order. An award can accrue multiple cancellation events (e.g. TERMINATED followed by SETTLEMENT_WINDOW_ENDED). */
			cancellations?: Array<{
				/** The effective date and time of the cancellation. */
				effectiveDatetime?: {
					value?: string | null;
				} | null;
				/** The reason for the cancellation. */
				reason?: string | null;
				/** The number of units affected by the cancellation. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date and time the holder's relationship with the issuer was terminated. */
				terminationDatetime?: {
					value?: string | null;
				} | null;
				/** The date and time unvested units were forfeited. */
				forfeitureDatetime?: {
					value?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** The RSA grants with their transaction history. Each item contains all transactions (issuance, cancellation) for a single RSA. Populated when `type=rsa`. */
		rsaTransactions?: Array<{
			/** The UUID of the RSA. Matches `securityId` on Get/List Restricted Stock Awards, not their numeric `id`. */
			securityId?: string | null;
			/** The UUID of the current holder of the RSA. Matches `uuid` on Get/List Stakeholders (or `id` for LLC issuers, whose `uuid` is empty); pass it as `id` to Get Stakeholder. */
			stakeholderId?: string | null;
			/** The human-readable label for the RSA (e.g. "RSA-3"). */
			securityLabel?: string | null;
			/** The issuance transaction for the RSA. */
			issuance?: {
				/** The date and time the RSA was issued. */
				issueDatetime?: {
					value?: string | null;
				} | null;
				/** The number of restricted shares granted. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The total acquisition cost paid by the holder for the restricted shares. */
				acquisitionCost?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The identifier of the equity plan from which the RSA was issued. */
				equityPlanId?: string | null;
				/** The identifier of the share class. May be absent if the plan has no associated share class. */
				shareClassId?: string | null;
				/** The identifier of the vesting schedule template. May be absent if the RSA has no vesting schedule. */
				vestingScheduleTemplateId?: string | null;
			} | null;
			/** All cancellation and termination transactions for the RSA, in chronological order. */
			cancellations?: Array<{
				/** The effective date and time of the cancellation. */
				effectiveDatetime?: {
					value?: string | null;
				} | null;
				/** The reason for the cancellation. */
				reason?: string | null;
				/** The number of shares affected by the cancellation. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date and time the holder's relationship with the issuer was terminated. */
				terminationDatetime?: {
					value?: string | null;
				} | null;
				/** The date and time unvested shares were forfeited. */
				forfeitureDatetime?: {
					value?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** The certificates with their transaction history. Each item contains all transactions (issuance, cancellation) for a single certificate. Populated when `type=certificate`. */
		certificateTransactions?: Array<{
			/** The UUID of the certificate. Matches `securityId` on Get/List Certificates, not their numeric `id`. */
			securityId?: string | null;
			/** The UUID of the current holder of the certificate. Matches `uuid` on Get/List Stakeholders (or `id` for LLC issuers, whose `uuid` is empty); pass it as `id` to Get Stakeholder. */
			stakeholderId?: string | null;
			/** The human-readable label for the certificate (e.g. "CS-42"). */
			securityLabel?: string | null;
			/** The issuance transaction for the certificate. */
			issuance?: {
				/** The date and time the certificate was issued. */
				issueDatetime?: {
					value?: string | null;
				} | null;
				/** The number of shares issued. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The total acquisition cost paid by the holder for the shares. */
				acquisitionCost?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The identifier of the equity plan from which the certificate was issued. */
				equityPlanId?: string | null;
				/** The identifier of the share class. May be absent if the plan has no associated share class. */
				shareClassId?: string | null;
				/** The identifier of the vesting schedule template. May be absent if the certificate has no vesting schedule. */
				vestingScheduleTemplateId?: string | null;
				/** How the certificate was created. See `CertificateIssuanceReason` for all supported values. */
				issuanceReason?: string | null;
				/** The identifier of the security that preceded this certificate (e.g. the option grant that was exercised). May be absent if the certificate was issued directly from the share reserve. */
				precededBySecurityId?: string | null;
			} | null;
			/** All cancellation and termination transactions for the certificate, in chronological order. */
			cancellations?: Array<{
				/** The effective date and time of the cancellation. */
				effectiveDatetime?: {
					value?: string | null;
				} | null;
				/** The reason for the cancellation. */
				reason?: string | null;
				/** The number of shares affected by the cancellation. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date and time the holder's relationship with the issuer was terminated. */
				terminationDatetime?: {
					value?: string | null;
				} | null;
				/** The date and time unvested shares were forfeited. */
				forfeitureDatetime?: {
					value?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** The warrants with their transaction history. Each item contains all transactions (issuance, exercises, transfers, cancellation) for a single warrant. Populated when `type=warrant`. */
		warrantTransactions?: Array<{
			/** The UUID of the warrant. Matches `securityId` on Get/List Warrants, not their numeric `id`. */
			securityId?: string | null;
			/** The UUID of the current holder of the warrant. Matches `uuid` on Get/List Stakeholders (or `id` for LLC issuers, whose `uuid` is empty); pass it as `id` to Get Stakeholder. */
			stakeholderId?: string | null;
			/** The human-readable label for the warrant (e.g. "W-3"). */
			securityLabel?: string | null;
			/** The issuance transaction for the warrant. */
			issuance?: {
				/** The date and time the warrant was issued. */
				issueDatetime?: {
					value?: string | null;
				} | null;
				/** The number of shares the warrant entitles the holder to purchase. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The per-share price at which the holder can purchase the underlying shares upon exercise. */
				exercisePrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The upfront cost paid by the holder to acquire the warrant itself. May be absent if no purchase price was paid. */
				purchasePrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The identifier of the share class associated with the warrant. */
				shareClassId?: string | null;
				/** The identifier of the vesting schedule template. May be absent if the warrant has no vesting schedule. */
				vestingScheduleTemplateId?: string | null;
				/** The date and time the warrant expires. May be absent if the warrant has no expiration. */
				expirationDatetime?: {
					value?: string | null;
				} | null;
			} | null;
			/** All exercise transactions for the warrant. */
			exercises?: Array<{
				/** The date and time the shares were acquired by the holder. */
				sharesAcquiredDatetime?: {
					value?: string | null;
				} | null;
				/** The number of warrant shares exercised. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares withheld by the issuer to cover tax or other obligations. */
				withheldQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares actually delivered to the holder, net of withheld shares. */
				settledQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The identifier of the security produced as a result of the exercise. */
				resultingSecurityId?: string | null;
				/** The type of the security produced as a result of the exercise (e.g. "certificate"). */
				resultingSecurityType?: string | null;
				/** The human-readable label of the security produced as a result of the exercise (e.g. "CS-55"). */
				resultingSecurityLabel?: string | null;
			}> | null;
			/** All transfer transactions for the warrant, in chronological order. */
			transfers?: Array<{
				/** The date and time the transfer was executed. */
				transferredDatetime?: {
					value?: string | null;
				} | null;
				/** The number of warrant shares transferred. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The identifier of the new warrant created as a result of the transfer. */
				resultingSecurityId?: string | null;
				/** The human-readable label of the new warrant created as a result of the transfer (e.g. "W-8"). */
				resultingSecurityLabel?: string | null;
			}> | null;
			/** All cancellation transactions for the warrant, in chronological order. */
			cancellations?: Array<{
				/** The effective date and time of the cancellation. */
				effectiveDatetime?: {
					value?: string | null;
				} | null;
				/** The reason for the cancellation. See `WarrantCancellationReason` for all supported values. */
				reason?: string | null;
				/** The number of warrant shares affected by the cancellation. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** The convertible notes with their transaction history. Each item contains the issuance and cancellations (if applicable) for a single convertible note. A conversion appears as a cancellation with `reason=CONVERTIBLE_CANCELLATION_REASON_CONVERTED`. A transferred note includes a `precededBySecurityId` on its issuance. Populated when `type=convertible`. */
		convertibleTransactions?: Array<{
			/** The UUID of the convertible note. Matches `securityId` on Get/List Convertible Notes, not their numeric `id`. */
			securityId?: string | null;
			/** The UUID of the current holder of the convertible note. Matches `uuid` on Get/List Stakeholders (or `id` for LLC issuers, whose `uuid` is empty); pass it as `id` to Get Stakeholder. */
			stakeholderId?: string | null;
			/** The human-readable label for the convertible note (e.g. "CN-3"). */
			securityLabel?: string | null;
			/** The issuance transaction for the convertible note. */
			issuance?: {
				/** The date and time the convertible note was issued. */
				issueDatetime?: {
					value?: string | null;
				} | null;
				/** The principal amount of the convertible note. */
				principal?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The valuation cap for conversion. May be absent if no cap was set. */
				valuationCap?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The discount percentage applied at conversion, expressed as a percentage (e.g., `20` for a 20% discount). May be absent if no discount was set. */
				discountPercentage?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The qualifying financing threshold that triggers automatic conversion. May be absent if no conversion trigger was set. */
				conversionTrigger?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The maturity date and time of the convertible note. May be absent if no maturity date was set. */
				maturityDatetime?: {
					value?: string | null;
				} | null;
				/** The identifier of the note block from which the convertible note was issued. */
				noteBlockId?: string | null;
				/** The identifier of the security that preceded this convertible note (e.g. the note that was transferred). May be absent if the note was issued directly. */
				precededBySecurityId?: string | null;
				/** The annual interest rate that the convertible note accrues, expressed as a percentage (e.g., `5` for 5%). May be absent if no interest rate was set. */
				interestRate?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The length of time over which the interest due to the lender is calculated. */
				interestAccrualPeriod?: string | null;
				/** The interest compounding period of the convertible note. */
				interestCompoundingPeriod?: string | null;
				/** The standardized way of counting the number of days between two dates. */
				dayCountBasis?: string | null;
			} | null;
			/** All cancellation transactions for the convertible note, in chronological order. */
			cancellations?: Array<{
				/** The effective date and time of the cancellation. */
				effectiveDatetime?: {
					value?: string | null;
				} | null;
				/** The reason for the cancellation. */
				reason?: string | null;
				/** The principal amount cancelled. May be less than the original note principal if this is a partial cancellation. */
				principal?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
			}> | null;
		}> | null;
		/** The PIUs (Profits Interest Units) with their transaction history. Each item contains all transactions (issuance, cancellation) for a single PIU. Populated when `type=piu`. */
		piuTransactions?: Array<{
			/** The UUID of the PIU. Matches `securityId` on Get/List PIUs, not their numeric `id`. */
			securityId?: string | null;
			/** The UUID of the current holder of the PIU. Matches `uuid` on Get/List Stakeholders (or `id` for LLC issuers, whose `uuid` is empty); pass it as `id` to Get Stakeholder. */
			stakeholderId?: string | null;
			/** The human-readable label for the PIU (e.g. "PIU-3"). */
			securityLabel?: string | null;
			/** The issuance transaction for the PIU. */
			issuance?: {
				/** The date and time the PIU was issued. */
				issueDatetime?: {
					value?: string | null;
				} | null;
				/** The number of units issued. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The acquisition cost of the PIU. May be absent if no cost was paid. */
				acquisitionCost?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The identifier of the equity plan under which the PIU was issued. May be absent if not plan-associated. */
				equityPlanId?: string | null;
				/** The identifier of the share class associated with the PIU. */
				shareClassId?: string | null;
				/** The identifier of the vesting schedule template. May be absent if the PIU has no vesting schedule. */
				vestingScheduleTemplateId?: string | null;
				/** The reason the PIU was created. See `PiuIssuanceReason` for all supported values. */
				issuanceReason?: string | null;
				/** The identifier of the security that preceded this PIU (e.g. the certificate that was transferred). May be absent if the PIU was issued directly from the share reserve. */
				precededBySecurityId?: string | null;
			} | null;
			/** All cancellation and termination transactions for the PIU, in chronological order. */
			cancellations?: Array<{
				/** The effective date and time of the cancellation. */
				effectiveDatetime?: {
					value?: string | null;
				} | null;
				/** The reason for the cancellation. See `PiuCancellationReason` for all supported values. */
				reason?: string | null;
				/** The number of units affected by the cancellation. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date and time the holder's relationship with the issuer was terminated. Only present for TERMINATED cancellation events. */
				terminationDatetime?: {
					value?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** The SARs (Stock Appreciation Rights) with their transaction history. Each item contains all transactions (issuance, exercises, cancellation) for a single SAR. Exercises may be stock-settled or cash-settled. Populated when `type=sar`. */
		sarTransactions?: Array<{
			/** The UUID of the SAR. Matches `securityId` on Get/List SARs, not their numeric `id`. */
			securityId?: string | null;
			/** The UUID of the current holder of the SAR. Matches `uuid` on Get/List Stakeholders (or `id` for LLC issuers, whose `uuid` is empty); pass it as `id` to Get Stakeholder. */
			stakeholderId?: string | null;
			/** The human-readable label for the SAR (e.g. "SAR-3"). */
			securityLabel?: string | null;
			/** The issuance transaction for the SAR. */
			issuance?: {
				/** The date and time the SAR was issued. */
				issueDatetime?: {
					value?: string | null;
				} | null;
				/** The number of units issued. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The per-share exercise price. */
				exercisePrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The identifier of the equity plan under which the SAR was issued. */
				equityPlanId?: string | null;
				/** The identifier of the share class associated with the SAR. */
				shareClassId?: string | null;
				/** The identifier of the vesting schedule template. */
				vestingScheduleTemplateId?: string | null;
				/** The date and time the SAR expires. */
				expirationDatetime?: {
					value?: string | null;
				} | null;
			} | null;
			/** All exercise transactions for the SAR. Each exercise may be stock-settled (with resulting security) or cash-settled (with cash acquired). */
			exercises?: Array<{
				/** The date and time the shares were acquired (stock-settled) or cash was received (cash-settled). */
				sharesAcquiredDatetime?: {
					value?: string | null;
				} | null;
				/** The number of SAR units exercised. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares withheld by the issuer to cover tax or other obligations. Only applicable to stock-settled exercises. */
				withheldQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares actually delivered to the holder. Only applicable to stock-settled exercises. */
				settledQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The identifier of the security produced as a result of a stock-settled exercise. Empty for cash-settled exercises. */
				resultingSecurityId?: string | null;
				/** The type of the security produced as a result of a stock-settled exercise (e.g. "certificate"). Empty for cash-settled exercises. */
				resultingSecurityType?: string | null;
				/** The human-readable label of the security produced as a result of a stock-settled exercise (e.g. "CS-55"). Empty for cash-settled exercises. */
				resultingSecurityLabel?: string | null;
				/** The cash amount received by the holder for a cash-settled exercise. Empty for stock-settled exercises. */
				cashAcquired?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
			}> | null;
			/** All cancellation and termination transactions for the SAR, in chronological order. */
			cancellations?: Array<{
				/** The effective date and time of the cancellation. */
				effectiveDatetime?: {
					value?: string | null;
				} | null;
				/** The reason for the cancellation. See `SarCancellationReason` for all supported values. */
				reason?: string | null;
				/** The number of units affected by the cancellation. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date and time the holder's relationship with the issuer was terminated. Only present for TERMINATED cancellation events. */
				terminationDatetime?: {
					value?: string | null;
				} | null;
				/** The date and time unvested units were forfeited. Only present for TERMINATION_FORFEITED cancellation events. */
				forfeitureDatetime?: {
					value?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** The Phantoms (also known as CBU — Cash Bonus Unit) with their transaction history. Each item contains all transactions (issuance, cancellation) for a single phantom. Phantom equity is cash-settled — settlements are represented as cancellations. Populated when `type=phantom`. */
		phantomTransactions?: Array<{
			/** The UUID of the phantom. Matches `securityId` on Get/List Phantoms, not their numeric `id`. */
			securityId?: string | null;
			/** The UUID of the current holder of the phantom. Matches `uuid` on Get/List Stakeholders (or `id` for LLC issuers, whose `uuid` is empty); pass it as `id` to Get Stakeholder. */
			stakeholderId?: string | null;
			/** The human-readable label for the phantom (e.g. "CBU-1"). */
			securityLabel?: string | null;
			/** The issuance transaction for the phantom. */
			issuance?: {
				/** The date and time the phantom was issued. */
				issueDatetime?: {
					value?: string | null;
				} | null;
				/** The number of units issued. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The base value above which the phantom holder receives cash appreciation. */
				baseValue?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The upper price cap above which additional appreciation is not paid out. */
				upperPrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** Whether the phantom is dilutive to the equity plan. */
				dilutive?: boolean | null;
				/** The identifier of the equity plan under which the phantom was issued. */
				equityPlanId?: string | null;
				/** The identifier of the share class associated with the phantom. */
				shareClassId?: string | null;
				/** The identifier of the vesting schedule template. May be absent if the phantom has no vesting schedule. */
				vestingScheduleTemplateId?: string | null;
				/** The date and time the phantom expires. */
				expirationDatetime?: {
					value?: string | null;
				} | null;
			} | null;
			/** All cancellation and termination transactions for the phantom, in chronological order. */
			cancellations?: Array<{
				/** The effective date and time of the cancellation. */
				effectiveDatetime?: {
					value?: string | null;
				} | null;
				/** The reason for the cancellation. See `PhantomCancellationReason` for all supported values. */
				reason?: string | null;
				/** The number of units affected by the cancellation. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date and time the holder's relationship with the issuer was terminated. Only present for TERMINATED cancellation events. */
				terminationDatetime?: {
					value?: string | null;
				} | null;
				/** The date and time unvested units were forfeited. Only present for TERMINATION_FORFEITED cancellation events. */
				forfeitureDatetime?: {
					value?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listVestingScheduleTemplates': {
		/** A list of vesting schedule templates. */
		vestingScheduleTemplates?: Array<{
			/** The identifier of the vesting schedule template. */
			id?: string | null;
			/** The identifier of the issuer to which this vesting schedule template belongs. */
			issuerId?: string | null;
			/** The name of the vesting schedule template. */
			name?: string | null;
			/** The description of the vesting schedule template. */
			description?: string | null;
			/** The type of vesting schedule found within this template. */
			vestingScheduleType?: string | null;
			/** The UUID of the vesting schedule template. */
			uuid?: string | null;
			/** The vesting periods that define how shares vest. */
			periods?: Array<{
				/** The order of this period in the vesting schedule. */
				order?: number | null;
				/** The percentage of shares that vest in this period. */
				percentage?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The frequency at which shares vest. */
				vestingMethod?: string | null;
				/** When vesting occurs within each period (e.g., same day as start date, first of month, last of month). */
				vestingOccurs?: string | null;
				/** The duration of the vesting period. */
				length?: number | null;
				/** The unit of the duration (days, months, years). */
				lengthUnit?: string | null;
				/** The percentage of shares that vest immediately on the vesting start date. */
				immediatePercentage?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The percentage of shares that vest at the cliff. */
				cliffPercentage?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The duration until the cliff. */
				cliffLength?: number | null;
				/** The unit of the cliff duration (days, months, years). */
				cliffLengthUnit?: string | null;
				/** The name of the milestone for milestone-based periods. */
				milestoneName?: string | null;
				/** The performance condition associated with this period. */
				performanceCondition?: {
					/** The name of the performance condition. */
					name?: string | null;
					/** The description of the performance condition. */
					description?: string | null;
					/** The type of performance condition. */
					type?: string | null;
					/** The minimum payout percentage. */
					minPayoutPercentage?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The maximum payout percentage. */
					maxPayoutPercentage?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** Whether shares vest after termination if the condition is met. */
					vestsPostTermination?: boolean | null;
					/** The date when the condition was evaluated (ISO 8601 format). */
					evaluationDate?: {
						value?: string | null;
					} | null;
					/** The actual payout percentage after evaluation. */
					payoutPercentage?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The evaluation status of the performance condition. */
					status?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Vesting Schedule Templates response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.listWarrants': {
		/** The warrants returned in the `ListWarrants` response. */
		warrants?: Array<{
			/** The numeric identifier of the warrant, used as `id` on Get Warrant. List Transactions identifies the warrant by its UUID, `securityId`, instead. */
			id?: string | null;
			/** The UUID of the warrant. Matches `securityId` on List Transactions. Can also be passed as `id` on Get Warrant. */
			securityId?: string | null;
			/** The identifier of the issuer owning the warrant. */
			issuerId?: string | null;
			/** The numeric identifier (a UUID for LLC issuers) of the stakeholder that holds the warrant. Matches `id` on Get/List Stakeholders, not `stakeholderId` on List Transactions. */
			stakeholderId?: string | null;
			/** The label representing this security (warrant). */
			securityLabel?: string | null;
			/** The date and time the warrant was issued. */
			issueDatetime?: {
				value?: string | null;
			} | null;
			/** The number of shares in the warrant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time the warrant was canceled. */
			canceledDatetime?: {
				value?: string | null;
			} | null;
			/** The warrant block associated with the warrant. */
			warrantBlock?: {
				/** The identifier of the warrant block. */
				id?: string | null;
				/** The name of the warrant block. */
				name?: string | null;
				/** The prefix of the warrant block. */
				prefix?: string | null;
				/** The UUID of the share class of the shares held in the warrant block. */
				shareClassId?: string | null;
				/** The date and time the warrant block was approved by the board. */
				boardApprovalDatetime?: {
					value?: string | null;
				} | null;
				/** The exercise price of the warrant block. */
				exercisePrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
			} | null;
			/** The vesting schedule of the warrant. Absent if the warrant has no vesting schedule. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The list of all exercises associated with the warrant. */
			exercises?: Array<{
				/** The number of shares requested to be exercised. */
				exercisedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares withheld by the issuer as payment for the holder's tax obligation resulting from a transaction. */
				withheldQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares ultimately delivered to the holder as a result of converting the derivative security, net of any shares withheld by the issuer as payment for the holder's tax obligation. */
				settledQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date and time when the exercise was request by the holder. */
				exerciseDatetime?: {
					value?: string | null;
				} | null;
				/** The identifier of the certificate issued as a result of the warrant exercise event completing. */
				certificateId?: string | null;
			}> | null;
			/** The price paid to obtain the warrant. */
			purchasePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The quantity of shares in this warrant that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The quantity of shares in this warrant that were expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of shares in this warrant that have vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of shares in this warrant that have not been exercised, expired, or canceled. */
			outstandingQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date the warrant began vesting. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The exercise price of the warrant. Use this rather than `warrantBlock.exercisePrice`, which can differ or be absent. */
			exercisePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date and time the warrant received board approval. */
			boardApprovalDatetime?: {
				value?: string | null;
			} | null;
			/** The date and time the warrant expires. */
			expirationDatetime?: {
				value?: string | null;
			} | null;
			/** The date and time when the warrant was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The UUID of the share class for this warrant. May be absent if there is no associated share class. */
			shareClassId?: string | null;
			/** The UUID of the vesting schedule template used by this warrant. May be absent if the warrant has no vesting schedule. */
			vestingScheduleTemplateId?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the `ListWarrants` response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'issuers.updateMoneyMovement':
		| {
				/** The identifier of the issuer that issued the option exercises money movement information was updated for. */
				issuerId?: string | null;
				/** The identifier of the option exercise money movement information was updated for. */
				exerciseId?: string | null;
				/** The updated money movement information. */
				moneyMovement?: {
					/** The date and time at which funds for the total cost of the exercise were received. */
					completionDate?: {
						value?: string | null;
					} | null;
				} | null;
		  }
		| CartaLanded;
	'issuers.updateTaxWithholding':
		| {
				/** The identifier of the issuer that issued the option exercises tax withholding information was updated for. */
				issuerId?: string | null;
				/** The identifier of the option exercise tax withholding information was updated for. */
				exerciseId?: string | null;
				/** The updated tax withholdings. */
				taxWithholdings?: Array<{
					/** The name of the tax withholding line item. */
					name?: string | null;
					/** The tax witholding percentage rate for the specified jurisdiction. */
					rate?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
					/** The tax to withhold for the specified jurisdiction. */
					taxes?: {
						/** The 3-letter currency code defined in ISO 4217. */
						currencyCode?: {
							value?: string | null;
						} | null;
						/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
						amount?: {
							/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
							value?: string | null;
						} | null;
					} | null;
					/** The jurisdiction for which the tax withholding is calculated. */
					jurisdiction?: {
						/** The city used to calculate tax withholding. */
						city?: string | null;
						/** The country subdivision used to calculate tax withholding. */
						countrySubdivision?: {
							value?: string | null;
						} | null;
						/** The country used to calculate tax withholding. */
						country?: {
							value?: string | null;
						} | null;
					} | null;
				}> | null;
		  }
		| CartaLanded;
	'openCapTables.getOpenCapTable': {
		/** The open cap table data. */
		openCapTable?: {
			/** The id for a submitted OCF package */
			id?: string | null;
			/** The timestamp of when this OCF package has been submitted. */
			createTime?: {
				value?: string | null;
			} | null;
			/** The timestamp of when this OCF package has completed processing. */
			completeTime?: {
				value?: string | null;
			} | null;
			/** The state at which the importing/processing of the OCF package is at. */
			state?: string | null;
			/** The log details of the import/processing of the submitted OCF package. */
			details?: Array<{
				/** The id for a submitted OCF package log entry. References a single step. */
				id?: string | null;
				/** The timestamp of a submitted OCF package log entry. Uses UTC by default. */
				createTime?: {
					value?: string | null;
				} | null;
				/** The metadata of a submitted OCF package log entry. This field is optional. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
				metadata?: CartaJsonValue | null;
			}> | null;
		} | null;
	};
	'openCapTables.uploadOpenCapTable':
		| {
				/** The open cap table data. */
				openCapTable?: {
					/** The id for a submitted OCF package */
					id?: string | null;
					/** The timestamp of when this OCF package has been submitted. */
					createTime?: {
						value?: string | null;
					} | null;
					/** The timestamp of when this OCF package has completed processing. */
					completeTime?: {
						value?: string | null;
					} | null;
					/** The state at which the importing/processing of the OCF package is at. */
					state?: string | null;
					/** The log details of the import/processing of the submitted OCF package. */
					details?: Array<{
						/** The id for a submitted OCF package log entry. References a single step. */
						id?: string | null;
						/** The timestamp of a submitted OCF package log entry. Uses UTC by default. */
						createTime?: {
							value?: string | null;
						} | null;
						/** The metadata of a submitted OCF package log entry. This field is optional. Sent or returned in the vendor's own sample, though the spec doesn't declare it. */
						metadata?: CartaJsonValue | null;
					}> | null;
				} | null;
		  }
		| CartaLanded;
	'portfolios.downloadFundInvestmentDocument': FileOutput;
	'portfolios.getCertificate': {
		/** The requested certificate from the specified portfolio. */
		certificate?: {
			/** The identifier of the certificate. */
			id?: string | null;
			/** The identifier of the issuer owning the certificate. */
			issuerId?: string | null;
			/** The identifier of the stakeholder that holds the certificate. */
			stakeholderId?: string | null;
			/** The name of the share class for the shares held in this certificate. */
			shareClassName?: string | null;
			/** The date the certificate was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The number of shares in the certificate. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The label representing this security (certificate). */
			securityLabel?: string | null;
			/** The cost of each share in the certificate. */
			pricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date when this certificate was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The number of shares in the certificate that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the certificate that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the certificate that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the certificate was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The amount of invested capital that was returned to the stakeholder upon repurchase or redemption of the certificate. */
			returnedInvestedCapital?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The amount of invested capital that has not yet been returned to the stakeholder upon repurchase or redemption of the certificate. */
			unreturnedInvestedCapital?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'portfolios.getConvertibleNote': {
		/** The requested convertible note from the specified issuer. */
		convertibleNote?: {
			/** The identifier of the convertible note. */
			id?: string | null;
			/** The identifier of the issuer owning the convertible note. */
			issuerId?: string | null;
			/** The identifier of the stakeholder holding the convertible note. */
			stakeholderId?: string | null;
			/** The label representing this security (convertible note). */
			securityLabel?: string | null;
			/** The date and time the convertible note was issued. */
			issueDatetime?: {
				value?: string | null;
			} | null;
			/** The date and time the convertible note was converted to a certificate. */
			conversionDatetime?: {
				value?: string | null;
			} | null;
			/** The date and time the convertible note was canceled. */
			canceledDatetime?: {
				value?: string | null;
			} | null;
			/** The amount of cash that the stakeholder paid for the convertible note. For example, if the stakeholder invested $10,000, then $10,000 is the `cash_paid`. This field is also known as `principal`. */
			cashPaid?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date and time on which the convertible note matures. At maturity, the convertible note's `cash_paid` and `interest` must be paid back if the convertible note hasn't converted into equity. */
			maturityDatetime?: {
				value?: string | null;
			} | null;
			/** The accrued interest for the convertible note. */
			interest?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The note block associated with the convertible note. */
			noteBlock?: {
				/** The identifier of the note block. */
				id?: string | null;
				/** The name of the note block. */
				name?: string | null;
				/** The prefix of the note block. */
				prefix?: string | null;
				/** The type of the note related to the note block. */
				noteType?: string | null;
				/** The status of the note block. */
				status?: string | null;
			} | null;
			/** The length of time over which the interest due to the lender is calculated. */
			interestAccrualPeriod?: string | null;
			/** The annual interest rate that the note accrues. */
			interestRate?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The interest compounding period of the convertible note. */
			interestCompoundingPeriod?: string | null;
			/** The standardized way of counting the number of days between two dates. */
			dayCountBasis?: string | null;
			/** The valuation cap sets a maximum value at which a convertible security will convert into equity in the financing round. This valuation cap stands regardless of the valuation of the financing round. */
			priceCap?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The discount applied to the price per share when the note holder will purchase shares in the next fundraising round. 1 represents 1%. */
			discountPercentage?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Denotes any premium or multiplier applied to the `cash_paid` in the event of a change in control prior to the maturity date. 1 represents 1%. */
			changeInControlPercent?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** For convertibles to convert into the next equity round, terms may be included that specify that the round be of a certain size for the convertible to convert. */
			conversionTrigger?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The quantity of shares in this convertible note that were canceled */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
		} | null;
	};
	'portfolios.getFairMarketValue': {
		/** The current fair market value of the issuer. */
		fairMarketValue?: {
			/** The identifier of the portfolio whose issuer's fair market value has been retrieved. */
			portfolioId?: string | null;
			/** The identifier of the issuer whose fair market value has been retrieved. */
			issuerId?: string | null;
			/** The date from which the fair market value was retrieved. */
			asOfDate?: {
				value?: string | null;
			} | null;
			/** The fair market value of the issuer as of the date specified by the `asOfDate` field. If the latest fair market value is expired or otherwise not available, this field will be omitted. */
			price?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** Indicates that the issuer has added a material event (https://support.carta.com/s/article/add-material-event-409a-dashboard) that warrants a 409A refresh, making the current FMV outdated. */
			stale?: boolean | null;
		} | null;
	};
	'portfolios.getOptionGrant': {
		/** The requested option grant issued by the specified portfolio. */
		optionGrant?: {
			/** The identifier of the option grant. */
			id?: string | null;
			/** The identifier of the issuer that issued the option grant. */
			issuerId?: string | null;
			/** The identifier of the stakeholder that holds the option grant. */
			stakeholderId?: string | null;
			/** The name of the equity incentive plan (i.e., option plan) associated with this option grant. */
			equityIncentivePlanName?: string | null;
			/** The date the option grant was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The date the option grant began vesting. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The date the option grant received board approval. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the option grant was accepted by the stakeholder. */
			stakeholderAcceptanceDate?: {
				value?: string | null;
			} | null;
			/** The date when this option grant was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date when the option grant expires (usually 10 years from the issuance date of the grant). */
			grantExpirationDate?: {
				value?: string | null;
			} | null;
			/** The last date the option grant can be exercised by the stakeholder. */
			lastExercisableDate?: {
				value?: string | null;
			} | null;
			/** The date when this option grant became disqualified. */
			disqualificationDate?: {
				value?: string | null;
			} | null;
			/** True if the grant has ISO/NSO split. False otherwise. Learn more about the ISO $100K limit and ISO/NSO splits (https://support.carta.com/s/article/100k-rule). */
			isoNsoSplit?: boolean | null;
			/** The stock option type at time of issuance. For grants issued as ISO that subsequently failed to meet ISO qualifications, the type will remain ISO. Refer to the disqualification date for information regarding the disqualification of the grant's ISO shares. */
			stockOptionType?: string | null;
			/** The total number of options in the grant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of stock options from this grant that have not been exercised, expired, forfeited, or canceled. */
			outstandingQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of stock options from this grant that have vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of stock options from this grant that have been exercised into shares. */
			exercisedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The exercise price of the options in the grant. */
			exercisePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The label representing this security (option grant). */
			securityLabel?: string | null;
			/** True if the option grant is eligible for early exercising; false if the option grant is not eligible for early exercising. */
			earlyExercisable?: boolean | null;
			/** The list of all vesting events associated with this grant. For time based vesting events, both past and future vesting details will be available. For performance and milestone based vesting, only achieved vesting events will be available. */
			vestingEvents?: Array<{
				/** The identifier of the option grant vesting event. */
				id?: string | null;
				/** The date of the vesting event. For milestone-based vesting events, `vestDate` will be omitted until the security has vested. */
				vestDate?: {
					value?: string | null;
				} | null;
				/** The number of shares being vested in this vesting event by this event’s date. *Deprecated: use `maxQuantity`, `targetQuantity`, and `vestedQuantity` fields instead.* For vesting events from strictly time-based vesting schedules, this field will be the amount of shares vesting in the tranche represented by this vesting event, regardless of whether the tranche has actually vested. For vesting eve... */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The total number of ISOs vested in this vesting event. */
				isoQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The total number of NSOs vested in this vesting event. */
				nsoQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Indicates that this vesting event has associated performance or milestone vesting conditions. `performanceCondition` will be `true` for milestone- and performance-based vesting events. For performance-based vesting events, `performanceCondition` indicates that a performance condition exists, not that it has been met. */
				performanceCondition?: boolean | null;
				/** Indicates that this vesting event has vested. */
				vested?: boolean | null;
				/** The maximum number of shares vested in this vesting event. For vesting events with performance conditions, this value will be based on the maximum payout defined within the performance condition. For regular time-based vesting events, this value will be equivalent to the target_payout field. */
				maxQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The target number of shares vested in this vesting event. The target number of shares reflects the number of shares that have vested or should vest within the vesting event independent of any performance condition payout details. If this vesting event has no performance condition, then this value will reflect the value that is or will be in the `vestedQuantity` field. */
				targetQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The actual number of shares vested in this vesting event. This value will only be set if the vesting event is actually vested (i.e., the `vested` field is `true`). Otherwise, if the vesting event is unvested, then this value will be unset. */
				vestedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The list of all exercises associated with this grant. */
			exercises?: Array<{
				/** The number of shares requested to be exercised. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date of the fair market value relevant to this exercise. */
				fairMarketValueAsOfDate?: {
					value?: string | null;
				} | null;
				/** The date when the exercise request was initiated. */
				exerciseDate?: {
					value?: string | null;
				} | null;
				/** The status of the exercise request. */
				status?: string | null;
				/** The id of the certificate that was issued. This field is set if the exercise has been completed and a certificate has been issued. */
				certificateId?: string | null;
				/** The type of the exercise request. */
				exerciseType?: string | null;
				/** *Deprecated* True if the exercise option grant type is ISO. False otherwise. */
				qualified?: boolean | null;
				/** The identifier of the option exercise. */
				exerciseId?: string | null;
				/** The number of shares withheld by the issuer as payment for the holder’s tax obligation resulting from a transaction. */
				withheldQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares ultimately delivered to the holder as a result of converting the derivative security, net of any shares withheld by the issuer as payment for the holder’s tax obligation. */
				settledQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The date when this option grant was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The vesting schedule information associated with this grant. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of options in the grant that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that were forfeited. */
			forfeitedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the option grant was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The name of the share class that the shares underlying this option grant belong to. */
			shareClassName?: string | null;
		} | null;
	};
	'portfolios.getPortfolio': {
		/** Information about the portfolio. */
		portfolio?: {
			/** The identifier of the portfolio. */
			portfolioId?: string | null;
			/** The legal name of the portfolio. */
			legalName?: string | null;
			/** Date and time when the portfolio was created. */
			createTime?: string | null;
		} | null;
	};
	'portfolios.getRestrictedStockAward': {
		/** The requested restricted stock award from the specified portfolio. */
		restrictedStockAward?: {
			/** The identifier of the restricted stock award. */
			id?: string | null;
			/** The identifier of the issuer owning the restricted stock award. */
			issuerId?: string | null;
			/** The identifier of the stakeholder that holds the restricted stock award. */
			stakeholderId?: string | null;
			/** The name of the equity incentive plan (i.e., option plan) associated with this restricted stock award. */
			equityIncentivePlanName?: string | null;
			/** The name of the share class that this restricted stock award belongs to. */
			shareClassName?: string | null;
			/** The date the restricted stock award was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The start date of the vesting period for the restricted stock award. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award received board approval. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award was accepted by the stakeholder. */
			stakeholderAcceptanceDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award was terminated. Usually this matches the date the company's relationship with a stakeholder was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The number of restricted stock units in the award. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares that have been vested for this stock award. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The label representing this security (restricted stock award). */
			securityLabel?: string | null;
			/** The cost of each share in the restricted stock award. */
			pricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The list of all vesting events associated with this restricted stock award. */
			vestingEvents?: Array<{
				/** The identifier of the restricted stock award vesting event. */
				id?: string | null;
				/** The date of the vesting event. For milestone-based vesting events, `vestDate` will be omitted until the security has vested. */
				vestDate?: {
					value?: string | null;
				} | null;
				/** The number of shares being vested in this vesting event by this event’s date. *Deprecated: use `maxQuantity`, `targetQuantity`, and `vestedQuantity` fields instead.* For vesting events from strictly time-based vesting schedules, this field will be the amount of shares vesting in the tranche represented by this vesting event, regardless of whether the tranche has actually vested. For vesting eve... */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Indicates that this vesting event has associated performance or milestone vesting conditions. `performanceCondition` will be `true` for milestone- and performance-based vesting events. For performance-based vesting events, `performanceCondition` indicates that a performance condition exists, not that it has been met. */
				performanceCondition?: boolean | null;
				/** Indicates that this vesting event has vested. */
				vested?: boolean | null;
				/** The maximum number of shares vested in this vesting event. For vesting events with performance conditions, this value will be based on the maximum payout defined within the performance condition. For regular time-based vesting events, this value will be equivalent to the target_payout field. */
				maxQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The target number of shares vested in this vesting event. The target number of shares reflects the number of shares that have vested or should vest within the vesting event independent of any performance condition payout details. If this vesting event has no performance condition, then this value will reflect the value that is or will be in the `vestedQuantity` field. */
				targetQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The actual number of shares vested in this vesting event. This value will only be set if the vesting event is actually vested (i.e., the `vested` field is `true`). Otherwise, if the vesting event is unvested, then this value will be unset. */
				vestedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The vesting schedule information associated with the restricted stock award. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of shares in the restricted stock award that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock award that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock award that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the restricted stock award was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
		} | null;
	};
	'portfolios.getRestrictedStockUnit': {
		/** The requested restricted stock unit from the specified portfolio. */
		restrictedStockUnit?: {
			/** The identifier of the restricted stock unit. */
			id?: string | null;
			/** The identifier of the issuer owning the restricted stock unit. */
			issuerId?: string | null;
			/** The identifier of the stakeholder that received the restricted stock unit. */
			stakeholderId?: string | null;
			/** The name of the equity incentive plan (i.e., option plan) associated with this restricted stock unit. */
			equityIncentivePlanName?: string | null;
			/** The date the restricted stock unit was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The start date of the vesting period for the restricted stock unit, written as an ISO 8601 complete calendar date. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock unit received board approval. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock unit was accepted by the stakeholder. */
			stakeholderAcceptanceDate?: {
				value?: string | null;
			} | null;
			/** The total quantity of shares included in this restricted stock unit grant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of restricted stock units of this grant that have been vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of restricted stock units from this grant that have been settled. */
			releasedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The price of each share that has been released from this restricted stock unit grant. */
			releasePricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The total quantity of restricted stock units from this grant that have been released to the stakeholder. */
			netSettledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The label representing this security (restricted stock unit). */
			securityLabel?: string | null;
			/** The list of all vesting events associated with these restricted stock units. */
			vestingEvents?: Array<{
				/** The identifier of the restricted stock unit vesting event. */
				id?: string | null;
				/** The date of the vesting event. For milestone-based vesting events, `vestDate` will be omitted until the security has vested. */
				vestDate?: {
					value?: string | null;
				} | null;
				/** The number of shares being vested in this vesting event by this event’s date. *Deprecated: use `maxQuantity`, `targetQuantity`, and `vestedQuantity` fields instead.* For vesting events from strictly time-based vesting schedules, this field will be the amount of shares vesting in the tranche represented by this vesting event, regardless of whether the tranche has actually vested. For vesting eve... */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Indicates that this vesting event has associated performance or milestone vesting conditions. `performanceCondition` will be `true` for milestone- and performance-based vesting events. For performance-based vesting events, `performanceCondition` indicates that a performance condition exists, not that it has been met. */
				performanceCondition?: boolean | null;
				/** Indicates that this vesting event has vested. */
				vested?: boolean | null;
				/** The maximum number of shares vested in this vesting event. For vesting events with performance conditions, this value will be based on the maximum payout defined within the performance condition. For regular time-based vesting events, this value will be equivalent to the target_payout field. */
				maxQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The target number of shares vested in this vesting event. The target number of shares reflects the number of shares that have vested or should vest within the vesting event independent of any performance condition payout details. If this vesting event has no performance condition, then this value will reflect the value that is or will be in the `vestedQuantity` field. */
				targetQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The actual number of shares vested in this vesting event. This value will only be set if the vesting event is actually vested (i.e., the `vested` field is `true`). Otherwise, if the vesting event is unvested, then this value will be unset. */
				vestedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The date when the restricted stock unit was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date when the restricted stock unit was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The list of all settlements associated with these restricted stock units. */
			settlements?: Array<{
				/** The date of the settlement. */
				settlementDate?: {
					value?: string | null;
				} | null;
				/** The quantity released during the settlement. */
				releaseQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The quantity sold in a cashless transaction to cover the cost of the settlement. */
				saleQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The quantity withheld during the settlement. */
				withholdingQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The net quantity settled after quantities are sold or withheld. */
				netSettlementQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The price to settle one unit of the RSU. */
				settlementPrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The resource identifier for the certificate that was generated as part of the transaction. */
				certificateId?: string | null;
				/** The label of the certificate that was generated as part of the transaction. (eg. CS-107). */
				certificateLabel?: string | null;
			}> | null;
			/** The vesting schedule information associated with the restricted stock unit. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of shares in the restricted stock unit that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that were forfeited. */
			forfeitedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the restricted stock unit was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
		} | null;
	};
	'portfolios.listCertificates': {
		/** The vesting schedules from the specified portfolio. */
		certificates?: Array<{
			/** The identifier of the certificate. */
			id?: string | null;
			/** The identifier of the issuer owning the certificate. */
			issuerId?: string | null;
			/** The identifier of the stakeholder that holds the certificate. */
			stakeholderId?: string | null;
			/** The name of the share class for the shares held in this certificate. */
			shareClassName?: string | null;
			/** The date the certificate was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The number of shares in the certificate. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The label representing this security (certificate). */
			securityLabel?: string | null;
			/** The cost of each share in the certificate. */
			pricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date when this certificate was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The number of shares in the certificate that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the certificate that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the certificate that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the certificate was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The amount of invested capital that was returned to the stakeholder upon repurchase or redemption of the certificate. */
			returnedInvestedCapital?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The amount of invested capital that has not yet been returned to the stakeholder upon repurchase or redemption of the certificate. */
			unreturnedInvestedCapital?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Certificates response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'portfolios.listConvertibleNotes': {
		/** The convertible notes returned in the `ListConvertibleNotes` response. */
		convertibleNotes?: Array<{
			/** The identifier of the convertible note. */
			id?: string | null;
			/** The identifier of the issuer owning the convertible note. */
			issuerId?: string | null;
			/** The identifier of the stakeholder holding the convertible note. */
			stakeholderId?: string | null;
			/** The label representing this security (convertible note). */
			securityLabel?: string | null;
			/** The date and time the convertible note was issued. */
			issueDatetime?: {
				value?: string | null;
			} | null;
			/** The date and time the convertible note was converted to a certificate. */
			conversionDatetime?: {
				value?: string | null;
			} | null;
			/** The date and time the convertible note was canceled. */
			canceledDatetime?: {
				value?: string | null;
			} | null;
			/** The amount of cash that the stakeholder paid for the convertible note. For example, if the stakeholder invested $10,000, then $10,000 is the `cash_paid`. This field is also known as `principal`. */
			cashPaid?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The date and time on which the convertible note matures. At maturity, the convertible note's `cash_paid` and `interest` must be paid back if the convertible note hasn't converted into equity. */
			maturityDatetime?: {
				value?: string | null;
			} | null;
			/** The accrued interest for the convertible note. */
			interest?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The note block associated with the convertible note. */
			noteBlock?: {
				/** The identifier of the note block. */
				id?: string | null;
				/** The name of the note block. */
				name?: string | null;
				/** The prefix of the note block. */
				prefix?: string | null;
				/** The type of the note related to the note block. */
				noteType?: string | null;
				/** The status of the note block. */
				status?: string | null;
			} | null;
			/** The length of time over which the interest due to the lender is calculated. */
			interestAccrualPeriod?: string | null;
			/** The annual interest rate that the note accrues. */
			interestRate?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The interest compounding period of the convertible note. */
			interestCompoundingPeriod?: string | null;
			/** The standardized way of counting the number of days between two dates. */
			dayCountBasis?: string | null;
			/** The valuation cap sets a maximum value at which a convertible security will convert into equity in the financing round. This valuation cap stands regardless of the valuation of the financing round. */
			priceCap?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The discount applied to the price per share when the note holder will purchase shares in the next fundraising round. 1 represents 1%. */
			discountPercentage?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** Denotes any premium or multiplier applied to the `cash_paid` in the event of a change in control prior to the maturity date. 1 represents 1%. */
			changeInControlPercent?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** For convertibles to convert into the next equity round, terms may be included that specify that the round be of a certain size for the convertible to convert. */
			conversionTrigger?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The quantity of shares in this convertible note that were canceled */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the `ListConvertibleNotes` response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'portfolios.listFundInvestmentDocuments': {
		/** The fund investment documents for the portfolio. If this list is empty, then there are no fund investment documents for the portfolio, the user does not have access to any fund investment documents for the portfolio, or the fund investment documents have been filtered out. */
		fundInvestmentDocuments?: Array<{
			/** The identifier of the document. */
			documentId?: string | null;
			/** The identifier of the fund that issued the document. */
			fundId?: string | null;
			/** The identifier of the firm managing the fund. */
			firmId?: string | null;
			/** The name of the document. */
			documentName?: string | null;
			/** The name of the fund. */
			fundName?: string | null;
			/** The name of the firm managing the fund. */
			firmName?: string | null;
			/** The effective date of the document. */
			effectiveDate?: {
				value?: string | null;
			} | null;
			/** The date the document was shared. */
			sharedDate?: {
				value?: string | null;
			} | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Fund Investment Documents response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'portfolios.listOptionGrants': {
		/** The vesting schedules from the specified portfolio. */
		optionGrants?: Array<{
			/** The identifier of the option grant. */
			id?: string | null;
			/** The identifier of the issuer that issued the option grant. */
			issuerId?: string | null;
			/** The identifier of the stakeholder that holds the option grant. */
			stakeholderId?: string | null;
			/** The name of the equity incentive plan (i.e., option plan) associated with this option grant. */
			equityIncentivePlanName?: string | null;
			/** The date the option grant was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The date the option grant began vesting. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The date the option grant received board approval. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the option grant was accepted by the stakeholder. */
			stakeholderAcceptanceDate?: {
				value?: string | null;
			} | null;
			/** The date when this option grant was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date when the option grant expires (usually 10 years from the issuance date of the grant). */
			grantExpirationDate?: {
				value?: string | null;
			} | null;
			/** The last date the option grant can be exercised by the stakeholder. */
			lastExercisableDate?: {
				value?: string | null;
			} | null;
			/** The date when this option grant became disqualified. */
			disqualificationDate?: {
				value?: string | null;
			} | null;
			/** True if the grant has ISO/NSO split. False otherwise. Learn more about the ISO $100K limit and ISO/NSO splits (https://support.carta.com/s/article/100k-rule). */
			isoNsoSplit?: boolean | null;
			/** The stock option type at time of issuance. For grants issued as ISO that subsequently failed to meet ISO qualifications, the type will remain ISO. Refer to the disqualification date for information regarding the disqualification of the grant's ISO shares. */
			stockOptionType?: string | null;
			/** The total number of options in the grant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of stock options from this grant that have not been exercised, expired, forfeited, or canceled. */
			outstandingQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of stock options from this grant that have vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of stock options from this grant that have been exercised into shares. */
			exercisedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The exercise price of the options in the grant. */
			exercisePrice?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The label representing this security (option grant). */
			securityLabel?: string | null;
			/** True if the option grant is eligible for early exercising; false if the option grant is not eligible for early exercising. */
			earlyExercisable?: boolean | null;
			/** The list of all vesting events associated with this grant. For time based vesting events, both past and future vesting details will be available. For performance and milestone based vesting, only achieved vesting events will be available. */
			vestingEvents?: Array<{
				/** The identifier of the option grant vesting event. */
				id?: string | null;
				/** The date of the vesting event. For milestone-based vesting events, `vestDate` will be omitted until the security has vested. */
				vestDate?: {
					value?: string | null;
				} | null;
				/** The number of shares being vested in this vesting event by this event’s date. *Deprecated: use `maxQuantity`, `targetQuantity`, and `vestedQuantity` fields instead.* For vesting events from strictly time-based vesting schedules, this field will be the amount of shares vesting in the tranche represented by this vesting event, regardless of whether the tranche has actually vested. For vesting eve... */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The total number of ISOs vested in this vesting event. */
				isoQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The total number of NSOs vested in this vesting event. */
				nsoQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Indicates that this vesting event has associated performance or milestone vesting conditions. `performanceCondition` will be `true` for milestone- and performance-based vesting events. For performance-based vesting events, `performanceCondition` indicates that a performance condition exists, not that it has been met. */
				performanceCondition?: boolean | null;
				/** Indicates that this vesting event has vested. */
				vested?: boolean | null;
				/** The maximum number of shares vested in this vesting event. For vesting events with performance conditions, this value will be based on the maximum payout defined within the performance condition. For regular time-based vesting events, this value will be equivalent to the target_payout field. */
				maxQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The target number of shares vested in this vesting event. The target number of shares reflects the number of shares that have vested or should vest within the vesting event independent of any performance condition payout details. If this vesting event has no performance condition, then this value will reflect the value that is or will be in the `vestedQuantity` field. */
				targetQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The actual number of shares vested in this vesting event. This value will only be set if the vesting event is actually vested (i.e., the `vested` field is `true`). Otherwise, if the vesting event is unvested, then this value will be unset. */
				vestedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The list of all exercises associated with this grant. */
			exercises?: Array<{
				/** The number of shares requested to be exercised. */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The date of the fair market value relevant to this exercise. */
				fairMarketValueAsOfDate?: {
					value?: string | null;
				} | null;
				/** The date when the exercise request was initiated. */
				exerciseDate?: {
					value?: string | null;
				} | null;
				/** The status of the exercise request. */
				status?: string | null;
				/** The id of the certificate that was issued. This field is set if the exercise has been completed and a certificate has been issued. */
				certificateId?: string | null;
				/** The type of the exercise request. */
				exerciseType?: string | null;
				/** *Deprecated* True if the exercise option grant type is ISO. False otherwise. */
				qualified?: boolean | null;
				/** The identifier of the option exercise. */
				exerciseId?: string | null;
				/** The number of shares withheld by the issuer as payment for the holder’s tax obligation resulting from a transaction. */
				withheldQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The number of shares ultimately delivered to the holder as a result of converting the derivative security, net of any shares withheld by the issuer as payment for the holder’s tax obligation. */
				settledQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The date when this option grant was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The vesting schedule information associated with this grant. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of options in the grant that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that were forfeited. */
			forfeitedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of options in the grant that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the option grant was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
			/** The name of the share class that the shares underlying this option grant belong to. */
			shareClassName?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Option Grants response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'portfolios.listPortfolioIssuers': {
		/** The retrieved issuers. */
		issuers?: Array<{
			/** The identifier of the issuer. */
			id?: string | null;
			/** The legal name of the issuer. */
			legalName?: string | null;
			/** The operating name of the issuer. */
			doingBusinessAsName?: string | null;
			/** The URL of the issuer’s website, if available. */
			website?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Portfolio Issuers response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
		/** Indicates if issuers have been filtered out of the response. */
		issuersRedacted?: boolean | null;
	};
	'portfolios.listPortfolios': {
		/** The retrieved portfolios. */
		portfolios?: Array<{
			/** The identifier of the portfolio. */
			portfolioId?: string | null;
			/** The legal name of the portfolio. */
			legalName?: string | null;
			/** Date and time when the portfolio was created. */
			createTime?: string | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Portfolios response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'portfolios.listRestrictedStockAwards': {
		/** The restricted stock awards from the specified portfolio. */
		restrictedStockAwards?: Array<{
			/** The identifier of the restricted stock award. */
			id?: string | null;
			/** The identifier of the issuer owning the restricted stock award. */
			issuerId?: string | null;
			/** The identifier of the stakeholder that holds the restricted stock award. */
			stakeholderId?: string | null;
			/** The name of the equity incentive plan (i.e., option plan) associated with this restricted stock award. */
			equityIncentivePlanName?: string | null;
			/** The name of the share class that this restricted stock award belongs to. */
			shareClassName?: string | null;
			/** The date the restricted stock award was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The start date of the vesting period for the restricted stock award. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award received board approval. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award was accepted by the stakeholder. */
			stakeholderAcceptanceDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock award was terminated. Usually this matches the date the company's relationship with a stakeholder was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The number of restricted stock units in the award. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares that have been vested for this stock award. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The label representing this security (restricted stock award). */
			securityLabel?: string | null;
			/** The cost of each share in the restricted stock award. */
			pricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The list of all vesting events associated with this restricted stock award. */
			vestingEvents?: Array<{
				/** The identifier of the restricted stock award vesting event. */
				id?: string | null;
				/** The date of the vesting event. For milestone-based vesting events, `vestDate` will be omitted until the security has vested. */
				vestDate?: {
					value?: string | null;
				} | null;
				/** The number of shares being vested in this vesting event by this event’s date. *Deprecated: use `maxQuantity`, `targetQuantity`, and `vestedQuantity` fields instead.* For vesting events from strictly time-based vesting schedules, this field will be the amount of shares vesting in the tranche represented by this vesting event, regardless of whether the tranche has actually vested. For vesting eve... */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Indicates that this vesting event has associated performance or milestone vesting conditions. `performanceCondition` will be `true` for milestone- and performance-based vesting events. For performance-based vesting events, `performanceCondition` indicates that a performance condition exists, not that it has been met. */
				performanceCondition?: boolean | null;
				/** Indicates that this vesting event has vested. */
				vested?: boolean | null;
				/** The maximum number of shares vested in this vesting event. For vesting events with performance conditions, this value will be based on the maximum payout defined within the performance condition. For regular time-based vesting events, this value will be equivalent to the target_payout field. */
				maxQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The target number of shares vested in this vesting event. The target number of shares reflects the number of shares that have vested or should vest within the vesting event independent of any performance condition payout details. If this vesting event has no performance condition, then this value will reflect the value that is or will be in the `vestedQuantity` field. */
				targetQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The actual number of shares vested in this vesting event. This value will only be set if the vesting event is actually vested (i.e., the `vested` field is `true`). Otherwise, if the vesting event is unvested, then this value will be unset. */
				vestedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The vesting schedule information associated with the restricted stock award. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of shares in the restricted stock award that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock award that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock award that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the restricted stock award was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Restricted Stock Awards response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'portfolios.listRestrictedStockUnits': {
		/** The restricted stock units from the specified portfolio. */
		restrictedStockUnits?: Array<{
			/** The identifier of the restricted stock unit. */
			id?: string | null;
			/** The identifier of the issuer owning the restricted stock unit. */
			issuerId?: string | null;
			/** The identifier of the stakeholder that received the restricted stock unit. */
			stakeholderId?: string | null;
			/** The name of the equity incentive plan (i.e., option plan) associated with this restricted stock unit. */
			equityIncentivePlanName?: string | null;
			/** The date the restricted stock unit was issued. */
			issueDate?: {
				value?: string | null;
			} | null;
			/** The start date of the vesting period for the restricted stock unit, written as an ISO 8601 complete calendar date. */
			vestingStartDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock unit received board approval. */
			boardApprovalDate?: {
				value?: string | null;
			} | null;
			/** The date the restricted stock unit was accepted by the stakeholder. */
			stakeholderAcceptanceDate?: {
				value?: string | null;
			} | null;
			/** The total quantity of shares included in this restricted stock unit grant. */
			quantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of restricted stock units of this grant that have been vested. */
			vestedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The total quantity of restricted stock units from this grant that have been settled. */
			releasedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The price of each share that has been released from this restricted stock unit grant. */
			releasePricePerShare?: {
				/** The 3-letter currency code defined in ISO 4217. */
				currencyCode?: {
					value?: string | null;
				} | null;
				/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
				amount?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			} | null;
			/** The total quantity of restricted stock units from this grant that have been released to the stakeholder. */
			netSettledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The label representing this security (restricted stock unit). */
			securityLabel?: string | null;
			/** The list of all vesting events associated with these restricted stock units. */
			vestingEvents?: Array<{
				/** The identifier of the restricted stock unit vesting event. */
				id?: string | null;
				/** The date of the vesting event. For milestone-based vesting events, `vestDate` will be omitted until the security has vested. */
				vestDate?: {
					value?: string | null;
				} | null;
				/** The number of shares being vested in this vesting event by this event’s date. *Deprecated: use `maxQuantity`, `targetQuantity`, and `vestedQuantity` fields instead.* For vesting events from strictly time-based vesting schedules, this field will be the amount of shares vesting in the tranche represented by this vesting event, regardless of whether the tranche has actually vested. For vesting eve... */
				quantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** Indicates that this vesting event has associated performance or milestone vesting conditions. `performanceCondition` will be `true` for milestone- and performance-based vesting events. For performance-based vesting events, `performanceCondition` indicates that a performance condition exists, not that it has been met. */
				performanceCondition?: boolean | null;
				/** Indicates that this vesting event has vested. */
				vested?: boolean | null;
				/** The maximum number of shares vested in this vesting event. For vesting events with performance conditions, this value will be based on the maximum payout defined within the performance condition. For regular time-based vesting events, this value will be equivalent to the target_payout field. */
				maxQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The target number of shares vested in this vesting event. The target number of shares reflects the number of shares that have vested or should vest within the vesting event independent of any performance condition payout details. If this vesting event has no performance condition, then this value will reflect the value that is or will be in the `vestedQuantity` field. */
				targetQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The actual number of shares vested in this vesting event. This value will only be set if the vesting event is actually vested (i.e., the `vested` field is `true`). Otherwise, if the vesting event is unvested, then this value will be unset. */
				vestedQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
			}> | null;
			/** The date when the restricted stock unit was canceled. */
			canceledDate?: {
				value?: string | null;
			} | null;
			/** The date when the restricted stock unit was terminated. */
			terminationDate?: {
				value?: string | null;
			} | null;
			/** The list of all settlements associated with these restricted stock units. */
			settlements?: Array<{
				/** The date of the settlement. */
				settlementDate?: {
					value?: string | null;
				} | null;
				/** The quantity released during the settlement. */
				releaseQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The quantity sold in a cashless transaction to cover the cost of the settlement. */
				saleQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The quantity withheld during the settlement. */
				withholdingQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The net quantity settled after quantities are sold or withheld. */
				netSettlementQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The price to settle one unit of the RSU. */
				settlementPrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The resource identifier for the certificate that was generated as part of the transaction. */
				certificateId?: string | null;
				/** The label of the certificate that was generated as part of the transaction. (eg. CS-107). */
				certificateLabel?: string | null;
			}> | null;
			/** The vesting schedule information associated with the restricted stock unit. */
			vestingSchedule?: {
				/** The name of the vesting schedule. */
				name?: string | null;
				/** The date the vesting schedule was last modified. */
				lastModifiedDate?: {
					value?: string | null;
				} | null;
				/** The start date of the vesting schedule. */
				startDate?: {
					value?: string | null;
				} | null;
				/** The end date of the vesting schedule. */
				endDate?: {
					value?: string | null;
				} | null;
			} | null;
			/** The number of shares in the restricted stock unit that were canceled. */
			canceledQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that were forfeited. */
			forfeitedQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that expired. */
			expiredQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that were returned to the pool. */
			returnedToPoolQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The number of shares in the restricted stock unit that were annulled, but not returned to the pool. */
			returnedToTreasuryQuantity?: {
				/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
				value?: string | null;
			} | null;
			/** The date and time when the restricted stock unit was last modified. */
			lastModifiedDatetime?: {
				value?: string | null;
			} | null;
		}> | null;
		/** Submit the `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Restricted Stock Units response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'portfolios.listSecurityTransactions': {
		/** The retrieved security transactions. */
		securitytransactions?: Array<{
			/** The identifier of the portfolio which holds the security. */
			portfolioId?: string | null;
			/** The name of the portfolio which holds the security. */
			portfolioName?: string | null;
			/** The identifier of the issuing corporation. */
			issuerId?: string | null;
			/** The legal name of the issuing corporation. */
			issuerName?: string | null;
			/** The time of the transaction. */
			transactionTime?: string | null;
			/** The type of transaction. */
			transactionType?: string | null;
			/** The status of the transaction. */
			transactionStatus?: string | null;
			/** The type of security related to the transaction. */
			securityType?: string | null;
			/** Information about the portfolio option grant transaction */
			optionGrantTransactionDetail?: {
				/** The identifier of the security */
				securityId?: string | null;
				/** The label of the security. */
				securityLabel?: string | null;
				/** The stock option type at time of issuance. For grants issued as ISO that subsequently failed to meet ISO qualifications, the type will remain ISO. Refer to the disqualification date for information regarding the disqualification of the grant's ISO shares. */
				stockOptionType?: string | null;
				/** The quantity exercised. */
				exerciseQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The quantity sold in a cashless transaction to cover the cost of the exercise. */
				saleQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The quantity withheld during the exercise. */
				withholdingQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The net quantity exercised after quantities are sold or withheld. */
				netExerciseQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The fair market value of the issuing corporation per unit of the grant, at the time of exercising. */
				exerciseFairMarketValue?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The price to exercise one unit of the option grant. */
				exercisePrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The resource identifier of the certificate that was generated as part of the transaction. */
				certificatedId?: string | null;
				/** The label of the certificate that was generated as part of the transaction. */
				certificateLabel?: string | null;
			} | null;
			/** Information about the portfolio share transaction. */
			shareTransactionDetail?: {
				/** The identifier of the security. */
				securityId?: string | null;
				/** The label of the security. */
				securityLabel?: string | null;
				/** The class of the security (i.e., Preferred, Common). */
				shareClass?: string | null;
				/** The quantity of shares sold. */
				saleQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The fair market value of the issuing corporation per share, at the time of issuance. */
				issuanceFairMarketValue?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The fair market value of the issuing corporation per share, at the time of sale. */
				saleFairMarketValue?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The total sale price of the transaction. */
				salePrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The total cost basis of the transaction. */
				costBasis?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The total cost basis for the transaction adjusted for any action resulting in a change in basis. */
				adjustedCostBasis?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
			} | null;
			/** Information about the portfolio RSU transaction. */
			rsuTransactionDetail?: {
				/** The identifier of the security. */
				securityId?: string | null;
				/** The label of the security. */
				securityLabel?: string | null;
				/** The quantity released during the settlement. */
				releaseQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The quantity sold in a cashless transaction to cover the cost of the settlement. */
				saleQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The quantity withheld during the settlement. */
				withholdingQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The net quantity settled after quantities are sold or withheld. */
				netSettlementQuantity?: {
					/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
					value?: string | null;
				} | null;
				/** The fair market value of the issuing corporation per RSU, at the time of settlement. */
				settlementFairMarketValue?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The price to settle one unit of the RSU. */
				settlementPrice?: {
					/** The 3-letter currency code defined in ISO 4217. */
					currencyCode?: {
						value?: string | null;
					} | null;
					/** Decimal amount of the specified currency. For example if `currencyCode` is `"USD"`, then amount of 1 is one US dollar. */
					amount?: {
						/** A decimal amount represented in string form. Examples: 0 0.0 1.00 123.45 -456.0 .321 +1.23456e-3 1e-05 */
						value?: string | null;
					} | null;
				} | null;
				/** The identifier of the certificate that was generated as part of the transaction. */
				certificateId?: string | null;
				/** The label of the certificate that was generated as part of the transaction. */
				certificateLabel?: string | null;
			} | null;
		}> | null;
		/** Submit the URL-encoded `nextPageToken` string as `pageToken` in a subsequent request to retrieve the next page. If the List Security Transactions response omits `nextPageToken`, then there are no subsequent pages. */
		nextPageToken?: string | null;
	};
	'user.getCurrentUser': {
		user?: {
			/** The resource identifier for a user. */
			id?: string | null;
			/** The first name of the user. */
			firstName?: string | null;
			/** The last name of the user. */
			lastName?: string | null;
			/** The email address of the user. */
			email?: string | null;
		} | null;
	};
};
