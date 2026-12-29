// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Children = {
	id?: string | null;
	name?: string | null;
	url?: string | null;
	productCount?: number | null;
	parentId?: string | null;
	level?: number | null;
};
export type Facet = {
	name?: string | null;
	label?: string | null;
	options?: Array<{
		value?: string | null;
		label?: string | null;
		count?: number | null;
	}> | null;
};
export type Hour = {
	monday?: string | null;
	tuesday?: string | null;
	wednesday?: string | null;
	thursday?: string | null;
	friday?: string | null;
	saturday?: string | null;
	sunday?: string | null;
};
export type Photo = {
	id?: string | null;
	url?: string | null;
	thumbnailUrl?: string | null;
	caption?: string | null;
};
export type Product = {
	id?: string | null;
	name?: string | null;
	brand?: string | null;
	url?: string | null;
	skuId?: string | null;
	imageUrl?: string | null;
	description?: string | null;
	rating?: number | null;
	reviewCount?: number | null;
	price?: number | null;
	listPrice?: number | null;
	valuePrice?: number | null;
	currency?: string | null;
	size?: string | null;
	variationType?: string | null;
	variationValue?: string | null;
	variantCount?: number | null;
	isOnSale?: boolean | null;
	isNew?: boolean | null;
	isBestseller?: boolean | null;
	isLimitedEdition?: boolean | null;
	isOnlineOnly?: boolean | null;
	isSephoraExclusive?: boolean | null;
};
export type SephoraInputs = {
	'sephora.getBrandProducts': {
		brand: string;
		sort?:
			| 'relevance'
			| 'bestselling'
			| 'top_rated'
			| 'newest'
			| 'price_high_to_low'
			| 'price_low_to_high';
		limit?: number;
		cursor?: string;
	};
	'sephora.getCategory': {
		category: string;
	};
	'sephora.getCategoryProducts': {
		category: string;
		sort?:
			| 'relevance'
			| 'bestselling'
			| 'top_rated'
			| 'newest'
			| 'price_high_to_low'
			| 'price_low_to_high';
		limit?: number;
		cursor?: string;
	};
	'sephora.getProduct': {
		productId: string | number;
		skuId?: string | number;
	};
	'sephora.getProductQuestions': {
		productId: string | number;
		sort?: 'newest' | 'oldest' | 'most_answered' | 'recently_answered';
		limit?: number;
		cursor?: string;
	};
	'sephora.getProductReviews': {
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
	'sephora.getSearchSuggestions': {
		query: string;
	};
	'sephora.getStore': {
		store: string;
	};
	'sephora.listBrands': Record<string, never>;
	'sephora.listCategories': {
		depth?: number;
	};
	'sephora.listStores': {
		country?: 'US' | 'CA';
		region?: string;
		limit?: number;
		cursor?: string;
	};
	'sephora.search': {
		query: string;
		sort?:
			| 'relevance'
			| 'bestselling'
			| 'top_rated'
			| 'newest'
			| 'price_high_to_low'
			| 'price_low_to_high';
		limit?: number;
		cursor?: string;
	};
};
export type SephoraOutputs = {
	'sephora.getBrandProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		brand?: string | null;
		totalResults?: number | null;
		products?: Array<Product> | null;
		facets?: Array<Facet> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'sephora.getCategory': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		category?: {
			id?: string | null;
			name?: string | null;
			url?: string | null;
			productCount?: number | null;
			parents?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
			children?: Array<Children> | null;
		} | null;
	}>;
	'sephora.getCategoryProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		category?: {
			id?: string | null;
			name?: string | null;
			url?: string | null;
		} | null;
		totalResults?: number | null;
		products?: Array<Product> | null;
		facets?: Array<Facet> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'sephora.getProduct': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		product?: {
			id?: string | null;
			name?: string | null;
			url?: string | null;
			brand?: {
				id?: string | null;
				name?: string | null;
				url?: string | null;
			} | null;
			category?: {
				id?: string | null;
				name?: string | null;
				url?: string | null;
			} | null;
			breadcrumbs?: Array<{
				id?: string | null;
				name?: string | null;
				url?: string | null;
			}> | null;
			rating?: number | null;
			reviewCount?: number | null;
			lovesCount?: number | null;
			description?: string | null;
			longDescription?: string | null;
			suggestedUsage?: string | null;
			currency?: string | null;
			variationType?: string | null;
			selectedSkuId?: string | null;
			skus?: Array<{
				id?: string | null;
				url?: string | null;
				size?: string | null;
				variationValue?: string | null;
				variationDescription?: string | null;
				price?: number | null;
				listPrice?: number | null;
				salePrice?: number | null;
				valuePrice?: number | null;
				priceText?: string | null;
				imageUrl?: string | null;
				imageUrls?: Array<string> | null;
				isOutOfStock?: boolean | null;
				isOnlyFewLeft?: boolean | null;
				isNew?: boolean | null;
				isLimitedEdition?: boolean | null;
				isOnlineOnly?: boolean | null;
				isSephoraExclusive?: boolean | null;
				isAppExclusive?: boolean | null;
				isMembersOnly?: boolean | null;
				isReturnable?: boolean | null;
				isPickupEligible?: boolean | null;
				isSameDayEligible?: boolean | null;
				maxPurchaseQuantity?: number | null;
				attributes?: Array<{
					name?: string | null;
					label?: string | null;
					values?: Array<string> | null;
					codes?: Array<string> | null;
				}> | null;
				ingredients?: string | null;
				disclosures?: string | null;
			}> | null;
			highlights?: Array<{
				name?: string | null;
				description?: string | null;
			}> | null;
			videos?: Array<{
				id?: string | null;
				title?: string | null;
				url?: string | null;
				imageUrl?: string | null;
			}> | null;
			reviewSummary?: {
				text?: string | null;
				pros?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
				cons?: Array<{
					name?: string | null;
					count?: number | null;
				}> | null;
			} | null;
			relatedSearches?: Array<{
				name?: string | null;
				url?: string | null;
			}> | null;
		} | null;
	}>;
	'sephora.getProductQuestions': SocialfetchResult<{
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
			answerCount?: number | null;
			helpfulCount?: number | null;
			notHelpfulCount?: number | null;
			answers?: Array<{
				id?: string | null;
				text?: string | null;
				submittedAt?: string | null;
				authorNickname?: string | null;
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
	'sephora.getProductReviews': SocialfetchResult<{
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
		} | null;
		reviews?: Array<{
			id?: string | null;
			productId?: string | null;
			rating?: number | null;
			title?: string | null;
			text?: string | null;
			submittedAt?: string | null;
			authorNickname?: string | null;
			authorLocation?: string | null;
			isRecommended?: boolean | null;
			isIncentivized?: boolean | null;
			isVerifiedPurchaser?: boolean | null;
			isStaff?: boolean | null;
			isSyndicated?: boolean | null;
			helpfulCount?: number | null;
			notHelpfulCount?: number | null;
			locale?: string | null;
			attributes?: Array<{
				id?: string | null;
				label?: string | null;
				value?: string | null;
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
	'sephora.getSearchSuggestions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		suggestions?: Array<string> | null;
		categories?: Array<{
			id?: string | null;
			name?: string | null;
			url?: string | null;
		}> | null;
		products?: Array<Product> | null;
	}>;
	'sephora.getStore': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		store?: {
			id?: string | null;
			slug?: string | null;
			name?: string | null;
			url?: string | null;
			type?: string | null;
			address?: {
				line1?: string | null;
				line2?: string | null;
				city?: string | null;
				region?: string | null;
				postalCode?: string | null;
				country?: string | null;
			} | null;
			phone?: string | null;
			latitude?: number | null;
			longitude?: number | null;
			timeZone?: string | null;
			hours?: Hour | null;
			curbsideHours?: Hour | null;
			specialHours?: Array<{
				startDate?: string | null;
				endDate?: string | null;
				hours?: string | null;
				reason?: string | null;
			}> | null;
			services?: {
				onlinePickup?: boolean | null;
				inStorePickup?: boolean | null;
				curbsidePickup?: boolean | null;
				beautyServices?: boolean | null;
				events?: boolean | null;
			} | null;
			message?: string | null;
		} | null;
	}>;
	'sephora.listBrands': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		totalBrands?: number | null;
		brands?: Array<{
			id?: string | null;
			name?: string | null;
			slug?: string | null;
			url?: string | null;
			productCount?: number | null;
		}> | null;
	}>;
	'sephora.listCategories': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		totalProducts?: number | null;
		categories?: Array<Children> | null;
	}>;
	'sephora.listStores': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		totalResults?: number | null;
		stores?: Array<{
			slug?: string | null;
			name?: string | null;
			url?: string | null;
			country?: string | null;
			region?: string | null;
			regionName?: string | null;
			isInsideKohls?: boolean | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'sephora.search': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		totalResults?: number | null;
		products?: Array<Product> | null;
		facets?: Array<Facet> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
		relatedSearches?: Array<string> | null;
	}>;
};
