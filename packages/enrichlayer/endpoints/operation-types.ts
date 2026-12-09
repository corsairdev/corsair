// Generated from EnrichLayer's OpenAPI spec (https://enrichlayer.com/docs/api/v2/openapi.json,
// fetched 2026-12-09); enrichlayer-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type EnrichLayerJsonValue =
	| null
	| boolean
	| number
	| string
	| EnrichLayerJsonValue[]
	| { [key: string]: EnrichLayerJsonValue | undefined };

export const ENRICHLAYER_OPERATION_IDS = [
	'companies.findByName',
	'companies.findLogos',
	'companies.get',
	'companies.getPicture',
	'companies.resolve',
	'companies.resolveId',
	'companies.search',
	'credits.get',
	'emails.checkDisposable',
	'emails.findCandidates',
	'emails.findPersonal',
	'emails.validate',
	'employees.count',
	'employees.findByRole',
	'employees.list',
	'employees.search',
	'jobs.count',
	'jobs.get',
	'jobs.list',
	'people.get',
	'people.getPicture',
	'people.identify',
	'people.resolve',
	'people.resolveByEmail',
	'people.resolveByPhone',
	'people.search',
	'phones.findPersonal',
	'schools.get',
] as const;

export type EnrichLayerOperationId = (typeof ENRICHLAYER_OPERATION_IDS)[number];

export type EnrichLayerAccomplishmentOrg = {
	starts_at?: EnrichLayerDate | null;
	ends_at?: EnrichLayerDate | null;
	org_name?: string | null;
	title?: string | null;
	description?: string | null;
};

export type EnrichLayerAcquiredCompany = {
	/** Company Profile URL of company that was involved */
	linkedin_profile_url?: string | null;
	/** Crunchbase Profile URL of company that was involved */
	crunchbase_profile_url?: string | null;
	/** Date by which this event was announced */
	announced_date?: EnrichLayerDate | null;
	/** Price of acquisition */
	price?: number | null;
};

export type EnrichLayerAcquisition = {
	acquired?: Array<EnrichLayerAcquiredCompany> | null;
	acquired_by?: EnrichLayerAcquisitor | null;
};

export type EnrichLayerAcquisitor = {
	/** Company Profile URL of company that was involved */
	linkedin_profile_url?: string | null;
	/** Crunchbase Profile URL of company that was involved */
	crunchbase_profile_url?: string | null;
	/** Date by which this event was announced */
	announced_date?: EnrichLayerDate | null;
	/** Price of acquisition */
	price?: number | null;
};

export type EnrichLayerActivity = {
	title?: string | null;
	link?: string | null;
	activity_status?: string | null;
};

export type EnrichLayerAffiliatedCompany = {
	name?: string | null;
	link?: string | null;
	industry?: string | null;
	location?: string | null;
};

export type EnrichLayerArticle = {
	title?: string | null;
	link?: string | null;
	published_date?: EnrichLayerDate | null;
	author?: string | null;
	image_url?: string | null;
};

export type EnrichLayerCertification = {
	starts_at?: EnrichLayerDate | null;
	ends_at?: EnrichLayerDate | null;
	/** Name of the course or program. */
	name?: string | null;
	license_number?: string | null;
	display_source?: string | null;
	/** The organisation body issuing this certificate. */
	authority?: string | null;
	url?: string | null;
};

export type EnrichLayerCompanyDetails = {
	/** Crunchbase Profile URL of the company */
	crunchbase_profile_url?: string | null;
	/** IPO status of the company */
	ipo_status?: string | null;
	/** A measure of prominence of this company by Crunchbase */
	crunchbase_rank?: number | null;
	/** Date of founding */
	founding_date?: EnrichLayerDate | null;
	/** Status of the company's operational status */
	operating_status?: string | null;
	/** Type of company */
	company_type?: string | null;
	/** General contact email of the company */
	contact_email?: string | null;
	/** General contact number of the company */
	phone_number?: string | null;
	/** ID of the company's official Facebook account */
	facebook_id?: string | null;
	/** ID of the company's official Twitter account */
	twitter_id?: string | null;
	/** Total rounds of funding that this company has raised */
	number_of_funding_rounds?: number | null;
	/** Total venture capital raised by this company */
	total_funding_amount?: number | null;
	/** Stock symbol of this public company */
	stock_symbol?: string | null;
	/** The date by which this public company went public */
	ipo_date?: EnrichLayerDate | null;
	/** Total lead investors */
	number_of_lead_investors?: number | null;
	/** Total investors */
	number_of_investors?: number | null;
	/** The total amount of funds raised (by this VC firm) to be deployed as subsidiary investments (applicable only for VC firms) */
	total_fund_raised?: number | null;
	/** Total investments made by this VC firm (applicable only for VC firms) */
	number_of_investments?: number | null;
	/** Total investments that was led by this VC firm (applicable only for VC firms) */
	number_of_lead_investments?: number | null;
	/** Total exits by this VC (applicable only for VC firms) */
	number_of_exits?: number | null;
	/** Total companies acquired by this company */
	number_of_acquisitions?: number | null;
};

export type EnrichLayerCompanyIDLookupResult = {
	/** The unique vanity ID of the profile. */
	vanity_id?: string | null;
};

export type EnrichLayerCompanyLocation = {
	country?: string | null;
	city?: string | null;
	postal_code?: string | null;
	line_1?: string | null;
	is_hq?: boolean | null;
	state?: string | null;
};

export type EnrichLayerCompanyResult = {
	/** The Profile URL of the company */
	linkedin_profile_url?: string | null;
	/** If `enrich_profiles=enrich` is specified, the company's entire profile is returned. Otherwise this field will return `null`. */
	profile?: EnrichLayerLinkedinCompany | null;
	/** ISO 8601 timestamp since the enriched profile was last retrieved. */
	last_updated?: string | null;
};

export type EnrichLayerCompanySearchResult = {
	/** A list of CompanyResult objects. */
	results?: Array<EnrichLayerCompanyResult> | null;
	/** The URL to the next page of search results. This will be null for the final page. */
	next_page?: string | null;
	/** Total number of results found. Not filtered by freshness, as `use_cache=if-recent` only affects served results, not the count calculation. */
	total_result_count?: number | null;
};

export type EnrichLayerCompanyType = string;

export type EnrichLayerCompanyUpdate = {
	/** The URL for which the post links out to */
	article_link?: string | null;
	/** The URL to the image to the post (if it exists) */
	image?: string | null;
	posted_on?: EnrichLayerDate | null;
	/** The body of the update */
	text?: string | null;
	/** The total likes a post has received */
	total_likes?: number | null;
};

export type EnrichLayerCompanyUrlEnrichResult = {
	/** The profile URL */
	url?: string | null;
	profile?: EnrichLayerLinkedinCompany | null;
	/** ISO 8601 timestamp since the enriched profile was last retrieved. */
	last_updated?: string | null;
};

export type EnrichLayerCourse = {
	/** Name of the course */
	name?: string | null;
	/** The numerical representation of the course */
	number?: string | null;
};

export type EnrichLayerCreditBalance = {
	/** Your current credit(s) */
	credit_balance?: number | null;
};

export type EnrichLayerDate = {
	day?: number | null;
	month?: number | null;
	year?: number | null;
};

export type EnrichLayerDisposableEmail = {
	/** Returns a boolean value of the disposable nature of the given email address */
	is_disposable_email?: boolean | null;
	/** Returns a boolean value of the free status of the given email address */
	is_free_email?: boolean | null;
};

export type EnrichLayerEducation = {
	starts_at?: EnrichLayerDate | null;
	ends_at?: EnrichLayerDate | null;
	/** The field of study that the user majored in. */
	field_of_study?: string | null;
	/** The degree that the user obtained. */
	degree_name?: string | null;
	/** The school that the user attended. */
	school?: string | null;
	/** The school's profile URL. If present, could be used with School Profile Endpoint for more info. */
	school_linkedin_profile_url?: string | null;
	/** The school's profile URL on Facebook. */
	school_facebook_profile_url?: string | null;
	/** Description of the education. */
	description?: string | null;
	/** URL of the logo of the organisation. */
	logo_url?: string | null;
	/** The grade that the user obtained. */
	grade?: string | null;
	/** The activities and societies that the user participated in. */
	activities_and_societies?: string | null;
};

export type EnrichLayerEmployee = {
	/** Profile URL of the employee. */
	profile_url?: string | null;
	/** Enriched profile data of the employee. */
	profile?: EnrichLayerPublicPerson | null;
	/** ISO 8601 timestamp since the enriched profile was last retrieved. */
	last_updated?: string | null;
};

export type EnrichLayerEmployeeCount = {
	/** The retrieved value of employee count of this company. This value does not respect `employement_status` parameter. It will always return the curent employee count of this company. This value is derived from the number of employees listed on the company profile. */
	estimated_employee_count?: number | null;
	/** The total number of employees found for this company. This value is derived from the aggregation of employees whose work experience matches the provided input parameter. */
	verified_employee_count?: number | null;
};

export type EnrichLayerEmployeeList = {
	/** A list of employee profiles (if enriched) and their associated profile URL. */
	employees?: Array<EnrichLayerEmployee> | null;
	/** The API URI that will lead to the next page of results. This will be null for the final page. */
	next_page?: string | null;
};

export type EnrichLayerExit = {
	/** Profile URL of the company that has exited */
	linkedin_profile_url?: string | null;
	/** Crunchbase Profile URL of the company that has exited */
	crunchbase_profile_url?: string | null;
	/** Name of the company */
	name?: string | null;
};

export type EnrichLayerExperience = {
	starts_at?: EnrichLayerDate | null;
	ends_at?: EnrichLayerDate | null;
	/** The company's display name. */
	company?: string | null;
	/** The company's profile URL. If present, could be used with Company Profile Endpoint for more info. */
	company_linkedin_profile_url?: string | null;
	/** The company's profile URL on Facebook. */
	company_facebook_profile_url?: string | null;
	title?: string | null;
	description?: string | null;
	location?: string | null;
	/** URL of the logo of the organisation. */
	logo_url?: string | null;
};

export type EnrichLayerFunding = {
	/** Type of funding */
	funding_type?: string | null;
	/** Amount of money raised */
	money_raised?: number | null;
	/** Date of announcement */
	announced_date?: EnrichLayerDate | null;
	/** Number of investors in this round */
	number_of_investor?: number | null;
	investor_list?: Array<EnrichLayerInvestor> | null;
};

export type EnrichLayerHonourAward = {
	/** Title of the honour/award. */
	title?: string | null;
	/** The organisation body issuing this honour/award. */
	issuer?: string | null;
	/** Date that this honour/awared was issued. */
	issued_on?: EnrichLayerDate | null;
	/** Description of the honour/award. */
	description?: string | null;
};

export type EnrichLayerInferredSalary = {
	min?: number | null;
	max?: number | null;
};

export type EnrichLayerInvestor = {
	/** Profile URL of investor */
	linkedin_profile_url?: string | null;
	/** Name of investor */
	name?: string | null;
	/** Type of investor */
	type?: string | null;
};

export type EnrichLayerJobCompany = {
	/** The name of the company. */
	name?: string | null;
	/** The Company Profile URL of the job posting company. */
	url?: string | null;
	/** The URL to the logo of this company. */
	logo?: string | null;
};

export type EnrichLayerJobListCount = {
	count?: number | null;
};

export type EnrichLayerJobListEntry = {
	/** The name of the company that posted this job. */
	company?: string | null;
	/** The Company Profile URL that posted this job. */
	company_url?: string | null;
	/** Job title of the posted job. */
	job_title?: string | null;
	/** Job Profile URL. You can fetch details about this job using this URL via the [Job Profile API Endpoint](https://enrichlayer.com/docs/api/v2/jobs-api/job-profile). */
	job_url?: string | null;
	/** The date that this job was listed. */
	list_date?: string | null;
	/** The job location. */
	location?: string | null;
};

export type EnrichLayerJobListPage = {
	job?: Array<EnrichLayerJobListEntry> | null;
	next_page_no?: number | null;
	/** The URL to the next page of results. This will be null for the final page. */
	next_page_api_url?: string | null;
	previous_page_no?: number | null;
	/** The URL to the previous page of results. This will be null for the first page. */
	previous_page_api_url?: string | null;
};

export type EnrichLayerJobLocation = {
	/** Full country name. */
	country?: string | null;
	/** Region. */
	region?: string | null;
	/** The city for the job. */
	city?: string | null;
	/** Postal code of the business location for the job. */
	postal_code?: string | null;
	/** Latitude coordinates of the business location for the job. */
	latitude?: number | null;
	/** Longitude coordinates of the business location for the job. */
	longitude?: number | null;
	/** Street address of the business location for the job. */
	street?: string | null;
};

export type EnrichLayerJobProfile = {
	/** The internal ID representation of this job. */
	linkedin_internal_id?: string | null;
	/** Description of the posted job. */
	job_description?: string | null;
	/** The URL to apply for this job. Will return `null` when a job is no longer accepting applications. */
	apply_url?: string | null;
	/** Title of the posted job. */
	title?: string | null;
	location?: EnrichLayerJobLocation | null;
	company?: EnrichLayerJobCompany | null;
	/** The seniority level for this role. */
	seniority_level?: string | null;
	/** A list of industries that the company which posted this job lies in. */
	industry?: Array<string> | null;
	/** Type of employment. */
	employment_type?: string | null;
	/** A list of job functions that this role is expected to cover. */
	job_functions?: Array<string> | null;
	/** Total applicants for this job so far. */
	total_applicants?: number | null;
};

export type EnrichLayerLanguage = {
	/** Name of the language. */
	name?: string | null;
	/** Proficiency level of the user in the language. Possible values: - `ELEMENTARY` (Elementary proficiency) - `LIMITED_WORKING` (Limited working proficiency) - `PROFESSIONAL_WORKING` (Professional working proficiency) - `FULL_PROFESSIONAL` (Full professional proficiency) - `NATIVE_OR_BILINGUAL`… */
	proficiency?: string | null;
};

export type EnrichLayerLinkedinCompany = {
	/** Internal and immutable ID of this Company profile. */
	linkedin_internal_id?: string | null;
	/** A textual description of the company. */
	description?: string | null;
	/** The URL of the company's website. */
	website?: string | null;
	/** The `industry` attribute, found in a Company profile, describes the industry in which the company operates. The value of this attribute is an enumerator. [See the full list of possible values for this attribute](https://enrichlayer.com/docs/guides/industry-values). */
	industry?: string | null;
	/** Sequenced range of company head count */
	company_size?: Array<number | null> | null;
	/** The size of the company. */
	company_size_on_linkedin?: number | null;
	hq?: EnrichLayerCompanyLocation | null;
	/** Possible values: `EDUCATIONAL`: Educational Institution `GOVERNMENT_AGENCY`: Government Agency `NON_PROFIT` : Nonprofit `PARTNERSHIP` : Partnership `PRIVATELY_HELD`: Privately Held `PUBLIC_COMPANY`: Public Company `SELF_EMPLOYED`: Self-Employed `SELF_OWNED`: Sole Proprietorship */
	company_type?: EnrichLayerCompanyType | null;
	/** The year the company was founded. */
	founded_year?: number | null;
	/** A list of specialities. */
	specialities?: Array<string> | null;
	locations?: Array<EnrichLayerCompanyLocation> | null;
	/** The name of the company. */
	name?: string | null;
	/** A short, catchy phrase that represents the company's mission or brand. */
	tagline?: string | null;
	/** A unique numerical identifier for the company. */
	universal_name_id?: string | null;
	/** The URL of the company's profile picture. */
	profile_pic_url?: string | null;
	/** The URL of the company's background cover image. */
	background_cover_image_url?: string | null;
	/** Unique identifier used for search operations. */
	search_id?: string | null;
	similar_companies?: Array<EnrichLayerSimilarCompany> | null;
	affiliated_companies?: Array<EnrichLayerAffiliatedCompany> | null;
	/** A list of post updates made by the company. This field is not guaranteed to be returned. Do not rely on this attribute in production. */
	updates?: Array<EnrichLayerCompanyUpdate> | null;
	/** The number of followers the company has. */
	follower_count?: number | null;
	acquisitions?: EnrichLayerAcquisition | null;
	exit_data?: Array<EnrichLayerExit> | null;
	/** Company extra when `extra=include` */
	extra?: EnrichLayerCompanyDetails | null;
	/** Company Funding data when `funding_data=include` */
	funding_data?: Array<EnrichLayerFunding> | null;
	/** The `categories` attribute is fetched from the company's Crunchbase profile. Values for this attribute are free-form text, and there is no exhaustive list of categories. Consider the categories attribute as "hints" regarding the products or services offered by the company. */
	categories?: Array<string> | null;
	customer_list?: Array<string> | null;
	/** Profile metadata. */
	meta?: EnrichLayerProfileMeta | null;
};

export type EnrichLayerLinkedinSchool = {
	/** Internal and immutable ID of this Company profile. */
	linkedin_internal_id?: string | null;
	/** A textual description of the company. */
	description?: string | null;
	/** The URL of the company's website. */
	website?: string | null;
	/** The `industry` attribute, found in a Company profile, describes the industry in which the company operates. The value of this attribute is an enumerator. [See the full list of possible values for this attribute](https://enrichlayer.com/docs/guides/industry-values). */
	industry?: string | null;
	/** Sequenced range of company head count */
	company_size?: Array<number | null> | null;
	/** The size of the company. */
	company_size_on_linkedin?: number | null;
	hq?: EnrichLayerCompanyLocation | null;
	/** Possible values: `EDUCATIONAL`: Educational Institution `GOVERNMENT_AGENCY`: Government Agency `NON_PROFIT` : Nonprofit `PARTNERSHIP` : Partnership `PRIVATELY_HELD`: Privately Held `PUBLIC_COMPANY`: Public Company `SELF_EMPLOYED`: Self-Employed `SELF_OWNED`: Sole Proprietorship */
	company_type?: EnrichLayerCompanyType | null;
	/** The year the company was founded. */
	founded_year?: number | null;
	/** A list of specialities. */
	specialities?: Array<string> | null;
	locations?: Array<EnrichLayerCompanyLocation> | null;
	/** The name of the company. */
	name?: string | null;
	/** A short, catchy phrase that represents the company's mission or brand. */
	tagline?: string | null;
	/** A unique numerical identifier for the company. */
	universal_name_id?: string | null;
	/** The URL of the company's profile picture. */
	profile_pic_url?: string | null;
	/** The URL of the company's background cover image. */
	background_cover_image_url?: string | null;
	/** Unique identifier used for search operations. */
	search_id?: string | null;
	similar_companies?: Array<EnrichLayerSimilarCompany> | null;
	affiliated_companies?: Array<EnrichLayerAffiliatedCompany> | null;
	/** A list of post updates made by the company. This field is not guaranteed to be returned. Do not rely on this attribute in production. */
	updates?: Array<EnrichLayerCompanyUpdate> | null;
	/** The number of followers the company has. */
	follower_count?: number | null;
	/** Profile metadata. */
	meta?: EnrichLayerProfileMeta | null;
};

export type EnrichLayerPDLEmailResult = {
	/** A list of personal emails */
	emails?: Array<string> | null;
	/** A list of invalid personal emails */
	invalid_emails?: Array<string> | null;
};

export type EnrichLayerPatent = {
	/** Title of the patent. */
	title?: string | null;
	/** The organisation body that issued the patent. */
	issuer?: string | null;
	/** Date of patent issuance. */
	issued_on?: EnrichLayerDate | null;
	/** Description of the patent. */
	description?: string | null;
	/** Numerical representation that identifies the patent. */
	application_number?: string | null;
	/** Application number of the patent. */
	patent_number?: string | null;
	url?: string | null;
};

export type EnrichLayerPeopleAlsoViewed = {
	/** URL of the profile. Useable with Person profile endpoint */
	link?: string | null;
	name?: string | null;
	summary?: string | null;
	location?: string | null;
};

export type EnrichLayerPersonEndpointResponse = {
	/** The vanity identifier of the profile. */
	public_identifier?: string | null;
	/** A link to the user's profile picture. */
	profile_pic_url?: string | null;
	/** A background cover picture */
	background_cover_image_url?: string | null;
	/** First name of the user. */
	first_name?: string | null;
	/** Last name of the user. */
	last_name?: string | null;
	/** Full name of the user (`first_name` + `last_name`) */
	full_name?: string | null;
	/** Follower count for this profile */
	follower_count?: number | null;
	/** The title and company name of the user's current employment. */
	occupation?: string | null;
	/** The tagline written by the user for his profile. */
	headline?: string | null;
	/** A blurb (longer than the tagline) written by the user for his profile. */
	summary?: string | null;
	/** The user's full location string, which may include city, state, and country as represented on the source platform. */
	location_str?: string | null;
	/** The user's country of residence depicted by a 2-letter country code (ISO 3166-1 alpha-2). */
	country?: string | null;
	/** The user's country of residence, in English words. */
	country_full_name?: string | null;
	/** The city that the user is living at. */
	city?: string | null;
	/** The state that the user is living at. */
	state?: string | null;
	/** The user's list of historic work experiences. This data may be partial due to public access limitations on source platforms. */
	experiences?: Array<EnrichLayerExperience> | null;
	/** The user's list of education background. This data may be partial due to public access limitations on source platforms. */
	education?: Array<EnrichLayerEducation> | null;
	/** A list of languages that the user claims to be familiar with, and has added to his/her profile. Do note that we do not have the proficiency level as that data point is not available on a profile. */
	languages?: Array<string> | null;
	/** The user's list of languages along with their proficiency level. */
	languages_and_proficiencies?: Array<EnrichLayerLanguage> | null;
	/** List of noteworthy organizations that this user is part of. */
	accomplishment_organisations?: Array<EnrichLayerAccomplishmentOrg> | null;
	/** List of noteworthy publications that this user has partook in. */
	accomplishment_publications?: Array<EnrichLayerPublication> | null;
	/** List of noteworthy honours and awards that this user has won. */
	accomplishment_honors_awards?: Array<EnrichLayerHonourAward> | null;
	/** List of noteworthy patents won by this user. */
	accomplishment_patents?: Array<EnrichLayerPatent> | null;
	/** List of noteworthy courses partook by this user. */
	accomplishment_courses?: Array<EnrichLayerCourse> | null;
	/** List of noteworthy projects undertaken by this user. */
	accomplishment_projects?: Array<EnrichLayerProject> | null;
	/** List of noteworthy test scores accomplished by this user. */
	accomplishment_test_scores?: Array<EnrichLayerTestScore> | null;
	/** List of historic volunteer work experiences. */
	volunteer_work?: Array<EnrichLayerVolunteeringExperience> | null;
	/** List of noteworthy certifications accomplished by this user. */
	certifications?: Array<EnrichLayerCertification> | null;
	/** Total *count* of connections. */
	connections?: number | null;
	/** A list of other profiles closely related to this user. */
	people_also_viewed?: Array<EnrichLayerPeopleAlsoViewed> | null;
	/** List of recommendations made by other users about this profile. */
	recommendations?: Array<string> | null;
	/** A list of status activities. This field is not guaranteed to be returned. Do not rely on this attribute in production. */
	activities?: Array<EnrichLayerActivity> | null;
	/** A list of other profiles with similar names. */
	similarly_named_profiles?: Array<EnrichLayerSimilarProfile> | null;
	/** A list of content-based articles posted by this user. This field is not guaranteed to be returned. Do not rely on this attribute in production. */
	articles?: Array<EnrichLayerArticle> | null;
	/** A list of groups that this user is a part of. */
	groups?: Array<EnrichLayerPersonGroup> | null;
	/** A list of keyword-based skills that this user boasts of on his profile. */
	skills?: Array<string> | null;
	/** A salary range inferred from the user's current job title and company. */
	inferred_salary?: EnrichLayerInferredSalary | null;
	/** Gender of the user. */
	gender?: string | null;
	/** Birth date of the user. */
	birth_date?: EnrichLayerDate | null;
	/** Industry that the user works in. */
	industry?: string | null;
	/** A bundle of extra data on this user. */
	extra?: EnrichLayerPersonExtra | null;
	/** A list of interests that the user has. */
	interests?: Array<string> | null;
	/** A list of personal emails associated with this user. */
	personal_emails?: Array<string> | null;
	/** A list of personal mobile phone numbers associated with this user. */
	personal_numbers?: Array<string> | null;
	/** Profile metadata. */
	meta?: EnrichLayerProfileMeta | null;
};

export type EnrichLayerPersonExtra = {
	/** This profile's GitHub account. */
	github_profile_id?: string | null;
	/** This profile's Facebook account. */
	facebook_profile_id?: string | null;
	/** This profile's twitter account. */
	twitter_profile_id?: string | null;
	/** This account's website listed on his profile. */
	website?: string | null;
};

export type EnrichLayerPersonGroup = {
	/** The URL to the profile picture of this Group */
	profile_pic_url?: string | null;
	/** Name of group for which this user is in */
	name?: string | null;
	/** URL to the Group */
	url?: string | null;
};

export type EnrichLayerPersonLookupUrlEnrichResult = {
	/** The profile URL */
	url?: string | null;
	/** A measure of how similar the input name is to the name in the returned profile. Values can range from `0` to `1` , with `0` indicating no similarity and `1` implying high similarity. In cases where a current profile for comparison is not available in our dataset, the result may be `null`. */
	name_similarity_score?: number | null;
	/** A measure of how similar the input company name/domain is to the name/domain of past or present companies in the returned profile. The score ranges from `0` to `1` , with `0` signifying no similarity and `1` denoting high similarity. If a relevant profile is unavailable in our dataset for… */
	company_similarity_score?: number | null;
	/** A measure of how similar the input title is to the returned profile's past or present titles. Scores vary from `0` to `1` , where `0` means no similarity and `1` indicates high similarity. If a relevant profile for comparison isn't available in our dataset, a `null` result may occur. */
	title_similarity_score?: number | null;
	/** A measure of how similar the input location is to the returned profile's current location. The range is from `0` to `1` , with `0` representing no similarity and `1` signifying high similarity. If there isn't a relevant profile in our dataset for comparison, the score might be `null`. */
	location_similarity_score?: number | null;
	profile?: EnrichLayerPersonEndpointResponse | null;
	/** ISO 8601 timestamp since the enriched profile was last retrieved. */
	last_updated?: string | null;
};

export type EnrichLayerPersonResult = {
	/** The Profile URL of the person. We return URL-encoded version instead of raw UTF-8 version. For example, `https://www.linkedin.com/in/rodr%C3%ADguez/` instead of `https://www.linkedin.com/in/rodríguez/`. */
	linkedin_profile_url?: string | null;
	/** If `enrich_profiles=enrich` is specified, the person's entire profile is returned. Otherwise this field will return `null`. */
	profile?: EnrichLayerPublicPerson | null;
	/** ISO 8601 timestamp since the enriched profile was last retrieved. */
	last_updated?: string | null;
};

export type EnrichLayerPersonSearchResult = {
	/** A list of PersonResult objects */
	results?: Array<EnrichLayerPersonResult> | null;
	/** The URL to the next page of search results. This will be null for the final page. */
	next_page?: string | null;
	/** Total number of results found. Not filtered by freshness, as `use_cache=if-recent` only affects served results, not the count calculation. */
	total_result_count?: number | null;
};

export type EnrichLayerPersonalContactNumbers = {
	/** A list of contact numbers */
	numbers?: Array<string> | null;
};

export type EnrichLayerProfileMeta = {
	/** If a profile is classified as a thin profile, it means it doesn't contain enough data to be considered a full profile. */
	thin_profile?: boolean | null;
	/** ISO 8601 timestamp since the profile was last fetched. */
	last_updated?: string | null;
};

export type EnrichLayerProfilePicture = {
	/** A URL to the profile picture. */
	tmp_profile_pic_url?: string | null;
};

export type EnrichLayerProject = {
	starts_at?: EnrichLayerDate | null;
	ends_at?: EnrichLayerDate | null;
	/** Name of the project that has been or is currently being worked on. */
	title?: string | null;
	/** Description of the project. */
	description?: string | null;
	/** A web location related to the project. */
	url?: string | null;
};

export type EnrichLayerPublicPerson = {
	/** The vanity identifier of the profile. */
	public_identifier?: string | null;
	/** A link to the user's profile picture. */
	profile_pic_url?: string | null;
	/** A background cover picture */
	background_cover_image_url?: string | null;
	/** First name of the user. */
	first_name?: string | null;
	/** Last name of the user. */
	last_name?: string | null;
	/** Full name of the user (`first_name` + `last_name`) */
	full_name?: string | null;
	/** Follower count for this profile */
	follower_count?: number | null;
	/** The title and company name of the user's current employment. */
	occupation?: string | null;
	/** The tagline written by the user for his profile. */
	headline?: string | null;
	/** A blurb (longer than the tagline) written by the user for his profile. */
	summary?: string | null;
	/** The user's full location string, which may include city, state, and country as represented on the source platform. */
	location_str?: string | null;
	/** The user's country of residence depicted by a 2-letter country code (ISO 3166-1 alpha-2). */
	country?: string | null;
	/** The user's country of residence, in English words. */
	country_full_name?: string | null;
	/** The city that the user is living at. */
	city?: string | null;
	/** The state that the user is living at. */
	state?: string | null;
	/** The user's list of historic work experiences. This data may be partial due to public access limitations on source platforms. */
	experiences?: Array<EnrichLayerExperience> | null;
	/** The user's list of education background. This data may be partial due to public access limitations on source platforms. */
	education?: Array<EnrichLayerEducation> | null;
	/** A list of languages that the user claims to be familiar with, and has added to his/her profile. Do note that we do not have the proficiency level as that data point is not available on a profile. */
	languages?: Array<string> | null;
	/** The user's list of languages along with their proficiency level. */
	languages_and_proficiencies?: Array<EnrichLayerLanguage> | null;
	/** List of noteworthy organizations that this user is part of. */
	accomplishment_organisations?: Array<EnrichLayerAccomplishmentOrg> | null;
	/** List of noteworthy publications that this user has partook in. */
	accomplishment_publications?: Array<EnrichLayerPublication> | null;
	/** List of noteworthy honours and awards that this user has won. */
	accomplishment_honors_awards?: Array<EnrichLayerHonourAward> | null;
	/** List of noteworthy patents won by this user. */
	accomplishment_patents?: Array<EnrichLayerPatent> | null;
	/** List of noteworthy courses partook by this user. */
	accomplishment_courses?: Array<EnrichLayerCourse> | null;
	/** List of noteworthy projects undertaken by this user. */
	accomplishment_projects?: Array<EnrichLayerProject> | null;
	/** List of noteworthy test scores accomplished by this user. */
	accomplishment_test_scores?: Array<EnrichLayerTestScore> | null;
	/** List of historic volunteer work experiences. */
	volunteer_work?: Array<EnrichLayerVolunteeringExperience> | null;
	/** List of noteworthy certifications accomplished by this user. */
	certifications?: Array<EnrichLayerCertification> | null;
	/** Total *count* of connections. */
	connections?: number | null;
	/** A list of other profiles closely related to this user. */
	people_also_viewed?: Array<EnrichLayerPeopleAlsoViewed> | null;
	/** List of recommendations made by other users about this profile. */
	recommendations?: Array<string> | null;
	/** A list of status activities. This field is not guaranteed to be returned. Do not rely on this attribute in production. */
	activities?: Array<EnrichLayerActivity> | null;
	/** A list of other profiles with similar names. */
	similarly_named_profiles?: Array<EnrichLayerSimilarProfile> | null;
	/** A list of content-based articles posted by this user. This field is not guaranteed to be returned. Do not rely on this attribute in production. */
	articles?: Array<EnrichLayerArticle> | null;
	/** A list of groups that this user is a part of. */
	groups?: Array<EnrichLayerPersonGroup> | null;
	/** A list of keyword-based skills that this user boasts of on his profile. */
	skills?: Array<string> | null;
};

export type EnrichLayerPublication = {
	/** Name of the Publication. */
	name?: string | null;
	/** The publishing organisation body. */
	publisher?: string | null;
	/** Date of Publication. */
	published_on?: EnrichLayerDate | null;
	/** Description of the Publication. */
	description?: string | null;
	/** URL of the Publication. */
	url?: string | null;
};

export type EnrichLayerReverseContactNumberResult = {
	/** Returns the closest match of the profile that belongs to this phone number. */
	linkedin_profile_url?: string | null;
	/** Returns the Twitter Profile URL that belongs to this phone number. */
	twitter_profile_url?: string | null;
	/** Returns the Facebook Profile URL that belongs to this phone number. */
	facebook_profile_url?: string | null;
};

export type EnrichLayerReverseEmailUrlEnrichResult = {
	/** Returns the closest match of the profile that belongs to this email address. */
	linkedin_profile_url?: string | null;
	/** Returns the Twitter Profile URL that belongs to this email address. */
	twitter_profile_url?: string | null;
	/** Returns the Facebook Profile URL that belongs to this email address. */
	facebook_profile_url?: string | null;
	url?: string | null;
	/** This metric quantifies the degree of resemblance between the queried profile and the retrieved one. Scores range from `0` (no similarity) to `1` (high similarity). In the event that our dataset lacks a pertinent profile for comparison, the assigned score might be `null`. */
	similarity_score?: number | null;
	backwards_compatibility_notes?: string | null;
	profile?: EnrichLayerPersonEndpointResponse | null;
	/** ISO 8601 timestamp since the enriched profile was last retrieved. */
	last_updated?: string | null;
};

export type EnrichLayerRoleSearchEnrichedResult = {
	/** Profile URL of the person that most closely matches the role */
	linkedin_profile_url?: string | null;
	profile?: EnrichLayerPersonEndpointResponse | null;
	/** ISO 8601 timestamp since the enriched profile was last retrieved. */
	last_updated?: string | null;
};

export type EnrichLayerSimilarCompany = {
	name?: string | null;
	link?: string | null;
	industry?: string | null;
	location?: string | null;
};

export type EnrichLayerSimilarProfile = {
	name?: string | null;
	link?: string | null;
	summary?: string | null;
	location?: string | null;
};

export type EnrichLayerTestScore = {
	/** Title of the course for which test score was derived from. */
	name?: string | null;
	/** Test score */
	score?: string | null;
	/** Date of test was assesed. */
	date_on?: EnrichLayerDate | null;
	/** Description of the test score. */
	description?: string | null;
};

export type EnrichLayerVolunteeringExperience = {
	starts_at?: EnrichLayerDate | null;
	ends_at?: EnrichLayerDate | null;
	/** Name of volunteer activity. */
	title?: string | null;
	cause?: string | null;
	/** The company's display name. */
	company?: string | null;
	/** The company's profile URL. If present, could be used with Company Profile Endpoint for more info. */
	company_linkedin_profile_url?: string | null;
	description?: string | null;
	/** URL of the logo of the organisation. */
	logo_url?: string | null;
};

export type EnrichLayerOperationInputs = {
	'companies.findByName': {
		/** Company name to search for. */
		q: string;
	};
	'companies.findLogos': {
		/** Company name or domain to search for. */
		q: string;
	};
	'companies.get': {
		/** URL Company Profile to crawl. */
		url: string;
		/** Appends categories data of this company. Default value is `"exclude"`. The other acceptable value is `"include"`, which will include these categories (if available) for `1` extra credit. */
		categories?: 'exclude' | 'include';
		/** Returns a list of funding rounds that this company has received. Default value is `"exclude"`. The other acceptable value is `"include"`, which will include these categories (if available) for `1` extra credit. */
		funding_data?: 'exclude' | 'include';
		/** Returns a list of investment portfolio exits. Default value is `"exclude"`. The other acceptable value is `"include"`, which will include these categories (if available) for `1` extra credit. */
		exit_data?: 'exclude' | 'include';
		/** Provides further enriched data on acquisitions made by this company from external sources. Default value is `"exclude"`. The other acceptable value is `"include"`, which will include these acquisition data (if available) for `1` extra credit. */
		acquisitions?: 'exclude' | 'include';
		/** Enriches the Company Profile with extra details from external sources. Details include Crunchbase ranking, contact email, phone number, Facebook account, Twitter account, funding rounds and amount, IPO status, investor information, etc. Default value is `"exclude"`. The other acceptable value is… */
		extra?: 'exclude' | 'include';
		/** `if-present` - Fetches profile from cache regardless of age of profile. If profile is not available in cache, API will attempt to source profile externally. `if-recent` (Default) - API will make a best effort to return a fresh profile no older than 29 days. Costs an extra `1` credit on top of… */
		use_cache?: 'if-present' | 'if-recent';
		/** Tweaks the fallback behavior if an error arises from fetching a fresh profile. This parameter accepts the following values: * `on-error` (default value) - Fallback to reading the profile from cache if an error arises. * `never` - Do not ever read profile from cache. */
		fallback_to_cache?: 'on-error' | 'never';
		/** Tweak the behavior of the API to fetch the fresh profile. This parameter accepts the following values: * `force` - Force the API to fetch the fresh profile. Costs an extra `9` credits on top of the cost of the base endpoint. * `default` (default value) - Do not force the API to fetch the fresh… */
		live_fetch?: 'default' | 'force';
	};
	'companies.getPicture': {
		/** Profile URL of the company that you are trying to get the profile picture of. */
		company_profile_url: string;
	};
	'companies.resolve': {
		/** The location / region of company. ISO 3166-1 alpha-2 codes */
		company_location?: string;
		/** Company website or Company domain Requires either `company_domain` or `company_name` */
		company_domain?: string;
		/** Company Name Requires either `company_domain` or `company_name` */
		company_name?: string;
		/** Enrich the result with a cached profile of the lookup result. The valid values are: * `skip` (default): do not enrich the results with cached profile data * `enrich`: enriches the result with cached profile data Calling this API endpoint with this parameter would add 1 credit. If you require… */
		enrich_profile?: 'skip' | 'enrich';
	};
	'companies.resolveId': {
		/** The company's internal, immutable numeric ID. */
		id: string;
	};
	'companies.search': {
		/** Filter companies with an office based in this country. This parameter accepts a case-insensitive [Alpha-2 ISO3166 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). */
		country?: string;
		/** Filter companies with an office based in this region. A “region” in this context means “state,” “province,” or similar political division, depending on what country you’re querying. */
		region?: string;
		/** Filter companies based in cities matching the provided search expression. */
		city?: string;
		/** Filter companies of the provided type. Possible values: * `EDUCATIONAL`: Educational Institution * `GOVERNMENT_AGENCY`: Government Agency * `NON_PROFIT` : Nonprofit * `PARTNERSHIP` : Partnership * `PRIVATELY_HELD` : Privately Held * `PUBLIC_COMPANY` : Public Company * `SELF_EMPLOYED` :… */
		type?: string;
		/** Filter companies with a follower count of **more than** this value. */
		follower_count_min?: string;
		/** Filter companies with a follower count **less than** this value. */
		follower_count_max?: string;
		/** Filter companies with a name matching the provided search expression. */
		name?: string;
		/** Filter companies belonging to an `industry` that matches the provided search expression. The `industry` attribute, found in a Company profile, describes the primary industry in which the company operates. The value of this attribute is an enumerator. [See the full list of possible values for… */
		industry?: string;
		/** Filter companies that has an industry that matches the provided search expression as the primary industry. The `industry` attribute, found in a Company profile, describes the primary industry in which the company operates. The value of this attribute is an enumerator. [See the full list of… */
		primary_industry?: string;
		/** Filter companies that have a speciality that matches the provided search expression. Please note that we use the spelling `specialities` rather than `specialties` in this document. */
		specialities?: string;
		/** Filter companies based on their employee count category. This parameter will take precedence over `employee_count_min` and `employee_count_max` parameters. The valid values are: - `custom` (default): uses `employee_count_min` and `employee_count_max` parameters - `startup`: 1-10 employees -… */
		employee_count_category?: string;
		/** Filter companies with **at most** this many employees. */
		employee_count_max?: string;
		/** Filter companies with **at least** this many employees. */
		employee_count_min?: string;
		/** Filter companies with a description matching the provided search expression. */
		description?: string;
		/** Filter companies founded **after** this year. */
		founded_after_year?: string;
		/** Filter companies founded **before** this year. */
		founded_before_year?: string;
		/** Filter companies that have raised **at most** this much (USD) funding amount. */
		funding_amount_max?: string;
		/** Filter companies that have raised **at least** this much (USD) funding amount. */
		funding_amount_min?: string;
		/** Filter companies that have raised funding **after** this date. */
		funding_raised_after?: string;
		/** Filter companies that have raised funding **before** this date. */
		funding_raised_before?: string;
		/** A list of public identifiers (the identifying portion of the company’s profile URL). The target company’s identifier must be a member of this list. */
		public_identifier_in_list?: string;
		/** A list of public identifiers (the identifying portion of the company’s profile URL). The target company’s identifier must **not** be a member of this list. */
		public_identifier_not_in_list?: string;
		/** Filter companies with a domain name matching the provided search expression. */
		domain_name?: string;
		/** Results per request, from 1 to 100. */
		page_size: string;
		/** Get the company's complete profile data rather than just the URLs to their profiles. The completed page includes enriched profiles. The valid values are: - skip (default): lists company's profile url - enrich: include company's profile data in the list Calling this API endpoint with this… */
		enrich_profiles?: 'skip' | 'enrich';
		/** Define the freshness guarantee on the results returned. This parameter accepts the following values: if-present (default value) - Returns result as it is without any freshness guarantee if-recent - Will make a best effort to return results of profiles no older than 29 days. Costs 1 extra credit… */
		use_cache?: 'if-present' | 'if-recent';
		/** The token for fetching the next page of results. Take the value of the `next_token` query parameter from the `next_page` URL of the previous response. When this parameter is provided, the search query is restored from the token. Filter parameters are not applied to the search, but they must… */
		next_token?: string;
	};
	'credits.get': Record<string, never>;
	'emails.checkDisposable': {
		/** Email address to check */
		email: string;
	};
	'emails.findCandidates': {
		/** Full name of the person. */
		full_name?: string;
		/** First name of the person. */
		first_name?: string;
		/** Last name of the person. */
		last_name?: string;
		/** Company domain to scope the lookup. */
		domain: string;
		/** Maximum number of email candidates to return. */
		limit?: number;
	};
	'emails.findPersonal': {
		/** The Profile URL from which you wish to extract personal email addresses. Include only one of: `profile_url`, `twitter_profile_url`, or `facebook_profile_url`. */
		profile_url?: string;
		/** The Twitter/X Profile URL from which you wish to extract personal email addresses. Include only one of: `profile_url`, `twitter_profile_url`, or `facebook_profile_url`. */
		twitter_profile_url?: string;
		/** The Facebook Profile URL from which you wish to extract personal email addresses. Include only one of: `profile_url`, `twitter_profile_url`, or `facebook_profile_url`. */
		facebook_profile_url?: string;
		/** How to validate each email. Takes the following values: * `none` (default) - Do not perform email validation. * `fast` - Perform fast email validation (does not cost extra credit). * `precise` - Perform deliverability validation (costs 1 extra credit per email found). For backward-compatibility… */
		email_validation?: 'none' | 'fast' | 'precise';
		/** Results per request, from 1 to 10. */
		page_size: string;
	};
	'emails.validate': {
		/** Email address to validate. */
		email: string;
	};
	'employees.count': {
		/** URL of the Company Profile to target. */
		url: string;
		/** Include profiles that match the company name. The Employee Count Endpoint works by identifying individual profiles with work experience that provides an exact match to the Company Profile URL provided. Including this option also allows profiles with at least one work experience that exactly… */
		coy_name_match?: 'exclude' | 'include';
		/** Time travel back in time and fetch the employee count of a company at any particular date. This parameter takes an ISO8601 timestamp with the representation of "YYYY-MM-DD". Costs `1` extra credit on top of the base cost of the endpoint for users on the Growth or larger subscription. For all… */
		at_date?: string;
		/** `if-present`: The default behavior. Fetches data from cache regardless of age of profile. `if-recent`: API will make a best effort to return a fresh data no older than 29 days. Costs an extra 1 credit on top of the cost of the base endpoint. - Note: When `use_cache=if-recent`, the… */
		use_cache?: 'if-present' | 'if-recent';
		/** Option to include a retrieved employee count value from the target company's profile. Valid values are `include` and `exclude`: * `exclude` (default) : To exclude the retrieved employee count. * `include` : To include the retrieved employee count. Costs an extra `1` credit on top of the base… */
		estimated_employee_count?: 'exclude' | 'include';
		/** Parameter to tell the API to filter past or current employees. Valid values are `current`, `past`, and `all`: * `current` (default) : count current employees * `past` : count past employees * `all` : count current & past employees */
		employment_status?: 'current' | 'past' | 'all';
	};
	'employees.findByRole': {
		/** Role of the profile that you are looking up */
		role: string;
		/** Name of the company that you are searching for */
		company_name: string;
		/** Enrich the result with a cached profile of the lookup result. The valid values are: * `skip` (default): do not enrich the results with cached profile data * `enrich`: enriches the result with cached profile data Calling this API endpoint with this parameter would add 1 credit. If you require… */
		enrich_profile?: 'skip' | 'enrich';
	};
	'employees.list': {
		/** URL of the Company Profile to target. */
		url: string;
		/** Include profiles that match the company name. The Employee Listing Endpoint works by identifying individual profiles with work experience that provides an exact match to the Company Profile URL provided. Including this option also allows profiles with at least one work experience that exactly… */
		coy_name_match?: 'exclude' | 'include';
		/** Define the freshness guarantee on the results returned. This parameter accepts the following values: * `if-present` (default value) - Returns result as it is without any freshness guarantee * `if-recent` - Will make a best effort to return results of profiles no older than 29 days. Costs `1`… */
		use_cache?: 'if-present' | 'if-recent';
		/** Limit the result set to the country locality of the profile. For example, set the parameter of `country=us` if you only want profiles from the US. Or you can set the parameter to `country=us,sg` if you want employees from both the US and Singapore. This parameter accepts a comma-separated… */
		country?: string;
		/** Get the full profile of employees instead of only their profile urls. The completed page includes enriched profiles. The valid values are: * `skip` (default): lists employee's profile url * `enrich`: lists full profile of employees Calling this API endpoint with this parameter would add `1`… */
		enrich_profiles?: 'skip' | 'enrich';
		/** Filter employees by their title using boolean search expression. The default value of this parameter is `null`. The value provided for this parameter must follow Boolean Search Syntax. It must not exceed 255 characters. This parameter is **case-insensitive**; matching ignores capitalization in… */
		boolean_role_search?: string;
		/** Results per request, from 1 to 100. */
		page_size: string;
		/** Parameter to tell the API to return past or current employees. Valid values are `current`, `past`, and `all`: * `current` (default) : lists current employees * `past` : lists past employees * `all` : lists current & past employees */
		employment_status?: 'current' | 'past' | 'all';
		/** Sort employees by recency. Valid values are: * `recently-joined` - Sort employees by their join date. The most recent employee is on the top of the list. * `recently-left` - Sort employees by their departure date. The most recent employee who had just left is on the top of this list. * `oldest`… */
		sort_by?: 'none' | 'recently-joined' | 'recently-left' | 'oldest';
		/** Enable support for Company Profile URLs with numerical IDs. This parameter accepts the following values: - `false` (default value) - Will not resolve numerical IDs. - `true` - Enable support for Company Profile URLs with numerical IDs. Costs an extra `2` credit on top of the base cost of the… */
		resolve_numeric_id?: string;
		/** The cursor for fetching the next page of results. Take the value of the `after` query parameter from the `next_page` URL of the previous response. */
		after?: string;
	};
	'employees.search': {
		/** Profile URL of the target company. */
		company_profile_url: string;
		/** Job title keyword to search for in Boolean Search Syntax format. The value provided for this parameter must not exceed 255 characters. This parameter is **case-insensitive**; matching ignores capitalization in both the input and Enrich Layer’s data. */
		keyword_boolean: string;
		/** Results per request, from 1 to 100. */
		page_size: string;
		/** Limit the result set to the country locality of the profile. For example, set the parameter of `country=us` if you only want profiles from the US. This parameter accepts a case-insensitive [Alpha-2 ISO3166 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). Costs an extra `3` credit… */
		country?: string;
		/** Get the full profile of employees instead of only their profile urls. The completed page includes enriched profiles. The valid values are: * `skip` (default): lists employee's profile url * `enrich`: lists full profile of employees Calling this API endpoint with this parameter would add `1`… */
		enrich_profiles?: 'skip' | 'enrich';
		/** Enable support for Company Profile URLs with numerical IDs. This parameter accepts the following values: - `false` (default value) - Will not resolve numerical IDs. - `true` - Enable support for Company Profile URLs with numerical IDs. Costs an extra `2` credit on top of the base cost of the… */
		resolve_numeric_id?: string;
	};
	'jobs.count': {
		/** The nature of the job. It accepts the following 7 case-insensitive values only: - `full-time` - `part-time` - `contract` - `internship` - `temporary` - `volunteer` - `anything` (default) */
		job_type?:
			| 'full-time'
			| 'part-time'
			| 'contract'
			| 'internship'
			| 'temporary'
			| 'volunteer'
			| 'anything';
		/** The experience level needed for the job. It accepts the following 6 case-insensitive values only: - `internship` - `entry_level` - `associate` - `mid_senior_level` - `director` - `anything` (default) */
		experience_level?:
			| 'internship'
			| 'entry_level'
			| 'associate'
			| 'mid_senior_level'
			| 'director'
			| 'anything';
		/** The time when the job is posted, It accepts the following case-insensitive values only: - `yesterday` - `past-week` - `past-month` - `anytime` (default) */
		when?: 'yesterday' | 'past-week' | 'past-month' | 'anytime';
		/** The flexibility of the job. It accepts the following 3 case insensitive values only: - `remote` - `on-site` - `hybrid` - `anything` (default) */
		flexibility?: 'remote' | 'on-site' | 'hybrid' | 'anything';
		/** The `geo_id` of the location to search for. For example, `92000000` is the `geo_id` of world wide. */
		geo_id?: string;
		/** The keyword to search for. */
		keyword?: string;
		/** The `search_id` of the company. You can get the `search_id` of a company via Company Profile API. */
		search_id?: string;
	};
	'jobs.get': {
		/** URL of the a Job Profile to target. The [Job Search](https://enrichlayer.com/docs/api/v2/jobs-api/job-search) endpoint can be used to retrieve a job URL. */
		url: string;
	};
	'jobs.list': {
		/** The nature of the job. It accepts the following 7 case-insensitive values only: - `full-time` - `part-time` - `contract` - `internship` - `temporary` - `volunteer` - `anything` (default) */
		job_type?:
			| 'full-time'
			| 'part-time'
			| 'contract'
			| 'internship'
			| 'temporary'
			| 'volunteer'
			| 'anything';
		/** The experience level needed for the job. It accepts the following 6 case-insensitive values only: - `internship` - `entry_level` - `associate` - `mid_senior_level` - `director` - `anything` (default) */
		experience_level?:
			| 'internship'
			| 'entry_level'
			| 'associate'
			| 'mid_senior_level'
			| 'director'
			| 'anything';
		/** The time when the job is posted, It accepts the following case-insensitive values only: - `yesterday` - `past-week` - `past-month` - `anytime` (default) */
		when?: 'yesterday' | 'past-week' | 'past-month' | 'anytime';
		/** The flexibility of the job. It accepts the following 3 case insensitive values only: - `remote` - `on-site` - `hybrid` - `anything` (default) */
		flexibility?: 'remote' | 'on-site' | 'hybrid' | 'anything';
		/** The `geo_id` of the location to search for. For example, `92000000` is the `geo_id` of world wide. */
		geo_id?: string;
		/** The keyword to search for. */
		keyword?: string;
		/** The `search_id` of the company. You can get the `search_id` of a company via Company Profile API. */
		search_id?: string;
		/** The token for fetching the next page of results. Take the value of the `pagination` query parameter from the `next_page_api_url` of the previous response. */
		pagination?: string;
	};
	'people.get': {
		/** The Profile URL from which you wish to extract. We support both raw UTF-8 input and URL-encoded input. For example, `https://linkedin.com/in/rodríguez/` and `https://linkedin.com/in/rodr%C3%ADguez/` are both valid. We don't support URLs with a hashed ID, e.g.… */
		profile_url?: string;
		/** The Twitter/X Profile URL from which you wish to extract person profile URL should be in the format of `https://x.com/<public-identifier>` Include only one of: `profile_url`, `twitter_profile_url`, or `facebook_profile_url`. */
		twitter_profile_url?: string;
		/** The Facebook Profile URL from which you wish to extract person profile URL should be in the format of `https://facebook.com/<public-identifier>` Include only one of: `profile_url`, `twitter_profile_url`, or `facebook_profile_url`. */
		facebook_profile_url?: string;
		/** Enriches the Person Profile with extra details from external sources. Extra details include gender, birth date, industry and interests. This parameter accepts the following values: - `exclude` (default value) - Does not provide extra data field. - `include` - Append extra data to the person… */
		extra?: 'exclude' | 'include';
		/** Enriches the Person Profile with GitHub ID from external sources. This parameter accepts the following values: - `exclude` (default value) - Does not provide GitHub ID data field. - `include` - Append GitHub ID data to the person profile object. Costs an extra `1` credit on top of the cost of… */
		github_profile_id?: 'exclude' | 'include';
		/** Enriches the Person Profile with Facebook ID from external sources. This parameter accepts the following values: - `exclude` (default value) - Does not provide Facebook ID data field. - `include` - Append Facebook ID data to the person profile object. Costs an extra `1` credit on top of the cost… */
		facebook_profile_id?: 'exclude' | 'include';
		/** Enriches the Person Profile with Twitter ID from external sources. This parameter accepts the following values: - `exclude` (default value) - Does not provide Twitter ID data field. - `include` - Append Twitter ID data to the person profile object. Costs an extra `1` credit on top of the cost of… */
		twitter_profile_id?: 'exclude' | 'include';
		/** Enriches the Person Profile with personal numbers from external sources. This parameter accepts the following values: - `exclude` (default value) - Does not provide personal numbers data field. - `include` - Append personal numbers data to the person profile object. Costs an extra `1` credit per… */
		personal_contact_number?: 'exclude' | 'include';
		/** Enriches the Person Profile with personal emails from external sources. This parameter accepts the following values: - `exclude` (default value) - Does not provide personal emails data field. - `include` - Append personal emails data to the person profile object. Costs an extra `1` credit per… */
		personal_email?: 'exclude' | 'include';
		/** `if-present` - Fetches profile from cache regardless of age of profile. If profile is not available in cache, API will attempt to source profile externally. `if-recent` (Default) - API will make a best effort to return a fresh profile no older than 29 days. Costs an extra `1` credit on top of… */
		use_cache?: 'if-present' | 'if-recent';
		/** Tweaks the fallback behavior if an error arises from fetching a fresh profile. This parameter accepts the following values: * `on-error` (default value) - Fallback to reading the profile from cache if an error arises. * `never` - Do not ever read profile from cache. */
		fallback_to_cache?: 'on-error' | 'never';
		/** Tweak the behavior of the API to fetch the fresh profile. This parameter accepts the following values: * `force` - Force the API to fetch the fresh profile. Costs an extra `9` credits on top of the cost of the base endpoint. * `default` (default value) - Do not force the API to fetch the fresh… */
		live_fetch?: 'default' | 'force';
	};
	'people.getPicture': {
		/** Profile URL of the person that you are trying to get the profile picture of. */
		person_profile_url: string;
	};
	'people.identify': {
		/** Email address. If several identifiers are given, only the first in the order github, email, profile, facebook, twitter is used. */
		email?: string;
		/** Profile username (the part after /in/) or profile URL. If several identifiers are given, only the first in the order github, email, profile, facebook, twitter is used. */
		profile?: string;
		/** Facebook username or profile URL. If several identifiers are given, only the first in the order github, email, profile, facebook, twitter is used. */
		facebook?: string;
		/** Twitter/X username or profile URL. If several identifiers are given, only the first in the order github, email, profile, facebook, twitter is used. */
		twitter?: string;
		/** GitHub username or profile URL. If several identifiers are given, only the first in the order github, email, profile, facebook, twitter is used. */
		github?: string;
		/** Include the social profile URLs, returned in the `contactInformation.socialLinks` section, along with the corresponding usernames in the `slug` section and the personal website in `websiteUrl`. */
		socialLink?: 'exclude' | 'include';
		/** Include phone numbers, returned in the `contactInformation.phoneNumbers` section. */
		phoneNumber?: 'exclude' | 'include';
		/** Include personal emails, returned in `contactInformation.emails` with type "personal". */
		personalEmail?: 'exclude' | 'include';
		/** Include work emails, returned in `contactInformation.emails` with type "work". */
		workEmail?: 'exclude' | 'include';
		/** Include the estimated salary, seniority and the skills listed on the profile, returned in the `careerInsight` section. */
		careerInsight?: 'exclude' | 'include';
		/** Include the GitHub developer profile data, returned in the `developerProfile` section. */
		developerProfile?: 'exclude' | 'include';
		/** Include up to 100 of the most recent posts from the person page, newest first with undated posts last, returned in the `activities` section. */
		activities?: 'exclude' | 'include';
		/** Maximum acceptable age of cached data, in seconds. */
		maxAgeSeconds?: number;
	};
	'people.resolve': {
		/** Company name or domain */
		company_domain: string;
		/** First name of the user */
		first_name: string;
		/** Controls whether the API endpoint performs similarity comparisons between the input parameters and the results or simply returns the closest match. For instance, if you are searching for a person named "Jane Smith", and the closest result we have is "Tom Garcia", our similarity checks will… */
		similarity_checks?: 'include' | 'skip';
		/** Enrich the result with a cached profile of the lookup result. The valid values are: * `skip` (default): do not enrich the results with cached profile data * `enrich`: enriches the result with cached profile data Calling this API endpoint with this parameter would add 1 credit. If you require… */
		enrich_profile?: 'skip' | 'enrich';
		/** The location of this user. Name of country, city or state. */
		location?: string;
		/** Title that user is holding at his/her current job */
		title?: string;
		/** Last name of the user */
		last_name?: string;
	};
	'people.resolveByEmail': {
		/** Email address of the user you want to look up. */
		email: string;
		/** This parameter describes the depth options for this lookup. This endpoint can execute either a superficial or a deep lookup. A **superficial lookup** involves comparing the provided email with entries in Enrich Layer’s database. This approach tends to yield fewer results and is typically less… */
		lookup_depth?: 'superficial' | 'deep';
		/** Enrich the result with a cached profile (if any). Valid values are: * `skip` (default): do not enrich the results with cached profile data. * `enrich`: enriches the result with cached profile data. Calling this API endpoint with this parameter would add `1` additional credit. If you require… */
		enrich_profile?: 'skip' | 'enrich';
	};
	'people.resolveByPhone': {
		/** [E.164 formatted](https://enrichlayer.com/docs/guides/e164-phone-format) phone number of the person you want to identify social media profiles of. */
		phone_number: string;
	};
	'people.search': {
		/** Filter people located in this country. This parameter accepts a case-insensitive [Alpha-2 ISO3166 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). */
		country?: string;
		/** Filter people whose first names match the provided search expression. */
		first_name?: string;
		/** Filter people whose last names match the provided search expression. */
		last_name?: string;
		/** Filter people with a field of study matching the provided search expression, based on education history. */
		education_field_of_study?: string;
		/** Filter people who earned a degree matching the provided search expression, based on education history. */
		education_degree_name?: string;
		/** Filter people who have attended a school whose name matches the provided search expression, based on education history. */
		education_school_name?: string;
		/** Filter people who have attended a school with a specific profile URL, based on education history. */
		education_school_profile_url?: string;
		/** Filter people who are **currently** working as a role whose title matches the provided search expression. You'll be looking for profiles that show a person's current job. However, keep in mind that some of these profiles may not be up-to-date, which means you might sometimes see a person's old… */
		current_role_title?: string;
		/** Filter people who have **in the past** worked as a role whose title matches the provided search expression. */
		past_role_title?: string;
		/** Filter people who started their current role **before** this date. You'll be looking for profiles that show a person's current job. However, keep in mind that some of these profiles may not be up-to-date, which means you might sometimes see a person's old job instead of their current job. This… */
		current_role_before?: string;
		/** Filter people who started their current role **after** this date. You'll be looking for profiles that show a person's current job. However, keep in mind that some of these profiles may not be up-to-date, which means you might sometimes see a person's old job instead of their current job. This… */
		current_role_after?: string;
		/** Filter people who are **currently** working at a company represented by this Company Profile URL. Default value of this parameter is `null`. */
		current_company_profile_url?: string;
		/** Filter people who have **in the past** worked at the company represented by this Company Profile URL. This parameter takes a Company Profile URL. Default value of this parameter is `null`. */
		past_company_profile_url?: string;
		/** Filter people with **current** job descriptions matching the provided search expression. */
		current_job_description?: string;
		/** Filter people with **past** job descriptions matching the provided search expression. */
		past_job_description?: string;
		/** Filter people who are **currently** working at a company whose name matches the provided search expression. */
		current_company_name?: string;
		/** Filter people who **have previously** worked at a company whose name matches the provided search expression. */
		past_company_name?: string;
		/** Filter people who are members of groups whose names match the provided search expression. */
		groups?: string;
		/** Filter people who list a language matching the provided search expression. */
		languages?: string;
		/** Filter people located in a region matching the provided search expression. A “region” in this context means “state,” “province,” or similar political division, depending on what country you’re querying. */
		region?: string;
		/** Filter people located in a city matching the provided search expression. */
		city?: string;
		/** Filter people whose headline fields match the provided search expression. */
		headline?: string;
		/** Filter people whose summary fields match the provided search expression. */
		summary?: string;
		/** Person's inferred industry. May sometimes exist when `current_company_industry` does not, but `current_company_industry` should be preferred when it exists. */
		industries?: string;
		/** Filter people whose interest fields match the provided search expression. */
		interests?: string;
		/** Filter people whose skill fields match the provided search expression. */
		skills?: string;
		/** Filter people whose skill fields match all the skills in the list. This parameter accepts a comma-separated list of skills and returns profiles that include all the skills in the list. This parameter can't be combined with the `skills` parameter. Please only use one of them. */
		skills_all_in_list?: string;
		/** Filter people who are currently working at a company with an office based in this country. This parameter accepts a case-insensitive [Alpha-2 ISO3166 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). */
		current_company_country?: string;
		/** Filter people who are currently working at a company based in a region matching the provided search expression. */
		current_company_region?: string;
		/** Filter people who are currently working at a company based in a city matching the provided search expression. */
		current_company_city?: string;
		/** Filter people who are currently working at a company of the provided type. Possible values: * `EDUCATIONAL`: Educational Institution * `GOVERNMENT_AGENCY`: Government Agency * `NON_PROFIT` : Nonprofit * `PARTNERSHIP` : Partnership * `PRIVATELY_HELD` : Privately Held * `PUBLIC_COMPANY` : Public… */
		current_company_type?: string;
		/** Filter people who are currently working at a company with a follower count of **more than** this value. */
		current_company_follower_count_min?: string;
		/** Filter people who are currently working at a company with a follower count **less than** this value. */
		current_company_follower_count_max?: string;
		/** Filter people who are currently working at a company belonging to an `industry` that matches the provided search expression. The `industry` attribute, found in a Company profile, describes the primary industry in which the company operates. The value of this attribute is an enumerator. [See the… */
		current_company_industry?: string;
		/** Filter people who are currently working at a company belonging to an `industry` that matches the provided search expression. The `industry` attribute, found in a Company profile, describes the primary industry in which the company operates. The value of this attribute is an enumerator. [See the… */
		current_company_primary_industry?: string;
		/** Filter people who are currently working at a company with a specialty matching the provided search expression. Please note that we use the spelling `specialities` rather than `specialties` in this document. */
		current_company_specialities?: string;
		/** Filter people who are currently working at a company in this employee count category. This parameter will take precedence over `current_company_employee_count_min` and `current_company_employee_count_max` parameters. The valid values are: - `custom` (default): uses… */
		current_company_employee_count_category?: string;
		/** Filter people who are currently working at a company with **at least** this many employees. */
		current_company_employee_count_min?: string;
		/** Filter people who are currently working at a company with **at most** this many employees. */
		current_company_employee_count_max?: string;
		/** Filter people who are currently working at a company with a description matching the provided search expression. */
		current_company_description?: string;
		/** Filter people who are currently working at a company that was founded **after** this year. */
		current_company_founded_after_year?: string;
		/** Filter people who are currently working at a company that was founded **before** this year. */
		current_company_founded_before_year?: string;
		/** Filter people who are currently working at a company that has raised **at least** this much (USD) funding amount. */
		current_company_funding_amount_min?: string;
		/** Filter people who are currently working at a company that has raised **at most** this much (USD) funding amount. */
		current_company_funding_amount_max?: string;
		/** Filter people who are currently working at a company that has raised funding **after** this date. */
		current_company_funding_raised_after?: string;
		/** Filter people who are currently working at a company that has raised funding **before** this date. */
		current_company_funding_raised_before?: string;
		/** Filter people who are currently working at a company with a domain name matching the provided search expression. */
		current_company_domain_name?: string;
		/** A list of public identifiers (the identifying portion of the person’s profile URL). The target person’s identifier must be a member of this list. */
		public_identifier_in_list?: string;
		/** A list of public identifiers (the identifying portion of the person’s profile URL). The target person’s identifier must **not** be a member of this list. */
		public_identifier_not_in_list?: string;
		/** Results per request, from 1 to 100. */
		page_size: string;
		/** Filter people with a follower count of **more than** this value. */
		follower_count_min?: string;
		/** Filter people with a follower count **less than** this value. */
		follower_count_max?: string;
		/** Get the person's complete profile data rather than just the URLs to their profiles. The completed page includes enriched profiles. The valid values are: * `skip` (default): lists person's profile url only * `enrich`: include person's profile data in the list Calling this API endpoint with this… */
		enrich_profiles?: 'skip' | 'enrich';
		/** Define the freshness guarantee on the results returned. This parameter accepts the following values: if-present (default value) - Returns result as it is without any freshness guarantee if-recent - Will make a best effort to return results of profiles no older than 29 days. Costs 1 extra credit… */
		use_cache?: 'if-present' | 'if-recent';
		/** The token for fetching the next page of results. Take the value of the `next_token` query parameter from the `next_page` URL of the previous response. When this parameter is provided, the search query is restored from the token. Filter parameters are not applied to the search, but they must… */
		next_token?: string;
	};
	'phones.findPersonal': {
		/** The Profile URL from which you wish to extract personal contact numbers Include only one of: `profile_url`, `twitter_profile_url`, or `facebook_profile_url`. */
		profile_url?: string;
		/** The Twitter/X Profile URL from which you wish to extract personal contact numbers Include only one of: `profile_url`, `twitter_profile_url`, or `facebook_profile_url`. */
		twitter_profile_url?: string;
		/** The Facebook Profile URL from which you wish to extract personal contact numbers Include only one of: `profile_url`, `twitter_profile_url`, or `facebook_profile_url`. */
		facebook_profile_url?: string;
		/** Results per request, from 1 to 10. */
		page_size: string;
	};
	'schools.get': {
		/** URL of the School Profile to crawl. */
		url: string;
		/** `if-present` The default behavior.Fetches profile from cache regardless of age of profile. If profile is not available in cache, API will attempt to source profile externally. `if-recent` API will make a best effort to return a fresh profile no older than 29 days.Costs an extra `1` credit on top… */
		use_cache?: 'if-present' | 'if-recent';
		/** Tweak the behavior of the API to fetch the fresh profile. This parameter accepts the following values: * `force` - Force the API to fetch the fresh profile. Costs an extra `9` credits on top of the cost of the base endpoint. * `default` (default value) - Do not force the API to fetch the fresh… */
		live_fetch?: 'default' | 'force';
	};
};

export type EnrichLayerOperationOutputs = {
	'companies.findByName': {
		data?: Array<{
			/** Display name of the company. */
			companyName?: string | null;
			/** Logo image URL. */
			logoUrl?: string | null;
			/** Resolved primary domain with the original host. */
			domain?: {
				resolved?: string | null;
				original?: string | null;
			} | null;
			industry?: string | null;
			employeeCount?: number | null;
			/** City, region and country of the company. */
			location?: {
				city?: string | null;
				/** State or region as the source gives it: usually a name (for example Washington), sometimes an abbreviation or a code. */
				state?: string | null;
				/** Two-letter country code, for example US. */
				country?: string | null;
			} | null;
			/** Company profile URL. */
			linkedinUrl?: string | null;
		}> | null;
		/** Charge reported by X-EnrichLayer-Credit-Cost. */
		creditCost?: number | null;
	};
	'companies.findLogos': {
		data?: Array<{
			/** Display name of the company. */
			companyName?: string | null;
			/** Logo image URL. */
			logoUrl?: string | null;
			/** Resolved primary domain with the original host. */
			domain?: {
				resolved?: string | null;
				original?: string | null;
			} | null;
			industry?: string | null;
			employeeCount?: number | null;
			/** City, region and country of the company. */
			location?: {
				city?: string | null;
				/** State or region as the source gives it: usually a name (for example Washington), sometimes an abbreviation or a code. */
				state?: string | null;
				/** Two-letter country code, for example US. */
				country?: string | null;
			} | null;
			/** Company profile URL. */
			linkedinUrl?: string | null;
		}> | null;
		/** Charge reported by X-EnrichLayer-Credit-Cost. */
		creditCost?: number | null;
	};
	'companies.get': EnrichLayerLinkedinCompany;
	'companies.getPicture': EnrichLayerProfilePicture;
	'companies.resolve': EnrichLayerCompanyUrlEnrichResult;
	'companies.resolveId': EnrichLayerCompanyIDLookupResult;
	'companies.search': EnrichLayerCompanySearchResult;
	'credits.get': EnrichLayerCreditBalance;
	'emails.checkDisposable': EnrichLayerDisposableEmail;
	'emails.findCandidates': {
		data?: {
			/** Resolved person name. */
			name?: string | null;
			emails?: Array<{
				/** Candidate email address. */
				email?: string | null;
				normalized?: string | null;
				/** Validation verdict for this candidate. Known values: valid, invalid, catchall, malformed (open set — the upstream provider may introduce new verdicts). */
				validity?: string | null;
				/** Date and time of the last validation in UTC, without a zone designator (for example 2026-11-02T04:25:05.509388). */
				validatedAt?: string | null;
				/** Receiving mail gateway, when identified. */
				gateway?: string | null;
				isDisposable?: boolean | null;
				isConsumer?: boolean | null;
				isDomainCatchall?: boolean | null;
				mxRecords?: Array<string> | null;
			}> | null;
		} | null;
		/** Charge reported by X-EnrichLayer-Credit-Cost. */
		creditCost?: number | null;
	};
	'emails.findPersonal': EnrichLayerPDLEmailResult;
	'emails.validate': {
		data?: {
			/** The address that was validated. */
			email?: string | null;
			/** Validation verdict. Known values: valid, invalid, catchall, malformed (open set — the upstream provider may introduce new verdicts). */
			emailStatus?: string | null;
			/** Date and time of the last validation in UTC, without a zone designator (for example 2026-11-02T04:25:05.509388). */
			validatedAt?: string | null;
			gateway?: string | null;
			isDisposable?: boolean | null;
			isConsumer?: boolean | null;
			isDomainCatchall?: boolean | null;
			mxRecords?: Array<string> | null;
			company?: {
				name?: string | null;
				industry?: string | null;
				/** Employee-count range [min, max]. */
				size?: Array<number | null> | null;
				foundedYear?: number | null;
				hq?: {
					country?: string | null;
					city?: string | null;
					postalCode?: string | null;
					address?: string | null;
					isHq?: boolean | null;
					state?: string | null;
				} | null;
				/** Universal name id of the company profile. */
				slug?: string | null;
				/** Internal id of the company profile. */
				id?: string | null;
				type?: string | null;
				socialLinks?: {
					facebookUrl?: string | null;
					twitterUrl?: string | null;
				} | null;
			} | null;
		} | null;
		/** Charge reported by X-EnrichLayer-Credit-Cost. */
		creditCost?: number | null;
	};
	'employees.count': EnrichLayerEmployeeCount;
	'employees.findByRole': EnrichLayerRoleSearchEnrichedResult;
	'employees.list': EnrichLayerEmployeeList;
	'employees.search': EnrichLayerEmployeeList;
	'jobs.count': EnrichLayerJobListCount;
	'jobs.get': EnrichLayerJobProfile;
	'jobs.list': EnrichLayerJobListPage;
	'people.get': EnrichLayerPersonEndpointResponse;
	'people.getPicture': EnrichLayerProfilePicture;
	'people.identify': {
		data?: {
			slug?: {
				/** Profile username (the part after /in/), decoded, in the letter case of the source. */
				linkedin?: string | null;
				github?: string | null;
				facebook?: string | null;
				twitter?: string | null;
			} | null;
			profileImageUrl?: {
				linkedin?: string | null;
				twitter?: string | null;
				github?: string | null;
			} | null;
			backgroundImageUrl?: {
				linkedin?: string | null;
				twitter?: string | null;
				github?: string | null;
			} | null;
			firstName?: string | null;
			lastName?: string | null;
			fullName?: string | null;
			middleName?: string | null;
			nickname?: string | null;
			suffix?: string | null;
			headline?: string | null;
			headlineOverTime?: Array<{
				date?: string | null;
				value?: (number | string) | null;
			}> | null;
			jobTitle?: string | null;
			/** Names of the employers in every ongoing position. */
			currentCompanies?: Array<string | null> | null;
			about?: string | null;
			/** Personal website listed on the profile; filled when socialLink is included. */
			websiteUrl?: string | null;
			location?: {
				country?: string | null;
				countryIso3?: string | null;
				countryFullName?: string | null;
				city?: string | null;
				state?: string | null;
				stateFullName?: string | null;
				rawLocationString?: string | null;
				coordinates?: {
					latitude?: number | null;
					longitude?: number | null;
				} | null;
			} | null;
			experience?: Array<{
				/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
				startDate?: string | null;
				/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
				endDate?: string | null;
				company?: {
					name?: string | null;
					slug?: {
						linkedin?: string | null;
						twitter?: string | null;
						facebook?: string | null;
						crunchbase?: string | null;
					} | null;
					/** Profile URL of the organization. */
					url?: string | null;
					websiteUrl?: string | null;
					industries?: Array<{
						id?: number | null;
						value?: string | null;
						primary?: boolean | null;
					}> | null;
				} | null;
				title?: string | null;
				description?: string | null;
				location?: string | null;
				logoUrl?: string | null;
				seniority?: Array<string> | null;
				isDecisionMaker?: boolean | null;
				employmentType?: Array<string> | null;
				jobFunction?: Array<string> | null;
			}> | null;
			volunteering?: Array<{
				/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
				startDate?: string | null;
				/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
				endDate?: string | null;
				title?: string | null;
				cause?: string | null;
				organization?: {
					name?: string | null;
					slug?: {
						linkedin?: string | null;
						twitter?: string | null;
						facebook?: string | null;
						crunchbase?: string | null;
					} | null;
					/** Profile URL of the organization. */
					url?: string | null;
				} | null;
				description?: string | null;
				logoUrl?: string | null;
			}> | null;
			education?: Array<{
				/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
				startDate?: string | null;
				/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
				endDate?: string | null;
				fieldOfStudy?: string | null;
				degreeName?: string | null;
				school?: {
					name?: string | null;
					slug?: {
						linkedin?: string | null;
						twitter?: string | null;
						facebook?: string | null;
						crunchbase?: string | null;
					} | null;
					/** Profile URL of the organization. */
					url?: string | null;
				} | null;
				description?: string | null;
				logoUrl?: string | null;
				grade?: string | null;
				activities?: string | null;
			}> | null;
			certifications?: Array<{
				/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
				startDate?: string | null;
				/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
				endDate?: string | null;
				name?: string | null;
				licenseNumber?: string | null;
				displaySource?: string | null;
				organization?: {
					name?: string | null;
					slug?: {
						linkedin?: string | null;
						twitter?: string | null;
						facebook?: string | null;
						crunchbase?: string | null;
					} | null;
					/** Profile URL of the organization. */
					url?: string | null;
				} | null;
				url?: string | null;
			}> | null;
			accomplishments?: {
				organizations?: Array<{
					/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
					startDate?: string | null;
					/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
					endDate?: string | null;
					name?: string | null;
					position?: string | null;
					description?: string | null;
				}> | null;
				honorsAwards?: Array<{
					title?: string | null;
					issuer?: string | null;
					/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
					issuedDate?: string | null;
					description?: string | null;
				}> | null;
				courses?: Array<{
					name?: string | null;
					number?: string | null;
				}> | null;
				projects?: Array<{
					/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
					startDate?: string | null;
					/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
					endDate?: string | null;
					title?: string | null;
					description?: string | null;
					url?: string | null;
				}> | null;
				testScores?: Array<{
					name?: string | null;
					score?: string | null;
					/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
					date?: string | null;
					description?: string | null;
				}> | null;
				publications?: Array<{
					title?: string | null;
					publisher?: string | null;
					/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
					publishedDate?: string | null;
					description?: string | null;
					url?: string | null;
				}> | null;
				patents?: Array<{
					title?: string | null;
					issuer?: string | null;
					/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
					issuedDate?: string | null;
					description?: string | null;
					applicationNumber?: string | null;
					patentNumber?: string | null;
					url?: string | null;
				}> | null;
			} | null;
			contactInformation?: {
				/** Only valid addresses are returned: an address at a consumer provider found on the profile is "personal", a prospected address is "work". */
				emails?: Array<{
					email?: string | null;
					normalized?: string | null;
					validity?: string | null;
					/** When the address was last validated, as an ISO 8601 date and time in UTC. */
					validatedAt?: string | null;
					/** Receiving mail gateway, when identified. */
					gateway?: string | null;
					/** "personal" for an address at a consumer provider, "work" otherwise; null when not classified. */
					type?: string | null;
				}> | null;
				phoneNumbers?: Array<string | null> | null;
				socialLinks?: {
					/** Profile URL: https://www.linkedin.com/in/ followed by the username. */
					linkedinUrl?: string | null;
					/** As the source gives it, usually without the scheme (for example github.com/janedoe). */
					githubUrl?: string | null;
					/** As the source gives it, usually without the scheme (for example facebook.com/janedoe). */
					facebookUrl?: string | null;
					/** As the source gives it, usually without the scheme (for example twitter.com/janedoe). */
					twitterUrl?: string | null;
				} | null;
			} | null;
			languages?: Array<{
				name?: string | null;
				proficiency?: string | null;
			}> | null;
			interests?: Array<string> | null;
			/** Gender inferred from the first name; null when it cannot be inferred. */
			gender?: string | null;
			industries?: Array<{
				id?: number | null;
				value?: string | null;
				primary?: boolean | null;
			}> | null;
			socialPresence?: {
				followers?: {
					linkedin?: number | null;
					twitter?: number | null;
					facebook?: number | null;
					github?: number | null;
				} | null;
				followerCountOverTime?: Array<{
					date?: string | null;
					value?: (number | string) | null;
				}> | null;
				connections?: {
					linkedin?: number | null;
					twitter?: number | null;
					facebook?: number | null;
					github?: number | null;
				} | null;
			} | null;
			relatedProfiles?: Array<{
				url?: string | null;
				name?: string | null;
				headline?: string | null;
				location?: string | null;
			}> | null;
			recommendations?: Array<string> | null;
			activities?: {
				posts?: Array<{
					title?: string | null;
					url?: string | null;
					/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
					publishedDate?: string | null;
					likes?: number | null;
					comments?: number | null;
				}> | null;
				articles?: Array<{
					title?: string | null;
					url?: string | null;
					/** Date as precise as the source gives it: YYYY, YYYY-MM or YYYY-MM-DD. */
					publishedDate?: string | null;
					author?: string | null;
					imageUrl?: string | null;
				}> | null;
			} | null;
			similarNames?: Array<{
				name?: string | null;
				url?: string | null;
				headline?: string | null;
				location?: string | null;
			}> | null;
			/** Groups the person is a member of. */
			groups?: Array<{
				id?: number | null;
				name?: string | null;
				url?: string | null;
			}> | null;
			developerProfile?: {
				github?: {
					username?: string | null;
					avatarUrl?: string | null;
					followersCount?: number | null;
					followingCount?: number | null;
					publicReposCount?: number | null;
					publicGistsCount?: number | null;
					languages?: Array<string> | null;
					contributionsCount?: number | null;
				} | null;
			} | null;
			careerInsight?: {
				estimatedSalary?: {
					min?: number | null;
					max?: number | null;
				} | null;
				seniority?: {
					totalExperienceYears?: number | null;
					currentTenureYears?: number | null;
					averageTenureYears?: number | null;
					isInfluencer?: boolean | null;
				} | null;
				/** Skills listed on the profile, as the source gives them. */
				skills?: Array<string> | null;
			} | null;
			meta?: {
				/** When the record behind this response was last refreshed, as an ISO 8601 date and time in UTC; a refresh that finds nothing new still moves this date forward. */
				updatedAt?: string | null;
				/** When a change to this profile was last noticed, as an ISO 8601 date and time in UTC; null if no change has been observed. */
				activityAt?: string | null;
				/** The work history has been hidden at least since this date: the first date we recorded it as hidden, not necessarily the date it was hidden. Null when the work history is visible or its visibility is unknown. */
				experienceRestrictedOn?: string | null;
			} | null;
		} | null;
		/** Charge reported by X-EnrichLayer-Credit-Cost. */
		creditCost?: number | null;
	};
	'people.resolve': EnrichLayerPersonLookupUrlEnrichResult;
	'people.resolveByEmail': EnrichLayerReverseEmailUrlEnrichResult;
	'people.resolveByPhone': EnrichLayerReverseContactNumberResult;
	'people.search': EnrichLayerPersonSearchResult;
	'phones.findPersonal': EnrichLayerPersonalContactNumbers;
	'schools.get': EnrichLayerLinkedinSchool;
};
