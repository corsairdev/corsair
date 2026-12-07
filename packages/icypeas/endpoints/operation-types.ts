// Generated from Icypeas's OpenAPI spec (https://api-doc.icypeas.com/openapi.json,
// fetched 2026-12-08); icypeas-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type IcypeasJsonValue =
	| null
	| boolean
	| number
	| string
	| IcypeasJsonValue[]
	| { [key: string]: IcypeasJsonValue | undefined };

export const ICYPEAS_OPERATION_IDS = [
	'account.getSubscription',
	'bulkJobs.listProgress',
	'bulkJobs.start',
	'companies.count',
	'companies.find',
	'companies.scrape',
	'companyUrls.find',
	'emails.reverseLookup',
	'emails.reverseLookupMany',
	'emails.search',
	'emails.searchByDomain',
	'emails.verify',
	'people.count',
	'people.find',
	'phones.search',
	'phones.searchMany',
	'profileUrls.find',
	'profiles.scrape',
	'results.list',
	'scrapes.lookupMany',
	'urls.findMany',
] as const;

export type IcypeasOperationId = (typeof ICYPEAS_OPERATION_IDS)[number];

export type IcypeasOperationInputs = {
	'account.getSubscription': {
		/** The email of the user you want to retrieve the subscription. Rule: has to be an email. */
		email: string;
	};
	'bulkJobs.listProgress': {
		/** Limit of files to fetch. Rule: default value is 10, max value is 50. */
		limit?: number;
		/** If you want to get a specifc bulk, please use this field with your file id */
		file?: string;
		/** If you want to fetch only bulk searches that are in progress or that are done Rule: has to be either 'in_progress' or 'done'. */
		status?: string;
		/** If you want to paginate, use this field. true = next page | false = previous page */
		next?: boolean;
		/** Array used to paginate your files, it is this item you need to pass in your requests if you want to paginate further */
		sorts?: Array<
			| Array<number | string>
			| {
					/** I don't know what to write here. */
					creationDate: number;
			  }
		>;
	};
	'bulkJobs.start': {
		/** Name of the bulk search you are creating. */
		name: string;
		/** The type of bulk search you want to do. Rule: has to be either 'domain-search', 'email-search' or 'email-verification'. */
		task: string;
		/** Emails, prospects or domains you want to analyze. */
		data: Array<Array<IcypeasJsonValue>>;
		/** Custom object for passing custom webhooks and/or custom ids that will be added to each row */
		custom?: {
			/** Custom webhook to be called each time a row is processed. It receives the result of that row. See the 'Search item processed' webhook. */
			webhookUrlItem?: string;
			/** Custom webhook to be called when the whole bulk search is processed. It receives the statistics of the bulk search (and the results if includeResultsInWebhook is true). See the 'Bulk search done' webhook. */
			webhookUrlBulkDone?: string;
			/** Array of strings. Each id should correspond to each row in your data array. So, if provided, the length of externalIds should match the length of your data array. We do not check for the uniqueness of your IDs, you are responsible of that. */
			externalIds?: Array<IcypeasJsonValue>;
			/** If provided, we add the results of your search directly in the webhook called at the end of the bulk. Please if your bulk search has more than 1000 items, make sure you have properly configured your webhook and server to accept large POST requests. If not, do not use this option. */
			includeResultsInWebhook?: boolean;
		};
	};
	'companies.count': {
		/** The query Rule: should be a valid query (see available fields above). */
		query: Record<string, IcypeasJsonValue>;
	};
	'companies.find': {
		/** The query Rule: should be a valid query (see available fields above). */
		query: Record<string, IcypeasJsonValue>;
		/** This is optional and used only if you want to retrieve more companies than the first page. Rule: should be a valid pagination object. */
		pagination?: {
			/** The token returned with the previous page. Valid 15 minutes; each response returns a new token with a new 15-minute validity. Rule: should be a valid pagination token. */
			token: string;
			/** The number of companies returned per page Rule: should be a valid integer between 1 and 200. */
			size?: number;
		};
	};
	'companies.scrape': {
		/** The company URL Rule: should be a correctly formatted company profile (e.g. https://www.linkedin.com/company/my-linkedin-id). */
		url: string;
	};
	'companyUrls.find': {
		/** It should contain either the company name or its domain name (or website) */
		companyOrDomain: string;
	};
	'emails.reverseLookup': {
		/** A professional email address */
		email: string;
	};
	'emails.reverseLookupMany': {
		/** An array of professional email addresses. Minimum of 2 addresses, maximum of 50 addresses Rule: should be valid email addresses. */
		data: Array<IcypeasJsonValue>;
	};
	'emails.search': {
		/** The firstname of the person you want to find. Rule: can be empty if a lastname is set. */
		firstname: string;
		/** The lastname of the person you want to find. Rule: can be empty if a firstname is set. */
		lastname: string;
		/** The domain or the company name of the person you want to find. */
		domainOrCompany: string;
		/** Optional settings for this search: a webhook URL and/or your own id. */
		custom?: {
			/** A URL Icypeas calls with the result as soon as this search is done. See the 'Search item processed' webhook. */
			webhookUrl?: string;
			/** Your own id for this search (for example a CRM id). It comes back with the result and in webhooks. Icypeas doesn't check that it's unique. */
			externalId?: string;
		};
	};
	'emails.searchByDomain': {
		/** The domain or the company name you want to scan. */
		domainOrCompany: string;
		/** Optional settings for this search: a webhook URL and/or your own id. */
		custom?: {
			/** A URL Icypeas calls with the result as soon as this search is done. See the 'Search item processed' webhook. */
			webhookUrl?: string;
			/** Your own id for this search (for example a CRM id). It comes back with the result and in webhooks. Icypeas doesn't check that it's unique. */
			externalId?: string;
		};
	};
	'emails.verify': {
		/** The email address you want to verify. */
		email: string;
		/** Optional settings for this search: a webhook URL and/or your own id. */
		custom?: {
			/** A URL Icypeas calls with the result as soon as this search is done. See the 'Search item processed' webhook. */
			webhookUrl?: string;
			/** Your own id for this search (for example a CRM id). It comes back with the result and in webhooks. Icypeas doesn't check that it's unique. */
			externalId?: string;
		};
	};
	'people.count': {
		/** The query Rule: should be a valid query (see available fields above). */
		query: Record<string, IcypeasJsonValue>;
	};
	'people.find': {
		/** The query Rule: should be a valid query (see available fields above). */
		query: Record<string, IcypeasJsonValue>;
		/** This is optional and used only if you want to retrieve more people than the first page. Rule: should be a valid pagination object. */
		pagination?: {
			/** The token returned with the previous page. Valid 15 minutes; each response returns a new token with a new 15-minute validity. Rule: should be a valid pagination token. */
			token: string;
			/** The number of people returned per page Rule: should be a valid integer between 1 and 200. */
			size?: number;
		};
	};
	'phones.search': {
		/** The email address of the person. Rule: send either email or profileUrl, not both. */
		email?: string;
		/** The profile URL of the person. Rule: send either email or profileUrl, not both. Must be a user profile URL (e.g. https://www.linkedin.com/in/jane-doe). */
		profileUrl?: string;
	};
	'phones.searchMany': {
		/** The kind of search to run. Today, phone-search is the only value. Rule: phone-search. */
		type: string;
		/** The people to search. Emails and profile URLs can be mixed in the same request. Rule: 1 to 50 items. Each item is an email address or a user profile URL. */
		data: Array<IcypeasJsonValue>;
	};
	'profileUrls.find': {
		/** First name of your prospect */
		firstname: string;
		/** Last name of your prospect */
		lastname: string;
		/** It should contain either the company name or its domain name (or website) Rule: Can be empty if jobTitle is given. */
		companyOrDomain?: string;
		/** It should contain the job title of your prospect Rule: Can be empty if companyOrDomain is given. */
		jobTitle?: string;
	};
	'profiles.scrape': {
		/** The profile URL Rule: should be a correctly formatted user profile (e.g. https://www.linkedin.com/in/my-linkedin-id). */
		url: string;
	};
	'results.list': {
		/** Type of searches ('bulk' for bulk searches, 'single' for single searches) Rule: single or bulk. */
		mode?: string;
		/** The _id of the item you want to fetch Rule: existing id. */
		id?: string;
		/** The file id for your bulk. Useful when you want to retrieve only the searches for a given bulk Rule: has to be a valid fileId. */
		file?: string;
		/** Number of results to fetch Rule: default value is 10, max value is 100. */
		limit?: number;
		/** If you want to paginate, use this field. true = next page | false = previous page */
		next?: boolean;
		/** Array used to paginate your files, it is this item you need to pass to your requests to fetch the next page */
		sorts?: Array<Array<number | string>>;
	};
	'scrapes.lookupMany': {
		/** The type of data Rule: should always be 'company'. */
		type: 'company' | 'profile';
		data: Array<string>;
	};
	'urls.findMany': {
		/** The type of data Rule: should always be 'company'. */
		type: 'company' | 'profile';
		data:
			| Array<{
					/** It should contains either the company name or its domain name (or website) */
					companyOrDomain: string;
			  }>
			| Array<{
					/** First name of your prospect */
					firstname: string;
					/** Last name of your prospect */
					lastname: string;
					/** It should contain either the company name or its domain name (or website) Rule: Can be empty if jobTitle is given. */
					companyOrDomain?: string;
					/** It should contain the job title of your prospect Rule: Can be empty if companyOrDomain is given. */
					jobTitle?: string;
			  }>;
	};
};

export type IcypeasOperationOutputs = {
	'account.getSubscription':
		| {
				/** Icypeas user ID */
				userId?: string | null;
				/** Stripe user ID */
				customerId?: string | null;
				/** Status of the user's payment */
				status?: string | null;
				/** Number of credits */
				credits?: number | null;
				/** Name of the user's plan */
				plan?: string | null;
				/** ID of the price the user subscribed to */
				priceId?: string | null;
				/** URL for the user's last invoice */
				lastInvoiceUrl?: string | null;
				/** Stripe checkout session */
				checkoutSession?: string | null;
				/** Chosen currency of the user. It is an empty string is the user has never had a plan */
				currency?: string | null;
				/** Quotas available in Icypeas */
				quotas?: {
					/** Deprecated: Not used anymore. The value is still returned for backward compatibility but has no effect: ignore it. Daily quota that was used by the SalesNav extractor. */
					daily?: number | null;
				} | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'bulkJobs.listProgress':
		| {
				/** This field lets you know if your request was successful */
				success?: boolean | null;
				/** Array of your files */
				files?: Array<{
					/** Unique ID of your file */
					file?: string | null;
					/** Information concerning the search. */
					system?: {
						/** ISO String Date representing the creation date of the search. */
						createdAt?: string | null;
						/** ISO String Date representing the last modification date of the search. */
						modifiedAt?: string | null;
					} | null;
					/** Name of your file */
					name?: string | null;
					/** Number of found items in your bulk search */
					found?: number | null;
					/** Number of items that are already processed */
					done?: number | null;
					/** Number of items that you have cancelled */
					aborted?: number | null;
					/** Number of items that have been cancelled by the system because you do not have enough credits */
					'credits-missing'?: number | null;
					/** Number of items that are currently in progress */
					'in-progress'?: number | null;
					/** Number of items that cannot be analyzed because they are invalid (missing data, ...) */
					'bad-input'?: number | null;
					/** Total number of items in your bulk search */
					total?: number | null;
					/** Set to true when the bulk search has been entirely processed */
					finished?: boolean | null;
					/** Task for the bulk search (email-verification, domain-search, ...) */
					task?: string | null;
					/** Exposed for internal use only, please do not use */
					generationInProgress?: boolean | null;
					/** Exposed for internal use only, please do not use */
					exported?: boolean | null;
				}> | null;
				/** Array used to paginate your files, it is this item you need to pass in your requests if you want to paginate further */
				sorts?: Array<
					| Array<number | string>
					| {
							/** Unix timestamp */
							creationDate?: number | null;
					  }
				> | null;
				/** Total number of bulk searches */
				total?: number | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'bulkJobs.start':
		| {
				/** This field lets you know if your request was successful */
				success?: boolean | null;
				/** The status of the bulk search. */
				status?: string | null;
				/** The new file's id. */
				file?: string | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'companies.count':
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The number of companies */
				total?: number | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'companies.find':
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The number of companies */
				total?: number | null;
				/** This is used if you want to retrieve more companies than the first page. */
				pagination?: {
					/** Token to request the next page. Valid 15 minutes from this response: request the next page before it expires. */
					token?: string | null;
					/** The number of companies returned per page */
					size?: number | null;
				} | null;
				/** An array containing the companies information */
				leads?: Array<{
					/** Icypeas unique identifier. */
					_id?: string | null;
					/** Company name */
					name?: string | null;
					/** LinkedIn company URL. */
					url?: string | null;
					/** LinkedIn company URN. */
					urn?: string | null;
					/** Company website */
					website?: string | null;
					/** Main phone number given by the company (unnormalized, we keep what was given) */
					phone?: string | null;
					/** Company industry */
					industry?: string | null;
					/** Company founded year (-1 when not known) */
					foundedYear?: number | null;
					/** Company specialties */
					specialties?: Array<{
						/** Data value. */
						value?: string | null;
					}> | null;
					/** LinkedIn ID (the `my-linkedin-id` in https://linkedin.com/company/my-linkedin-id). */
					lid?: string | null;
					/** Company description. */
					description?: string | null;
					/** Company image URL. */
					pictureUrl?: string | null;
					/** Company legal form (LLC, SAS, SARL, GmbH, ...) */
					type?: string | null;
					/** Company headquarters address */
					address?: string | null;
					/** Number of employees (-1 when not known). */
					numberOfEmployees?: number | null;
					/** Declarative headcount range (e.g. 1-10 or 50-100) */
					headcountRange?: string | null;
					/** Estimated revenue */
					estimatedRevenuRange?: {
						/** Estimation of max revenue */
						estimatedMaxRevenue?: {
							/** Amount */
							amount?: number | null;
							/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
							unit?: string | null;
							/** Amount currency (three letters) */
							currency?: string | null;
						} | null;
						/** Estimation of min revenue */
						estimatedMinRevenue?: {
							/** Amount */
							amount?: number | null;
							/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
							unit?: string | null;
							/** Amount currency (three letters) */
							currency?: string | null;
						} | null;
					} | null;
					/** When the revenue is known (because the company has to disclose it, for instance) */
					revenue?: {
						/** Amount */
						amount?: number | null;
						/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
						unit?: string | null;
						/** Amount currency (three letters) */
						currency?: string | null;
					} | null;
					/** Employee growth over the year */
					employeeGrowth?: Array<{
						/** employee growth for a given timespan */
						growth?: {
							/** Employee growth percentage */
							percentage?: number | null;
							/** Time span (SIX_MONTHS, YEAR, TWO_YEAR, ...) */
							timespan?: string | null;
						} | null;
					}> | null;
				}> | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'companies.scrape':
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The id of the search item (if you need to fetch the result later using the dedicated route) */
				searchId?: string | null;
				/** FOUND because the profile has been found */
				status?: string | null;
				/** The company */
				result?: {
					/** Icypeas unique identifier. */
					id?: string | null;
					/** Company name */
					name?: string | null;
					/** LinkedIn company URL. */
					url?: string | null;
					/** LinkedIn company URN. */
					urn?: string | null;
					/** Company website */
					website?: string | null;
					/** Main phone number given by the company (unnormalized, we keep what was given) */
					phone?: string | null;
					/** Company slogan */
					slogan?: string | null;
					/** Company industry */
					industry?: string | null;
					/** Company founded year (-1 when not known) */
					foundedYear?: number | null;
					/** Company specialties */
					specialties?: Array<{
						/** Data value. */
						value?: string | null;
					}> | null;
					/** LinkedIn ID (the `my-linkedin-id` in https://linkedin.com/company/my-linkedin-id). */
					lid?: string | null;
					/** Company description. */
					description?: string | null;
					/** Company image URL. */
					pictureUrl?: string | null;
					/** Company legal form (LLC, SAS, SARL, GmbH, ...) */
					type?: string | null;
					/** Address information. */
					address?: {
						/** Street address. */
						streetAddress?: string | null;
						/** Address locality. */
						addressLocality?: string | null;
						/** Address region. */
						addressRegion?: string | null;
						/** Postal code. */
						postalCode?: string | null;
						/** Address country. */
						addressCountry?: string | null;
						/** Address country code (ISO Alpha 2 or UNK). */
						addressCountryCode?: string | null;
					} | null;
					/** Indicates if the company has been deleted. */
					deleted?: boolean | null;
					/** Number of employees (-1 when not known). */
					numberOfEmployees?: number | null;
					/** Declarative headcount range (e.g. 1-10 or 50-100) */
					headcountRange?: string | null;
					/** Estimated revenue */
					estimatedRevenuRange?: {
						/** Estimation of max revenue */
						estimatedMaxRevenue?: {
							/** Amount */
							amount?: number | null;
							/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
							unit?: string | null;
							/** Amount currency (three letters) */
							currency?: string | null;
						} | null;
						/** Estimation of min revenue */
						estimatedMinRevenue?: {
							/** Amount */
							amount?: number | null;
							/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
							unit?: string | null;
							/** Amount currency (three letters) */
							currency?: string | null;
						} | null;
					} | null;
					/** When the revenue is known (because the company has to disclose it, for instance) */
					revenue?: {
						/** Amount */
						amount?: number | null;
						/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
						unit?: string | null;
						/** Amount currency (three letters) */
						currency?: string | null;
					} | null;
					/** Employee growth over the year */
					employeeGrowth?: Array<{
						/** employee growth for a given timespan */
						growth?: {
							/** Employee growth percentage */
							percentage?: number | null;
							/** Time span (SIX_MONTHS, YEAR, TWO_YEAR, ...) */
							timespan?: string | null;
						} | null;
					}> | null;
				} | null;
		  }
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The id of the search item (if you need to fetch the result later using the dedicated route) */
				searchId?: string | null;
				/** NOT_FOUND because the company was not found */
				status?: string | null;
				/** The field is null */
				result?: Record<string, IcypeasJsonValue> | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'companyUrls.find':
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The id of the search item (if you need to fetch the result later using the dedicated route) */
				searchId?: string | null;
				/** FOUND because the company has been found */
				status?: string | null;
				/** The company URL */
				result?: string | null;
		  }
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The id of the search item (if you need to fetch the result later using the dedicated route) */
				searchId?: string | null;
				/** NOT_FOUND because the company was not found */
				status?: string | null;
				/** The field is an empty string */
				result?: string | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'emails.reverseLookup':
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The id of the search item (if you need to fetch the result later using the dedicated route) */
				searchId?: string | null;
				/** FOUND because the profile URL was found */
				status?: string | null;
				/** The profile URL */
				result?: string | null;
		  }
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The id of the search item (if you need to fetch the result later using the dedicated route) */
				searchId?: string | null;
				/** NOT_FOUND because nothing was found */
				status?: string | null;
				/** An empty string, because nothing was found */
				result?: string | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'emails.reverseLookupMany':
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				data?: Array<{
					/** The id of the search item (if you need to fetch the result later using the dedicated route) */
					searchId?: string | null;
					/** FOUND if the profile URL was found. NOT_FOUND otherwise */
					status?: string | null;
					/** The profile URL (if FOUND). An empty string otherwise */
					result?: string | null;
				}> | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'emails.search':
		| {
				/** true means that your search has been taken into account */
				success?: boolean | null;
				/** Information about your search */
				item?: {
					/** Search id to follow its progression */
					_id?: string | null;
					/** Status of this search (NONE right after creation). See the Result statuses page. */
					status?: string | null;
				} | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'emails.searchByDomain':
		| {
				/** true means that your search has been taken into account */
				success?: boolean | null;
				/** Information about your search */
				item?: {
					/** Search id to follow its progression */
					_id?: string | null;
					/** Status of this search (NONE right after creation). See the Result statuses page. */
					status?: string | null;
				} | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'emails.verify':
		| {
				/** true means that your search has been taken into account */
				success?: boolean | null;
				/** Information about your search */
				item?: {
					/** Search id to follow its progression */
					_id?: string | null;
					/** Status of this search (NONE right after creation). See the Result statuses page. */
					status?: string | null;
				} | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'people.count':
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The number of people */
				total?: number | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'people.find':
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The number of people */
				total?: number | null;
				/** This is used if you want to retrieve more people than the first page. */
				pagination?: {
					/** Token to request the next page. Valid 15 minutes from this response: request the next page before it expires. */
					token?: string | null;
					/** The number of people returned per page */
					size?: number | null;
				} | null;
				/** An array containing the people information */
				leads?: Array<{
					/** The firstname of the lead */
					firstname?: string | null;
					/** The lastname of the lead */
					lastname?: string | null;
					/** A brief summary or description of the lead's professional identity or role */
					headline?: string | null;
					/** Detailed information about the lead's background, experience, and accomplishments */
					description?: string | null;
					/** The URL to the lead's LinkedIn profile */
					profileUrl?: string | null;
					/** The title of the lead's most recent job position */
					lastJobTitle?: string | null;
					/** A more detailed description about his/her most recent position */
					lastJobDescription?: string | null;
					/** The start date of the lead's most recent job position */
					lastJobStartDate?: string | null;
					/** The geographical location or address associated with the lead */
					address?: string | null;
					/** The name of the company where the lead was most recently employed */
					lastCompanyName?: string | null;
					/** The unique identifier (URN) of the most recent company on LinkedIn */
					lastCompanyUrn?: string | null;
					/** The URL to the LinkedIn page of the lead's most recent company */
					lastCompanyUrl?: string | null;
					/** The website address of the lead's most recent company */
					lastCompanyWebsite?: string | null;
					/** A brief description or overview of the lead's most recent company */
					lastCompanyDescription?: string | null;
					/** The number of employees inside the lead's most recent company */
					lastCompanySize?: number | null;
					/** The industry in which the lead's most recent company operates */
					lastCompanyIndustry?: string | null;
					/** The geographical location or address of the lead's most recent company */
					lastCompanyAddress?: string | null;
				}> | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'phones.search':
		| {
				/** true when the search ran. false when the phone search service was unavailable: nothing is charged and you can retry. */
				success?: boolean | null;
				/** FOUND if at least one phone number was found. NOT_FOUND otherwise. */
				status?: string | null;
				/** The phone numbers found. Several numbers can be returned, the first one is always the best candidate. Most are in the international E.164 format (`+33600000000`), but a number that cannot be converted is returned in its local form. Empty when nothing is found. */
				phones?: Array<IcypeasJsonValue> | null;
				/** The id of the search item (if you need to fetch the result later using the dedicated route). */
				searchId?: string | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'phones.searchMany':
		| {
				/** true when the search ran. */
				success?: boolean | null;
				/** One result per item, in the same order as the data you sent. */
				data?: Array<{
					/** FOUND if at least one phone number was found. NOT_FOUND otherwise. */
					status?: string | null;
					/** The phone numbers found. Several numbers can be returned, the first one is always the best candidate. Most are in the international E.164 format (`+33600000000`), but a number that cannot be converted is returned in its local form. Empty when nothing is found. */
					phones?: Array<IcypeasJsonValue> | null;
					/** The id of the search item (if you need to fetch the result later using the dedicated route). */
					searchId?: string | null;
				}> | null;
		  }
		| {
				/** false because the phone search service was unavailable. */
				success?: boolean | null;
				/** An empty array. */
				data?: Array<IcypeasJsonValue> | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'profileUrls.find':
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The id of the search item (if you need to fetch the result later using the dedicated route) */
				searchId?: string | null;
				/** FOUND because the profile has been found */
				status?: string | null;
				/** The profile URL */
				result?: string | null;
		  }
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The id of the search item (if you need to fetch the result later using the dedicated route) */
				searchId?: string | null;
				/** NOT_FOUND because the profile was not found */
				status?: string | null;
				/** The field is an empty string */
				result?: string | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'profiles.scrape':
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The id of the search item (if you need to fetch the result later using the dedicated route) */
				searchId?: string | null;
				/** FOUND because the profile has been found */
				status?: string | null;
				/** The profile */
				result?: {
					/** Icypeas unique identifier. */
					id?: string | null;
					/** First name. */
					firstname?: string | null;
					/** Last name. */
					lastname?: string | null;
					/** Number of connections. */
					numOfConnections?: number | null;
					/** Profile headline. */
					headline?: string | null;
					/** Profile URL. */
					url?: string | null;
					/** Contact information. */
					ContactInfo?: {
						/** Phone number. */
						phoneNumber?: string | null;
						/** Email address. */
						linkedinEmail?: string | null;
					} | null;
					/** Skills. */
					skills?: Array<{
						/** Data value. */
						value?: string | null;
					}> | null;
					/** Languages. */
					languages?: Array<{
						/** Data value. */
						value?: string | null;
						/** Data normalized (country code, language code, etc.). */
						norm?: string | null;
					}> | null;
					/** LinkedIn ID (the `my-linkedin-id` in https://linkedin.com/in/my-linkedin-id). */
					lid?: string | null;
					/** Email address. */
					linkedinEmail?: string | null;
					/** Profile description. */
					description?: string | null;
					/** Address information. */
					address?: {
						/** Street address. */
						streetAddress?: string | null;
						/** Address locality. */
						addressLocality?: string | null;
						/** Address region. */
						addressRegion?: string | null;
						/** Postal code. */
						postalCode?: string | null;
						/** Address country. */
						addressCountry?: string | null;
						/** Address country code (ISO Alpha 2 or UNK). */
						addressCountryCode?: string | null;
					} | null;
					/** Education history. */
					educations?: Array<{
						/** Fields of study. */
						fieldsOfStudy?: Array<{
							/** Data value. */
							value?: string | null;
						}> | null;
						/** URN of the school */
						urn?: string | null;
						/** School name. */
						name?: string | null;
						/** Degree earned. */
						degree?: string | null;
						/** Start date (ISO 8601 format). */
						startDate?: string | null;
						/** End date (ISO 8601 format). */
						endDate?: string | null;
						/** Additional school information. (if the education is still in progress this will be 0) */
						schoolInformation?: string | null;
					}> | null;
					/** Work experience. */
					worksFor?: Array<{
						/** Organization name. */
						name?: string | null;
						/** Organization location. */
						location?: string | null;
						/** LinkedIn ID of the company. */
						lid?: string | null;
						/** URN of the organization entry. */
						urn?: string | null;
						/** Start date (ISO 8601 format). */
						startDate?: string | null;
						/** End date (ISO 8601 format). If the */
						endDate?: string | null;
						/** Job description. */
						description?: string | null;
						/** Job title. */
						jobTitle?: string | null;
						/** Company data for this experience, when the organization is matched to a company page. Same fields as the company scraper result (see Company scraper), with the identifier returned as `_id`. Fields that are not known are omitted. */
						company?: {
							/** Icypeas unique identifier. */
							_id?: string | null;
							/** Company name */
							name?: string | null;
							/** LinkedIn company URL. */
							url?: string | null;
							/** LinkedIn company URN. */
							urn?: string | null;
							/** Company website */
							website?: string | null;
							/** Main phone number given by the company (unnormalized, we keep what was given) */
							phone?: string | null;
							/** Company slogan */
							slogan?: string | null;
							/** Company industry */
							industry?: string | null;
							/** Company founded year (-1 when not known) */
							foundedYear?: number | null;
							/** Company specialties */
							specialties?: Array<{
								/** Data value. */
								value?: string | null;
							}> | null;
							/** LinkedIn ID (the `my-linkedin-id` in https://linkedin.com/company/my-linkedin-id). */
							lid?: string | null;
							/** Company description. */
							description?: string | null;
							/** Company image URL. */
							pictureUrl?: string | null;
							/** Company legal form (LLC, SAS, SARL, GmbH, ...) */
							type?: string | null;
							/** Address information. */
							address?: {
								/** Street address. */
								streetAddress?: string | null;
								/** Address locality. */
								addressLocality?: string | null;
								/** Address region. */
								addressRegion?: string | null;
								/** Postal code. */
								postalCode?: string | null;
								/** Address country. */
								addressCountry?: string | null;
								/** Address country code (ISO Alpha 2 or UNK). */
								addressCountryCode?: string | null;
							} | null;
							/** Indicates if the company has been deleted. */
							deleted?: boolean | null;
							/** Number of employees (-1 when not known). */
							numberOfEmployees?: number | null;
							/** Declarative headcount range (e.g. 1-10 or 50-100) */
							headcountRange?: string | null;
							/** Estimated revenue */
							estimatedRevenuRange?: {
								/** Estimation of max revenue */
								estimatedMaxRevenue?: {
									/** Amount */
									amount?: number | null;
									/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
									unit?: string | null;
									/** Amount currency (three letters) */
									currency?: string | null;
								} | null;
								/** Estimation of min revenue */
								estimatedMinRevenue?: {
									/** Amount */
									amount?: number | null;
									/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
									unit?: string | null;
									/** Amount currency (three letters) */
									currency?: string | null;
								} | null;
							} | null;
							/** When the revenue is known (because the company has to disclose it, for instance) */
							revenue?: {
								/** Amount */
								amount?: number | null;
								/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
								unit?: string | null;
								/** Amount currency (three letters) */
								currency?: string | null;
							} | null;
							/** Employee growth over the year */
							employeeGrowth?: Array<{
								/** employee growth for a given timespan */
								growth?: {
									/** Employee growth percentage */
									percentage?: number | null;
									/** Time span (SIX_MONTHS, YEAR, TWO_YEAR, ...) */
									timespan?: string | null;
								} | null;
							}> | null;
						} | null;
					}> | null;
					/** Alumni of organizations. */
					alumniOf?: Array<{
						/** Organization name. */
						name?: string | null;
						/** Organization location. */
						location?: string | null;
						/** LinkedIn ID of the company. */
						lid?: string | null;
						/** URN of the organization entry. */
						urn?: string | null;
						/** Start date (ISO 8601 format). */
						startDate?: string | null;
						/** End date (ISO 8601 format). If the */
						endDate?: string | null;
						/** Job description. */
						description?: string | null;
						/** Job title. */
						jobTitle?: string | null;
						/** Company data for this experience, when the organization is matched to a company page. Same fields as the company scraper result (see Company scraper), with the identifier returned as `_id`. Fields that are not known are omitted. */
						company?: {
							/** Icypeas unique identifier. */
							_id?: string | null;
							/** Company name */
							name?: string | null;
							/** LinkedIn company URL. */
							url?: string | null;
							/** LinkedIn company URN. */
							urn?: string | null;
							/** Company website */
							website?: string | null;
							/** Main phone number given by the company (unnormalized, we keep what was given) */
							phone?: string | null;
							/** Company slogan */
							slogan?: string | null;
							/** Company industry */
							industry?: string | null;
							/** Company founded year (-1 when not known) */
							foundedYear?: number | null;
							/** Company specialties */
							specialties?: Array<{
								/** Data value. */
								value?: string | null;
							}> | null;
							/** LinkedIn ID (the `my-linkedin-id` in https://linkedin.com/company/my-linkedin-id). */
							lid?: string | null;
							/** Company description. */
							description?: string | null;
							/** Company image URL. */
							pictureUrl?: string | null;
							/** Company legal form (LLC, SAS, SARL, GmbH, ...) */
							type?: string | null;
							/** Address information. */
							address?: {
								/** Street address. */
								streetAddress?: string | null;
								/** Address locality. */
								addressLocality?: string | null;
								/** Address region. */
								addressRegion?: string | null;
								/** Postal code. */
								postalCode?: string | null;
								/** Address country. */
								addressCountry?: string | null;
								/** Address country code (ISO Alpha 2 or UNK). */
								addressCountryCode?: string | null;
							} | null;
							/** Indicates if the company has been deleted. */
							deleted?: boolean | null;
							/** Number of employees (-1 when not known). */
							numberOfEmployees?: number | null;
							/** Declarative headcount range (e.g. 1-10 or 50-100) */
							headcountRange?: string | null;
							/** Estimated revenue */
							estimatedRevenuRange?: {
								/** Estimation of max revenue */
								estimatedMaxRevenue?: {
									/** Amount */
									amount?: number | null;
									/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
									unit?: string | null;
									/** Amount currency (three letters) */
									currency?: string | null;
								} | null;
								/** Estimation of min revenue */
								estimatedMinRevenue?: {
									/** Amount */
									amount?: number | null;
									/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
									unit?: string | null;
									/** Amount currency (three letters) */
									currency?: string | null;
								} | null;
							} | null;
							/** When the revenue is known (because the company has to disclose it, for instance) */
							revenue?: {
								/** Amount */
								amount?: number | null;
								/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
								unit?: string | null;
								/** Amount currency (three letters) */
								currency?: string | null;
							} | null;
							/** Employee growth over the year */
							employeeGrowth?: Array<{
								/** employee growth for a given timespan */
								growth?: {
									/** Employee growth percentage */
									percentage?: number | null;
									/** Time span (SIX_MONTHS, YEAR, TWO_YEAR, ...) */
									timespan?: string | null;
								} | null;
							}> | null;
						} | null;
					}> | null;
					/** Volunteering experiences. */
					volunteeringExperiences?: Array<{
						/** Organization name. */
						name?: string | null;
						/** Organization location. */
						location?: string | null;
						/** LinkedIn ID of the company. */
						lid?: string | null;
						/** URN of the organization entry. */
						urn?: string | null;
						/** Start date (ISO 8601 format). */
						startDate?: string | null;
						/** End date (ISO 8601 format). If the */
						endDate?: string | null;
						/** Job description. */
						description?: string | null;
						/** Job title. */
						jobTitle?: string | null;
						/** Company data for this experience, when the organization is matched to a company page. Same fields as the company scraper result (see Company scraper), with the identifier returned as `_id`. Fields that are not known are omitted. */
						company?: {
							/** Icypeas unique identifier. */
							_id?: string | null;
							/** Company name */
							name?: string | null;
							/** LinkedIn company URL. */
							url?: string | null;
							/** LinkedIn company URN. */
							urn?: string | null;
							/** Company website */
							website?: string | null;
							/** Main phone number given by the company (unnormalized, we keep what was given) */
							phone?: string | null;
							/** Company slogan */
							slogan?: string | null;
							/** Company industry */
							industry?: string | null;
							/** Company founded year (-1 when not known) */
							foundedYear?: number | null;
							/** Company specialties */
							specialties?: Array<{
								/** Data value. */
								value?: string | null;
							}> | null;
							/** LinkedIn ID (the `my-linkedin-id` in https://linkedin.com/company/my-linkedin-id). */
							lid?: string | null;
							/** Company description. */
							description?: string | null;
							/** Company image URL. */
							pictureUrl?: string | null;
							/** Company legal form (LLC, SAS, SARL, GmbH, ...) */
							type?: string | null;
							/** Address information. */
							address?: {
								/** Street address. */
								streetAddress?: string | null;
								/** Address locality. */
								addressLocality?: string | null;
								/** Address region. */
								addressRegion?: string | null;
								/** Postal code. */
								postalCode?: string | null;
								/** Address country. */
								addressCountry?: string | null;
								/** Address country code (ISO Alpha 2 or UNK). */
								addressCountryCode?: string | null;
							} | null;
							/** Indicates if the company has been deleted. */
							deleted?: boolean | null;
							/** Number of employees (-1 when not known). */
							numberOfEmployees?: number | null;
							/** Declarative headcount range (e.g. 1-10 or 50-100) */
							headcountRange?: string | null;
							/** Estimated revenue */
							estimatedRevenuRange?: {
								/** Estimation of max revenue */
								estimatedMaxRevenue?: {
									/** Amount */
									amount?: number | null;
									/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
									unit?: string | null;
									/** Amount currency (three letters) */
									currency?: string | null;
								} | null;
								/** Estimation of min revenue */
								estimatedMinRevenue?: {
									/** Amount */
									amount?: number | null;
									/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
									unit?: string | null;
									/** Amount currency (three letters) */
									currency?: string | null;
								} | null;
							} | null;
							/** When the revenue is known (because the company has to disclose it, for instance) */
							revenue?: {
								/** Amount */
								amount?: number | null;
								/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
								unit?: string | null;
								/** Amount currency (three letters) */
								currency?: string | null;
							} | null;
							/** Employee growth over the year */
							employeeGrowth?: Array<{
								/** employee growth for a given timespan */
								growth?: {
									/** Employee growth percentage */
									percentage?: number | null;
									/** Time span (SIX_MONTHS, YEAR, TWO_YEAR, ...) */
									timespan?: string | null;
								} | null;
							}> | null;
						} | null;
					}> | null;
					/** Indicates if the profile is open to connections. */
					openProfile?: boolean | null;
					/** Indicates if the profile has been deleted. */
					deleted?: boolean | null;
				} | null;
		  }
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				/** The id of the search item (if you need to fetch the result later using the dedicated route) */
				searchId?: string | null;
				/** NOT_FOUND because the profile was not found */
				status?: string | null;
				/** The field is null */
				result?: Record<string, IcypeasJsonValue> | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'results.list':
		| {
				/** This field lets you know if your request was successful */
				success?: boolean | null;
				/** Array of results */
				items?: Array<{
					/** Name of the search ('__icypeas__individual' if it is a single search). */
					name?: string | null;
					/** User ID of the user linked to this search. */
					user?: string | null;
					/** File id when it is a bulk search */
					file?: string | null;
					/** Object containing the results of your search. */
					results?: {
						/** First name found during the search, if any. */
						firstname?: string | null;
						/** Last name found during the search, if any. */
						lastname?: string | null;
						/** Concatenation of the user's first and last names, if any. */
						fullname?: string | null;
						/** Array of the found email addresses. */
						emails?: Array<{
							/** Email address found during the search. */
							email?: string | null;
							/** How sure Icypeas is that this address exists: ultra_sure, very_sure, probable, undeliverable or not_found. See the Email certainty page. */
							certainty?: string | null;
							/** Who hosts the mailbox (google, microsoft, ovh…). See the MX providers page. */
							mxProvider?: string | null;
							/** Array of MX records. Those are strings */
							mxRecords?: Array<IcypeasJsonValue> | null;
						}> | null;
						/** Currently empty. */
						phones?: Array<IcypeasJsonValue> | null;
						/** Currently empty. */
						saasServices?: Array<IcypeasJsonValue> | null;
					} | null;
					/** If in bulk search mode, it is the row of the file it was in. */
					order?: number | null;
					/** Status of this search. */
					status?: string | null;
					/** Information concerning the search. */
					system?: {
						/** ISO String Date representing the creation date of the search. */
						createdAt?: string | null;
						/** ISO String Date representing the last modification date of the search. */
						modifiedAt?: string | null;
					} | null;
					/** Custom data that were passed when running either the bulk search or the single search */
					userData?: {
						/** Custom webhook URL that will be called for this search (the field is empty if no URL has been passed when running the single/bulk search) */
						webhookUrl?: string | null;
						/** Custom id provided by the user (the field is empty if not custom id was passed when running the single/bulk search) */
						externalId?: string | null;
					} | null;
					/** ID of the search. */
					_id?: string | null;
				}> | null;
				/** Total number of results */
				total?: number | null;
				/** Array used to paginate your files, it is this item you need to pass to your requests to fetch the next page */
				sorts?: Array<Array<number | string>> | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'scrapes.lookupMany':
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				data?: Array<{
					/** The id of each search item (if you need to fetch the result later using the dedicated route) */
					searchId?: string | null;
					/** FOUND when the company was found & NOT_FOUND when not */
					status?: string | null;
					/** The company or null if no company was found */
					result?: {
						/** Icypeas unique identifier. */
						id?: string | null;
						/** Company name */
						name?: string | null;
						/** LinkedIn company URL. */
						url?: string | null;
						/** LinkedIn company URN. */
						urn?: string | null;
						/** Company website */
						website?: string | null;
						/** Main phone number given by the company (unnormalized, we keep what was given) */
						phone?: string | null;
						/** Company slogan */
						slogan?: string | null;
						/** Company industry */
						industry?: string | null;
						/** Company founded year (-1 when not known) */
						foundedYear?: number | null;
						/** Company specialties */
						specialties?: Array<{
							/** Data value. */
							value?: string | null;
						}> | null;
						/** LinkedIn ID (the `my-linkedin-id` in https://linkedin.com/company/my-linkedin-id). */
						lid?: string | null;
						/** Company description. */
						description?: string | null;
						/** Company image URL. */
						pictureUrl?: string | null;
						/** Company legal form (LLC, SAS, SARL, GmbH, ...) */
						type?: string | null;
						/** Address information. */
						address?: {
							/** Street address. */
							streetAddress?: string | null;
							/** Address locality. */
							addressLocality?: string | null;
							/** Address region. */
							addressRegion?: string | null;
							/** Postal code. */
							postalCode?: string | null;
							/** Address country. */
							addressCountry?: string | null;
							/** Address country code (ISO Alpha 2 or UNK). */
							addressCountryCode?: string | null;
						} | null;
						/** Indicates if the company has been deleted. */
						deleted?: boolean | null;
						/** Number of employees (-1 when not known). */
						numberOfEmployees?: number | null;
						/** Declarative headcount range (e.g. 1-10 or 50-100) */
						headcountRange?: string | null;
						/** Estimated revenue */
						estimatedRevenuRange?: {
							/** Estimation of max revenue */
							estimatedMaxRevenue?: {
								/** Amount */
								amount?: number | null;
								/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
								unit?: string | null;
								/** Amount currency (three letters) */
								currency?: string | null;
							} | null;
							/** Estimation of min revenue */
							estimatedMinRevenue?: {
								/** Amount */
								amount?: number | null;
								/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
								unit?: string | null;
								/** Amount currency (three letters) */
								currency?: string | null;
							} | null;
						} | null;
						/** When the revenue is known (because the company has to disclose it, for instance) */
						revenue?: {
							/** Amount */
							amount?: number | null;
							/** Amount unit (BILLION, MILLION, THOUSAND, ...) */
							unit?: string | null;
							/** Amount currency (three letters) */
							currency?: string | null;
						} | null;
						/** Employee growth over the year */
						employeeGrowth?: Array<{
							/** employee growth for a given timespan */
							growth?: {
								/** Employee growth percentage */
								percentage?: number | null;
								/** Time span (SIX_MONTHS, YEAR, TWO_YEAR, ...) */
								timespan?: string | null;
							} | null;
						}> | null;
					} | null;
				}> | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
	'urls.findMany':
		| {
				/** true means that your search succeeded (no error was raised on our side) */
				success?: boolean | null;
				data?: Array<{
					/** The id of each search item (if you need to fetch the result later using the dedicated route) */
					searchId?: string | null;
					/** FOUND when the company was found & NOT_FOUND when not */
					status?: string | null;
					/** The company URL or an empty string is the company page is not found */
					result?: string | null;
				}> | null;
		  }
		| {
				success?: boolean | null;
				validationErrors?: Array<{
					/** What the API expected (for example `string`). */
					expected?: IcypeasJsonValue | null;
					/** The value that was received. */
					actual?: IcypeasJsonValue | null;
					/** Validation error type, for example `required`. */
					type?: string | null;
					/** The field in error. */
					field?: string | null;
					/** Stable machine-readable code, for example `validation_required`. */
					message?: string | null;
				}> | null;
		  };
};
