// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Price = {
	amount?: number | null;
	currency?: string | null;
	formatted?: string | null;
};
export type PrimaryGenre = {
	id?: string | null;
	name?: string | null;
};
export type SimilarApp = {
	id?: string | null;
	name?: string | null;
	url?: string | null;
	icon?: string | null;
	developer?: {
		id?: string | null;
		name?: string | null;
		url?: string | null;
	} | null;
	rating?: number | null;
	price?: Price | null;
	free?: boolean | null;
	summary?: string | null;
	primaryGenre?: PrimaryGenre | null;
	installs?: string | null;
	ageRating?: string | null;
	inAppPurchases?: string | null;
	screenshots?: Array<string> | null;
};
export type GooglePlayInputs = {
	'googlePlay.getApp': {
		appId: string | number;
		country?: string;
		language?: string;
	};
	'googlePlay.getDeveloper': {
		developerId: string | number;
		country?: string;
		language?: string;
		cursor?: string;
	};
	'googlePlay.listCategories': Record<string, never>;
	'googlePlay.listCharts': {
		country?: string;
		language?: string;
		chart?:
			| 'top-free'
			| 'top-paid'
			| 'top-grossing'
			| 'new-free'
			| 'new-paid'
			| 'trending';
		category?: string;
		limit?: number;
	};
	'googlePlay.listLanguages': Record<string, never>;
	'googlePlay.listReviews': {
		appId: string | number;
		country?: string;
		language?: string;
		sort?: 'recent' | 'relevant' | 'rating';
		stars?: number;
		limit?: number;
		cursor?: string;
		labels?: boolean;
	};
	'googlePlay.listStorefronts': Record<string, never>;
	'googlePlay.listSuggestions': {
		query: string;
		country?: string;
		language?: string;
	};
	'googlePlay.searchApps': {
		query: string;
		country?: string;
		language?: string;
		price?: 'all' | 'free' | 'paid';
		cursor?: string;
	};
};
export type GooglePlayOutputs = {
	'googlePlay.getApp': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		storefront?: string | null;
		language?: string | null;
		app?: {
			id?: string | null;
			name?: string | null;
			url?: string | null;
			summary?: string | null;
			description?: string | null;
			icon?: string | null;
			headerImage?: string | null;
			screenshots?: Array<string> | null;
			video?: {
				url?: string | null;
				thumbnail?: string | null;
			} | null;
			developer?: {
				id?: string | null;
				name?: string | null;
				url?: string | null;
				email?: string | null;
				website?: string | null;
				address?: string | null;
				phone?: string | null;
				legalName?: string | null;
			} | null;
			privacyPolicyUrl?: string | null;
			primaryGenre?: PrimaryGenre | null;
			tags?: Array<string> | null;
			ratings?: {
				average?: number | null;
				count?: number | null;
				reviewCount?: number | null;
				histogram?: {
					'1'?: number | null;
					'2'?: number | null;
					'3'?: number | null;
					'4'?: number | null;
					'5'?: number | null;
				} | null;
			} | null;
			installs?: string | null;
			installsMin?: number | null;
			installsEstimate?: number | null;
			price?: Price | null;
			free?: boolean | null;
			inAppPurchases?: string | null;
			containsAds?: boolean | null;
			isEditorsChoice?: boolean | null;
			ageRating?: string | null;
			contentDescriptors?: string | null;
			interactiveElements?: string | null;
			chartPosition?: {
				chart?: string | null;
				rank?: number | null;
			} | null;
			version?: string | null;
			minimumAndroidVersion?: string | null;
			releasedAt?: string | null;
			updatedAt?: string | null;
			recentChanges?: string | null;
			permissions?: Array<{
				group?: string | null;
				permissions?: Array<string> | null;
			}> | null;
			dataSafety?: Array<{
				title?: string | null;
				detail?: string | null;
			}> | null;
			similarApps?: Array<SimilarApp> | null;
			moreByDeveloper?: Array<SimilarApp> | null;
		} | null;
	}>;
	'googlePlay.getDeveloper': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		storefront?: string | null;
		language?: string | null;
		developer?: {
			id?: string | null;
			name?: string | null;
			url?: string | null;
			description?: string | null;
			icon?: string | null;
			headerImage?: string | null;
		} | null;
		apps?: Array<SimilarApp> | null;
		page?: Page | null;
	}>;
	'googlePlay.listCategories': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		categories?: Array<{
			id?: string | null;
			name?: string | null;
			kind?: 'all' | 'app' | 'game' | 'kids' | (string & {}) | null;
		}> | null;
	}>;
	'googlePlay.listCharts': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		storefront?: string | null;
		language?: string | null;
		chart?:
			| 'top-free'
			| 'top-paid'
			| 'top-grossing'
			| 'new-free'
			| 'new-paid'
			| 'trending'
			| (string & {})
			| null;
		category?: string | null;
		entries?: Array<{
			rank?: number | null;
			id?: string | null;
			app?: SimilarApp | null;
		}> | null;
	}>;
	'googlePlay.listLanguages': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		languages?: Array<{
			language?: string | null;
			name?: string | null;
		}> | null;
	}>;
	'googlePlay.listReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		storefront?: string | null;
		language?: string | null;
		appId?: string | null;
		sort?: 'recent' | 'relevant' | 'rating' | (string & {}) | null;
		stars?: number | null;
		reviews?: Array<{
			id?: string | null;
			body?: string | null;
			rating?: number | null;
			postedAt?: string | null;
			helpfulCount?: number | null;
			appVersion?: string | null;
			author?: {
				name?: string | null;
				avatar?: string | null;
			} | null;
			developerReply?: {
				author?: string | null;
				body?: string | null;
				postedAt?: string | null;
			} | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: Page | null;
	}>;
	'googlePlay.listStorefronts': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		storefronts?: Array<{
			country?: string | null;
			name?: string | null;
		}> | null;
	}>;
	'googlePlay.listSuggestions': SocialfetchResult<{
		lookupStatus?: 'found' | 'no_data' | (string & {}) | null;
		storefront?: string | null;
		language?: string | null;
		query?: string | null;
		suggestions?: Array<string> | null;
	}>;
	'googlePlay.searchApps': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		storefront?: string | null;
		language?: string | null;
		query?: string | null;
		price?: 'all' | 'free' | 'paid' | (string & {}) | null;
		results?: Array<SimilarApp> | null;
		page?: Page | null;
	}>;
};
