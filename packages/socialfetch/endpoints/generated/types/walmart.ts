// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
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
export type Product = {
	id?: string | null;
	productId?: string | null;
	name?: string | null;
	brand?: string | null;
	url?: string | null;
	imageUrl?: string | null;
	price?: number | null;
	wasPrice?: number | null;
	priceText?: string | null;
	unitPriceText?: string | null;
	currency?: string | null;
	rating?: number | null;
	reviewCount?: number | null;
	sellerId?: string | null;
	sellerName?: string | null;
	availability?: string | null;
	additionalOfferCount?: number | null;
	isSponsored?: boolean | null;
	badges?: Array<{
		key?: string | null;
		text?: string | null;
	}> | null;
	categoryPath?: string | null;
};
export type WalmartInputs = {
	'walmart.getCategoryProducts': {
		category: string;
		sort?:
			| 'relevance'
			| 'bestselling'
			| 'top_rated'
			| 'newest'
			| 'price_high_to_low'
			| 'price_low_to_high';
		cursor?: string;
	};
	'walmart.getProduct': {
		productId: string | number;
	};
	'walmart.getProductReviews': {
		productId: string | number;
		sort?:
			| 'relevance'
			| 'newest'
			| 'oldest'
			| 'highest_rating'
			| 'lowest_rating'
			| 'most_helpful';
		rating?: number;
		cursor?: string;
		labels?: boolean;
	};
	'walmart.search': {
		query: string;
		sort?:
			| 'relevance'
			| 'bestselling'
			| 'top_rated'
			| 'newest'
			| 'price_high_to_low'
			| 'price_low_to_high';
		cursor?: string;
	};
};
export type WalmartOutputs = {
	'walmart.getCategoryProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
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
		totalResults?: number | null;
		products?: Array<Product> | null;
		sponsoredProducts?: Array<Product> | null;
		page?: Page | null;
	}>;
	'walmart.getProduct': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		product?: {
			id?: string | null;
			productId?: string | null;
			name?: string | null;
			url?: string | null;
			brand?: string | null;
			brandUrl?: string | null;
			model?: string | null;
			manufacturerProductId?: string | null;
			upc?: string | null;
			productType?: string | null;
			description?: string | null;
			longDescription?: string | null;
			highlights?: Array<{
				name?: string | null;
				value?: string | null;
			}> | null;
			specifications?: Array<{
				name?: string | null;
				value?: string | null;
			}> | null;
			imageUrls?: Array<string> | null;
			categories?: Array<{
				id?: string | null;
				name?: string | null;
				url?: string | null;
			}> | null;
			rating?: number | null;
			reviewCount?: number | null;
			currency?: string | null;
			price?: number | null;
			priceText?: string | null;
			wasPrice?: number | null;
			listPrice?: number | null;
			unitPriceText?: string | null;
			savingsText?: string | null;
			availability?: string | null;
			offerId?: string | null;
			seller?: {
				id?: string | null;
				name?: string | null;
				type?: string | null;
				url?: string | null;
				rating?: number | null;
				reviewCount?: number | null;
			} | null;
			isFulfilledByWalmart?: boolean | null;
			conditionOffers?: Array<{
				offerId?: string | null;
				condition?: string | null;
				price?: number | null;
				priceText?: string | null;
				availability?: string | null;
			}> | null;
			offerCount?: number | null;
			additionalOfferCount?: number | null;
			orderLimit?: number | null;
			returnPolicy?: string | null;
			badges?: Array<{
				key?: string | null;
				text?: string | null;
			}> | null;
			variantDimensions?: Array<{
				id?: string | null;
				name?: string | null;
				values?: Array<{
					id?: string | null;
					name?: string | null;
					availability?: string | null;
					isSelected?: boolean | null;
					swatchImageUrl?: string | null;
				}> | null;
			}> | null;
			variants?: Array<{
				id?: string | null;
				productId?: string | null;
				name?: string | null;
				url?: string | null;
				values?: Array<string> | null;
				price?: number | null;
				priceText?: string | null;
				availability?: string | null;
				imageUrl?: string | null;
			}> | null;
		} | null;
	}>;
	'walmart.getProductReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		productName?: string | null;
		totalResults?: number | null;
		stats?: {
			averageRating?: number | null;
			reviewCount?: number | null;
			reviewsWithTextCount?: number | null;
			recommendedPercentage?: number | null;
			ratingDistribution?: Array<{
				rating?: number | null;
				count?: number | null;
			}> | null;
			photoCount?: number | null;
			aspects?: Array<{
				id?: string | null;
				name?: string | null;
				mentionCount?: number | null;
			}> | null;
			summary?: Array<{
				name?: string | null;
				label?: string | null;
				text?: string | null;
				polarity?: string | null;
			}> | null;
		} | null;
		reviews?: Array<{
			id?: string | null;
			productId?: string | null;
			rating?: number | null;
			title?: string | null;
			text?: string | null;
			submittedAt?: string | null;
			authorId?: string | null;
			authorNickname?: string | null;
			authorLocation?: string | null;
			isVerifiedPurchaser?: boolean | null;
			isSyndicated?: boolean | null;
			isRecommended?: boolean | null;
			helpfulCount?: number | null;
			notHelpfulCount?: number | null;
			locale?: string | null;
			sellerName?: string | null;
			fulfilledBy?: string | null;
			badges?: Array<string> | null;
			features?: Array<{
				name?: string | null;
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
		page?: Page | null;
	}>;
	'walmart.search': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		totalResults?: number | null;
		products?: Array<Product> | null;
		sponsoredProducts?: Array<Product> | null;
		page?: Page | null;
		relatedSearches?: Array<string> | null;
	}>;
};
