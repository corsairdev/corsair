// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Follower = {
	platformUserId?: string | null;
	nodeId?: string | null;
	handle?: string | null;
	avatarUrl?: string | null;
	profileUrl?: string | null;
	accountType?: 'User' | 'Organization' | (string & {}) | null;
	siteAdmin?: boolean | null;
};
export type Page = {
	nextCursor?: string | null;
	hasMore?: boolean | null;
};
export type Repository = {
	platformRepoId?: string | null;
	nodeId?: string | null;
	name?: string | null;
	fullName?: string | null;
	owner?: {
		platformUserId?: string | null;
		handle?: string | null;
		avatarUrl?: string | null;
		profileUrl?: string | null;
		accountType?: 'User' | 'Organization' | (string & {}) | null;
	} | null;
	isPrivate?: boolean | null;
	profileUrl?: string | null;
	description?: string | null;
	isFork?: boolean | null;
	homepage?: string | null;
	language?: string | null;
	forksCount?: number | null;
	starsCount?: number | null;
	watchersCount?: number | null;
	sizeKb?: number | null;
	defaultBranch?: string | null;
	openIssuesCount?: number | null;
	topics?: Array<string> | null;
	license?: {
		key?: string | null;
		name?: string | null;
		spdxId?: string | null;
	} | null;
	archived?: boolean | null;
	disabled?: boolean | null;
	visibility?: string | null;
	pushedAt?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};
export type GithubInputs = {
	'github.getProfile': {
		handle: string;
	};
	'github.getProfileContributions': {
		handle: string;
		year?: number;
	};
	'github.getRepository': {
		url: string;
	};
	'github.listProfileActivity': {
		handle: string;
		year?: number;
		cursor?: string;
	};
	'github.listProfileFollowers': {
		handle: string;
		cursor?: string;
	};
	'github.listProfileFollowing': {
		handle: string;
		cursor?: string;
	};
	'github.listProfilePullRequests': {
		handle: string;
		since?: string;
		until?: string;
		cursor?: string;
	};
	'github.listProfileRepositories': {
		handle: string;
		cursor?: string;
		type?: 'owner' | 'all' | 'member';
		sort?: 'created' | 'updated' | 'pushed' | 'full_name';
		direction?: 'asc' | 'desc';
	};
	'github.listTrendingDevelopers': {
		language?: string;
		since?: 'daily' | 'weekly' | 'monthly';
	};
	'github.listTrendingRepositories': {
		language?: string;
		since?: 'daily' | 'weekly' | 'monthly';
		spokenLanguageCode?: string;
	};
};
export type GithubOutputs = {
	'github.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'github' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			profileUrl?: string | null;
			platformUserId?: string | null;
			nodeId?: string | null;
			accountType?: 'User' | 'Organization' | (string & {}) | null;
			company?: string | null;
			location?: string | null;
			blog?: string | null;
			email?: string | null;
			twitterUsername?: string | null;
			siteAdmin?: boolean | null;
			accountCreatedAt?: string | null;
			accountUpdatedAt?: string | null;
		} | null;
		metrics?: {
			followers?: number | null;
			following?: number | null;
			publicRepos?: number | null;
			publicGists?: number | null;
		} | null;
	}>;
	'github.getProfileContributions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		contributions?: {
			handle?: string | null;
			year?: number | null;
			totalContributions?: number | null;
			days?: Array<{
				date?: string | null;
				contributionCount?: number | null;
				color?: string | null;
				intensity?: number | null;
			}> | null;
		} | null;
	}>;
	'github.getRepository': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		repository?: Repository | null;
	}>;
	'github.listProfileActivity': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		username?: string | null;
		year?: number | null;
		month?: string | null;
		activity?: Array<{
			summary?: string | null;
			details?: Array<{
				text?: string | null;
				repository?: {
					text?: string | null;
					url?: string | null;
				} | null;
				links?: Array<{
					text?: string | null;
					url?: string | null;
				}> | null;
				language?: string | null;
				dateText?: string | null;
				dateDescription?: string | null;
			}> | null;
		}> | null;
		noActivity?: boolean | null;
		message?: string | null;
		page?: Page | null;
	}>;
	'github.listProfileFollowers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		followers?: Array<Follower> | null;
		page?: Page | null;
	}>;
	'github.listProfileFollowing': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		following?: Array<Follower> | null;
		page?: Page | null;
	}>;
	'github.listProfilePullRequests': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		pullRequests?: Array<{
			title?: string | null;
			repo?: string | null;
			number?: number | null;
			state?: string | null;
			createdAt?: string | null;
			url?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'github.listProfileRepositories': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		repositories?: Array<Repository> | null;
		page?: Page | null;
	}>;
	'github.listTrendingDevelopers': SocialfetchResult<{
		since?: 'daily' | 'weekly' | 'monthly' | (string & {}) | null;
		language?: string | null;
		developers?: Array<{
			rank?: number | null;
			handle?: string | null;
			displayName?: string | null;
			profileUrl?: string | null;
			avatarUrl?: string | null;
			popularRepository?: {
				owner?: string | null;
				repo?: string | null;
				fullName?: string | null;
				url?: string | null;
				name?: string | null;
				description?: string | null;
			} | null;
		}> | null;
		totalResults?: number | null;
	}>;
	'github.listTrendingRepositories': SocialfetchResult<{
		since?: 'daily' | 'weekly' | 'monthly' | (string & {}) | null;
		language?: string | null;
		spokenLanguageCode?: string | null;
		repositories?: Array<{
			rank?: number | null;
			owner?: string | null;
			repo?: string | null;
			fullName?: string | null;
			url?: string | null;
			description?: string | null;
			language?: string | null;
			languageColor?: string | null;
			starsCount?: number | null;
			forksCount?: number | null;
			starsToday?: number | null;
			starsTodayText?: string | null;
			builtBy?: Array<{
				username?: string | null;
				avatarUrl?: string | null;
			}> | null;
		}> | null;
		totalResults?: number | null;
	}>;
};
