// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Image = {
	url?: string | null;
	type?: string | null;
	alt?: string | null;
};
export type Market = {
	country?: string | null;
	language?: string | null;
	locale?: string | null;
	currency?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
};
export type Price = {
	amount?: number | null;
	currency?: string | null;
	formatted?: string | null;
};
export type HmInputs = {
	'hm.getProduct': {
		id: string | number;
		country?: string;
		language?: string;
	};
	'hm.getProductSuppliers': {
		id: string | number;
	};
	'hm.listCategories': {
		country?: string;
		language?: string;
	};
	'hm.listCountries': Record<string, never>;
	'hm.listProductReviews': {
		id: string | number;
		sort?: 'newest' | 'oldest' | 'highest_rating' | 'lowest_rating';
		limit?: number;
		cursor?: string;
		country?: string;
		language?: string;
		labels?: boolean;
	};
	'hm.listStores': {
		country?: string;
		language?: string;
		limit?: number;
		cursor?: string;
	};
	'hm.searchProducts': {
		query: string;
		sort?: 'relevance' | 'newest' | 'price_low' | 'price_high';
		limit?: number;
		cursor?: string;
		country?: string;
		language?: string;
	};
	'hm.suggestSearches': {
		query: string;
		country?: string;
		language?: string;
	};
};
export type HmOutputs = {
	'hm.getProduct': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		id?: string | null;
		market?: Market | null;
		product?: {
			id?: string | null;
			productCode?: string | null;
			title?: string | null;
			url?: string | null;
			vendor?: string | null;
			productType?: string | null;
			category?: string | null;
			description?: string | null;
			price?: Price | null;
			compareAtPrice?: Price | null;
			availableForSale?: boolean | null;
			comingSoon?: boolean | null;
			soldInStores?: boolean | null;
			colorName?: string | null;
			colorCode?: string | null;
			featuredImage?: string | null;
			images?: Array<Image> | null;
			sizes?: Array<{
				id?: string | null;
				sku?: string | null;
				label?: string | null;
				availability?: string | null;
				availableForSale?: boolean | null;
			}> | null;
			colors?: Array<{
				id?: string | null;
				colorName?: string | null;
				colorCode?: string | null;
				url?: string | null;
				price?: Price | null;
				compareAtPrice?: Price | null;
				featuredImage?: string | null;
				comingSoon?: boolean | null;
			}> | null;
			composition?: Array<{
				part?: string | null;
				materials?: Array<{
					name?: string | null;
					percent?: number | null;
				}> | null;
			}> | null;
			materials?: Array<{
				name?: string | null;
				description?: string | null;
			}> | null;
			careInstructions?: Array<string> | null;
			attributes?: Array<{
				name?: string | null;
				values?: Array<string> | null;
			}> | null;
			audience?: string | null;
			breadcrumbs?: Array<{
				label?: string | null;
				url?: string | null;
			}> | null;
			styleWith?: Array<string> | null;
			rating?: {
				average?: number | null;
				count?: number | null;
			} | null;
		} | null;
	}>;
	'hm.getProductSuppliers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		id?: string | null;
		supplierCount?: number | null;
		factoryCount?: number | null;
		countries?: Array<{
			id?: string | null;
			name?: string | null;
			suppliers?: Array<{
				id?: string | null;
				name?: string | null;
				factories?: Array<{
					id?: string | null;
					name?: string | null;
					address?: string | null;
					workers?: string | null;
				}> | null;
			}> | null;
		}> | null;
	}>;
	'hm.listCategories': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		market?: Market | null;
		totalCount?: number | null;
		categories?: Array<{
			id?: string | null;
			name?: string | null;
			parentId?: string | null;
			depth?: number | null;
			path?: Array<string> | null;
			url?: string | null;
			groupTitle?: string | null;
			highlighted?: boolean | null;
		}> | null;
	}>;
	'hm.listCountries': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		totalCount?: number | null;
		countries?: Array<{
			code?: string | null;
			name?: string | null;
			region?: string | null;
			languages?: Array<{
				code?: string | null;
				locale?: string | null;
				label?: string | null;
				onlineStore?: boolean | null;
			}> | null;
			onlineStore?: boolean | null;
		}> | null;
	}>;
	'hm.listProductReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		id?: string | null;
		market?: Market | null;
		sort?:
			| 'newest'
			| 'oldest'
			| 'highest_rating'
			| 'lowest_rating'
			| (string & {})
			| null;
		totalResults?: number | null;
		stats?: {
			averageRating?: number | null;
			ratingCount?: number | null;
			reviewCount?: number | null;
			ratingDistribution?: Array<{
				rating?: number | null;
				count?: number | null;
			}> | null;
			fit?: Array<{
				name?: string | null;
				average?: number | null;
				options?: Array<string> | null;
			}> | null;
		} | null;
		reviews?: Array<{
			id?: string | null;
			rating?: number | null;
			title?: string | null;
			text?: string | null;
			submittedAt?: string | null;
			purchasedAt?: string | null;
			helpfulCount?: number | null;
			notHelpfulCount?: number | null;
			isIncentivized?: boolean | null;
			locale?: string | null;
			fit?: Array<{
				name?: string | null;
				value?: string | null;
			}> | null;
			item?: {
				sku?: string | null;
				id?: string | null;
				colorName?: string | null;
				size?: string | null;
				url?: string | null;
			} | null;
			photos?: Array<string> | null;
			brandResponses?: Array<{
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
	'hm.listStores': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		market?: Market | null;
		totalCount?: number | null;
		stores?: Array<{
			id?: string | null;
			name?: string | null;
			status?: string | null;
			storeClass?: string | null;
			storeType?: string | null;
			vendor?: string | null;
			phone?: string | null;
			address?: {
				line1?: string | null;
				line2?: string | null;
				city?: string | null;
				state?: string | null;
				postalCode?: string | null;
				country?: string | null;
				countryCode?: string | null;
			} | null;
			latitude?: number | null;
			longitude?: number | null;
			timeZoneIndex?: number | null;
			openingDate?: string | null;
			closingDate?: string | null;
			openingHours?: Array<{
				day?: number | null;
				name?: string | null;
				opens?: string | null;
				closes?: string | null;
			}> | null;
			openingHourExceptions?: Array<{
				date?: string | null;
				closedAllDay?: boolean | null;
				opens?: string | null;
				closes?: string | null;
			}> | null;
			departments?: Array<{
				id?: string | null;
				name?: string | null;
				concepts?: Array<string> | null;
			}> | null;
			campaigns?: Array<string> | null;
		}> | null;
		page?: Page | null;
	}>;
	'hm.searchProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		sort?:
			| 'relevance'
			| 'newest'
			| 'price_low'
			| 'price_high'
			| (string & {})
			| null;
		market?: Market | null;
		totalCount?: number | null;
		pageNumber?: number | null;
		totalPages?: number | null;
		products?: Array<{
			id?: string | null;
			productCode?: string | null;
			title?: string | null;
			url?: string | null;
			vendor?: string | null;
			productType?: string | null;
			availableForSale?: boolean | null;
			stockState?: string | null;
			comingSoon?: boolean | null;
			newArrival?: boolean | null;
			isOnline?: boolean | null;
			price?: Price | null;
			compareAtPrice?: Price | null;
			memberPrice?: Price | null;
			discountPercent?: number | null;
			colorName?: string | null;
			colorCode?: string | null;
			colorShades?: Array<string> | null;
			featuredImage?: string | null;
			featuredImageAlt?: string | null;
			modelImage?: string | null;
			images?: Array<Image> | null;
			swatches?: Array<{
				id?: string | null;
				colorName?: string | null;
				colorCode?: string | null;
				url?: string | null;
				image?: string | null;
			}> | null;
			sizes?: Array<{
				id?: string | null;
				label?: string | null;
				stockLevel?: number | null;
			}> | null;
			markers?: Array<string> | null;
			hasVideo?: boolean | null;
			isMultipack?: boolean | null;
		}> | null;
		filters?: Array<{
			id?: string | null;
			name?: string | null;
			type?: string | null;
			values?: Array<{
				id?: string | null;
				name?: string | null;
				count?: number | null;
			}> | null;
			min?: number | null;
			max?: number | null;
		}> | null;
		departments?: Array<{
			id?: string | null;
			label?: string | null;
			count?: number | null;
		}> | null;
		didYouMean?: Array<string> | null;
		relatedSearches?: Array<string> | null;
		page?: Page | null;
	}>;
	'hm.suggestSearches': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		query?: string | null;
		market?: Market | null;
		queries?: Array<{
			text?: string | null;
		}> | null;
		content?: Array<{
			title?: string | null;
			url?: string | null;
			imageUrl?: string | null;
			type?: string | null;
		}> | null;
	}>;
};
