// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Photo = {
	id?: string | null;
	url?: string | null;
	thumbnailUrl?: string | null;
	caption?: string | null;
};
export type Regular = {
	min?: number | null;
	max?: number | null;
};
export type KohlsInputs = {
	'kohls.getProductQuestions': {
		productId: string | number;
		sort?: 'newest' | 'oldest' | 'most_answered' | 'recently_answered';
		limit?: number;
		cursor?: string;
	};
	'kohls.getProductReviews': {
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
	'kohls.search': {
		query: string;
		sort?:
			| 'featured'
			| 'newest'
			| 'price_low_to_high'
			| 'price_high_to_low'
			| 'top_rated'
			| 'percent_off';
		cursor?: string;
	};
};
export type KohlsOutputs = {
	'kohls.getProductQuestions': SocialfetchResult<{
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
	'kohls.getProductReviews': SocialfetchResult<{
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
	'kohls.search': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		correctedQuery?: string | null;
		redirect?: {
			name?: string | null;
			url?: string | null;
		} | null;
		totalResults?: number | null;
		products?: Array<{
			id?: string | null;
			name?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			alternateImageUrl?: string | null;
			price?: {
				currency?: 'USD' | (string & {}) | null;
				regular?: Regular | null;
				sale?: Regular | null;
				yourPrice?: Regular | null;
				regularText?: string | null;
				regularLabel?: string | null;
				saleText?: string | null;
				saleLabel?: string | null;
				yourPriceText?: string | null;
				priceType?: string | null;
				offerCodes?: Array<string> | null;
				promotions?: Array<string> | null;
				isHidden?: boolean | null;
				hiddenText?: string | null;
			} | null;
			rating?: number | null;
			reviewCount?: number | null;
			colors?: Array<string> | null;
			swatches?: Array<{
				color?: string | null;
				imageUrl?: string | null;
			}> | null;
			variations?: string | null;
			badges?: Array<string> | null;
			seller?: string | null;
			skuIds?: Array<string> | null;
			isAvailableForShipping?: boolean | null;
			isAvailableForPickup?: boolean | null;
			isCouponEligible?: boolean | null;
		}> | null;
		facets?: Array<{
			id?: string | null;
			label?: string | null;
			values?: Array<{
				name?: string | null;
				count?: number | null;
			}> | null;
		}> | null;
		relatedSearches?: Array<string> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
			truncated?: boolean | null;
		} | null;
	}>;
};
