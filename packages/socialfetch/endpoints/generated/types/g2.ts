// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Comparison = {
	slug?: string | null;
	name?: string | null;
	url?: string | null;
	logoUrl?: string | null;
	rating?: number | null;
	reviewCount?: number | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	truncated?: boolean | null;
};
export type Parent = {
	slug?: string | null;
	name?: string | null;
	url?: string | null;
};
export type G2Inputs = {
	'g2.getCategory': {
		slug: string;
		cursor?: string;
	};
	'g2.getProduct': {
		slug: string;
	};
	'g2.getSeller': {
		slug: string;
	};
	'g2.listCategories': Record<string, never>;
	'g2.listProductReviews': {
		slug: string;
		sort?: 'relevance' | 'recency';
		stars?: number;
		query?: string;
		cursor?: string;
	};
	'g2.listProducts': {
		limit?: number;
		cursor?: string;
	};
	'g2.listSellerProducts': {
		slug: string;
		cursor?: string;
	};
};
export type G2Outputs = {
	'g2.getCategory': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		slug?: string | null;
		kind?: 'products' | 'parent' | (string & {}) | null;
		category?: {
			slug?: string | null;
			name?: string | null;
			url?: string | null;
			description?: string | null;
			parent?: Parent | null;
			updatedAt?: string | null;
		} | null;
		totalResults?: number | null;
		products?: Array<{
			slug?: string | null;
			name?: string | null;
			url?: string | null;
			logoUrl?: string | null;
			rating?: number | null;
			reviewCount?: number | null;
			position?: number | null;
			priceRange?: {
				low?: number | null;
				high?: number | null;
				currency?: string | null;
			} | null;
			prosAndCons?: {
				pros?: Array<string> | null;
				cons?: Array<string> | null;
			} | null;
		}> | null;
		subcategories?: Array<Parent> | null;
		page?: Page | null;
	}>;
	'g2.getProduct': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		slug?: string | null;
		product?: {
			slug?: string | null;
			id?: number | null;
			name?: string | null;
			url?: string | null;
			description?: string | null;
			logoUrl?: string | null;
			websiteUrl?: string | null;
			seller?: {
				slug?: string | null;
				name?: string | null;
				url?: string | null;
			} | null;
			rating?: number | null;
			reviewCount?: number | null;
			starDistribution?: {
				five?: number | null;
				four?: number | null;
				three?: number | null;
				two?: number | null;
				one?: number | null;
			} | null;
			primaryCategory?: Parent | null;
			categories?: Array<string> | null;
			languages?: Array<string> | null;
			pricing?: Array<{
				name?: string | null;
				price?: number | null;
				currency?: string | null;
				period?: string | null;
			}> | null;
			features?: Array<{
				name?: string | null;
				features?: Array<string> | null;
			}> | null;
			prosAndCons?: {
				pros?: Array<string> | null;
				cons?: Array<string> | null;
			} | null;
			faqs?: Array<{
				question?: string | null;
				answer?: string | null;
			}> | null;
			integrationCount?: number | null;
			comparisons?: Array<Comparison> | null;
		} | null;
	}>;
	'g2.getSeller': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		slug?: string | null;
		seller?: {
			slug?: string | null;
			name?: string | null;
			url?: string | null;
			logoUrl?: string | null;
			description?: string | null;
			websiteUrl?: string | null;
			headquarters?: string | null;
			phone?: string | null;
			yearFounded?: number | null;
			ownership?: string | null;
			socialUrls?: Array<string> | null;
			rating?: number | null;
			reviewCount?: number | null;
			productCount?: number | null;
			categoryCount?: number | null;
			featuredProducts?: Array<Comparison> | null;
		} | null;
	}>;
	'g2.listCategories': SocialfetchResult<{
		totalResults?: number | null;
		categories?: Array<{
			slug?: string | null;
			name?: string | null;
			url?: string | null;
			parentName?: string | null;
		}> | null;
	}>;
	'g2.listProductReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		slug?: string | null;
		productName?: string | null;
		rating?: number | null;
		reviewCount?: number | null;
		totalResults?: number | null;
		prosAndCons?: {
			pros?: Array<{
				text?: string | null;
				mentions?: number | null;
			}> | null;
			cons?: Array<{
				text?: string | null;
				mentions?: number | null;
			}> | null;
		} | null;
		reviews?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			text?: string | null;
			answers?: Array<{
				question?: string | null;
				answer?: string | null;
			}> | null;
			rating?: number | null;
			publishedAt?: string | null;
			updatedAt?: string | null;
			author?: {
				name?: string | null;
				title?: string | null;
				companySize?: string | null;
				avatarUrl?: string | null;
			} | null;
			labels?: Array<string> | null;
			source?: string | null;
			isIncentivized?: boolean | null;
		}> | null;
		page?: Page | null;
	}>;
	'g2.listProducts': SocialfetchResult<{
		products?: Array<{
			slug?: string | null;
			url?: string | null;
			type?:
				| 'software'
				| 'hardware'
				| 'service'
				| 'suite'
				| (string & {})
				| null;
			updatedAt?: string | null;
		}> | null;
		page?: Page | null;
	}>;
	'g2.listSellerProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		slug?: string | null;
		sellerName?: string | null;
		totalResults?: number | null;
		products?: Array<{
			slug?: string | null;
			name?: string | null;
			url?: string | null;
			logoUrl?: string | null;
			rating?: number | null;
			reviewCount?: number | null;
			description?: string | null;
		}> | null;
		page?: Page | null;
	}>;
};
