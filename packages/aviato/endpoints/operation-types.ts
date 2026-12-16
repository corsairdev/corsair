import type { FileOutput } from 'corsair/http';

// Generated from Aviato's OpenAPI spec (https://docs.data.aviato.co/openapi.json,
// fetched 2026-12-09); aviato-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Keep this file and the manifest in sync with the vendor contract.

export type AviatoJsonValue =
	| null
	| boolean
	| number
	| string
	| AviatoJsonValue[]
	| { [key: string]: AviatoJsonValue | undefined };

export const AVIATO_OPERATION_IDS = [
	'billing.getBalance',
	'companies.enrich',
	'companies.enrichBulk',
	'companies.getFinancials',
	'companies.getLegal',
	'companies.getSocialMetrics',
	'companies.getWebTraffic',
	'companies.listAcquisitions',
	'companies.listEmployees',
	'companies.listFounders',
	'companies.listFundInvestments',
	'companies.listFundingRounds',
	'companies.listFunds',
	'companies.listInvestments',
	'companies.listOutboundInvestments',
	'companies.search',
	'exports.downloadChunk',
	'exports.getLinks',
	'exports.list',
	'exports.listChunks',
	'geocoder.search',
	'people.enrich',
	'people.enrichBulk',
	'people.getAdEmailHashes',
	'people.getContactInfo',
	'people.getContactInfoBulk',
	'people.getEmail',
	'people.getEmailHash',
	'people.getPhone',
	'people.listCompanyInvestments',
	'people.listFoundedCompanies',
	'people.listFundInvestments',
	'people.listVestings',
	'people.search',
	'people.searchSimple',
] as const;

export type AviatoOperationId = (typeof AVIATO_OPERATION_IDS)[number];

export type AviatoCorsairAviatoEvaluationInput = {
	operation:
		| 'eq'
		| 'lt'
		| 'lte'
		| 'gt'
		| 'gte'
		| 'noteq'
		| 'fts'
		| 'in'
		| 'notin'
		| 'geowithin'
		| 'textcontains';
	value: string | number | Array<string> | Array<number>;
	quantifier?: 'some' | 'none';
};

export type AviatoCorsairAviatoFilterInput =
	| {
			AND: Array<AviatoCorsairAviatoFilterInput>;
	  }
	| {
			OR: Array<AviatoCorsairAviatoFilterInput>;
	  }
	| Record<string, AviatoCorsairAviatoEvaluationInput>;

export type AviatoCompanyCompanyLookupInput = {
	id?: string;
	name?: string;
	linkedinID?: string;
	linkedinNumID?: string;
	linkedinURL?: string;
	facebookID?: string;
	twitterID?: string;
	crunchbaseID?: string;
	pitchbookID?: string;
	producthuntID?: string;
	dealroomID?: string;
	goldenID?: string;
	angellistID?: string;
	wellfoundID?: string;
	website?: string;
};

/** Page number, starts from 1. */
export type AviatoDataenginePageInput = number;

/** Number of items per page. */
export type AviatoDataenginePerPageInput = number;

export type AviatoDataengineTeamIDInput = string;

export type AviatoPersonBulkContactInfoQueryInput = {
	id?: string;
	linkedinID?: string;
	/** LinkedIn entity ID */
	linkedinEntityId?: string;
	/** LinkedIn public profile URL (linkedin.com/in/) */
	linkedinURL?: string;
	twitterID?: string;
	crunchbaseID?: string;
	angelListID?: string;
	signalNfxID?: string;
	polyworkID?: string;
	email?: string;
};

export type AviatoPersonBulkPersonLookupQueryInput = {
	id?: string;
	linkedinID?: string;
	/** LinkedIn entity ID */
	linkedinEntityId?: string;
	/** LinkedIn public profile URL (linkedin.com/in/) */
	linkedinURL?: string;
	twitterID?: string;
	crunchbaseID?: string;
	angelListID?: string;
	signalNfxID?: string;
	polyworkID?: string;
	email?: string;
};

export type AviatoSourcingEmailTypeInput = 'personal' | 'work' | 'student';

export type AviatoBillingCreditBalance = {
	/** Current credit balance. */
	balance?: number | null;
	/** Total balance immediately after the most recent purchase or auto top-up. Useful for relative tracking (seeing what percentage of your credits your team has used). */
	lastTopupBalance?: number | null;
};

export type AviatoCompanyAcquiredCompaniesPagination = {
	acquisitions?: Array<AviatoSourcingCompanyAcquisitionWithAcquiree> | null;
	pages?: number | null;
	totalResults?: number | null;
};

export type AviatoCompanyBulkCompanyLookupResponse = {
	companies?: Array<AviatoCompanyBulkCompanyLookupResult> | null;
};

export type AviatoCompanyBulkCompanyLookupResult = {
	lookupSuccessful?: boolean | null;
	company?: AviatoSourcingCompany | null;
};

export type AviatoCompanyCompanyDSLCount = {
	value?: string | null;
	isEstimate?: boolean | null;
};

export type AviatoCompanyCompanyDSLResponse = {
	count?: AviatoCompanyCompanyDSLCount | null;
	items?: Array<AviatoSourcingBareCompany> | null;
};

export type AviatoCompanyCompanyEmployeesPagination = {
	employees?: Array<AviatoSourcingWorkExperienceWithPerson> | null;
	pages?: number | null;
	totalResults?: number | null;
};

export type AviatoCompanyCompanyFinancialsResponse = {
	financingStatus?: string | null;
	ownershipStatus?: string | null;
	ipoDate?: string | null;
	latestDealType?: string | null;
	latestDealDate?: string | null;
	latestDealAmount?: number | null;
	investmentCount?: number | null;
	leadInvestmentCount?: number | null;
	investorCount?: number | null;
	leadInvestorCount?: number | null;
	participatedLeadInvestorFundingRoundList?: Array<AviatoSourcingFundingRound> | null;
	participatedInvestorFundingRoundList?: Array<AviatoSourcingFundingRound> | null;
	totalFunding?: number | null;
	fundingRoundList?: Array<AviatoSourcingFundingRound> | null;
	acquisitionCount?: number | null;
	marketCap?: number | null;
	lastRoundValuation?: number | null;
	outstandingShares?: number | null;
	sharePrice?: number | null;
	sharePriceHistorical?: AviatoSourcingHistoricalMetric | null;
	revenue?: AviatoSourcingCompanyRevenue | null;
};

export type AviatoCompanyCompanyFoundersPagination = {
	founders?: Array<AviatoSourcingBarePerson> | null;
	pages?: number | null;
	totalResults?: number | null;
};

export type AviatoCompanyCompanyFundInvestmentsPagination = {
	funds?: Array<AviatoSourcingCompanyFund> | null;
	pages?: number | null;
	totalResults?: number | null;
};

export type AviatoCompanyCompanyFundingRoundsPagination = {
	fundingRounds?: Array<AviatoSourcingFundingRound> | null;
	pages?: number | null;
	totalResults?: number | null;
};

export type AviatoCompanyCompanyFundsPagination = {
	funds?: Array<AviatoSourcingCompanyFund> | null;
	pages?: number | null;
	totalResults?: number | null;
};

export type AviatoCompanyCompanyInvestmentsPagination = {
	investments?: Array<AviatoSourcingCompanyInvestmentWithInvestor> | null;
	pages?: number | null;
	totalResults?: number | null;
};

export type AviatoCompanyCompanyOutboundInvestmentsPagination = {
	investments?: Array<AviatoSourcingCompanyInvestmentWithCompany> | null;
	pages?: number | null;
	totalResults?: number | null;
};

export type AviatoDataexportDataExportIncludedTableInformation = {
	entityCount?: number | null;
	chunkCount?: number | null;
	description?: string | null;
};

export type AviatoDataexportDataExportWithoutS3Keys = {
	id?: string | null;
	exportTypeId?: string | null;
	exportTypeName?: string | null;
	description?: string | null;
	createdAt?: string | null;
	expiresAt?: string | null;
	isDeleted?: boolean | null;
	includedTables?: Record<
		string,
		AviatoDataexportDataExportIncludedTableInformation
	> | null;
};

export type AviatoGeocoderCountry = {
	id?: number | null;
	name?: string | null;
	abbr?: string | null;
	languageDefaulted?: boolean | null;
};

export type AviatoGeocoderGeocoderHit = {
	id?: number | null;
	name?: string | null;
	placetype?: string | null;
	population?: number | null;
	languageDefaulted?: boolean | null;
	country?: AviatoGeocoderCountry | null;
	region?: AviatoGeocoderRegion | null;
	locality?: AviatoGeocoderLocality | null;
	geom?: AviatoGeocoderGeom | null;
};

export type AviatoGeocoderGeom = {
	area?: number | null;
	bbox?: string | null;
	lat?: number | null;
	lon?: number | null;
};

export type AviatoGeocoderLocality = {
	id?: number | null;
	name?: string | null;
	languageDefaulted?: boolean | null;
};

export type AviatoGeocoderRegion = {
	id?: number | null;
	name?: string | null;
	abbr?: string | null;
	languageDefaulted?: boolean | null;
};

export type AviatoPersonBulkContactInfoResponse = {
	lookupSuccessful?: boolean | null;
	id?: string | null;
	emails?: Array<AviatoSourcingPersonEmail> | null;
};

export type AviatoPersonBulkPersonLookupResponse = {
	person?: AviatoSourcingFullPerson | null;
	lookupSuccessful?: boolean | null;
};

export type AviatoPersonFoundedCompaniesPagination = {
	companies?: Array<AviatoSourcingCompany> | null;
	pages?: number | null;
	totalResults?: number | null;
};

/** Hashed emails per requested platform. Only the requested platforms are present; a platform with no hashes has an empty list. - `google`: Google Ads Customer Match and Enhanced Conversions. Trimmed and lowercased; for gmail.com and googlemail.com addresses, dots and any `+suffix` are removed from… */
export type AviatoPersonPersonAdPlatformEmailHashes = {
	google?: Array<string> | null;
	meta?: Array<string> | null;
	linkedin?: Array<string> | null;
	x?: Array<string> | null;
	reddit?: Array<string> | null;
	microsoft?: Array<string> | null;
	vibe?: Array<string> | null;
	tiktok?: Array<string> | null;
	snapchat?: Array<string> | null;
	pinterest?: Array<string> | null;
	amazon?: Array<string> | null;
	nextdoor?: Array<string> | null;
	criteo?: Array<string> | null;
	taboola?: Array<string> | null;
	liveramp?: Array<string> | null;
	yahoo?: Array<string> | null;
	spotify?: Array<string> | null;
	viant?: Array<string> | null;
	mntn?: Array<string> | null;
	zeta?: Array<string> | null;
	adobe?: Array<string> | null;
	roku?: Array<string> | null;
	quora?: Array<string> | null;
	adroll?: Array<string> | null;
	stackadapt?: Array<string> | null;
	uid2?: Array<string> | null;
};

export type AviatoPersonPersonAdPlatformEmailHashesResponse = {
	hashedEmails?: AviatoPersonPersonAdPlatformEmailHashes | null;
};

export type AviatoPersonPersonCompanyInvestmentsPagination = {
	investments?: Array<AviatoSourcingCompanyInvestmentWithCompany> | null;
	pages?: number | null;
	totalResults?: number | null;
};

export type AviatoPersonPersonContactInfoResponse = {
	emails?: Array<AviatoSourcingPersonEmail> | null;
};

export type AviatoPersonPersonDSLCount = {
	value?: string | null;
	isEstimate?: boolean | null;
};

export type AviatoPersonPersonDSLResponse = {
	count?: AviatoPersonPersonDSLCount | null;
	items?: Array<AviatoSourcingPersonSearchResult> | null;
};

export type AviatoPersonPersonEmailHashResponse = {
	hashedEmails?: Array<string> | null;
};

export type AviatoPersonPersonEmailResponse = {
	emails?: Array<AviatoSourcingPersonEmail> | null;
};

export type AviatoPersonPersonFundInvestmentsPagination = {
	funds?: Array<AviatoSourcingCompanyFund> | null;
	pages?: number | null;
	totalResults?: number | null;
};

export type AviatoPersonPersonPhoneResponse = {
	phones?: Array<AviatoSourcingPersonPhone> | null;
};

export type AviatoPersonPersonVestingsPagination = {
	vestings?: Array<AviatoSourcingVesting> | null;
	pages?: number | null;
	totalResults?: number | null;
};

export type AviatoPersonSimplePersonSearchResponse = {
	count?: AviatoPersonPersonDSLCount | null;
	items?: Array<AviatoJsonValue> | null;
	pages?: number | null;
	totalResults?: number | null;
};

/** Represents a news article or blog post */
export type AviatoSourcingArticle = {
	/** The publication date of the article */
	date?: string | null;
	/** The title of the article */
	title?: string | null;
	/** The author of the article */
	author?: string | null;
	/** The source publication of the article */
	source?: string | null;
	/** The URL link to the article */
	linkUrl?: string | null;
	/** The URL of the article's featured image */
	imageUrl?: string | null;
};

/** This object represents a company. It includes only the most essential information to identify a company. */
export type AviatoSourcingBareCompany = {
	/** The Aviato ID of the company */
	id?: string | null;
	/** The name of the company */
	name?: string | null;
	/** Description of the company */
	description?: string | null;
	/** The country of the company (Full country name) */
	country?: string | null;
	/** The region of the company (state/province) */
	region?: string | null;
	/** The locality of the company (city/town/village) */
	locality?: string | null;
	/** All URLs associated with the company. */
	URLs?: AviatoSourcingURLs | null;
	/** The industries the company is associated with. */
	industryList?: Array<string> | null;
	/** Industry labels reported by LinkedIn, without Aviato taxonomy normalization. */
	linkedinIndustries?: Array<string> | null;
	/** The current number of employees at the company */
	headcount?: number | null;
	/** The computed headcount based on Aviato's algorithms */
	computed_headcount?: number | null;
};

/** A Person Object, with only the most essentail information to identify the person */
export type AviatoSourcingBarePerson = {
	/** The Aviato ID of the person */
	id?: string | null;
	/** The full name of the person */
	fullName?: string | null;
	/** The first name of the person */
	firstName?: string | null;
	/** The last name of the person */
	lastName?: string | null;
	/** The type of entity the person is. This is always `"person"` for people. */
	entityType?: AviatoSourcingEntityType | null;
	/** The location of the person. */
	location?: string | null;
	/** All URLs associated with the person. */
	URLs?: AviatoSourcingURLs | null;
};

/** A Certification issued by a company attributed to a person. */
export type AviatoSourcingCertification = {
	name?: string | null;
	url?: string | null;
	issued?: string | null;
	expires?: string | null;
	companyID?: string | null;
	companyName?: string | null;
};

/** This object represents a company. It includes general information about the company, along with social metrics, web traction metrics, and more. */
export type AviatoSourcingCompany = {
	/** The Aviato ID of the company */
	id?: string | null;
	/** The name of the company */
	name?: string | null;
	/** Description of the company */
	description?: string | null;
	/** The country of the company (Full country name) */
	country?: string | null;
	/** The region of the company (state/province) */
	region?: string | null;
	/** The locality of the company (city/town/village) */
	locality?: string | null;
	/** All URLs associated with the company. */
	URLs?: AviatoSourcingURLs | null;
	/** The industries the company is associated with. */
	industryList?: Array<string> | null;
	/** Industry labels reported by LinkedIn, without Aviato taxonomy normalization. */
	linkedinIndustries?: Array<string> | null;
	/** The current number of employees at the company */
	headcount?: number | null;
	/** The computed headcount based on Aviato's algorithms */
	computed_headcount?: number | null;
	/** The absolute change in the number of Facebook likes the company has over the past week. */
	weeklyFacebookChange?: number | null;
	/** The percentage change in the number of Facebook likes the company has over the past week. This is the change in the number of likes divided by the number of likes at the start of the week. */
	weeklyFacebookPercent?: number | null;
	/** The absolute change in the number of Facebook likes the company has over the past month. */
	monthlyFacebookChange?: number | null;
	/** The percentage change in the number of Facebook likes the company has over the past month. This is the change in the number of likes divided by the number of likes at the start of the month. */
	monthlyFacebookPercent?: number | null;
	/** The absolute change in the number of Facebook likes the company has over the past 3 months. */
	triMonthlyFacebookChange?: number | null;
	/** The percentage change in the number of Facebook likes the company has over the past 3 months. This is the change in the number of likes divided by the number of likes at the start of the 3 months. */
	triMonthlyFacebookPercent?: number | null;
	/** The absolute change in the number of Facebook likes the company has over the past year. */
	yearlyFacebookChange?: number | null;
	/** The percentage change in the number of Facebook likes the company has over the past year. This is the change in the number of likes divided by the number of likes at the start of the year. */
	yearlyFacebookPercent?: number | null;
	/** The absolute change in the number of Twitter followers the company has over the past week. */
	weeklyTwitterChange?: number | null;
	/** The percentage change in the number of Twitter followers the company has over the past week. This is the change in the number of followers divided by the number of followers at the start of the week. */
	weeklyTwitterPercent?: number | null;
	/** The absolute change in the number of Twitter followers the company has over the past month. */
	monthlyTwitterChange?: number | null;
	/** The percentage change in the number of Twitter followers the company has over the past month. This is the change in the number of followers divided by the number of followers at the start of the month. */
	monthlyTwitterPercent?: number | null;
	/** The absolute change in the number of Twitter followers the company has over the past 3 months. */
	triMonthlyTwitterChange?: number | null;
	/** The percentage change in the number of Twitter followers the company has over the past 3 months. This is the change in the number of followers divided by the number of followers at the start of the 3 months. */
	triMonthlyTwitterPercent?: number | null;
	/** The absolute change in the number of Twitter followers the company has over the past year. */
	yearlyTwitterChange?: number | null;
	/** The percentage change in the number of Twitter followers the company has over the past year. This is the change in the number of followers divided by the number of followers at the start of the year. */
	yearlyTwitterPercent?: number | null;
	/** The historical number of Facebook likes the company has had. */
	facebookHistorical?: AviatoSourcingHistoricalMetric | null;
	/** The historical number of Twitter followers the company has had. */
	twitterHistorical?: AviatoSourcingHistoricalMetric | null;
	/** The current number of Facebook likes the company has. */
	facebookLikes?: number | null;
	/** The current number of Twitter followers the company has. */
	twitterFollowers?: number | null;
	/** The current number of LinkedIn followers the company has. */
	linkedinFollowers?: number | null;
	/** The absolute change in the number of web visitors the company has had over the past month. */
	monthlyWebTrafficChange?: number | null;
	/** The percentage change in the number of web visitors the company has had over the past month. This is the change in the number of visitors divided by the number of visitors at the start of the month. */
	monthlyWebTrafficPercent?: number | null;
	/** The absolute change in the number of web visitors the company has had over the past 3 months. */
	triMonthlyWebTrafficChange?: number | null;
	/** The percentage change in the number of web visitors the company has had over the past 3 months. This is the change in the number of visitors divided by the number of visitors at the start of the 3 months. */
	triMonthlyWebTrafficPercent?: number | null;
	/** The absolute change in the number of web visitors the company has had over the past year. */
	yearlyWebTrafficChange?: number | null;
	/** The percentage change in the number of web visitors the company has had over the past year. This is the change in the number of visitors divided by the number of visitors at the start of the year. */
	yearlyWebTrafficPercent?: number | null;
	/** The current number of web visitors the company has. */
	currentWebTraffic?: number | null;
	/** The sources of web traffic the company has. */
	webTrafficSources?: AviatoSourcingWebTrafficSources | null;
	/** The historical number of web visitors the company has had. */
	webTrafficHistorical?: AviatoSourcingHistoricalMetric | null;
	/** The countries of the web visitors the company has had. */
	webViewerCountries?: Array<AviatoSourcingWebTrafficCountry> | null;
	/** The Cage Code of the company. */
	cageCode?: string | null;
	/** The DUNS Number of the company. */
	dunsNumber?: string | null;
	/** The NAICS Code of the company. */
	NAICSCode?: string | null;
	/** The CIK Number of the company. */
	CIKNumber?: string | null;
	/** The Wikidata ID of the company. */
	wikidataID?: string | null;
	/** The Wellfound ID of the company. */
	wellfoundID?: string | null;
	/** The Hugging Face ID of the company */
	huggingFaceID?: string | null;
	/** The Glassdoor ID of the company */
	glassdoorID?: string | null;
	/** The legal entity ID of the company */
	legalEntityID?: string | null;
	/** The legal name of the company */
	legalName?: string | null;
	/** Alternative names for the company */
	alternateNames?: Array<string> | null;
	/** The company's tagline or slogan */
	tagline?: string | null;
	/** The date the company was founded */
	founded?: string | null;
	/** Tags computed by Aviato's algorithms */
	computed_tags?: Array<string> | null;
	/** Known office locations for the company. */
	officeLocations?: Array<AviatoSourcingOfficeLocation> | null;
	/** The company's published employee-count range. */
	employeeCountRange?: AviatoSourcingEmployeeCountRange | null;
	/** The current financing status of the company */
	financingStatus?: string | null;
	/** The ownership status of the company (public, private, etc.) */
	ownershipStatus?: string | null;
	/** The current operational status of the company */
	status?: string | null;
	/** The date the company went public (IPO) */
	ipoDate?: string | null;
	/** The type of the company's latest funding deal */
	latestDealType?: string | null;
	/** The date of the company's latest funding deal */
	latestDealDate?: string | null;
	/** The amount raised in the company's latest funding deal */
	latestDealAmount?: number | null;
	/** The number of investments made by the company */
	investmentCount?: number | null;
	/** The number of investors that have invested in the company */
	investorCount?: number | null;
	/** The number of lead investors for the company */
	leadInvestorCount?: number | null;
	/** The number of investments where the company was a lead investor */
	leadInvestmentCount?: number | null;
	/** The stock exchange where the company is listed */
	stockExchange?: string | null;
	/** The stock symbol of the company */
	stockSymbol?: string | null;
	/** The number of exits (acquisitions/IPOs) for the company */
	exitCount?: number | null;
	/** The total amount of funding (USD) raised by the company */
	totalFunding?: number | null;
	/** The number of funding rounds the company has raised */
	fundingRoundCount?: number | null;
	/** The valuation (USD) of the company's last funding round */
	lastRoundValuation?: number | null;
	/** The number of outstanding shares of the company */
	outstandingShares?: number | null;
	/** The current share price (USD) of the company */
	sharePrice?: number | null;
	/** Historical share price (USD) of the company */
	sharePriceHistorical?: AviatoSourcingHistoricalMetric | null;
	/** Aviato's modelled estimate of the company's annual revenue (USD), as a range plus a confidence score. Derived, not reported — see CompanyRevenue for how to interpret it. */
	revenue?: AviatoSourcingCompanyRevenue | null;
	/** The target markets that the company serves */
	targetMarketList?: Array<string> | null;
	/** The absolute change in headcount over the past month */
	monthlyHeadcountChange?: number | null;
	/** The percentage change in headcount over the past month */
	monthlyHeadcountPercent?: number | null;
	/** The absolute change in headcount over the past 3 months */
	triMonthlyHeadcountChange?: number | null;
	/** The percentage change in headcount over the past 3 months */
	triMonthlyHeadcountPercent?: number | null;
	/** The absolute change in headcount over the past year */
	yearlyHeadcountChange?: number | null;
	/** The percentage change in headcount over the past year */
	yearlyHeadcountPercent?: number | null;
	/** Historical headcount data for the company */
	headcountHistorical?: AviatoSourcingHistoricalMetric | null;
	/** The number of followers the company has on Product Hunt */
	producthuntFollowerCount?: number | null;
	/** The average rating of the company's products on Product Hunt */
	producthuntAvgRating?: number | null;
	/** The total number of votes received on Product Hunt */
	producthuntTotalVotes?: number | null;
	/** List of products created by the company */
	productList?: Array<AviatoSourcingCompanyProduct> | null;
	/** List of screenshot URLs for the company's products */
	screenshotList?: Array<string> | null;
	/** The LinkedIn company ID or page name */
	linkedinID?: string | null;
	/** The numeric ID of the company on LinkedIn */
	linkedinNumID?: string | null;
	/** List of business models employed by the company */
	businessModelList?: Array<string> | null;
	/** The market capitalization of the company */
	marketCap?: number | null;
	/** The number of patents owned by the company */
	patentCount?: number | null;
	/** Equity compensation data for the company's employees */
	equityCompensation?: AviatoSourcingRangeNumberData | null;
	/** Monetary compensation data for the company's employees */
	monetaryCompensation?: AviatoSourcingRangeNumberData | null;
	/** Monetary compensation data broken down by department */
	departmentMonetaryCompensation?: AviatoSourcingDepartmentMonetaryCompensation | null;
	/** List of current job openings at the company */
	jobListingList?: Array<AviatoSourcingJobListing> | null;
	/** Recent news articles related to the company */
	embeddedNews?: Array<AviatoSourcingArticle> | null;
	/** Whether the company has been acquired */
	isAcquired?: boolean | null;
	/** Information about the acqusition of this company */
	acquiredBy?: AviatoSourcingCompanyAcquisition | null;
	/** Whether the company is a government entity */
	isGovernment?: boolean | null;
	/** Whether the company is a non-profit organization */
	isNonProfit?: boolean | null;
	/** List of technologies used by the company */
	techStackList?: Array<AviatoSourcingTechStack> | null;
	/** Whether the company has exited (via IPO or acquisition) */
	isExited?: boolean | null;
	/** Whether the company has shut down operations */
	isShutDown?: boolean | null;
	/** List of job families/departments at the company */
	jobFamilyList?: Array<string> | null;
	/** The pay schedule used by the company (weekly, bi-weekly, monthly, etc.) */
	paySchedule?: string | null;
	/** Types of customers the company serves (B2B, B2C, B2G) */
	customerTypes?: Array<string> | null;
	/** The average star rating of the company on G2 */
	g2AverageStars?: number | null;
	/** The number of reviews the company has on G2 */
	g2ReviewCount?: number | null;
	/** The absolute change in G2 star rating over the past week */
	weeklyG2StarsChange?: number | null;
	/** The percentage change in G2 star rating over the past week */
	weeklyG2StarsPercent?: number | null;
	/** The absolute change in G2 star rating over the past month */
	monthlyG2StarsChange?: number | null;
	/** The percentage change in G2 star rating over the past month */
	monthlyG2StarsPercent?: number | null;
	/** The absolute change in G2 star rating over the past 3 months */
	triMonthlyG2StarsChange?: number | null;
	/** The percentage change in G2 star rating over the past 3 months */
	triMonthlyG2StarsPercent?: number | null;
	/** The absolute change in G2 star rating over the past year */
	yearlyG2StarsChange?: number | null;
	/** The percentage change in G2 star rating over the past year */
	yearlyG2StarsPercent?: number | null;
	/** The absolute change in G2 review count over the past week */
	weeklyG2ReviewCountChange?: number | null;
	/** The percentage change in G2 review count over the past week */
	weeklyG2ReviewCountPercent?: number | null;
	/** The absolute change in G2 review count over the past month */
	monthlyG2ReviewCountChange?: number | null;
	/** The percentage change in G2 review count over the past month */
	monthlyG2ReviewCountPercent?: number | null;
	/** The absolute change in G2 review count over the past 3 months */
	triMonthlyG2ReviewCountChange?: number | null;
	/** The percentage change in G2 review count over the past 3 months */
	triMonthlyG2ReviewCountPercent?: number | null;
	/** The absolute change in G2 review count over the past year */
	yearlyG2ReviewCountChange?: number | null;
	/** The percentage change in G2 review count over the past year */
	yearlyG2ReviewCountPercent?: number | null;
	/** Historical G2 star rating data for the company */
	g2StarsHistorical?: AviatoSourcingHistoricalMetric | null;
	/** Historical G2 review count data for the company */
	g2ReviewCountHistorical?: AviatoSourcingHistoricalMetric | null;
	/** Historical stock price data for the company */
	stockPriceHistorical?: Record<string, AviatoSourcingStockPrice> | null;
	/** Patent data for patents owned by the company */
	ownedPatents?: AviatoSourcingPatentData | null;
	/** Government awards received by the company */
	governmentAwards?: AviatoSourcingGovermentAwardData | null;
	/** All Geoencoded IDs of the locations the company is associated with. These IDs are typically used to quickly and efficiently filter companies by location. Use the Geocoder Search endpoint to turn a location string into a Geocoded ID (https://docs.data.aviato.co/api-reference/geocoder/search) */
	locationIDList?: Array<number> | null;
	/** Detailed location information for the company */
	locationDetails?: AviatoSourcingLocationDetail | null;
};

export type AviatoSourcingCompanyAcquisition = {
	/** The unique identifier of the acquisition */
	id?: number | null;
	/** The date when the acquisition was announced */
	announcedOn?: string | null;
	/** The name of the company doing the acquiring */
	acquirerName?: string | null;
	/** The name of the company being acquired */
	acquireeName?: string | null;
	/** The price paid for the acquisition */
	price?: number | null;
};

/** Company acquisition that includes acquiree company information */
export type AviatoSourcingCompanyAcquisitionWithAcquiree = {
	/** The unique identifier of the acquisition */
	id?: number | null;
	/** The date when the acquisition was announced */
	announcedOn?: string | null;
	/** The name of the company doing the acquiring */
	acquirerName?: string | null;
	/** The name of the company being acquired */
	acquireeName?: string | null;
	/** The price paid for the acquisition */
	price?: number | null;
	/** The company being acquired */
	acquireeCompany?: AviatoSourcingBareCompany | null;
};

/** This object represents a fund raised by an organization. It includes the investors of the fund (which can be other organizations, or people), along with the name, amount raised, and date it was raised. */
export type AviatoSourcingCompanyFund = {
	/** The unique Aviato identifier of the fund */
	id?: number | null;
	/** The name of the fund */
	name?: string | null;
	/** The date when the fund was raised */
	date?: string | null;
	/** The total amount raised by the fund */
	amountRaised?: number | null;
	/** List of companies that invested in this fund */
	companyInvestorList?: Array<AviatoSourcingBareCompany> | null;
	/** List of people who invested in this fund */
	personInvestorList?: Array<AviatoSourcingBarePerson> | null;
};

/** Company investment that includes the invested company information */
export type AviatoSourcingCompanyInvestmentWithCompany = {
	/** The unique Aviato identifier of the investment */
	id?: number | null;
	/** The total amount raised (USD) in this investment */
	totalAmountRaised?: number | null;
	/** The date when the investment was made */
	date?: string | null;
	/** Who created this investment record */
	createdBy?: string | null;
	/** The ID of the person making the investment */
	personID?: string | null;
	/** The ID of the company receiving the investment */
	companyID?: string | null;
	/** The ID of the company making the investment */
	companyInvestorID?: string | null;
	/** The company that received the investment */
	company?: AviatoSourcingBareCompany | null;
};

/** Company investment that includes investor information. */
export type AviatoSourcingCompanyInvestmentWithInvestor = {
	/** The unique Aviato identifier of the investment */
	id?: number | null;
	/** The total amount raised (USD) in this investment */
	totalAmountRaised?: number | null;
	/** The date when the investment was made */
	date?: string | null;
	/** Who created this investment record */
	createdBy?: string | null;
	/** The ID of the person making the investment */
	personID?: string | null;
	/** The ID of the company receiving the investment */
	companyID?: string | null;
	/** The ID of the company making the investment */
	companyInvestorID?: string | null;
	/** The person who made the investment */
	person?: AviatoSourcingBarePerson | null;
	/** The company that made the investment */
	companyInvestor?: AviatoSourcingBareCompany | null;
};

export type AviatoSourcingCompanyLegalData = {
	/** The Cage Code of the company. */
	cageCode?: string | null;
	/** The DUNS Number of the company. */
	dunsNumber?: string | null;
	/** The NAICS Code of the company. */
	NAICSCode?: string | null;
	/** The CIK Number of the company. */
	CIKNumber?: string | null;
	/** The Wikidata ID of the company. */
	wikidataID?: string | null;
	/** The Wellfound ID of the company. */
	wellfoundID?: string | null;
	/** The Hugging Face ID of the company */
	huggingFaceID?: string | null;
	/** The Glassdoor ID of the company */
	glassdoorID?: string | null;
	/** The legal entity ID of the company */
	legalEntityID?: string | null;
	/** The legal name of the company */
	legalName?: string | null;
};

export type AviatoSourcingCompanyProduct = {
	/** The date when the product was created */
	createdAt?: string | null;
	/** The ID of the product's image */
	imageID?: string | null;
	/** The Product Hunt URL for this product */
	producthuntURL?: string | null;
	/** The name of the product */
	productName?: string | null;
	/** The URL of the product */
	productURL?: string | null;
	/** The tagline or description of the product */
	tagline?: string | null;
	/** The number of votes the product received on Product Hunt */
	votes?: number | null;
};

/** Aviato's modelled estimate of a company's annual revenue (USD). This is a derived estimate, not a reported figure — treat `low` and `high` as the range the true value most likely falls in, and use `confidence` to decide how much weight to give it. Absent for companies where there wasn't enough… */
export type AviatoSourcingCompanyRevenue = {
	/** Lower bound of the estimated annual revenue range, in USD */
	low?: number | null;
	/** Median estimated annual revenue, in USD. This is the single best point estimate. */
	mid?: number | null;
	/** Upper bound of the estimated annual revenue range, in USD */
	high?: number | null;
	/** The revenue band the estimate falls into, useful for filtering and grouping */
	bucket?: AviatoSourcingCompanyRevenueBucket | null;
	/** Confidence in the estimate */
	confidence?: AviatoSourcingCompanyRevenueConfidence | null;
	/** Unix timestamp (milliseconds) of when the estimate was last computed */
	computedAt?: number | null;
};

/** Coarse revenue band that the estimate falls into. */
export type AviatoSourcingCompanyRevenueBucket = string;

/** How much signal backed the estimate. `high` means the model had strong direct evidence (e.g. filings or disclosed figures), `low` means the estimate is driven mostly by comparables. */
export type AviatoSourcingCompanyRevenueConfidence = string;

export type AviatoSourcingCompanySocialMetrics = {
	/** The absolute change in the number of Facebook likes the company has over the past week. */
	weeklyFacebookChange?: number | null;
	/** The percentage change in the number of Facebook likes the company has over the past week. This is the change in the number of likes divided by the number of likes at the start of the week. */
	weeklyFacebookPercent?: number | null;
	/** The absolute change in the number of Facebook likes the company has over the past month. */
	monthlyFacebookChange?: number | null;
	/** The percentage change in the number of Facebook likes the company has over the past month. This is the change in the number of likes divided by the number of likes at the start of the month. */
	monthlyFacebookPercent?: number | null;
	/** The absolute change in the number of Facebook likes the company has over the past 3 months. */
	triMonthlyFacebookChange?: number | null;
	/** The percentage change in the number of Facebook likes the company has over the past 3 months. This is the change in the number of likes divided by the number of likes at the start of the 3 months. */
	triMonthlyFacebookPercent?: number | null;
	/** The absolute change in the number of Facebook likes the company has over the past year. */
	yearlyFacebookChange?: number | null;
	/** The percentage change in the number of Facebook likes the company has over the past year. This is the change in the number of likes divided by the number of likes at the start of the year. */
	yearlyFacebookPercent?: number | null;
	/** The absolute change in the number of Twitter followers the company has over the past week. */
	weeklyTwitterChange?: number | null;
	/** The percentage change in the number of Twitter followers the company has over the past week. This is the change in the number of followers divided by the number of followers at the start of the week. */
	weeklyTwitterPercent?: number | null;
	/** The absolute change in the number of Twitter followers the company has over the past month. */
	monthlyTwitterChange?: number | null;
	/** The percentage change in the number of Twitter followers the company has over the past month. This is the change in the number of followers divided by the number of followers at the start of the month. */
	monthlyTwitterPercent?: number | null;
	/** The absolute change in the number of Twitter followers the company has over the past 3 months. */
	triMonthlyTwitterChange?: number | null;
	/** The percentage change in the number of Twitter followers the company has over the past 3 months. This is the change in the number of followers divided by the number of followers at the start of the 3 months. */
	triMonthlyTwitterPercent?: number | null;
	/** The absolute change in the number of Twitter followers the company has over the past year. */
	yearlyTwitterChange?: number | null;
	/** The percentage change in the number of Twitter followers the company has over the past year. This is the change in the number of followers divided by the number of followers at the start of the year. */
	yearlyTwitterPercent?: number | null;
	/** The historical number of Facebook likes the company has had. */
	facebookHistorical?: AviatoSourcingHistoricalMetric | null;
	/** The historical number of Twitter followers the company has had. */
	twitterHistorical?: AviatoSourcingHistoricalMetric | null;
	/** The current number of Facebook likes the company has. */
	facebookLikes?: number | null;
	/** The current number of Twitter followers the company has. */
	twitterFollowers?: number | null;
	/** The current number of LinkedIn followers the company has. */
	linkedinFollowers?: number | null;
};

export type AviatoSourcingCompanyWebMetrics = {
	/** The absolute change in the number of web visitors the company has had over the past month. */
	monthlyWebTrafficChange?: number | null;
	/** The percentage change in the number of web visitors the company has had over the past month. This is the change in the number of visitors divided by the number of visitors at the start of the month. */
	monthlyWebTrafficPercent?: number | null;
	/** The absolute change in the number of web visitors the company has had over the past 3 months. */
	triMonthlyWebTrafficChange?: number | null;
	/** The percentage change in the number of web visitors the company has had over the past 3 months. This is the change in the number of visitors divided by the number of visitors at the start of the 3 months. */
	triMonthlyWebTrafficPercent?: number | null;
	/** The absolute change in the number of web visitors the company has had over the past year. */
	yearlyWebTrafficChange?: number | null;
	/** The percentage change in the number of web visitors the company has had over the past year. This is the change in the number of visitors divided by the number of visitors at the start of the year. */
	yearlyWebTrafficPercent?: number | null;
	/** The current number of web visitors the company has. */
	currentWebTraffic?: number | null;
	/** The sources of web traffic the company has. */
	webTrafficSources?: AviatoSourcingWebTrafficSources | null;
	/** The historical number of web visitors the company has had. */
	webTrafficHistorical?: AviatoSourcingHistoricalMetric | null;
	/** The countries of the web visitors the company has had. */
	webViewerCountries?: Array<AviatoSourcingWebTrafficCountry> | null;
};

/** Basic information about the company of a current work experience */
export type AviatoSourcingCurrentExperienceCompany = {
	/** The Aviato ID of the company */
	id?: string | null;
	/** The name of the company */
	name?: string | null;
	/** All URLs associated with the company. */
	URLs?: AviatoSourcingURLs | null;
	/** The current number of employees at the company */
	headcount?: number | null;
};

/** A summary of a person's current work experience */
export type AviatoSourcingCurrentExperienceSummary = {
	/** The title of the most recent position held in this experience */
	title?: string | null;
	/** When the experience started */
	startDate?: string | null;
	/** When the experience ended. Undefined for current experiences. */
	endDate?: string | null;
	/** Basic information about the company. Only `name` is set when the company is not in our database. */
	company?: AviatoSourcingCurrentExperienceCompany | null;
};

/** How precisely a date is known. Dates are stored as full timestamps; when only the year (or year and month) is known, the remaining parts are set to their first value (e.g. January 1st). */
export type AviatoSourcingDatePrecision = string;

/** Maps department names to their monetary compensation (USD) data */
export type AviatoSourcingDepartmentMonetaryCompensation = Record<
	string,
	AviatoSourcingRangeNumberData
>;

/** This object represents an education that was obtained by a person at a school */
export type AviatoSourcingEducation = {
	/** The unique identifier of the education record */
	id?: string | null;
	/** The end date of the education period, will be null if ongoing. */
	endDate?: string | null;
	/** The start date of the education period */
	startDate?: string | null;
	/** The precision of startDate (education period). YEAR means only the year is known, MONTH means the year and month are known, DAY means the full date is known. */
	startDatePrecision?: AviatoSourcingDatePrecision | null;
	/** The precision of endDate (education period). YEAR means only the year is known, MONTH means the year and month are known, DAY means the full date is known. */
	endDatePrecision?: AviatoSourcingDatePrecision | null;
	/** The LinkedIn ID associated with this education */
	linkedinID?: string | null;
	/** The numeric LinkedIn ID of the school associated with this education (only present for LinkedIn-sourced education entries) */
	linkedinNumID?: number | null;
	/** The name or title of the education/degree */
	name?: string | null;
	/** The subject or field of study */
	subject?: string | null;
	/** The name of the degree obtained, as reported by the person (e.g. "Bachelor of Science") */
	degreeName?: string | null;
	/** The school where the education was obtained */
	school?: AviatoSourcingSchool | null;
	/** The grade associated with this education */
	grade?: string | null;
	/** Extra-curricular activities / societies associated with this education */
	activities?: string | null;
	/** The ID of the person who obtained this education */
	personID?: string | null;
};

export type AviatoSourcingEmailType = string;

/** The published employee-count range for a company. */
export type AviatoSourcingEmployeeCountRange = {
	start?: number | null;
	end?: number | null;
};

/** The employment type of a position as reported on LinkedIn, normalized to a fixed vocabulary. OTHER covers legacy or unrecognized labels. */
export type AviatoSourcingEmploymentType = string;

export type AviatoSourcingEntityType = string;

/** Extended version of Company object that includes relational data such as funding rounds, investments, acquisitions, founders, and funds. */
export type AviatoSourcingFullCompany = {
	/** The Aviato ID of the company */
	id?: string | null;
	/** The name of the company */
	name?: string | null;
	/** Description of the company */
	description?: string | null;
	/** The country of the company (Full country name) */
	country?: string | null;
	/** The region of the company (state/province) */
	region?: string | null;
	/** The locality of the company (city/town/village) */
	locality?: string | null;
	/** All URLs associated with the company. */
	URLs?: AviatoSourcingURLs | null;
	/** The industries the company is associated with. */
	industryList?: Array<string> | null;
	/** Industry labels reported by LinkedIn, without Aviato taxonomy normalization. */
	linkedinIndustries?: Array<string> | null;
	/** The current number of employees at the company */
	headcount?: number | null;
	/** The computed headcount based on Aviato's algorithms */
	computed_headcount?: number | null;
	/** The absolute change in the number of Facebook likes the company has over the past week. */
	weeklyFacebookChange?: number | null;
	/** The percentage change in the number of Facebook likes the company has over the past week. This is the change in the number of likes divided by the number of likes at the start of the week. */
	weeklyFacebookPercent?: number | null;
	/** The absolute change in the number of Facebook likes the company has over the past month. */
	monthlyFacebookChange?: number | null;
	/** The percentage change in the number of Facebook likes the company has over the past month. This is the change in the number of likes divided by the number of likes at the start of the month. */
	monthlyFacebookPercent?: number | null;
	/** The absolute change in the number of Facebook likes the company has over the past 3 months. */
	triMonthlyFacebookChange?: number | null;
	/** The percentage change in the number of Facebook likes the company has over the past 3 months. This is the change in the number of likes divided by the number of likes at the start of the 3 months. */
	triMonthlyFacebookPercent?: number | null;
	/** The absolute change in the number of Facebook likes the company has over the past year. */
	yearlyFacebookChange?: number | null;
	/** The percentage change in the number of Facebook likes the company has over the past year. This is the change in the number of likes divided by the number of likes at the start of the year. */
	yearlyFacebookPercent?: number | null;
	/** The absolute change in the number of Twitter followers the company has over the past week. */
	weeklyTwitterChange?: number | null;
	/** The percentage change in the number of Twitter followers the company has over the past week. This is the change in the number of followers divided by the number of followers at the start of the week. */
	weeklyTwitterPercent?: number | null;
	/** The absolute change in the number of Twitter followers the company has over the past month. */
	monthlyTwitterChange?: number | null;
	/** The percentage change in the number of Twitter followers the company has over the past month. This is the change in the number of followers divided by the number of followers at the start of the month. */
	monthlyTwitterPercent?: number | null;
	/** The absolute change in the number of Twitter followers the company has over the past 3 months. */
	triMonthlyTwitterChange?: number | null;
	/** The percentage change in the number of Twitter followers the company has over the past 3 months. This is the change in the number of followers divided by the number of followers at the start of the 3 months. */
	triMonthlyTwitterPercent?: number | null;
	/** The absolute change in the number of Twitter followers the company has over the past year. */
	yearlyTwitterChange?: number | null;
	/** The percentage change in the number of Twitter followers the company has over the past year. This is the change in the number of followers divided by the number of followers at the start of the year. */
	yearlyTwitterPercent?: number | null;
	/** The historical number of Facebook likes the company has had. */
	facebookHistorical?: AviatoSourcingHistoricalMetric | null;
	/** The historical number of Twitter followers the company has had. */
	twitterHistorical?: AviatoSourcingHistoricalMetric | null;
	/** The current number of Facebook likes the company has. */
	facebookLikes?: number | null;
	/** The current number of Twitter followers the company has. */
	twitterFollowers?: number | null;
	/** The current number of LinkedIn followers the company has. */
	linkedinFollowers?: number | null;
	/** The absolute change in the number of web visitors the company has had over the past month. */
	monthlyWebTrafficChange?: number | null;
	/** The percentage change in the number of web visitors the company has had over the past month. This is the change in the number of visitors divided by the number of visitors at the start of the month. */
	monthlyWebTrafficPercent?: number | null;
	/** The absolute change in the number of web visitors the company has had over the past 3 months. */
	triMonthlyWebTrafficChange?: number | null;
	/** The percentage change in the number of web visitors the company has had over the past 3 months. This is the change in the number of visitors divided by the number of visitors at the start of the 3 months. */
	triMonthlyWebTrafficPercent?: number | null;
	/** The absolute change in the number of web visitors the company has had over the past year. */
	yearlyWebTrafficChange?: number | null;
	/** The percentage change in the number of web visitors the company has had over the past year. This is the change in the number of visitors divided by the number of visitors at the start of the year. */
	yearlyWebTrafficPercent?: number | null;
	/** The current number of web visitors the company has. */
	currentWebTraffic?: number | null;
	/** The sources of web traffic the company has. */
	webTrafficSources?: AviatoSourcingWebTrafficSources | null;
	/** The historical number of web visitors the company has had. */
	webTrafficHistorical?: AviatoSourcingHistoricalMetric | null;
	/** The countries of the web visitors the company has had. */
	webViewerCountries?: Array<AviatoSourcingWebTrafficCountry> | null;
	/** The Cage Code of the company. */
	cageCode?: string | null;
	/** The DUNS Number of the company. */
	dunsNumber?: string | null;
	/** The NAICS Code of the company. */
	NAICSCode?: string | null;
	/** The CIK Number of the company. */
	CIKNumber?: string | null;
	/** The Wikidata ID of the company. */
	wikidataID?: string | null;
	/** The Wellfound ID of the company. */
	wellfoundID?: string | null;
	/** The Hugging Face ID of the company */
	huggingFaceID?: string | null;
	/** The Glassdoor ID of the company */
	glassdoorID?: string | null;
	/** The legal entity ID of the company */
	legalEntityID?: string | null;
	/** The legal name of the company */
	legalName?: string | null;
	/** Alternative names for the company */
	alternateNames?: Array<string> | null;
	/** The company's tagline or slogan */
	tagline?: string | null;
	/** The date the company was founded */
	founded?: string | null;
	/** Tags computed by Aviato's algorithms */
	computed_tags?: Array<string> | null;
	/** Known office locations for the company. */
	officeLocations?: Array<AviatoSourcingOfficeLocation> | null;
	/** The company's published employee-count range. */
	employeeCountRange?: AviatoSourcingEmployeeCountRange | null;
	/** The current financing status of the company */
	financingStatus?: string | null;
	/** The ownership status of the company (public, private, etc.) */
	ownershipStatus?: string | null;
	/** The current operational status of the company */
	status?: string | null;
	/** The date the company went public (IPO) */
	ipoDate?: string | null;
	/** The type of the company's latest funding deal */
	latestDealType?: string | null;
	/** The date of the company's latest funding deal */
	latestDealDate?: string | null;
	/** The amount raised in the company's latest funding deal */
	latestDealAmount?: number | null;
	/** The number of investments made by the company */
	investmentCount?: number | null;
	/** The number of investors that have invested in the company */
	investorCount?: number | null;
	/** The number of lead investors for the company */
	leadInvestorCount?: number | null;
	/** The number of investments where the company was a lead investor */
	leadInvestmentCount?: number | null;
	/** The stock exchange where the company is listed */
	stockExchange?: string | null;
	/** The stock symbol of the company */
	stockSymbol?: string | null;
	/** The number of exits (acquisitions/IPOs) for the company */
	exitCount?: number | null;
	/** The total amount of funding (USD) raised by the company */
	totalFunding?: number | null;
	/** The number of funding rounds the company has raised */
	fundingRoundCount?: number | null;
	/** The valuation (USD) of the company's last funding round */
	lastRoundValuation?: number | null;
	/** The number of outstanding shares of the company */
	outstandingShares?: number | null;
	/** The current share price (USD) of the company */
	sharePrice?: number | null;
	/** Historical share price (USD) of the company */
	sharePriceHistorical?: AviatoSourcingHistoricalMetric | null;
	/** Aviato's modelled estimate of the company's annual revenue (USD), as a range plus a confidence score. Derived, not reported — see CompanyRevenue for how to interpret it. */
	revenue?: AviatoSourcingCompanyRevenue | null;
	/** The target markets that the company serves */
	targetMarketList?: Array<string> | null;
	/** The absolute change in headcount over the past month */
	monthlyHeadcountChange?: number | null;
	/** The percentage change in headcount over the past month */
	monthlyHeadcountPercent?: number | null;
	/** The absolute change in headcount over the past 3 months */
	triMonthlyHeadcountChange?: number | null;
	/** The percentage change in headcount over the past 3 months */
	triMonthlyHeadcountPercent?: number | null;
	/** The absolute change in headcount over the past year */
	yearlyHeadcountChange?: number | null;
	/** The percentage change in headcount over the past year */
	yearlyHeadcountPercent?: number | null;
	/** Historical headcount data for the company */
	headcountHistorical?: AviatoSourcingHistoricalMetric | null;
	/** The number of followers the company has on Product Hunt */
	producthuntFollowerCount?: number | null;
	/** The average rating of the company's products on Product Hunt */
	producthuntAvgRating?: number | null;
	/** The total number of votes received on Product Hunt */
	producthuntTotalVotes?: number | null;
	/** List of products created by the company */
	productList?: Array<AviatoSourcingCompanyProduct> | null;
	/** List of screenshot URLs for the company's products */
	screenshotList?: Array<string> | null;
	/** The LinkedIn company ID or page name */
	linkedinID?: string | null;
	/** The numeric ID of the company on LinkedIn */
	linkedinNumID?: string | null;
	/** List of business models employed by the company */
	businessModelList?: Array<string> | null;
	/** The market capitalization of the company */
	marketCap?: number | null;
	/** The number of patents owned by the company */
	patentCount?: number | null;
	/** Equity compensation data for the company's employees */
	equityCompensation?: AviatoSourcingRangeNumberData | null;
	/** Monetary compensation data for the company's employees */
	monetaryCompensation?: AviatoSourcingRangeNumberData | null;
	/** Monetary compensation data broken down by department */
	departmentMonetaryCompensation?: AviatoSourcingDepartmentMonetaryCompensation | null;
	/** List of current job openings at the company */
	jobListingList?: Array<AviatoSourcingJobListing> | null;
	/** Recent news articles related to the company */
	embeddedNews?: Array<AviatoSourcingArticle> | null;
	/** Whether the company has been acquired */
	isAcquired?: boolean | null;
	/** Information about the acqusition of this company */
	acquiredBy?: AviatoSourcingCompanyAcquisition | null;
	/** Whether the company is a government entity */
	isGovernment?: boolean | null;
	/** Whether the company is a non-profit organization */
	isNonProfit?: boolean | null;
	/** List of technologies used by the company */
	techStackList?: Array<AviatoSourcingTechStack> | null;
	/** Whether the company has exited (via IPO or acquisition) */
	isExited?: boolean | null;
	/** Whether the company has shut down operations */
	isShutDown?: boolean | null;
	/** List of job families/departments at the company */
	jobFamilyList?: Array<string> | null;
	/** The pay schedule used by the company (weekly, bi-weekly, monthly, etc.) */
	paySchedule?: string | null;
	/** Types of customers the company serves (B2B, B2C, B2G) */
	customerTypes?: Array<string> | null;
	/** The average star rating of the company on G2 */
	g2AverageStars?: number | null;
	/** The number of reviews the company has on G2 */
	g2ReviewCount?: number | null;
	/** The absolute change in G2 star rating over the past week */
	weeklyG2StarsChange?: number | null;
	/** The percentage change in G2 star rating over the past week */
	weeklyG2StarsPercent?: number | null;
	/** The absolute change in G2 star rating over the past month */
	monthlyG2StarsChange?: number | null;
	/** The percentage change in G2 star rating over the past month */
	monthlyG2StarsPercent?: number | null;
	/** The absolute change in G2 star rating over the past 3 months */
	triMonthlyG2StarsChange?: number | null;
	/** The percentage change in G2 star rating over the past 3 months */
	triMonthlyG2StarsPercent?: number | null;
	/** The absolute change in G2 star rating over the past year */
	yearlyG2StarsChange?: number | null;
	/** The percentage change in G2 star rating over the past year */
	yearlyG2StarsPercent?: number | null;
	/** The absolute change in G2 review count over the past week */
	weeklyG2ReviewCountChange?: number | null;
	/** The percentage change in G2 review count over the past week */
	weeklyG2ReviewCountPercent?: number | null;
	/** The absolute change in G2 review count over the past month */
	monthlyG2ReviewCountChange?: number | null;
	/** The percentage change in G2 review count over the past month */
	monthlyG2ReviewCountPercent?: number | null;
	/** The absolute change in G2 review count over the past 3 months */
	triMonthlyG2ReviewCountChange?: number | null;
	/** The percentage change in G2 review count over the past 3 months */
	triMonthlyG2ReviewCountPercent?: number | null;
	/** The absolute change in G2 review count over the past year */
	yearlyG2ReviewCountChange?: number | null;
	/** The percentage change in G2 review count over the past year */
	yearlyG2ReviewCountPercent?: number | null;
	/** Historical G2 star rating data for the company */
	g2StarsHistorical?: AviatoSourcingHistoricalMetric | null;
	/** Historical G2 review count data for the company */
	g2ReviewCountHistorical?: AviatoSourcingHistoricalMetric | null;
	/** Historical stock price data for the company */
	stockPriceHistorical?: Record<string, AviatoSourcingStockPrice> | null;
	/** Patent data for patents owned by the company */
	ownedPatents?: AviatoSourcingPatentData | null;
	/** Government awards received by the company */
	governmentAwards?: AviatoSourcingGovermentAwardData | null;
	/** All Geoencoded IDs of the locations the company is associated with. These IDs are typically used to quickly and efficiently filter companies by location. Use the Geocoder Search endpoint to turn a location string into a Geocoded ID (https://docs.data.aviato.co/api-reference/geocoder/search) */
	locationIDList?: Array<number> | null;
	/** Detailed location information for the company */
	locationDetails?: AviatoSourcingLocationDetail | null;
	/** List of funding rounds raised by this company */
	fundingRoundList?: Array<AviatoSourcingFundingRound> | null;
	/** List of investments received by this company */
	investmentList?: Array<AviatoSourcingCompanyInvestmentWithInvestor> | null;
	/** List of investments made by this company */
	outboundInvestmentList?: Array<AviatoSourcingCompanyInvestmentWithCompany> | null;
	/** List of acquisitions made by this company */
	acquisitionList?: Array<AviatoSourcingCompanyAcquisitionWithAcquiree> | null;
	/** List of founders of this company */
	founderList?: Array<AviatoSourcingBarePerson> | null;
	/** List of funds raised by this company */
	fundList?: Array<AviatoSourcingCompanyFund> | null;
	/** List of fund investments made by this company */
	fundInvestmentList?: Array<AviatoSourcingCompanyFund> | null;
};

/** Extended Version of Person object, includes some relational fields, if you request for them to be included in the results. */
export type AviatoSourcingFullPerson = {
	/** The Aviato ID of the person */
	id?: string | null;
	/** The full name of the person */
	fullName?: string | null;
	/** The first name of the person */
	firstName?: string | null;
	/** The last name of the person */
	lastName?: string | null;
	/** The type of entity the person is. This is always `"person"` for people. */
	entityType?: AviatoSourcingEntityType | null;
	/** The location of the person. */
	location?: string | null;
	/** All URLs associated with the person. */
	URLs?: AviatoSourcingURLs | null;
	/** Short description about the person */
	about?: string | null;
	/** Headline of the person. */
	headline?: string | null;
	/** Skills that the person has listed. */
	skills?: Array<string> | null;
	/** Ceritifcations that the person has listed. */
	certifications?: Array<AviatoSourcingCertification> | null;
	/** The gender of the person */
	gender?: string | null;
	/** The ID of the person on LinkedIn, this is the bit that appears after /in/ in the profile URL. Also known as the "slug", or "username" */
	linkedinID?: string | null;
	/** The numeric ID of the person on LinkedIn */
	linkedinNumID?: string | null;
	/** The LinkedIn entity ID of the person. */
	linkedinEntityID?: string | null;
	/** The round stages the person has invested in */
	investedRoundList?: Array<string> | null;
	/** The industries that the person has invested in */
	investedIndustries?: Array<string> | null;
	/** The categories that the person has invested in */
	investorCategoryList?: Array<string> | null;
	/** The ID of the current firm the person is an investor at */
	investorCurrentFirmID?: string | null;
	/** The disinterests of the person */
	investorDisinterests?: string | null;
	/** The position of the person at their current firm */
	investorFirmPosition?: string | null;
	/** The interests of the person */
	investorInterests?: string | null;
	/** The maximum investment the person is willing to make */
	investorMaxInvestment?: number | null;
	/** The minimum investment the person is willing to make */
	investorMinInvestment?: number | null;
	/** The number of rounds the person has participated in */
	investorParticipatedRoundsCount?: number | null;
	/** The ID of the previous firm the person was an investor at */
	investorPreviousFirmID?: string | null;
	/** The position of the person at their previous firm */
	investorPreviousFirmPosition?: string | null;
	/** The target investment the person is looking for */
	investorTargetInvestment?: number | null;
	/** The title of the person */
	investorTitle?: string | null;
	/** The type of investor the person is */
	investorType?: string | null;
	/** Highlights of the person, computed internally by Aviato */
	computed_highlightList?: Array<string> | null;
	/** The date this person's data was last updated. */
	lastUpdated?: string | null;
	/** All Geoencoded IDs of the locations the person is associated with. These IDs are typically used to quickly and efficiently filter people by location. Use the Geocoder Search endpoint to turn a location string into a Geocoded ID (https://docs.data.aviato.co/api-reference/geocoder/search) */
	locationIDList?: Array<number> | null;
	/** The number of connections the person has on LinkedIn */
	linkedinConnections?: number | null;
	/** The number of followers the person has on LinkedIn */
	linkedinFollowers?: number | null;
	/** List of work experiences with company information */
	experienceList?: Array<AviatoSourcingWorkExperienceWithCompany> | null;
	/** List of educational experiences */
	educationList?: Array<AviatoSourcingEducation> | null;
	/** Detailed location information for the person */
	locationDetails?: AviatoSourcingLocationDetail | null;
	/** List of languages the person speaks */
	languageList?: Array<AviatoSourcingLanguage> | null;
	/** Whether at least one email address is available for this person */
	emailAvailable?: boolean | null;
	/** Whether at least one personal email address is available for this person */
	personalEmailAvailable?: boolean | null;
	/** Whether at least one work email address is available for this person */
	workEmailAvailable?: boolean | null;
	/** List of company investments made by this person */
	companyInvestmentList?: Array<AviatoSourcingCompanyInvestmentWithCompany> | null;
	/** List of fund investments made by this person */
	fundInvestmentList?: Array<AviatoSourcingCompanyFund> | null;
	/** List of companies founded by this person */
	foundedCompanyList?: Array<AviatoSourcingBareCompany> | null;
};

/** This object represents a funding round. It includes investors and lead investors of the round (which can be people or organizations), and the stage (Seed, Series A, etc.), */
export type AviatoSourcingFundingRound = {
	/** The unique Aviato identifier of the funding round */
	id?: number | null;
	/** The date when the funding round was announced */
	announcedOn?: string | null;
	/** The amount of money raised (USD) in this round */
	moneyRaised?: number | null;
	/** The name of the funding round */
	name?: string | null;
	/** The stage of the funding round (Seed, Series A, etc.) */
	stage?: string | null;
	/** The valuation (USD) at this funding round */
	valuation?: AviatoJsonValue | null;
	/** List of lead individual investors in this round */
	leadPersonInvestorList?: Array<AviatoSourcingBarePerson> | null;
	/** List of individual investors in this round */
	personInvestorList?: Array<AviatoSourcingBarePerson> | null;
	/** List of lead company investors in this round */
	leadCompanyInvestorList?: Array<AviatoSourcingBareCompany> | null;
	/** List of company investors in this round */
	companyInvestorList?: Array<AviatoSourcingBareCompany> | null;
	/** The ID of the company that raised this funding round */
	companyID?: string | null;
};

export type AviatoSourcingGovermentAwardData = {
	/** The unique identifier of the government award */
	awardId?: string | null;
	/** The type of government award */
	awardType?: string | null;
	/** The monetary amount (USD) of the award */
	awardAmount?: number | null;
	/** The start date of the award period */
	startDate?: string | null;
	/** The end date of the award period */
	endDate?: string | null;
	/** The date when action was taken on the award */
	actionDate?: string | null;
	/** The date when the award was signed */
	dateSigned?: string | null;
	/** The top-tier government agency awarding this */
	awardingTopTierAgency?: string | null;
	/** The sub-tier government agency awarding this */
	awardingSubTierAgency?: string | null;
	/** Description of the product or service being awarded for */
	productOrServiceDescription?: string | null;
	/** The CFDA program associated with this award */
	cfdaProgram?: string | null;
};

/** This object represents a historical metric. It is a map of Unix timestamps (in milliseconds) to the value of the metric at that time. */
export type AviatoSourcingHistoricalMetric = Record<string, number>;

export type AviatoSourcingJobListing = {
	/** The category of the job listing */
	category?: string | null;
	/** The sub-category of the job listing */
	subCategory?: string | null;
	/** The title of the job position */
	title?: string | null;
	/** Whether the job is full-time */
	isFullTime?: boolean | null;
	/** Whether the job allows remote work */
	isRemote?: boolean | null;
	/** List of locations where the job can be performed */
	locations?: Array<string> | null;
	/** The job description in markdown format */
	mdDescription?: string | null;
	/** The URL slug for the job listing */
	slug?: string | null;
	/** The URL of the job listing */
	url?: string | null;
};

export type AviatoSourcingLanguage = {
	/** The name of the language */
	languageName?: string | null;
	/** The proficiency of the person in the language */
	proficiency?: AviatoSourcingLanguageProficiency | null;
};

/** The proficiency level of a person in a language */
export type AviatoSourcingLanguageProficiency = string;

/** This object represents the detailed location data of the entity. The below placetypes are the only placetypes that we support in the Who's On First gazetter. The returned IDs are valid Who's On First location ids. See [this page](https://github.com/whosonfirst/whosonfirst-placetypes) for a… */
export type AviatoSourcingLocationDetail = {
	continent?: AviatoSourcingLocationPlace | null;
	country?: AviatoSourcingLocationPlace | null;
	county?: AviatoSourcingLocationPlace | null;
	localadmin?: AviatoSourcingLocationPlace | null;
	locality?: AviatoSourcingLocationPlace | null;
	borough?: AviatoSourcingLocationPlace | null;
	macroregion?: AviatoSourcingLocationPlace | null;
	region?: AviatoSourcingLocationPlace | null;
	macrohood?: AviatoSourcingLocationPlace | null;
	neighbourhood?: AviatoSourcingLocationPlace | null;
};

/** Geographic geometry data for a location */
export type AviatoSourcingLocationGeometry = {
	/** The area of the location in square degrees */
	area_square_degrees?: number | null;
	/** The bounding box coordinates of the location */
	bbox?: string | null;
	/** The latitude coordinate */
	lat?: number | null;
	/** The longitude coordinate */
	lon?: number | null;
};

/** Represents a geographic place with its location details */
export type AviatoSourcingLocationPlace = {
	/** The Geocoded location ID */
	id?: number | null;
	/** The name of the place */
	name?: string | null;
	/** The type of place (locality, region, country, etc.) */
	placeType?: string | null;
	/** The geometric data for this place */
	geometry?: AviatoSourcingLocationGeometry | null;
};

/** An office location associated with a company. */
export type AviatoSourcingOfficeLocation = {
	localizedName?: string | null;
	latitude?: number | null;
	longitude?: number | null;
	address?: AviatoSourcingOfficeLocationAddress | null;
	description?: string | null;
	headquarter?: boolean | null;
};

/** A structured postal address for a company office. */
export type AviatoSourcingOfficeLocationAddress = {
	city?: string | null;
	country?: string | null;
	geographicArea?: string | null;
	line1?: string | null;
	line2?: string | null;
	postalCode?: string | null;
};

export type AviatoSourcingPatentData = {
	/** The unique document ID of the patent */
	documentId?: string | null;
	/** The URL to view the patent document */
	documentUrl?: string | null;
	/** The title of the patented invention */
	inventionTitle?: string | null;
	/** The latest filing date for the patent */
	latestFilingDate?: string | null;
	/** The date when the patent was published */
	datePublished?: string | null;
};

/** This object represents an email address of a person. */
export type AviatoSourcingPersonEmail = {
	/** The email address of the person. */
	email?: string | null;
	/** The type of email address (work, personal, student) */
	type?: string | null;
	/** The Aviato ID of the company this email is associated with. (Only present for work emails) */
	companyID?: string | null;
};

/** This object represents a phone number of a person. */
export type AviatoSourcingPersonPhone = {
	/** The phone number of the person. */
	phoneNumber?: string | null;
	/** Confidence score from 0 to 1, based on how recently the phone number was sourced. Higher is more recent. */
	score?: number | null;
};

/** A person returned by person search, with a summary of their current work experience */
export type AviatoSourcingPersonSearchResult = {
	/** The Aviato ID of the person */
	id?: string | null;
	/** The full name of the person */
	fullName?: string | null;
	/** The first name of the person */
	firstName?: string | null;
	/** The last name of the person */
	lastName?: string | null;
	/** The type of entity the person is. This is always `"person"` for people. */
	entityType?: AviatoSourcingEntityType | null;
	/** The location of the person. */
	location?: string | null;
	/** All URLs associated with the person. */
	URLs?: AviatoSourcingURLs | null;
	/** The person's most recently started work experience that has no end date. Omitted when the person has no current experience. */
	currentExperienceSummary?: AviatoSourcingCurrentExperienceSummary | null;
};

export type AviatoSourcingRangeNumberData = {
	/** Maximum value in the range */
	max?: number | null;
	/** Mean (average) value in the range */
	mean?: number | null;
	/** Minimum value in the range */
	min?: number | null;
	/** 10th percentile value */
	p10?: number | null;
	/** 25th percentile value */
	p25?: number | null;
	/** 50th percentile (median) value */
	p50?: number | null;
	/** 75th percentile value */
	p75?: number | null;
	/** 90th percentile value */
	p90?: number | null;
};

/** This object represents a school. */
export type AviatoSourcingSchool = {
	/** The unique Aviato identifier of the school */
	id?: string | null;
	/** The LinkedIn ID of the school */
	linkedinID?: string | null;
	/** The numeric ID of the school on LinkedIn */
	linkedinNumID?: number | null;
	/** The full name of the school */
	fullName?: string | null;
	/** The location of the school */
	location?: string | null;
	/** The type of entity (always 'school' for schools) */
	entityType?: AviatoSourcingEntityType | null;
};

export type AviatoSourcingStockPrice = {
	/** The highest stock price (USD) for the period */
	high?: number | null;
	/** The trading volume (USD) for the period */
	volume?: number | null;
	/** The opening stock price (USD) for the period */
	open?: number | null;
	/** The lowest stock price (USD) for the period */
	low?: number | null;
	/** The closing stock price (USD) for the period */
	close?: number | null;
	/** The adjusted closing stock price (USD) for the period */
	adjclose?: number | null;
};

export type AviatoSourcingTechStack = {
	/** The name of the technology product */
	productName?: string | null;
	/** Categories that the technology product belongs to */
	productCategories?: Array<string> | null;
};

/** This object represents different urls that can be associated with any type of entity. (Does not include http prefix) */
export type AviatoSourcingURLs = {
	golden?: string | null;
	contact?: string | null;
	twitter?: string | null;
	website?: string | null;
	facebook?: string | null;
	github?: string | null;
	linkedin?: string | null;
	pitchbook?: string | null;
	angelList?: string | null;
	signalNFX?: string | null;
	crunchbase?: string | null;
};

/** Vesting object represents vesting information of a person. It includes the vesting schedule, shares vested, cliffs, etc. */
export type AviatoSourcingVesting = {
	/** The unique identifier of the vesting record */
	id?: string | null;
	/** The date when the equity grant was made */
	grantDate?: string | null;
	/** The initial number of shares granted */
	initialShares?: number | null;
	/** The initial value (USD) of the shares granted */
	initialSharesValue?: number | null;
	/** The share price (USD) at the time of grant */
	sharePriceAtGrantDate?: number | null;
	/** The current share price (USD) */
	currentSharePrice?: number | null;
	/** The cliff period in days before vesting begins */
	cliffPeriod?: number | null;
	/** Number of days past the cliff period */
	daysPastCliff?: number | null;
	/** The job family selected for this vesting schedule */
	selectedJobFamily?: string | null;
	/** The level selected for this vesting schedule */
	selectedLevel?: string | null;
	/** ID of the work experience associated with this vesting */
	experienceID?: string | null;
	/** ID of the company where this vesting applies */
	companyID?: string | null;
	/** The percentage of shares that have vested as of now */
	percentVested?: number | null;
	/** The minimum number of shares vested */
	minVestedShares?: number | null;
	/** The maximum number of shares vested */
	maxVestedShares?: number | null;
	/** The date of the next vesting batch */
	nextBatchDate?: string | null;
	/** The minimum shares in the next vesting batch */
	nextBatchMinShares?: number | null;
	/** The maximum shares in the next vesting batch */
	nextBatchMaxShares?: number | null;
	/** The minimum official value (USD) of the next vesting batch */
	nextBatchMinValueOfficial?: number | null;
	/** The maximum official value (USD) of the next vesting batch */
	nextBatchMaxValueOfficial?: number | null;
	/** The minimum secondary market value (USD) of the next vesting batch */
	nextBatchMinValueSecondary?: number | null;
	/** The maximum secondary market value (USD) of the next vesting batch */
	nextBatchMaxValueSecondary?: number | null;
	/** The current status of the vesting schedule */
	vestingStatus?: AviatoSourcingVestingStatus | null;
	/** The minimum official value (USD) of vested shares */
	minVestedSharesValueOfficial?: number | null;
	/** The minimum secondary market value (USD) of vested shares */
	minVestedSharesValueSecondary?: number | null;
	/** The maximum official value (USD) of vested shares */
	maxVestedSharesValueOfficial?: number | null;
	/** The maximum secondary market value (USD) of vested shares */
	maxVestedSharesValueSecondary?: number | null;
	/** The number of vesting periods in the schedule */
	vestingPeriods?: number | null;
	/** The average total compensation (USD) per year */
	avgTotalCompensationPerYear?: number | null;
	/** The average base salary (USD) per year */
	avgBaseSalaryPerYear?: number | null;
	/** The average stock grant value (USD) per year */
	avgStockGrantPerYear?: number | null;
	/** The person's latest job family */
	personLatestJobFamily?: string | null;
	/** The person's latest level */
	personLatestLevel?: string | null;
};

/** The status of a vesting schedule */
export type AviatoSourcingVestingStatus = string;

export type AviatoSourcingWebTrafficCountry = {
	/** Country Web traffic is coming from */
	country?: string | null;
	/** Percentage of web traffic coming from the country. Ranges from 0 to 1. */
	percentage?: number | null;
};

export type AviatoSourcingWebTrafficSources = {
	/** Percentage of web traffic from email sources */
	mail?: number | null;
	/** Percentage of direct web traffic */
	direct?: number | null;
	/** Percentage of web traffic from search engines */
	search?: number | null;
	/** Percentage of web traffic from social media */
	social?: number | null;
	/** Percentage of web traffic from referrals */
	referrals?: number | null;
	/** Percentage of web traffic from paid referrals */
	paidReferrals?: number | null;
	/** Percentage of web traffic from generative AI assistants */
	genAi?: number | null;
	/** Percentage of web traffic from affiliate links */
	affiliate?: number | null;
};

/** This object represents a person's experience working at a company. It includes the positions that were held at the given company. It also includes the starting and ending date of their time at the company (ending date is undefined if the position has not yet ended). It also includes some basic… */
export type AviatoSourcingWorkExperienceWithCompany = {
	/** The end date of the work experience, will be null if ongoing. */
	endDate?: string | null;
	/** The start date of the work experience */
	startDate?: string | null;
	/** The precision of startDate (work experience). YEAR means only the year is known, MONTH means the year and month are known, DAY means the full date is known. */
	startDatePrecision?: AviatoSourcingDatePrecision | null;
	/** The precision of endDate (work experience). YEAR means only the year is known, MONTH means the year and month are known, DAY means the full date is known. */
	endDatePrecision?: AviatoSourcingDatePrecision | null;
	/** The numeric ID of the company on LinkedIn */
	linkedinNumID?: string | null;
	/** The LinkedIn ID of the company associated with this work experience */
	linkedinID?: string | null;
	/** The type of entity this experience is associated with ('company' or 'school') */
	entityType?: AviatoSourcingEntityType | null;
	/** List of positions held during this work experience */
	positionList?: Array<AviatoSourcingWorkPosition> | null;
	/** The ID of the person who had this work experience */
	personID?: string | null;
	/** The ID of the company where the person worked */
	companyID?: string | null;
	/** The name of the company where the person worked */
	companyName?: string | null;
	company?: AviatoSourcingBareCompany | null;
};

/** Work experience object that includes basic person information */
export type AviatoSourcingWorkExperienceWithPerson = {
	/** The end date of the work experience, will be null if ongoing. */
	endDate?: string | null;
	/** The start date of the work experience */
	startDate?: string | null;
	/** The precision of startDate (work experience). YEAR means only the year is known, MONTH means the year and month are known, DAY means the full date is known. */
	startDatePrecision?: AviatoSourcingDatePrecision | null;
	/** The precision of endDate (work experience). YEAR means only the year is known, MONTH means the year and month are known, DAY means the full date is known. */
	endDatePrecision?: AviatoSourcingDatePrecision | null;
	/** The numeric ID of the company on LinkedIn */
	linkedinNumID?: string | null;
	/** The LinkedIn ID of the company associated with this work experience */
	linkedinID?: string | null;
	/** The type of entity this experience is associated with ('company' or 'school') */
	entityType?: AviatoSourcingEntityType | null;
	/** List of positions held during this work experience */
	positionList?: Array<AviatoSourcingWorkPosition> | null;
	/** The ID of the person who had this work experience */
	personID?: string | null;
	/** The ID of the company where the person worked */
	companyID?: string | null;
	/** The name of the company where the person worked */
	companyName?: string | null;
	/** Basic information about the person */
	person?: AviatoSourcingBarePerson | null;
};

/** This object represents a position held at a given company. It includes the starting and ending date of the position, (ending date is undefined if the position has not yet ended). And it also includes the title of the position. */
export type AviatoSourcingWorkPosition = {
	/** The start date of the position */
	startDate?: string | null;
	/** The end date of the position, will be null if ongoing. */
	endDate?: string | null;
	/** The precision of startDate (position). YEAR means only the year is known, MONTH means the year and month are known, DAY means the full date is known. */
	startDatePrecision?: AviatoSourcingDatePrecision | null;
	/** The precision of endDate (position). YEAR means only the year is known, MONTH means the year and month are known, DAY means the full date is known. */
	endDatePrecision?: AviatoSourcingDatePrecision | null;
	/** The job title of the position */
	title?: string | null;
	/** The location of the position */
	location?: string | null;
	/** The department of the position */
	department?: string | null;
	/** The seniority score of the position (1-7) */
	seniorityScore?: number | null;
	/** Description of position as provided by the person */
	description?: string | null;
	/** The employment type of the position as reported on LinkedIn. Normalized to a fixed vocabulary; legacy/unrecognized labels map to OTHER. */
	employmentType?: AviatoSourcingEmploymentType | null;
	/** Skills the person associated with this specific position on LinkedIn */
	skills?: Array<string> | null;
};

export type AviatoOperationInputs = {
	'billing.getBalance': Record<string, never>;
	'companies.enrich': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		/** When true, returns only minimal identification info (id, name, URLs) without charging a credit. */
		preview?: boolean;
		/** When true, returns all relational data including funding rounds, investments, acquisitions, founders, and funds. */
		full?: boolean;
		/** List of top-level response fields that must each have a non-empty value, otherwise a 404 is returned and no credit is charged. Example: `?require=description&require=industryList`. Ignored when `preview=true`. */
		require?: Array<string>;
	};
	'companies.enrichBulk': {
		/** List of company lookups to perform (max 100) */
		lookups: Array<AviatoCompanyCompanyLookupInput>;
		/** List of top-level response fields that must each have a non-empty value on a given lookup. Lookups that don't satisfy this gate are returned with `lookupSuccessful=false` and are not billed. */
		require?: Array<string>;
	};
	'companies.getFinancials': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		/** Each requested top-level response field must be non-empty; otherwise returns 404 without charging. */
		require?: Array<string>;
	};
	'companies.getLegal': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		/** Each requested top-level response field must be non-empty; otherwise returns 404 without charging. */
		require?: Array<string>;
	};
	'companies.getSocialMetrics': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		/** Each requested top-level response field must be non-empty; otherwise returns 404 without charging. */
		require?: Array<string>;
	};
	'companies.getWebTraffic': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		/** Each requested top-level response field must be non-empty; otherwise returns 404 without charging. */
		require?: Array<string>;
	};
	'companies.listAcquisitions': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		perPage: AviatoDataenginePerPageInput;
		page: AviatoDataenginePageInput;
	};
	'companies.listEmployees': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		perPage: AviatoDataenginePerPageInput;
		page: AviatoDataenginePageInput;
	};
	'companies.listFounders': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		perPage: AviatoDataenginePerPageInput;
		page: AviatoDataenginePageInput;
	};
	'companies.listFundInvestments': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		perPage: AviatoDataenginePerPageInput;
		page: AviatoDataenginePageInput;
	};
	'companies.listFundingRounds': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		perPage: AviatoDataenginePerPageInput;
		page: AviatoDataenginePageInput;
	};
	'companies.listFunds': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		perPage: AviatoDataenginePerPageInput;
		page: AviatoDataenginePageInput;
	};
	'companies.listInvestments': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		perPage: AviatoDataenginePerPageInput;
		page: AviatoDataenginePageInput;
	};
	'companies.listOutboundInvestments': {
		id?: string;
		linkedinID?: string;
		linkedinNumID?: string;
		/** LinkedIn URL, accepts company URLs like linkedin.com/company/google or linkedin.com/company/1441 */
		linkedinURL?: string;
		facebookID?: string;
		twitterID?: string;
		crunchbaseID?: string;
		pitchbookID?: string;
		producthuntID?: string;
		dealroomID?: string;
		goldenID?: string;
		angellistID?: string;
		wellfoundID?: string;
		website?: string;
		perPage: AviatoDataenginePerPageInput;
		page: AviatoDataenginePageInput;
	};
	'companies.search': {
		dsl: {
			offset: number;
			limit: number;
			sort?: Array<
				Record<
					string,
					{
						order: 'asc' | 'desc';
					}
				>
			>;
			nameQuery?: string;
			filters: Array<AviatoCorsairAviatoFilterInput>;
		};
	};
	'exports.downloadChunk': {
		/** The ID of the export you would like to get chunks for */
		exportID: string;
		team?: AviatoDataengineTeamIDInput;
		chunk: string;
		/** How long this download link should be valid for, in minutes. */
		expiry?: number;
	};
	'exports.getLinks': {
		/** The ID of the export you would like to get chunks for */
		exportID: string;
		team?: AviatoDataengineTeamIDInput;
		/** How long these download links should be valid for, in minutes. */
		expiry: number;
		/** For multi-table exports, use this attribute to limit the export chunks to the given table. */
		table?: string;
		/** If true, exclude chunks that have been marked deleted. */
		excludeDeleted?: boolean;
	};
	'exports.list': {
		team?: AviatoDataengineTeamIDInput;
		/** If true, exclude exports that have been marked deleted. */
		excludeDeleted?: boolean;
	};
	'exports.listChunks': {
		/** The ID of the export you would like to get chunks for */
		exportID: string;
		team?: AviatoDataengineTeamIDInput;
		/** For multi-table exports, use this attribute to limit the export chunks to the given table. */
		table?: string;
		/** If true, exclude chunks that have been marked deleted. */
		excludeDeleted?: boolean;
	};
	'geocoder.search': {
		text: string;
		limit?: number;
		lang?: string;
	};
	'people.enrich': {
		id?: string;
		linkedinID?: string;
		/** LinkedIn entity ID */
		linkedinEntityId?: string;
		/** LinkedIn public profile URL (linkedin.com/in/) */
		linkedinURL?: string;
		twitterID?: string;
		crunchbaseID?: string;
		angelListID?: string;
		signalNfxID?: string;
		polyworkID?: string;
		email?: string;
		/** When true, returns only minimal identification info (id, name, URLs) without charging a credit. */
		preview?: boolean;
		/** When true, returns all relational data including company investments, fund investments, and founded companies. */
		full?: boolean;
		/** List of top-level response fields that must each have a non-empty value, otherwise a 404 is returned and no credit is charged. Example: `?require=fullName&require=URLs`. Ignored when `preview=true`. */
		require?: Array<string>;
	};
	'people.enrichBulk': {
		lookups: Array<AviatoPersonBulkPersonLookupQueryInput>;
		/** When true, returns only minimal identification info (id, name, URLs) without charging credits. */
		preview?: boolean;
		/** List of top-level response fields that must each have a non-empty value on a given lookup. Lookups that don't satisfy this gate are returned with `lookupSuccessful=false` and are not billed. Ignored when `preview=true`. */
		require?: Array<string>;
	};
	'people.getAdEmailHashes': {
		/** Ad platforms to include. Omit to request all platforms. */
		platforms?: Array<
			| 'all'
			| 'google'
			| 'meta'
			| 'linkedin'
			| 'x'
			| 'reddit'
			| 'microsoft'
			| 'vibe'
			| 'tiktok'
			| 'snapchat'
			| 'pinterest'
			| 'amazon'
			| 'nextdoor'
			| 'criteo'
			| 'taboola'
			| 'liveramp'
			| 'yahoo'
			| 'spotify'
			| 'viant'
			| 'mntn'
			| 'zeta'
			| 'adobe'
			| 'roku'
			| 'quora'
			| 'adroll'
			| 'stackadapt'
			| 'uid2'
			| 'facebook'
			| 'instagram'
			| 'twitter'
			| 'bing'
			| 'liveintent'
			| 'rollworks'
			| 'nextroll'
			| 'ttd'
			| 'thetradedesk'
		>;
		id?: string;
		linkedinID?: string;
		/** LinkedIn entity ID */
		linkedinEntityId?: string;
		/** LinkedIn public profile URL (linkedin.com/in/) */
		linkedinURL?: string;
		twitterID?: string;
		crunchbaseID?: string;
		angelListID?: string;
		signalNfxID?: string;
		polyworkID?: string;
		email?: string;
	};
	'people.getContactInfo': {
		/** Email type to filter to, if not supplied all types of email will be returned */
		type?: AviatoSourcingEmailTypeInput;
		id?: string;
		linkedinID?: string;
		/** LinkedIn entity ID */
		linkedinEntityId?: string;
		/** LinkedIn public profile URL (linkedin.com/in/) */
		linkedinURL?: string;
		twitterID?: string;
		crunchbaseID?: string;
		angelListID?: string;
		signalNfxID?: string;
		polyworkID?: string;
		email?: string;
	};
	'people.getContactInfoBulk': {
		lookups: Array<AviatoPersonBulkContactInfoQueryInput>;
		/** Email type to filter every lookup to, if not supplied all types of email will be returned */
		type?: AviatoSourcingEmailTypeInput;
	};
	'people.getEmail': {
		/** Email type to filter to, if not supplied all types of email will be returned */
		type?: AviatoSourcingEmailTypeInput;
		id?: string;
		linkedinID?: string;
		/** LinkedIn entity ID */
		linkedinEntityId?: string;
		/** LinkedIn public profile URL (linkedin.com/in/) */
		linkedinURL?: string;
		twitterID?: string;
		crunchbaseID?: string;
		angelListID?: string;
		signalNfxID?: string;
		polyworkID?: string;
		email?: string;
	};
	'people.getEmailHash': {
		id?: string;
		linkedinID?: string;
		/** LinkedIn entity ID */
		linkedinEntityId?: string;
		/** LinkedIn public profile URL (linkedin.com/in/) */
		linkedinURL?: string;
		twitterID?: string;
		crunchbaseID?: string;
		angelListID?: string;
		signalNfxID?: string;
		polyworkID?: string;
		email?: string;
	};
	'people.getPhone': {
		id?: string;
		linkedinID?: string;
		/** LinkedIn entity ID */
		linkedinEntityId?: string;
		/** LinkedIn public profile URL (linkedin.com/in/) */
		linkedinURL?: string;
		twitterID?: string;
		crunchbaseID?: string;
		angelListID?: string;
		signalNfxID?: string;
		polyworkID?: string;
		email?: string;
	};
	'people.listCompanyInvestments': {
		id?: string;
		linkedinID?: string;
		/** LinkedIn entity ID */
		linkedinEntityId?: string;
		/** LinkedIn public profile URL (linkedin.com/in/) */
		linkedinURL?: string;
		twitterID?: string;
		crunchbaseID?: string;
		angelListID?: string;
		signalNfxID?: string;
		polyworkID?: string;
		email?: string;
		perPage: AviatoDataenginePerPageInput;
		page: AviatoDataenginePageInput;
	};
	'people.listFoundedCompanies': {
		id?: string;
		linkedinID?: string;
		/** LinkedIn entity ID */
		linkedinEntityId?: string;
		/** LinkedIn public profile URL (linkedin.com/in/) */
		linkedinURL?: string;
		twitterID?: string;
		crunchbaseID?: string;
		angelListID?: string;
		signalNfxID?: string;
		polyworkID?: string;
		email?: string;
		perPage: AviatoDataenginePerPageInput;
		page: AviatoDataenginePageInput;
	};
	'people.listFundInvestments': {
		id?: string;
		linkedinID?: string;
		/** LinkedIn entity ID */
		linkedinEntityId?: string;
		/** LinkedIn public profile URL (linkedin.com/in/) */
		linkedinURL?: string;
		twitterID?: string;
		crunchbaseID?: string;
		angelListID?: string;
		signalNfxID?: string;
		polyworkID?: string;
		email?: string;
		perPage: AviatoDataenginePerPageInput;
		page: AviatoDataenginePageInput;
	};
	'people.listVestings': {
		id?: string;
		linkedinID?: string;
		/** LinkedIn entity ID */
		linkedinEntityId?: string;
		/** LinkedIn public profile URL (linkedin.com/in/) */
		linkedinURL?: string;
		twitterID?: string;
		crunchbaseID?: string;
		angelListID?: string;
		signalNfxID?: string;
		polyworkID?: string;
		email?: string;
		perPage: AviatoDataenginePerPageInput;
		page: AviatoDataenginePageInput;
	};
	'people.search': {
		dsl: {
			offset: number;
			limit: number;
			sort?: Array<
				Record<
					string,
					{
						order: 'asc' | 'desc';
					}
				>
			>;
			nameQuery?: string;
			filters: Array<AviatoCorsairAviatoFilterInput>;
		};
	};
	'people.searchSimple': {
		page: number;
		/** Maximum 100 results per page */
		perPage: number;
		/** If true, automatically enrich results (charges 1 person credit per result). Otherwise returns minimal results. */
		enrich?: boolean;
		/** Fuzzy query on name */
		fullName?: string;
		/** Exact match (case insensitive). Multiple values are OR'd. */
		firstName?: Array<string>;
		/** Exact match (case insensitive). Multiple values are OR'd. */
		lastName?: Array<string>;
		/** Keyword search on headline */
		headline?: string;
		/** Minimum number of LinkedIn connections */
		minLinkedinConnections?: number;
		/** Maximum number of LinkedIn connections */
		maxLinkedinConnections?: number;
		/** Minimum number of LinkedIn followers */
		minLinkedinFollowers?: number;
		/** Maximum number of LinkedIn followers */
		maxLinkedinFollowers?: number;
		/** Filter by country. Multiple values are OR'd. */
		country?: Array<string>;
		/** Filter by region/state. Multiple values are OR'd. */
		region?: Array<string>;
		/** Filter by city/locality. Multiple values are OR'd. */
		locality?: Array<string>;
		/** All specified skills must be present (AND condition) */
		skills?: Array<string>;
		/** Filter by all titles a person has had. Multiple values are OR'd. */
		allTitles?: Array<string>;
		/** Filter by current titles. Multiple values are OR'd. */
		currentTitles?: Array<string>;
		/** Filter by past (non-current) titles. Multiple values are OR'd. */
		pastTitles?: Array<string>;
		/** Filter by all departments. Multiple values are OR'd. */
		allDepartments?: Array<string>;
		/** Filter by current departments. Multiple values are OR'd. */
		currentDepartments?: Array<string>;
		/** Filter by past departments. Multiple values are OR'd. */
		pastDepartments?: Array<string>;
		/** Filter by degrees. Multiple values are OR'd. */
		degrees?: Array<string>;
		/** Filter by fields of study. Multiple values are OR'd. */
		fieldsOfStudy?: Array<string>;
		/** Filter by all schools (LinkedIn ID). Multiple values are OR'd. */
		allSchoolLinkedinIDs?: Array<string>;
		/** Filter by current schools (LinkedIn ID). Multiple values are OR'd. */
		currentSchoolLinkedinIDs?: Array<string>;
		/** Filter by past schools (LinkedIn ID). Multiple values are OR'd. */
		pastSchoolLinkedinIDs?: Array<string>;
		/** Filter by all schools (LinkedIn Num ID). Multiple values are OR'd. */
		allSchoolLinkedinNumIDs?: Array<string>;
		/** Filter by current schools (LinkedIn Num ID). Multiple values are OR'd. */
		currentSchoolLinkedinNumIDs?: Array<string>;
		/** Filter by past schools (LinkedIn Num ID). Multiple values are OR'd. */
		pastSchoolLinkedinNumIDs?: Array<string>;
		/** Filter by all companies (LinkedIn ID). Multiple values are OR'd. */
		allCompanyLinkedinIDs?: Array<string>;
		/** Filter by current companies (LinkedIn ID). Multiple values are OR'd. */
		currentCompanyLinkedinIDs?: Array<string>;
		/** Filter by past companies (LinkedIn ID). Multiple values are OR'd. */
		pastCompanyLinkedinIDs?: Array<string>;
		/** Filter by all companies (LinkedIn Num ID). Multiple values are OR'd. */
		allCompanyLinkedinNumIDs?: Array<string>;
		/** Filter by current companies (LinkedIn Num ID). Multiple values are OR'd. */
		currentCompanyLinkedinNumIDs?: Array<string>;
		/** Filter by past companies (LinkedIn Num ID). Multiple values are OR'd. */
		pastCompanyLinkedinNumIDs?: Array<string>;
		/** Filter by all company names. Multiple values are OR'd. */
		allCompanyNames?: Array<string>;
		/** Filter by current company names. Multiple values are OR'd. */
		currentCompanyNames?: Array<string>;
		/** Filter by past company names. Multiple values are OR'd. */
		pastCompanyNames?: Array<string>;
		/** Keyword search on all experience descriptions */
		allExperienceDescriptions?: string;
		/** Keyword search on current experience descriptions */
		currentExperienceDescriptions?: string;
		/** Keyword search on past experience descriptions */
		pastExperienceDescriptions?: string;
	};
};

export type AviatoOperationOutputs = {
	'billing.getBalance': AviatoBillingCreditBalance;
	'companies.enrich': AviatoSourcingFullCompany;
	'companies.enrichBulk': AviatoCompanyBulkCompanyLookupResponse;
	'companies.getFinancials': AviatoCompanyCompanyFinancialsResponse;
	'companies.getLegal': AviatoSourcingCompanyLegalData;
	'companies.getSocialMetrics': AviatoSourcingCompanySocialMetrics;
	'companies.getWebTraffic': AviatoSourcingCompanyWebMetrics;
	'companies.listAcquisitions': AviatoCompanyAcquiredCompaniesPagination;
	'companies.listEmployees': AviatoCompanyCompanyEmployeesPagination;
	'companies.listFounders': AviatoCompanyCompanyFoundersPagination;
	'companies.listFundInvestments': AviatoCompanyCompanyFundInvestmentsPagination;
	'companies.listFundingRounds': AviatoCompanyCompanyFundingRoundsPagination;
	'companies.listFunds': AviatoCompanyCompanyFundsPagination;
	'companies.listInvestments': AviatoCompanyCompanyInvestmentsPagination;
	'companies.listOutboundInvestments': AviatoCompanyCompanyOutboundInvestmentsPagination;
	'companies.search': AviatoCompanyCompanyDSLResponse;
	'exports.downloadChunk': FileOutput;
	'exports.getLinks': Array<string>;
	'exports.list': Array<AviatoDataexportDataExportWithoutS3Keys>;
	'exports.listChunks': Array<string>;
	'geocoder.search': Array<AviatoGeocoderGeocoderHit>;
	'people.enrich': AviatoSourcingFullPerson;
	'people.enrichBulk': Array<AviatoPersonBulkPersonLookupResponse>;
	'people.getAdEmailHashes': AviatoPersonPersonAdPlatformEmailHashesResponse;
	'people.getContactInfo': AviatoPersonPersonContactInfoResponse;
	'people.getContactInfoBulk': Array<AviatoPersonBulkContactInfoResponse>;
	'people.getEmail': AviatoPersonPersonEmailResponse;
	'people.getEmailHash': AviatoPersonPersonEmailHashResponse;
	'people.getPhone': AviatoPersonPersonPhoneResponse;
	'people.listCompanyInvestments': AviatoPersonPersonCompanyInvestmentsPagination;
	'people.listFoundedCompanies': AviatoPersonFoundedCompaniesPagination;
	'people.listFundInvestments': AviatoPersonPersonFundInvestmentsPagination;
	'people.listVestings': AviatoPersonPersonVestingsPagination;
	'people.search': AviatoPersonPersonDSLResponse;
	'people.searchSimple': AviatoPersonSimplePersonSearchResponse;
};
