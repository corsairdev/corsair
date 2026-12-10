// Generated from Leadsforge's OpenAPI spec (https://api.leadsforge.ai/public/swagger/doc.json,
// fetched 2026-12-09); leadsforge-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type LeadsforgeJsonValue =
	| null
	| boolean
	| number
	| string
	| LeadsforgeJsonValue[]
	| { [key: string]: LeadsforgeJsonValue | undefined };

export const LEADSFORGE_OPERATION_IDS = [
	'account.getBalance',
	'enrichment.findEmail',
	'enrichment.findPhone',
	'enrichment.getJob',
	'enrichment.listJobs',
	'enrichment.listResults',
	'enrichment.startEmails',
	'enrichment.startLinkedIn',
	'enrichment.startPhones',
	'followers.getJob',
	'followers.listCountries',
	'followers.listDepartments',
	'followers.listJobTitles',
	'followers.listJobs',
	'followers.listLevels',
	'followers.listMetros',
	'followers.listResults',
	'followers.listStates',
	'followers.start',
	'followersV2.draftFilters',
	'followersV2.getJob',
	'followersV2.listFilters',
	'followersV2.listResults',
	'followersV2.start',
	'lookalikes.listDepartments',
	'lookalikes.listEmployeeRanges',
	'lookalikes.listFundingStages',
	'lookalikes.listLocations',
	'lookalikes.listSeniorities',
	'lookalikes.preview',
	'lookalikes.search',
	'maps.getJob',
	'maps.getOwnerJob',
	'maps.listCategories',
	'maps.listJobs',
	'maps.listOwnerJobs',
	'maps.listOwnerResults',
	'maps.listResults',
	'maps.startOwnerEnrichment',
	'maps.startSearch',
	'salesNavigator.count',
	'salesNavigator.getJob',
	'salesNavigator.start',
	'search.countPeople',
	'search.findPeople',
	'search.listCompanyTypes',
	'search.listDepartments',
	'search.listFundingTypes',
	'search.listIndustries',
	'search.listRevenueRanges',
	'search.listSeniorities',
	'search.suggestLocations',
] as const;

export type LeadsforgeOperationId = (typeof LEADSFORGE_OPERATION_IDS)[number];

export type LeadsforgeAnyAllFilterInput = {
	/** All matches only when every value matches. */
	all?: Array<string>;
	/** Any matches when at least one of the values matches. */
	any?: Array<string>;
};

export type LeadsforgeCompanyLookalikesLocationInput = {
	id: string;
	type: 'country' | 'region';
};

export type LeadsforgeEnrichmentPersonInput = {
	company?: string;
	companyDomain?: string;
	externalID?: string;
	firstName?: string;
	lastName?: string;
	linkedinURL?: string;
};

export type LeadsforgeFollowersICPFilterInput = {
	type?: string;
	values?: Array<LeadsforgeFollowersICPValueInput>;
};

export type LeadsforgeFollowersICPValueInput = {
	exclude?: boolean;
	id?: string;
	text?: string;
};

export type LeadsforgeIncludeExcludeAllFilterInput = {
	exclude?: Array<string>;
	include?: Array<string>;
	/** MatchAll true requires every include value to match; false (default) matches any of them. */
	matchAll?: boolean;
};

export type LeadsforgeIncludeExcludeFilterInput = {
	exclude?: Array<string>;
	include?: Array<string>;
};

export type LeadsforgeJobTitleFilterInput = {
	/** ExactMatch true matches the whole title instead (case-insensitive). */
	exactMatch?: boolean;
	exclude?: Array<string>;
	include?: Array<string>;
};

export type LeadsforgeLanguageFilterInput = {
	exclude?: Array<string>;
	/** Include takes language names as on the profile, e.g. "English" (case-sensitive). */
	include?: Array<string>;
	/** PrimaryOnly true keeps only native or bilingual speakers. */
	primaryOnly?: boolean;
};

export type LeadsforgeMinMaxFilterInput = {
	max?: number;
	min?: number;
};

export type LeadsforgeRevenueCategoryInput =
	| 'very_small'
	| 'small_lower'
	| 'small_upper'
	| 'lower_mid_sized'
	| 'mid_sized_lower'
	| 'mid_sized_upper'
	| 'large_lower'
	| 'large_upper'
	| 'enterprise_lower'
	| 'enterprise_upper'
	| 'global_giants_lower'
	| 'global_giants_upper'
	| 'super_enterprises';

export type LeadsforgeCompanyFollowerResultItem = {
	companyLocation?: string | null;
	companyLogoUrl?: string | null;
	companyName?: string | null;
	companyProfileUrl?: string | null;
	firstName?: string | null;
	industry?: string | null;
	lastName?: string | null;
	location?: string | null;
	name?: string | null;
	personID?: string | null;
	profilePictureUrl?: string | null;
	/** ProfileURL is the LinkedIn profile URL. It can change on a later read; use personID as a stable key when present. */
	profileUrl?: string | null;
	summary?: string | null;
	title?: string | null;
};

export type LeadsforgeCompanyFollowersCatalogFilter = {
	key?: string | null;
	label?: string | null;
	mode?: string | null;
	section?: string | null;
	values?: Array<LeadsforgeCompanyFollowersCatalogValue> | null;
};

export type LeadsforgeCompanyFollowersCatalogResponse = {
	filters?: Array<LeadsforgeCompanyFollowersCatalogFilter> | null;
};

export type LeadsforgeCompanyFollowersCatalogValue = {
	id?: string | null;
	text?: string | null;
};

export type LeadsforgeCompanyFollowersFiltersDraftResponse = {
	assumptions?: Array<string> | null;
	icpFilters?: Array<LeadsforgeFollowersICPFilter> | null;
	name?: string | null;
};

export type LeadsforgeCompanyFollowersJobResponse = {
	clientRequestID?: string | null;
	companyLogoUrl?: string | null;
	companyName?: string | null;
	completedAt?: string | null;
	consumedCredits?: number | null;
	createdAt?: string | null;
	error?: string | null;
	/** FollowerCount is the follower count of the company page when the job started. */
	followerCount?: number | null;
	jobID?: string | null;
	linkedinUrl?: string | null;
	/** Processed is the number of followers collected so far. It is live on GET /company-followers/jobs/{jobID}; in GET /company-followers/jobs it stays 0 until the job ends. */
	processed?: number | null;
	reservedCredits?: number | null;
	resultsURL?: string | null;
	status?: string | null;
	statusURL?: string | null;
	/** Total is the number of followers the job aims to collect: the smaller of limit and followerCount. */
	total?: number | null;
	updatedAt?: string | null;
};

export type LeadsforgeCompanyFollowersJobsListResponse = {
	jobs?: Array<LeadsforgeCompanyFollowersJobResponse> | null;
	limit?: number | null;
	offset?: number | null;
	total?: number | null;
};

export type LeadsforgeCompanyFollowersResultsResponse = {
	jobID?: string | null;
	limit?: number | null;
	offset?: number | null;
	results?: Array<LeadsforgeCompanyFollowerResultItem> | null;
	/** Total is the number of result rows you can page through; it can be slightly above the job's processed. */
	total?: number | null;
};

export type LeadsforgeCreditBalanceResponse = {
	availableCredits?: number | null;
	companyFollowersPrice?: number | null;
	companyLookalikePrice?: number | null;
	emailEnrichmentPrice?: number | null;
	linkedinEnrichmentPrice?: number | null;
	mapsDiscoveryPrice?: number | null;
	mapsOwnerEmailPrice?: number | null;
	mapsOwnerPhonePrice?: number | null;
	phoneNumberEnrichmentPrice?: number | null;
	reservedCredits?: number | null;
};

export type LeadsforgeDepartmentsResponse = {
	departments?: Array<string> | null;
};

export type LeadsforgeEmployeeRangesResponse = {
	employeeRanges?: Array<string> | null;
};

export type LeadsforgeEnrichmentJobResponse = {
	channel?: string | null;
	clientRequestID?: string | null;
	completedAt?: string | null;
	consumedCredits?: number | null;
	createdAt?: string | null;
	failed?: number | null;
	jobID?: string | null;
	processed?: number | null;
	reservedCredits?: number | null;
	/** ResultsURL is the path of this job's results on the API host, e.g. /public/v1/enrichment/jobs/{jobID}/results. */
	resultsURL?: string | null;
	status?: string | null;
	/** StatusURL is the path of this job on the API host, e.g. /public/v1/enrichment/jobs/{jobID}. */
	statusURL?: string | null;
	succeeded?: number | null;
	total?: number | null;
	updatedAt?: string | null;
};

export type LeadsforgeEnrichmentJobResult = {
	channel?: string | null;
	completedAt?: string | null;
	/** Error is the reason on failed results. */
	error?: string | null;
	externalID?: string | null;
	inputCompany?: string | null;
	inputFirstName?: string | null;
	inputLastName?: string | null;
	inputLinkedinURL?: string | null;
	jobID?: string | null;
	/** Payload holds the found value on succeeded results: payload.email (email jobs), payload.phoneNumber (phone jobs) or payload.linkedinURL (LinkedIn jobs). Absent on not_found and failed results. */
	payload?: Record<string, LeadsforgeJsonValue> | null;
	person?: LeadsforgePersonIdentity | null;
	personID?: string | null;
	status?: string | null;
};

export type LeadsforgeEnrichmentJobResultsResponse = {
	jobID?: string | null;
	limit?: number | null;
	offset?: number | null;
	results?: Array<LeadsforgeEnrichmentJobResult> | null;
	total?: number | null;
};

export type LeadsforgeEnrichmentJobsListResponse = {
	jobs?: Array<LeadsforgeEnrichmentJobResponse> | null;
	limit?: number | null;
	offset?: number | null;
	total?: number | null;
};

export type LeadsforgeFollowersCountriesResponse = {
	countries?: Array<string> | null;
};

export type LeadsforgeFollowersDepartmentsResponse = {
	departments?: Array<string> | null;
};

export type LeadsforgeFollowersICPFilter = {
	type?: string | null;
	values?: Array<LeadsforgeFollowersICPValue> | null;
};

export type LeadsforgeFollowersICPValue = {
	exclude?: boolean | null;
	id?: string | null;
	text?: string | null;
};

export type LeadsforgeFollowersJobTitlesResponse = {
	jobTitles?: Array<string> | null;
	totalPages?: number | null;
};

export type LeadsforgeFollowersLevelsResponse = {
	levels?: Array<string> | null;
};

export type LeadsforgeFollowersMetrosResponse = {
	metros?: Array<string> | null;
};

export type LeadsforgeFollowersStatesResponse = {
	states?: Array<string> | null;
};

export type LeadsforgeFollowersV2JobResponse = {
	collected?: number | null;
	companyLogoUrl?: string | null;
	companyName?: string | null;
	companyUrl?: string | null;
	completedAt?: string | null;
	createdAt?: string | null;
	creditsUsed?: number | null;
	error?: string | null;
	followerCount?: number | null;
	jobID?: string | null;
	resultsURL?: string | null;
	status?: string | null;
	statusURL?: string | null;
	updatedAt?: string | null;
};

export type LeadsforgeFollowersV2ResultItem = {
	companyName?: string | null;
	companyProfileUrl?: string | null;
	firstName?: string | null;
	industry?: string | null;
	isPremium?: boolean | null;
	lastName?: string | null;
	location?: string | null;
	name?: string | null;
	objectUrn?: string | null;
	profileUrl?: string | null;
	title?: string | null;
};

export type LeadsforgeFollowersV2ResultsResponse = {
	count?: number | null;
	jobID?: string | null;
	limit?: number | null;
	offset?: number | null;
	results?: Array<LeadsforgeFollowersV2ResultItem> | null;
};

export type LeadsforgeFundingStagesResponse = {
	fundingStages?: Array<string> | null;
};

export type LeadsforgeFundingTypeResponse = {
	id?: string | null;
	name?: string | null;
};

export type LeadsforgeLeadCompany = {
	domain?: string | null;
	employeeCount?: number | null;
	id?: string | null;
	/** Industry may be null. */
	industry?: string | null;
	/** Keywords may be null. */
	keywords?: Array<string> | null;
	location?: LeadsforgeLeadLocation | null;
	revenueRange?: LeadsforgeLeadRevenueRange | null;
	/** Website may be null. */
	website?: string | null;
	/** YearsInBusiness may be null. */
	yearsInBusiness?: number | null;
};

export type LeadsforgeLeadLocation = {
	/** City may be null. */
	city?: string | null;
	/** Country may be null. */
	country?: string | null;
	/** State may be null. */
	state?: string | null;
};

export type LeadsforgeLeadRevenueRange = {
	end?: number | null;
	start?: number | null;
};

export type LeadsforgeLocationSuggestionsResponse = {
	suggestions?: Array<string> | null;
};

export type LeadsforgeLookalikeCompany = {
	description?: string | null;
	domain?: string | null;
	industry?: string | null;
	keywords?: Array<string> | null;
	logo?: string | null;
	name?: string | null;
	website?: string | null;
};

export type LeadsforgeLookalikesLocation = {
	id?: string | null;
	type?: string | null;
};

export type LeadsforgeLookalikesLocationsResponse = {
	locations?: Array<LeadsforgeLookalikesLocation> | null;
};

export type LeadsforgeLookalikesPreviewResponse = {
	companies?: Array<LeadsforgeLookalikeCompany> | null;
	totalCount?: number | null;
};

export type LeadsforgeLookalikesSearchResponse = {
	companies?: Array<LeadsforgeLookalikeCompany> | null;
	page?: number | null;
	totalCount?: number | null;
	totalPages?: number | null;
};

export type LeadsforgeMapsBusinessItem = {
	address?: string | null;
	businessID?: string | null;
	category?: string | null;
	domain?: string | null;
	lat?: number | null;
	lng?: number | null;
	name?: string | null;
	permanentlyClosed?: boolean | null;
	phone?: string | null;
	placeID?: string | null;
	rating?: number | null;
	reviewsCount?: number | null;
	temporarilyClosed?: boolean | null;
};

export type LeadsforgeMapsCategoriesResponse = {
	categories?: Array<string> | null;
};

export type LeadsforgeMapsOwnerBusinessItem = {
	businessID?: string | null;
	reason?: string | null;
	status?: string | null;
};

export type LeadsforgeMapsOwnerJobResponse = {
	/** Accepted is the number of businesses that got an owner search: queued plus cached. */
	accepted?: number | null;
	businesses?: Array<LeadsforgeMapsOwnerBusinessItem> | null;
	clientRequestID?: string | null;
	completedAt?: string | null;
	consumedCredits?: number | null;
	createdAt?: string | null;
	/** Error is set on failed and no_results jobs, and on completed jobs that stopped looking up contacts early because credits ran out. */
	error?: string | null;
	jobID?: string | null;
	maxResults?: number | null;
	ownersFound?: number | null;
	/** Processed is the number of accepted businesses whose owner search has finished; it never exceeds accepted. It is live on GET /maps-discovery/owner-jobs/{jobID}; in GET /maps-discovery/owner-jobs it stays 0 until the job ends. Use status, not processed, to tell when the job is done. */
	processed?: number | null;
	reservedCredits?: number | null;
	resultsURL?: string | null;
	searchJobID?: string | null;
	status?: string | null;
	statusURL?: string | null;
	/** Total is the number of business IDs in the request, duplicates included. */
	total?: number | null;
	updatedAt?: string | null;
	wantEmail?: boolean | null;
	wantPhone?: boolean | null;
};

export type LeadsforgeMapsOwnerJobResultsResponse = {
	jobID?: string | null;
	limit?: number | null;
	offset?: number | null;
	results?: Array<LeadsforgeMapsOwnerLeadItem> | null;
	total?: number | null;
};

export type LeadsforgeMapsOwnerJobsListResponse = {
	jobs?: Array<LeadsforgeMapsOwnerJobResponse> | null;
	limit?: number | null;
	offset?: number | null;
	total?: number | null;
};

export type LeadsforgeMapsOwnerLeadItem = {
	businessID?: string | null;
	companyName?: string | null;
	domain?: string | null;
	email?: string | null;
	/** EmailStatus is the state of the email lookup. enriched: found; not_found: looked up, nothing found; not_enriched: not requested or not started; out_of_credits: not looked up because credits ran out; failed and skipped: not looked up because of an error; queued, in_progress and enqueue_failed:… */
	emailStatus?: string | null;
	firstName?: string | null;
	fullName?: string | null;
	lastName?: string | null;
	personID?: string | null;
	phone?: string | null;
	/** PhoneStatus is the state of the phone lookup, with the same values as emailStatus. */
	phoneStatus?: string | null;
	title?: string | null;
};

export type LeadsforgeMapsSearchJobResponse = {
	categories?: Array<string> | null;
	clientRequestID?: string | null;
	completedAt?: string | null;
	consumedCredits?: number | null;
	createdAt?: string | null;
	/** Error is set on failed and no_results jobs. */
	error?: string | null;
	foundCount?: number | null;
	jobID?: string | null;
	keywords?: Array<string> | null;
	language?: string | null;
	lat?: number | null;
	limit?: number | null;
	lng?: number | null;
	radiusKm?: number | null;
	reservedCredits?: number | null;
	resultsURL?: string | null;
	status?: string | null;
	statusURL?: string | null;
	updatedAt?: string | null;
};

export type LeadsforgeMapsSearchJobResultsResponse = {
	jobID?: string | null;
	limit?: number | null;
	offset?: number | null;
	results?: Array<LeadsforgeMapsBusinessItem> | null;
	total?: number | null;
};

export type LeadsforgeMapsSearchJobsListResponse = {
	jobs?: Array<LeadsforgeMapsSearchJobResponse> | null;
	limit?: number | null;
	offset?: number | null;
	total?: number | null;
};

export type LeadsforgePersonIdentity = {
	company?: string | null;
	firstName?: string | null;
	jobTitle?: string | null;
	lastName?: string | null;
	location?: string | null;
};

export type LeadsforgeSalesNavCountResponse = {
	count?: number | null;
};

export type LeadsforgeSalesNavJobResponse = {
	completedAt?: string | null;
	contactsAdded?: number | null;
	createdAt?: string | null;
	creditsUsed?: number | null;
	emailsFound?: number | null;
	enrichEmail?: boolean | null;
	enrichFirstN?: number | null;
	enrichPhone?: boolean | null;
	error?: string | null;
	jobID?: string | null;
	limit?: number | null;
	listID?: string | null;
	phonesFound?: number | null;
	salesnavUrl?: string | null;
	scraped?: number | null;
	skipped?: number | null;
	status?: string | null;
	statusURL?: string | null;
	tags?: Array<string> | null;
	updatedAt?: string | null;
};

export type LeadsforgeSearchCompanyType = {
	id?: string | null;
	name?: string | null;
};

export type LeadsforgeSearchCountResponse = {
	totalCount?: number | null;
	warnings?: Array<LeadsforgeSearchFilterWarning> | null;
};

export type LeadsforgeSearchFilterWarning = {
	filter?: string | null;
	value?: string | null;
};

export type LeadsforgeSearchIndustry = {
	name?: string | null;
};

export type LeadsforgeSearchLead = {
	company?: LeadsforgeLeadCompany | null;
	firstName?: string | null;
	id?: string | null;
	/** JobTitle may be null. */
	jobTitle?: string | null;
	lastName?: string | null;
	location?: LeadsforgeLeadLocation | null;
};

export type LeadsforgeSearchPeopleResponse = {
	cursor?: string | null;
	leads?: Array<LeadsforgeSearchLead> | null;
	warnings?: Array<LeadsforgeSearchFilterWarning> | null;
};

export type LeadsforgeSearchRevenueRange = {
	display?: string | null;
	value?: string | null;
};

export type LeadsforgeSearchRevenueRangesResponse = {
	revenueRanges?: Array<LeadsforgeSearchRevenueRange> | null;
};

export type LeadsforgeSenioritiesResponse = {
	seniorities?: Array<string> | null;
};

export type LeadsforgeSyncEnrichmentResponse = {
	channel?: string | null;
	email?: string | null;
	externalID?: string | null;
	personID?: string | null;
	phoneNumber?: string | null;
	status?: string | null;
};

export type LeadsforgeOperationInputs = {
	'account.getBalance': Record<string, never>;
	'enrichment.findEmail': {
		company?: string;
		companyDomain?: string;
		externalID?: string;
		firstName?: string;
		lastName?: string;
		linkedinURL?: string;
		personID?: string;
	};
	'enrichment.findPhone': {
		company?: string;
		companyDomain?: string;
		externalID?: string;
		firstName?: string;
		lastName?: string;
		linkedinURL?: string;
		personID?: string;
	};
	'enrichment.getJob': {
		/** Job ID */
		jobID: string;
	};
	'enrichment.listJobs': {
		/** Offset */
		offset?: number;
		/** Page size (max 100) */
		limit: number;
		/** Filter by status */
		status?: 'in_progress' | 'completed' | 'failed';
		/** Filter by channel */
		channel?: 'email' | 'phone' | 'linkedin';
		/** Filter by your clientRequestID */
		clientRequestID?: string;
		/** Created-at lower bound (RFC3339) */
		from?: string;
		/** Created-at upper bound (RFC3339) */
		to?: string;
	};
	'enrichment.listResults': {
		/** Job ID */
		jobID: string;
		/** Offset */
		offset?: number;
		/** Page size (1-500) */
		limit: number;
	};
	'enrichment.startEmails': {
		/** Idempotency key - a repeat with the same key for the same channel returns the existing job as is; it can still get 429 from the rate limit, retry it with the same key */
		idempotencyKey?: string;
		clientRequestID?: string;
		people?: Array<LeadsforgeEnrichmentPersonInput>;
		personIDs?: Array<string>;
		/** Save the job results to a Leadsforge list. */
		saveToList?: boolean;
	};
	'enrichment.startLinkedIn': {
		/** Idempotency key - a repeat with the same key for the same channel returns the existing job as is; it can still get 429 from the rate limit, retry it with the same key */
		idempotencyKey?: string;
		clientRequestID?: string;
		people?: Array<LeadsforgeEnrichmentPersonInput>;
		personIDs?: Array<string>;
		/** Save the job results to a Leadsforge list. */
		saveToList?: boolean;
	};
	'enrichment.startPhones': {
		/** Idempotency key - a repeat with the same key for the same channel returns the existing job as is; it can still get 429 from the rate limit, retry it with the same key */
		idempotencyKey?: string;
		clientRequestID?: string;
		people?: Array<LeadsforgeEnrichmentPersonInput>;
		personIDs?: Array<string>;
		/** Save the job results to a Leadsforge list. */
		saveToList?: boolean;
	};
	'followers.getJob': {
		/** Job ID */
		jobID: string;
	};
	'followers.listCountries': Record<string, never>;
	'followers.listDepartments': Record<string, never>;
	'followers.listJobTitles': {
		/** Search query */
		search?: string;
		/** Page number */
		page?: number;
		/** Page size */
		page_size?: number;
	};
	'followers.listJobs': {
		/** Offset */
		offset?: number;
		/** Page size (max 100) */
		limit: number;
		/** Filter by status */
		status?: 'in_progress' | 'completed' | 'failed' | 'no_results';
		/** Filter by your clientRequestID */
		clientRequestID?: string;
		/** Created-at lower bound (RFC3339) */
		from?: string;
		/** Created-at upper bound (RFC3339) */
		to?: string;
	};
	'followers.listLevels': Record<string, never>;
	'followers.listMetros': Record<string, never>;
	'followers.listResults': {
		/** Job ID */
		jobID: string;
		/** Offset */
		offset?: number;
		/** Page size (1-500, default 50) */
		limit?: number;
	};
	'followers.listStates': Record<string, never>;
	'followers.start': {
		/** Idempotency key - if a job with this key already exists in your account, the existing job is returned as is, whatever the body as long as it is valid. Use a new key to start a new job */
		idempotencyKey?: string;
		clientRequestID?: string;
		countries?: Array<string>;
		departments?: Array<string>;
		jobTitles?: Array<string>;
		levels?: Array<string>;
		limit: number;
		linkedinUrl: string;
		metros?: Array<string>;
		states?: Array<string>;
	};
	'followersV2.draftFilters': {
		description: string;
	};
	'followersV2.getJob': {
		/** Job ID */
		jobID: string;
	};
	'followersV2.listFilters': Record<string, never>;
	'followersV2.listResults': {
		/** Job ID */
		jobID: string;
		/** Offset */
		offset?: number;
		/** Page size (max 500) */
		limit?: number;
	};
	'followersV2.start': {
		/** Idempotency key - if a job with this key already exists for this account, the existing job is returned as-is */
		idempotencyKey?: string;
		companyUrl: string;
		countries?: Array<string>;
		departments?: Array<string>;
		/** ICPFilters takes any filter from GET /v2/company-followers/filters, by LinkedIn id (or free text for titles), with exclude to drop a value. */
		icpFilters?: Array<LeadsforgeFollowersICPFilterInput>;
		jobTitles?: Array<string>;
		levels?: Array<string>;
		/** Limit is required: credits are reserved up front, so Leadsforge does not guess "all followers" into a 50k-sized reservation. */
		limit: number;
		states?: Array<string>;
	};
	'lookalikes.listDepartments': Record<string, never>;
	'lookalikes.listEmployeeRanges': Record<string, never>;
	'lookalikes.listFundingStages': Record<string, never>;
	'lookalikes.listLocations': Record<string, never>;
	'lookalikes.listSeniorities': Record<string, never>;
	'lookalikes.preview': {
		/** One of b2b, b2c, b2g, ecommerce, media, service-provider, mobile, saas. */
		categories?: Array<string>;
		/** Company domains without scheme or path, e.g. salesforge.ai. */
		domains: Array<string>;
		/** Values from GET /lookalikes/filters/employee-ranges. */
		employeeRanges?: Array<string>;
		/** One of seed, angel, venture, debt_financing, series_a ... series_h, other. */
		fundingStages?: Array<string>;
		/** Country codes and region IDs from GET /lookalikes/filters/locations. */
		locations?: Array<LeadsforgeCompanyLookalikesLocationInput>;
	};
	'lookalikes.search': {
		/** Idempotency key - remembered for 10 minutes per account; a retry with the same key returns the original result without charging credits again. Use a new key for each distinct request */
		idempotencyKey?: string;
		/** One of b2b, b2c, b2g, ecommerce, media, service-provider, mobile, saas. */
		categories?: Array<string>;
		/** Company domains without scheme or path, e.g. salesforge.ai. */
		domains: Array<string>;
		/** Values from GET /lookalikes/filters/employee-ranges. */
		employeeRanges?: Array<string>;
		/** One of seed, angel, venture, debt_financing, series_a ... series_h, other. */
		fundingStages?: Array<string>;
		/** Country codes and region IDs from GET /lookalikes/filters/locations. */
		locations?: Array<LeadsforgeCompanyLookalikesLocationInput>;
		page: number;
		pageSize: number;
	};
	'maps.getJob': {
		/** Job ID */
		jobID: string;
	};
	'maps.getOwnerJob': {
		/** Job ID */
		jobID: string;
	};
	'maps.listCategories': Record<string, never>;
	'maps.listJobs': {
		/** Offset */
		offset?: number;
		/** Page size (max 100) */
		limit: number;
		/** Filter by status */
		status?: 'in_progress' | 'completed' | 'failed' | 'no_results';
		/** Filter by your clientRequestID */
		clientRequestID?: string;
		/** Created-at lower bound (RFC3339) */
		from?: string;
		/** Created-at upper bound (RFC3339) */
		to?: string;
	};
	'maps.listOwnerJobs': {
		/** Offset */
		offset?: number;
		/** Page size (max 100) */
		limit: number;
		/** Filter by status */
		status?: 'in_progress' | 'completed' | 'failed' | 'no_results';
		/** Filter by your clientRequestID */
		clientRequestID?: string;
		/** Created-at lower bound (RFC3339) */
		from?: string;
		/** Created-at upper bound (RFC3339) */
		to?: string;
	};
	'maps.listOwnerResults': {
		/** Job ID */
		jobID: string;
		/** Offset */
		offset?: number;
		/** Page size (max 200, default 50) */
		limit?: number;
	};
	'maps.listResults': {
		/** Job ID */
		jobID: string;
		/** Offset (max 5000) */
		offset?: number;
		/** Page size (max 200, default 50) */
		limit?: number;
	};
	'maps.startOwnerEnrichment': {
		businessIDs: string[];
		searchJobID: string;
		maxResults: number;
		wantEmail?: boolean;
		wantPhone?: boolean;
		clientRequestID?: string;
		idempotencyKey?: string;
	};
	'maps.startSearch': {
		/** Idempotency key - if a job with this key already exists in your account, the existing job is returned as is; use a new key to start a new job */
		idempotencyKey?: string;
		/** Categories restrict results to Google Maps categories (GET /maps-discovery/filters/categories). Without keywords, a value that is not a Google category is searched as a keyword; with keywords it is rejected with 400. */
		categories?: Array<string>;
		clientRequestID?: string;
		/** Keywords are free-text Google Maps searches; every place Google returns for them is kept. At least one keyword or category is required. */
		keywords?: Array<string>;
		language?: string;
		/** Lat is the latitude of the search center. Send it explicitly: an omitted value is read as 0. */
		lat: number;
		limit: number;
		/** Lng is the longitude of the search center. Send it explicitly: an omitted value is read as 0. */
		lng: number;
		/** RadiusKm is the search radius in kilometres, greater than 0 and at most 500. */
		radiusKm: number;
	};
	'salesNavigator.count': {
		salesnavUrl: string;
	};
	'salesNavigator.getJob': {
		/** Job ID */
		jobID: string;
	};
	'salesNavigator.start': {
		/** Idempotency key - if a job with this key already exists for this account, the existing job is returned as-is */
		idempotencyKey?: string;
		limit: number;
		salesnavUrl: string;
	};
	'search.countPeople': {
		companyBusinessModels?: LeadsforgeIncludeExcludeFilterInput;
		companyDomains?: LeadsforgeIncludeExcludeFilterInput;
		companyEmployeeNumberRange?: LeadsforgeMinMaxFilterInput;
		companyFoundedYearRange?: LeadsforgeMinMaxFilterInput;
		companyFundingRounds?: LeadsforgeIncludeExcludeFilterInput;
		companyIDs?: LeadsforgeIncludeExcludeFilterInput;
		companyIndustries?: LeadsforgeIncludeExcludeFilterInput;
		companyKeywords?: LeadsforgeIncludeExcludeAllFilterInput;
		companyLocations?: LeadsforgeIncludeExcludeFilterInput;
		companyNames?: LeadsforgeIncludeExcludeFilterInput;
		companyNiches?: LeadsforgeIncludeExcludeFilterInput;
		/** CompanyRequired true returns only people with a known company. */
		companyRequired?: boolean;
		companyRevenueRanges?: Array<LeadsforgeRevenueCategoryInput>;
		companyTechnologies?: LeadsforgeAnyAllFilterInput;
		companyTypes?: LeadsforgeIncludeExcludeFilterInput;
		companyYearsInBusinessRange?: LeadsforgeMinMaxFilterInput;
		leadDepartments?: LeadsforgeIncludeExcludeFilterInput;
		leadIDs?: LeadsforgeIncludeExcludeFilterInput;
		leadJobTitles?: LeadsforgeJobTitleFilterInput;
		leadLanguages?: LeadsforgeLanguageFilterInput;
		leadLocations?: LeadsforgeIncludeExcludeFilterInput;
		leadSeniorities?: LeadsforgeIncludeExcludeFilterInput;
		leadTenure?: LeadsforgeMinMaxFilterInput;
		/** MaxContactsPerCompany caps the people returned per company, up to 100; 0 or absent means no cap. */
		maxContactsPerCompany?: number;
	};
	'search.findPeople': {
		/** Cursor from the previous page */
		cursor?: string;
		companyBusinessModels?: LeadsforgeIncludeExcludeFilterInput;
		companyDomains?: LeadsforgeIncludeExcludeFilterInput;
		companyEmployeeNumberRange?: LeadsforgeMinMaxFilterInput;
		companyFoundedYearRange?: LeadsforgeMinMaxFilterInput;
		companyFundingRounds?: LeadsforgeIncludeExcludeFilterInput;
		companyIDs?: LeadsforgeIncludeExcludeFilterInput;
		companyIndustries?: LeadsforgeIncludeExcludeFilterInput;
		companyKeywords?: LeadsforgeIncludeExcludeAllFilterInput;
		companyLocations?: LeadsforgeIncludeExcludeFilterInput;
		companyNames?: LeadsforgeIncludeExcludeFilterInput;
		companyNiches?: LeadsforgeIncludeExcludeFilterInput;
		/** CompanyRequired true returns only people with a known company. */
		companyRequired?: boolean;
		companyRevenueRanges?: Array<LeadsforgeRevenueCategoryInput>;
		companyTechnologies?: LeadsforgeAnyAllFilterInput;
		companyTypes?: LeadsforgeIncludeExcludeFilterInput;
		companyYearsInBusinessRange?: LeadsforgeMinMaxFilterInput;
		leadDepartments?: LeadsforgeIncludeExcludeFilterInput;
		leadIDs?: LeadsforgeIncludeExcludeFilterInput;
		leadJobTitles?: LeadsforgeJobTitleFilterInput;
		leadLanguages?: LeadsforgeLanguageFilterInput;
		leadLocations?: LeadsforgeIncludeExcludeFilterInput;
		leadSeniorities?: LeadsforgeIncludeExcludeFilterInput;
		leadTenure?: LeadsforgeMinMaxFilterInput;
		limit?: number;
		/** MaxContactsPerCompany caps the people returned per company, up to 100; 0 or absent means no cap. */
		maxContactsPerCompany?: number;
	};
	'search.listCompanyTypes': Record<string, never>;
	'search.listDepartments': Record<string, never>;
	'search.listFundingTypes': Record<string, never>;
	'search.listIndustries': {
		/** Search query */
		search?: string;
		/** Offset */
		offset?: number;
		/** Limit (1-100) */
		limit: number;
	};
	'search.listRevenueRanges': Record<string, never>;
	'search.listSeniorities': Record<string, never>;
	'search.suggestLocations': {
		/** Location string to resolve (e.g. Cataluna, Spain) */
		search?: string;
		/** Max suggestions (max 25) */
		limit?: number;
	};
};

export type LeadsforgeOperationOutputs = {
	'account.getBalance': LeadsforgeCreditBalanceResponse;
	'enrichment.findEmail': LeadsforgeSyncEnrichmentResponse;
	'enrichment.findPhone': LeadsforgeSyncEnrichmentResponse;
	'enrichment.getJob': LeadsforgeEnrichmentJobResponse;
	'enrichment.listJobs': LeadsforgeEnrichmentJobsListResponse;
	'enrichment.listResults': LeadsforgeEnrichmentJobResultsResponse;
	'enrichment.startEmails': LeadsforgeEnrichmentJobResponse & {
		idempotencyKey?: string;
	};
	'enrichment.startLinkedIn': LeadsforgeEnrichmentJobResponse & {
		idempotencyKey?: string;
	};
	'enrichment.startPhones': LeadsforgeEnrichmentJobResponse & {
		idempotencyKey?: string;
	};
	'followers.getJob': LeadsforgeCompanyFollowersJobResponse;
	'followers.listCountries': LeadsforgeFollowersCountriesResponse;
	'followers.listDepartments': LeadsforgeFollowersDepartmentsResponse;
	'followers.listJobTitles': LeadsforgeFollowersJobTitlesResponse;
	'followers.listJobs': LeadsforgeCompanyFollowersJobsListResponse;
	'followers.listLevels': LeadsforgeFollowersLevelsResponse;
	'followers.listMetros': LeadsforgeFollowersMetrosResponse;
	'followers.listResults': LeadsforgeCompanyFollowersResultsResponse;
	'followers.listStates': LeadsforgeFollowersStatesResponse;
	'followers.start': LeadsforgeCompanyFollowersJobResponse & {
		idempotencyKey?: string;
	};
	'followersV2.draftFilters': LeadsforgeCompanyFollowersFiltersDraftResponse;
	'followersV2.getJob': LeadsforgeFollowersV2JobResponse;
	'followersV2.listFilters': LeadsforgeCompanyFollowersCatalogResponse;
	'followersV2.listResults': LeadsforgeFollowersV2ResultsResponse;
	'followersV2.start': LeadsforgeFollowersV2JobResponse & {
		idempotencyKey?: string;
	};
	'lookalikes.listDepartments': LeadsforgeDepartmentsResponse;
	'lookalikes.listEmployeeRanges': LeadsforgeEmployeeRangesResponse;
	'lookalikes.listFundingStages': LeadsforgeFundingStagesResponse;
	'lookalikes.listLocations': LeadsforgeLookalikesLocationsResponse;
	'lookalikes.listSeniorities': LeadsforgeSenioritiesResponse;
	'lookalikes.preview': LeadsforgeLookalikesPreviewResponse;
	'lookalikes.search': LeadsforgeLookalikesSearchResponse & {
		idempotencyKey?: string;
	};
	'maps.getJob': LeadsforgeMapsSearchJobResponse;
	'maps.getOwnerJob': LeadsforgeMapsOwnerJobResponse;
	'maps.listCategories': LeadsforgeMapsCategoriesResponse;
	'maps.listJobs': LeadsforgeMapsSearchJobsListResponse;
	'maps.listOwnerJobs': LeadsforgeMapsOwnerJobsListResponse;
	'maps.listOwnerResults': LeadsforgeMapsOwnerJobResultsResponse;
	'maps.listResults': LeadsforgeMapsSearchJobResultsResponse;
	'maps.startOwnerEnrichment': LeadsforgeMapsOwnerJobResponse & {
		idempotencyKey?: string;
	};
	'maps.startSearch': LeadsforgeMapsSearchJobResponse & {
		idempotencyKey?: string;
	};
	'salesNavigator.count': LeadsforgeSalesNavCountResponse;
	'salesNavigator.getJob': LeadsforgeSalesNavJobResponse;
	'salesNavigator.start': LeadsforgeSalesNavJobResponse & {
		idempotencyKey?: string;
	};
	'search.countPeople': LeadsforgeSearchCountResponse;
	'search.findPeople': LeadsforgeSearchPeopleResponse;
	'search.listCompanyTypes': Array<LeadsforgeSearchCompanyType>;
	'search.listDepartments': LeadsforgeDepartmentsResponse;
	'search.listFundingTypes': Array<LeadsforgeFundingTypeResponse>;
	'search.listIndustries': Array<LeadsforgeSearchIndustry>;
	'search.listRevenueRanges': LeadsforgeSearchRevenueRangesResponse;
	'search.listSeniorities': LeadsforgeSenioritiesResponse;
	'search.suggestLocations': LeadsforgeLocationSuggestionsResponse;
};
