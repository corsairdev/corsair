// Generated from Surfe's OpenAPI spec (https://developers.surfe.com/,
// fetched 2026-12-12); surfe-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type SurfeJsonValue =
	| null
	| boolean
	| number
	| string
	| SurfeJsonValue[]
	| { [key: string]: SurfeJsonValue | undefined };

export const SURFE_OPERATION_IDS = [
	'companies.getEnrichment',
	'companies.getLeadershipChanges',
	'companies.search',
	'companies.startEnrichment',
	'credits.getBalance',
	'people.getEnrichment',
	'people.getFilters',
	'people.search',
	'people.startEnrichment',
	'people.startReverseLookup',
	'recommendations.getProfile',
	'recommendations.list',
	'recommendations.saveProfile',
] as const;

export type SurfeOperationId = (typeof SURFE_OPERATION_IDS)[number];

export type SurfeOperationInputs = {
	'companies.getEnrichment': {
		id: string;
	};
	'companies.getLeadershipChanges': {
		/** CompanyLeadershipChangesFilters - The company to read and, optionally, which of its changes to return. */
		filters: {
			/** CompanyDomain - Domain or website URL of the company, as returned by company search. */
			companyDomain: string;
			/** LeadershipChange - Which leadership changes to match, by kind and by how recent they are. An empty object is ignored. */
			leadershipChange?: {
				/** ChangedSince - Only match changes dated on or after this day, as `YYYY-MM-DD`. Must not be in the future. */
				changedSince?: string;
				/** Types - Kinds of change to match. Omit to match all of them. This can be `new_hire`, `promotion`, or `departure`. */
				types?: Array<string>;
			};
		};
		/** Limit - Maximum number of changes per page, must be between 1 and 200 */
		limit?: number;
		/** PageToken - Token to retrieve the next page of changes, taken from the previous response. Send it with the same filters. */
		pageToken?: string;
	};
	'companies.search': {
		/** Filters - to apply to the search. The more filters uses, the more specific the search will be. If no results are found, try to remove some filters. */
		filters?: {
			/** This field is deprecated, use `localities` instead. Countries - searches for companies with headquarters in the list (maximum: 100). Case-insensitive. * ISO 3166 alpha-2 country codes accepted, check codes at https://datahub.io/core/country-list#data * World regions accepted: W-EMEA, W-EU, W-ME,… */
			countries?: Array<string>;
			/** DepartmentSizes - List of departments and their size ranges. Check [departments](/assets/filters/companies/departments.json) for the full list of accepted values for the department names. Maximum 1000 department sizes. */
			departmentSizes?: Array<{
				/** Department - Name of the department. Check [departments](/assets/filters/companies/departments.json) for the full list of accepted values. */
				department: string;
				/** From - Minimum number of employees in the department. */
				from?: number;
				/** To - Maximum number of employees in the department. */
				to?: number;
			}>;
			/** Domains - List of domains or website addresses of the companies we want to look for. Provide less than 10000 domains, all of them must be valid [Fully Qualified Domain Names](https://en.wikipedia.org/wiki/Fully_qualified_domain_name#Definition) or Hostnames */
			domains?: Array<string>;
			/** DomainsExcluded - List of domains to exclude from the search. Provide less than 10000 domains, all of them must be valid addresses. Provide less than 10000 domains, all of them must be valid [Fully Qualified Domain Names](https://en.wikipedia.org/wiki/Fully_qualified_domain_name#Definition) or… */
			domainsExcluded?: Array<string>;
			/** Range - to search for in a range of values */
			employeeCount?: {
				/** From - Minimum value, must be greater than or equal to 0 */
				from?: number;
				/** To - Maximum value, must be greater than 'from' other. Must be greater than 0 or it will be ignored */
				to?: number;
			};
			/** Funding - Which companies to match by the funding rounds they raised in the last 12 months. Companies without funding data never match when any funding field is set. To match every company that raised, send `minRounds: 1` or `fundedSince` alone. An empty object is ignored. */
			funding?: {
				/** FundedSince - Only match companies that raised a round dated on or after this day, as `YYYY-MM-DD`. Must not be in the future. A date more than 12 months back matches the same companies as the date 12 months back. */
				fundedSince?: string;
				/** MaxTotalRaised - Maximum total amount raised across the last 12 months, in USD. Must not be lower than `minTotalRaised`. */
				maxTotalRaised?: number;
				/** MinRounds - Minimum number of funding rounds raised in the last 12 months. */
				minRounds?: number;
				/** MinTotalRaised - Minimum total amount raised across the last 12 months, in USD. */
				minTotalRaised?: number;
			};
			/** Hiring - Which companies to match by the job postings they currently have open. Companies without job postings data never match when any hiring field is set. To match every company that is hiring, send `minActivePostings: 1`. An empty object is ignored. */
			hiring?: {
				/** Departments - Only match companies with at least one open job posting in any of these departments. Check [departments](/assets/filters/companies/departments.json) for the full list of accepted values. A department we hold no job postings for matches no company. Maximum 100 departments. */
				departments?: Array<string>;
				/** MinActivePostings - Minimum number of job postings the company currently has open, across all departments. */
				minActivePostings?: number;
			};
			/** Industries - List of industries a company can belong to. Check [industries](/assets/filters/companies/industries.json) for the full list of accepted values. */
			industries?: Array<string>;
			/** IndustriesExcluded - List of industries to exclude from the search. Check [industries](/assets/filters/companies/industries.json) for the full list of accepted values. Maximum 10000 industries. */
			industriesExcluded?: Array<string>;
			/** Keywords - List of keywords to include in the search. */
			keywords?: Array<string>;
			/** KeywordsExcluded - List of keywords to exclude from the search. Maximum 1000 keywords. */
			keywordsExcluded?: Array<string>;
			/** LeadershipChange - Which leadership changes to match, by kind and by how recent they are. An empty object is ignored. */
			leadershipChange?: {
				/** ChangedSince - Only match changes dated on or after this day, as `YYYY-MM-DD`. Must not be in the future. */
				changedSince?: string;
				/** Types - Kinds of change to match. Omit to match all of them. This can be `new_hire`, `promotion`, or `departure`. */
				types?: Array<string>;
			};
			/** Localities - List of localities to include in the search. It is possible to add different types of locality searches at the same time. For example, you can search for companies that have their HQs in the US or have any location in France by using the following: `[{ "countries": ["us"],… */
			localities?: Array<{
				/** Countries - searches for companies with locations in these countries (maximum: 250). Case-insensitive. * ISO 3166 alpha-2 country codes accepted, check codes at https://datahub.io/core/country-list#data * World regions accepted: W-EMEA, W-EU, W-ME, W-AF, W-APAC, W-OC, W-AMER, W-NA, W-LATAM */
				countries?: Array<string>;
				/** FreeTexts - List of free text to search for in the company's full address. */
				freeTexts?: Array<string>;
				/** IsExcluded - If true, the search will exclude companies that have locations matching the specified localities. If false or not provided, the search will include companies that have locations matching the specified localities. */
				isExcluded?: boolean;
				/** IsPrimary - If true, the search will only look for companies that have a primary location matching the specified localities. If false or not provided, the search will look for companies that have any location matching the specified localities. */
				isPrimary?: boolean;
				/** States - searches for companies based on specific regions within a country. ISO 3166 alpha-2 country codes accepted for `country`, check codes at https://datahub.io/core/country-list#data Check [states](/assets/filters/companies/states.json) for the full list of accepted values for the states… */
				states?: Array<{
					/** Code for the state */
					code: string;
					/** Country where the state is located. Only ISO 3166 alpha-2 country codes accepted */
					country: string;
				}>;
				/** ZipCodes - searches for companies with locations in these zip codes. */
				zipCodes?: Array<{
					/** CountryCode - ISO 3166 alpha-2 country code. */
					countryCode?: string;
					/** ZipCode - Postal code. */
					zipCode?: string;
				}>;
			}>;
			/** NAICSCodes - List of NAICS codes to include in the search. A code can be from 2 to 6 digits. Entering the code of a sector (2 digits), sub-sector (3 digits), industry group (4 digits), or industry (5 digits) will include all specific industries included under this code. For example, entering… */
			naicsCodes?: Array<number>;
			/** NAICSCodesExcluded - List of NAICS codes to exclude from the search. A code can be from 2 to 6 digits. Entering the code of a sector (2 digits), sub-sector (3 digits), industry group (4 digits), or industry (5 digits) will exclude all specific industries included under this code. For example,… */
			naicsCodesExcluded?: Array<number>;
			/** Names - List of company names Maximum 1000 names. */
			names?: Array<string>;
			/** Range - to search for in a range of values */
			revenue?: {
				/** From - Minimum value, must be greater than or equal to 0 */
				from?: number;
				/** To - Maximum value, must be greater than 'from' other. Must be greater than 0 or it will be ignored */
				to?: number;
			};
			/** Technologies - List of technologies that a company uses. Check [technologies](/assets/filters/companies/technologies.json) for the full list of accepted values. Values are case-sensitive. Maximum 10000 technologies. */
			technologies?: Array<string>;
			/** TechnologiesExcluded - List of technologies to exclude from the search. Check [technologies](/assets/filters/companies/technologies.json) for the full list of accepted values. Values are case-sensitive. Maximum 10000 technologies. */
			technologiesExcluded?: Array<string>;
			/** TechnologyCategories - List of technology categories that a company uses. Check [technologies](/assets/filters/companies/technologies.json) for the full list of accepted values. Values are case-sensitive. Maximum 10000 technology categories. */
			technologyCategories?: Array<string>;
			/** TechnologyCategoriesExcluded - List of technology categories to exclude from the search. Check [technologies](/assets/filters/companies/technologies.json) for the full list of accepted values. Values are case-sensitive. Maximum 10000 technology categories. */
			technologyCategoriesExcluded?: Array<string>;
			/** YearRange - Range of years to filter organizations by their founding year. */
			yearFounded?: {
				/** From - Minimum year, must be greater than or equal to 1 */
				from?: number;
				/** To - Maximum year, must be greater than 'from'. Maximum is 9999. */
				to?: number;
			};
		};
		/** Limit - Is the maximum amount of results per page, must be between 1 and 200 */
		limit?: number;
		/** PageToken - token to retrieve the next page of results. When provided, the filters originally used for the first page are reused and any changes to filters are ignored. */
		pageToken?: string;
	};
	'companies.startEnrichment': {
		/** Companies - List of companies to enrich (maximum 500). Each company must have a domain and an optional external ID The domain must be a valid [Fully Qualified Domain Name](https://en.wikipedia.org/wiki/Fully_qualified_domain_name#Definition) or Hostname */
		companies: Array<{
			/** Domain - Website address of the company we want to look for. Provide a valid [Fully Qualified Domain Name](https://en.wikipedia.org/wiki/Fully_qualified_domain_name#Definition) or Hostname */
			domain: string;
			/** ExternalID - optional identifier of the company in your system */
			externalID?: string;
		}>;
		notificationOptions?: {
			/** WebhookURL - The URL to which completed contact results will be sent, one at a time, via HTTP POST requests. Must be a valid HTTPS or HTTP URL. Should respond with a 2xx status code to acknowledge successful receipt. Failures (e.g., 4xx/5xx responses or timeouts) may result in retries and… */
			webhookUrl?: string;
		};
	};
	'credits.getBalance': Record<string, never>;
	'people.getEnrichment': {
		id: string;
	};
	'people.getFilters': Record<string, never>;
	'people.search': {
		companies?: {
			/** This field is deprecated, use `localities` instead. Countries - searches for companies with headquarters in the list (maximum: 250). Case-insensitive. * ISO 3166 alpha-2 country codes accepted, check codes at https://datahub.io/core/country-list#data * World regions accepted: W-EMEA, W-EU, W-ME,… */
			countries?: Array<string>;
			/** DepartmentSizes - List of departments and their size ranges. Check [departments](/assets/filters/companies/departments.json) for the full list of accepted values for the department names. Maximum 1000 department sizes. */
			departmentSizes?: Array<{
				/** Department - Name of the department. Check [departments](/assets/filters/companies/departments.json) for the full list of accepted values. */
				department: string;
				/** From - Minimum number of employees in the department. */
				from?: number;
				/** To - Maximum number of employees in the department. */
				to?: number;
			}>;
			/** Domains - List of domains or website addresses of the companies we want to look for. Provide less than 10000 domains, all of them must be valid [Fully Qualified Domain Names](https://en.wikipedia.org/wiki/Fully_qualified_domain_name#Definition) or Hostnames */
			domains?: Array<string>;
			/** DomainsExcluded - List of domains to exclude from the search. Provide less than 10000 domains, all of them must be valid addresses. Provide less than 10000 domains, all of them must be valid [Fully Qualified Domain Names](https://en.wikipedia.org/wiki/Fully_qualified_domain_name#Definition) or… */
			domainsExcluded?: Array<string>;
			/** Range - to search for in a range of values */
			employeeCount?: {
				/** From - Minimum value, must be greater than or equal to 0 */
				from?: number;
				/** To - Maximum value, must be greater than 'from' other. Must be greater than 0 or it will be ignored */
				to?: number;
			};
			/** Industries - List of industries a company can belong to. Check [industries](/assets/filters/companies/industries.json) for the full list of accepted values. */
			industries?: Array<string>;
			/** IndustriesExcluded - List of industries to exclude from the search. Check [industries](/assets/filters/companies/industries.json) for the full list of accepted values. Maximum 10000 industries. */
			industriesExcluded?: Array<string>;
			/** Keywords - List of keywords to include in the search. */
			keywords?: Array<string>;
			/** KeywordsExcluded - List of keywords to exclude from the search. Maximum 1000 keywords. */
			keywordsExcluded?: Array<string>;
			/** Localities - List of localities to include in the search. It is possible to add different types of locality searches at the same time. For example, you can search for companies that have their HQs in the US or have any location in France by using the following: `[{ "countries": ["us"],… */
			localities?: Array<{
				/** Countries - searches for companies with locations in these countries (maximum: 250). Case-insensitive. * ISO 3166 alpha-2 country codes accepted, check codes at https://datahub.io/core/country-list#data * World regions accepted: W-EMEA, W-EU, W-ME, W-AF, W-APAC, W-OC, W-AMER, W-NA, W-LATAM */
				countries?: Array<string>;
				/** FreeTexts - List of free text to search for in the company's full address. */
				freeTexts?: Array<string>;
				/** IsExcluded - If true, the search will exclude companies that have locations matching the specified localities. If false or not provided, the search will include companies that have locations matching the specified localities. */
				isExcluded?: boolean;
				/** IsPrimary - If true, the search will only look for companies that have a primary location matching the specified localities. If false or not provided, the search will look for companies that have any location matching the specified localities. */
				isPrimary?: boolean;
				/** States - searches for companies based on specific regions within a country. ISO 3166 alpha-2 country codes accepted for `country`, check codes at https://datahub.io/core/country-list#data Check [states](/assets/filters/companies/states.json) for the full list of accepted values for the states… */
				states?: Array<{
					/** Code for the state */
					code: string;
					/** Country where the state is located. Only ISO 3166 alpha-2 country codes accepted */
					country: string;
				}>;
				/** ZipCodes - searches for companies with locations in these zip codes. */
				zipCodes?: Array<{
					/** CountryCode - ISO 3166 alpha-2 country code. */
					countryCode?: string;
					/** ZipCode - Postal code. */
					zipCode?: string;
				}>;
			}>;
			/** NAICSCodes - List of NAICS codes to include in the search. A code can be from 2 to 6 digits. Entering the code of a sector (2 digits), sub-sector (3 digits), industry group (4 digits), or industry (5 digits) will include all specific industries included under this code. For example, entering… */
			naicsCodes?: Array<number>;
			/** NAICSCodesExcluded - List of NAICS codes to exclude from the search. A code can be from 2 to 6 digits. Entering the code of a sector (2 digits), sub-sector (3 digits), industry group (4 digits), or industry (5 digits) will exclude all specific industries included under this code. For example,… */
			naicsCodesExcluded?: Array<number>;
			/** Names - List of company names Maximum 1000 names. */
			names?: Array<string>;
			/** Range - to search for in a range of values */
			revenue?: {
				/** From - Minimum value, must be greater than or equal to 0 */
				from?: number;
				/** To - Maximum value, must be greater than 'from' other. Must be greater than 0 or it will be ignored */
				to?: number;
			};
			/** Technologies - List of technologies that a company uses. Check [technologies](/assets/filters/companies/technologies.json) for the full list of accepted values. Values are case-sensitive. Maximum 10000 technologies. */
			technologies?: Array<string>;
			/** TechnologiesExcluded - List of technologies to exclude from the search. Check [technologies](/assets/filters/companies/technologies.json) for the full list of accepted values. Values are case-sensitive. Maximum 10000 technologies. */
			technologiesExcluded?: Array<string>;
			/** TechnologyCategories - List of technology categories that a company uses. Check [technologies](/assets/filters/companies/technologies.json) for the full list of accepted values. Values are case-sensitive. Maximum 10000 technology categories. */
			technologyCategories?: Array<string>;
			/** TechnologyCategoriesExcluded - List of technology categories to exclude from the search. Check [technologies](/assets/filters/companies/technologies.json) for the full list of accepted values. Values are case-sensitive. Maximum 10000 technology categories. */
			technologyCategoriesExcluded?: Array<string>;
			/** YearRange - Range of years to filter organizations by their founding year. */
			yearFounded?: {
				/** From - Minimum year, must be greater than or equal to 1 */
				from?: number;
				/** To - Maximum year, must be greater than 'from'. Maximum is 9999. */
				to?: number;
			};
		};
		/** Limit - Is the maximum amount of results per page, must be between 1 and 200 */
		limit?: number;
		/** Mapping of an organization domain to its corresponding ID. Search results associated with the same organization will return this ID in the `externalID` field */
		organizationIDMappings?: Record<string, string>;
		/** PageToken - token to retrieve the next page of results. When provided, the filters originally used for the first page are reused and any changes to filters are ignored. */
		pageToken?: string;
		people?: {
			/** Countries - searches for companies with headquarters in the list (maximum: 250). Case-insensitive. * ISO 3166 alpha-2 country codes accepted, check codes at https://datahub.io/core/country-list#data * World regions accepted: W-EMEA, W-EU, W-ME, W-AF, W-APAC, W-OC, W-AMER, W-NA, W-LATAM */
			countries?: Array<string>;
			/** CountriesExcluded - excludes people based in any of the listed countries (maximum: 250). Case-insensitive. * ISO 3166 alpha-2 country codes accepted, check codes at https://datahub.io/core/country-list#data * World regions accepted: W-EMEA, W-EU, W-ME, W-AF, W-APAC, W-OC, W-AMER, W-NA, W-LATAM */
			countriesExcluded?: Array<string>;
			/** DepartmentClassifications - List of departments that a person can belong to (maximum: 100). Each entry names one department. Leave its `subdepartments` list empty to match the whole department, or name the sub-departments to match only those. Check… */
			departmentClassifications?: Array<{
				/** Department - Department code. Check [departmentClassifications](/assets/filters/people/departmentClassifications.json) for the full list of accepted values. */
				department: string;
				/** Subdepartments - Sub-department codes that belong to the department (maximum: 100). Leave the list empty to match every sub-department of the department. */
				subdepartments?: Array<string>;
			}>;
			/** DepartmentClassificationsExcluded - excludes people that belong to any of the listed departments (maximum: 100). Same shape as `departmentClassifications`. Check [departmentClassifications](/assets/filters/people/departmentClassifications.json) for the full list of accepted values. */
			departmentClassificationsExcluded?: Array<{
				/** Department - Department code. Check [departmentClassifications](/assets/filters/people/departmentClassifications.json) for the full list of accepted values. */
				department: string;
				/** Subdepartments - Sub-department codes that belong to the department (maximum: 100). Leave the list empty to match every sub-department of the department. */
				subdepartments?: Array<string>;
			}>;
			/** This field is deprecated, use `departmentClassifications` instead. It stays supported with the same accepted values. Departments - List of departments that a person can belong to (maximum: 100). Check [departments](/assets/filters/people/departments.json) for the full list of accepted values.… */
			departments?: Array<string>;
			/** ExactJobTitles - List of job titles that will be matched exactly as entered (maximum: 300). For example, "CEO" will not match "Chief Executive Officer". */
			exactJobTitles?: Array<string>;
			/** JobChangePeriodInDays - Maximum number of days since a person's last job change (minimum: 1). */
			jobChangePeriodInDays?: number;
			/** JobTitles - List of job titles that apply to a person (maximum: 300) Job titles will automatically be expanded to include similar titles. For example, "CEO" will also match "Chief Executive Officer". If you want to match only exact job titles, use the ExactJobTitles filter instead. */
			jobTitles?: Array<string>;
			/** PreviousCompanyDomains - List of previous company domains that a person has worked for (maximum: 10000). A person's profile will be returned if any domain in the list matches a the domain of a company where they worked previously. */
			previousCompanyDomains?: Array<string>;
			/** Seniorities - List of seniorities, searches for people that matches at-least one of the provided (maximum: 100). Check [seniorities](/assets/filters/people/seniorities.json) for the full list of accepted values. The values `Board Member`, `Founder`, `Owner`, `Partner` and `VP` are deprecated.… */
			seniorities?: Array<string>;
			/** States - searches for people based on spacific regions within a country. ISO 3166 alpha-2 country codes accepted for `country`, check codes at https://datahub.io/core/country-list#data Check [states](/assets/filters/people/states.json) for the full list of accepted values for the states within a… */
			states?: Array<{
				/** Code for the state */
				code: string;
				/** Country where the state is located. Only ISO 3166 alpha-2 country codes accepted */
				country: string;
			}>;
			/** StatesExcluded - excludes people based in any of the listed states within a country. ISO 3166 alpha-2 country codes accepted for `country`, check codes at https://datahub.io/core/country-list#data Check [states](/assets/filters/people/states.json) for the full list of accepted values for the… */
			statesExcluded?: Array<{
				/** Code for the state */
				code: string;
				/** Country where the state is located. Only ISO 3166 alpha-2 country codes accepted */
				country: string;
			}>;
		};
		/** PeoplePerCompany - Limits the number of people returned per company when searching by domain or name only. Valid values are between 1 and 40. For more in-depth results, search using a single domain and omit this parameter. This field is ignored if the search includes criteria beyond domain or name. */
		peoplePerCompany?: number;
	};
	'people.startEnrichment': {
		requestOrigin?: string;
		enrichmentOptions?: {
			/** AcceptedEmailType - Optional. Filter results to a specific email type. Accepted values: "professional", "personal". When set to "personal", a specialized lookup is used to find personal email addresses. 2 email credits are charged per found personal email. When set to "professional" or unset,… */
			acceptedEmailType?: string;
			skipMobileEnrichmentIfNoEmailFound?: boolean;
			/** TimeoutSeconds - Optional. Maximum time in seconds the enrichment of each person may take, from 1 to 600. Providers that have not started by then are skipped and providers still running are stopped; results already found are returned. Applies to each person separately, not to the whole request.… */
			timeoutSeconds?: number;
		};
		/** Include - List of fields to include in the enrichment results. Must have at least one field. */
		include: {
			/** Email - Include email address in the enrichment results. */
			email?: boolean;
			/** JobHistory - Includes current and past roles and companies. */
			jobHistory?: boolean;
			/** LinkedInURL - Fetches LinkedIn URL, it is run before other enrichments to improve the quality of the results. If the LinkedInURL is already provided, it will be used as-is. */
			linkedInUrl?: boolean;
			/** Phone - Include phone number in the enrichment results. */
			mobile?: boolean;
		};
		notificationOptions?: {
			/** WebhookURL - The URL to which completed contact results will be sent, one at a time, via HTTP POST requests. Must be a valid HTTPS or HTTP URL. Should respond with a 2xx status code to acknowledge successful receipt. Failures (e.g., 4xx/5xx responses or timeouts) may result in retries and… */
			webhookUrl?: string;
		};
		/** People - List of people to enrich. Must contain at least one person and at most 10000. Better find rates can be achieved by providing as much information as possible. */
		people: Array<{
			/** CompanyWebsite - Website of the company to enrich */
			companyDomain?: string;
			/** CompanyName - Name of the company to enrich */
			companyName?: string;
			/** ExternalID - External ID that will be returned as-is with the enrichment results. */
			externalID?: string;
			/** First name of the person to enrich */
			firstName?: string;
			/** Last name of the person to enrich */
			lastName?: string;
			/** LinkedInURL - LinkedIn URL of the person to enrich */
			linkedinUrl?: string;
		}>;
	};
	'people.startReverseLookup': {
		notificationOptions?: {
			webhookUrl?: string;
		};
		people: Array<{
			email: string;
			externalID?: string;
		}>;
	};
	'recommendations.getProfile': {
		externalUserId?: string;
	};
	'recommendations.list': {
		/** ExternalUserID - Optional external user ID to filter recommendations. If not provided, recommendations associated with the authenticated user will be returned. */
		externalUserId?: string;
		pagination: {
			/** From - Starting index of the recommendations to fetch (zero-based). For example, if you want to fetch the first 10 recommendations, set From to 0 and To to 10. If you want to fetch the next 10 recommendations, set From to 10 and To to 20. */
			from?: number;
			/** To - Ending index of the recommendations to fetch (exclusive). For example, if you want to fetch the first 10 recommendations, set From to 0 and To to 10. If you want to fetch the next 10 recommendations, set From to 10 and To to 20. */
			to?: number;
		};
	};
	'recommendations.saveProfile': {
		companies?: {
			/** DepartmentSizes - Number of employees expected in each named department. A null or empty array means that this filter is not used. */
			departmentSizes?: Array<{
				department?: string;
				from?: number;
				to?: number;
			}>;
			/** EmployeeCount - Number of employees in the company. Sending null is equivalent to not filtering by employee count — results will include companies of any size. */
			employeeCount?: {
				from?: number;
				to?: number;
			} | null;
			/** EmployeeCounts - List of employee quantity ranges. This provides a more granular filtering than employeeCount. A null or empty array means that this filter is not used. */
			employeeCounts?: Array<{
				from?: number;
				to?: number;
			}>;
			/** ExcludeDomains - List of companies web domains to exclude from the results A null or empty array means that this filter is not used. */
			excludeDomains?: Array<string>;
			/** ExcludeIndustries - List of companies industries to exclude from the results A null or empty array means that this filter is not used. */
			excludeIndustries?: Array<string>;
			/** ExcludeTechnologies - List of companies technologies to exclude from the results A null or empty array means that this filter is not used. */
			excludeTechnologies?: Array<string>;
			/** IncludeDomains - Limit the results to this list of companies web domains. A null or empty array means that this filter is not used. */
			includeDomains?: Array<string>;
			/** Industries - List of industries a company can belong to. Check [industries](/assets/filters/companies/industries.json) for the full list of accepted values. */
			industries?: Array<string>;
			/** Localities - Offer a more granular control than primaryLocations/locations/states to specify the companies office locations. A null or empty array means that this filter is not used. */
			localities?: Array<{
				countries?: Array<string>;
				isPrimary?: boolean;
				states?: Array<{
					code?: string;
					countryAlpha2?: string;
				}>;
				zipCodes?: Array<{
					countryCode?: string;
					zipCode?: string;
				}>;
			}>;
			/** Locations - Searches for companies with offices in the listed locations. A null or empty array means that this filter is not used. */
			locations?: Array<string>;
			/** PrimaryLocations - searches for companies with headquarters in the list (maximum: 250). Case-insensitive. * ISO 3166 alpha-2 country codes accepted, check codes at https://datahub.io/core/country-list#data * World regions accepted: W-EMEA, W-EU, W-ME, W-AF, W-APAC, W-OC, W-AMER, W-NA, W-LATAM */
			primaryLocations?: Array<string>;
			/** Revenue - Annual revenue of the company in USD. Sending null is equivalent to not filtering by revenue — results will include companies of any revenue. */
			revenue?: {
				from?: number;
				to?: number;
			} | null;
			/** Revenues - List of annual revenue ranges in USD. This provides a more granular filtering than revenue. A null or empty array means that this filter is not used. */
			revenues?: Array<{
				from?: number;
				to?: number;
			}>;
			/** States - Searches for companies with offices in the listed states. A null or empty array means that this filter is not used. */
			states?: Array<{
				code?: string;
				countryAlpha2?: string;
			}>;
			/** Technologies - Searches for companies using the listed technologies. A null or empty array means that this filter is not used. */
			technologies?: Array<string>;
			/** YearFounded - Searches for companies founded in this range of years. Setting it to 0 will not consider this filter. */
			yearFounded?: {
				from?: number;
				to?: number;
			};
			/** ZipCodes - Searches for companies with offices in the listed zip codes. A null or empty array means that this filter is not used. */
			zipCodes?: Array<{
				countryCode?: string;
				zipCode?: string;
			}>;
		};
		/** ExternalUserID - Optional external user ID to associate the ICP filter with. If not provided, the ICP filter will be associated with the authenticated user. */
		externalUserId?: string;
		people?: {
			/** Countries - searches for people located in the list of countries (maximum: 250). Case-insensitive. * ISO 3166 alpha-2 country codes accepted, check codes at https://datahub.io/core/country-list#data * World regions accepted: W-EMEA, W-EU, W-ME, W-AF, W-APAC, W-OC, W-AMER, W-NA, W-LATAM */
			countries?: Array<string>;
			/** Departments - List of departments that a person can belong to (maximum: 25). Check [departments](/assets/filters/people/departments.json) for the full list of accepted values. */
			departments?: Array<string>;
			/** Exact Job Titles to filter by. These job titles are not reduced to acronym or expanded from acronym. A null or empty array means that this filter is not used. */
			exactJobTitles?: Array<string>;
			/** ExcludeDepartments - Departments names to exclude from the search results. A null or empty array means that this filter is not used. */
			excludeDepartments?: Array<string>;
			/** JobChangePeriodInDays - Max amount of days passed since last job change date. The zero value means that this filter is not used. */
			jobChangePeriodInDays?: number;
			/** Job titles to filter by. Check filters documentation for accepted values. Sending null is equivalent to not filtering by job title — results will include contacts with any job title. (maximum: 400, max length of each job title: 50 characters) */
			jobTitles?: Array<string> | null;
			/** PreviousCompanyDomains - Limit the results to the employees in this list of companies web domains. A null or empty array means that this filter is not used. */
			previousCompanyDomains?: Array<string>;
			/** Seniorities - List of seniorities, searches for people that matches at-least one of the provided (maximum: 10). Check [seniorities](/assets/filters/people/seniorities.json) for the full list of accepted values. */
			seniorities?: Array<string>;
			/** States - Searches for companies employees in offices in the listed states. A null or empty array means that this filter is not used. */
			states?: Array<{
				code?: string;
				countryAlpha2?: string;
			}>;
		};
	};
};

export type SurfeOperationOutputs = {
	'companies.getEnrichment': {
		companies?: Array<{
			description?: string | null;
			digitalPresence?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
			employeeCount?: number | null;
			externalID?: string | null;
			followersCountLinkedin?: number | null;
			founded?: string | null;
			hqAddress?: string | null;
			hqCountry?: string | null;
			industry?: string | null;
			ipo?: {
				date?: string | null;
				sharePrice?: number | null;
				sharePriceCurrency?: string | null;
			} | null;
			isPublic?: boolean | null;
			keywords?: Array<string | null> | null;
			linkedInURL?: string | null;
			name?: string | null;
			parentOrganization?: {
				name?: string | null;
				website?: string | null;
			} | null;
			phones?: Array<string | null> | null;
			revenue?: string | null;
			signals?: {
				funding?: {
					fundingRounds?: Array<{
						amount?: number | null;
						amountCurrency?: string | null;
						announcedDate?: string | null;
						leadInvestors?: Array<string | null> | null;
						name?: string | null;
					}> | null;
					rounds?: number | null;
					totalRaised?: number | null;
				} | null;
				hiring?: {
					activePostings?: number | null;
					departments?: Array<{
						activeCount?: number | null;
						name?: string | null;
					}> | null;
					newPostingsLast30Days?: number | null;
				} | null;
				leadershipChange?: {
					changeCount?: number | null;
					changes?: Array<{
						date?: string | null;
						firstName?: string | null;
						lastName?: string | null;
						linkedinUrl?: string | null;
						newCompanyDomain?: string | null;
						newTitle?: string | null;
						oldCompanyDomain?: string | null;
						oldTitle?: string | null;
						type?: string | null;
					}> | null;
				} | null;
			} | null;
			status?: string | null;
			stocks?: Array<{
				exchange?: string | null;
				ticker?: string | null;
			}> | null;
			subIndustry?: string | null;
			websites?: Array<string | null> | null;
		}> | null;
		percentCompleted?: number | null;
		status?: string | null;
	};
	'companies.getLeadershipChanges': {
		changeCount?: number | null;
		changes?: Array<{
			date?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			linkedinUrl?: string | null;
			newCompanyDomain?: string | null;
			newTitle?: string | null;
			oldCompanyDomain?: string | null;
			oldTitle?: string | null;
			type?: string | null;
		}> | null;
		domain?: string | null;
		name?: string | null;
		nextPageToken?: string | null;
	};
	'companies.search': {
		companies?: Array<{
			countries?: Array<string | null> | null;
			domain?: string | null;
			employeeCount?: number | null;
			funding?: {
				latestRoundDate?: string | null;
				rounds?: number | null;
				totalRaised?: number | null;
			} | null;
			hiring?: {
				activePostings?: number | null;
			} | null;
			industries?: Array<string | null> | null;
			leadershipChange?: {
				changeCount?: number | null;
				latestDate?: string | null;
				latestTypes?: Array<string | null> | null;
			} | null;
			naicsIndustries?: Array<{
				code?: number | null;
				name?: string | null;
				rank?: number | null;
			}> | null;
			name?: string | null;
			revenue?: string | null;
		}> | null;
		companyDomains?: Array<string | null> | null;
		nextPageToken?: string | null;
	};
	'companies.startEnrichment': {
		enrichmentCallbackURL?: string | null;
		enrichmentID?: string | null;
		message?: string | null;
	};
	'credits.getBalance': {
		message?: string | null;
		totalEmail?: number | null;
		totalMobile?: number | null;
		totalSearch?: number | null;
	};
	'people.getEnrichment': {
		enrichmentID?: string | null;
		people?: Array<{
			city?: string | null;
			companyDomain?: string | null;
			companyName?: string | null;
			country?: string | null;
			departments?: Array<string | null> | null;
			email?: string | null;
			emails?: Array<{
				email?: string | null;
				emailType?: string | null;
				validationStatus?: string | null;
			}> | null;
			externalID?: string | null;
			firstName?: string | null;
			found?: boolean | null;
			jobHistory?: Array<{
				companyName?: string | null;
				endDate?: string | null;
				jobTitle?: string | null;
				linkedInURL?: string | null;
				startDate?: string | null;
			}> | null;
			jobTitle?: string | null;
			landlines?: Array<{
				landline?: string | null;
				lineType?: string | null;
				validationStatus?: string | null;
			}> | null;
			lastName?: string | null;
			linkedInUrl?: string | null;
			location?: string | null;
			mobilePhones?: Array<{
				confidenceScore?: number | null;
				lineType?: string | null;
				mobilePhone?: string | null;
			}> | null;
			seniorities?: Array<string | null> | null;
			state?: string | null;
			status?: string | null;
			toolErrors?: Array<{
				provider?: string | null;
				type?: string | null;
			}> | null;
		}> | null;
		percentCompleted?: number | null;
		status?: string | null;
	};
	'people.getFilters': {
		filters?: {
			departments?: Array<string | null> | null;
			employeeCounts?: Array<string | null> | null;
			industries?: Array<string | null> | null;
			revenues?: Array<string | null> | null;
			seniorities?: Array<string | null> | null;
			technologies?: Array<{
				categories?: Array<string | null> | null;
				name?: string | null;
			}> | null;
		} | null;
	};
	'people.search': {
		nextPageToken?: string | null;
		people?: Array<{
			companyDomain?: string | null;
			companyName?: string | null;
			country?: string | null;
			departmentClassifications?: Array<{
				department?: string | null;
				subdepartments?: Array<string | null> | null;
			}> | null;
			departments?: Array<string | null> | null;
			externalID?: string | null;
			firstName?: string | null;
			jobTitle?: string | null;
			lastName?: string | null;
			linkedInUrl?: string | null;
			location?: string | null;
			seniorities?: Array<string | null> | null;
		}> | null;
		total?: number | null;
	};
	'people.startEnrichment': {
		enrichmentCallbackURL?: string | null;
		enrichmentID?: string | null;
		message?: string | null;
	};
	'people.startReverseLookup': {
		enrichmentCallbackURL?: string | null;
		enrichmentID?: string | null;
	};
	'recommendations.getProfile': {
		icpFilters?: Array<{
			companies?: {
				departmentSizes?: Array<{
					department?: string | null;
					from?: number | null;
					to?: number | null;
				}> | null;
				employeeCount?: {
					from?: number | null;
					to?: number | null;
				} | null;
				employeeCounts?: Array<{
					from?: number | null;
					to?: number | null;
				}> | null;
				excludeDomains?: Array<string | null> | null;
				excludeIndustries?: Array<string | null> | null;
				excludeTechnologies?: Array<string | null> | null;
				includeDomains?: Array<string | null> | null;
				industries?: Array<string | null> | null;
				localities?: Array<{
					countries?: Array<string | null> | null;
					isPrimary?: boolean | null;
					states?: Array<{
						code?: string | null;
						countryAlpha2?: string | null;
					}> | null;
					zipCodes?: Array<{
						countryCode?: string | null;
						zipCode?: string | null;
					}> | null;
				}> | null;
				locations?: Array<string | null> | null;
				primaryLocations?: Array<string | null> | null;
				revenue?: {
					from?: number | null;
					to?: number | null;
				} | null;
				revenues?: Array<{
					from?: number | null;
					to?: number | null;
				}> | null;
				states?: Array<{
					code?: string | null;
					countryAlpha2?: string | null;
				}> | null;
				technologies?: Array<string | null> | null;
				yearFounded?: {
					from?: number | null;
					to?: number | null;
				} | null;
				zipCodes?: Array<{
					countryCode?: string | null;
					zipCode?: string | null;
				}> | null;
			} | null;
			id?: string | null;
			people?: {
				countries?: Array<string | null> | null;
				departments?: Array<string | null> | null;
				exactJobTitles?: Array<string | null> | null;
				excludeDepartments?: Array<string | null> | null;
				jobChangePeriodInDays?: number | null;
				jobTitles?: Array<string | null> | null;
				previousCompanyDomains?: Array<string | null> | null;
				seniorities?: Array<string | null> | null;
				states?: Array<{
					code?: string | null;
					countryAlpha2?: string | null;
				}> | null;
			} | null;
			type?: string | null;
		}> | null;
		pagination?: {
			hasMore?: boolean | null;
			limit?: number | null;
			totalAmount?: number | null;
		} | null;
	};
	'recommendations.list': {
		companies?: Array<{
			description?: string | null;
			domain?: string | null;
			employeeCount?: number | null;
			hqAddress?: string | null;
			hqCountry?: string | null;
			industries?: Array<string | null> | null;
			keywords?: Array<string | null> | null;
			linkedInURL?: string | null;
			locations?: Array<{
				country?: string | null;
				latitude?: number | null;
				locality?: string | null;
				longitude?: number | null;
				postalCode?: string | null;
				primary?: boolean | null;
				region?: string | null;
				regionCode?: string | null;
				streetAddress?: string | null;
			}> | null;
			logo?: string | null;
			name?: string | null;
			people?: Array<{
				country?: string | null;
				currentJobDescription?: string | null;
				departments?: Array<string | null> | null;
				firstName?: string | null;
				jobTitle?: string | null;
				lastName?: string | null;
				linkedinUrl?: string | null;
				location?: string | null;
				recommendation?: {
					generatedAt?: string | null;
					id?: string | null;
					reasons?: Array<{
						data?: {
							changesAmount?: string | null;
							currentJobTitle?: string | null;
							previousJobTitle?: string | null;
						} | null;
						description?: string | null;
						score?: number | null;
						shortDescription?: string | null;
						summary?: {
							recommendationSummary?: {
								statements?: Array<string | null> | null;
								subTitle?: string | null;
								title?: string | null;
							} | null;
						} | null;
						title?: string | null;
						type?: string | null;
					}> | null;
				} | null;
				seniorities?: Array<string | null> | null;
				summary?: string | null;
			}> | null;
			phones?: Array<string | null> | null;
			recommendation?: {
				generatedAt?: string | null;
				id?: string | null;
				reasons?: Array<{
					data?: {
						changesAmount?: string | null;
						currentJobTitle?: string | null;
						previousJobTitle?: string | null;
					} | null;
					description?: string | null;
					score?: number | null;
					shortDescription?: string | null;
					summary?: {
						recommendationSummary?: {
							statements?: Array<string | null> | null;
							subTitle?: string | null;
							title?: string | null;
						} | null;
					} | null;
					title?: string | null;
					type?: string | null;
				}> | null;
			} | null;
			size?: string | null;
			yearFounded?: number | null;
		}> | null;
		pagination?: {
			from?: number | null;
			hasMore?: boolean | null;
			to?: number | null;
		} | null;
	};
	'recommendations.saveProfile': {
		companies?: {
			departmentSizes?: Array<{
				department?: string | null;
				from?: number | null;
				to?: number | null;
			}> | null;
			employeeCount?: {
				from?: number | null;
				to?: number | null;
			} | null;
			employeeCounts?: Array<{
				from?: number | null;
				to?: number | null;
			}> | null;
			excludeDomains?: Array<string | null> | null;
			excludeIndustries?: Array<string | null> | null;
			excludeTechnologies?: Array<string | null> | null;
			includeDomains?: Array<string | null> | null;
			industries?: Array<string | null> | null;
			localities?: Array<{
				countries?: Array<string | null> | null;
				isPrimary?: boolean | null;
				states?: Array<{
					code?: string | null;
					countryAlpha2?: string | null;
				}> | null;
				zipCodes?: Array<{
					countryCode?: string | null;
					zipCode?: string | null;
				}> | null;
			}> | null;
			locations?: Array<string | null> | null;
			primaryLocations?: Array<string | null> | null;
			revenue?: {
				from?: number | null;
				to?: number | null;
			} | null;
			revenues?: Array<{
				from?: number | null;
				to?: number | null;
			}> | null;
			states?: Array<{
				code?: string | null;
				countryAlpha2?: string | null;
			}> | null;
			technologies?: Array<string | null> | null;
			yearFounded?: {
				from?: number | null;
				to?: number | null;
			} | null;
			zipCodes?: Array<{
				countryCode?: string | null;
				zipCode?: string | null;
			}> | null;
		} | null;
		externalUserId?: string | null;
		id?: string | null;
		people?: {
			countries?: Array<string | null> | null;
			departments?: Array<string | null> | null;
			exactJobTitles?: Array<string | null> | null;
			excludeDepartments?: Array<string | null> | null;
			jobChangePeriodInDays?: number | null;
			jobTitles?: Array<string | null> | null;
			previousCompanyDomains?: Array<string | null> | null;
			seniorities?: Array<string | null> | null;
			states?: Array<{
				code?: string | null;
				countryAlpha2?: string | null;
			}> | null;
		} | null;
	};
};
