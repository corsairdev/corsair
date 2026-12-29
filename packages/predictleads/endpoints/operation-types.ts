// Generated from Predictleads's OpenAPI spec (https://docs.predictleads.com/schemas/open_api_schema.json,
// fetched 2026-12-08); predictleads-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type PredictleadsJsonValue =
	| null
	| boolean
	| number
	| string
	| PredictleadsJsonValue[]
	| { [key: string]: PredictleadsJsonValue | undefined };

export const PREDICTLEADS_OPERATION_IDS = [
	'account.getUsage',
	'account.listUsageLogs',
	'companies.discover',
	'companies.follow',
	'companies.get',
	'companies.unfollow',
	'connections.discoverPortfolio',
	'connections.discoverPublic',
	'connections.listForCompany',
	'extendedCompanies.discover',
	'extendedCompanies.get',
	'extendedTechnologyDetections.get',
	'financingEvents.discover',
	'financingEvents.listForCompany',
	'followings.list',
	'githubRepositories.discover',
	'githubRepositories.listForCompany',
	'jobOpenings.discover',
	'jobOpenings.get',
	'jobOpenings.listForCompany',
	'newsEvents.discover',
	'newsEvents.get',
	'newsEvents.listForCompany',
	'products.discover',
	'products.get',
	'products.listForCompany',
	'secFilings.get',
	'secFilings.listForCompany',
	'similarCompanies.listForCompany',
	'startupPlatformPosts.discover',
	'subpages.listForCompany',
	'technologies.discoverCompanies',
	'technologies.get',
	'technologies.list',
	'technologyDetections.listForCompany',
] as const;

export type PredictleadsOperationId =
	(typeof PREDICTLEADS_OPERATION_IDS)[number];

/** Provides the API access the request is made with, along with the monthly credits of its meter and of its subscription. */
export type PredictleadsApiAccess = {
	data?: Array<{
		/** ID of the `ApiAccess` object. */
		id?: string | null;
		/** Type of the `ApiAccess` object. */
		type?: string | null;
		attributes?: {
			/** The status of the API access. */
			status?: string | null;
			/** The display name of the API access, if it has one. */
			display_name?: string | null;
			/** The datasets the API access is set up for. */
			dataset_names?: Array<string> | null;
			/** The last date (ISO 8601) the API access works on, if it expires. */
			expires_on?: string | null;
			/** The credits this API access may use and has used this month. */
			meter?: {
				/** The monthly credits limit the customer set on the API access, with up to two decimals, null when none is set. */
				monthly_credits_user_induced_limit?: number | null;
				/** The credits the API access used this month (UTC), with up to two decimals. */
				monthly_credits_used?: number | null;
			} | null;
			/** The subscription the API access spends credits from. */
			subscription?: {
				/** The plan of the subscription. */
				plan?: string | null;
				/** The credits the subscription includes per month, with up to two decimals. */
				monthly_credits_quota?: number | null;
				/** The credits of the monthly quota the subscription used this month (UTC), with up to two decimals. */
				monthly_credits_used?: number | null;
				/** The credits the subscription has left to spend, with up to two decimals. Every request is paid from them, and the monthly quota caps the month separately. <br> **NOTE**: Only on the top-up plan, null on every other plan. */
				credit_balance?: number | null;
			} | null;
		} | null;
	}> | null;
	/** Meta information about `ApiAccess` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
	} | null;
};

/** The `ApiAccessLog` object. */
export type PredictleadsApiAccessLog = {
	/** ID of the `ApiAccessLog` object. */
	id?: string | null;
	/** Type of the `ApiAccessLog` object. */
	type?: string | null;
	/** Attributes of the `ApiAccessLog` object. */
	attributes?: {
		/** Date & time (ISO 8601) when the request was made. */
		requested_at?: string | null;
		/** Query parameters included in the request, excluding internal fields such as `api_key` and `api_token`. */
		request_params?: Record<string, PredictleadsJsonValue> | null;
		/** Path of the API endpoint that was called. */
		request_path?: string | null;
		/** HTTP response status code returned for the request. */
		response_code?: number | null;
		/** Number of credits consumed by the request, with up to two decimals. */
		credits_used?: number | null;
		/** Total request processing time in milliseconds. */
		duration?: number | null;
		/** Surface the request originated from. */
		source?: string | null;
	} | null;
};

/** Provides a paginated list of API access log entries made by the current subscription. */
export type PredictleadsApiAccessLogs = {
	data?: Array<PredictleadsApiAccessLog> | null;
	/** Meta information about `ApiAccessLogs` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** Companies Dataset includes data such as Company Name, Meta Title, Meta Description, Structured Location Data, Ticker, Parent Company, Language and other basic company information. */
export type PredictleadsCompaniesDataset = {
	data?: Array<PredictleadsCompany> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<PredictleadsCompanyLite> | null;
	/** Meta information about `CompaniesDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** The `Company` object. */
export type PredictleadsCompany = {
	/** ID of the `CompanyLite` object. */
	id?: string | null;
	/** Type of the `CompanyLite` object. */
	type?: string | null;
	/** Attributes of the `CompanyLite` object. */
	attributes?: {
		/** Company domain name. */
		domain?: string | null;
		/** Company name if available. */
		company_name?: string | null;
		/** Company stock symbol (ticker) if available. */
		ticker?: string | null;
		/** Company friendly name. */
		friendly_company_name?: string | null;
		/** Company website's meta title. */
		meta_title?: string | null;
		/** Company website's meta description. */
		meta_description?: string | null;
		/** Translated and summarized description. */
		description?: string | null;
		/** Short version of the translated and summarized description. */
		description_short?: string | null;
		/** `Company` website's language. */
		language?: string | null;
		/** `Company` location. <br> **NOTE**: It is built from the `location_data` attributes if present. */
		location?: string | null;
		location_data?: Array<PredictleadsCompanyLocationData> | null;
		last_extraction_states?: Array<PredictleadsLastExtractionStates> | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		redirects_to?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
			/** Meta information about the redirect. */
			meta?: {
				/** Reason of the redirect. */
				reason?: string | null;
			} | null;
		} | null;
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		parent_company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains references to related `CompanyLite` objects listed in the `included` property. */
		subsidiary_companies?: {
			data?: Array<{
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			}> | null;
		} | null;
		/** The data contains references to related `CompanyLite` objects listed in the `included` property. */
		similar_companies?: {
			data?: Array<{
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			}> | null;
		} | null;
	} | null;
};

/** The `CompanyLite` object. */
export type PredictleadsCompanyLite = {
	/** ID of the `CompanyLite` object. */
	id?: string | null;
	/** Type of the `CompanyLite` object. */
	type?: string | null;
	/** Attributes of the `CompanyLite` object. */
	attributes?: {
		/** Company domain name. */
		domain?: string | null;
		/** Company name if available. */
		company_name?: string | null;
		/** Company stock symbol (ticker) if available. */
		ticker?: string | null;
	} | null;
};

/** The `CompanyLocationData` object. */
export type PredictleadsCompanyLocationData = {
	/** Location as a string. */
	location?: string | null;
	/** ZIP code of the location. */
	zip_code?: string | null;
	/** Street address of the location. */
	street_address?: string | null;
	/** City of the location. */
	city?: string | null;
	/** County of the location. */
	county?: string | null;
	/** Administrative area of the location. */
	admin_area?: string | null;
	/** State of the location. */
	state?: string | null;
	/** Country of the location. */
	country?: string | null;
	/** Continent of the location. */
	continent?: string | null;
	/** Latitude coordinate of the location. */
	latitude?: number | null;
	/** Longitude coordinate of the location. */
	longitude?: number | null;
	/** `true` indicates that location data may not have been extracted accurately. <br> `false` indicates that location data has been extracted correctly. */
	fuzzy_match?: boolean | null;
	/** Location category. */
	category?: string | null;
};

/** The `Connection` object. */
export type PredictleadsConnection = {
	/** ID of the `Connection` object. */
	id?: string | null;
	/** Type of the `Connection` object. */
	type?: string | null;
	/** Attributes of the `Connection` object. */
	attributes?: {
		/** `Connection` category. */
		category?: string | null;
		/** Describes source where the `Connection` category was found. */
		source_category?: string | null;
		/** URL where `Connection` information was found. */
		source_url?: string | null;
		/** URL where Connection` additional information was found. */
		individual_source_url?: string | null;
		/** Text found near the connection. Often contains additional relationship information between the two companies. */
		context?: string | null;
		/** Date & time (ISO 8601) of when the `Connection` was first seen. */
		first_seen_at?: string | null;
		/** Date & time (ISO 8601) of when the `Connection` was last seen. */
		last_seen_at?: string | null;
		/** A numerical score between 0 and 1 that represents PredictLeads’ estimated reliability of a `Connection`. */
		confidence?: number | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. Order of companies is guaranteed and necessary to preserve the meaning of the `category`. For example: Company1 is a `vendor` to Company2. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company1?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company2?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains a reference to related `TechnologyLite` object listed in the `included` property. */
		technology?: {
			data?: {
				/** ID of the included `TechnologyLite` object. */
				id?: string | null;
				/** Type of the included `TechnologyLite` object. */
				type?: string | null;
			} | null;
		} | null;
	} | null;
};

/** The `ConnectionLite` object. */
export type PredictleadsConnectionLite = {
	/** ID of the `ConnectionLite` object. */
	id?: string | null;
	/** Type of the `ConnectionLite` object. */
	type?: string | null;
	/** Attributes of the `ConnectionLite` object. */
	attributes?: {
		first_seen_at?: string | null;
		last_seen_at?: string | null;
		/** URL where `Connection` information was found. */
		source_url?: string | null;
	} | null;
};

/** Since 2019, PredictLeads has detected over 430 million business connections between companies globally. The Company Connections Dataset describes relationships between some 69 million companies. <br><br> Connections are sourced from different subpages on the website, such as Main, Customers,… */
export type PredictleadsConnectionsDataset = {
	data?: Array<PredictleadsConnection> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<PredictleadsCompanyLite | PredictleadsTechnologyLite> | null;
	/** Meta information about `ConnectionsDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** The `DetectionOnSubpage` object. */
export type PredictleadsDetectionOnSubpage = {
	/** ID of the `DetectionOnSubpage` object. */
	id?: string | null;
	/** Type of the `DetectionOnSubpage` object. */
	type?: string | null;
	/** Attributes of the `DetectionOnSubpage` object. */
	attributes?: {
		first_seen_at?: string | null;
		last_seen_at?: string | null;
		subpage_url?: string | null;
	} | null;
};

/** The `DnsRecord` object. */
export type PredictleadsDnsRecord = {
	/** ID of the `DnsRecord` object. */
	id?: string | null;
	/** Type of the `DnsRecord` object. */
	type?: string | null;
	/** Attributes of the `DnsRecord` object. */
	attributes?: {
		first_seen_at?: string | null;
		last_seen_at?: string | null;
		/** Type of DNS record. */
		record_type?: string | null;
	} | null;
};

/** The Extended Companies Dataset includes additional company data such as Company size range, Company Logo, Company Slogan, Industry, Company Type and other company information. */
export type PredictleadsExtendedCompaniesDataset = {
	data?: Array<PredictleadsExtendedCompany> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<PredictleadsCompanyLite> | null;
	/** Meta information about `ExtendedCompaniesDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** The `ExtendedCompany` object. */
export type PredictleadsExtendedCompany = {
	/** ID of the `CompanyLite` object. */
	id?: string | null;
	/** Type of the `CompanyLite` object. */
	type?: string | null;
	/** Attributes of the `CompanyLite` object. */
	attributes?: {
		/** Company domain name. */
		domain?: string | null;
		/** Company name if available. */
		company_name?: string | null;
		/** Company stock symbol (ticker) if available. */
		ticker?: string | null;
		/** Company friendly name. */
		friendly_company_name?: string | null;
		/** Company website's meta title. */
		meta_title?: string | null;
		/** Company website's meta description. */
		meta_description?: string | null;
		/** Translated and summarized description. */
		description?: string | null;
		/** Short version of the translated and summarized description. */
		description_short?: string | null;
		/** `ExtendedCompany` website's language. */
		language?: string | null;
		/** `ExtendedCompany` location. <br> **NOTE**: It is built from the `location_data` attributes if present. */
		location?: string | null;
		location_data?: Array<PredictleadsCompanyLocationData> | null;
		last_extraction_states?: Array<PredictleadsLastExtractionStates> | null;
		/** Lower bound number of the company size range. */
		employees_min?: number | null;
		/** Upper bound number of the company size range. */
		employees_max?: number | null;
		/** Number of associated members on the company's social profile. */
		social_associated_members?: number | null;
		/** Company social profile logo URL. */
		social_logo?: string | null;
		/** Company social profile slogan. */
		social_slogan?: string | null;
		/** Company social profile description. */
		social_description?: string | null;
		/** Company social profile URL. */
		social_url?: string | null;
		/** Company industry from social profile data. */
		social_industry?: string | null;
		/** Company ownership structure. */
		social_company_type?: string | null;
		/** Company headquarters. */
		social_headquarters?: string | null;
		/** Year the company was founded. */
		social_founded?: string | null;
		/** Company funding amount. */
		social_funding_price?: string | null;
		/** Company funding last round date. */
		social_funding_last_round_date?: string | null;
		/** Company funding last round stage. */
		social_funding_last_round_stage?: string | null;
		/** Company Crunchbase URL. */
		social_crunchbase_url?: string | null;
		/** Company ticker from social profile data. */
		social_ticker?: string | null;
		/** Company specialties from social profile data. */
		social_specialties?: Array<PredictleadsJsonValue> | null;
		/** Company social profile ID. */
		social_company_id?: number | null;
		social_stats?: Array<PredictleadsSocialStats> | null;
		social_location_data?: Array<PredictleadsLocationDataLite> | null;
		/** Company's NAICS codes. */
		naics6_codes?: Array<string> | null;
		/** Estimated revenue range. */
		revenue_range?: string | null;
		/** Revenue range data. */
		revenue_range_data?: {
			revenue_range_low?: number | null;
			revenue_range_high?: number | null;
		} | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		redirects_to?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
			/** Meta information about the redirect. */
			meta?: {
				/** Reason of the redirect. */
				reason?: string | null;
			} | null;
		} | null;
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		parent_company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains references to related `CompanyLite` objects listed in the `included` property. */
		subsidiary_companies?: {
			data?: Array<{
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			}> | null;
		} | null;
		/** The data contains references to related `CompanyLite` objects listed in the `included` property. */
		similar_companies?: {
			data?: Array<{
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			}> | null;
		} | null;
	} | null;
};

/** The `ExtendedDetectionOnSubpage` object. */
export type PredictleadsExtendedDetectionOnSubpage = {
	/** ID of the `ExtendedDetectionOnSubpage` object. */
	id?: string | null;
	/** Type of the `ExtendedDetectionOnSubpage` object. */
	type?: string | null;
	/** Attributes of the `ExtendedDetectionOnSubpage` object. */
	attributes?: {
		first_seen_at?: string | null;
		last_seen_at?: string | null;
		subpage_url?: string | null;
		relation?: string | null;
		/** The object on a subpage where the technology was detected. */
		detection_source?: string | null;
		/** Indicates subpage source of the technology detection. */
		detection_source_type?: string | null;
	} | null;
};

/** The `ExtendedDnsRecord` object. */
export type PredictleadsExtendedDnsRecord = {
	/** ID of the `ExtendedDnsRecord` object. */
	id?: string | null;
	/** Type of the `ExtendedDnsRecord` object. */
	type?: string | null;
	/** Attributes of the `ExtendedDnsRecord` object. */
	attributes?: {
		first_seen_at?: string | null;
		last_seen_at?: string | null;
		/** Type of DNS record. */
		record_type?: string | null;
		/** The text fragment of DNS record value in which the technology was detected. */
		value?: string | null;
	} | null;
};

/** The `ExtendedJobOpeningLite` object. */
export type PredictleadsExtendedJobOpeningLite = {
	/** ID of the `ExtendedJobOpeningLite` object. */
	id?: string | null;
	/** Type of the `ExtendedJobOpeningLite` object. */
	type?: string | null;
	/** Attributes of the `ExtendedJobOpeningLite` object. */
	attributes?: {
		/** Date & time (ISO 8601) of when the `ExtendedJobOpeningLite` was first seen. */
		first_seen_at?: string | null;
		/** Date & time (ISO 8601) of when the `ExtendedJobOpeningLite` was last seen. */
		last_seen_at?: string | null;
		/** URL of the web page where the data was found. */
		url?: string | null;
		/** Detected phrase string. */
		detected_phrase?: string | null;
		/** Detected phrase string in the job opening. */
		detection_source?: string | null;
		/** Index of where in the job opening description was the detected phrase found. */
		phrase_position?: number | null;
		case_sensitivity?: string | null;
	} | null;
};

/** The `ExtendedTechnologyDetection` object. */
export type PredictleadsExtendedTechnologyDetection = {
	/** ID of the `ExtendedTechnologyDetection` object. */
	id?: string | null;
	/** Type of the `ExtendedTechnologyDetection` object. */
	type?: string | null;
	/** Attributes of the `ExtendedTechnologyDetection` object. */
	attributes?: {
		/** Date & time (ISO 8601) of when the `ExtendedTechnologyDetection` was first seen. */
		first_seen_at?: string | null;
		/** Date & time (ISO 8601) of when the `ExtendedTechnologyDetection` was last seen. */
		last_seen_at?: string | null;
		/** When `false` it was found via the company website JS/HTML tag. If it was found both on a company website JS/HTML tag and also via JobOpening description, this attribute will be `false`. */
		behind_firewall?: boolean | null;
		score?: number | null;
		/** Total number of unique sources that confirm this technology detection, across job openings, subpages, DNS records, and connections. */
		source_count?: number | null;
		/** List of unique ONET codes for job openings where the technology was detected, indicating which company departments use it. Empty when the technology was not detected via job openings. */
		department_onet_codes?: Array<string> | null;
		/** List of unique locations from job openings where the technology was detected. Empty when the technology was not detected via job openings. */
		location_data?: Array<PredictleadsLocationDataLite> | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `TechnologyLite` object listed in the `included` property. */
		technology?: {
			data?: {
				/** ID of the included `TechnologyLite` object. */
				id?: string | null;
				/** Type of the included `TechnologyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains references to related `ExtendedDetectionOnSubpage` objects listed in the `included` property. */
		seen_on_subpages?: {
			data?: Array<{
				/** ID of the included `ExtendedDetectionOnSubpage` object. */
				id?: string | null;
				/** Type of the included `ExtendedDetectionOnSubpage` object. */
				type?: string | null;
			}> | null;
		} | null;
		/** The data contains references to related `ExtendedJobOpeningLite` objects listed in the `included` property. */
		seen_on_job_openings?: {
			data?: Array<{
				/** ID of the included `ExtendedJobOpeningLite` object. */
				id?: string | null;
				/** Type of the included `ExtendedJobOpeningLite` object. */
				type?: string | null;
			}> | null;
		} | null;
		/** The data contains references to related `ExtendedDnsRecord` objects listed in the `included` property. */
		seen_on_dns_records?: {
			data?: Array<{
				/** ID of the included `ExtendedDnsRecord` object. */
				id?: string | null;
				/** Type of the included `ExtendedDnsRecord` object. */
				type?: string | null;
			}> | null;
		} | null;
		/** The data contains references to related `Review` objects listed in the `included` property. */
		seen_on_reviews?: {
			data?: Array<{
				/** ID of the included `Review` object. */
				id?: string | null;
				/** Type of the included `Review` object. */
				type?: string | null;
			}> | null;
		} | null;
		/** The data contains a reference to related `ConnectionLite` object listed in the `included` property. */
		seen_on_connection?: {
			data?: {
				/** ID of the included `ConnectionLite` object. */
				id?: string | null;
				/** Type of the included `ConnectionLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains references to related `TechnologyDetectionLite` objects listed in the `included` property. */
		competitive_technology_detections?: {
			data?: Array<{
				/** ID of the included `TechnologyDetectionLite` object. */
				id?: string | null;
				/** Type of the included `TechnologyDetectionLite` object. */
				type?: string | null;
			}> | null;
			/** Meta information about the competitive technology detections. */
			meta?: {
				/** Maximum source_count among all competitive technology detections. */
				max_source_count?: number | null;
			} | null;
		} | null;
	} | null;
};

/** The Extended Technology Detections Dataset provides insights into how the technology was detected. <br><br> Compared to base Technology Detection Dataset, extended one provides insight into what clues were found on either subpages, job openings, DNS records or connections that contributed to the… */
export type PredictleadsExtendedTechnologyDetectionsDataset = {
	data?: Array<PredictleadsExtendedTechnologyDetection> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<
		| PredictleadsCompanyLite
		| PredictleadsTechnologyLite
		| PredictleadsExtendedDetectionOnSubpage
		| PredictleadsExtendedJobOpeningLite
		| PredictleadsExtendedDnsRecord
		| {
				/** ID of the `Review` object. */
				id?: string | null;
				/** Type of the `Review` object. */
				type?: string | null;
				/** Attributes of the `Review` object. */
				attributes?: {
					/** Headline of the review where the `Technology` was detected. */
					title?: string | null;
					/** Date & time (ISO 8601) of when the `Review` was originally posted. */
					first_seen_at?: string | null;
					/** Date & time (ISO 8601) of when the `Review` was last updated or re-confirmed. */
					last_seen_at?: string | null;
					/** Rating of the review. */
					rating?: number | null;
				} | null;
		  }
		| PredictleadsConnectionLite
		| PredictleadsTechnologyDetectionLite
	> | null;
	/** Meta information about `ExtendedTechnologyDetectionsDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** The `FinancingEvent` object. */
export type PredictleadsFinancingEvent = {
	/** ID of the `FinancingEvent` object. */
	id?: string | null;
	/** Type of the `FinancingEvent` object. */
	type?: string | null;
	/** Attributes of the `FinancingEvent` object. */
	attributes?: {
		/** Date (ISO 8601) when the `FinancingEvent` has happened. */
		effective_date?: string | null;
		/** Date & time (ISO 8601) when the `FinancingEvent` was first discovered. */
		found_at?: string | null;
		/** A `FinancingEvent` category. */
		categories?: Array<string> | null;
		/** A financing type this `FinancingEvent` is mentioning. */
		financing_type?: string | null;
		/** A normalized value of `financing_type` property, where possible. */
		financing_type_normalized?: string | null;
		/** This is a string of a value as extracted from text. */
		amount?: string | null;
		/** Integer value of "amount" property in USD. */
		amount_normalized?: number | null;
		/** URLs to news articles. */
		source_urls?: Array<string> | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains references to related `CompanyLite` objects listed in the `included` property. */
		investors?: {
			data?: Array<{
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			}> | null;
		} | null;
	} | null;
};

/** Financing Events Dataset is the funding category from News Events extended into its own standalone dataset that includes information about Venture Capital rounds and Private Equity investments, grants, loans and other types of investments. <br><br> The Financing Events Dataset includes fields… */
export type PredictleadsFinancingEventsDataset = {
	data?: Array<PredictleadsFinancingEvent> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<PredictleadsCompanyLite> | null;
	/** Meta information about `FinancingEventsDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** Since 2021, PredictLeads has detected some 560,000 public GitHub repositories. GitHub Repositories Dataset covers about 120,000 companies, and provides insight into the frequency of their contribution into their public GitHub repository. */
export type PredictleadsGithubRepositoriesDataset = {
	data?: Array<PredictleadsGithubRepository> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<
		PredictleadsCompanyLite | PredictleadsTimeseriesDatapointGithubRepository
	> | null;
	/** Meta information about `GithubRepositoriesDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** The `GithubRepository` object. */
export type PredictleadsGithubRepository = {
	/** ID of the `GithubRepository` object. */
	id?: string | null;
	/** Type of the `GithubRepository` object. */
	type?: string | null;
	/** Attributes of the `GithubRepository` object. */
	attributes?: {
		/** URL to GitHub repository. */
		url?: string | null;
		/** Description of GitHub repository. */
		description?: string | null;
		/** Date & time (ISO 8601) when the GitHub repository was discovered. */
		first_seen_at?: string | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains references to related `TimeseriesDatapointGithubRepository` objects listed in the `included` property. */
		timeseries_datapoints?: {
			data?: Array<{
				/** ID of the included `TimeseriesDatapointGithubRepository` object. */
				id?: string | null;
				/** Type of the included `TimeseriesDatapointGithubRepository` object. */
				type?: string | null;
			}> | null;
		} | null;
	} | null;
};

/** The `JobOpening` object. */
export type PredictleadsJobOpening = {
	/** ID of the `JobOpening` object. */
	id?: string | null;
	/** Type of the `JobOpening` object. */
	type?: string | null;
	/** Attributes of the `JobOpening` object. */
	attributes?: {
		/** Job title. */
		title?: string | null;
		/** Job title translated to English when a non-English language is detected. */
		translated_title?: string | null;
		/** Normalized job title with various noise (location, noise, team, gender, contract type etc.) information stripped. */
		normalized_title?: string | null;
		/** `JobOpening` description. */
		description?: string | null;
		/** URL of the web page where the data was found. */
		url?: string | null;
		/** Date & time (ISO 8601) of when the `JobOpening` was first seen. */
		first_seen_at?: string | null;
		/** Date & time (ISO 8601) of when the `JobOpening` was last seen. */
		last_seen_at?: string | null;
		/** Date & time (ISO 8601) of when the `JobOpening` was last sent to processing. */
		last_processed_at?: string | null;
		/** Zero or more types describing the `JobOpening`. */
		contract_types?: Array<string> | null;
		/** Zero or more organizational categories of the `JobOpening`. */
		categories?: Array<string> | null;
		/** Inferred O\*NET data for this `JobOpening`. O\*NET is a source and standardization of occupational information. More info on the O\*NET data: onetonline.org. */
		onet_data?: {
			/** O\*NET category code representing this `JobOpening`. See list of <a target="_blank" rel="noopener" href="https://www.onetonline.org/find/all">O\*NET codes</a>. */
			code?: string | null;
			/** O\*NET family name matching the code for this `JobOpening`. */
			family?: string | null;
			/** O\*NET occupation name matching the code for this `JobOpening`. */
			occupation_name?: string | null;
		} | null;
		/** Date & time (ISO 8601) of when the `JobOpening` was posted. */
		posted_at?: string | null;
		/** Info about the contact responsible for hiring for this `JobOpening`. */
		recruiter_data?: {
			/** Name of the contact responsible for hiring for this `JobOpening`. */
			name?: string | null;
			/** Title of the contact responsible for hiring for this `JobOpening`. */
			title?: string | null;
			/** Contact info for this `JobOpening`, such as email address or Linkedin profile URL. */
			contact?: string | null;
		} | null;
		/** Raw salary string. */
		salary?: string | null;
		/** Parsed raw salary data. */
		salary_data?: {
			/** Salary range lower bound. If salary is not a range both low and high values will be the same. */
			salary_low?: number | null;
			/** Salary range upper bound. */
			salary_high?: number | null;
			/** Salary currency. */
			salary_currency?: string | null;
			/** Salary range lower bound, converted to USD. */
			salary_low_usd?: number | null;
			/** Salary range upper bound, converted to USD. */
			salary_high_usd?: number | null;
			/** Salary time unit. */
			salary_time_unit?: string | null;
		} | null;
		/** Seniority inferred from the `JobOpening` title. */
		seniority?: string | null;
		/** null or "closed" if keyword "job no longer available", "vacancy listing expired", "position filled", etc. is found on `JobOpening` site. */
		status?: string | null;
		/** Language in which a `JobOpening` description is written. */
		language?: string | null;
		/** `JobOpening` location. <br> **NOTE**: It is built from the `location_data` attributes if present. Otherwise, it falls back to the original unnormalized detected location string. */
		location?: string | null;
		/** **NOTE**: Currently contains at most one object. */
		location_data?: Array<PredictleadsLocationData> | null;
		/** Includes keywords found under `JobOpening` description. */
		tags?: Array<string> | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
	} | null;
};

/** The `JobOpeningLite` object. */
export type PredictleadsJobOpeningLite = {
	/** ID of the `JobOpeningLite` object. */
	id?: string | null;
	/** Type of the `JobOpeningLite` object. */
	type?: string | null;
	/** Attributes of the `JobOpeningLite` object. */
	attributes?: {
		/** Date & time (ISO 8601) of when the `JobOpeningLite` was first seen. */
		first_seen_at?: string | null;
		/** Date & time (ISO 8601) of when the `JobOpeningLite` was last seen. */
		last_seen_at?: string | null;
		/** URL of the web page where the data was found. */
		url?: string | null;
	} | null;
};

/** PredictLeads has historical jobs data since 2016 that includes over 300 million records, and is available for 3 million companies, which includes an average of 9.8 million active jobs at any given time. <br><br> Job Openings are sourced directly from company websites which includes their career… */
export type PredictleadsJobOpeningsDataset = {
	data?: Array<PredictleadsJobOpening> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<PredictleadsCompanyLite> | null;
	/** Meta information about `JobOpeningsDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
		/** Whether our crawlers returned errors indicating the website might be blocking us. <br> **NOTE**: Only shown in API responses. */
		crawler_potentially_blocked?: boolean | null;
		/** Whether the absence of active job openings has been confirmed by the company's jobs subpage. <br> `null` unless an `active_only=true` request returns no openings (i.e. not an `active_only` request, the website has not been processed yet, or active openings were returned). When set, `true` means… */
		no_active_openings_confirmed?: boolean | null;
	} | null;
};

/** The `LastExtractionStates` object. */
export type PredictleadsLastExtractionStates = {
	/** Extraction status. */
	status?: string | null;
	/** HTTP response status code. */
	status_code?: number | null;
	/** Date & time (ISO 8601) of when the `LastExtractionStates` was last processed. */
	processed_at?: string | null;
};

/** The `LocationData` object. <br> **NOTE**: It is used to build the `location` attribute. */
export type PredictleadsLocationData = {
	/** City of the location. */
	city?: string | null;
	/** State of the location. */
	state?: string | null;
	/** ZIP code of the location. */
	zip_code?: string | null;
	/** Country of the location. */
	country?: string | null;
	/** Region of the location. */
	region?: string | null;
	/** Continent of the location. */
	continent?: string | null;
	/** `true` indicates that location data may not have been extracted accurately. <br> `false` indicates that location data has been extracted correctly. */
	fuzzy_match?: boolean | null;
};

/** The `LocationDataLite` object. */
export type PredictleadsLocationDataLite = {
	/** City of the location. */
	city?: string | null;
	/** State of the location. */
	state?: string | null;
	/** Country of the location. */
	country?: string | null;
};

/** The `NewsArticleLite` object. */
export type PredictleadsNewsArticleLite = {
	/** ID of the `NewsArticleLite` object. */
	id?: string | null;
	/** Type of the `NewsArticleLite` object. */
	type?: string | null;
	/** Attributes of the `NewsArticleLite` object. */
	attributes?: {
		/** News Article source URL. */
		url?: string | null;
		/** Prettified News Article title or heading. */
		title?: string | null;
		/** News Article author name. */
		author?: string | null;
		/** News Article most relevant image URL. */
		image_url?: string | null;
		/** Date & time (ISO 8601) when NewsArticle was published. */
		published_at?: string | null;
		/** News Article text (article content). */
		body?: string | null;
	} | null;
};

/** The `NewsEvent` object. */
export type PredictleadsNewsEvent = {
	/** ID of the `NewsEvent` object. */
	id?: string | null;
	/** Type of the `NewsEvent` object. */
	type?: string | null;
	/** Attributes of the `NewsEvent` object. */
	attributes?: {
		/** A short, human readable excerpt of this `NewsEvent` data. */
		summary?: string | null;
		/** A short, human readable headline of this `NewsEvent`. */
		headline?: string | null;
		/** Name of the category this `NewsEvent` represents. */
		category?: string | null;
		/** Date & time (ISO 8601) when the `NewsEvent` was first discovered.<br><br> As each NewsEvent aggregate the same signal from multiple sources (NewsArticles), this attribute represents the most common or earliest `published_at` date of these NewsArticles. */
		found_at?: string | null;
		/** Date & time (ISO 8601) of when PredictLeads first saw the NewsArticle.<br><br> Unlike `found_at`, which reflects when the article was published, this is when PredictLeads first saw the evidence. */
		first_seen_at?: string | null;
		/** A numerical score between 0 and 1 that represents PredictLeads’ estimated reliability of a news event.<br><br>This value is always 1 when the event has been manually reviewed and approved by a human analyst. It can also be 1 for certain automatically detected events when the system determines… */
		confidence?: number | null;
		/** Importance of the `NewsEvent` for the company1. */
		company1_importance?: string | null;
		/** Importance of the `NewsEvent` for the company2. */
		company2_importance?: string | null;
		/** Sentence in the article where `NewsEvent` information was found. */
		article_sentence?: string | null;
		/** When true, the `NewsEvent` is planned to happen. */
		planning?: boolean | null;
		/** This is a string of a value as extracted from text. */
		amount?: string | null;
		/** Integer value of "amount" property in USD. */
		amount_normalized?: number | null;
		/** Assets found in the NewsEvent. */
		assets?: string | null;
		/** An array of assets tags extracted from "assets" property. */
		assets_tags?: Array<string> | null;
		/** Award type this `NewsEvent` is announcing. */
		award?: string | null;
		/** Person name that the `NewsEvent` mentions. */
		contact?: string | null;
		/** The name of the event the company attended. */
		event?: string | null;
		/** Date (ISO 8601) the `NewsEvent` is mentioning. */
		effective_date?: string | null;
		/** Whether `NewsEvent` concerns a specific division. */
		division?: string | null;
		/** A financing type this `NewsEvent` is mentioning. */
		financing_type?: string | null;
		/** A normalized value of `financing_type` property, where possible. */
		financing_type_normalized?: string | null;
		/** An array of financing type categories. */
		financing_type_tags?: Array<string> | null;
		/** A number of people mentioned organization is involved with. */
		headcount?: number | null;
		/** Job title this `NewsEvent` is mentioning. */
		job_title?: string | null;
		/** An array of job title tags. */
		job_title_tags?: Array<string> | null;
		/** Location of where the `NewsEvent` happened or where the organization has expanded/relocated to. <br> **NOTE**: It is built from the `location_data` attributes if present. Otherwise, it falls back to the original unnormalized detected location string. */
		location?: string | null;
		/** **NOTE**: Currently contains at most one object. */
		location_data?: Array<PredictleadsLocationData> | null;
		/** Name of the product as mentioned by this NewsEvent. */
		product?: string | null;
		product_data?: {
			/** Full product name as recognized by Named Entity Recognition, without further cleaning of the product name. */
			full_text?: string | null;
			/** Cleaned name of the product referenced in the NewsEvent. */
			name?: string | null;
			/** Product release type. */
			release_type?: string | null;
			/** Product release version. */
			release_version?: string | null;
			/** When true we might not have extracted the product name cleanly. When false exact product name should be extracted well. */
			fuzzy_match?: boolean | null;
		} | null;
		/** List of tags regarding the product. */
		product_tags?: Array<string> | null;
		/** Name of the recognition the company received. */
		recognition?: string | null;
		/** Company issue. */
		vulnerability?: string | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company1?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company2?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains a reference to related `NewsArticleLite` object listed in the `included` property. */
		most_relevant_source?: {
			data?: {
				/** ID of the included `NewsArticleLite` object. */
				id?: string | null;
				/** Type of the included `NewsArticleLite` object. */
				type?: string | null;
			} | null;
		} | null;
	} | null;
};

/** Since 2016, PredictLeads has detected over 9 million relevant news signals, which are available for 2.4 million companies globally. <br><br> The News Events are sourced from some 20 million blogs, news and PR sites and distilled into relevant categories by machine learning algorithms. <br><br>… */
export type PredictleadsNewsEventsDataset = {
	data?: Array<PredictleadsNewsEvent> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<
		PredictleadsCompanyLite | PredictleadsNewsArticleLite
	> | null;
	/** Meta information about `NewsEventsDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** The `Product` object. */
export type PredictleadsProduct = {
	/** ID of the `Product` object. */
	id?: string | null;
	/** Type of the `Product` object. */
	type?: string | null;
	/** Attributes of the `Product` object. */
	attributes?: {
		/** Indicates the type of offering: `product`, `solution`, or `service`. If the `Product` cannot be classified, this field will be `unclassified`. */
		category?: string | null;
		/** For `solution` category, specifies the sub-category. This helps clarify what kind of solution is being presented. */
		subcategory?: string | null;
		/** The exact `Product` name as shown on the company's website. */
		name?: string | null;
		/** `Product` name translated to English and normalized for consistency. */
		normalized_name?: string | null;
		/** Provides description about the extracted `Product`. */
		description?: string | null;
		/** Array of subpage categories where the `Product` has been found. */
		sources?: Array<string> | null;
		/** URL of the subpage where the `Product` was last found on. */
		source_url?: string | null;
		/** Date & time (ISO 8601) when the `Product` was discovered. */
		first_seen_at?: string | null;
		/** Date & time (ISO 8601) when the Product was last seen on the page. */
		last_seen_at?: string | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
	} | null;
};

/** PredictLeads delivers detailed insights into the specific offerings of companies worldwide. To help better understand company business models, every offering is classified as a product, service, or solution. <br><br> Each record includes the original name as shown on the company website, a… */
export type PredictleadsProductsDataset = {
	data?: Array<PredictleadsProduct> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<PredictleadsCompanyLite> | null;
	/** Meta information about `ProductsDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

export type PredictleadsResponsesFollowSuccessful = {
	success?: {
		/** Type of the `Responses.FollowSuccessful` object. */
		type?: string | null;
		/** Information about the domain you successfully followed. */
		message?: string | null;
	} | null;
};

/** Information about the followed company. */
export type PredictleadsResponsesFollowing = {
	/** Domain name. */
	domain?: string | null;
	/** Your custom company identifier. */
	custom_company_identifier?: string | null;
};

/** Information about followed companies. */
export type PredictleadsResponsesFollowings = {
	data?: Array<PredictleadsResponsesFollowing> | null;
	meta?: {
		count?: number | null;
	} | null;
};

export type PredictleadsResponsesUnfollowSuccessful = {
	success?: {
		/** Type of the `Responses.UnfollowSuccessful` object. */
		type?: string | null;
		/** Information about the domain you successfully unfollowed. */
		message?: string | null;
	} | null;
};

/** The `SECFiling` object. */
export type PredictleadsSECFiling = {
	/** ID of the `SECFiling` object. */
	id?: string | null;
	/** Type of the `SECFiling` object. */
	type?: string | null;
	/** Attributes of the `SECFiling` object. */
	attributes?: {
		/** Type of SEC form. */
		form_type?: string | null;
		/** Date (ISO 8601) the filing was submitted to the SEC on. */
		filed_at?: string | null;
		/** Date (ISO 8601) the filing reports on: the end of the period covered by a periodic report (`10-K`, `10-Q`, `20-F`, `40-F`), or the date of the reported event for a current report (`8-K`, `6-K`). */
		report_date?: string | null;
		/** URL to the primary filing document on SEC EDGAR. */
		source_url?: string | null;
		/** Full text of the primary filing document, in Markdown. */
		document?: string | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
	} | null;
};

/** Returns SEC filings including form type, filing date, report date, and the full document content in Markdown. */
export type PredictleadsSECFilingsDataset = {
	data?: Array<PredictleadsSECFiling> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<PredictleadsCompanyLite> | null;
	/** Meta information about `SECFilingsDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** PredictLeads provides Similar Companies data for over 18.5 million companies, identifying businesses that are similar to a given company. The intelligent matching is powered by all PredictLeads datasets, including technologies, news events, job openings, and more, including a reason attribute… */
export type PredictleadsSimilarCompaniesDataset = {
	data?: Array<PredictleadsSimilarCompany> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<PredictleadsCompanyLite> | null;
	/** Meta information about `SimilarCompaniesDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** The `SimilarCompany` object. */
export type PredictleadsSimilarCompany = {
	/** ID of the `SimilarCompany` object. */
	id?: string | null;
	/** Type of the `SimilarCompany` object. */
	type?: string | null;
	/** Attributes of the `SimilarCompany` object. */
	attributes?: {
		/** Similarity score between the companies. */
		score?: number | null;
		/** Position of the similar company in the list. */
		position?: number | null;
		/** Reason why this company is considered a similar company. */
		reason?: string | null;
		/** Date & time (ISO 8601) when the similar company data was last refreshed. */
		refreshed_at?: string | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		similar_company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
	} | null;
};

/** The `SocialStats` object. */
export type PredictleadsSocialStats = {
	associated_members?: number | null;
	followers?: number | null;
	employees_min?: number | null;
	employees_max?: number | null;
	updated_at?: string | null;
};

/** The `StartupPlatformPost` object. */
export type PredictleadsStartupPlatformPost = {
	/** ID of the `StartupPlatformPost` object. */
	id?: string | null;
	/** Type of the `StartupPlatformPost` object. */
	type?: string | null;
	/** Attributes of the `StartupPlatformPost` object. */
	attributes?: {
		/** Date & time (ISO 8601) when the `StartupPlatformPost` was published. */
		published_at?: string | null;
		/** Indicates on what startup platform post was found. */
		post_type?: string | null;
		/** URL to post. */
		post_url?: string | null;
		/** Company domain name. */
		company_domain?: string | null;
		/** Company name if available. */
		company_name?: string | null;
		/** When true we might not have extracted the product name cleanly. When false exact product name should be extracted well. */
		fuzzy_match?: boolean | null;
	} | null;
};

/** Provides information about posts on popular startup platforms by companies that are hiring or launching new products. */
export type PredictleadsStartupPlatformPostsDataset = {
	data?: Array<PredictleadsStartupPlatformPost> | null;
	/** Meta information about `StartupPlatformPostsDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** The `Subpage` object. */
export type PredictleadsSubpage = {
	/** ID of the `Subpage` object. */
	id?: string | null;
	/** Type of the `Subpage` object. */
	type?: string | null;
	/** Attributes of the `Subpage` object. */
	attributes?: {
		/** Subpage category. */
		category?: string | null;
		/** Subpage URL. */
		url?: string | null;
		/** Text content from the subpage in markdown format. Sentences are contextually separated with new lines (\n). */
		text_content?: string | null;
		/** Date & time (ISO 8601) of when the `Subpage` was first seen. */
		first_seen_at?: string | null;
		/** Date & time (ISO 8601) of when the `Subpage` was last seen. */
		last_seen_at?: string | null;
		last_extraction_states?: Array<PredictleadsLastExtractionStates> | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
	} | null;
};

/** Since 2018, PredictLeads has detected some 709 million subpages on about 82 million websites, with the goal to track how their websites are evolving through time. <br><br> The Subpages dataset tracks when subpages such as "about us", "blog", "careers", "api docs", "customer support" etc. are… */
export type PredictleadsSubpagesDataset = {
	data?: Array<PredictleadsSubpage> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<PredictleadsCompanyLite> | null;
	/** Meta information about `SubpagesDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** Technologies dataset consists of some 250,000 technologies we track. <br><br> **NOTE**: If you're searching for technologies a given company is using please check the **<a href="https://docs.predictleads.com/guide/technology_detections_dataset">Technology Detections Dataset</a>** section.… */
export type PredictleadsTechnologiesDataset = {
	data?: Array<PredictleadsTechnology> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<PredictleadsCompanyLite | PredictleadsTechnologyLite> | null;
	/** Meta information about `TechnologiesDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** The `Technology` object. */
export type PredictleadsTechnology = {
	/** ID of the `TechnologyLite` object. */
	id?: string | null;
	/** Type of the `TechnologyLite` object. */
	type?: string | null;
	/** Attributes of the `TechnologyLite` object. */
	attributes?: {
		name?: string | null;
		description?: string | null;
		categories?: Array<string> | null;
		/** List of parent categories assigned to the technology. */
		parent_categories?: Array<string> | null;
		domain?: string | null;
		url?: string | null;
		pricing_data?: {
			min_usd?: number | null;
			max_usd?: number | null;
			/** The average technology spend price is derived from estimating company revenue and number of paid users. */
			average_spend?: number | null;
			interval?: string | null;
			/** Pricing model and/or cost tags. */
			tags?: Array<string> | null;
		} | null;
		created_at?: string | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains a reference to related `TechnologyLite` object listed in the `included` property. The parent is the technology this technology is part of or depends on, so using this technology implies using the parent. Only the direct parent is referenced and a parent can have a parent of its… */
		parent_technology?: {
			data?: {
				/** ID of the included `TechnologyLite` object. */
				id?: string | null;
				/** Type of the included `TechnologyLite` object. */
				type?: string | null;
			} | null;
		} | null;
	} | null;
};

/** The `TechnologyDetection` object. */
export type PredictleadsTechnologyDetection = {
	/** ID of the `TechnologyDetection` object. */
	id?: string | null;
	/** Type of the `TechnologyDetection` object. */
	type?: string | null;
	/** Attributes of the `TechnologyDetection` object. */
	attributes?: {
		/** Date & time (ISO 8601) of when the `TechnologyDetection` was first seen. */
		first_seen_at?: string | null;
		/** Date & time (ISO 8601) of when the `TechnologyDetection` was last seen. */
		last_seen_at?: string | null;
		/** When `false` it was found via the company website JS/HTML tag. If it was found both on a company website JS/HTML tag and also via JobOpening description, this attribute will be `false`. */
		behind_firewall?: boolean | null;
		score?: number | null;
		/** Total number of unique sources that confirm this technology detection, across job openings, subpages, DNS records, and connections. */
		source_count?: number | null;
		/** List of unique ONET codes for job openings where the technology was detected, indicating which company departments use it. Empty when the technology was not detected via job openings. */
		department_onet_codes?: Array<string> | null;
		/** List of unique locations from job openings where the technology was detected. Empty when the technology was not detected via job openings. */
		location_data?: Array<PredictleadsLocationDataLite> | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `TechnologyLite` object listed in the `included` property. */
		technology?: {
			data?: {
				/** ID of the included `TechnologyLite` object. */
				id?: string | null;
				/** Type of the included `TechnologyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains references to related `DetectionOnSubpage` objects listed in the `included` property. These references are ordered by last_seen_at in descending order (newest first) and limited to 5. */
		seen_on_subpages?: {
			data?: Array<{
				/** ID of the included `DetectionOnSubpage` object. */
				id?: string | null;
				/** Type of the included `DetectionOnSubpage` object. */
				type?: string | null;
			}> | null;
		} | null;
		/** The data contains references to related `JobOpeningLite` objects listed in the `included` property. These references are ordered by last_seen_at in descending order (newest first) and limited to 5. */
		seen_on_job_openings?: {
			data?: Array<{
				/** ID of the included `JobOpeningLite` object. */
				id?: string | null;
				/** Type of the included `JobOpeningLite` object. */
				type?: string | null;
			}> | null;
		} | null;
		/** The data contains references to related `DnsRecord` objects listed in the `included` property. These references are ordered by last_seen_at in descending order (newest first) and limited to 5. */
		seen_on_dns_records?: {
			data?: Array<{
				/** ID of the included `DnsRecord` object. */
				id?: string | null;
				/** Type of the included `DnsRecord` object. */
				type?: string | null;
			}> | null;
		} | null;
		/** The data contains references to related `Review` objects listed in the `included` property. These references are ordered by last_seen_at in descending order (newest first) and limited to 5. */
		seen_on_reviews?: {
			data?: Array<{
				/** ID of the included `Review` object. */
				id?: string | null;
				/** Type of the included `Review` object. */
				type?: string | null;
			}> | null;
		} | null;
		/** The data contains a reference to related `ConnectionLite` object listed in the `included` property. */
		seen_on_connection?: {
			data?: {
				/** ID of the included `ConnectionLite` object. */
				id?: string | null;
				/** Type of the included `ConnectionLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains references to related `TechnologyDetectionLite` objects listed in the `included` property. */
		competitive_technology_detections?: {
			data?: Array<{
				/** ID of the included `TechnologyDetectionLite` object. */
				id?: string | null;
				/** Type of the included `TechnologyDetectionLite` object. */
				type?: string | null;
			}> | null;
			/** Meta information about the competitive technology detections. */
			meta?: {
				/** Maximum source_count among all competitive technology detections. */
				max_source_count?: number | null;
			} | null;
		} | null;
	} | null;
};

/** The `TechnologyDetectionLite` object. */
export type PredictleadsTechnologyDetectionLite = {
	/** ID of the `TechnologyDetectionLite` object. */
	id?: string | null;
	/** Type of the `TechnologyDetectionLite` object. */
	type?: string | null;
	/** Attributes of the `TechnologyDetectionLite` object. */
	attributes?: {
		/** Date & time (ISO 8601) of when the `TechnologyDetectionLite` was first seen. */
		first_seen_at?: string | null;
		/** Date & time (ISO 8601) of when the `TechnologyDetectionLite` was last seen. */
		last_seen_at?: string | null;
		/** Total number of unique sources that confirm this technology detection, across job openings, subpages, DNS records, and connections. */
		source_count?: number | null;
	} | null;
	/** The data contains references to related objects listed in the `included` property. */
	relationships?: {
		/** The data contains a reference to related `CompanyLite` object listed in the `included` property. */
		company?: {
			data?: {
				/** ID of the included `CompanyLite` object. */
				id?: string | null;
				/** Type of the included `CompanyLite` object. */
				type?: string | null;
			} | null;
		} | null;
		/** The data contains a reference to related `TechnologyLite` object listed in the `included` property. */
		technology?: {
			data?: {
				/** ID of the included `TechnologyLite` object. */
				id?: string | null;
				/** Type of the included `TechnologyLite` object. */
				type?: string | null;
			} | null;
		} | null;
	} | null;
};

/** The Technology Detections Dataset provides insights into the tech stack of a given company. <br><br> **NOTE**: If you're searching for general information about technologies please check the **<a href="https://docs.predictleads.com/guide/technologies_dataset">Technologies Dataset</a>** section.… */
export type PredictleadsTechnologyDetectionsDataset = {
	data?: Array<PredictleadsTechnologyDetection> | null;
	/** Contains objects referenced in property `relationships`. */
	included?: Array<
		| PredictleadsCompanyLite
		| PredictleadsTechnologyLite
		| PredictleadsDetectionOnSubpage
		| PredictleadsJobOpeningLite
		| PredictleadsDnsRecord
		| {
				/** ID of the `Review` object. */
				id?: string | null;
				/** Type of the `Review` object. */
				type?: string | null;
				/** Attributes of the `Review` object. */
				attributes?: {
					/** Headline of the review where the `Technology` was detected. */
					title?: string | null;
					/** Date & time (ISO 8601) of when the `Review` was originally posted. */
					first_seen_at?: string | null;
					/** Date & time (ISO 8601) of when the `Review` was last updated or re-confirmed. */
					last_seen_at?: string | null;
					/** Rating of the review. */
					rating?: number | null;
				} | null;
		  }
		| PredictleadsConnectionLite
		| PredictleadsTechnologyDetectionLite
	> | null;
	/** Meta information about `TechnologyDetectionsDataset` object. */
	meta?: {
		/** Represents schema version of objects. */
		schema_version?: string | null;
		/** Represents record state of objects. */
		record_state?: string | null;
		/** Total number of results. <br> **NOTE**: Only included in API responses when the request parameter `page` is provided, for performance reasons. */
		count?: number | null;
	} | null;
};

/** The `TechnologyLite` object. */
export type PredictleadsTechnologyLite = {
	/** ID of the `TechnologyLite` object. */
	id?: string | null;
	/** Type of the `TechnologyLite` object. */
	type?: string | null;
	/** Attributes of the `TechnologyLite` object. */
	attributes?: {
		name?: string | null;
	} | null;
};

/** The `TimeseriesDatapointGithubRepository` object. */
export type PredictleadsTimeseriesDatapointGithubRepository = {
	/** ID of the `TimeseriesDatapointGithubRepository` object. */
	id?: string | null;
	/** Type of the `TimeseriesDatapointGithubRepository` object. */
	type?: string | null;
	/** Attributes of the `TimeseriesDatapointGithubRepository` object. */
	attributes?: {
		/** Date & time (ISO 8601) when data was detected. */
		timestamp?: string | null;
		data?: {
			/** Number of times this repository was forked at the creation of this datapoint. */
			forks?: number | null;
			/** Number of times this repository was starred at the creation of this datapoint. */
			stars?: number | null;
			/** Number of GitHub profiles that were watching this repository at the creation of this datapoint. */
			watches?: number | null;
			/** Date & time (ISO 8601) of the last update to the repository at the creation of this datapoint. */
			last_update_at?: string | null;
		} | null;
	} | null;
};

export type PredictleadsOperationInputs = {
	'account.getUsage': Record<string, never>;
	'account.listUsageLogs': {
		/** Only return `ApiAccessLogs` requested after the given date (ISO 8601). */
		requested_at_from?: string;
		/** Only return `ApiAccessLogs` requested before the given date (ISO 8601). */
		requested_at_until?: string;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'companies.discover': {
		/** The response will include only results in the given country name or state name/abbreviation. */
		location?: string;
		/** One or more valid company sizes. */
		sizes?: Array<
			| '1'
			| '2-10'
			| '11-50'
			| '51-200'
			| '201-500'
			| '501-1000'
			| '1001-5000'
			| '5001-10000'
			| '10001+'
		>;
		/** One or more valid NAICS codes. */
		naics_codes?: Array<string>;
		/** The response will include only companies that work in the given industry. */
		industry?:
			| 'Abrasives and Nonmetallic Minerals Manufacturing'
			| 'Accessible Architecture and Design'
			| 'Accessible Hardware Manufacturing'
			| 'Accommodation Services'
			| 'Accommodation and Food Services'
			| 'Accounting'
			| 'Administration of Justice'
			| 'Administrative and Support Services'
			| 'Advertising Services'
			| 'Agricultural Chemical Manufacturing'
			| 'Agriculture, Construction, Mining Machinery Manufacturing'
			| 'Air, Water, and Waste Program Management'
			| 'Airlines and Aviation'
			| 'Alternative Dispute Resolution'
			| 'Alternative Fuel Vehicle Manufacturing'
			| 'Alternative Medicine'
			| 'Ambulance Services'
			| 'Amusement Parks and Arcades'
			| 'Animal Feed Manufacturing'
			| 'Animation'
			| 'Animation and Post-production'
			| 'Apparel & Fashion'
			| 'Apparel Manufacturing'
			| 'Apparel and Fashion'
			| 'Appliances, Electrical, and Electronics Manufacturing'
			| 'Architectural and Structural Metal Manufacturing'
			| 'Architecture and Planning'
			| 'Armed Forces'
			| 'Artificial Intelligence'
			| 'Artificial Rubber and Synthetic Fiber Manufacturing'
			| 'Artists and Writers'
			| 'Arts & Crafts'
			| 'Arts and Crafts'
			| 'Audio and Video Equipment Manufacturing'
			| 'Automation Machinery Manufacturing'
			| 'Automotive'
			| 'Aviation & Aerospace'
			| 'Aviation and Aerospace Component Manufacturing'
			| 'Baked Goods Manufacturing'
			| 'Banking'
			| 'Bars, Taverns, and Nightclubs'
			| 'Bed-and-Breakfasts, Hostels, Homestays'
			| 'Beverage Manufacturing'
			| 'Biomass Electric Power Generation'
			| 'Biotechnology'
			| 'Biotechnology Research'
			| 'Blockchain Services'
			| 'Blogs'
			| 'Boilers, Tanks, and Shipping Container Manufacturing'
			| 'Book Publishing'
			| 'Book and Periodical Publishing'
			| 'Breweries'
			| 'Broadcast Media Production and Distribution'
			| 'Building Construction'
			| 'Building Equipment Contractors'
			| 'Building Finishing Contractors'
			| 'Building Materials'
			| 'Building Structure and Exterior Contractors'
			| 'Business Consulting and Services'
			| 'Business Content'
			| 'Business Intelligence Platforms'
			| 'Business Supplies & Equipment'
			| 'Business Supplies and Equipment'
			| 'Cable and Satellite Programming'
			| 'Capital Markets'
			| 'Caterers'
			| 'Chemical Manufacturing'
			| 'Chemical Raw Materials Manufacturing'
			| 'Child Day Care Services'
			| 'Chiropractors'
			| 'Circuses and Magic Shows'
			| 'Civic and Social Organizations'
			| 'Civil Engineering'
			| 'Claims Adjusting, Actuarial Services'
			| 'Clay and Refractory Products Manufacturing'
			| 'Climate Data and Analytics'
			| 'Climate Technology Product Manufacturing'
			| 'Coal Mining'
			| 'Collection Agencies'
			| 'Commercial Real Estate'
			| 'Commercial and Industrial Equipment Rental'
			| 'Commercial and Industrial Machinery Maintenance'
			| 'Commercial and Service Industry Machinery Manufacturing'
			| 'Communications Equipment Manufacturing'
			| 'Community Development and Urban Planning'
			| 'Community Services'
			| 'Computer Games'
			| 'Computer Hardware'
			| 'Computer Hardware Manufacturing'
			| 'Computer Networking'
			| 'Computer Networking Products'
			| 'Computer and Network Security'
			| 'Computers and Electronics Manufacturing'
			| 'Conservation Programs'
			| 'Construction'
			| 'Construction Hardware Manufacturing'
			| 'Consumer Electronics'
			| 'Consumer Goods'
			| 'Consumer Goods Rental'
			| 'Consumer Services'
			| 'Correctional Institutions'
			| 'Cosmetics'
			| 'Cosmetology and Barber Schools'
			| 'Courts of Law'
			| 'Credit Intermediation'
			| 'Cutlery and Handtool Manufacturing'
			| 'Dairy'
			| 'Dairy Product Manufacturing'
			| 'Dance Companies'
			| 'Data Infrastructure and Analytics'
			| 'Data Security Software Products'
			| 'Death Care Services'
			| 'Defense & Space'
			| 'Defense and Space Manufacturing'
			| 'Dentists'
			| 'Design'
			| 'Design Services'
			| 'Desktop Computing Software Products'
			| 'Digital Accessibility Services'
			| 'Distilleries'
			| 'E-Learning'
			| 'E-Learning Providers'
			| 'E-learning'
			| 'Economic Programs'
			| 'Education'
			| 'Education Administration Programs'
			| 'Education Management'
			| 'Electric Lighting Equipment Manufacturing'
			| 'Electric Power Generation'
			| 'Electric Power Transmission, Control, and Distribution'
			| 'Electrical Equipment Manufacturing'
			| 'Electronic and Precision Equipment Maintenance'
			| 'Embedded Software Products'
			| 'Emergency and Relief Services'
			| 'Energy Technology'
			| 'Engineering Services'
			| 'Engines and Power Transmission Equipment Manufacturing'
			| 'Entertainment'
			| 'Entertainment Providers'
			| 'Environmental Quality Programs'
			| 'Environmental Services'
			| 'Equipment Rental Services'
			| 'Events Services'
			| 'Executive Offices'
			| 'Executive Search Services'
			| 'Fabricated Metal Products'
			| 'Facilities Services'
			| 'Family Planning Centers'
			| 'Farming'
			| 'Farming, Ranching, Forestry'
			| 'Fashion Accessories Manufacturing'
			| 'Financial Services'
			| 'Fine Art'
			| 'Fine Arts Schools'
			| 'Fire Protection'
			| 'Fisheries'
			| 'Flight Training'
			| 'Food & Beverages'
			| 'Food Production'
			| 'Food and Beverage Manufacturing'
			| 'Food and Beverage Retail'
			| 'Food and Beverage Services'
			| 'Footwear Manufacturing'
			| 'Footwear and Leather Goods Repair'
			| 'Forestry and Logging'
			| 'Fossil Fuel Electric Power Generation'
			| 'Freight and Package Transportation'
			| 'Fruit and Vegetable Preserves Manufacturing'
			| 'Fuel Cell Manufacturing'
			| 'Fundraising'
			| 'Funds and Trusts'
			| 'Funeral Services'
			| 'Furniture'
			| 'Furniture and Home Furnishings Manufacturing'
			| 'Gambling Facilities and Casinos'
			| 'Geothermal Electric Power Generation'
			| 'Glass Product Manufacturing'
			| 'Glass, Ceramics and Concrete Manufacturing'
			| 'Golf Courses and Country Clubs'
			| 'Government Administration'
			| 'Government Relations'
			| 'Government Relations Services'
			| 'Graphic Design'
			| 'Ground Passenger Transportation'
			| 'HVAC and Refrigeration Equipment Manufacturing'
			| 'Health and Human Services'
			| 'Health, Wellness & Fitness'
			| 'Health, Wellness and Fitness'
			| 'Higher Education'
			| 'Highway, Street, and Bridge Construction'
			| 'Historical Sites'
			| 'Holding Companies'
			| 'Home Health Care Services'
			| 'Horticulture'
			| 'Hospitality'
			| 'Hospitals'
			| 'Hospitals and Health Care'
			| 'Hotels and Motels'
			| 'Household Appliance Manufacturing'
			| 'Household Services'
			| 'Household and Institutional Furniture Manufacturing'
			| 'Housing Programs'
			| 'Housing and Community Development'
			| 'Human Resources'
			| 'Human Resources Services'
			| 'Hydroelectric Power Generation'
			| 'IT Services and IT Consulting'
			| 'IT System Custom Software Development'
			| 'IT System Data Services'
			| 'IT System Design Services'
			| 'IT System Installation and Disposal'
			| 'IT System Operations and Maintenance'
			| 'IT System Testing and Evaluation'
			| 'IT System Training and Support'
			| 'Import & Export'
			| 'Import and Export'
			| 'Individual and Family Services'
			| 'Industrial Automation'
			| 'Industrial Machinery Manufacturing'
			| 'Industry Associations'
			| 'Information Services'
			| 'Information Technology & Services'
			| 'Information Technology and Services'
			| 'Insurance'
			| 'Insurance Agencies and Brokerages'
			| 'Insurance Carriers'
			| 'Insurance and Employee Benefit Funds'
			| 'Interior Design'
			| 'International Affairs'
			| 'International Trade and Development'
			| 'Internet Marketplace Platforms'
			| 'Internet News'
			| 'Internet Publishing'
			| 'Interurban and Rural Bus Services'
			| 'Investment Advice'
			| 'Investment Banking'
			| 'Investment Management'
			| 'Janitorial Services'
			| 'Landscaping Services'
			| 'Language Schools'
			| 'Laundry and Drycleaning Services'
			| 'Law Enforcement'
			| 'Law Practice'
			| 'Leasing Non-residential Real Estate'
			| 'Leasing Residential Real Estate'
			| 'Leather Product Manufacturing'
			| 'Legal Services'
			| 'Legislative Offices'
			| 'Leisure, Travel & Tourism'
			| 'Libraries'
			| 'Lime and Gypsum Products Manufacturing'
			| 'Loan Brokers'
			| 'Luxury Goods & Jewelry'
			| 'Luxury Goods and Jewelry'
			| 'Machinery Manufacturing'
			| 'Magnetic and Optical Media Manufacturing'
			| 'Manufacturing'
			| 'Maritime'
			| 'Maritime Transportation'
			| 'Market Research'
			| 'Marketing Services'
			| 'Mattress and Blinds Manufacturing'
			| 'Measuring and Control Instrument Manufacturing'
			| 'Meat Products Manufacturing'
			| 'Mechanical Or Industrial Engineering'
			| 'Mechanical or Industrial Engineering'
			| 'Media & Telecommunications'
			| 'Media Production'
			| 'Media and Telecommunications'
			| 'Medical Device'
			| 'Medical Devices'
			| 'Medical Equipment Manufacturing'
			| 'Medical Practices'
			| 'Medical and Diagnostic Laboratories'
			| 'Mental Health Care'
			| 'Metal Ore Mining'
			| 'Metal Treatments'
			| 'Metal Valve, Ball, and Roller Manufacturing'
			| 'Metalworking Machinery Manufacturing'
			| 'Military and International Affairs'
			| 'Mining'
			| 'Mobile Computing Software Products'
			| 'Mobile Food Services'
			| 'Mobile Gaming Apps'
			| 'Motor Vehicle Manufacturing'
			| 'Motor Vehicle Parts Manufacturing'
			| 'Movies and Sound Recording'
			| 'Movies, Videos and Sound'
			| 'Movies, Videos, and Sound'
			| 'Museums'
			| 'Museums, Historical Sites, and Zoos'
			| 'Music'
			| 'Musicians'
			| 'Nanotechnology Research'
			| 'Natural Gas Distribution'
			| 'Natural Gas Extraction'
			| 'Newspaper Publishing'
			| 'Non-profit Organization Management'
			| 'Non-profit Organizations'
			| 'Nonmetallic Mineral Mining'
			| 'Nonresidential Building Construction'
			| 'Nuclear Electric Power Generation'
			| 'Nursing Homes and Residential Care Facilities'
			| 'Office Administration'
			| 'Office Furniture and Fixtures Manufacturing'
			| 'Oil Extraction'
			| 'Oil and Coal Product Manufacturing'
			| 'Oil and Gas'
			| 'Oil, Gas, and Mining'
			| 'Online Audio and Video Media'
			| 'Online Media'
			| 'Online and Mail Order Retail'
			| 'Operations Consulting'
			| 'Optometrists'
			| 'Outpatient Care Centers'
			| 'Outsourcing and Offshoring Consulting'
			| 'Outsourcing/Offshoring'
			| 'Packaging & Containers'
			| 'Packaging and Containers'
			| 'Packaging and Containers Manufacturing'
			| 'Paint, Coating, and Adhesive Manufacturing'
			| 'Paper & Forest Products'
			| 'Paper and Forest Product Manufacturing'
			| 'Paper and Forest Products'
			| 'Parts Distribution'
			| 'Pension Funds'
			| 'Performing Arts'
			| 'Performing Arts and Spectator Sports'
			| 'Periodical Publishing'
			| 'Personal Care Product Manufacturing'
			| 'Personal Care Services'
			| 'Personal and Laundry Services'
			| 'Pet Services'
			| 'Pharmaceutical Manufacturing'
			| 'Philanthropic Fundraising Services'
			| 'Philanthropy'
			| 'Photography'
			| 'Physical, Occupational and Speech Therapists'
			| 'Physicians'
			| 'Pipeline Transportation'
			| 'Plastics Manufacturing'
			| 'Plastics and Rubber Product Manufacturing'
			| 'Political Organizations'
			| 'Postal Services'
			| 'Primary Metal Manufacturing'
			| 'Primary and Secondary Education'
			| 'Printing Services'
			| 'Professional Organizations'
			| 'Professional Services'
			| 'Professional Training and Coaching'
			| 'Program Development'
			| 'Public Assistance Programs'
			| 'Public Health'
			| 'Public Policy'
			| 'Public Policy Offices'
			| 'Public Relations and Communications Services'
			| 'Public Safety'
			| 'Public Works'
			| 'Racetracks'
			| 'Radio and Television Broadcasting'
			| 'Rail Transportation'
			| 'Railroad Equipment Manufacturing'
			| 'Ranching'
			| 'Ranching and Fisheries'
			| 'Real Estate'
			| 'Real Estate Agents and Brokers'
			| 'Real Estate and Equipment Rental Services'
			| 'Recreational Facilities'
			| 'Regenerative Design'
			| 'Religious Institutions'
			| 'Renewable Energy Equipment Manufacturing'
			| 'Renewable Energy Power Generation'
			| 'Renewable Energy Semiconductor Manufacturing'
			| 'Renewables & Environment'
			| 'Repair and Maintenance'
			| 'Research'
			| 'Research Services'
			| 'Residential Building Construction'
			| 'Restaurants'
			| 'Retail'
			| 'Retail Apparel and Fashion'
			| 'Retail Appliances, Electrical, and Electronic Equipment'
			| 'Retail Art Dealers'
			| 'Retail Art Supplies'
			| 'Retail Books and Printed News'
			| 'Retail Building Materials and Garden Equipment'
			| 'Retail Florists'
			| 'Retail Furniture and Home Furnishings'
			| 'Retail Gasoline'
			| 'Retail Groceries'
			| 'Retail Health and Personal Care Products'
			| 'Retail Luxury Goods and Jewelry'
			| 'Retail Motor Vehicles'
			| 'Retail Musical Instruments'
			| 'Retail Office Equipment'
			| 'Retail Office Supplies and Gifts'
			| 'Retail Pharmacies'
			| 'Retail Recyclable Materials & Used Merchandise'
			| 'Reupholstery and Furniture Repair'
			| 'Robot Manufacturing'
			| 'Robotics Engineering'
			| 'Rubber Products Manufacturing'
			| 'Satellite Telecommunications'
			| 'Savings Institutions'
			| 'School and Employee Bus Services'
			| 'Seafood Product Manufacturing'
			| 'Secretarial Schools'
			| 'Securities and Commodity Exchanges'
			| 'Security Guards and Patrol Services'
			| 'Security Systems Services'
			| 'Security and Investigations'
			| 'Semiconductor Manufacturing'
			| 'Semiconductors'
			| 'Services for Renewable Energy'
			| 'Services for the Elderly and Disabled'
			| 'Sheet Music Publishing'
			| 'Shipbuilding'
			| 'Shuttles and Special Needs Transportation Services'
			| 'Sightseeing Transportation'
			| 'Skiing Facilities'
			| 'Smart Meter Manufacturing'
			| 'Soap and Cleaning Product Manufacturing'
			| 'Social Networking Platforms'
			| 'Social Networking/Social Media'
			| 'Software Development'
			| 'Solar Electric Power Generation'
			| 'Sound Recording'
			| 'Space Research and Technology'
			| 'Specialty Trade Contractors'
			| 'Spectator Sports'
			| 'Sporting Goods'
			| 'Sporting Goods Manufacturing'
			| 'Sports Teams and Clubs'
			| 'Sports and Recreation Instruction'
			| 'Spring and Wire Product Manufacturing'
			| 'Staffing and Recruiting'
			| 'Steam and Air-Conditioning Supply'
			| 'Strategic Management Services'
			| 'Subdivision of Land'
			| 'Sugar and Confectionery Product Manufacturing'
			| 'Surveying and Mapping Services'
			| 'Taxi and Limousine Services'
			| 'Technical and Vocational Training'
			| 'Technology, Information and Internet'
			| 'Technology, Information and Media'
			| 'Telecommunications'
			| 'Telecommunications Carriers'
			| 'Telephone Call Centers'
			| 'Temporary Help Services'
			| 'Textile Manufacturing'
			| 'Theater Companies'
			| 'Think Tanks'
			| 'Tobacco'
			| 'Tobacco Manufacturing'
			| 'Translation and Localization'
			| 'Transportation Equipment Manufacturing'
			| 'Transportation Programs'
			| 'Transportation, Logistics, Supply Chain and Storage'
			| 'Transportation/Trucking/Railroad'
			| 'Travel Arrangements'
			| 'Truck Transportation'
			| 'Trusts and Estates'
			| 'Turned Products and Fastener Manufacturing'
			| 'Urban Transit Services'
			| 'Utilities'
			| 'Utilities Administration'
			| 'Utility System Construction'
			| 'Vehicle Repair and Maintenance'
			| 'Venture Capital and Private Equity Principals'
			| 'Veterinary'
			| 'Veterinary Services'
			| 'Vocational Rehabilitation Services'
			| 'Warehousing'
			| 'Warehousing and Storage'
			| 'Waste Collection'
			| 'Waste Treatment and Disposal'
			| 'Water Supply and Irrigation Systems'
			| 'Water, Waste, Steam, and Air Conditioning Services'
			| 'Wellness and Fitness Services'
			| 'Wholesale'
			| 'Wholesale Alcoholic Beverages'
			| 'Wholesale Apparel and Sewing Supplies'
			| 'Wholesale Appliances, Electrical, and Electronics'
			| 'Wholesale Building Materials'
			| 'Wholesale Chemical and Allied Products'
			| 'Wholesale Computer Equipment'
			| 'Wholesale Drugs and Sundries'
			| 'Wholesale Food and Beverage'
			| 'Wholesale Footwear'
			| 'Wholesale Furniture and Home Furnishings'
			| 'Wholesale Hardware, Plumbing, Heating Equipment'
			| 'Wholesale Import and Export'
			| 'Wholesale Luxury Goods and Jewelry'
			| 'Wholesale Machinery'
			| 'Wholesale Metals and Minerals'
			| 'Wholesale Motor Vehicles and Parts'
			| 'Wholesale Paper Products'
			| 'Wholesale Petroleum and Petroleum Products'
			| 'Wholesale Photography Equipment and Supplies'
			| 'Wholesale Raw Farm Products'
			| 'Wholesale Recyclable Materials'
			| 'Wind Electric Power Generation'
			| 'Wine & Spirits'
			| 'Wine and Spirits'
			| 'Wineries'
			| 'Wireless Services'
			| "Women's Handbag Manufacturing"
			| 'Wood Product Manufacturing'
			| 'Writing and Editing'
			| 'Zoos and Botanical Gardens';
		/** The response will include only companies with revenue equal or higher than the given number. */
		revenue_range_low?: number;
		/** The response will include only companies with revenue lower or equal than the given number. */
		revenue_range_high?: number;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'companies.follow': {
		/** Company's ID or domain. */
		company_id_or_domain: string;
		/** Provide, if you want to use your custom company identifier. */
		custom_company_identifier?: string;
	};
	'companies.get': {
		/** Company's ID or domain. */
		id_or_domain: string;
	};
	'companies.unfollow': {
		/** Company's ID or domain. */
		company_id_or_domain: string;
	};
	'connections.discoverPortfolio': {
		/** Only return `Connections` first seen after given date (ISO 8601). */
		first_seen_at_from?: string;
		/** Only return `Connections` first seen before given date (ISO 8601). */
		first_seen_at_until?: string;
		/** Only return `Connections` last seen after given date (ISO 8601). */
		last_seen_at_from?: string;
		/** Only return `Connections` last seen before given date (ISO 8601). */
		last_seen_at_until?: string;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'connections.discoverPublic': {
		/** Only return `Connections` first seen after given date (ISO 8601). */
		first_seen_at_from?: string;
		/** Only return `Connections` first seen before given date (ISO 8601). */
		first_seen_at_until?: string;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'connections.listForCompany': {
		/** Company's ID or domain. */
		company_id_or_domain: string;
		/** Only return `Connections` first seen after given date (ISO 8601). */
		first_seen_at_from?: string;
		/** Only return `Connections` first seen before given date (ISO 8601). */
		first_seen_at_until?: string;
		/** One or more valid categories. */
		categories?: Array<
			| 'partner'
			| 'vendor'
			| 'integration'
			| 'investor'
			| 'parent'
			| 'rebranding'
			| 'published_in'
			| 'badge'
			| 'other'
		>;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'extendedCompanies.discover': {
		/** The response will include only results in the given country name or state name/abbreviation. */
		location?: string;
		/** One or more valid company sizes. */
		sizes?: Array<
			| '1'
			| '2-10'
			| '11-50'
			| '51-200'
			| '201-500'
			| '501-1000'
			| '1001-5000'
			| '5001-10000'
			| '10001+'
		>;
		/** One or more valid NAICS codes. */
		naics_codes?: Array<string>;
		/** The response will include only companies that work in the given industry. */
		industry?:
			| 'Abrasives and Nonmetallic Minerals Manufacturing'
			| 'Accessible Architecture and Design'
			| 'Accessible Hardware Manufacturing'
			| 'Accommodation Services'
			| 'Accommodation and Food Services'
			| 'Accounting'
			| 'Administration of Justice'
			| 'Administrative and Support Services'
			| 'Advertising Services'
			| 'Agricultural Chemical Manufacturing'
			| 'Agriculture, Construction, Mining Machinery Manufacturing'
			| 'Air, Water, and Waste Program Management'
			| 'Airlines and Aviation'
			| 'Alternative Dispute Resolution'
			| 'Alternative Fuel Vehicle Manufacturing'
			| 'Alternative Medicine'
			| 'Ambulance Services'
			| 'Amusement Parks and Arcades'
			| 'Animal Feed Manufacturing'
			| 'Animation'
			| 'Animation and Post-production'
			| 'Apparel & Fashion'
			| 'Apparel Manufacturing'
			| 'Apparel and Fashion'
			| 'Appliances, Electrical, and Electronics Manufacturing'
			| 'Architectural and Structural Metal Manufacturing'
			| 'Architecture and Planning'
			| 'Armed Forces'
			| 'Artificial Intelligence'
			| 'Artificial Rubber and Synthetic Fiber Manufacturing'
			| 'Artists and Writers'
			| 'Arts & Crafts'
			| 'Arts and Crafts'
			| 'Audio and Video Equipment Manufacturing'
			| 'Automation Machinery Manufacturing'
			| 'Automotive'
			| 'Aviation & Aerospace'
			| 'Aviation and Aerospace Component Manufacturing'
			| 'Baked Goods Manufacturing'
			| 'Banking'
			| 'Bars, Taverns, and Nightclubs'
			| 'Bed-and-Breakfasts, Hostels, Homestays'
			| 'Beverage Manufacturing'
			| 'Biomass Electric Power Generation'
			| 'Biotechnology'
			| 'Biotechnology Research'
			| 'Blockchain Services'
			| 'Blogs'
			| 'Boilers, Tanks, and Shipping Container Manufacturing'
			| 'Book Publishing'
			| 'Book and Periodical Publishing'
			| 'Breweries'
			| 'Broadcast Media Production and Distribution'
			| 'Building Construction'
			| 'Building Equipment Contractors'
			| 'Building Finishing Contractors'
			| 'Building Materials'
			| 'Building Structure and Exterior Contractors'
			| 'Business Consulting and Services'
			| 'Business Content'
			| 'Business Intelligence Platforms'
			| 'Business Supplies & Equipment'
			| 'Business Supplies and Equipment'
			| 'Cable and Satellite Programming'
			| 'Capital Markets'
			| 'Caterers'
			| 'Chemical Manufacturing'
			| 'Chemical Raw Materials Manufacturing'
			| 'Child Day Care Services'
			| 'Chiropractors'
			| 'Circuses and Magic Shows'
			| 'Civic and Social Organizations'
			| 'Civil Engineering'
			| 'Claims Adjusting, Actuarial Services'
			| 'Clay and Refractory Products Manufacturing'
			| 'Climate Data and Analytics'
			| 'Climate Technology Product Manufacturing'
			| 'Coal Mining'
			| 'Collection Agencies'
			| 'Commercial Real Estate'
			| 'Commercial and Industrial Equipment Rental'
			| 'Commercial and Industrial Machinery Maintenance'
			| 'Commercial and Service Industry Machinery Manufacturing'
			| 'Communications Equipment Manufacturing'
			| 'Community Development and Urban Planning'
			| 'Community Services'
			| 'Computer Games'
			| 'Computer Hardware'
			| 'Computer Hardware Manufacturing'
			| 'Computer Networking'
			| 'Computer Networking Products'
			| 'Computer and Network Security'
			| 'Computers and Electronics Manufacturing'
			| 'Conservation Programs'
			| 'Construction'
			| 'Construction Hardware Manufacturing'
			| 'Consumer Electronics'
			| 'Consumer Goods'
			| 'Consumer Goods Rental'
			| 'Consumer Services'
			| 'Correctional Institutions'
			| 'Cosmetics'
			| 'Cosmetology and Barber Schools'
			| 'Courts of Law'
			| 'Credit Intermediation'
			| 'Cutlery and Handtool Manufacturing'
			| 'Dairy'
			| 'Dairy Product Manufacturing'
			| 'Dance Companies'
			| 'Data Infrastructure and Analytics'
			| 'Data Security Software Products'
			| 'Death Care Services'
			| 'Defense & Space'
			| 'Defense and Space Manufacturing'
			| 'Dentists'
			| 'Design'
			| 'Design Services'
			| 'Desktop Computing Software Products'
			| 'Digital Accessibility Services'
			| 'Distilleries'
			| 'E-Learning'
			| 'E-Learning Providers'
			| 'E-learning'
			| 'Economic Programs'
			| 'Education'
			| 'Education Administration Programs'
			| 'Education Management'
			| 'Electric Lighting Equipment Manufacturing'
			| 'Electric Power Generation'
			| 'Electric Power Transmission, Control, and Distribution'
			| 'Electrical Equipment Manufacturing'
			| 'Electronic and Precision Equipment Maintenance'
			| 'Embedded Software Products'
			| 'Emergency and Relief Services'
			| 'Energy Technology'
			| 'Engineering Services'
			| 'Engines and Power Transmission Equipment Manufacturing'
			| 'Entertainment'
			| 'Entertainment Providers'
			| 'Environmental Quality Programs'
			| 'Environmental Services'
			| 'Equipment Rental Services'
			| 'Events Services'
			| 'Executive Offices'
			| 'Executive Search Services'
			| 'Fabricated Metal Products'
			| 'Facilities Services'
			| 'Family Planning Centers'
			| 'Farming'
			| 'Farming, Ranching, Forestry'
			| 'Fashion Accessories Manufacturing'
			| 'Financial Services'
			| 'Fine Art'
			| 'Fine Arts Schools'
			| 'Fire Protection'
			| 'Fisheries'
			| 'Flight Training'
			| 'Food & Beverages'
			| 'Food Production'
			| 'Food and Beverage Manufacturing'
			| 'Food and Beverage Retail'
			| 'Food and Beverage Services'
			| 'Footwear Manufacturing'
			| 'Footwear and Leather Goods Repair'
			| 'Forestry and Logging'
			| 'Fossil Fuel Electric Power Generation'
			| 'Freight and Package Transportation'
			| 'Fruit and Vegetable Preserves Manufacturing'
			| 'Fuel Cell Manufacturing'
			| 'Fundraising'
			| 'Funds and Trusts'
			| 'Funeral Services'
			| 'Furniture'
			| 'Furniture and Home Furnishings Manufacturing'
			| 'Gambling Facilities and Casinos'
			| 'Geothermal Electric Power Generation'
			| 'Glass Product Manufacturing'
			| 'Glass, Ceramics and Concrete Manufacturing'
			| 'Golf Courses and Country Clubs'
			| 'Government Administration'
			| 'Government Relations'
			| 'Government Relations Services'
			| 'Graphic Design'
			| 'Ground Passenger Transportation'
			| 'HVAC and Refrigeration Equipment Manufacturing'
			| 'Health and Human Services'
			| 'Health, Wellness & Fitness'
			| 'Health, Wellness and Fitness'
			| 'Higher Education'
			| 'Highway, Street, and Bridge Construction'
			| 'Historical Sites'
			| 'Holding Companies'
			| 'Home Health Care Services'
			| 'Horticulture'
			| 'Hospitality'
			| 'Hospitals'
			| 'Hospitals and Health Care'
			| 'Hotels and Motels'
			| 'Household Appliance Manufacturing'
			| 'Household Services'
			| 'Household and Institutional Furniture Manufacturing'
			| 'Housing Programs'
			| 'Housing and Community Development'
			| 'Human Resources'
			| 'Human Resources Services'
			| 'Hydroelectric Power Generation'
			| 'IT Services and IT Consulting'
			| 'IT System Custom Software Development'
			| 'IT System Data Services'
			| 'IT System Design Services'
			| 'IT System Installation and Disposal'
			| 'IT System Operations and Maintenance'
			| 'IT System Testing and Evaluation'
			| 'IT System Training and Support'
			| 'Import & Export'
			| 'Import and Export'
			| 'Individual and Family Services'
			| 'Industrial Automation'
			| 'Industrial Machinery Manufacturing'
			| 'Industry Associations'
			| 'Information Services'
			| 'Information Technology & Services'
			| 'Information Technology and Services'
			| 'Insurance'
			| 'Insurance Agencies and Brokerages'
			| 'Insurance Carriers'
			| 'Insurance and Employee Benefit Funds'
			| 'Interior Design'
			| 'International Affairs'
			| 'International Trade and Development'
			| 'Internet Marketplace Platforms'
			| 'Internet News'
			| 'Internet Publishing'
			| 'Interurban and Rural Bus Services'
			| 'Investment Advice'
			| 'Investment Banking'
			| 'Investment Management'
			| 'Janitorial Services'
			| 'Landscaping Services'
			| 'Language Schools'
			| 'Laundry and Drycleaning Services'
			| 'Law Enforcement'
			| 'Law Practice'
			| 'Leasing Non-residential Real Estate'
			| 'Leasing Residential Real Estate'
			| 'Leather Product Manufacturing'
			| 'Legal Services'
			| 'Legislative Offices'
			| 'Leisure, Travel & Tourism'
			| 'Libraries'
			| 'Lime and Gypsum Products Manufacturing'
			| 'Loan Brokers'
			| 'Luxury Goods & Jewelry'
			| 'Luxury Goods and Jewelry'
			| 'Machinery Manufacturing'
			| 'Magnetic and Optical Media Manufacturing'
			| 'Manufacturing'
			| 'Maritime'
			| 'Maritime Transportation'
			| 'Market Research'
			| 'Marketing Services'
			| 'Mattress and Blinds Manufacturing'
			| 'Measuring and Control Instrument Manufacturing'
			| 'Meat Products Manufacturing'
			| 'Mechanical Or Industrial Engineering'
			| 'Mechanical or Industrial Engineering'
			| 'Media & Telecommunications'
			| 'Media Production'
			| 'Media and Telecommunications'
			| 'Medical Device'
			| 'Medical Devices'
			| 'Medical Equipment Manufacturing'
			| 'Medical Practices'
			| 'Medical and Diagnostic Laboratories'
			| 'Mental Health Care'
			| 'Metal Ore Mining'
			| 'Metal Treatments'
			| 'Metal Valve, Ball, and Roller Manufacturing'
			| 'Metalworking Machinery Manufacturing'
			| 'Military and International Affairs'
			| 'Mining'
			| 'Mobile Computing Software Products'
			| 'Mobile Food Services'
			| 'Mobile Gaming Apps'
			| 'Motor Vehicle Manufacturing'
			| 'Motor Vehicle Parts Manufacturing'
			| 'Movies and Sound Recording'
			| 'Movies, Videos and Sound'
			| 'Movies, Videos, and Sound'
			| 'Museums'
			| 'Museums, Historical Sites, and Zoos'
			| 'Music'
			| 'Musicians'
			| 'Nanotechnology Research'
			| 'Natural Gas Distribution'
			| 'Natural Gas Extraction'
			| 'Newspaper Publishing'
			| 'Non-profit Organization Management'
			| 'Non-profit Organizations'
			| 'Nonmetallic Mineral Mining'
			| 'Nonresidential Building Construction'
			| 'Nuclear Electric Power Generation'
			| 'Nursing Homes and Residential Care Facilities'
			| 'Office Administration'
			| 'Office Furniture and Fixtures Manufacturing'
			| 'Oil Extraction'
			| 'Oil and Coal Product Manufacturing'
			| 'Oil and Gas'
			| 'Oil, Gas, and Mining'
			| 'Online Audio and Video Media'
			| 'Online Media'
			| 'Online and Mail Order Retail'
			| 'Operations Consulting'
			| 'Optometrists'
			| 'Outpatient Care Centers'
			| 'Outsourcing and Offshoring Consulting'
			| 'Outsourcing/Offshoring'
			| 'Packaging & Containers'
			| 'Packaging and Containers'
			| 'Packaging and Containers Manufacturing'
			| 'Paint, Coating, and Adhesive Manufacturing'
			| 'Paper & Forest Products'
			| 'Paper and Forest Product Manufacturing'
			| 'Paper and Forest Products'
			| 'Parts Distribution'
			| 'Pension Funds'
			| 'Performing Arts'
			| 'Performing Arts and Spectator Sports'
			| 'Periodical Publishing'
			| 'Personal Care Product Manufacturing'
			| 'Personal Care Services'
			| 'Personal and Laundry Services'
			| 'Pet Services'
			| 'Pharmaceutical Manufacturing'
			| 'Philanthropic Fundraising Services'
			| 'Philanthropy'
			| 'Photography'
			| 'Physical, Occupational and Speech Therapists'
			| 'Physicians'
			| 'Pipeline Transportation'
			| 'Plastics Manufacturing'
			| 'Plastics and Rubber Product Manufacturing'
			| 'Political Organizations'
			| 'Postal Services'
			| 'Primary Metal Manufacturing'
			| 'Primary and Secondary Education'
			| 'Printing Services'
			| 'Professional Organizations'
			| 'Professional Services'
			| 'Professional Training and Coaching'
			| 'Program Development'
			| 'Public Assistance Programs'
			| 'Public Health'
			| 'Public Policy'
			| 'Public Policy Offices'
			| 'Public Relations and Communications Services'
			| 'Public Safety'
			| 'Public Works'
			| 'Racetracks'
			| 'Radio and Television Broadcasting'
			| 'Rail Transportation'
			| 'Railroad Equipment Manufacturing'
			| 'Ranching'
			| 'Ranching and Fisheries'
			| 'Real Estate'
			| 'Real Estate Agents and Brokers'
			| 'Real Estate and Equipment Rental Services'
			| 'Recreational Facilities'
			| 'Regenerative Design'
			| 'Religious Institutions'
			| 'Renewable Energy Equipment Manufacturing'
			| 'Renewable Energy Power Generation'
			| 'Renewable Energy Semiconductor Manufacturing'
			| 'Renewables & Environment'
			| 'Repair and Maintenance'
			| 'Research'
			| 'Research Services'
			| 'Residential Building Construction'
			| 'Restaurants'
			| 'Retail'
			| 'Retail Apparel and Fashion'
			| 'Retail Appliances, Electrical, and Electronic Equipment'
			| 'Retail Art Dealers'
			| 'Retail Art Supplies'
			| 'Retail Books and Printed News'
			| 'Retail Building Materials and Garden Equipment'
			| 'Retail Florists'
			| 'Retail Furniture and Home Furnishings'
			| 'Retail Gasoline'
			| 'Retail Groceries'
			| 'Retail Health and Personal Care Products'
			| 'Retail Luxury Goods and Jewelry'
			| 'Retail Motor Vehicles'
			| 'Retail Musical Instruments'
			| 'Retail Office Equipment'
			| 'Retail Office Supplies and Gifts'
			| 'Retail Pharmacies'
			| 'Retail Recyclable Materials & Used Merchandise'
			| 'Reupholstery and Furniture Repair'
			| 'Robot Manufacturing'
			| 'Robotics Engineering'
			| 'Rubber Products Manufacturing'
			| 'Satellite Telecommunications'
			| 'Savings Institutions'
			| 'School and Employee Bus Services'
			| 'Seafood Product Manufacturing'
			| 'Secretarial Schools'
			| 'Securities and Commodity Exchanges'
			| 'Security Guards and Patrol Services'
			| 'Security Systems Services'
			| 'Security and Investigations'
			| 'Semiconductor Manufacturing'
			| 'Semiconductors'
			| 'Services for Renewable Energy'
			| 'Services for the Elderly and Disabled'
			| 'Sheet Music Publishing'
			| 'Shipbuilding'
			| 'Shuttles and Special Needs Transportation Services'
			| 'Sightseeing Transportation'
			| 'Skiing Facilities'
			| 'Smart Meter Manufacturing'
			| 'Soap and Cleaning Product Manufacturing'
			| 'Social Networking Platforms'
			| 'Social Networking/Social Media'
			| 'Software Development'
			| 'Solar Electric Power Generation'
			| 'Sound Recording'
			| 'Space Research and Technology'
			| 'Specialty Trade Contractors'
			| 'Spectator Sports'
			| 'Sporting Goods'
			| 'Sporting Goods Manufacturing'
			| 'Sports Teams and Clubs'
			| 'Sports and Recreation Instruction'
			| 'Spring and Wire Product Manufacturing'
			| 'Staffing and Recruiting'
			| 'Steam and Air-Conditioning Supply'
			| 'Strategic Management Services'
			| 'Subdivision of Land'
			| 'Sugar and Confectionery Product Manufacturing'
			| 'Surveying and Mapping Services'
			| 'Taxi and Limousine Services'
			| 'Technical and Vocational Training'
			| 'Technology, Information and Internet'
			| 'Technology, Information and Media'
			| 'Telecommunications'
			| 'Telecommunications Carriers'
			| 'Telephone Call Centers'
			| 'Temporary Help Services'
			| 'Textile Manufacturing'
			| 'Theater Companies'
			| 'Think Tanks'
			| 'Tobacco'
			| 'Tobacco Manufacturing'
			| 'Translation and Localization'
			| 'Transportation Equipment Manufacturing'
			| 'Transportation Programs'
			| 'Transportation, Logistics, Supply Chain and Storage'
			| 'Transportation/Trucking/Railroad'
			| 'Travel Arrangements'
			| 'Truck Transportation'
			| 'Trusts and Estates'
			| 'Turned Products and Fastener Manufacturing'
			| 'Urban Transit Services'
			| 'Utilities'
			| 'Utilities Administration'
			| 'Utility System Construction'
			| 'Vehicle Repair and Maintenance'
			| 'Venture Capital and Private Equity Principals'
			| 'Veterinary'
			| 'Veterinary Services'
			| 'Vocational Rehabilitation Services'
			| 'Warehousing'
			| 'Warehousing and Storage'
			| 'Waste Collection'
			| 'Waste Treatment and Disposal'
			| 'Water Supply and Irrigation Systems'
			| 'Water, Waste, Steam, and Air Conditioning Services'
			| 'Wellness and Fitness Services'
			| 'Wholesale'
			| 'Wholesale Alcoholic Beverages'
			| 'Wholesale Apparel and Sewing Supplies'
			| 'Wholesale Appliances, Electrical, and Electronics'
			| 'Wholesale Building Materials'
			| 'Wholesale Chemical and Allied Products'
			| 'Wholesale Computer Equipment'
			| 'Wholesale Drugs and Sundries'
			| 'Wholesale Food and Beverage'
			| 'Wholesale Footwear'
			| 'Wholesale Furniture and Home Furnishings'
			| 'Wholesale Hardware, Plumbing, Heating Equipment'
			| 'Wholesale Import and Export'
			| 'Wholesale Luxury Goods and Jewelry'
			| 'Wholesale Machinery'
			| 'Wholesale Metals and Minerals'
			| 'Wholesale Motor Vehicles and Parts'
			| 'Wholesale Paper Products'
			| 'Wholesale Petroleum and Petroleum Products'
			| 'Wholesale Photography Equipment and Supplies'
			| 'Wholesale Raw Farm Products'
			| 'Wholesale Recyclable Materials'
			| 'Wind Electric Power Generation'
			| 'Wine & Spirits'
			| 'Wine and Spirits'
			| 'Wineries'
			| 'Wireless Services'
			| "Women's Handbag Manufacturing"
			| 'Wood Product Manufacturing'
			| 'Writing and Editing'
			| 'Zoos and Botanical Gardens';
		/** The response will include only companies with revenue equal or higher than the given number. */
		revenue_range_low?: number;
		/** The response will include only companies with revenue lower or equal than the given number. */
		revenue_range_high?: number;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'extendedCompanies.get': {
		/** ExtendedCompany's ID or domain. */
		id_or_domain: string;
	};
	'extendedTechnologyDetections.get': {
		/** ExtendedTechnologyDetection's ID. */
		id: string;
	};
	'financingEvents.discover': {
		/** One or more valid normalized financing types. */
		financing_types_normalized?: Array<
			| 'pre_angel'
			| 'angel_plus'
			| 'angel_plus_plus'
			| 'angel'
			| 'angel_1'
			| 'angel_2'
			| 'angel_3'
			| 'pre_seed'
			| 'seed_plus'
			| 'seed_plus_plus'
			| 'seed'
			| 'seed_1'
			| 'seed_2'
			| 'seed_3'
			| 'pre_series_a'
			| 'series_a_plus'
			| 'series_a_plus_plus'
			| 'series_a'
			| 'series_a1'
			| 'series_a2'
			| 'series_a3'
			| 'pre_series_b'
			| 'series_b_plus'
			| 'series_b_plus_plus'
			| 'series_b'
			| 'series_b1'
			| 'series_b2'
			| 'series_b3'
			| 'pre_series_c'
			| 'series_c_plus'
			| 'series_c_plus_plus'
			| 'series_c'
			| 'series_c1'
			| 'series_c2'
			| 'series_c3'
			| 'pre_series_d'
			| 'series_d_plus'
			| 'series_d_plus_plus'
			| 'series_d'
			| 'series_d1'
			| 'series_d2'
			| 'series_d3'
			| 'pre_series_e'
			| 'series_e_plus'
			| 'series_e_plus_plus'
			| 'series_e'
			| 'series_e1'
			| 'series_e2'
			| 'series_e3'
			| 'pre_series_f'
			| 'series_f_plus'
			| 'series_f_plus_plus'
			| 'series_f'
			| 'series_f1'
			| 'series_f2'
			| 'series_f3'
			| 'pre_series_g'
			| 'series_g_plus'
			| 'series_g_plus_plus'
			| 'series_g'
			| 'series_g1'
			| 'series_g2'
			| 'series_g3'
			| 'pre_series_h'
			| 'series_h_plus'
			| 'series_h_plus_plus'
			| 'series_h'
			| 'series_h1'
			| 'series_h2'
			| 'series_h3'
			| 'pre_series_i'
			| 'series_i_plus'
			| 'series_i_plus_plus'
			| 'series_i'
			| 'series_i1'
			| 'series_i2'
			| 'series_i3'
			| 'pre_series_j'
			| 'series_j_plus'
			| 'series_j_plus_plus'
			| 'series_j'
			| 'series_j1'
			| 'series_j2'
			| 'series_j3'
			| 'pre_angel_bridge'
			| 'angel_plus_bridge'
			| 'angel_plus_plus_bridge'
			| 'angel_bridge'
			| 'angel_1_bridge'
			| 'angel_2_bridge'
			| 'angel_3_bridge'
			| 'pre_seed_bridge'
			| 'seed_plus_bridge'
			| 'seed_plus_plus_bridge'
			| 'seed_bridge'
			| 'seed_1_bridge'
			| 'seed_2_bridge'
			| 'seed_3_bridge'
			| 'pre_series_a_bridge'
			| 'series_a_plus_bridge'
			| 'series_a_plus_plus_bridge'
			| 'series_a_bridge'
			| 'series_a1_bridge'
			| 'series_a2_bridge'
			| 'series_a3_bridge'
			| 'pre_series_b_bridge'
			| 'series_b_plus_bridge'
			| 'series_b_plus_plus_bridge'
			| 'series_b_bridge'
			| 'series_b1_bridge'
			| 'series_b2_bridge'
			| 'series_b3_bridge'
			| 'pre_series_c_bridge'
			| 'series_c_plus_bridge'
			| 'series_c_plus_plus_bridge'
			| 'series_c_bridge'
			| 'series_c1_bridge'
			| 'series_c2_bridge'
			| 'series_c3_bridge'
			| 'pre_series_d_bridge'
			| 'series_d_plus_bridge'
			| 'series_d_plus_plus_bridge'
			| 'series_d_bridge'
			| 'series_d1_bridge'
			| 'series_d2_bridge'
			| 'series_d3_bridge'
			| 'pre_series_e_bridge'
			| 'series_e_plus_bridge'
			| 'series_e_plus_plus_bridge'
			| 'series_e_bridge'
			| 'series_e1_bridge'
			| 'series_e2_bridge'
			| 'series_e3_bridge'
		>;
		/** The response will include only results in the given country name or state name/abbreviation. */
		company_location?: string;
		/** One or more valid company sizes. */
		company_sizes?: Array<
			| '1'
			| '2-10'
			| '11-50'
			| '51-200'
			| '201-500'
			| '501-1000'
			| '1001-5000'
			| '5001-10000'
			| '10001+'
		>;
		/** One or more valid NAICS codes. */
		company_naics_codes?: Array<string>;
		/** One or more valid company IDs. At most 200 per request. Cannot be combined with `company_domains`. */
		company_ids?: Array<string>;
		/** One or more valid company domains. At most 200 per request. Cannot be combined with `company_ids`. */
		company_domains?: Array<string>;
		/** Only return `FinancingEvents` first seen after given date (ISO 8601). */
		first_seen_at_from?: string;
		/** Only return `FinancingEvents` first seen before given date (ISO 8601). */
		first_seen_at_until?: string;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'financingEvents.listForCompany': {
		/** Company's ID or domain. */
		company_id_or_domain: string;
		/** Only return `FinancingEvents` first seen after given date (ISO 8601). */
		first_seen_at_from?: string;
		/** Only return `FinancingEvents` first seen before given date (ISO 8601). */
		first_seen_at_until?: string;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'followings.list': {
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'githubRepositories.discover': {
		/** Only return `GithubRepositories` first seen after given date (ISO 8601). */
		first_seen_at_from?: string;
		/** Only return `GithubRepositories` first seen before given date (ISO 8601). */
		first_seen_at_until?: string;
		/** One or more valid company IDs. At most 200 per request. Cannot be combined with `company_domains`. */
		company_ids?: Array<string>;
		/** One or more valid company domains. At most 200 per request. Cannot be combined with `company_ids`. */
		company_domains?: Array<string>;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'githubRepositories.listForCompany': {
		/** Company's ID or domain. */
		company_id_or_domain: string;
		/** Only return `GithubRepositories` first seen after given date (ISO 8601). */
		first_seen_at_from?: string;
		/** Only return `GithubRepositories` first seen before given date (ISO 8601). */
		first_seen_at_until?: string;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'jobOpenings.discover': {
		/** One or more valid O*NET codes. See list of <a target="_blank" rel="noopener" href="https://www.onetonline.org/find/all">O\*NET codes</a>. */
		onet_codes?: Array<string>;
		/** The response will include only results in the given country name or state name/abbreviation. */
		location?: string;
		/** Set to true if you'd like to receive JobOpenings that are not closed, have last_seen_at more recent than 5 days and were found in the last year. */
		active_only?: boolean;
		/** Only return `JobOpenings` found after given date (ISO 8601). */
		found_at_from?: string;
		/** The response will include only job openings with given seniority. */
		seniority?:
			| 'not_set'
			| 'founder'
			| 'c_level'
			| 'partner'
			| 'president'
			| 'vice_president'
			| 'head'
			| 'director'
			| 'manager'
			| 'mid_senior'
			| 'junior';
		/** The response will include only job openings whose titles contain all of the given words. */
		title?: string;
		/** The response will include only results in the given country name or state name/abbreviation. */
		company_location?: string;
		/** One or more valid company sizes. */
		company_sizes?: Array<
			| '1'
			| '2-10'
			| '11-50'
			| '51-200'
			| '201-500'
			| '501-1000'
			| '1001-5000'
			| '5001-10000'
			| '10001+'
		>;
		/** One or more valid NAICS codes. */
		company_naics_codes?: Array<string>;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'jobOpenings.get': {
		/** JobOpening's ID. */
		id: string;
	};
	'jobOpenings.listForCompany': {
		/** Company's ID or domain. */
		company_id_or_domain: string;
		/** Set to true if you'd like to receive JobOpenings that are not closed, have last_seen_at more recent than 5 days and were found in the last year. */
		active_only?: boolean;
		/** Similar to `active_only`, but without considering `last_seen_at` timestamp. */
		not_closed?: boolean;
		/** The response will include only results in the given country name or state name/abbreviation. */
		location?: string;
		/** Only return `JobOpenings` first seen after given date (ISO 8601). */
		first_seen_at_from?: string;
		/** Only return `JobOpenings` first seen before given date (ISO 8601). */
		first_seen_at_until?: string;
		/** Only return `JobOpenings` last seen after given date (ISO 8601). */
		last_seen_at_from?: string;
		/** Only return `JobOpenings` last seen before given date (ISO 8601). */
		last_seen_at_until?: string;
		/** Only return JobOpenings that have description. */
		with_description_only?: boolean;
		/** Only return JobOpenings that have location. */
		with_location_only?: boolean;
		/** One or more valid categories. */
		categories?: Array<
			| 'administration'
			| 'consulting'
			| 'data_analysis'
			| 'design'
			| 'directors'
			| 'education'
			| 'engineering'
			| 'finance'
			| 'healthcare_services'
			| 'human_resources'
			| 'information_technology'
			| 'internship'
			| 'legal'
			| 'management'
			| 'marketing'
			| 'military_and_protective_services'
			| 'operations'
			| 'purchasing'
			| 'product_management'
			| 'quality_assurance'
			| 'real_estate'
			| 'research'
			| 'sales'
			| 'software_development'
			| 'support'
			| 'manual_work'
			| 'food'
		>;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'newsEvents.discover': {
		/** One or more valid categories. */
		categories?: Array<
			| 'acquires'
			| 'merges_with'
			| 'sells_assets_to'
			| 'loses_client'
			| 'signs_new_client'
			| 'declares_bankruptcy'
			| 'files_suit_against'
			| 'has_issues_with'
			| 'closes_offices_in'
			| 'decreases_headcount_by'
			| 'attends_event'
			| 'expands_facilities'
			| 'expands_offices_in'
			| 'expands_offices_to'
			| 'increases_headcount_by'
			| 'opens_new_location'
			| 'goes_public'
			| 'has_earnings'
			| 'has_earnings_decreased_by'
			| 'has_earnings_increased_by'
			| 'has_loss'
			| 'has_revenue'
			| 'has_revenue_decreased_by'
			| 'has_revenue_increased_by'
			| 'has_valuation'
			| 'has_valuation_decreased_by'
			| 'has_valuation_increased_by'
			| 'invests_into'
			| 'invests_into_assets'
			| 'receives_financing'
			| 'hires'
			| 'leaves'
			| 'promotes'
			| 'retires_from'
			| 'adopts_technology'
			| 'integrates_with'
			| 'is_developing'
			| 'launches'
			| 'licenses_technology'
			| 'ends_partnership_with'
			| 'partners_with'
			| 'receives_award'
			| 'recognized_as'
			| 'identified_as_competitor_of'
			| 'spins_off_company'
			| 'spins_off_division'
		>;
		/** The response will include only results in the given country name or state name/abbreviation. */
		company_location?: string;
		/** One or more valid company sizes. */
		company_sizes?: Array<
			| '1'
			| '2-10'
			| '11-50'
			| '51-200'
			| '201-500'
			| '501-1000'
			| '1001-5000'
			| '5001-10000'
			| '10001+'
		>;
		/** One or more valid NAICS codes. */
		company_naics_codes?: Array<string>;
		/** One or more valid company IDs. At most 200 per request. Cannot be combined with `company_domains`. */
		company_ids?: Array<string>;
		/** One or more valid company domains. At most 200 per request. Cannot be combined with `company_ids`. */
		company_domains?: Array<string>;
		/** Only return `NewsEvents` found after given date (ISO 8601). */
		found_at_from?: string;
		/** Only return `NewsEvents` found before given date (ISO 8601). */
		found_at_until?: string;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'newsEvents.get': {
		/** NewsEvent's ID. */
		id: string;
	};
	'newsEvents.listForCompany': {
		/** Company's ID or domain. */
		company_id_or_domain: string;
		/** The response will include only results in the given country name or state name/abbreviation. */
		location?: string;
		/** Only return `NewsEvents` found after given date (ISO 8601). */
		found_at_from?: string;
		/** Only return `NewsEvents` found before given date (ISO 8601). */
		found_at_until?: string;
		/** One or more valid categories. */
		categories?: Array<
			| 'acquires'
			| 'merges_with'
			| 'sells_assets_to'
			| 'loses_client'
			| 'signs_new_client'
			| 'declares_bankruptcy'
			| 'files_suit_against'
			| 'has_issues_with'
			| 'closes_offices_in'
			| 'decreases_headcount_by'
			| 'attends_event'
			| 'expands_facilities'
			| 'expands_offices_in'
			| 'expands_offices_to'
			| 'increases_headcount_by'
			| 'opens_new_location'
			| 'goes_public'
			| 'has_earnings'
			| 'has_earnings_decreased_by'
			| 'has_earnings_increased_by'
			| 'has_loss'
			| 'has_revenue'
			| 'has_revenue_decreased_by'
			| 'has_revenue_increased_by'
			| 'has_valuation'
			| 'has_valuation_decreased_by'
			| 'has_valuation_increased_by'
			| 'invests_into'
			| 'invests_into_assets'
			| 'receives_financing'
			| 'hires'
			| 'leaves'
			| 'promotes'
			| 'retires_from'
			| 'adopts_technology'
			| 'integrates_with'
			| 'is_developing'
			| 'launches'
			| 'licenses_technology'
			| 'ends_partnership_with'
			| 'partners_with'
			| 'receives_award'
			| 'recognized_as'
			| 'identified_as_competitor_of'
			| 'spins_off_company'
			| 'spins_off_division'
		>;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'products.discover': {
		/** One or more valid categories. */
		categories?: Array<'product' | 'service' | 'solution' | 'unclassified'>;
		/** One or more valid subcategories. */
		subcategories?: Array<
			'industry' | 'use_case' | 'pricing_tier' | 'unclassified'
		>;
		/** One or more valid company IDs. At most 200 per request. Cannot be combined with `company_domains`. */
		company_ids?: Array<string>;
		/** One or more valid company domains. At most 200 per request. Cannot be combined with `company_ids`. */
		company_domains?: Array<string>;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'products.get': {
		/** Product's ID. */
		id: string;
	};
	'products.listForCompany': {
		/** Company's ID or domain. */
		company_id_or_domain: string;
		/** Only return `Products` first seen after given date (ISO 8601). */
		first_seen_at_from?: string;
		/** Only return `Products` first seen before given date (ISO 8601). */
		first_seen_at_until?: string;
		/** One or more valid categories. */
		categories?: Array<'product' | 'service' | 'solution' | 'unclassified'>;
		/** One or more valid subcategories. */
		subcategories?: Array<
			'industry' | 'use_case' | 'pricing_tier' | 'unclassified'
		>;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'secFilings.get': {
		/** SECFiling's ID. */
		id: string;
	};
	'secFilings.listForCompany': {
		/** Company's ID or domain. */
		company_id_or_domain: string;
		/** One or more valid form types. */
		form_types?: Array<
			'6-K' | '8-K' | '10-K' | '10-Q' | '20-F' | '40-F' | '25'
		>;
		/** Only return `SECFilings` filed after given date (ISO 8601). */
		filed_at_from?: string;
		/** Only return `SECFilings` filed before given date (ISO 8601). */
		filed_at_until?: string;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'similarCompanies.listForCompany': {
		/** Company's ID or domain. */
		company_id_or_domain: string;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'startupPlatformPosts.discover': {
		/** Only return `StartupPlatformPosts` published after given date (ISO 8601). */
		published_at_from?: string;
		/** Only return `StartupPlatformPosts` published before given date (ISO 8601). */
		published_at_until?: string;
		/** One or more valid post types. */
		post_types?: Array<'show_hn' | 'job_hn'>;
		/** One or more valid company IDs. At most 200 per request. Cannot be combined with `company_domains`. */
		company_ids?: Array<string>;
		/** One or more valid company domains. At most 200 per request. Cannot be combined with `company_ids`. */
		company_domains?: Array<string>;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'subpages.listForCompany': {
		/** Company's ID or domain. */
		company_id_or_domain: string;
		/** Only return `Subpages` first seen after given date (ISO 8601). */
		first_seen_at_from?: string;
		/** Only return `Subpages` first seen before given date (ISO 8601). */
		first_seen_at_until?: string;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'technologies.discoverCompanies': {
		/** Technology's ID or fuzzy name. */
		technology_id_or_fuzzy_name: string;
		/** Only return `TechnologyDetections` first seen after given date (ISO 8601). */
		first_seen_at_from?: string;
		/** Only return `TechnologyDetections` first seen before given date (ISO 8601). */
		first_seen_at_until?: string;
		/** Only return `TechnologyDetections` last seen after given date (ISO 8601). */
		last_seen_at_from?: string;
		/** Only return `TechnologyDetections` last seen before given date (ISO 8601). */
		last_seen_at_until?: string;
		/** The response will include only results in the given country name or state name/abbreviation. */
		company_location?: string;
		/** One or more valid company sizes. */
		company_sizes?: Array<
			| '1'
			| '2-10'
			| '11-50'
			| '51-200'
			| '201-500'
			| '501-1000'
			| '1001-5000'
			| '5001-10000'
			| '10001+'
		>;
		/** One or more valid NAICS codes. */
		company_naics_codes?: Array<string>;
		/** One or more valid company IDs. At most 200 per request. Cannot be combined with `company_domains`. */
		company_ids?: Array<string>;
		/** One or more valid company domains. At most 200 per request. Cannot be combined with `company_ids`. */
		company_domains?: Array<string>;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'technologies.get': {
		/** Technology's ID or fuzzy name. */
		id_or_fuzzy_name: string;
	};
	'technologies.list': {
		/** Filter results based on Technology's fuzzy name. */
		fuzzy_name?: string;
		/** Order of `TechnologiesDatasets`. */
		order_by?: 'created_at_asc' | 'created_at_desc' | 'fuzzy_score_desc';
		/** Return only the technologies whose direct parent is the technology with this ID. */
		parent_technology_id?: string;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
	'technologyDetections.listForCompany': {
		/** Company's ID or domain. */
		company_id_or_domain: string;
		/** Only return `TechnologyDetections` first seen after given date (ISO 8601). */
		first_seen_at_from?: string;
		/** Only return `TechnologyDetections` first seen before given date (ISO 8601). */
		first_seen_at_until?: string;
		/** Only return `TechnologyDetections` last seen after given date (ISO 8601). */
		last_seen_at_from?: string;
		/** Only return `TechnologyDetections` last seen before given date (ISO 8601). */
		last_seen_at_until?: string;
		/** Page number of shown items. <br> **NOTE**: If the parameter is not provided, the meta property `count` will be omitted from response for performance reasons. */
		page?: number;
		/** Limit the number of shown items per page. */
		limit?: number;
	};
};

export type PredictleadsOperationOutputs = {
	'account.getUsage': PredictleadsApiAccess;
	'account.listUsageLogs': PredictleadsApiAccessLogs;
	'companies.discover': PredictleadsCompaniesDataset;
	'companies.follow': PredictleadsResponsesFollowSuccessful;
	'companies.get': PredictleadsCompaniesDataset;
	'companies.unfollow': PredictleadsResponsesUnfollowSuccessful;
	'connections.discoverPortfolio': PredictleadsConnectionsDataset;
	'connections.discoverPublic': PredictleadsConnectionsDataset;
	'connections.listForCompany': PredictleadsConnectionsDataset;
	'extendedCompanies.discover': PredictleadsExtendedCompaniesDataset;
	'extendedCompanies.get': PredictleadsExtendedCompaniesDataset;
	'extendedTechnologyDetections.get': PredictleadsExtendedTechnologyDetectionsDataset;
	'financingEvents.discover': PredictleadsFinancingEventsDataset;
	'financingEvents.listForCompany': PredictleadsFinancingEventsDataset;
	'followings.list': PredictleadsResponsesFollowings;
	'githubRepositories.discover': PredictleadsGithubRepositoriesDataset;
	'githubRepositories.listForCompany': PredictleadsGithubRepositoriesDataset;
	'jobOpenings.discover': PredictleadsJobOpeningsDataset;
	'jobOpenings.get': PredictleadsJobOpeningsDataset;
	'jobOpenings.listForCompany': PredictleadsJobOpeningsDataset;
	'newsEvents.discover': PredictleadsNewsEventsDataset;
	'newsEvents.get': PredictleadsNewsEventsDataset;
	'newsEvents.listForCompany': PredictleadsNewsEventsDataset;
	'products.discover': PredictleadsProductsDataset;
	'products.get': PredictleadsProductsDataset;
	'products.listForCompany': PredictleadsProductsDataset;
	'secFilings.get': PredictleadsSECFilingsDataset;
	'secFilings.listForCompany': PredictleadsSECFilingsDataset;
	'similarCompanies.listForCompany': PredictleadsSimilarCompaniesDataset;
	'startupPlatformPosts.discover': PredictleadsStartupPlatformPostsDataset;
	'subpages.listForCompany': PredictleadsSubpagesDataset;
	'technologies.discoverCompanies': PredictleadsTechnologyDetectionsDataset;
	'technologies.get': PredictleadsTechnologiesDataset;
	'technologies.list': PredictleadsTechnologiesDataset;
	'technologyDetections.listForCompany': PredictleadsTechnologyDetectionsDataset;
};
