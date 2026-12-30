// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Badge = {
	name?: string | null;
	label?: string | null;
	message?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	truncated?: boolean | null;
};
export type Photo = {
	id?: string | null;
	url?: string | null;
	thumbnailUrl?: string | null;
	caption?: string | null;
};
export type Price = {
	current?: number | null;
	original?: number | null;
	currency?: 'USD' | (string & {}) | null;
	unitOfMeasure?: string | null;
	dollarOff?: number | null;
	percentOff?: number | null;
	promotion?: string | null;
};
export type HomeDepotInputs = {
	'homeDepot.getProduct': {
		productId: string | number;
	};
	'homeDepot.getProductQuestions': {
		productId: string | number;
		sort?: 'newest' | 'oldest' | 'most_answered' | 'recently_answered';
		limit?: number;
		cursor?: string;
	};
	'homeDepot.getProductReviews': {
		productId: string | number;
		sort?:
			| 'newest'
			| 'oldest'
			| 'highest_rating'
			| 'lowest_rating'
			| 'most_helpful';
		rating?: number;
		limit?: number;
		cursor?: string;
		labels?: boolean;
	};
	'homeDepot.listStores': {
		zipCode: string;
		radius?: number;
		cursor?: string;
	};
	'homeDepot.search': {
		query: string;
		sort?:
			| 'best_match'
			| 'top_sellers'
			| 'price_low_to_high'
			| 'price_high_to_low'
			| 'top_rated';
		cursor?: string;
	};
};
export type HomeDepotOutputs = {
	'homeDepot.getProduct': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		product?: {
			id?: string | null;
			url?: string | null;
			name?: string | null;
			brand?: string | null;
			brandUrl?: string | null;
			modelNumber?: string | null;
			storeSku?: string | null;
			upc?: string | null;
			parentId?: string | null;
			productType?: string | null;
			description?: string | null;
			highlights?: Array<string> | null;
			bullets?: Array<string> | null;
			price?: Price | null;
			rating?: number | null;
			reviewCount?: number | null;
			images?: Array<string> | null;
			categories?: Array<string> | null;
			badges?: Array<Badge> | null;
			specifications?: Array<{
				group?: string | null;
				name?: string | null;
				value?: string | null;
			}> | null;
			keyFeatures?: Array<{
				name?: string | null;
				value?: string | null;
			}> | null;
			availability?:
				| 'IN_STOCK'
				| 'LIMITED_STOCK'
				| 'BACKORDERED'
				| 'OUT_OF_STOCK'
				| (string & {})
				| null
				| null;
			channel?: string | null;
			buyable?: boolean | null;
			discontinued?: boolean | null;
			returnPolicy?: string | null;
			quantityLimit?: number | null;
		} | null;
	}>;
	'homeDepot.getProductQuestions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		totalResults?: number | null;
		questions?: Array<{
			id?: string | null;
			productId?: string | null;
			text?: string | null;
			details?: string | null;
			submittedAt?: string | null;
			authorNickname?: string | null;
			authorLocation?: string | null;
			answerCount?: number | null;
			helpfulCount?: number | null;
			notHelpfulCount?: number | null;
			answers?: Array<{
				id?: string | null;
				text?: string | null;
				submittedAt?: string | null;
				authorNickname?: string | null;
				authorLocation?: string | null;
				isBrandAnswer?: boolean | null;
				isBestAnswer?: boolean | null;
				helpfulCount?: number | null;
				notHelpfulCount?: number | null;
			}> | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'homeDepot.getProductReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		totalResults?: number | null;
		stats?: {
			averageRating?: number | null;
			reviewCount?: number | null;
			recommendedCount?: number | null;
			notRecommendedCount?: number | null;
			ratingDistribution?: Array<{
				rating?: number | null;
				count?: number | null;
			}> | null;
			photoCount?: number | null;
			firstReviewAt?: string | null;
			lastReviewAt?: string | null;
			secondaryRatingAverages?: Array<{
				id?: string | null;
				label?: string | null;
				displayType?: 'stars' | 'slider' | (string & {}) | null | null;
				averageRating?: number | null;
				maxValue?: number | null;
				minLabel?: string | null;
				maxLabel?: string | null;
			}> | null;
		} | null;
		reviews?: Array<{
			id?: string | null;
			productId?: string | null;
			productName?: string | null;
			rating?: number | null;
			title?: string | null;
			text?: string | null;
			isRatingsOnly?: boolean | null;
			submittedAt?: string | null;
			authorNickname?: string | null;
			authorLocation?: string | null;
			isRecommended?: boolean | null;
			isIncentivized?: boolean | null;
			isVerifiedPurchaser?: boolean | null;
			isStaff?: boolean | null;
			isSyndicated?: boolean | null;
			syndicationSource?: string | null;
			helpfulCount?: number | null;
			notHelpfulCount?: number | null;
			locale?: string | null;
			secondaryRatings?: Array<{
				id?: string | null;
				label?: string | null;
				displayType?: 'stars' | 'slider' | (string & {}) | null | null;
				value?: number | null;
				maxValue?: number | null;
				valueLabel?: string | null;
				minLabel?: string | null;
				maxLabel?: string | null;
			}> | null;
			attributes?: Array<{
				id?: string | null;
				label?: string | null;
				value?: string | null;
				valueLabel?: string | null;
			}> | null;
			pros?: Array<string> | null;
			cons?: Array<string> | null;
			badges?: Array<{
				id?: string | null;
				label?: string | null;
			}> | null;
			photos?: Array<Photo> | null;
			videos?: Array<Photo> | null;
			brandResponses?: Array<{
				name?: string | null;
				text?: string | null;
				respondedAt?: string | null;
			}> | null;
			labels?: {
				question?: boolean | null;
				complaint?: boolean | null;
				purchaseIntent?: boolean | null;
				sponsored?: boolean | null;
				sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
			} | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'homeDepot.listStores': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		zipCode?: string | null;
		radius?: number | null;
		totalResults?: number | null;
		stores?: Array<{
			id?: string | null;
			name?: string | null;
			url?: string | null;
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postalCode?: string | null;
			county?: string | null;
			country?: string | null;
			latitude?: number | null;
			longitude?: number | null;
			distanceMiles?: number | null;
			phone?: string | null;
			timeZone?: string | null;
			storeType?: string | null;
			hours?: Array<{
				day?:
					| 'monday'
					| 'tuesday'
					| 'wednesday'
					| 'thursday'
					| 'friday'
					| 'saturday'
					| 'sunday'
					| (string & {})
					| null;
				open?: string | null;
				close?: string | null;
			}> | null;
			services?: Array<string> | null;
		}> | null;
		page?: Page | null;
	}>;
	'homeDepot.search': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		correctedQuery?: string | null;
		totalResults?: number | null;
		categories?: Array<string> | null;
		products?: Array<{
			id?: string | null;
			url?: string | null;
			name?: string | null;
			brand?: string | null;
			modelNumber?: string | null;
			storeSku?: string | null;
			imageUrl?: string | null;
			price?: Price | null;
			rating?: number | null;
			reviewCount?: number | null;
			badges?: Array<Badge> | null;
			categories?: Array<string> | null;
			availability?:
				| 'IN_STOCK'
				| 'LIMITED_STOCK'
				| 'BACKORDERED'
				| 'OUT_OF_STOCK'
				| (string & {})
				| null
				| null;
			channel?: string | null;
			isSponsored?: boolean | null;
		}> | null;
		page?: Page | null;
	}>;
};
