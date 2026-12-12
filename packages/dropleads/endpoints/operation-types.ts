// Generated from Dropleads's OpenAPI spec (https://dropleads.readme.io/reference,
// fetched 2026-12-12); dropleads-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type DropleadsJsonValue =
	| null
	| boolean
	| number
	| string
	| DropleadsJsonValue[]
	| { [key: string]: DropleadsJsonValue | undefined };

export const DROPLEADS_OPERATION_IDS = [
	'companies.count',
	'companies.enrich',
	'companies.preview',
	'companies.search',
	'credits.getBalance',
	'emails.find',
	'emails.verify',
	'people.bulkEnrich',
	'people.count',
	'people.enrich',
	'people.estimateExportCost',
	'people.search',
	'people.simpleBulkEnrich',
	'people.simpleEnrich',
	'phones.findMobile',
] as const;

export type DropleadsOperationId = (typeof DROPLEADS_OPERATION_IDS)[number];

export type DropleadsOperationInputs = {
	'companies.count': {
		/** All fields optional. Combined with AND. */
		filters?: {
			companyNames?: Array<string>;
			companyDomains?: Array<string>;
			linkedinUrls?: Array<string>;
			industries?: Array<string>;
			industriesExclude?: Array<string>;
			keywords?: Array<string>;
			keywordsExclude?: Array<string>;
			technologies?: Array<string>;
			technologiesExclude?: Array<string>;
			employeeRanges?: Array<string>;
			customEmployeeRange?: {
				min?: number;
				max?: number;
			};
			revenueRange?: {
				min?: number | null;
				max?: number | null;
			};
			fundingRange?: {
				min?: number | null;
				max?: number | null;
			};
			foundedYear?: {
				min?: number | null;
				max?: number | null;
			};
			countries?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			states?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			cities?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			/** Expands to countries. */
			regions?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			lists?: {
				type?: 'include' | 'exclude';
				listIds?: Array<string>;
			};
		};
	};
	'companies.enrich': {
		domains?: Array<string>;
		companyNames?: Array<string>;
	};
	'companies.preview': {
		/** All fields optional. Combined with AND. */
		filters?: {
			companyNames?: Array<string>;
			companyDomains?: Array<string>;
			linkedinUrls?: Array<string>;
			industries?: Array<string>;
			industriesExclude?: Array<string>;
			keywords?: Array<string>;
			keywordsExclude?: Array<string>;
			technologies?: Array<string>;
			technologiesExclude?: Array<string>;
			employeeRanges?: Array<string>;
			customEmployeeRange?: {
				min?: number;
				max?: number;
			};
			revenueRange?: {
				min?: number | null;
				max?: number | null;
			};
			fundingRange?: {
				min?: number | null;
				max?: number | null;
			};
			foundedYear?: {
				min?: number | null;
				max?: number | null;
			};
			countries?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			states?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			cities?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			/** Expands to countries. */
			regions?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			lists?: {
				type?: 'include' | 'exclude';
				listIds?: Array<string>;
			};
		};
		limit?: number;
	};
	'companies.search': {
		/** All fields optional. Combined with AND. */
		filters?: {
			companyNames?: Array<string>;
			companyDomains?: Array<string>;
			linkedinUrls?: Array<string>;
			industries?: Array<string>;
			industriesExclude?: Array<string>;
			keywords?: Array<string>;
			keywordsExclude?: Array<string>;
			technologies?: Array<string>;
			technologiesExclude?: Array<string>;
			employeeRanges?: Array<string>;
			customEmployeeRange?: {
				min?: number;
				max?: number;
			};
			revenueRange?: {
				min?: number | null;
				max?: number | null;
			};
			fundingRange?: {
				min?: number | null;
				max?: number | null;
			};
			foundedYear?: {
				min?: number | null;
				max?: number | null;
			};
			countries?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			states?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			cities?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			/** Expands to countries. */
			regions?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			lists?: {
				type?: 'include' | 'exclude';
				listIds?: Array<string>;
			};
		};
		pagination?: {
			page?: number;
			limit?: number;
		};
	};
	'credits.getBalance': Record<string, never>;
	'emails.find': {
		/** Person's first name. */
		first_name: string;
		/** Person's last name. */
		last_name: string;
		/** Company website or domain. At least one of `company_domain` or `company_name` is required. */
		company_domain?: string;
		/** Company name. At least one of `company_domain` or `company_name` is required. */
		company_name?: string;
	};
	'emails.verify': {
		/** Email address to verify. */
		email: string;
	};
	'people.bulkEnrich': {
		details: Array<{
			/** Lead ID from search results. If provided, skips name/company matching and directly looks up the lead. */
			id?: string;
			first_name?: string;
			last_name?: string;
			/** Full name (alternative to first_name+last_name) */
			name?: string;
			email?: string;
			organization_name?: string;
			domain?: string;
			linkedin_url?: string;
		}>;
		email_verification_type?: 'valid_only' | 'valid_and_catchall';
	};
	'people.count': {
		/** All fields optional. Combined with AND. Most array filters support a parallel `*Exclude` key. */
		filters?: {
			/** Partial match with synonym/abbreviation expansion. */
			jobTitles?: Array<string>;
			jobTitlesExclude?: Array<string>;
			/** Flexible word-order matching. */
			jobTitlesSimilar?: Array<string>;
			industries?: Array<string>;
			industriesExclude?: Array<string>;
			keywords?: Array<string>;
			keywordsExclude?: Array<string>;
			technologies?: Array<string>;
			technologiesExclude?: Array<string>;
			departments?: Array<
				| 'C-Suite'
				| 'Product'
				| 'Engineering & Technical'
				| 'Design'
				| 'Education'
				| 'Finance'
				| 'Human Resources'
				| 'Information Technology'
				| 'Legal'
				| 'Marketing'
				| 'Medical & Health'
				| 'Operations'
				| 'Sales'
				| 'Consulting'
			>;
			departmentsExclude?: Array<string>;
			seniority?: Array<
				| 'Owner'
				| 'Founder'
				| 'C suite'
				| 'Partner'
				| 'Vp'
				| 'Head'
				| 'Director'
				| 'Manager'
				| 'Senior'
				| 'Entry'
				| 'Intern'
			>;
			seniorityExclude?: Array<string>;
			companyNames?: Array<string>;
			companyDomains?: Array<string>;
			linkedinUrls?: Array<string>;
			employeeRanges?: Array<
				| '1-10'
				| '11-20'
				| '21-50'
				| '51-100'
				| '101-200'
				| '201-500'
				| '501-1000'
				| '1001-2000'
				| '2001-5000'
				| '5001-10000'
				| '10001+'
			>;
			/** Overrides employeeRanges. */
			customEmployeeRange?: {
				min?: number;
				max?: number;
			};
			revenueRange?: {
				min?: number | null;
				max?: number | null;
			};
			fundingRange?: {
				min?: number | null;
				max?: number | null;
			};
			foundedYear?: {
				min?: number | null;
				max?: number | null;
			};
			/** Shorthand location filter (personal+organization combined). */
			countries?: Array<string>;
			states?: Array<string>;
			cities?: Array<string>;
			locationScope?: 'personal' | 'company' | 'both';
			personalCountries?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			personalStates?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			personalCities?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			/** Expands to countries (North America, EMEA, APAC, LATAM). */
			personalRegions?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			organizationCountries?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			organizationStates?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			organizationCities?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			/** Expands to company HQ countries. */
			organizationRegions?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			lists?: {
				type?: 'include' | 'exclude';
				listIds?: Array<string>;
			};
			/** Include leads whose company domain belongs to these saved company lists. */
			companyLists?: {
				listIds?: Array<string>;
			};
			segments?: Array<string>;
			segmentsExclude?: Array<string>;
			/** Buying intent keyword filter. */
			buyingIntent?: string;
			/** Only return leads with a non-empty email. */
			requireEmail?: boolean;
		};
	};
	'people.enrich': {
		/** Lead ID from search results. If provided, skips name/company matching and directly looks up the lead. */
		id?: string;
		first_name?: string;
		last_name?: string;
		/** Full name (alternative to first_name+last_name) */
		name?: string;
		email?: string;
		organization_name?: string;
		domain?: string;
		linkedin_url?: string;
		email_verification_type?: 'valid_only' | 'valid_and_catchall';
	};
	'people.estimateExportCost': {
		/** Number of leads intended to save/export. */
		count?: number;
		/** Alternative to count - explicit lead IDs. */
		leadIds?: Array<string>;
		/** All fields optional. Combined with AND. Most array filters support a parallel `*Exclude` key. */
		filters?: {
			/** Partial match with synonym/abbreviation expansion. */
			jobTitles?: Array<string>;
			jobTitlesExclude?: Array<string>;
			/** Flexible word-order matching. */
			jobTitlesSimilar?: Array<string>;
			industries?: Array<string>;
			industriesExclude?: Array<string>;
			keywords?: Array<string>;
			keywordsExclude?: Array<string>;
			technologies?: Array<string>;
			technologiesExclude?: Array<string>;
			departments?: Array<
				| 'C-Suite'
				| 'Product'
				| 'Engineering & Technical'
				| 'Design'
				| 'Education'
				| 'Finance'
				| 'Human Resources'
				| 'Information Technology'
				| 'Legal'
				| 'Marketing'
				| 'Medical & Health'
				| 'Operations'
				| 'Sales'
				| 'Consulting'
			>;
			departmentsExclude?: Array<string>;
			seniority?: Array<
				| 'Owner'
				| 'Founder'
				| 'C suite'
				| 'Partner'
				| 'Vp'
				| 'Head'
				| 'Director'
				| 'Manager'
				| 'Senior'
				| 'Entry'
				| 'Intern'
			>;
			seniorityExclude?: Array<string>;
			companyNames?: Array<string>;
			companyDomains?: Array<string>;
			linkedinUrls?: Array<string>;
			employeeRanges?: Array<
				| '1-10'
				| '11-20'
				| '21-50'
				| '51-100'
				| '101-200'
				| '201-500'
				| '501-1000'
				| '1001-2000'
				| '2001-5000'
				| '5001-10000'
				| '10001+'
			>;
			/** Overrides employeeRanges. */
			customEmployeeRange?: {
				min?: number;
				max?: number;
			};
			revenueRange?: {
				min?: number | null;
				max?: number | null;
			};
			fundingRange?: {
				min?: number | null;
				max?: number | null;
			};
			foundedYear?: {
				min?: number | null;
				max?: number | null;
			};
			/** Shorthand location filter (personal+organization combined). */
			countries?: Array<string>;
			states?: Array<string>;
			cities?: Array<string>;
			locationScope?: 'personal' | 'company' | 'both';
			personalCountries?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			personalStates?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			personalCities?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			/** Expands to countries (North America, EMEA, APAC, LATAM). */
			personalRegions?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			organizationCountries?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			organizationStates?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			organizationCities?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			/** Expands to company HQ countries. */
			organizationRegions?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			lists?: {
				type?: 'include' | 'exclude';
				listIds?: Array<string>;
			};
			/** Include leads whose company domain belongs to these saved company lists. */
			companyLists?: {
				listIds?: Array<string>;
			};
			segments?: Array<string>;
			segmentsExclude?: Array<string>;
			/** Buying intent keyword filter. */
			buyingIntent?: string;
			/** Only return leads with a non-empty email. */
			requireEmail?: boolean;
		};
	};
	'people.search': {
		/** All fields optional. Combined with AND. Most array filters support a parallel `*Exclude` key. */
		filters?: {
			/** Partial match with synonym/abbreviation expansion. */
			jobTitles?: Array<string>;
			jobTitlesExclude?: Array<string>;
			/** Flexible word-order matching. */
			jobTitlesSimilar?: Array<string>;
			industries?: Array<string>;
			industriesExclude?: Array<string>;
			keywords?: Array<string>;
			keywordsExclude?: Array<string>;
			technologies?: Array<string>;
			technologiesExclude?: Array<string>;
			departments?: Array<
				| 'C-Suite'
				| 'Product'
				| 'Engineering & Technical'
				| 'Design'
				| 'Education'
				| 'Finance'
				| 'Human Resources'
				| 'Information Technology'
				| 'Legal'
				| 'Marketing'
				| 'Medical & Health'
				| 'Operations'
				| 'Sales'
				| 'Consulting'
			>;
			departmentsExclude?: Array<string>;
			seniority?: Array<
				| 'Owner'
				| 'Founder'
				| 'C suite'
				| 'Partner'
				| 'Vp'
				| 'Head'
				| 'Director'
				| 'Manager'
				| 'Senior'
				| 'Entry'
				| 'Intern'
			>;
			seniorityExclude?: Array<string>;
			companyNames?: Array<string>;
			companyDomains?: Array<string>;
			linkedinUrls?: Array<string>;
			employeeRanges?: Array<
				| '1-10'
				| '11-20'
				| '21-50'
				| '51-100'
				| '101-200'
				| '201-500'
				| '501-1000'
				| '1001-2000'
				| '2001-5000'
				| '5001-10000'
				| '10001+'
			>;
			/** Overrides employeeRanges. */
			customEmployeeRange?: {
				min?: number;
				max?: number;
			};
			revenueRange?: {
				min?: number | null;
				max?: number | null;
			};
			fundingRange?: {
				min?: number | null;
				max?: number | null;
			};
			foundedYear?: {
				min?: number | null;
				max?: number | null;
			};
			/** Shorthand location filter (personal+organization combined). */
			countries?: Array<string>;
			states?: Array<string>;
			cities?: Array<string>;
			locationScope?: 'personal' | 'company' | 'both';
			personalCountries?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			personalStates?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			personalCities?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			/** Expands to countries (North America, EMEA, APAC, LATAM). */
			personalRegions?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			organizationCountries?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			organizationStates?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			organizationCities?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			/** Expands to company HQ countries. */
			organizationRegions?: {
				include?: Array<string>;
				exclude?: Array<string>;
			};
			lists?: {
				type?: 'include' | 'exclude';
				listIds?: Array<string>;
			};
			/** Include leads whose company domain belongs to these saved company lists. */
			companyLists?: {
				listIds?: Array<string>;
			};
			segments?: Array<string>;
			segmentsExclude?: Array<string>;
			/** Buying intent keyword filter. */
			buyingIntent?: string;
			/** Only return leads with a non-empty email. */
			requireEmail?: boolean;
		};
		pagination?: {
			page?: number;
			limit?: number;
		};
	};
	'people.simpleBulkEnrich': {
		details: Array<{
			/** Lead ID from search results. If provided, skips name/company matching and directly looks up the lead. */
			id?: string;
			first_name?: string;
			last_name?: string;
			/** Full name (alternative to first_name+last_name) */
			name?: string;
			email?: string;
			organization_name?: string;
			domain?: string;
			linkedin_url?: string;
		}>;
	};
	'people.simpleEnrich': {
		/** Lead ID from search results. If provided, skips name/company matching and directly looks up the lead. */
		id?: string;
		first_name?: string;
		last_name?: string;
		/** Full name (alternative to first_name+last_name) */
		name?: string;
		email?: string;
		organization_name?: string;
		domain?: string;
		linkedin_url?: string;
	};
	'phones.findMobile': {
		/** LinkedIn profile URL of the person. */
		linkedin_url: string;
	};
};

export type DropleadsOperationOutputs = {
	'companies.count': {
		success?: boolean | null;
		count?: number | null;
	};
	'companies.enrich': {
		success?: boolean | null;
		data?: {
			companies?: Array<{
				/** Primary domain, used as the unique company key. */
				id?: string | null;
				name?: string | null;
				domain?: string | null;
				websiteUrl?: string | null;
				linkedinUrl?: string | null;
				industry?: string | null;
				keywords?: string | null;
				employees?: number | null;
				foundedYear?: number | null;
				annualRevenue?: number | null;
				totalFunding?: number | null;
				city?: string | null;
				state?: string | null;
				country?: string | null;
				phone?: string | null;
				technologyNames?: string | null;
			}> | null;
			notFoundDomains?: Array<string> | null;
			notFoundNames?: Array<string> | null;
			totalRequested?: number | null;
			totalFound?: number | null;
		} | null;
		credits?: {
			success?: boolean | null;
			creditsDeducted?: number | null;
			sourceUsed?: string | null;
		} | null;
	};
	'companies.preview': {
		success?: boolean | null;
		data?: {
			companies?: Array<{
				/** Primary domain, used as the unique company key. */
				id?: string | null;
				name?: string | null;
				domain?: string | null;
				websiteUrl?: string | null;
				linkedinUrl?: string | null;
				industry?: string | null;
				keywords?: string | null;
				employees?: number | null;
				foundedYear?: number | null;
				annualRevenue?: number | null;
				totalFunding?: number | null;
				city?: string | null;
				state?: string | null;
				country?: string | null;
				phone?: string | null;
				technologyNames?: string | null;
			}> | null;
			total?: number | null;
		} | null;
		note?: string | null;
	};
	'companies.search': {
		success?: boolean | null;
		data?: {
			companies?: Array<{
				/** Primary domain, used as the unique company key. */
				id?: string | null;
				name?: string | null;
				domain?: string | null;
				websiteUrl?: string | null;
				linkedinUrl?: string | null;
				industry?: string | null;
				keywords?: string | null;
				employees?: number | null;
				foundedYear?: number | null;
				annualRevenue?: number | null;
				totalFunding?: number | null;
				city?: string | null;
				state?: string | null;
				country?: string | null;
				phone?: string | null;
				technologyNames?: string | null;
			}> | null;
			total?: number | null;
		} | null;
		pagination?: {
			page?: number | null;
			limit?: number | null;
			total?: number | null;
			totalPages?: number | null;
		} | null;
	};
	'credits.getBalance': {
		success?: boolean | null;
		credits?: {
			availableCredits?: number | null;
			paygCredits?: number | null;
			totalCredits?: number | null;
			usePayg?: boolean | null;
			totalAvailable?: number | null;
			/** Credits deducted per verified lead. */
			creditRate?: number | null;
		} | null;
	};
	'emails.find': {
		/** Found email address, or `null` if not found. */
		email?: string | null;
		/** Verification status of the found email. */
		status?: string | null;
		/** Echoed first name. */
		first_name?: string | null;
		/** Echoed last name. */
		last_name?: string | null;
		/** Echoed company domain. */
		company_domain?: string | null;
		/** Company name (may be `null` if only domain was provided). */
		company_name?: string | null;
		/** Company size range, if available. */
		company_size?: string | null;
		/** Company industry, if available. */
		industry?: string | null;
		/** MX record of the email domain. */
		mx_record?: string | null;
		/** Email provider name. */
		mx_provider?: string | null;
		/** Credits deducted for this request. 0 if not found. */
		credits_charged?: number | null;
	};
	'emails.verify': {
		/** Echoed email address. */
		email?: string | null;
		/** Verification result. */
		status?: string | null;
		/** MX record of the email domain. */
		mx_record?: string | null;
		/** Email provider name. */
		mx_provider?: string | null;
		/** Credits deducted. 0.1 for valid/invalid, 0 for catch_all/unknown. */
		credits_charged?: number | null;
	};
	'people.bulkEnrich': {
		success?: boolean | null;
		status?: string | null;
		total_requested_enrichments?: number | null;
		unique_enriched_records?: number | null;
		verified_records?: number | null;
		missing_records?: number | null;
		credits_consumed?: number | null;
		matches?: Array<{
			id?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			name?: string | null;
			title?: string | null;
			email?: string | null;
			linkedin_url?: string | null;
			organization_name?: string | null;
			organization_domain?: string | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
			seniority?: string | null;
			departments?: Array<string> | null;
		}> | null;
	};
	'people.count': {
		success?: boolean | null;
		count?: number | null;
	};
	'people.enrich': {
		success?: boolean | null;
		status?: string | null;
		person?: {
			id?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			name?: string | null;
			title?: string | null;
			email?: string | null;
			linkedin_url?: string | null;
			organization_name?: string | null;
			organization_domain?: string | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
			seniority?: string | null;
			departments?: Array<string> | null;
		} | null;
		verified?: boolean | null;
		credits_consumed?: number | null;
	};
	'people.estimateExportCost': {
		success?: boolean | null;
		data?: {
			requiredCredits?: number | null;
			availableCredits?: number | null;
			canAfford?: boolean | null;
			newLeads?: number | null;
			availableSubscription?: number | null;
			availablePayg?: number | null;
		} | null;
	};
	'people.search': {
		success?: boolean | null;
		data?: {
			leads?: Array<{
				id?: string | null;
				first_name?: string | null;
				last_name?: string | null;
				title?: string | null;
				/** Masked email */
				email?: string | null;
				linkedin_url?: string | null;
				organization_name?: string | null;
				organization_industry?: string | null;
				city?: string | null;
				state?: string | null;
				country?: string | null;
				is_enriched?: boolean | null;
			}> | null;
			total?: number | null;
		} | null;
		pagination?: {
			page?: number | null;
			limit?: number | null;
			total?: number | null;
			totalPages?: number | null;
		} | null;
	};
	'people.simpleBulkEnrich': {
		success?: boolean | null;
		total_requested_enrichments?: number | null;
		unique_enriched_records?: number | null;
		credits_consumed?: number | null;
		matches?: Array<{
			id?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			name?: string | null;
			title?: string | null;
			email?: string | null;
			linkedin_url?: string | null;
			organization_name?: string | null;
			organization_domain?: string | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
			seniority?: string | null;
			departments?: Array<string> | null;
		}> | null;
	};
	'people.simpleEnrich': {
		success?: boolean | null;
		person?: {
			id?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			name?: string | null;
			title?: string | null;
			email?: string | null;
			linkedin_url?: string | null;
			organization_name?: string | null;
			organization_domain?: string | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
			seniority?: string | null;
			departments?: Array<string> | null;
		} | null;
		credits_consumed?: number | null;
	};
	'phones.findMobile': {
		/** Echoed LinkedIn URL. */
		linkedin_url?: string | null;
		/** Found mobile phone number. */
		mobile_number?: string | null;
		/** Credits deducted (3 per successful lookup). */
		credits_charged?: number | null;
	};
};
