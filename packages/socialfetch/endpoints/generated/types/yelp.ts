// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Address = {
	line1?: string | null;
	line2?: string | null;
	city?: string | null;
	region?: string | null;
	postalCode?: string | null;
	country?: string | null;
	formatted?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type YelpInputs = {
	'yelp.getBusiness': {
		alias: string;
	};
	'yelp.getPhotos': {
		alias: string;
		cursor?: string;
	};
	'yelp.getReviews': {
		alias: string;
		category: 'recommended' | 'not_recommended' | 'removed';
		cursor?: string;
		labels?: boolean;
	};
	'yelp.searchBusinesses': {
		query: string;
		location: string;
		page?: number;
		sort?: 'recommended' | 'highest_rated' | 'most_reviewed';
	};
};
export type YelpOutputs = {
	'yelp.getBusiness': SocialfetchResult<{
		alias?: string | null;
		businessId?: string | null;
		name?: string | null;
		url?: string | null;
		rating?: number | null;
		reviewCount?: number | null;
		isClaimed?: boolean | null;
		isClosed?: boolean | null;
		priceRange?: string | null;
		phone?: string | null;
		website?: string | null;
		address?: Address | null;
		coordinates?: {
			latitude?: number | null;
			longitude?: number | null;
		} | null;
		categories?: Array<{
			alias?: string | null;
			title?: string | null;
		}> | null;
		openingHours?: Array<string> | null;
		amenities?: Array<{
			name?: string | null;
			value?: boolean | null;
		}> | null;
	}>;
	'yelp.getPhotos': SocialfetchResult<{
		alias?: string | null;
		businessId?: string | null;
		businessName?: string | null;
		photos?: Array<{
			photoId?: string | null;
			url?: string | null;
			thumbnail?: string | null;
			caption?: string | null;
			width?: number | null;
			height?: number | null;
			uploadedAt?: string | null;
		}> | null;
		sourceMediaCount?: number | null;
		isTruncated?: boolean | null;
		page?: Page | null;
	}>;
	'yelp.getReviews': SocialfetchResult<{
		alias?: string | null;
		category?:
			| 'recommended'
			| 'not_recommended'
			| 'removed'
			| (string & {})
			| null;
		listing?: {
			businessId?: string | null;
			businessName?: string | null;
			overallRating?: number | null;
			isClaimed?: boolean | null;
			recommendedReviewCount?: number | null;
			notRecommendedReviewCount?: number | null;
			removedReviewCount?: number | null;
			stars?: {
				five?: number | null;
				four?: number | null;
				three?: number | null;
				two?: number | null;
				one?: number | null;
			} | null;
			starsTotal?: number | null;
			starsReconciled?: boolean | null;
		} | null;
		discoveredCount?: number | null;
		reviews?: Array<{
			reviewId?: string | null;
			userId?: string | null;
			name?: string | null;
			link?: string | null;
			thumbnail?: string | null;
			address?: string | null;
			friends?: number | null;
			reviews?: number | null;
			photos?: number | null;
			eliteYear?: string | null;
			rating?: number | null;
			date?: string | null;
			text?: string | null;
			language?: string | null;
			isUpdated?: boolean | null;
			previousVersions?: Array<{
				date?: string | null;
				rating?: number | null;
				text?: string | null;
			}> | null;
			reactions?: {
				helpful?: number | null;
				thanks?: number | null;
				loveThis?: number | null;
				ohNo?: number | null;
			} | null;
			reviewPhotos?: Array<{
				link?: string | null;
				caption?: string | null;
			}> | null;
			ownerReplies?: Array<{
				comment?: string | null;
				date?: string | null;
				owner?: {
					name?: string | null;
					role?: string | null;
				} | null;
			}> | null;
			reason?: string | null;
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
	'yelp.searchBusinesses': SocialfetchResult<{
		query?: string | null;
		location?: string | null;
		sort?:
			| 'recommended'
			| 'highest_rated'
			| 'most_reviewed'
			| (string & {})
			| null;
		source?: 'yelp' | 'web_index' | (string & {}) | null;
		totalResults?: number | null;
		resolvedLocation?: string | null;
		businesses?: Array<{
			alias?: string | null;
			name?: string | null;
			url?: string | null;
			ranking?: number | null;
			rating?: number | null;
			reviewCount?: number | null;
			priceRange?: string | null;
			phone?: string | null;
			categories?: Array<{
				alias?: string | null;
				title?: string | null;
			}> | null;
			address?: Address | null;
			coordinates?: {
				latitude?: number | null;
				longitude?: number | null;
			} | null;
			photoUrl?: string | null;
			isClosed?: boolean | null;
		}> | null;
		page?: {
			page?: number | null;
			hasMore?: boolean | null;
			nextPage?: number | null;
		} | null;
	}>;
};
