// Generated from Aiark's OpenAPI spec (https://docs.ai-ark.com/llms.txt,
// fetched 2026-12-12); aiark-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type AiarkJsonValue =
	| null
	| boolean
	| number
	| string
	| AiarkJsonValue[]
	| { [key: string]: AiarkJsonValue | undefined };

export const AIARK_OPERATION_IDS = [
	'companies.search',
	'credits.getBalance',
	'emailJobs.getStatus',
	'emailJobs.list',
	'emailJobs.listResults',
	'emailJobs.resendWebhook',
	'emailJobs.start',
	'exports.getStatus',
	'exports.list',
	'exports.listResults',
	'exports.resendWebhook',
	'exports.start',
	'jobs.search',
	'lists.save',
	'people.analyzePersonality',
	'people.enrich',
	'people.enrichForClay',
	'people.preview',
	'people.reverseLookup',
	'people.search',
	'phones.find',
	'phones.findForClay',
] as const;

export type AiarkOperationId = (typeof AIARK_OPERATION_IDS)[number];

/** Job Role filter for Company Search only. Use it to find companies that employ people matching a given job role. Not available in People Search (use the contact-level Job Role filters there instead). */
export type AiarkAccountEmployeeFilterInput = {
	/** Find **companies that employ people matching a given job role** — without leaving Company Search. This filter exists only here; in People Search you target roles with the `contact`-level filters instead. Three sub-fields, combinable: - **`employee.title`** — job-title match with the standard… */
	employee?: {
		/** Filter by employee job title. Use `mode` for include/exclude: <strong>WORD</strong>, <strong>SMART</strong>, or <strong>STRICT</strong>. */
		title?: AiarkFilterWithAllAnyJobTitleInput;
		/** Filter by employee seniority level. */
		seniority?: AiarkFilterWithAllAnyContactSeniorityInput;
		/** Filter by employee department and function. */
		departmentAndFunction?: AiarkFilterWithAllAnyContactDepartmentAndFunctionInput;
	};
};

/** **Match modes & combination logic** Every text filter accepts a `mode` that controls how your search terms are matched: - **`SMART` (default)** — Uses AI to find related concepts, not just the words you typed. Searching for `creative director` will also find people with titles like `art… */
export type AiarkAccountFilterInput = {
	/** The company's website domain, case-insensitive — the bare domain (`apple.com`) is recommended. For full URLs or LinkedIn company URLs, use `account.url` instead. Use `domain` to restrict a people search to specific employers, or in Company Search to resolve domains to AI Ark company `id`s. Max… */
	domain?: AiarkFilterWithAllAnyDomainInput;
	/** The company's LinkedIn URL. Provide the **full URL** (e.g. `https://www.linkedin.com/company/apple`). The most reliable identifier next to `domain` for resolving companies to AI Ark IDs via Company Search. Use the FULL URL (e.g. `http://linkedin.com/company/apple`), not the slug. */
	linkedin?: AiarkFilterWithAllAnyLinkedinInput;
	/** The company's URL — the most tolerant identifier filter, with match modes. Supports multiple formats: bare domain (`apple.com`), with www (`www.apple.com`), full URL (`https://www.apple.com`), and even the LinkedIn company URL (`http://linkedin.com/company/apple`). */
	url?: AiarkFilterWithAllAnyUrlInput;
	/** The company name, with match modes. Name matching can hit unrelated companies that share a name — when precision matters, resolve names to IDs via Company Search and use `contact.company` instead. Examples: `{ "mode": "SMART", "content": ["Deutsche Bank"] }`. */
	name?: AiarkFilterWithAllAnyNameInput;
	/** A specific social profile URL of the company (full URL), with match modes. Formats: full profile URLs (Facebook, X/Twitter, Instagram, LinkedIn…). Plain value arrays. */
	socialMediaLink?: AiarkFilterWithAllAnySocialMediaLinkInput;
	/** The company's phone number in E.164 format, e.g. `+18885335659`. International format, e.g. `+14089961010`. Plain value arrays. */
	phoneNumber?: AiarkFilterWithAllAnyPhoneNumberInput;
	/** The company's industries, with match modes (SMART also matches adjacent industries). A company can have several industries (see the `industries` array in responses), and matches if any of them fits. 919 allowed values — [download CSV](https://ai-ark.com/static/industries.csv?v=1). Examples:… */
	industries?: AiarkFilterWithAllAnyIndustriesInput;
	/** The company's office locations — matches **any office**, not only headquarters. Accepts countries, states, cities, and regions like `Europe`; same vocabulary as `contact.location`. City matching is forgiving — plain city names work (`munich`); metro-area values like `greater munich metropolitan… */
	location?: AiarkFilterWithAllAnyLocationInput;
	/** The products and services the company offers, with match modes. Sourced from the company's public positioning. Examples: `payroll software`; `solar installation`. --- Match modes apply — e.g. `e-commerce`, `cloud computing`. */
	productAndServices?: AiarkFilterWithAllAnyProductAndServicesInput;
	/** Filter for companies that have a profile link on a given network: `FACEBOOK`, `INSTAGRAM`, `TWITTER`, `LINKEDIN`. Enum values: `FACEBOOK`, `INSTAGRAM`, `TWITTER`, `LINKEDIN`. Plain value arrays. */
	socialMedia?: AiarkFilterWithAllAnySocialMediaInput;
	/** The company's legal/organizational type. 8 allowed values: `PRIVATELY_HELD`, `SELF_OWNED`, `SELF_EMPLOYED`, `PARTNERSHIP`, `PUBLIC_COMPANY`, `NON_PROFIT`, `EDUCATIONAL`, `GOVERNMENT_AGENCY`. Enum: `PRIVATELY_HELD`, `PUBLIC_COMPANY`, `SELF_OWNED`, `SELF_EMPLOYED`, `PARTNERSHIP`, `NON_PROFIT`,… */
	type?: AiarkFilterWithAllAnyCompanyTypeInput;
	/** The year the company was founded. `type` values: `RANGE` (founded within a year range, e.g. 1980–1990), `ALL` (any company with a known founded year), `NONE` (companies where the founded year is missing). ```json "foundedYear": { "type": "RANGE", "range": { "start": 2015, "end": 2022 } } ``` */
	foundedYear?: AiarkFoundedYearWithTypeInput;
	/** Company headcount, as one or more ranges (`type: "RANGE"`). Add multiple ranges to expand results. ```json "employeeSize": { "type": "RANGE", "range": [ { "start": 51, "end": 200 }, { "start": 201, "end": 500 } ] } ``` */
	employeeSize?: AiarkRangeWithTypeEmployeeSizeInput;
	/** The company's number of physical locations worldwide, e.g. retail chains with 10–100 stores. `type` is always `RANGE`; `range` is an array of `{start, end}` bands (multiple bands are OR'd). ```json "retailSize": { "type": "RANGE", "range": [ { "start": 10, "end": 100 } ] } ``` */
	retailSize?: AiarkRangeWithTypeRetailSizeInput;
	/** The company's annual revenue in USD, no currency symbols or separators. `type` values: - `RANGE` — revenue within the given band(s). `range` is an **array**; multiple bands are OR'd: `"range": [ { "start": 1000000, "end": 10000000 } ]`. - `ALL` — every company **that has a revenue value**,… */
	revenue?: AiarkRevenueWithTypeCompanyInput;
	/** The languages the company operates in. `include`/`exclude` take plain value arrays (no match mode here, unlike `contact.language`), plus a `range` on the number of languages. Same 48 allowed values as `contact.language` (see above). 48 valid values (e.g. `english`, `german`, `french`…); `range`… */
	language?: AiarkFilterWithAllAnyAndRangeEnumForLanguageAccountInput;
	/** Radius search around a coordinate — matches companies with **any office location** within the radius. Fields: `position.lat`, `position.lng`, `radius`, `unit` (`km` or `mi`). ```json "geoLocation": { "position": { "lat": 53.5511, "lng": 9.9937 }, "radius": 50, "unit": "km" } ``` */
	geoLocation?: {
		position?: {
			lat?: number;
			lng?: number;
		};
		radius?: number;
		unit?: 'km' | 'mi';
	};
	/** Free-text search across company fields. `content` holds the search terms; `sources` defines where to search, each with its own match `mode`. All 5 sources may be used at once (no source limit on company level). Allowed sources: `NAME`, `KEYWORD`, `SEO`, `DESCRIPTION`, `INDUSTRY`. Example —… */
	keyword?: AiarkFilterWithAllAnyCompanyKeywordsAccountInput;
	/** Filter by the company's funding history: - **`type`** — funding round types the company has raised (any match). 30 allowed values: `PRE_SEED`, `SEED`, `SERIES_A` … `SERIES_J`, `VENTURE_ROUND`, `ANGEL`, `PRIVATE_EQUITY`, `DEBT_FINANCING`, `CONVERTIBLE_NOTE`, `GRANT`, `CORPORATE_ROUND`,… */
	funding?: {
		type?: Array<
			| 'PRE_SEED'
			| 'SEED'
			| 'SERIES_A'
			| 'SERIES_B'
			| 'SERIES_C'
			| 'SERIES_D'
			| 'SERIES_E'
			| 'SERIES_F'
			| 'SERIES_G'
			| 'SERIES_H'
			| 'SERIES_I'
			| 'SERIES_J'
			| 'VENTURE_ROUND'
			| 'ANGEL'
			| 'PRIVATE_EQUITY'
			| 'DEBT_FINANCING'
			| 'CONVERTIBLE_NOTE'
			| 'GRANT'
			| 'CORPORATE_ROUND'
			| 'EQUITY_CROWDFUNDING'
			| 'PRODUCT_CROWDFUNDING'
			| 'SECONDARY_MARKET'
			| 'POST_IPO_EQUITY'
			| 'POST_IPO_DEBT'
			| 'POST_IPO_SECONDARY'
			| 'NON_EQUITY_ASSISTANCE'
			| 'INITIAL_COIN_OFFERING'
			| 'UNDISCLOSED'
			| 'SERIES_UNKNOWN'
			| 'FUNDING_ROUND'
		>;
		totalAmount?: AiarkSingleRangeFundingTotalAmountInput;
		lastAmount?: AiarkSingleRangeFundingLastAmountInput;
		duration?: AiarkSingleRangeTimeStampInput;
	};
	/** Two department-level metrics; `function` takes one of 27 department values (`sales`, `marketing`, `engineering`, `finance`, `human_resources`, `information_technology`, `operations`, `business_development`, `customer_success_and_support`, `product_management`, `accounting`, `legal`,… */
	metric?: AiarkCompanyMetricsInput;
	/** The original technology filter, kept for backward compatibility with existing integrations. It takes plain string values and does **not** support match modes. **For new integrations, use `account.technologies` instead** — same data, plus SMART/WORD/STRICT matching. */
	technology?: AiarkFilterWithAllAnyTechnologyInput;
	/** The technologies the company uses (detected from multiple sources, updated regularly). **Supports match modes** (`SMART`, `WORD`, `STRICT`) — SMART also finds related technologies. 16,000+ known values sorted by how many companies use them — [download… */
	technologies?: AiarkFilterWithAllAnyTechnologiesInput;
	/** The company's NAICS industry classification codes. Example: `449210`. (SIC codes appear in company responses but are not yet filterable.) Plain value arrays, e.g. `454110`. (SIC filtering not yet available; SIC appears in responses.) */
	naics?: AiarkFilterWithAllAnyNaicsInput;
	/** The company's email stack, detected from the MX records of the company's domains. A company with several domains matches if **any** of its domains matches. Both filters accept the same `any`/`all` + `include`/`exclude` logic as other filters, and combine with AND. ```json "mail": { "platform": {… */
	mail?: {
		/** The provider that hosts the company's email, detected from the MX records of the company's domains (e.g. `google` = Google Workspace, `microsoft` = Microsoft 365). Use it to target companies on a specific email stack — or to exclude them. A company with several domains matches if **any** of its… */
		platform?: AiarkFilterWithAllAnyMailPlatformInput;
		/** The email security gateway that filters the company's inbound mail, detected from the MX records of the company's domains. Only companies that route mail through a security gateway have a value — most companies have none. A company with several domains matches if **any** of its domains uses the… */
		security?: AiarkFilterWithAllAnyMailSecurityInput;
	};
};

export type AiarkCompanyDepartmentEnumInput =
	| 'program_and_project_management'
	| 'education'
	| 'purchasing'
	| 'accounting'
	| 'sales'
	| 'research'
	| 'operations'
	| 'customer_success_and_support'
	| 'legal'
	| 'product_management'
	| 'media_and_communication'
	| 'real_estate'
	| 'quality_assurance'
	| 'consulting'
	| 'arts_and_design'
	| 'healthcare_services'
	| 'entrepreneurship'
	| 'engineering'
	| 'community_and_social_services'
	| 'marketing'
	| 'information_technology'
	| 'business_development'
	| 'administrative'
	| 'military_and_protective_services'
	| 'finance'
	| 'human_resources'
	| 'support';

export type AiarkCompanyKeywordDataAccountInput = {
	/** Which sources to search, each with its own include/exclude term sets. */
	sources?: Array<{
		mode?: AiarkSearchMatchModeEnumInput;
		source?: 'NAME' | 'KEYWORD' | 'SEO' | 'DESCRIPTION' | 'INDUSTRY';
	}>;
	/** The search values (max 300 per array). */
	content?: Array<string>;
};

/** Reference up to <strong>10 lists per request</strong> (<code>include</code> and <code>exclude</code> counted together; each list holds up to <strong>10,000 items</strong>) to <strong>include only</strong> or <strong>exclude</strong> the matching companies. <code>include</code> and… */
export type AiarkCompanyListsFilterInput = {
	/** <code>include</code>: return only companies whose <code>id</code> is in at least one of the referenced lists. <code>exclude</code>: leave out companies whose <code>id</code> is in any of the referenced lists. */
	company_id?: AiarkListIncludeExcludeFilterInput;
};

export type AiarkCompanyMetricsInput = {
	/** Current absolute head-count per department: array of `{function[], start, end}` — e.g. companies with 10–100 people in `sales`. For change over time use `growth` (percent-based). */
	employee?: Array<{
		function?: Array<AiarkCompanyDepartmentEnumInput>;
		/** Minimum head-count */
		start?: number;
		/** Maximum head-count */
		end?: number;
	}>;
	/** Percent headcount growth per department: array of `{function[], start, end, timeFrame}`. */
	growth?: Array<{
		function?: Array<AiarkCompanyDepartmentEnumInput>;
		/** min percentage */
		start?: number;
		/** max percentage */
		end?: number;
		/** Number of months */
		timeFrame?: AiarkTimeFrameEnumInput;
	}>;
};

export type AiarkCompanyTypeEnumInput =
	| 'PRIVATELY_HELD'
	| 'SELF_OWNED'
	| 'SELF_EMPLOYED'
	| 'PARTNERSHIP'
	| 'PUBLIC_COMPANY'
	| 'NON_PROFIT'
	| 'EDUCATIONAL'
	| 'GOVERNMENT_AGENCY';

/** **Match modes & combination logic** Every text filter accepts a `mode` that controls how your search terms are matched: - **`SMART` (default)** — Uses AI to find related concepts, not just the words you typed. Searching for `creative director` will also find people with titles like `art… */
export type AiarkContactFilterInput = {
	/** The person's full name, with match modes. Useful for finding a specific person when you don't have their LinkedIn URL — combine with `contact.company` or `account.domain` to disambiguate common names. Example: `{ "mode": "STRICT", "content": ["Jane Smith"] }` + `account.domain: acme.com`. */
	fullName?: AiarkFilterWithAllAnyFullNameInput;
	/** A specific social profile URL of the person (full URL), with match modes. */
	socialMediaLink?: AiarkFilterWithAllAnyContactSocialMediaLinkInput;
	/** Filter people by their employer, using **AI Ark company IDs (UUID)** — the most precise way to target a fixed set of accounts (name matching can hit unrelated companies that share a name). **Where to get IDs:** call the Company Search endpoint (`POST /v1/companies`) and filter by the company's… */
	company?: {
		latest?: AiarkFilterWithAllAnyCompanyIdsInput &
			Record<string, AiarkJsonValue>;
		current?: AiarkFilterWithAllAnyCompanyIdsInput &
			Record<string, AiarkJsonValue>;
		previous?: AiarkFilterWithAllAnyCompanyIdsInput &
			Record<string, AiarkJsonValue>;
	};
	/** Filter people by job title, with three scopes: - **`latest`** — the person's **primary active role** only. If someone holds 3 positions at once, only the one they marked as their primary/latest role is matched. Use this for the classic "current job title" search. - **`current`** — **all active… */
	experience?: {
		/** Filter by the latest active position only. This corresponds to the "Latest Active Position Only" toggle in the application UI. */
		latest?: {
			title?: AiarkFilterWithAllAnyJobTitleInput &
				Record<string, AiarkJsonValue>;
		};
		current?: {
			title?: AiarkFilterWithAllAnyJobTitleInput &
				Record<string, AiarkJsonValue>;
			duration?: {
				currentCompany?: AiarkYearAndMonthDurationInput;
				currentJob?: AiarkYearAndMonthDurationInput;
				total?: AiarkYearAndMonthDurationInput;
			};
		};
		previous?: {
			title?: AiarkFilterWithAllAnyJobTitleInput &
				Record<string, AiarkJsonValue>;
		};
	};
	/** The seniority level of the person's current position. A person matches if they hold **at least one** of the levels you add (within `any`). Searches are based on the current role: a former Director who is now a VP matches `vp`, not `director`. Combine with `contact.experience` (titles) and… */
	seniority?: AiarkFilterWithAllAnyContactSeniorityInput;
	/** Where the person lives. Accepts countries (`Germany`), states (`California`), cities (`london`), and even regions (`Europe`). Same vocabulary as `account.location`, so the same values work for both. City matching is forgiving — plain city names work (`seattle`, `hamburg`, `london`); exact values… */
	location?: AiarkFilterWithAllAnyContactLocationInput;
	/** The person's LinkedIn profile URL. Provide the **full URL** (e.g. `https://www.linkedin.com/in/john-doe`). Use it to check whether specific profiles exist in AI Ark, or to exclude known profiles. Max 300 values. */
	linkedin?: AiarkFilterWithAllAnyContactLinkedinInput;
	/** The department, sub-department, or function of the person's role — this one filter matches across all three levels you see in responses (`departments`, `sub_departments`, `functions`). E.g. `engineering_technical` (department) and `data_science` (sub-department) are both valid values. The… */
	departmentAndFunction?: AiarkFilterWithAllAnyContactDepartmentAndFunctionInput;
	/** Skills listed on the person's profile, with match modes. With `all`, require several skills at once (e.g. `python` AND `machine learning`). Skills are also searchable via `contact.keyword` with source `SKILL`. Examples: `salesforce`; `cold calling`; `kubernetes`. */
	skill?: AiarkFilterWithAllAnySkillInput;
	/** Professional certifications on the person's profile, with match modes. Examples: `pmp`; `aws certified solutions architect`; `cpa`. */
	certification?: AiarkFilterWithAllAnyCertificationInput;
	/** Free-text search across specific sections of the person's profile. `content` holds the search terms; `sources` defines **which profile sections to search in**, each with its own match `mode`. **Maximum 5 sources per request.** Allowed sources (15): `HEADLINE`, `SUMMARY`, `SKILL`,… */
	keyword?: AiarkFilterWithAllAnyPeopleKeywordsContactInput;
	/** Filter for people who have a profile link on a given network. Allowed values: `FACEBOOK`, `INSTAGRAM`, `TWITTER`, `LINKEDIN`. */
	socialMedia?: AiarkFilterWithAllAnyContactSocialMediaInput;
	/** Languages the person speaks. `include`/`exclude` wrap the values with a match `mode`: `{ "mode": "SMART", "content": ["english"] }`. Additionally, **`range` filters by the number of languages spoken** — e.g. `range: { "start": 3 }` finds polyglots who speak 3+ languages (a strong signal for… */
	language?: AiarkFilterWithAllAnyAndRangePlusSearchMatchWithLanguageEnumsContactInput;
	/** Filter by education history: - **`school`** — takes **AI Ark company IDs** of the institution. Universities are companies in AI Ark: get the ID by calling Company Search with the university's domain (e.g. `harvard.edu`) or LinkedIn URL, exactly like any other company. - **`degree`** — text with… */
	education?: {
		school?: AiarkFilterWithAllAnyEducationSchoolInput &
			Record<string, AiarkJsonValue>;
		degree?: AiarkFilterWithAllAnyEducationDegreeInput &
			Record<string, AiarkJsonValue>;
		fieldOfStudy?: AiarkFilterWithAllAnyEducationFieldOfStudyInput &
			Record<string, AiarkJsonValue>;
		date?: AiarkEducationDateRangeInput;
	};
	/** Badges shown on the person's public profile. Allowed values (6): `VERIFIED`, `PREMIUM`, `OPEN_TO_WORK`, `INFLUENCER`, `CREATOR`, `HIRING`. `HIRING` is a strong buying signal for recruiting-adjacent products; `OPEN_TO_WORK` is essential for talent sourcing. */
	profileBadge?: AiarkFilterWithAllAnyContactProfileBadgeInput;
	/** Filter by the person's follower and connection counts. Only the `linkedin` platform is supported — targeting `facebook`, `twitter`, or `instagram` is rejected with **HTTP 501** (`SOCIAL_MEDIA_FOLLOWER_PLATFORM_NOT_SUPPORTED`). `followers` and `connections` are independently optional; each takes… */
	socialMediaFollower?: AiarkSocialMediaFollowerFilterInput;
};

export type AiarkContactLanguageEnumInput =
	| 'english'
	| 'spanish'
	| 'french'
	| 'portuguese'
	| 'german'
	| 'dutch'
	| 'italian'
	| 'chinese'
	| 'turkish'
	| 'polish'
	| 'russian'
	| 'swedish'
	| 'arabic'
	| 'indonesian'
	| 'danish'
	| 'czech'
	| 'norwegian'
	| 'japanese'
	| 'korean'
	| 'romanian'
	| 'ukrainian'
	| 'thai'
	| 'hindi'
	| 'malay'
	| 'tagalog'
	| 'vietnamese'
	| 'finnish'
	| 'persian'
	| 'greek'
	| 'hungarian'
	| 'bengali'
	| 'marathi'
	| 'telugu'
	| 'panjabi'
	| 'serbian'
	| 'slovak'
	| 'croatian'
	| 'lithuanian'
	| 'latvian'
	| 'albanian'
	| 'icelandic'
	| 'armenian'
	| 'bosnian'
	| 'tamil'
	| 'javanese'
	| 'malayalam'
	| 'kannada'
	| 'burmese';

export type AiarkDepartmentAndFunctionEnumInput =
	| 'accounting'
	| 'accounting_management'
	| 'accounts_payable'
	| 'accounts_receivable'
	| 'bookkeeping'
	| 'consolidation_accounting'
	| 'cost_accounting'
	| 'external_audit_and_assurance'
	| 'financial_reporting'
	| 'fixed_asset_accounting'
	| 'general_ledger_and_close'
	| 'other_accounting'
	| 'payroll_accounting'
	| 'revenue_accounting'
	| 'tax_accounting'
	| 'administrative'
	| 'administrative_assistant'
	| 'calendar_travel_coordination'
	| 'data_entry_and_clerical'
	| 'document_and_mail_services'
	| 'executive_assistant'
	| 'facility_administration'
	| 'front_desk_reception'
	| 'meeting_and_event_coordination'
	| 'office_management'
	| 'other_administrative'
	| 'personal_assistance'
	| 'records_management'
	| 'virtual_assistant_remote_admin'
	| 'agriculture_forestry_and_animal_care'
	| 'agricultural_operations'
	| 'crop_production'
	| 'environmental_and_natural_resource_management'
	| 'farming_and_ranching'
	| 'fisheries_and_aquaculture'
	| 'forestry_and_conservation'
	| 'livestock_and_animal_care'
	| 'other_agriculture_forestry_and_animal_care'
	| 'arts_entertainment_and_performance'
	| 'acting_and_performance'
	| 'cultural_and_museum_programming'
	| 'dance_and_choreography'
	| 'directing_and_producing'
	| 'film_and_screen_production'
	| 'live_entertainment_production'
	| 'music_and_singing'
	| 'other_arts_entertainment_and_performance'
	| 'talent_and_casting'
	| 'theatre_and_stage_production'
	| 'beauty_and_personal_care'
	| 'barbering'
	| 'cosmetology_general'
	| 'esthetics_and_skin_care'
	| 'hair_styling'
	| 'makeup_artistry'
	| 'massage_and_bodywork'
	| 'nail_care'
	| 'other_beauty_and_personal_care'
	| 'salon_and_spa_management'
	| 'business_development'
	| 'bids_proposals_and_capture_management'
	| 'channel_development'
	| 'corporate_development'
	| 'corporate_strategy'
	| 'country_management'
	| 'franchise_development'
	| 'international_expansion'
	| 'market_development'
	| 'new_ventures_and_corporate_innovation'
	| 'other_business_development'
	| 'partnerships_and_alliances'
	| 'strategic_business_development'
	| 'community_and_social_services'
	| 'advocacy_public_policy'
	| 'case_management'
	| 'child_family_services'
	| 'community_health_services'
	| 'community_outreach'
	| 'counseling'
	| 'crisis_intervention'
	| 'family_caregiving'
	| 'fundraising_development'
	| 'grants_management'
	| 'nonprofit_program_management'
	| 'other_community_and_social_services'
	| 'philanthropy_and_foundation_relations'
	| 'rehabilitation_services'
	| 'religious_spiritual_services'
	| 'social_work'
	| 'volunteer_coordination'
	| 'consulting'
	| 'financial_consulting'
	| 'human_capital_consulting'
	| 'implementation_consulting'
	| 'it_consulting'
	| 'management_consulting'
	| 'marketing_and_sales_consulting'
	| 'operations_consulting'
	| 'other_consulting'
	| 'risk_consulting'
	| 'solutions_consulting'
	| 'strategy_consulting'
	| 'supply_chain_consulting'
	| 'sustainability_esg_consulting'
	| 'transformation_consulting'
	| 'customer_success_and_support'
	| 'call_center'
	| 'customer_community_management'
	| 'customer_education'
	| 'customer_experience'
	| 'customer_onboarding'
	| 'customer_retention'
	| 'customer_success'
	| 'customer_success_operations'
	| 'customer_support'
	| 'customer_support_operations'
	| 'implementation_services'
	| 'other_customer_success_and_support'
	| 'professional_services_and_customer_delivery'
	| 'renewals_management'
	| 'technical_support'
	| 'design'
	| 'brand_design'
	| 'design_management'
	| 'design_operations'
	| 'fashion_and_apparel_design'
	| 'fine_arts_illustration'
	| 'floristry'
	| 'graphic_design'
	| 'industrial_design'
	| 'interaction_design'
	| 'interior_and_environmental_design'
	| 'lighting_design'
	| 'motion_design'
	| 'other_design'
	| 'photography_visual_storytelling'
	| 'product_design'
	| 'service_design'
	| 'ui_ux'
	| 'web_design'
	| 'education'
	| 'academic_affairs'
	| 'admissions_enrollment'
	| 'adult_and_continuing_education'
	| 'alumni_development'
	| 'assessment_and_accreditation'
	| 'career_services'
	| 'corporate_training_enablement'
	| 'curriculum_development'
	| 'early_childhood_education'
	| 'education_policy'
	| 'education_technology'
	| 'higher_education_faculty'
	| 'instructional_design'
	| 'k12_instruction'
	| 'library_services'
	| 'online_learning_and_elearning'
	| 'other_education'
	| 'school_leadership_and_administration'
	| 'special_education'
	| 'student_affairs'
	| 'tutoring_and_test_preparation'
	| 'vocational_and_technical_education'
	| 'energy_mining_and_utilities'
	| 'energy_and_utilities_operations'
	| 'grid_transmission_and_distribution_operations'
	| 'mining_and_extractive_operations'
	| 'oil_and_gas_operations'
	| 'other_energy_mining_and_utilities'
	| 'power_generation_operations'
	| 'water_and_waste_operations'
	| 'engineering_technical'
	| 'aerospace_engineering'
	| 'artificial_intelligence_machine_learning'
	| 'bioengineering'
	| 'business_intelligence'
	| 'cad_and_drafting'
	| 'chemical_engineering'
	| 'civil_and_structural_engineering'
	| 'data_engineering'
	| 'data_science'
	| 'devops'
	| 'electrical_engineering'
	| 'embedded_and_firmware_engineering'
	| 'engineering_management'
	| 'engineering_ops_sre'
	| 'engineering_technician'
	| 'environmental_engineering'
	| 'geospatial_and_gis'
	| 'hardware_engineering_electronics'
	| 'industrial_engineering'
	| 'manufacturing_and_process_engineering'
	| 'marine_and_naval_engineering'
	| 'materials_engineering'
	| 'mechanical_engineering'
	| 'mobile_development'
	| 'other_engineering_technical'
	| 'platform_engineering'
	| 'robotics_and_automation'
	| 'software_development'
	| 'surveying_and_geomatics'
	| 'systems_engineering'
	| 'finance'
	| 'asset_and_wealth_management'
	| 'commercial_banking'
	| 'corporate_finance'
	| 'credit_and_lending'
	| 'financial_planning_analysis'
	| 'financial_risk_management'
	| 'financial_strategy'
	| 'financial_systems'
	| 'fraud_and_financial_crime'
	| 'insurance_actuarial_and_underwriting'
	| 'internal_audit_control'
	| 'investment_banking_and_capital_markets'
	| 'investor_relations'
	| 'mergers_acquisitions'
	| 'other_finance'
	| 'pricing_and_revenue_management'
	| 'project_finance'
	| 'real_estate_finance'
	| 'securities_and_commodities_trading'
	| 'tax_strategy_and_planning'
	| 'treasury'
	| 'general_management'
	| 'executive_leadership_and_general_management'
	| 'hospitality_food_and_guest_services'
	| 'casino_and_gaming_operations'
	| 'culinary_and_kitchen_operations'
	| 'event_hospitality_and_catering'
	| 'food_and_beverage_service'
	| 'guest_services_and_concierge'
	| 'hospitality_management'
	| 'hospitality_revenue_management'
	| 'hotel_and_lodging_operations'
	| 'housekeeping_and_accommodation_services'
	| 'other_hospitality_food_and_guest_services'
	| 'restaurant_operations'
	| 'travel_and_tourism_services'
	| 'human_resources'
	| 'compensation_benefits'
	| 'diversity_equity_inclusion'
	| 'employee_experience'
	| 'employee_labor_relations'
	| 'employee_wellbeing'
	| 'employer_branding'
	| 'global_mobility'
	| 'hr_business_partner'
	| 'hr_compliance'
	| 'hr_generalist_and_administration'
	| 'human_resource_information_system'
	| 'leadership_development'
	| 'learning_development'
	| 'organizational_development'
	| 'other_human_resources'
	| 'people_analytics'
	| 'people_operations'
	| 'recruiting_talent_acquisition'
	| 'succession_planning'
	| 'talent_management'
	| 'workforce_management'
	| 'workforce_planning'
	| 'information_technology'
	| 'business_continuity_disaster_recovery'
	| 'business_service_management_itsm'
	| 'cloud_engineering'
	| 'cybersecurity'
	| 'cybersecurity_operations'
	| 'data_center'
	| 'data_governance'
	| 'data_warehouse'
	| 'database_administration'
	| 'digital_transformation'
	| 'emerging_technology_innovation'
	| 'end_user_support'
	| 'enterprise_applications_erp_crm'
	| 'enterprise_architecture'
	| 'identity_and_access_management'
	| 'infrastructure'
	| 'integration_and_middleware'
	| 'it_asset_management'
	| 'it_governance_risk_and_compliance'
	| 'it_strategy'
	| 'it_training'
	| 'it_vendor_management'
	| 'network_operations_center'
	| 'networking'
	| 'observability_and_monitoring'
	| 'other_information_technology'
	| 'retail_store_systems'
	| 'solution_architecture'
	| 'technology_operations'
	| 'telecommunications'
	| 'virtualization'
	| 'legal'
	| 'antitrust_and_competition'
	| 'claims_and_disputes'
	| 'commercial_transactions'
	| 'compliance'
	| 'contracts'
	| 'corporate_and_securities_law'
	| 'corporate_secretary'
	| 'ediscovery'
	| 'ethics_and_investigations'
	| 'governance'
	| 'immigration_law'
	| 'intellectual_property_patent'
	| 'judiciary_and_courts'
	| 'labor_and_employment_law'
	| 'legal_counsel'
	| 'legal_operations'
	| 'legal_support_and_paralegal'
	| 'litigation'
	| 'other_legal'
	| 'privacy'
	| 'regulatory_affairs'
	| 'regulatory_law'
	| 'manufacturing_and_production'
	| 'food_and_beverage_production'
	| 'industrial_production_management'
	| 'manufacturing_and_plant_operations'
	| 'materials_and_fabrication'
	| 'other_manufacturing_and_production'
	| 'process_and_machine_operations'
	| 'production_and_assembly'
	| 'marketing'
	| 'account_based_marketing'
	| 'advertising'
	| 'affiliate_marketing'
	| 'brand_management'
	| 'community_marketing'
	| 'content_marketing'
	| 'conversion_rate_optimization'
	| 'customer_marketing'
	| 'demand_generation'
	| 'digital_marketing'
	| 'ecommerce_marketing'
	| 'event_marketing'
	| 'field_marketing'
	| 'growth_marketing'
	| 'influencer_creator_marketing'
	| 'lead_generation'
	| 'lifecycle_and_crm_marketing'
	| 'marketing_analytics_insights'
	| 'marketing_automation'
	| 'marketing_communications'
	| 'marketing_management'
	| 'marketing_operations'
	| 'other_marketing'
	| 'paid_search_and_performance_marketing'
	| 'partner_and_channel_marketing'
	| 'product_marketing'
	| 'search_engine_optimization'
	| 'social_media_marketing'
	| 'technical_marketing'
	| 'media_and_communication'
	| 'broadcast_production'
	| 'content_strategy'
	| 'copywriting'
	| 'corporate_communications'
	| 'creative_writing_authoring'
	| 'crisis_communications'
	| 'digital_content_production'
	| 'editorial'
	| 'foreign_affairs'
	| 'government_affairs'
	| 'internal_communications'
	| 'journalism_reporting'
	| 'media_relations'
	| 'multimedia_audiovisual'
	| 'other_media_and_communication'
	| 'podcast_and_audio_production'
	| 'public_affairs'
	| 'public_relations'
	| 'publishing'
	| 'speechwriting'
	| 'technical_writing'
	| 'translation_localization'
	| 'medical_health'
	| 'anesthesiology'
	| 'athletic_training'
	| 'audiology'
	| 'behavioral_and_mental_health'
	| 'cardiology'
	| 'chiropractics'
	| 'clinical_systems'
	| 'complementary_and_alternative_medicine'
	| 'dentistry'
	| 'dermatology'
	| 'emergency_medicine'
	| 'epidemiology'
	| 'exercise_physiology'
	| 'gastroenterology'
	| 'health_information_management_and_medical_coding'
	| 'health_promotion_and_clinical_wellness'
	| 'healthcare_operations'
	| 'home_health_and_long_term_care'
	| 'infectious_disease'
	| 'laboratory_and_diagnostics'
	| 'medical_administration'
	| 'medical_education_training'
	| 'neurology'
	| 'nursing'
	| 'nutrition_dietetics'
	| 'obstetrics_gynecology'
	| 'occupational_health'
	| 'occupational_therapy'
	| 'oncology'
	| 'ophthalmology'
	| 'optometry'
	| 'orthopedics'
	| 'other_medical_health'
	| 'pathology'
	| 'patient_care_support'
	| 'pediatrics'
	| 'pharmacy'
	| 'physical_therapy'
	| 'physicians_and_general_medicine'
	| 'primary_care_family_and_internal_medicine'
	| 'psychiatry'
	| 'psychology'
	| 'public_health'
	| 'radiology'
	| 'respiratory_therapy'
	| 'speech_language_pathology'
	| 'sports_medicine'
	| 'surgery'
	| 'urology'
	| 'veterinary_medicine'
	| 'military_and_protective_services'
	| 'corrections'
	| 'customs_and_border_security'
	| 'emergency_management'
	| 'emergency_response'
	| 'enlisted_operations'
	| 'fire_and_rescue'
	| 'intelligence_security'
	| 'investigations'
	| 'law_enforcement'
	| 'loss_prevention'
	| 'officer_command'
	| 'other_military_and_protective_services'
	| 'private_security'
	| 'protective_intelligence'
	| 'security_operations'
	| 'operations'
	| 'business_operations'
	| 'event_management_production'
	| 'field_operations'
	| 'health_safety_and_environment'
	| 'inventory_and_materials_management'
	| 'operational_excellence_and_process_improvement'
	| 'other_operations'
	| 'service_delivery'
	| 'shared_services'
	| 'store_operations'
	| 'supply_chain'
	| 'product_management'
	| 'general_product_management'
	| 'growth_product_management'
	| 'other_product_management'
	| 'platform_product_management'
	| 'product_analytics'
	| 'product_development'
	| 'product_discovery'
	| 'product_operations'
	| 'product_owner'
	| 'product_portfolio_management'
	| 'product_strategy'
	| 'technical_product_management'
	| 'program_and_project_management'
	| 'change_management'
	| 'construction_project_management'
	| 'delivery_management'
	| 'implementation_project_management'
	| 'monitoring_evaluation_and_learning'
	| 'other_program_and_project_management'
	| 'pmo'
	| 'portfolio_management'
	| 'program_management'
	| 'project_controls_and_planning'
	| 'project_management'
	| 'scrum_master_agile_coach'
	| 'technical_program_management'
	| 'transformation_program_management'
	| 'public_administration_and_government'
	| 'defense_policy'
	| 'diplomacy_and_foreign_service'
	| 'elected_office_and_legislative_affairs'
	| 'government_program_administration'
	| 'other_public_administration_and_government'
	| 'public_administration_and_civil_service'
	| 'public_finance_and_tax_administration'
	| 'public_policy_and_policy_analysis'
	| 'regulatory_and_inspection_services'
	| 'urban_and_regional_planning'
	| 'purchasing'
	| 'category_management'
	| 'contract_management'
	| 'direct_materials_procurement'
	| 'indirect_procurement'
	| 'other_purchasing'
	| 'procurement'
	| 'procurement_analytics'
	| 'purchasing_operations'
	| 'spend_analysis'
	| 'strategic_sourcing'
	| 'supplier_relationship_management'
	| 'vendor_management'
	| 'quality_assurance'
	| 'manufacturing_quality'
	| 'other_quality_assurance'
	| 'quality_audit'
	| 'quality_control'
	| 'quality_management'
	| 'regulatory_quality'
	| 'software_testing'
	| 'supplier_quality'
	| 'test_automation'
	| 'test_engineering'
	| 'validation'
	| 'real_estate'
	| 'acquisitions_and_dispositions'
	| 'brokerage_and_real_estate_sales'
	| 'commercial_real_estate'
	| 'leasing'
	| 'other_real_estate'
	| 'property_management'
	| 'real_estate_asset_management'
	| 'real_estate_development'
	| 'real_estate_investment'
	| 'real_estate_operations'
	| 'residential_real_estate'
	| 'tenant_relations'
	| 'valuation_and_appraisal'
	| 'workplace_real_estate'
	| 'research'
	| 'academic_research'
	| 'clinical_research'
	| 'clinical_trials'
	| 'competitive_intelligence'
	| 'consumer_insights'
	| 'economic_affairs'
	| 'laboratory_research'
	| 'market_research'
	| 'medical_research'
	| 'operations_research'
	| 'other_research'
	| 'policy_research'
	| 'qualitative_research'
	| 'quantitative_research'
	| 'research_development'
	| 'research_operations'
	| 'scientific_research'
	| 'social_and_behavioral_research'
	| 'user_research'
	| 'sales'
	| 'account_executive_and_new_business_sales'
	| 'account_management'
	| 'channel_sales'
	| 'commercial_operations'
	| 'enterprise_sales'
	| 'field_outside_sales'
	| 'inside_sales'
	| 'insurance_sales_and_brokerage'
	| 'other_sales'
	| 'partner_sales'
	| 'retail_merchandising'
	| 'retail_sales'
	| 'revenue_operations'
	| 'sales_compensation_and_planning'
	| 'sales_development'
	| 'sales_enablement'
	| 'sales_engineering'
	| 'sales_management'
	| 'sales_operations'
	| 'sales_training'
	| 'strategic_and_key_accounts'
	| 'territory_sales'
	| 'skilled_trades_construction_and_maintenance'
	| 'automotive_service_and_repair'
	| 'building_and_grounds_services'
	| 'construction_estimating'
	| 'construction_operations'
	| 'construction_trades'
	| 'electrical_trades'
	| 'facilities_management'
	| 'field_service_technical'
	| 'heavy_equipment_operation'
	| 'installation_and_repair'
	| 'maintenance_reliability_and_mro'
	| 'mechanical_and_hvac_trades'
	| 'other_skilled_trades_construction_and_maintenance'
	| 'plumbing_and_pipefitting'
	| 'sports_and_recreation'
	| 'fitness_and_personal_training'
	| 'other_sports_and_recreation'
	| 'professional_athletes'
	| 'recreation_and_leisure_services'
	| 'sports_coaching'
	| 'sports_management_and_operations'
	| 'sports_officiating'
	| 'sports_science_and_performance_coaching'
	| 'transportation_and_logistics'
	| 'cabin_crew_and_inflight_services'
	| 'dispatch_and_transport_coordination'
	| 'fleet_management'
	| 'flight_operations_and_pilots'
	| 'import_export_and_customs'
	| 'logistics'
	| 'maritime_and_deck_operations'
	| 'order_management_and_fulfillment'
	| 'other_transportation_and_logistics'
	| 'road_and_rail_transport'
	| 'transportation_operations'
	| 'warehouse_operations'
	| 'unknown';

export type AiarkEducationDateRangeInput = {
	/** Lower bound (inclusive). Omit for open start. */
	start?: number;
	/** Upper bound (inclusive). Omit for open end. */
	end?: number;
	/** `true` = currently studying (no end date). */
	present?: boolean;
};

export type AiarkFilterWithAllAnyInput = {
	any?: AiarkIncludeExcludeStringsInput;
	all?: AiarkIncludeExcludeStringsInput;
};

export type AiarkFilterWithAllAnyAndRangeEnumForLanguageAccountInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeLanguageEnumsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeLanguageEnumsInput;
	/** Numeric range(s): `{start, end}`. Omit `start` or `end` for open-ended bounds. */
	range?: AiarkSingleRangeLanguageInput;
};

export type AiarkFilterWithAllAnyAndRangePlusSearchMatchWithLanguageEnumsContactInput =
	{
		/** OR logic — matches if at least ONE value matches. More values = broader results. */
		any?: AiarkIncludeExcludeContactLanguageEnumsPlusSearchMatchInput;
		/** AND logic — matches only if EVERY value matches. More values = narrower results. */
		all?: AiarkIncludeExcludeContactLanguageEnumsPlusSearchMatchInput;
		/** Numeric range(s): `{start, end}`. Omit `start` or `end` for open-ended bounds. */
		range?: AiarkSingleRangeContactLanguageInput;
	};

export type AiarkFilterWithAllAnyCertificationInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeCertificationStringsPlusSearchMatchInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeCertificationStringsPlusSearchMatchInput;
};

export type AiarkFilterWithAllAnyCompanyIdsInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeCompanyIdStringsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeCompanyIdStringsInput;
};

export type AiarkFilterWithAllAnyCompanyKeywordsAccountInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeCompanyKeywordsAccountInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeCompanyKeywordsAccountInput;
};

export type AiarkFilterWithAllAnyCompanyTypeInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeCompanyTypeEnumsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeCompanyTypeEnumsInput;
};

export type AiarkFilterWithAllAnyContactDepartmentAndFunctionInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeContactDepartmentAndFunctionEnumsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeContactDepartmentAndFunctionEnumsInput;
};

export type AiarkFilterWithAllAnyContactLinkedinInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeContactLinkedinStringsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeContactLinkedinStringsInput;
};

export type AiarkFilterWithAllAnyContactLocationInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeContactLocationStringsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeContactLocationStringsInput;
};

export type AiarkFilterWithAllAnyContactProfileBadgeInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeContactProfileBadgeEnumsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeContactProfileBadgeEnumsInput;
};

export type AiarkFilterWithAllAnyContactSeniorityInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeContactSeniorityLevelEnumsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeContactSeniorityLevelEnumsInput;
};

export type AiarkFilterWithAllAnyContactSocialMediaInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeContactSocialMediaEnumsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeContactSocialMediaEnumsInput;
};

export type AiarkFilterWithAllAnyContactSocialMediaLinkInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeContactSocialMediaLinkStringsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeContactSocialMediaLinkStringsInput;
};

export type AiarkFilterWithAllAnyDomainInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeDomainStringsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeDomainStringsInput;
};

export type AiarkFilterWithAllAnyEducationDegreeInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeEducationDegreeStringsPlusSearchMatchInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeEducationDegreeStringsPlusSearchMatchInput;
};

export type AiarkFilterWithAllAnyEducationFieldOfStudyInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeEducationFieldOfStudyStringsPlusSearchMatchInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeEducationFieldOfStudyStringsPlusSearchMatchInput;
};

export type AiarkFilterWithAllAnyEducationSchoolInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeEducationSchoolIdStringsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeEducationSchoolIdStringsInput;
};

export type AiarkFilterWithAllAnyFullNameInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeFullNameStringsPlusSearchMatchInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeFullNameStringsPlusSearchMatchInput;
};

export type AiarkFilterWithAllAnyIndustriesInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeIndustriesPlusSearchMatchInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeIndustriesPlusSearchMatchInput;
};

export type AiarkFilterWithAllAnyJobPostEmploymentTypeInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeJobPostEmploymentTypeEnumsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeJobPostEmploymentTypeEnumsInput;
};

export type AiarkFilterWithAllAnyJobPostLanguageInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeJobPostLanguageEnumsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeJobPostLanguageEnumsInput;
};

export type AiarkFilterWithAllAnyJobPostSeniorityInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeJobPostSeniorityEnumsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeJobPostSeniorityEnumsInput;
};

export type AiarkFilterWithAllAnyJobTitleInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeJobTitleStringsPlusSearchMatchInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeJobTitleStringsPlusSearchMatchInput;
};

export type AiarkFilterWithAllAnyLinkedinInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeLinkedinStringsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeLinkedinStringsInput;
};

export type AiarkFilterWithAllAnyLocationInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeLocationStringsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeLocationStringsInput;
};

export type AiarkFilterWithAllAnyMailPlatformInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeMailPlatformEnumsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeMailPlatformEnumsInput;
};

export type AiarkFilterWithAllAnyMailSecurityInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeMailSecurityEnumsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeMailSecurityEnumsInput;
};

export type AiarkFilterWithAllAnyNaicsInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeNaicsStringsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeNaicsStringsInput;
};

export type AiarkFilterWithAllAnyNameInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeNameStringsPlusSearchMatchInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeNameStringsPlusSearchMatchInput;
};

export type AiarkFilterWithAllAnyPeopleKeywordsContactInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludePeopleKeywordsContactInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludePeopleKeywordsContactInput;
};

export type AiarkFilterWithAllAnyPhoneNumberInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludePhoneNumberStringsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludePhoneNumberStringsInput;
};

export type AiarkFilterWithAllAnyPlusSearchMatchInput = {
	any?: AiarkIncludeExcludeStringsPlusSearchMatchInput;
	all?: AiarkIncludeExcludeStringsPlusSearchMatchInput;
};

export type AiarkFilterWithAllAnyProductAndServicesInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeProductAndServicesPlusSearchMatchInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeProductAndServicesPlusSearchMatchInput;
};

export type AiarkFilterWithAllAnySkillInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeSkillStringsPlusSearchMatchInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeSkillStringsPlusSearchMatchInput;
};

export type AiarkFilterWithAllAnySocialMediaInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeSocialMediaEnumsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeSocialMediaEnumsInput;
};

export type AiarkFilterWithAllAnySocialMediaLinkInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeSocialMediaLinkStringsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeSocialMediaLinkStringsInput;
};

export type AiarkFilterWithAllAnyTechnologiesInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeTechnologiesPlusSearchMatchInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeTechnologiesPlusSearchMatchInput;
};

export type AiarkFilterWithAllAnyTechnologyInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeTechnologyStringsInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeTechnologyStringsInput;
};

export type AiarkFilterWithAllAnyUrlInput = {
	/** OR logic — matches if at least ONE value matches. More values = broader results. */
	any?: AiarkIncludeExcludeUrlStringsPlusSearchMatchInput;
	/** AND logic — matches only if EVERY value matches. More values = narrower results. */
	all?: AiarkIncludeExcludeUrlStringsPlusSearchMatchInput;
};

export type AiarkFoundedYearWithTypeInput = {
	/** The type of founded year filter. */
	type?: 'ALL' | 'NONE' | 'RANGE';
	/** Range object with start and end values. Required when type is RANGE. */
	range?: AiarkSingleRangeInput;
};

export type AiarkIncludeExcludeCertificationStringsPlusSearchMatchInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
	/** Values a record must NOT match. */
	exclude?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
};

export type AiarkIncludeExcludeCompanyIdStringsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<string>;
	/** Values a record must NOT match. */
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeCompanyKeywordsAccountInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: AiarkCompanyKeywordDataAccountInput;
	/** Values a record must NOT match. */
	exclude?: AiarkCompanyKeywordDataAccountInput;
};

export type AiarkIncludeExcludeCompanyTypeEnumsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<AiarkCompanyTypeEnumInput>;
	/** Values a record must NOT match. */
	exclude?: Array<AiarkCompanyTypeEnumInput>;
};

export type AiarkIncludeExcludeContactDepartmentAndFunctionEnumsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<AiarkDepartmentAndFunctionEnumInput>;
	/** Values a record must NOT match. */
	exclude?: Array<AiarkDepartmentAndFunctionEnumInput>;
};

export type AiarkIncludeExcludeContactLanguageEnumsPlusSearchMatchInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<AiarkContactLanguageEnumInput>;
	};
	/** Values a record must NOT match. */
	exclude?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<AiarkContactLanguageEnumInput>;
	};
};

export type AiarkIncludeExcludeContactLinkedinStringsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<string>;
	/** Values a record must NOT match. */
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeContactLocationStringsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<string>;
	/** Values a record must NOT match. */
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeContactProfileBadgeEnumsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<AiarkProfileBadgeEnumInput>;
	/** Values a record must NOT match. */
	exclude?: Array<AiarkProfileBadgeEnumInput>;
};

export type AiarkIncludeExcludeContactSeniorityLevelEnumsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<AiarkSeniorityLevelEnumInput>;
	/** Values a record must NOT match. */
	exclude?: Array<AiarkSeniorityLevelEnumInput>;
};

export type AiarkIncludeExcludeContactSocialMediaEnumsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<AiarkSocialMediaEnumInput>;
	/** Values a record must NOT match. */
	exclude?: Array<AiarkSocialMediaEnumInput>;
};

export type AiarkIncludeExcludeContactSocialMediaLinkStringsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<string>;
	/** Values a record must NOT match. */
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeDomainStringsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<string>;
	/** Values a record must NOT match. */
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeEducationDegreeStringsPlusSearchMatchInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
	/** Values a record must NOT match. */
	exclude?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
};

export type AiarkIncludeExcludeEducationFieldOfStudyStringsPlusSearchMatchInput =
	{
		/** Values a record MUST match (subject to any/all logic). */
		include?: {
			mode?: AiarkSearchMatchModeEnumInput;
			content?: Array<string>;
		};
		/** Values a record must NOT match. */
		exclude?: {
			mode?: AiarkSearchMatchModeEnumInput;
			content?: Array<string>;
		};
	};

export type AiarkIncludeExcludeEducationSchoolIdStringsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<string>;
	/** Values a record must NOT match. */
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeFullNameStringsPlusSearchMatchInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
	/** Values a record must NOT match. */
	exclude?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
};

export type AiarkIncludeExcludeIndustriesPlusSearchMatchInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<AiarkIndustryEnumInput>;
	};
	/** Values a record must NOT match. */
	exclude?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<AiarkIndustryEnumInput>;
	};
};

export type AiarkIncludeExcludeJobPostEmploymentTypeEnumsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<AiarkJobPostEmploymentTypeEnumInput>;
	/** Values a record must NOT match. */
	exclude?: Array<AiarkJobPostEmploymentTypeEnumInput>;
};

export type AiarkIncludeExcludeJobPostLanguageEnumsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<AiarkJobPostLanguageEnumInput>;
	/** Values a record must NOT match. */
	exclude?: Array<AiarkJobPostLanguageEnumInput>;
};

export type AiarkIncludeExcludeJobPostSeniorityEnumsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<AiarkJobPostSeniorityEnumInput>;
	/** Values a record must NOT match. */
	exclude?: Array<AiarkJobPostSeniorityEnumInput>;
};

export type AiarkIncludeExcludeJobTitleStringsPlusSearchMatchInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
	/** Values a record must NOT match. */
	exclude?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
};

export type AiarkIncludeExcludeLanguageEnumsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<AiarkLanguageEnumInput>;
	/** Values a record must NOT match. */
	exclude?: Array<AiarkLanguageEnumInput>;
};

export type AiarkIncludeExcludeLinkedinStringsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<string>;
	/** Values a record must NOT match. */
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeLocationStringsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<string>;
	/** Values a record must NOT match. */
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeMailPlatformEnumsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<AiarkMailPlatformEnumInput>;
	/** Values a record must NOT match. */
	exclude?: Array<AiarkMailPlatformEnumInput>;
};

export type AiarkIncludeExcludeMailSecurityEnumsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<AiarkMailSecurityEnumInput>;
	/** Values a record must NOT match. */
	exclude?: Array<AiarkMailSecurityEnumInput>;
};

export type AiarkIncludeExcludeNaicsStringsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<string>;
	/** Values a record must NOT match. */
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeNameStringsPlusSearchMatchInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
	/** Values a record must NOT match. */
	exclude?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
};

export type AiarkIncludeExcludePeopleKeywordsContactInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: AiarkPeopleKeywordDataContactInput;
	/** Values a record must NOT match. */
	exclude?: AiarkPeopleKeywordDataContactInput;
};

export type AiarkIncludeExcludePhoneNumberStringsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<string>;
	/** Values a record must NOT match. */
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeProductAndServicesPlusSearchMatchInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
	/** Values a record must NOT match. */
	exclude?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
};

export type AiarkIncludeExcludeSkillStringsPlusSearchMatchInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
	/** Values a record must NOT match. */
	exclude?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
};

export type AiarkIncludeExcludeSocialMediaEnumsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<AiarkSocialMediaEnumInput>;
	/** Values a record must NOT match. */
	exclude?: Array<AiarkSocialMediaEnumInput>;
};

export type AiarkIncludeExcludeSocialMediaLinkStringsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<string>;
	/** Values a record must NOT match. */
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeStringsInput = {
	include?: Array<string>;
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeStringsPlusSearchMatchInput = {
	include?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
	exclude?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
};

export type AiarkIncludeExcludeTechnologiesPlusSearchMatchInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
	/** Values a record must NOT match. */
	exclude?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
};

export type AiarkIncludeExcludeTechnologyStringsInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: Array<string>;
	/** Values a record must NOT match. */
	exclude?: Array<string>;
};

export type AiarkIncludeExcludeUrlStringsPlusSearchMatchInput = {
	/** Values a record MUST match (subject to any/all logic). */
	include?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
	/** Values a record must NOT match. */
	exclude?: {
		mode?: AiarkSearchMatchModeEnumInput;
		content?: Array<string>;
	};
};

export type AiarkIndustryEnumInput =
	| 'alternative medicine'
	| 'animation and post-production'
	| 'artists and writers'
	| 'aviation and aerospace component manufacturing'
	| 'biotechnology research'
	| 'capital markets'
	| 'chemical manufacturing'
	| 'education administration programs'
	| 'entertainment providers'
	| 'environmental services'
	| 'events services'
	| 'fundraising'
	| 'hospitality'
	| 'information services'
	| 'international affairs'
	| 'investment banking'
	| 'it services and it consulting'
	| 'law enforcement'
	| 'law practice'
	| 'legislative offices'
	| 'movies, videos, and sound'
	| 'oil and gas'
	| 'online audio and video media'
	| 'packaging and containers manufacturing'
	| 'performing arts'
	| 'pharmaceutical manufacturing'
	| 'printing services'
	| 'professional training and coaching'
	| 'real estate'
	| 'research services'
	| 'software development'
	| 'strategic management services'
	| 'truck transportation'
	| 'wellness and fitness services'
	| 'wholesale'
	| 'wireless services'
	| 'mining'
	| 'photography'
	| 'accounting'
	| 'airlines and aviation'
	| 'armed forces'
	| 'automation machinery manufacturing'
	| 'banking'
	| 'broadcast media production and distribution'
	| 'business consulting and services'
	| 'civic and social organizations'
	| 'civil engineering'
	| 'computer games'
	| 'computer hardware manufacturing'
	| 'computers and electronics manufacturing'
	| 'construction'
	| 'consumer services'
	| 'design services'
	| 'e-learning providers'
	| 'facilities services'
	| 'financial services'
	| 'fisheries'
	| 'food and beverage manufacturing'
	| 'gambling facilities and casinos'
	| 'glass, ceramics and concrete manufacturing'
	| 'government relations services'
	| 'higher education'
	| 'investment management'
	| 'libraries'
	| 'machinery manufacturing'
	| 'media production'
	| 'medical equipment manufacturing'
	| 'mobile gaming apps'
	| 'nanotechnology research'
	| 'non-profit organizations'
	| 'outsourcing and offshoring consulting'
	| 'philanthropic fundraising services'
	| 'political organizations'
	| 'public relations and communications services'
	| 'recreational facilities'
	| 'religious institutions'
	| 'restaurants'
	| 'retail'
	| 'retail apparel and fashion'
	| 'retail art supplies'
	| 'semiconductor manufacturing'
	| 'staffing and recruiting'
	| 'technology, information and internet'
	| 'think tanks'
	| 'translation and localization'
	| 'travel arrangements'
	| 'venture capital and private equity principals'
	| 'veterinary services'
	| 'warehousing and storage'
	| 'wholesale building materials'
	| 'wholesale import and export'
	| 'writing and editing'
	| 'legal services'
	| 'manufacturing'
	| 'musicians'
	| 'market research'
	| 'administration of justice'
	| 'advertising services'
	| 'alternative dispute resolution'
	| 'appliances, electrical, and electronics manufacturing'
	| 'architecture and planning'
	| 'beverage manufacturing'
	| 'book and periodical publishing'
	| 'computer and network security'
	| 'computer networking products'
	| 'dairy product manufacturing'
	| 'defense and space manufacturing'
	| 'executive offices'
	| 'farming'
	| 'food and beverage services'
	| 'freight and package transportation'
	| 'furniture and home furnishings manufacturing'
	| 'government administration'
	| 'graphic design'
	| 'hospitals and health care'
	| 'human resources services'
	| 'individual and family services'
	| 'industrial machinery manufacturing'
	| 'insurance'
	| 'international trade and development'
	| 'leasing non-residential real estate'
	| 'maritime transportation'
	| 'medical practices'
	| 'mental health care'
	| 'motor vehicle manufacturing'
	| 'museums, historical sites, and zoos'
	| 'newspaper publishing'
	| 'paper and forest product manufacturing'
	| 'personal care product manufacturing'
	| 'plastics manufacturing'
	| 'primary and secondary education'
	| 'public policy offices'
	| 'public safety'
	| 'railroad equipment manufacturing'
	| 'ranching'
	| 'renewable energy semiconductor manufacturing'
	| 'retail groceries'
	| 'retail luxury goods and jewelry'
	| 'retail office equipment'
	| 'security and investigations'
	| 'shipbuilding'
	| 'spectator sports'
	| 'sporting goods manufacturing'
	| 'telecommunications'
	| 'textile manufacturing'
	| 'tobacco manufacturing'
	| 'transportation, logistics, supply chain and storage'
	| 'utilities';

/** The hiring company. Every result includes the company's AI Ark `id`, ready to use in People Search `contact.company`. */
export type AiarkJobPostCompanyFilterInput = {
	/** The hiring company's **AI Ark company ID (UUID)** — the most precise way to find job posts of a fixed set of accounts. **Where to get IDs:** call Company Search (`POST /v1/companies`) — each result contains the company `id`. Company IDs also appear in every People Search result under… */
	id?: AiarkFilterWithAllAnyInput;
	/** The hiring company's website domain, case-insensitive. The bare domain is recommended; full URLs (`https://www.sap.com/`) are accepted and reduced to the domain. Use `exclude` to leave out your existing customers or competitors. Max 300 values. ```json "domain": { "any": { "include": ["sap.com"]… */
	domain?: AiarkFilterWithAllAnyInput;
	/** The hiring company's name as shown on the post. Supports `SMART`, `WORD` and `STRICT`. Names are not unique — `STRICT` `SAP` also matches other companies named `SAP` — so prefer `id`, `domain` or `linkedin` to target an exact company. ```json "name": { "any": { "include": { "mode": "STRICT",… */
	name?: AiarkFilterWithAllAnyPlusSearchMatchInput;
	/** The hiring company's LinkedIn URL. Provide the **full URL** (e.g. `https://www.linkedin.com/company/sap`), not the slug. ```json "linkedin": { "any": { "include": ["https://www.linkedin.com/company/sap"] } } ``` */
	linkedin?: AiarkFilterWithAllAnyInput;
};

export type AiarkJobPostDateWithTypeInput = {
	/** `RANGE` = date in the range, `ALL` = date is present, `NONE` = date is missing. */
	type?: 'ALL' | 'NONE' | 'RANGE';
	/** Required when type is RANGE. */
	range?: {
		/** First day (inclusive), `YYYY-MM-DD`. Omit for an open start. */
		start?: string;
		/** Last day (inclusive — the whole day counts), `YYYY-MM-DD`. Omit for an open end. */
		end?: string;
	};
};

export type AiarkJobPostEmploymentTypeEnumInput =
	| 'full_time'
	| 'part_time'
	| 'contract'
	| 'temporary'
	| 'internship'
	| 'volunteer';

/** **Match modes & combination logic** Text filters (`title`, `description`, `titleOrDescription`, `location`, `company.name`) accept a `mode` that controls how your search terms are matched: - **`SMART`** — every word must appear, in any order. `sales manager` matches `Manager, Inside Sales`. -… */
export type AiarkJobPostFilterInput = {
	/** The job post ID — the numeric job ID from the post's LinkedIn URL (`https://www.linkedin.com/jobs/view/...-4466524988` → `4466524988`). Use it to fetch specific posts you already know, or to exclude posts you have already processed. Max 300 IDs per array. ```json "id": { "any": { "include":… */
	id?: AiarkFilterWithAllAnyInput;
	/** The job title of the post — the main filter for finding companies hiring for a role. Supports all three match modes: - **`SMART`** — every word must appear in the title, in any order. `sales manager` matches `Sales Manager DACH`, `Regional Sales Manager` and `Manager, Inside Sales`. Use SMART… */
	title?: AiarkFilterWithAllAnyPlusSearchMatchInput;
	/** Words or phrases in the full text of the job post — responsibilities, requirements, tools, benefits. Use it to find posts that mention a pain point, a process or a tool your product relates to (e.g. `cold calling`, `SOC 2`, `data migration`). Supports **`SMART`** (every word must appear, in any… */
	description?: AiarkFilterWithAllAnyPlusSearchMatchInput;
	/** Words or phrases in the job title **or** the job description — a post matches if the value appears in either one. Use it to catch every post about a topic, whether it is in the title (`Salesforce Administrator`) or only mentioned in the text (`experience with Salesforce`). Supports **`SMART`**… */
	titleOrDescription?: AiarkFilterWithAllAnyPlusSearchMatchInput;
	/** Where the job is located. Searches the normalized location (`Munich, Bavaria, Germany, Europe`) and the location as written on the post (`Greater Munich Metropolitan Area`, `Sacramento, CA`), so countries, states, cities, continents and metro areas all work. Supports all three match modes: -… */
	location?: AiarkFilterWithAllAnyPlusSearchMatchInput;
	/** The employment type of the job, as shown on the post. Case-insensitive; `full_time` and `full-time` are both accepted. Allowed values (6): `full_time`, `part_time`, `contract`, `temporary`, `internship`, `volunteer`. ```json "employmentType": { "any": { "include": ["full_time", "contract"] } } ``` */
	employmentType?: AiarkFilterWithAllAnyJobPostEmploymentTypeInput;
	/** The seniority level of the role, as shown on the post. Case-insensitive; `mid_senior` and `mid-senior` are both accepted. Not every post has a seniority level — about 8 in 10 do. Allowed values (6): `internship`, `entry`, `associate`, `mid_senior`, `director`, `executive`. Note: these are the… */
	seniority?: AiarkFilterWithAllAnyJobPostSeniorityInput;
	/** The industry of the hiring company as shown on the post (LinkedIn industry names). Exact value, case-insensitive. Full list in <a href="https://ai-ark.com/static/job-post-industries.csv?v=2">job-post-industries.csv</a> (766). Note: these values differ from the Company Search `account.industries`… */
	industries?: AiarkFilterWithAllAnyInput;
	/** Technologies mentioned in the job post — the tools the hiring team uses or wants experience with. Matches a technology **name** (`Salesforce`) or a **category** (`HR & Payroll`). Exact value, case-insensitive. Full lists in <a… */
	technologies?: AiarkFilterWithAllAnyInput;
	/** The salary in **USD per year**. Salaries in any currency and period are converted, so posts can be compared (hourly, weekly and monthly salaries are annualized). A post matches when its salary range **overlaps** your range: a post paying 70,000–90,000 matches `start: 80000, end: 150000`. Only… */
	yearlySalaryUsd?: {
		/** `RANGE` = salary overlaps the range, `ALL` = only posts that show a salary, `NONE` = only posts without a salary. */
		type?: 'ALL' | 'NONE' | 'RANGE';
		/** Range in USD per year. Required when type is RANGE. Omit `start` or `end` for an open range. */
		range?: AiarkSingleRangeInput;
	};
	language?: AiarkJobPostLanguageFilterInput;
	/** Who posted the job. `DIRECT` = the hiring company posted the job itself; `AGENCY` = a recruiting or staffing agency posted it on behalf of a client. Use `DIRECT` to reach the actual employer — agency posts list the agency as the company, not the company that is hiring. ```json "hiringModel":… */
	hiringModel?: AiarkJobPostHiringModelEnumInput;
	/** The date the job was posted. Use it to target fresh hiring signals — e.g. jobs posted in the last 30 days. Dates are `YYYY-MM-DD`; both `start` and `end` are inclusive. ```json "postedAt": { "type": "RANGE", "range": { "start": "2026-10-01", "end": "2026-10-25" } } ``` */
	postedAt?: AiarkJobPostDateWithTypeInput;
	/** The date the job post expires. Set `start` to today to keep only jobs that are still open; set `end` to today to find jobs that have already closed. ```json "expiredAt": { "type": "RANGE", "range": { "start": "2026-10-25" } } ``` */
	expiredAt?: AiarkJobPostDateWithTypeInput;
	/** The date AI Ark first collected the job post — can be later than `postedAt`. Use it to pull only posts added since your last sync, without missing posts that were published earlier but collected later. ```json "created": { "type": "RANGE", "range": { "start": "2026-10-21" } } ``` */
	created?: AiarkJobPostDateWithTypeInput;
};

export type AiarkJobPostHiringModelEnumInput = 'DIRECT' | 'AGENCY';

export type AiarkJobPostLanguageEnumInput =
	| 'english'
	| 'german'
	| 'french'
	| 'dutch'
	| 'portuguese'
	| 'spanish'
	| 'chinese'
	| 'italian'
	| 'swedish'
	| 'korean'
	| 'polish'
	| 'japanese'
	| 'czech'
	| 'turkish'
	| 'danish'
	| 'vietnamese'
	| 'norwegian'
	| 'greek'
	| 'finnish'
	| 'indonesian'
	| 'hungarian'
	| 'romanian'
	| 'arabic'
	| 'russian'
	| 'catalan'
	| 'ukrainian'
	| 'hebrew'
	| 'slovak'
	| 'lithuanian'
	| 'thai'
	| 'croatian'
	| 'slovenian'
	| 'latvian'
	| 'bulgarian'
	| 'azerbaijani'
	| 'albanian'
	| 'serbian'
	| 'georgian'
	| 'estonian'
	| 'luxembourgish'
	| 'latin'
	| 'bengali'
	| 'armenian'
	| 'welsh'
	| 'hindi'
	| 'macedonian'
	| 'serbo-croatian'
	| 'persian'
	| 'burmese'
	| 'malay'
	| 'dhivehi'
	| 'marathi'
	| 'khmer'
	| 'malayalam'
	| 'mongolian'
	| 'basque'
	| 'icelandic'
	| 'afrikaans'
	| 'esperanto'
	| 'kazakh'
	| 'uzbek'
	| 'galician'
	| 'urdu'
	| 'irish'
	| 'tagalog'
	| 'tamil'
	| 'nepali'
	| 'oriya'
	| 'punjabi'
	| 'pashto'
	| 'telugu'
	| 'western frisian'
	| 'amharic'
	| 'egyptian arabic'
	| 'tatar'
	| 'cebuano'
	| 'central kurdish'
	| 'sinhala'
	| 'gujarati'
	| 'lao'
	| 'maltese'
	| 'assamese'
	| 'breton'
	| 'interlingua'
	| 'lojban'
	| 'low german'
	| 'mazanderani'
	| 'minangkabau'
	| 'scottish gaelic'
	| 'waray';

/** The language of the job post. */
export type AiarkJobPostLanguageFilterInput = {
	/** The language the post is written in, detected from the post text. Language name in English, lowercase (case-insensitive). Allowed values (90) are listed in the enum. Useful to reach teams that work in a given language — e.g. German-language posts in Switzerland — or to keep only English posts… */
	name?: AiarkFilterWithAllAnyJobPostLanguageInput;
};

export type AiarkJobPostSeniorityEnumInput =
	| 'internship'
	| 'entry'
	| 'associate'
	| 'mid_senior'
	| 'director'
	| 'executive';

export type AiarkLanguageEnumInput =
	| 'english'
	| 'spanish'
	| 'french'
	| 'portuguese'
	| 'german'
	| 'dutch'
	| 'italian'
	| 'chinese'
	| 'turkish'
	| 'polish'
	| 'russian'
	| 'swedish'
	| 'arabic'
	| 'indonesian'
	| 'danish'
	| 'czech'
	| 'norwegian'
	| 'japanese'
	| 'korean'
	| 'romanian'
	| 'ukrainian'
	| 'thai'
	| 'hindi'
	| 'malay'
	| 'tagalog'
	| 'vietnamese'
	| 'finnish'
	| 'persian'
	| 'greek'
	| 'hungarian'
	| 'bengali'
	| 'marathi'
	| 'telugu'
	| 'panjabi'
	| 'serbian'
	| 'slovak'
	| 'croatian'
	| 'lithuanian'
	| 'latvian'
	| 'albanian'
	| 'icelandic'
	| 'armenian'
	| 'bosnian'
	| 'tamil'
	| 'javanese'
	| 'malayalam'
	| 'kannada'
	| 'burmese';

export type AiarkListIncludeExcludeFilterInput = {
	/** IDs of lists (created via <a href="/reference/save-list"><code>POST /v1/lists</code></a>). Only records that are in <strong>at least one</strong> of these lists are returned. A list ID that does not exist or has expired matches nothing, so the search returns 0 results (no error). */
	include?: Array<string>;
	/** IDs of lists (created via <a href="/reference/save-list"><code>POST /v1/lists</code></a>) whose values should be excluded from the results. */
	exclude?: Array<string>;
};

export type AiarkMailPlatformEnumInput =
	| 'microsoft'
	| 'google'
	| 'self_hosted'
	| 'other'
	| 'ionos'
	| 'hostinger'
	| 'godaddy'
	| 'zoho'
	| 'strato'
	| 'ovh'
	| 'siteground'
	| 'allinkl'
	| 'opensrs'
	| 'cloudflare'
	| 'namecheap'
	| 'locaweb'
	| 'onecom'
	| 'tencent'
	| 'titan'
	| '20i'
	| 'rackspace'
	| 'alibaba'
	| 'netease'
	| 'jimdo'
	| 'uolhost'
	| '123reg'
	| 'infomaniak'
	| 'gandi'
	| 'network_solutions'
	| 'mailgun'
	| 'domainfactory'
	| 'register_it'
	| 'dogado'
	| 'hetzner'
	| 'amazon'
	| 'yandex'
	| 'proton'
	| 'yahoo'
	| 'mittwald'
	| 'kinghost'
	| 'united_domains'
	| 'telekom'
	| 'mijndomein'
	| 'combell'
	| 'hostpoint'
	| 'transip'
	| 'icloud'
	| 'namesco'
	| 'fastmail'
	| 'aruba'
	| 'intermedia'
	| 'aplus'
	| 'mailhostbox'
	| 'web_com'
	| 'lolipop'
	| 'hostnet'
	| 'domeneshop'
	| 'amen'
	| 'improvmx'
	| 'loopia'
	| 'webnode'
	| 'mxroute'
	| '263'
	| 'dreamhost'
	| 'simply'
	| 'jouwweb'
	| 'dondominio'
	| 'skymail'
	| 'ocn'
	| 'nominalia'
	| 'openxchange'
	| 'lark'
	| 'forwardemail'
	| 'seeweb'
	| 'lcn'
	| 'goneo'
	| 'sakura'
	| 'krystal'
	| 'zenbox'
	| 'rediffmail'
	| 'home_pl'
	| 'umbler'
	| 'cpi'
	| 'nazwa'
	| 'namebright'
	| 'wordpress'
	| 'kagoya'
	| 'mailbox'
	| 'wedos'
	| 'mailru'
	| 'seznam'
	| 'naver'
	| 'xserver';

export type AiarkMailSecurityEnumInput =
	| 'proofpoint'
	| 'mimecast'
	| 'other'
	| 'barracuda'
	| 'hornetsecurity'
	| 'mailchannels'
	| 'spamexperts'
	| 'appriver'
	| 'trendmicro'
	| 'cisco'
	| 'sophos'
	| 'mailinblack'
	| 'spamtitan'
	| 'vipre'
	| 'spamhero'
	| 'mesh'
	| 'mailprotector'
	| 'datev'
	| 'cloudflare'
	| 'symantec'
	| 'fortimail'
	| 'vade'
	| 'mailguard'
	| 'topsec'
	| 'securence'
	| 'libraesva'
	| 'forcepoint'
	| 'nospamproxy'
	| 'retarus'
	| 'heimdal'
	| 'trellix'
	| 'altospam'
	| 'mailroute'
	| 'seppmail'
	| 'gosecure';

export type AiarkPeopleKeywordDataContactInput = {
	/** A maximum of 5 sources is allowed. */
	sources?: Array<{
		mode?: AiarkSearchMatchModeEnumInput;
		source?:
			| 'ORGANIZATION'
			| 'TEST_SCORE'
			| 'AWARD'
			| 'WORK_HISTORY_DESCRIPTION'
			| 'PUBLICATION'
			| 'SUMMARY'
			| 'PATENT'
			| 'VOLUNTEERING'
			| 'HEADLINE'
			| 'EDUCATION_DESCRIPTION'
			| 'COURSE'
			| 'PROJECTS'
			| 'SKILL'
			| 'LANGUAGE_SKILL'
			| 'CERTIFICATION';
	}>;
	/** The search values (max 300 per array). */
	content?: Array<string>;
};

/** Reference up to <strong>10 lists per request</strong> (<code>include</code> and <code>exclude</code> counted together; each list holds up to <strong>10,000 items</strong>) to <strong>include only</strong> or <strong>exclude</strong> the matching people. <code>include</code> and… */
export type AiarkPeopleListsFilterInput = {
	/** <code>include</code>: return only people whose <code>id</code> is in at least one of the referenced lists. <code>exclude</code>: leave out people whose <code>id</code> is in any of the referenced lists. */
	people_id?: AiarkListIncludeExcludeFilterInput;
};

export type AiarkProfileBadgeEnumInput =
	| 'VERIFIED'
	| 'PREMIUM'
	| 'OPEN_TO_WORK'
	| 'INFLUENCER'
	| 'CREATOR'
	| 'HIRING';

export type AiarkRangeWithTypeEmployeeSizeInput = {
	/** The type of range filter */
	type?: 'RANGE';
	/** Array of employee size ranges */
	range?: Array<AiarkSingleRangeEmployeeSizeInput>;
};

/** Range filter for follower/connection counts. Multiple entries in <code>range</code> are OR'd together. Omit <code>end</code> for an open-ended <em>X+</em> band (e.g. <code>30K+</code>); omit <code>start</code> for a <em>less-than-X</em> band. */
export type AiarkRangeWithTypeFollowerCountInput = {
	/** The type of range filter. */
	type?: 'RANGE';
	/** Array of follower/connection count ranges (OR'd). */
	range?: Array<AiarkSingleRangeFollowerCountInput>;
};

export type AiarkRangeWithTypeRetailSizeInput = {
	/** The type of range filter */
	type?: 'RANGE';
	/** Array of retail size ranges */
	range?: Array<AiarkSingleRangeRetailSizeInput>;
};

export type AiarkRevenueWithTypeCompanyInput = {
	/** The type of revenue filter. */
	type?: 'ALL' | 'NONE' | 'RANGE';
	/** Array of range objects with start and end values. */
	range?: Array<AiarkSingleRangeRevenueInput>;
};

export type AiarkSearchMatchModeEnumInput = 'SMART' | 'WORD' | 'STRICT';

export type AiarkSeniorityLevelEnumInput =
	| 'founder'
	| 'owner'
	| 'partner'
	| 'c_suite'
	| 'vp'
	| 'director'
	| 'head'
	| 'manager'
	| 'senior'
	| 'mid_level'
	| 'entry'
	| 'intern';

export type AiarkSingleRangeInput = {
	/** Lower bound (inclusive). Omit for open start. */
	start?: number;
	/** Upper bound (inclusive). Omit for open end. */
	end?: number;
};

export type AiarkSingleRangeContactLanguageInput = {
	/** Lower bound (inclusive). Omit for open start. */
	start?: number;
	/** Upper bound (inclusive). Omit for open end. */
	end?: number;
};

export type AiarkSingleRangeEmployeeSizeInput = {
	/** Lower bound (inclusive). Omit for open start. */
	start?: number;
	/** Upper bound (inclusive). Omit for open end. */
	end?: number;
};

/** A single follower/connection count band. Counts are absolute integers (1K = 1000, 1.5K = 1500, 7.5K = 7500). Omit <code>end</code> for an open-ended <em>start+</em> range; omit <code>start</code> for a <em>less than end</em> range. */
export type AiarkSingleRangeFollowerCountInput = {
	/** Lower bound, inclusive. Omit for "less than end" semantics. */
	start?: number;
	/** Upper bound, inclusive. Omit for open-ended "start+" semantics. */
	end?: number;
};

export type AiarkSingleRangeFundingLastAmountInput = {
	/** Lower bound (inclusive). Omit for open start. */
	start?: number;
	/** Upper bound (inclusive). Omit for open end. */
	end?: number;
};

export type AiarkSingleRangeFundingTotalAmountInput = {
	/** Lower bound (inclusive). Omit for open start. */
	start?: number;
	/** Upper bound (inclusive). Omit for open end. */
	end?: number;
};

export type AiarkSingleRangeLanguageInput = {
	/** Lower bound (inclusive). Omit for open start. */
	start?: number;
	/** Upper bound (inclusive). Omit for open end. */
	end?: number;
};

export type AiarkSingleRangeRetailSizeInput = {
	/** Lower bound (inclusive). Omit for open start. */
	start?: number;
	/** Upper bound (inclusive). Omit for open end. */
	end?: number;
};

export type AiarkSingleRangeRevenueInput = {
	/** Lower bound (inclusive). Omit for open start. */
	start?: number;
	/** Upper bound (inclusive). Omit for open end. */
	end?: number;
};

/** The start and end dates in Timestamp format (in milliseconds) */
export type AiarkSingleRangeTimeStampInput = {
	/** Lower bound (inclusive). Omit for open start. */
	start?: string;
	/** Upper bound (inclusive). Omit for open end. */
	end?: string;
};

export type AiarkSocialMediaEnumInput =
	| 'FACEBOOK'
	| 'INSTAGRAM'
	| 'TWITTER'
	| 'LINKEDIN';

/** Container for per-platform follower/connection range filters. Only the <code>linkedin</code> property is currently supported. */
export type AiarkSocialMediaFollowerFilterInput = {
	/** LinkedIn audience filters: `followers` and `connections`, each as OR'd `{start, end}` range arrays (open-ended bands supported). LinkedIn only — other networks return an error. */
	linkedin?: AiarkSocialMediaFollowerLinkedinFilterInput;
};

/** LinkedIn follower- and connection-count ranges. <code>followers</code> and <code>connections</code> are independently optional. Sending the object empty (<code>{}</code>) is a no-op and applies no constraint. */
export type AiarkSocialMediaFollowerLinkedinFilterInput = {
	/** LinkedIn follower-count ranges (OR'd; open-ended bands supported). */
	followers?: AiarkRangeWithTypeFollowerCountInput;
	/** LinkedIn connection-count ranges (OR'd; open-ended bands supported). */
	connections?: AiarkRangeWithTypeFollowerCountInput;
};

export type AiarkTimeFrameEnumInput =
	| 'ONE'
	| 'SIX'
	| 'THREE'
	| 'TWELVE'
	| 'TWENTY_FOUR';

export type AiarkYearAndMonthDurationInput = {
	/** Minimum duration as `{year, month}`. */
	min?: {
		year?: number;
		month?: number;
	};
	/** Maximum duration as `{year, month}`. */
	max?: {
		year?: number;
		month?: number;
	};
};

export type AiarkOperationInputs = {
	'companies.search': {
		/** **Lookalike Search:** provide up to **5** company domains or LinkedIn company URLs, and AI Ark returns companies similar to them. Combine with `account` filters to constrain the lookalikes (e.g. lookalikes of `raisin.com`, but only in `Germany` with 51–200 employees). ```json {… */
		lookalikeDomains?: Array<string>;
		account?: AiarkAccountFilterInput & AiarkAccountEmployeeFilterInput;
		/** Reference lists created via `POST /v1/lists` (free): `{ "people_id": { "include": ["<list-id>"], "exclude": ["<list-id>"] } }` on people endpoints, `{ "company_id": { "include": ["<list-id>"], "exclude": ["<list-id>"] } }` on Company Search. `include` returns only records in at least one of the… */
		lists?: AiarkCompanyListsFilterInput;
		/** **Required** on People Search and Company Search (default `0`). Zero-based page number. Use with `size` to paginate. The full result set is capped at 10,000 records per search — see the Lists pagination pattern above to go deeper. */
		page: number;
		/** **Required** on People Search and Company Search. Results per page: max 100. Default **10** on People Search / Company Search, **25** on Preview. On Export People with Email, `size` is the total export size, up to 10,000. */
		size: number;
	};
	'credits.getBalance': Record<string, never>;
	'emailJobs.getStatus': {
		/** The track ID from a Find Emails by Track ID response. */
		trackId: string;
	};
	'emailJobs.list': {
		/** Optional filter by submission state. */
		state?: 'PENDING' | 'SETTLED';
		/** Optional filter by whether the submission was fully refunded. */
		fullyRefunded?: boolean;
		/** Zero-based page index. (>= 0) */
		page?: number;
		/** Number of items per page. (1 to 100) */
		size?: number;
		/** Sort criteria in the format <code>property,(asc|desc)</code>. May be specified multiple times. */
		sort?: Array<string>;
	};
	'emailJobs.listResults': {
		/** The track ID from a Find Emails by Track ID response. */
		trackId: string;
		/** Zero-based page index. */
		page?: number;
		/** Number of items per page. */
		size?: number;
	};
	'emailJobs.resendWebhook': {
		/** The track ID from a Find Emails by Track ID response. */
		trackId: string;
		/** HTTPS URL notified when the job completes (retried up to 3×). You can re-send later via the <code>notify</code> endpoint. */
		webhook: string;
	};
	'emailJobs.start': {
		/** The <code>trackId</code> from a previous People Search response. <strong>Single use</strong> and expires <strong>6 hours</strong> after the search. A used/expired id returns 404 — run the search again for a fresh one. */
		trackId: string;
		/** HTTPS URL notified when the job completes (retried up to 3×). You can re-send later via the <code>notify</code> endpoint. */
		webhook: string;
	};
	'exports.getStatus': {
		/** The track ID from an Export People with Email response. */
		trackId: string;
	};
	'exports.list': {
		/** Optional filter by submission state. */
		state?: 'PENDING' | 'SETTLED';
		/** Optional filter by whether the submission was fully refunded. */
		fullyRefunded?: boolean;
		/** Zero-based page index. (>= 0) */
		page?: number;
		/** Number of items per page. (1 to 100) */
		size?: number;
		/** Sort criteria in the format <code>property,(asc|desc)</code>. May be specified multiple times. */
		sort?: Array<string>;
	};
	'exports.listResults': {
		/** The track ID from an Export People with Email response. */
		trackId: string;
		/** Zero-based page index. (>= 0) */
		page?: number;
		/** Number of items per page. (1 to 100) */
		size?: number;
	};
	'exports.resendWebhook': {
		/** The track ID from an Export People with Email response. */
		trackId: string;
		/** HTTPS URL notified when the job completes (retried up to 3×). You can re-send later via the <code>notify</code> endpoint. */
		webhook: string;
	};
	'exports.start': {
		account?: AiarkAccountFilterInput;
		contact?: AiarkContactFilterInput;
		/** Reference lists created via `POST /v1/lists` (free): `{ "people_id": { "include": ["<list-id>"], "exclude": ["<list-id>"] } }` on people endpoints, `{ "company_id": { "include": ["<list-id>"], "exclude": ["<list-id>"] } }` on Company Search. `include` returns only records in at least one of the… */
		lists?: AiarkPeopleListsFilterInput;
		/** **Required** on People Search and Company Search (default `0`). Zero-based page number. Use with `size` to paginate. The full result set is capped at 10,000 records per search — see the Lists pagination pattern above to go deeper. */
		page: number;
		/** **Required** on People Search and Company Search. Results per page: max 100. Default **10** on People Search / Company Search, **25** on Preview. On Export People with Email, `size` is the total export size, up to 10,000. */
		size: number;
		/** HTTPS URL notified when the job completes (retried up to 3×). You can re-send later via the <code>notify</code> endpoint. */
		webhook: string;
	};
	'jobs.search': {
		job?: AiarkJobPostFilterInput;
		company?: AiarkJobPostCompanyFilterInput;
		/** **Required** (default `0`). Zero-based page number. Use with `size` to paginate. The full result set is capped at 10,000 records per search. */
		page: number;
		/** **Required**. Results per page: max 100. Default **25**. */
		size: number;
	};
	'lists.save': {
		/** Existing list id to update. Omit to create a new list. */
		id?: string;
		/** <code>people_id</code> or <code>company_id</code>. Required when creating. */
		type?: 'people_id' | 'company_id';
		/** The IDs to store (person or company ids, matching <code>type</code>). Max <strong>10,000</strong> per list. */
		values: Array<string>;
		/** <code>APPEND</code> (default) merges the values into the list; <code>REPLACE</code> overwrites it. */
		mode?: 'APPEND' | 'REPLACE';
	};
	'people.analyzePersonality': {
		/** The person's full LinkedIn profile URL. Provide <code>id</code> or <code>url</code>. */
		url: string;
	};
	'people.enrich': {
		/** The person's AI Ark <code>id</code> (from People Search / Preview results). Provide <code>id</code> or <code>url</code>. */
		id?: string;
		/** The person's full LinkedIn profile URL. Provide <code>id</code> or <code>url</code>. */
		url?: string;
	};
	'people.enrichForClay': {
		/** The person's AI Ark <code>id</code> (from People Search / Preview results). Provide <code>id</code> or <code>url</code>. */
		id?: string;
		/** The person's full LinkedIn profile URL. Provide <code>id</code> or <code>url</code>. */
		url?: string;
	};
	'people.preview': {
		account?: AiarkAccountFilterInput;
		contact?: AiarkContactFilterInput;
		/** Reference lists created via `POST /v1/lists` (free): `{ "people_id": { "include": ["<list-id>"], "exclude": ["<list-id>"] } }` on people endpoints, `{ "company_id": { "include": ["<list-id>"], "exclude": ["<list-id>"] } }` on Company Search. `include` returns only records in at least one of the… */
		lists?: AiarkPeopleListsFilterInput;
		/** **Required** on People Search and Company Search (default `0`). Zero-based page number. Use with `size` to paginate. The full result set is capped at 10,000 records per search — see the Lists pagination pattern above to go deeper. */
		page: number;
		/** **Required** on People Search and Company Search. Results per page: max 100. Default **10** on People Search / Company Search, **25** on Preview. On Export People with Email, `size` is the total export size, up to 10,000. */
		size: number;
	};
	'people.reverseLookup': {
		/** The email address or the mobile number (international format, e.g. <code>+14155550100</code>) to look up — the only request field. Example: <code>bnorris@cnyric.org</code>. */
		search: string;
	};
	'people.search': {
		account?: AiarkAccountFilterInput;
		contact?: AiarkContactFilterInput;
		/** Reference lists created via `POST /v1/lists` (free): `{ "people_id": { "include": ["<list-id>"], "exclude": ["<list-id>"] } }` on people endpoints, `{ "company_id": { "include": ["<list-id>"], "exclude": ["<list-id>"] } }` on Company Search. `include` returns only records in at least one of the… */
		lists?: AiarkPeopleListsFilterInput;
		/** **Required** on People Search and Company Search (default `0`). Zero-based page number. Use with `size` to paginate. The full result set is capped at 10,000 records per search — see the Lists pagination pattern above to go deeper. */
		page: number;
		/** **Required** on People Search and Company Search. Results per page: max 100. Default **10** on People Search / Company Search, **25** on Preview. On Export People with Email, `size` is the total export size, up to 10,000. */
		size: number;
	};
	'phones.find': {
		/** The person's full LinkedIn profile URL. Alternative to <code>domain</code> + <code>name</code>. */
		linkedin?: string;
		/** Company domain name. Must be provided together with name. */
		domain?: string;
		/** The person's full name — use together with <code>domain</code> when no LinkedIn URL is available. */
		name?: string;
	};
	'phones.findForClay': {
		/** The person's full LinkedIn profile URL. Alternative to <code>domain</code> + <code>name</code>. */
		linkedin?: string;
		/** Company domain name. Must be provided together with name. */
		domain?: string;
		/** The person's full name — use together with <code>domain</code> when no LinkedIn URL is available. */
		name?: string;
	};
};

export type AiarkOperationOutputs = {
	'companies.search': {
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'credits.getBalance': {
		/** Number of remaining credits in your account */
		total?: number | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'emailJobs.getStatus': {
		trackId?: string | null;
		statistics?: {
			total?: number | null;
			found?: number | null;
		} | null;
		webhook?: {
			state?: string | null;
			retry?: string | null;
		} | null;
		state?: string | null;
		description?: string | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'emailJobs.list': {
		content?: Array<{
			trackId?: string | null;
			/** The service that produced the submission. */
			service?: string | null;
			/** Number of records requested in the submission. */
			requestSize?: number | null;
			state?: string | null;
			/** Whether the submission was fully refunded. */
			fullyRefunded?: boolean | null;
			/** Reason the submission was fully refunded; <code>null</code> unless <code>fullyRefunded</code> is <code>true</code>. <br/><br/> <code>SEARCH_NO_RESULTS</code> — Search returned no matching people; request fully refunded. <br/> <code>NO_EMAILS_FOUND</code> — No emails could be found for the… */
			refundReason?: string | null;
			attempts?: number | null;
			created?: string | null;
			submittedDate?: string | null;
			doneDate?: string | null;
			settledAt?: string | null;
		}> | null;
		pageable?: {
			pageNumber?: number | null;
			pageSize?: number | null;
			sort?: {
				empty?: boolean | null;
				sorted?: boolean | null;
				unsorted?: boolean | null;
			} | null;
			offset?: number | null;
			paged?: boolean | null;
			unpaged?: boolean | null;
		} | null;
		last?: boolean | null;
		totalElements?: number | null;
		totalPages?: number | null;
		size?: number | null;
		number?: number | null;
		sort?: {
			empty?: boolean | null;
			sorted?: boolean | null;
			unsorted?: boolean | null;
		} | null;
		first?: boolean | null;
		numberOfElements?: number | null;
		empty?: boolean | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'emailJobs.listResults': {
		content?: Array<Record<string, AiarkJsonValue>> | null;
		size?: number | null;
		totalElements?: number | null;
		pageable?: {
			pageNumber?: number | null;
			pageSize?: number | null;
			sort?: {
				empty?: boolean | null;
				sorted?: boolean | null;
				unsorted?: boolean | null;
			} | null;
			offset?: number | null;
			paged?: boolean | null;
			unpaged?: boolean | null;
		} | null;
		last?: boolean | null;
		totalPages?: number | null;
		sort?: {
			empty?: boolean | null;
			sorted?: boolean | null;
			unsorted?: boolean | null;
		} | null;
		numberOfElements?: number | null;
		trackId?: string | null;
		number?: number | null;
		first?: boolean | null;
		empty?: boolean | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'emailJobs.resendWebhook': {
		trackId?: string | null;
		/** Whether your webhook accepted the delivery (HTTP 2xx). <code>false</code> if it rejected the call or was unreachable. */
		delivered?: boolean | null;
		/** When <code>delivered</code> is <code>false</code>, which side caused the non-delivery. <code>WEBHOOK</code> = your endpoint failed (reachable but returned non-2xx, or unreachable); <code>SERVICE</code> = a failure on our side (contact support). <code>null</code> on success. */
		fault?: string | null;
		/** Human-readable explanation of the delivery outcome. Populated when delivery fails; <code>null</code> on success. */
		message?: string | null;
		/** The result returned by your webhook endpoint. <code>null</code> when delivery failed on our side before your endpoint was called (<code>fault: SERVICE</code>). */
		webhook?: {
			/** HTTP status code your webhook responded with. */
			status?: number | null;
			/** Response body returned by your webhook (whatever it returned). */
			body?: Record<string, AiarkJsonValue> | null;
		} | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'emailJobs.start': {
		trackId?: string | null;
		statistics?: {
			total?: number | null;
			found?: number | null;
		} | null;
		webhook?: {
			state?: string | null;
			retry?: string | null;
		} | null;
		state?: string | null;
		description?: string | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'exports.getStatus': {
		trackId?: string | null;
		statistics?: {
			total?: number | null;
			found?: number | null;
		} | null;
		webhook?: {
			state?: string | null;
			retry?: string | null;
		} | null;
		state?: string | null;
		description?: string | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'exports.list': {
		content?: Array<{
			trackId?: string | null;
			/** The service that produced the submission. */
			service?: string | null;
			/** Number of records requested in the submission. */
			requestSize?: number | null;
			state?: string | null;
			/** Whether the submission was fully refunded. */
			fullyRefunded?: boolean | null;
			/** Reason the submission was fully refunded; <code>null</code> unless <code>fullyRefunded</code> is <code>true</code>. <br/><br/> <code>SEARCH_NO_RESULTS</code> — Search returned no matching people; request fully refunded. <br/> <code>NO_EMAILS_FOUND</code> — No emails could be found for the… */
			refundReason?: string | null;
			attempts?: number | null;
			created?: string | null;
			submittedDate?: string | null;
			doneDate?: string | null;
			settledAt?: string | null;
		}> | null;
		pageable?: {
			pageNumber?: number | null;
			pageSize?: number | null;
			sort?: {
				empty?: boolean | null;
				sorted?: boolean | null;
				unsorted?: boolean | null;
			} | null;
			offset?: number | null;
			paged?: boolean | null;
			unpaged?: boolean | null;
		} | null;
		last?: boolean | null;
		totalElements?: number | null;
		totalPages?: number | null;
		size?: number | null;
		number?: number | null;
		sort?: {
			empty?: boolean | null;
			sorted?: boolean | null;
			unsorted?: boolean | null;
		} | null;
		first?: boolean | null;
		numberOfElements?: number | null;
		empty?: boolean | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'exports.listResults': {
		/** List of people with profile and optional email data */
		content?: Array<Record<string, AiarkJsonValue>> | null;
		size?: number | null;
		totalElements?: number | null;
		pageable?: {
			pageNumber?: number | null;
			pageSize?: number | null;
			offset?: number | null;
			paged?: boolean | null;
			unpaged?: boolean | null;
		} | null;
		last?: boolean | null;
		totalPages?: number | null;
		numberOfElements?: number | null;
		trackId?: string | null;
		number?: number | null;
		first?: boolean | null;
		empty?: boolean | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'exports.resendWebhook': {
		trackId?: string | null;
		/** Whether your webhook accepted the delivery (HTTP 2xx). <code>false</code> if it rejected the call or was unreachable. */
		delivered?: boolean | null;
		/** When <code>delivered</code> is <code>false</code>, which side caused the non-delivery. <code>WEBHOOK</code> = your endpoint failed (reachable but returned non-2xx, or unreachable); <code>SERVICE</code> = a failure on our side (contact support). <code>null</code> on success. */
		fault?: string | null;
		/** Human-readable explanation of the delivery outcome. Populated when delivery fails; <code>null</code> on success. */
		message?: string | null;
		/** The result returned by your webhook endpoint. <code>null</code> when delivery failed on our side before your endpoint was called (<code>fault: SERVICE</code>). */
		webhook?: {
			/** HTTP status code your webhook responded with. */
			status?: number | null;
			/** Response body returned by your webhook (whatever it returned). */
			body?: Record<string, AiarkJsonValue> | null;
		} | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'exports.start': {
		trackId?: string | null;
		statistics?: {
			total?: number | null;
			found?: number | null;
		} | null;
		webhook?: {
			state?: string | null;
			retry?: string | null;
		} | null;
		state?: string | null;
		description?: string | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'jobs.search': {
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'lists.save': {
		id?: string | null;
		workspace?: string | null;
		type?: string | null;
		values?: Array<string> | null;
		/** Epoch milliseconds at creation time. */
		created?: number | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'people.analyzePersonality': {
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'people.enrich': {
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'people.enrichForClay': {
		status?: number | null;
		error?: Record<string, AiarkJsonValue> | null;
		data?: Record<string, AiarkJsonValue> | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'people.preview': {
		/** Preview records: real ids, masked last names, availability flags, full company data. */
		content?: Array<{
			/** Real AI Ark person id — accepted directly by Export Single, no extra search needed. */
			id?: string | null;
			profile?: {
				first_name?: string | null;
				/** Masked in Preview (e.g. <code>Ba***e</code>). Full names come from People Search / Export. */
				last_name?: string | null;
				title?: string | null;
				headline?: string | null;
			} | null;
			company?: {
				id?: string | null;
				summary?: {
					name?: string | null;
					description?: string | null;
					industry?: string | null;
					founded_year?: number | null;
					type?: string | null;
					staff?: {
						total?: number | null;
						range?: {
							start?: number | null;
							end?: number | null;
						} | null;
					} | null;
				} | null;
				financial?: {
					revenue?: {
						annual?: {
							start?: number | null;
							end?: number | null;
							amount?: string | null;
						} | null;
						quarter?: string | null;
					} | null;
				} | null;
				location?: {
					headquarter?: {
						continent?: string | null;
						country?: string | null;
						state?: string | null;
						city?: string | null;
						street?: string | null;
						postal_code?: string | null;
						raw_address?: string | null;
						position?: {
							lng?: number | null;
							lat?: number | null;
						} | null;
					} | null;
					locations?: Array<{
						continent?: string | null;
						country?: string | null;
						state?: string | null;
						city?: string | null;
						street?: string | null;
						postal_code?: string | null;
						raw_address?: string | null;
						position?: {
							lng?: number | null;
							lat?: number | null;
						} | null;
					}> | null;
				} | null;
				industries?: Array<string> | null;
				keywords?: Array<string> | null;
				languages?: Array<string> | null;
				sic?: Array<string> | null;
				naics?: Array<string> | null;
				has_contact?: boolean | null;
				has_retail?: boolean | null;
				has_technologies?: boolean | null;
				has_sub_organizations?: boolean | null;
			} | null;
			location?: {
				country?: string | null;
				city?: string | null;
				default?: string | null;
				short?: string | null;
			} | null;
			department?: {
				departments?: Array<string> | null;
				sub_departments?: Array<string> | null;
				functions?: Array<string> | null;
				seniority?: string | null;
			} | null;
			position_groups?: Array<{
				company?: {
					name?: string | null;
					employees?: {
						start?: number | null;
						end?: string | null;
					} | null;
				} | null;
				date?: {
					start?: string | null;
					end?: string | null;
				} | null;
				profile_positions?: Array<{
					location?: string | null;
				}> | null;
			}> | null;
			/** Availability flag: whether <code>mobile</code> data exists for this person — check before spending enrichment credits. */
			has_mobile?: boolean | null;
			/** Availability flag: whether <code>treasury_media</code> data exists for this person — check before spending enrichment credits. */
			has_treasury_media?: boolean | null;
			/** Availability flag: whether <code>languages</code> data exists for this person — check before spending enrichment credits. */
			has_languages?: boolean | null;
			/** Availability flag: whether <code>educations</code> data exists for this person — check before spending enrichment credits. */
			has_educations?: boolean | null;
			/** Availability flag: whether <code>patents</code> data exists for this person — check before spending enrichment credits. */
			has_patents?: boolean | null;
			/** Availability flag: whether <code>awards</code> data exists for this person — check before spending enrichment credits. */
			has_awards?: boolean | null;
			/** Availability flag: whether <code>certifications</code> data exists for this person — check before spending enrichment credits. */
			has_certifications?: boolean | null;
			/** Availability flag: whether <code>organizations</code> data exists for this person — check before spending enrichment credits. */
			has_organizations?: boolean | null;
			/** Availability flag: whether <code>projects</code> data exists for this person — check before spending enrichment credits. */
			has_projects?: boolean | null;
			/** Availability flag: whether <code>publications</code> data exists for this person — check before spending enrichment credits. */
			has_publications?: boolean | null;
			/** Availability flag: whether <code>courses</code> data exists for this person — check before spending enrichment credits. */
			has_courses?: boolean | null;
			/** Availability flag: whether <code>test_scores</code> data exists for this person — check before spending enrichment credits. */
			has_test_scores?: boolean | null;
			/** Availability flag: whether <code>volunteer_experiences</code> data exists for this person — check before spending enrichment credits. */
			has_volunteer_experiences?: boolean | null;
			/** Availability flag: whether <code>skills</code> data exists for this person — check before spending enrichment credits. */
			has_skills?: boolean | null;
			/** Availability flag: whether <code>member_badges</code> data exists for this person — check before spending enrichment credits. */
			has_member_badges?: boolean | null;
			last_updated?: string | null;
		}> | null;
		size?: number | null;
		/** Total matches for these filters across the whole database — your market-size number. */
		totalElements?: number | null;
		totalPages?: number | null;
		numberOfElements?: number | null;
		/** Always <code>null</code> on Preview — run People Search to obtain a trackId for email finding. */
		trackId?: string | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'people.reverseLookup': {
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'people.search': {
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'phones.find': {
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
	'phones.findForClay': {
		status?: number | null;
		error?: Record<string, AiarkJsonValue> | null;
		data?: Record<string, AiarkJsonValue> | null;
		/** Credits charged, when AI Ark supplies the X-Credit header. */
		creditsCharged?: number | null;
	};
};
