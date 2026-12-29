// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Company = {
	name?: string | null;
	url?: string | null;
	logoUrl?: string | null;
	size?: string | null;
	industry?: string | null;
	city?: string | null;
	country?: string | null;
};
export type Location = {
	city?: string | null;
	region?: string | null;
	postalCode?: string | null;
	countryCode?: string | null;
};
export type Salary = {
	minimum?: number | null;
	maximum?: number | null;
	median?: number | null;
	currency?: string | null;
	estimated?: boolean | null;
};
export type XingInputs = {
	'xing.getJob': {
		jobId: string | number;
	};
	'xing.searchJobs': {
		query?: string;
		location?: string;
		employmentType?:
			| 'full_time'
			| 'part_time'
			| 'self_employed'
			| 'student'
			| 'seasonal'
			| 'temporary'
			| 'volunteer';
		careerLevel?:
			| 'student_intern'
			| 'entry_level'
			| 'professional'
			| 'manager'
			| 'executive'
			| 'senior_executive';
		remote?: 'remote' | 'hybrid' | 'on_site';
		cursor?: string;
	};
};
export type XingOutputs = {
	'xing.getJob': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		job?: {
			id?: string | null;
			slug?: string | null;
			url?: string | null;
			title?: string | null;
			company?: Company | null;
			location?: Location | null;
			locations?: Array<Location> | null;
			employmentType?: string | null;
			salary?: Salary | null;
			highlights?: Array<string> | null;
			applyUrl?: string | null;
			externalListing?: boolean | null;
			topJob?: boolean | null;
			postedAt?: string | null;
			activeUntil?: string | null;
			description?: string | null;
			sections?: Array<{
				title?: string | null;
				text?: string | null;
			}> | null;
			careerLevel?: string | null;
			discipline?: string | null;
			industry?: string | null;
			remoteOptions?: Array<
				'remote' | 'hybrid' | 'on_site' | (string & {})
			> | null;
			keywords?: Array<string> | null;
			language?: string | null;
			jobCode?: string | null;
		} | null;
	}>;
	'xing.searchJobs': SocialfetchResult<{
		jobs?: Array<{
			id?: string | null;
			slug?: string | null;
			url?: string | null;
			title?: string | null;
			company?: Company | null;
			location?: Location | null;
			locations?: Array<Location> | null;
			employmentType?: string | null;
			salary?: Salary | null;
			highlights?: Array<string> | null;
			applyUrl?: string | null;
			externalListing?: boolean | null;
			topJob?: boolean | null;
			postedAt?: string | null;
			activeUntil?: string | null;
		}> | null;
		total?: number | null;
		totalIsLowerBound?: boolean | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
};
